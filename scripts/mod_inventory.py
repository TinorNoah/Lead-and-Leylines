#!/usr/bin/env python3
"""Scan pack/mods/*.pw.toml and real jar metadata to maintain docs/mods/manifest.md.

Modes:
  --write   Regenerate docs/mods/manifest.md from pack/mods/*.pw.toml,
            docs/installed/catalog.toml, and local jar metadata.
  --check   Validate docs/mods/manifest.md against pack/mods/*.pw.toml (and
            against jar metadata when local jars are present). Exits non-zero
            on any missing, extra, or drifted row.
  --audit   Report side mismatches, duplicate/JarJar IDs, MC/NeoForge range
            warnings, library dependency orphans, JEI plugins, and overlaps.
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import struct
import sys
import tomllib
import zipfile
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
PACK = ROOT / "pack"
PACK_MODS = PACK / "mods"
PACK_TOML = PACK / "pack.toml"
CATALOG_TOML = ROOT / "docs" / "installed" / "catalog.toml"
MANIFEST_MD = ROOT / "docs" / "mods" / "manifest.md"
JAR_META_SNAPSHOT = ROOT / "docs" / "mods" / "jar-metadata.json"
CACHE_MOD_FILES = ROOT / ".cache" / "mod-files"
DEFAULT_PRISM_MODS = (
    Path.home()
    / "Library"
    / "Application Support"
    / "PrismLauncher"
    / "instances"
    / "Lead and Leylines"
    / ".minecraft"
    / "mods"
)

INTENTIONAL_BOTH_MODS = {
    # Documented in docs/mods/rules.md ("Sides that matter")
    "another-config-manager.pw.toml": "Required on servers by Iskandert's Library / Replication AE2 Bridge",
    "jei.pw.toml": "Registers server recipe-transfer channel for Move Items",
    "jei-quickcraft.pw.toml": "Server-side quick-craft channel",
    "jei-stuff.pw.toml": "Server-side datapack/GLM loot table sync (6.22s on first join)",
    "loot-journal-neoforge.pw.toml": "7.0.0 registers non-optional Fragmentum play payloads",
    "mezzconfig.pw.toml": "Required by JEI on both sides",
    # Server-active network/recipe/patch mods verified in bytecode
    "accelerated-decay.pw.toml": "Server leaf-decay tick logic (Architectury, no client-only restriction)",
    "create-ultimine.pw.toml": "Server-side Create Ultimine integration",
    "harvest-with-ease.pw.toml": "Server right-click harvest logic",
    "no-chat-reports.pw.toml": "Strips chat signatures on dedicated servers (MixinDedicatedServer)",
    "soulplied-energistics.pw.toml": "AE2 soul-storage server integration",
    "tacz-armed-piglins.pw.toml": "Server mob AI/equipment behavior",
    "tacz-armed-pillagers.pw.toml": "Server mob AI/equipment behavior",
    "athena.pw.toml": "CTM / connected block library referenced by server-loaded mods",
    "yacl.pw.toml": "Shared config library used by both-side mods",
    "notenoughrecipebook.pw.toml": "Has ServerRecipeBookMixin + RecipeManagerMixin",
    "iceberg.pw.toml": "Required by server-loaded mods / AllTheLeaks",
}

SUSPECT_CLIENT_ONLY_BOTH = {
    "client-tweaks.pw.toml": "All mixins are client-only; displayTest=NONE; client GUI/input tweaks only",
}


def load_pack_versions() -> dict[str, str]:
    data = tomllib.loads(PACK_TOML.read_text(encoding="utf-8"))
    versions = data.get("versions", {})
    return {
        "pack_version": str(data.get("version", "")),
        "minecraft": str(versions.get("minecraft", "")),
        "neoforge": str(versions.get("neoforge", "")),
    }


def load_catalog_info() -> dict[str, dict[str, Any]]:
    data = tomllib.loads(CATALOG_TOML.read_text(encoding="utf-8"))
    info: dict[str, dict[str, Any]] = {}
    for cat in data.get("category", []):
        slug = cat.get("slug", "")
        title = cat.get("title", slug)
        for group in cat.get("group", []):
            gname = group.get("name", "")
            for mod in group.get("mods", []):
                info[mod["file"]] = {
                    "category": slug,
                    "category_title": title,
                    "group": gname,
                    "blurb": mod.get("blurb", ""),
                    "tags": list(mod.get("tags", [])),
                }
    return info


def parse_manifest_mf(raw: str) -> dict[str, str]:
    lines = raw.replace("\r\n", "\n").split("\n")
    unfolded: list[str] = []
    for line in lines:
        if line.startswith(" ") and unfolded:
            unfolded[-1] += line[1:]
        else:
            unfolded.append(line)
    out: dict[str, str] = {}
    for line in unfolded:
        if ":" in line:
            k, v = line.split(":", 1)
            out[k.strip()] = v.strip()
    return out


def resolve_jar_path(
    filename: str, dl_hash: str, jars_dir: Path | None
) -> Path | None:
    candidates: list[Path] = []
    if jars_dir is not None:
        candidates.append(jars_dir / filename)
    if DEFAULT_PRISM_MODS.is_dir():
        candidates.append(DEFAULT_PRISM_MODS / filename)
    if dl_hash and CACHE_MOD_FILES.is_dir():
        candidates.append(CACHE_MOD_FILES / dl_hash)
    for cand in candidates:
        if cand.is_file():
            return cand
    return None


def resolve_version(raw_ver: str, impl_ver: str, filename: str) -> str:
    ver = str(raw_ver or "").strip()
    if "${file.jarVersion}" in ver:
        ver = ver.replace("${file.jarVersion}", impl_ver or "unknown")
    if not ver or ver.startswith("${"):
        if impl_ver:
            return impl_ver
        m = re.search(r"[-_](\d+\.\d+[^/]*?)\.jar$", filename)
        return m.group(1) if m else "unknown"
    return ver


def inspect_jar(jar_path: Path, pw_data: dict[str, Any]) -> dict[str, Any]:
    filename = pw_data.get("filename", jar_path.name)
    pw_name = pw_data.get("name", "")
    with zipfile.ZipFile(jar_path) as zf:
        names = set(zf.namelist())
        mf = (
            parse_manifest_mf(
                zf.read("META-INF/MANIFEST.MF").decode("utf-8", errors="replace")
            )
            if "META-INF/MANIFEST.MF" in names
            else {}
        )
        impl_ver = mf.get("Implementation-Version", "")
        meta_type = "none"
        mod_loader = ""
        jar_license = ""
        mods: list[dict[str, str]] = []
        deps: list[dict[str, Any]] = []

        if "META-INF/neoforge.mods.toml" in names:
            meta_type = "neoforge.mods.toml"
            td = tomllib.loads(
                zf.read("META-INF/neoforge.mods.toml").decode("utf-8", errors="replace")
            )
            mod_loader = str(td.get("modLoader", ""))
            jar_license = str(td.get("license", ""))
            raw_deps = td.get("dependencies", {})
            for m in td.get("mods", []):
                mid = str(m.get("modId", ""))
                dname = str(m.get("displayName") or pw_name or mid).strip()
                ver = resolve_version(str(m.get("version", "")), impl_ver, filename)
                mods.append(
                    {
                        "modId": mid,
                        "displayName": dname,
                        "version": ver,
                        "displayTest": str(m.get("displayTest", "")),
                    }
                )
                dep_list = (
                    raw_deps.get(mid, [])
                    if isinstance(raw_deps, dict)
                    else (raw_deps if isinstance(raw_deps, list) else [])
                )
                for d in dep_list:
                    if isinstance(d, dict):
                        deps.append(d)
        elif "META-INF/mods.toml" in names:
            meta_type = "mods.toml"
            td = tomllib.loads(
                zf.read("META-INF/mods.toml").decode("utf-8", errors="replace")
            )
            mod_loader = str(td.get("modLoader", ""))
            for m in td.get("mods", []):
                mid = str(m.get("modId", ""))
                mods.append(
                    {
                        "modId": mid,
                        "displayName": str(m.get("displayName") or pw_name or mid),
                        "version": resolve_version(str(m.get("version", "")), impl_ver, filename),
                        "displayTest": str(m.get("displayTest", "")),
                    }
                )
        elif "fabric.mod.json" in names:
            meta_type = "fabric.mod.json"
            jd = json.loads(zf.read("fabric.mod.json").decode("utf-8", errors="replace"))
            mods.append(
                {
                    "modId": str(jd.get("id", "")),
                    "displayName": str(jd.get("name") or pw_name),
                    "version": str(jd.get("version", "")),
                    "displayTest": "",
                }
            )
        else:
            # Non-TOML standalone/library jars (e.g. kotlinforforge, mezz_config)
            inferred_id = (
                "kotlinforforge"
                if "kotlinforforge" in filename.lower()
                else (
                    "mezzconfig"
                    if "mezz_config" in filename.lower()
                    else mf.get("Automatic-Module-Name", jar_path.stem)
                )
            )
            mods.append(
                {
                    "modId": inferred_id,
                    "displayName": pw_name or inferred_id,
                    "version": resolve_version("", impl_ver, filename),
                    "displayTest": "",
                }
            )

        # Nested Jar-in-Jar inspection
        jarjar: list[dict[str, str]] = []
        if "META-INF/jarjar/metadata.json" in names:
            jj = json.loads(
                zf.read("META-INF/jarjar/metadata.json").decode("utf-8", errors="replace")
            )
            for entry in jj.get("jars", []):
                jpath = str(entry.get("path", ""))
                art = str(entry.get("identifier", {}).get("artifact", ""))
                jver = str(entry.get("version", {}).get("artifactVersion", ""))
                nested_mids: list[str] = []
                if jpath in names:
                    try:
                        with zipfile.ZipFile(zf.open(jpath)) as nzf:
                            if "META-INF/neoforge.mods.toml" in nzf.namelist():
                                ntd = tomllib.loads(
                                    nzf.read("META-INF/neoforge.mods.toml").decode(
                                        "utf-8", errors="replace"
                                    )
                                )
                                nested_mids = [
                                    str(nm.get("modId", ""))
                                    for nm in ntd.get("mods", [])
                                    if nm.get("modId")
                                ]
                    except Exception:
                        pass
                jarjar.append(
                    {
                        "artifact": art,
                        "version": jver,
                        "path": jpath,
                        "modIds": ",".join(nested_mids),
                    }
                )

        # Mixin and class-layout signals for side/JEI checks
        mixin_files = [
            n
            for n in names
            if n.endswith(".mixins.json") or n.endswith(".mixins.json5")
        ]
        all_mixins_client_only = bool(mixin_files)
        for mf_name in mixin_files:
            try:
                mj = json.loads(zf.read(mf_name).decode("utf-8", errors="replace"))
                if mj.get("mixins") or mj.get("server"):
                    all_mixins_client_only = False
            except Exception:
                all_mixins_client_only = False

        classes = [n for n in names if n.endswith(".class")]
        has_jei_plugin = False
        for c in classes:
            data = zf.read(c)
            if b"mezz/jei/api/IModPlugin" in data or b"mezz/jei/api/JeiPlugin" in data:
                has_jei_plugin = True
                break

        has_data = any(n.startswith("data/") for n in names)
        has_assets = any(n.startswith("assets/") for n in names)
        has_server_or_common = any(
            seg in c
            for c in classes
            for seg in (
                "/server/",
                "/common/",
                "/world/",
                "/block/",
                "/item/",
                "/entity/",
                "/network/",
                "/recipe/",
                "/data/",
            )
        )

        atlas_sprites: list[tuple[int, int]] = []
        oversized_1024: list[dict[str, Any]] = []
        for n in names:
            if not n.endswith(".png"):
                continue
            if not (n.startswith("assets/") and ("/textures/block/" in n or "/textures/item/" in n)):
                continue
            raw_png = zf.read(n)
            if raw_png[:8] != b"\x89PNG\r\n\x1a\n" or len(raw_png) < 24:
                continue
            w, h = struct.unpack(">II", raw_png[16:24])
            if (n + ".mcmeta") in names:
                h = min(h, w)
            wp = max(16, ((w + 15) // 16) * 16)
            hp = max(16, ((h + 15) // 16) * 16)
            atlas_sprites.append((wp, hp))
            if max(w, h) >= 1024:
                oversized_1024.append({"path": n, "width": w, "height": h})

    return {
        "meta_type": meta_type,
        "mod_loader": mod_loader,
        "fml_mod_type": mf.get("FMLModType", ""),
        "license": jar_license,
        "mods": mods,
        "deps": deps,
        "jarjar": jarjar,
        "has_mixins": bool(mixin_files),
        "client_only_mixins": all_mixins_client_only,
        "has_jei_plugin": has_jei_plugin,
        "has_data": has_data,
        "has_assets": has_assets,
        "has_server_or_common": has_server_or_common,
        "class_count": len(classes),
        "atlas_sprites": atlas_sprites,
        "oversized_1024": oversized_1024,
    }


def collect_records(
    jars_dir: Path | None, no_local_jars: bool = False
) -> list[dict[str, Any]]:
    catalog = load_catalog_info()
    records: list[dict[str, Any]] = []
    for pw_path in sorted(PACK_MODS.glob("*.pw.toml")):
        pw = tomllib.loads(pw_path.read_text(encoding="utf-8"))
        filename = str(pw.get("filename", ""))
        side = str(pw.get("side", ""))
        dl_hash = str(pw.get("download", {}).get("hash", ""))
        update = pw.get("update", {})
        if "curseforge" in update:
            cf = update["curseforge"]
            source = f"CurseForge {cf.get('project-id')} / {cf.get('file-id')}"
        elif "modrinth" in update:
            mr = update["modrinth"]
            pid = mr.get("mod-id") or mr.get("project-id")
            vid = mr.get("version")
            source = f"Modrinth {pid} / {vid}"
        elif pw.get("download", {}).get("url"):
            m = re.search(r"/files/(\d+)/(\d+)/", str(pw["download"]["url"]))
            source = f"CDN {m.group(1)}{m.group(2)}" if m else "Direct URL"
        else:
            source = "unknown"

        cat = catalog.get(pw_path.name, {})
        jar_path = None if no_local_jars else resolve_jar_path(filename, dl_hash, jars_dir)
        jar_info = inspect_jar(jar_path, pw) if jar_path else None

        if jar_info and jar_info["mods"]:
            primary = jar_info["mods"][0]
            mod_id = ", ".join(m["modId"] for m in jar_info["mods"] if m["modId"])
            display_name = primary["displayName"]
            version = primary["version"]
            fn_ver, ver_issue = detect_version_issue(version, filename)
            display_version = (
                f"{version} (⚠ filename: {fn_ver})" if ver_issue else version
            )
        else:
            mod_id = "UNVERIFIED (no jar)"
            display_name = str(pw.get("name", pw_path.stem))
            version = "UNVERIFIED"
            fn_ver, ver_issue = "", ""
            display_version = "UNVERIFIED"

        records.append(
            {
                "pw_file": pw_path.name,
                "pw_name": str(pw.get("name", pw_path.stem)),
                "filename": filename,
                "download_hash": dl_hash,
                "side": side,
                "source": source,
                "category": cat.get("category", "uncategorized"),
                "group": cat.get("group", ""),
                "blurb": cat.get("blurb", ""),
                "tags": cat.get("tags", []),
                "mod_id": mod_id,
                "display_name": display_name,
                "version": version,
                "fn_version": fn_ver,
                "version_issue": ver_issue,
                "display_version": display_version,
                "jar_found": jar_path is not None,
                "jar": jar_info,
            }
        )
    return records


def extract_filename_version(filename: str) -> str:
    """Extract the trailing mod version token from a jar filename."""
    stem = re.sub(r"\.jar$", "", filename)
    # Strip trailing MC / loader qualifiers anywhere at the end (e.g. " NeoForge 1.21.1", "-mc-1.21.1").
    cleaned = stem
    for _ in range(3):
        cleaned = re.sub(
            r"[\s_+.-]*(?:mc[-_.]*1\.21(?:\.1|\.0)?|1\.21(?:\.1|\.0)?|neoforge|neo|forge|fabric|all|standalone)$",
            "",
            cleaned,
            flags=re.IGNORECASE,
        )
    m = re.search(
        r"(?:[-_+ ]|^)(?:neoforge[-_+])?[vV]?(\d+(?:\.\d+)+(?:[-_.+][0-9a-zA-Z]+)*|R\d{6,})$",
        cleaned,
        flags=re.IGNORECASE,
    )
    if m:
        ver = m.group(1)
        # Strip leading MC range prefixes like 1.21.1- or 1.20.6-1.21.4-
        ver = re.sub(
            r"^(?:\d+\.\d+(?:\.\d+)?[-_+])?(?:mc\.?)?1\.2[01](?:\.\d+)?[-_+]",
            "",
            ver,
            flags=re.IGNORECASE,
        )
        ver = re.sub(r"^(?:neoforge|neo|forge|fabric)[-_+]", "", ver, flags=re.IGNORECASE)
        return ver
    return ""


def _norm_ver_core(v: str) -> str:
    s = v.strip().lower()
    s = re.sub(r"^(?:mc\.?)?1\.2[01](?:\.\d+)?[-_+]", "", s)
    s = re.sub(r"^(?:neoforge|neo|forge|fabric)[-_+]", "", s)
    s = re.sub(
        r"[-_+](?:mc[-_.]*1\.21(?:\.1|\.0)?|mc|1\.21(?:\.1|\.0)?|neoforge|neo|forge|fabric|all|standalone).*$",
        "",
        s,
    )
    # Collapse punctuation like 1.1.26+b vs 1.1.26b
    return s.lstrip("v")


def detect_version_issue(toml_ver: str, filename: str) -> tuple[str, str]:
    """Compare jar TOML version against filename version.

    Returns (filename_version, issue_kind) where issue_kind is '', 'unknown', or 'mismatch'.
    Ignores benign MC/loader tokens, build-number 4th segments (e.g. 10.7.19 vs 10.7.19.85),
    and filename-without-version (e.g. borninconfig-NEO.jar, punchy_epicfight_neoforge.jar).
    """
    fn_ver = extract_filename_version(filename)
    if not toml_ver or toml_ver == "unknown" or "${" in toml_ver:
        return (fn_ver or "unknown"), "unknown"

    if not fn_ver:
        return "", ""

    tv_core = _norm_ver_core(toml_ver)
    fv_core = _norm_ver_core(fn_ver)
    if not tv_core or not fv_core or tv_core == fv_core:
        return fn_ver, ""

    if re.sub(r"[+_]", "", tv_core) == re.sub(r"[+_]", "", fv_core):
        return fn_ver, ""

    # Ignore 4th-component build suffixes on filenames (Mekanism 10.7.19 vs 10.7.19.85,
    # Sophisticated * 3.26.23 vs 3.26.23.2263) and Reinhardt HBM 1.0.0-R26120201 vs R26120201.
    if fv_core.startswith(tv_core + ".") or tv_core.startswith(fv_core + "."):
        return fn_ver, ""
    if fv_core in tv_core or tv_core in fv_core:
        return fn_ver, ""

    # Ignore MC-range suffixes when the normalized TOML version appears intact in filename
    # (e.g. BadOptimizations-3.0.1-1.20.6-1.21.8.jar, rpc-1.3.0+1.21-1.21.11-neoforge.jar,
    # lukis-woodland-mansions-v1.0-1.21-1.21.4.jar).
    fn_lower = filename.lower()
    tv_no_prefix = re.sub(r"^\d+-", "", tv_core)
    if re.search(rf"(?:^|[^0-9.]){re.escape(tv_no_prefix)}(?:$|[^0-9.])", fn_lower):
        return fn_ver, ""

    return fn_ver, "mismatch"


def escape_cell(text: str) -> str:
    return text.replace("|", "\\|").replace("\n", " ").strip()


def render_manifest(records: list[dict[str, Any]], pack_meta: dict[str, str]) -> str:
    side_counts: dict[str, int] = {}
    for r in records:
        side_counts[r["side"]] = side_counts.get(r["side"], 0) + 1
    both_n = side_counts.get("both", 0)
    client_n = side_counts.get("client", 0)
    server_n = side_counts.get("server", 0)

    rp_n = len(list((PACK / "resourcepacks").glob("*.pw.toml")))
    tacz_n = len(list((PACK / "tacz").glob("*.pw.toml")))
    pb_n = len(list((PACK / "pointblank").glob("*.pw.toml")))
    dp_n = len(list((PACK / "datapacks").glob("*.pw.toml")))
    catalog_total = len(records) + rp_n + tacz_n + pb_n + dp_n
    flagged = [r for r in records if r["version_issue"]]

    lines = [
        "# Lead and Leylines — mod manifest",
        "",
        f"Generated from `pack/mods/*.pw.toml`, [`docs/installed/catalog.toml`](../installed/catalog.toml), and local jar metadata (`META-INF/neoforge.mods.toml`) for pack `v{pack_meta['pack_version']}` (Minecraft `{pack_meta['minecraft']}`, NeoForge `{pack_meta['neoforge']}`).",
        "",
        f"- **Total mod jars in `pack/mods/`:** {len(records)} (`both`: {both_n}, `client`: {client_n}, `server`: {server_n}).",
        f"- **Interactive browser & full asset catalog** ({catalog_total} catalogued entries: {len(records)} mods + {rp_n} resource packs + {tacz_n} TaCZ packs + {pb_n} Point Blank packs + {dp_n} datapack): [`docs/installed/README.md`](../installed/README.md).",
        f"- **Version metadata anomalies flagged below:** {len(flagged)} (TOML `unknown` or TOML-vs-filename disagreement).",
        "- **Verification:** run `python3 scripts/mod_inventory.py --check` (and `--write` to regenerate after mod changes).",
        "- Decision logs: [rules.md](rules.md), [performance.md](performance.md), [utility.md](utility.md), [storage.md](storage.md), [nether.md](nether.md), [worldgen.md](worldgen.md), [content.md](content.md), [configs.md](configs.md).",
        "",
        "## Installed mods",
        "",
        "| `pw.toml` | Mod ID | Display Name | Version | Pinned File | Source | `side` | Category | Purpose |",
        "|---|---|---|---|---|---|---|---|---|",
    ]
    for r in records:
        purpose = r["blurb"] or "—"
        lines.append(
            "| "
            + " | ".join(
                [
                    f"`{escape_cell(r['pw_file'])}`",
                    f"`{escape_cell(r['mod_id'])}`",
                    escape_cell(r["display_name"]),
                    f"`{escape_cell(r['display_version'])}`",
                    f"`{escape_cell(r['filename'])}`",
                    escape_cell(r["source"]),
                    f"`{escape_cell(r['side'])}`",
                    escape_cell(r["category"]),
                    escape_cell(purpose),
                ]
            )
            + " |"
        )
    if flagged:
        lines.extend(
            [
                "",
                "## Version metadata discrepancies",
                "",
                "Rows where the jar's `META-INF/neoforge.mods.toml` `version` is unresolved (`unknown`) or disagrees with the pinned `.jar` filename version (do not treat either value blindly without checking upstream release metadata):",
                "",
                "| `pw.toml` | Mod ID | Jar TOML Version | Filename Version | Issue | Pinned File |",
                "|---|---|---|---|---|---|",
            ]
        )
        for r in flagged:
            lines.append(
                "| "
                + " | ".join(
                    [
                        f"`{escape_cell(r['pw_file'])}`",
                        f"`{escape_cell(r['mod_id'])}`",
                        f"`{escape_cell(r['version'])}`",
                        f"`{escape_cell(r['fn_version'])}`",
                        escape_cell(r["version_issue"]),
                        f"`{escape_cell(r['filename'])}`",
                    ]
                )
                + " |"
            )
    lines.append("")
    return "\n".join(lines)


def write_jar_snapshot(records: list[dict[str, Any]]) -> None:
    snapshot = {
        r["pw_file"]: {
            "download_hash": r["download_hash"],
            "filename": r["filename"],
            "mod_id": r["mod_id"],
            "display_name": r["display_name"],
            "version": r["version"],
            "display_version": r["display_version"],
            "fn_version": r["fn_version"],
            "version_issue": r["version_issue"],
        }
        for r in records
        if r["jar_found"]
    }
    JAR_META_SNAPSHOT.write_text(
        json.dumps(snapshot, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )


def check_manifest(records: list[dict[str, Any]]) -> list[str]:
    errors: list[str] = []
    if not MANIFEST_MD.is_file():
        return [f"missing {MANIFEST_MD}"]

    snapshot: dict[str, dict[str, Any]] | None = None
    if JAR_META_SNAPSHOT.is_file():
        snapshot = json.loads(JAR_META_SNAPSHOT.read_text(encoding="utf-8"))

    table_rows: dict[str, list[str]] = {}
    in_table = False
    for line in MANIFEST_MD.read_text(encoding="utf-8").splitlines():
        if line.startswith("## Version metadata discrepancies"):
            break
        if line.startswith("|---"):
            in_table = True
            continue
        if not in_table or not line.startswith("| `"):
            continue
        cells = [
            c.strip().strip("`").replace("\\|", "|")
            for c in re.split(r"(?<!\\)\|", line.strip("|"))
        ]
        if len(cells) < 9:
            errors.append(f"malformed manifest row: {line[:80]}")
            continue
        pw_file = cells[0]
        if pw_file in table_rows:
            errors.append(f"duplicate row in manifest.md: {pw_file}")
        table_rows[pw_file] = cells

    expected = {r["pw_file"]: r for r in records}
    missing = sorted(set(expected) - set(table_rows))
    extra = sorted(set(table_rows) - set(expected))
    for m in missing:
        errors.append(f"missing from docs/mods/manifest.md: {m}")
    for e in extra:
        errors.append(f"stale entry in docs/mods/manifest.md: {e}")

    if any(not r["jar_found"] for r in records) and snapshot is None:
        errors.append(
            f"missing {JAR_META_SNAPSHOT} required for jarless CI verification"
        )

    for pw_file, r in sorted(expected.items()):
        cells = table_rows.get(pw_file)
        if not cells:
            continue
        # cells: [pw_file, mod_id, display_name, version, filename, source, side, category, purpose]
        if cells[4] != r["filename"]:
            errors.append(f"{pw_file}: filename drift ({cells[4]!r} != {r['filename']!r})")
        if cells[5] != r["source"]:
            errors.append(f"{pw_file}: source drift ({cells[5]!r} != {r['source']!r})")
        if cells[6] != r["side"]:
            errors.append(f"{pw_file}: side drift ({cells[6]!r} != {r['side']!r})")
        if cells[7] != r["category"]:
            errors.append(f"{pw_file}: category drift ({cells[7]!r} != {r['category']!r})")
        snap = snapshot.get(pw_file) if snapshot is not None else None
        if r["jar_found"]:
            if cells[1] != r["mod_id"]:
                errors.append(f"{pw_file}: mod_id drift ({cells[1]!r} != {r['mod_id']!r})")
            if cells[3] != r["display_version"]:
                errors.append(
                    f"{pw_file}: version drift ({cells[3]!r} != {r['display_version']!r})"
                )
            if snap is not None and (
                snap.get("download_hash") != r["download_hash"]
                or snap.get("mod_id") != r["mod_id"]
                or snap.get("display_version") != r["display_version"]
            ):
                errors.append(
                    f"{pw_file}: docs/mods/jar-metadata.json drift (re-run --write)"
                )
        elif snapshot is not None:
            if snap is None:
                errors.append(f"{pw_file}: missing from docs/mods/jar-metadata.json (re-run --write)")
                continue
            if snap.get("download_hash") != r["download_hash"] or snap.get("filename") != r["filename"]:
                errors.append(
                    f"{pw_file}: snapshot hash/filename stale vs .pw.toml (re-run --write with jars)"
                )
            if cells[1] != snap.get("mod_id"):
                errors.append(f"{pw_file}: mod_id drift vs snapshot ({cells[1]!r} != {snap.get('mod_id')!r})")
            if cells[3] != snap.get("display_version"):
                errors.append(
                    f"{pw_file}: version drift vs snapshot ({cells[3]!r} != {snap.get('display_version')!r})"
                )
    return errors


def _version_tuple(v: str) -> tuple[int, ...]:
    nums = [int(x) for x in re.findall(r"\d+", v)]
    return tuple(nums) if nums else (0,)


def _mc_range_allows_1211(vr: str) -> bool:
    vr = vr.strip()
    if not vr or vr == "*":
        return True
    if "1.21.1" in vr:
        return True
    # Check Maven interval [lo, hi) or [lo, hi]
    m = re.match(r"^([\[(])\s*([^,]*)\s*,\s*([^)\]]*)\s*([)\]])$", vr)
    if m:
        lo_s, hi_s = m.group(2).strip(), m.group(3).strip()
        lo_t = _version_tuple(lo_s) if lo_s else (0,)
        # Treat 1.21-alpha as <= 1.21.0
        if "alpha" in lo_s:
            lo_t = (1, 20, 99)
        target = (1, 21, 1)
        lo_ok = (lo_t <= target) if m.group(1) == "[" else (lo_t < target)
        if not hi_s:
            return lo_ok
        if "1.21z" in hi_s:
            return lo_ok
        hi_t = _version_tuple(hi_s)
        hi_ok = (target <= hi_t) if m.group(4) == "]" else (target < hi_t)
        return lo_ok and hi_ok
    return False


def build_audit(records: list[dict[str, Any]], pack_meta: dict[str, str]) -> dict[str, Any]:
    missing_jars = [r["pw_file"] for r in records if not r["jar_found"]]
    side_counts: dict[str, int] = {}
    meta_types: dict[str, int] = {}
    top_ids: dict[str, list[str]] = {}
    jarjar_ids: dict[str, list[tuple[str, str]]] = {}
    mc_flags: list[dict[str, str]] = []
    neoforge_flags: list[dict[str, str]] = []
    jei_plugin_jars: list[dict[str, str]] = []
    side_suspects: list[dict[str, str]] = []

    for r in records:
        side_counts[r["side"]] = side_counts.get(r["side"], 0) + 1
        j = r["jar"]
        if not j:
            continue
        meta_types[j["meta_type"]] = meta_types.get(j["meta_type"], 0) + 1
        for m in j["mods"]:
            if m["modId"]:
                top_ids.setdefault(m["modId"], []).append(r["pw_file"])
        for jj in j["jarjar"]:
            if jj["modIds"]:
                for nmid in jj["modIds"].split(","):
                    jarjar_ids.setdefault(nmid, []).append((r["pw_file"], jj["version"]))
        for d in j["deps"]:
            target = str(d.get("modId", ""))
            vr = str(d.get("versionRange", ""))
            if target == "minecraft" and vr and not _mc_range_allows_1211(vr):
                mc_flags.append(
                    {"pw_file": r["pw_file"], "mod_id": r["mod_id"], "range": vr}
                )
            elif target == "neoforge" and vr:
                # Flag strict upper bounds below 21.1.267 if any
                m_hi = re.search(r",\s*([0-9.]+)([)\]])", vr)
                if m_hi:
                    hi = m_hi.group(1)
                    incl = m_hi.group(2) == "]"
                    cur = _version_tuple(pack_meta["neoforge"])
                    hit = _version_tuple(hi)
                    if (hit < cur) or (hit == cur and not incl):
                        neoforge_flags.append(
                            {"pw_file": r["pw_file"], "mod_id": r["mod_id"], "range": vr}
                        )
        if j["has_jei_plugin"]:
            jei_plugin_jars.append(
                {"pw_file": r["pw_file"], "mod_id": r["mod_id"], "side": r["side"]}
            )
        if r["side"] == "both":
            if r["pw_file"] in SUSPECT_CLIENT_ONLY_BOTH:
                side_suspects.append(
                    {
                        "pw_file": r["pw_file"],
                        "mod_id": r["mod_id"],
                        "status": "suspected_client_only",
                        "reason": SUSPECT_CLIENT_ONLY_BOTH[r["pw_file"]],
                    }
                )
            elif (
                j["client_only_mixins"]
                and not j["has_data"]
                and not j["has_server_or_common"]
                and r["pw_file"] not in INTENTIONAL_BOTH_MODS
            ):
                side_suspects.append(
                    {
                        "pw_file": r["pw_file"],
                        "mod_id": r["mod_id"],
                        "status": "review_client_mixins",
                        "reason": "Client-only mixins, no data/, no server/common packages",
                    }
                )

    duplicate_top_ids = {k: v for k, v in top_ids.items() if len(v) > 1}
    jarjar_overlaps = {
        k: v for k, v in sorted(jarjar_ids.items()) if k in top_ids
    }

    # Build dependency graph to identify library orphans (TOML + Kotlin loader)
    dependents: dict[str, set[str]] = {mid: set() for mid in top_ids}
    for r in records:
        j = r["jar"]
        if not j:
            continue
        if j["mod_loader"] == "kotlinforforge":
            dependents.setdefault("kotlinforforge", set()).add(r["pw_file"])
        self_ids = {m["modId"] for m in j["mods"]}
        for d in j["deps"]:
            target = str(d.get("modId", ""))
            if target in dependents and target not in self_ids:
                dependents[target].add(r["pw_file"])

    toml_orphan_libs: list[dict[str, Any]] = []
    for r in records:
        if r["category"] == "libraries" or "library" in r["tags"]:
            j = r["jar"]
            mids = [m["modId"] for m in j["mods"]] if j else []
            deps_on_me: set[str] = set()
            for mid in mids:
                deps_on_me |= dependents.get(mid, set())
            if not deps_on_me:
                toml_orphan_libs.append(
                    {
                        "pw_file": r["pw_file"],
                        "mod_id": r["mod_id"],
                        "category": r["category"],
                        "side": r["side"],
                    }
                )

    version_discrepancies = [
        {
            "pw_file": r["pw_file"],
            "mod_id": r["mod_id"],
            "toml_version": r["version"],
            "filename_version": r["fn_version"],
            "issue": r["version_issue"],
            "filename": r["filename"],
        }
        for r in records
        if r["version_issue"]
    ]

    return {
        "pack_version": pack_meta["pack_version"],
        "minecraft": pack_meta["minecraft"],
        "neoforge": pack_meta["neoforge"],
        "total_mods": len(records),
        "jars_inspected": len(records) - len(missing_jars),
        "missing_jars": missing_jars,
        "side_counts": side_counts,
        "meta_types": meta_types,
        "duplicate_top_ids": duplicate_top_ids,
        "jarjar_top_overlaps": jarjar_overlaps,
        "mc_range_flags": mc_flags,
        "neoforge_range_flags": neoforge_flags,
        "version_discrepancies": version_discrepancies,
        "toml_zero_dependent_libs": toml_orphan_libs,
        "side_suspects": side_suspects,
        "jei_plugin_jars_count": len(jei_plugin_jars),
        "jei_plugin_jars": jei_plugin_jars,
        **project_blocks_atlas(records),
    }


def project_blocks_atlas(records: list[dict[str, Any]]) -> dict[str, Any]:
    """Project blocks.png-atlas power-of-two size and flag mods with >=1024px sprites."""
    sprites: list[tuple[int, int]] = []
    oversized: list[dict[str, Any]] = []
    for r in records:
        j = r.get("jar")
        if not j:
            continue
        sprites.extend(j.get("atlas_sprites", []))
        ov = j.get("oversized_1024", [])
        if ov:
            max_w = max(x["width"] for x in ov)
            max_h = max(x["height"] for x in ov)
            area_mpx = round(
                sum(
                    max(16, ((x["width"] + 15) // 16) * 16)
                    * max(16, ((x["height"] + 15) // 16) * 16)
                    for x in ov
                )
                / 1_000_000,
                2,
            )
            oversized.append(
                {
                    "pw_file": r["pw_file"],
                    "mod_id": r["mod_id"],
                    "count_1024": len(ov),
                    "max_dims": f"{max_w}x{max_h}",
                    "area_mpx": area_mpx,
                    "license": j.get("license", ""),
                }
            )
    oversized.sort(key=lambda x: (-x["area_mpx"], -x["count_1024"], x["pw_file"]))

    items = sorted(sprites, key=lambda x: (-x[1], -x[0]))
    padded_px = sum(sw * sh for sw, sh in items)
    projected_dims = ">16384x16384"
    projected_occ = 0.0
    for w, h in ((8192, 8192), (16384, 8192), (16384, 16384)):
        x = y = shelf_h = 0
        ok = True
        for sw, sh in items:
            if sw > w:
                ok = False
                break
            if x + sw > w:
                x = 0
                y += shelf_h
                shelf_h = 0
            if y + sh > h:
                ok = False
                break
            x += sw
            shelf_h = max(shelf_h, sh)
        if ok:
            projected_dims = f"{w}x{h}"
            projected_occ = round(100.0 * padded_px / (w * h), 1)
            break

    return {
        "blocks_atlas_projection": {
            "sprite_count": len(items),
            "padded_png_mpx": round(padded_px / 1_000_000, 1),
            "projected_pot_dims": projected_dims,
            "png_occupancy_pct": projected_occ,
        },
        "oversized_textures_1024px": oversized,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--write", action="store_true", help="Write docs/mods/manifest.md")
    mode.add_argument("--check", action="store_true", help="Check docs/mods/manifest.md sync")
    mode.add_argument("--audit", action="store_true", help="Run jar-metadata anomaly audit")
    parser.add_argument("--jars-dir", type=Path, default=None, help="Directory of mod .jar files")
    parser.add_argument(
        "--allow-no-jars",
        action="store_true",
        help="Allow --write without local jars (falls back to UNVERIFIED placeholders)",
    )
    parser.add_argument(
        "--no-local-jars",
        action="store_true",
        help="Skip local jar lookup (exercise jar-metadata.json snapshot verification)",
    )
    parser.add_argument("--format", choices=("text", "json"), default="text")
    args = parser.parse_args()

    pack_meta = load_pack_versions()
    records = collect_records(args.jars_dir, no_local_jars=args.no_local_jars)
    missing = [r["pw_file"] for r in records if not r["jar_found"]]

    if args.write:
        if missing and not args.allow_no_jars:
            print(
                f"error: {len(missing)}/{len(records)} jars not found locally "
                f"(checked --jars-dir, {DEFAULT_PRISM_MODS}, and {CACHE_MOD_FILES}). "
                "Pass --jars-dir or --allow-no-jars.",
                file=sys.stderr,
            )
            raise SystemExit(2)
        MANIFEST_MD.write_text(render_manifest(records, pack_meta), encoding="utf-8")
        if not missing:
            write_jar_snapshot(records)
        print(f"wrote {MANIFEST_MD} and {JAR_META_SNAPSHOT.name} ({len(records)} mods, {len(records) - len(missing)} jars inspected)")
        return

    if args.check:
        errors = check_manifest(records)
        if errors:
            for err in errors:
                print(err, file=sys.stderr)
            raise SystemExit(1)
        if missing:
            jar_note = f"{len(records) - len(missing)}/{len(records)} jars local; {len(missing)} verified via jar-metadata.json"
        else:
            jar_note = f"{len(records)}/{len(records)} jars verified"
        print(f"ok: {len(records)} mods in docs/mods/manifest.md ({jar_note})")
        return

    if args.audit:
        audit = build_audit(records, pack_meta)
        if args.format == "json":
            print(json.dumps(audit, indent=2))
        else:
            print(f"Pack v{audit['pack_version']} (MC {audit['minecraft']}, NeoForge {audit['neoforge']})")
            print(f"Total mods: {audit['total_mods']} (jars inspected: {audit['jars_inspected']})")
            print(f"Sides: {audit['side_counts']}")
            print(f"Metadata types: {audit['meta_types']}")
            print(f"Duplicate top-level modIds: {audit['duplicate_top_ids']}")
            print(f"JarJar vs top-level overlaps ({len(audit['jarjar_top_overlaps'])}): {list(audit['jarjar_top_overlaps'])}")
            print(f"MC range flags ({len(audit['mc_range_flags'])}): {audit['mc_range_flags']}")
            print(f"NeoForge range flags ({len(audit['neoforge_range_flags'])}): {audit['neoforge_range_flags']}")
            print(f"Version discrepancies ({len(audit['version_discrepancies'])}):")
            for vd in audit["version_discrepancies"]:
                print(
                    f"  - {vd['pw_file']} ({vd['mod_id']}): {vd['issue']} "
                    f"toml={vd['toml_version']!r} vs fn={vd['filename_version']!r} ({vd['filename']})"
                )
            print(f"TOML 0-dependent libs ({len(audit['toml_zero_dependent_libs'])}): {[x['pw_file'] for x in audit['toml_zero_dependent_libs']]}")
            print(f"Side suspects ({len(audit['side_suspects'])}): {audit['side_suspects']}")
            print(f"JEI plugin jars: {audit['jei_plugin_jars_count']}")
            ap = audit["blocks_atlas_projection"]
            print(
                f"Blocks atlas PNG projection: {ap['projected_pot_dims']} "
                f"({ap['png_occupancy_pct']}% of POT area, {ap['padded_png_mpx']}M px across {ap['sprite_count']} sprites; excludes extra blocks.json dirs)"
            )
            ov = audit["oversized_textures_1024px"]
            print(f"Mods with >=1024px block/item PNGs ({len(ov)}):")
            for item in ov:
                print(
                    f"  - {item['pw_file']} ({item['mod_id']}): {item['count_1024']} sprites "
                    f"(max {item['max_dims']}, {item['area_mpx']}M px, lic: {item['license']})"
                )


if __name__ == "__main__":
    main()
