#!/usr/bin/env python3
"""Build local pack artifacts for ATLauncher and the test server."""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import subprocess
import sys
import tempfile
import tomllib
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

from check_exports import print_report, report_embedded_mods
from read_pack_versions import PACK_TOML, ROOT, read_pack

PACK_DIR = ROOT / "pack"
MODS_DIR = PACK_DIR / "mods"
CONFIG_DIR = PACK_DIR / "config"
GLOBAL_PACKS_DIR = PACK_DIR / "global_packs"
KUBEJS_DIR = PACK_DIR / "kubejs"
# Instance folders that are not mods/: Point Blank zips, TaCZ gun-pack jars.
SIDED_FOLDERS = ("pointblank", "tacz", "datapacks")
MRPACK_EXTERNAL_FOLDERS = ("mods", "resourcepacks", "shaderpacks", "tacz", "pointblank", "datapacks")
MAX_GITHUB_SERVER_ZIP_BYTES = 1_800_000_000
DIST_DIR = ROOT / "dist"
LOCAL_MOD_CACHE = ROOT / ".cache" / "mod-files"
USER_AGENT = "LeadAndLeylines-deploy/1.0 (packwiz local share)"


def slug_name(pack: dict[str, str]) -> str:
    return pack["name"].replace(" ", "-")


def dist_paths(pack: dict[str, str]) -> dict[str, Path]:
    DIST_DIR.mkdir(parents=True, exist_ok=True)
    base = f"{slug_name(pack)}-{pack['pack_version']}"
    return {
        "client_zip": DIST_DIR / f"{base}.zip",
        "mrpack": DIST_DIR / f"{base}.mrpack",
        "server_zip": DIST_DIR / f"{base}-server-mods.zip",
    }


def run_packwiz(*args: str) -> None:
    command = ["packwiz", *args]
    result = subprocess.run(command, cwd=PACK_DIR, check=False)
    if result.returncode != 0:
        raise SystemExit(f"packwiz {' '.join(args)} failed with exit {result.returncode}")


def unresolvable_mods() -> list[dict[str, str]]:
    """Mods packwiz can fetch but no metadata source can update.

    A ``[download] url`` with no ``[update]`` block is what packwiz needs for a
    mod its CurseForge API refuses to serve: the CurseForge export bundles the
    jar under ``overrides/``, while the Modrinth export emits a bare index entry
    pointing at that url. Those are the mods that get bundled below. Only
    CurseForge CDN urls qualify, so pack-owned jars pinned to a release URL keep
    their index entry.
    """
    found = []
    for meta in sorted(MODS_DIR.glob("*.pw.toml")):
        data = tomllib.loads(meta.read_text())
        download = data.get("download") or {}
        url = str(download.get("url") or "")
        if not url or data.get("update") or "forgecdn.net" not in url:
            continue
        found.append(
            {
                "name": str(data.get("name") or meta.stem),
                "filename": str(data["filename"]),
                "url": str(download["url"]),
            }
        )
    return found


def _fetch(url: str, filename: str) -> Path:
    target = LOCAL_MOD_CACHE / filename
    if target.is_file() and target.stat().st_size:
        return target
    LOCAL_MOD_CACHE.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(request) as response, target.open("wb") as handle:
        shutil.copyfileobj(response, handle)
    return target


# Launchers do not agree on one path. packwiz only writes overrides/icon.png.
# Modrinth and Prism imports also check the archive root. ATLauncher only
# reads instance.png in the instance folder, which is where it copies overrides.
PACK_ICON_PATHS = ("icon.png", "overrides/icon.png", "overrides/instance.png")


def embed_pack_icon(archive: Path, icon: Path) -> None:
    data = icon.read_bytes()
    rewritten = archive.with_suffix(archive.suffix + ".tmp")
    with zipfile.ZipFile(archive) as source, zipfile.ZipFile(
        rewritten, "w", compression=zipfile.ZIP_DEFLATED
    ) as out:
        for item in source.infolist():
            name = item.filename.replace("\\", "/")
            if name in PACK_ICON_PATHS:
                continue
            out.writestr(item, source.read(item.filename))
        for name in PACK_ICON_PATHS:
            out.writestr(name, data)
    rewritten.replace(archive)


def _demo_embed_pack_icon() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        archive = root / "pack.zip"
        icon = root / "icon.png"
        icon.write_bytes(b"png-bytes")
        with zipfile.ZipFile(archive, "w") as out:
            out.writestr("manifest.json", "{}")
            out.writestr("overrides/icon.png", b"old")
        embed_pack_icon(archive, icon)
        with zipfile.ZipFile(archive) as saved:
            names = {item.replace("\\", "/") for item in saved.namelist()}
            assert "manifest.json" in names
            for path in PACK_ICON_PATHS:
                assert path in names
                assert saved.read(path) == b"png-bytes"


def _curseforge_override_index_entries() -> dict[str, dict[str, object]]:
    """Map mrpack ``overrides/<folder>/<filename>`` paths to CurseForge CDN index entries."""
    mapping: dict[str, dict[str, object]] = {}
    for folder in MRPACK_EXTERNAL_FOLDERS:
        directory = PACK_DIR / folder
        if not directory.is_dir():
            continue
        for meta_path in sorted(directory.glob("*.pw.toml")):
            data = tomllib.loads(meta_path.read_text(encoding="utf-8"))
            download = data.get("download") or {}
            if download.get("mode") != "metadata:curseforge":
                continue
            cf = (data.get("update") or {}).get("curseforge") or {}
            file_id = cf.get("file-id")
            filename = str(data.get("filename") or "")
            if not file_id or not filename:
                continue
            fid = int(file_id)
            side = str(data.get("side") or "both").lower()
            hash_format = str(download.get("hash-format") or "").lower().replace("-", "")
            expected_sha1 = str(download.get("hash") or "").lower() if hash_format == "sha1" else ""
            override_path = f"overrides/{folder}/{filename}"
            mapping[override_path] = {
                "path": f"{folder}/{filename}",
                "url": (
                    "https://mediafilez.forgecdn.net/files/"
                    f"{fid // 1000}/{fid % 1000}/{urllib.parse.quote(filename)}"
                ),
                "expected_sha1": expected_sha1,
                "env": {
                    "client": "required" if side in {"client", "both"} else "unsupported",
                    "server": "required" if side in {"server", "both"} else "unsupported",
                },
            }
    return mapping


def externalize_curseforge_mrpack_overrides(
    mrpack: Path,
    entries_by_override: dict[str, dict[str, object]] | None = None,
) -> int:
    """Move metadata:curseforge jars out of mrpack overrides/ into modrinth.index.json."""
    mapping = (
        entries_by_override
        if entries_by_override is not None
        else _curseforge_override_index_entries()
    )
    if not mapping:
        return 0
    with zipfile.ZipFile(mrpack) as archive:
        index = json.loads(archive.read("modrinth.index.json"))
        existing_paths = {entry.get("path") for entry in index.get("files", [])}
        to_externalize: list[tuple[str, dict[str, object]]] = []
        for info in archive.infolist():
            name = info.filename.replace("\\", "/")
            spec = mapping.get(name)
            if spec and spec["path"] not in existing_paths:
                to_externalize.append((name, spec))
        if not to_externalize:
            return 0
        moved = 0
        saved_bytes = 0
        moved_overrides: set[str] = set()
        for override_name, spec in to_externalize:
            data = archive.read(override_name)
            sha1 = hashlib.sha1(data).hexdigest()
            expected_sha1 = str(spec.get("expected_sha1") or "")
            if expected_sha1 and sha1 != expected_sha1:
                print(
                    f"warning: keeping {override_name} in overrides (sha1 mismatch: {sha1} != {expected_sha1})"
                )
                continue
            sha512 = hashlib.sha512(data).hexdigest()
            index.setdefault("files", []).append(
                {
                    "path": spec["path"],
                    "hashes": {"sha1": sha1, "sha512": sha512},
                    "env": spec["env"],
                    "downloads": [spec["url"]],
                    "fileSize": len(data),
                }
            )
            moved_overrides.add(override_name)
            moved += 1
            saved_bytes += len(data)
        if not moved:
            return 0
        rewritten = mrpack.with_suffix(".mrpack.tmp")
        with zipfile.ZipFile(rewritten, "w", compression=zipfile.ZIP_DEFLATED) as out:
            for item in archive.infolist():
                norm = item.filename.replace("\\", "/")
                if norm == "modrinth.index.json" or norm in moved_overrides:
                    continue
                out.writestr(item, archive.read(item.filename))
            out.writestr("modrinth.index.json", json.dumps(index, indent=2))
    rewritten.replace(mrpack)
    print(
        f"externalized {moved} CurseForge entries into modrinth.index.json "
        f"({saved_bytes / (1024 * 1024):.1f} MiB removed from mrpack overrides)"
    )
    return moved


def bundle_unresolvable_mods(mrpack: Path) -> list[str]:
    """Move CurseForge-only mods from the mrpack index into overrides/mods/.

    packwiz writes a url-only mod into ``modrinth.index.json``, which every
    launcher resolves at install time. Bundling the jar instead makes the
    mrpack self-contained, at the cost of shipping an All-Rights-Reserved file
    inside the archive. This is a deliberate choice for the mods listed in
    docs/mods/manifest.md, not a general policy.
    """
    mods = unresolvable_mods()
    if not mods:
        return []
    wanted = {mod["filename"] for mod in mods}
    with zipfile.ZipFile(mrpack) as archive:
        present = set(archive.namelist())
        index = json.loads(archive.read("modrinth.index.json"))
    entries = {
        entry["path"].split("/")[-1]: entry
        for entry in index.get("files", [])
        if entry.get("path", "").startswith("mods/")
    }
    targets = [
        (mod, entries[mod["filename"]])
        for mod in mods
        if mod["filename"] in entries and f"overrides/mods/{mod['filename']}" not in present
    ]
    if not targets:
        return []
    for mod, _entry in targets:
        print(f"bundling into mrpack overrides: {mod['name']}")
    staged = {mod["filename"]: _fetch(mod["url"], mod["filename"]) for mod, _ in targets}
    rewritten = mrpack.with_suffix(".mrpack.tmp")
    with zipfile.ZipFile(mrpack) as source, zipfile.ZipFile(
        rewritten, "w", zipfile.ZIP_DEFLATED
    ) as out:
        dropped = {entry["path"] for _mod, entry in targets}
        index["files"] = [
            entry for entry in index.get("files", []) if entry.get("path") not in dropped
        ]
        for item in source.infolist():
            if item.filename == "modrinth.index.json":
                continue
            out.writestr(item, source.read(item.filename))
        out.writestr("modrinth.index.json", json.dumps(index, indent=2))
        for mod, _entry in targets:
            out.write(staged[mod["filename"]], f"overrides/mods/{mod['filename']}")
    rewritten.replace(mrpack)
    return [mod["name"] for mod, _ in targets]


def export_client_artifacts(pack: dict[str, str]) -> dict[str, Path]:
    paths = dist_paths(pack)
    print("packwiz refresh")
    run_packwiz("refresh")
    print(f"exporting ATLauncher CurseForge zip -> {paths['client_zip'].name}")
    run_packwiz("curseforge", "export", "-y", "-o", str(paths["client_zip"]))
    print(f"exporting ATLauncher mrpack -> {paths['mrpack'].name}")
    run_packwiz(
        "modrinth",
        "export",
        "-y",
        "--restrictDomains=false",
        "-o",
        str(paths["mrpack"]),
    )
    externalize_curseforge_mrpack_overrides(paths["mrpack"])
    bundle_unresolvable_mods(paths["mrpack"])
    icon = PACK_DIR / "icon.png"
    if icon.is_file():
        embed_pack_icon(paths["client_zip"], icon)
        embed_pack_icon(paths["mrpack"], icon)
        print("pack icon embedded for launcher imports")
    findings = report_embedded_mods(paths["client_zip"], paths["mrpack"])
    print_report(findings)
    return paths


def _mod_meta(path: Path) -> dict[str, str]:
    with path.open("rb") as handle:
        data = tomllib.load(handle)
    download = data.get("download") or {}
    update = data.get("update") or {}
    curseforge = update.get("curseforge") or {}
    filename = str(data.get("filename") or "")
    url = str(download.get("url") or "")
    if not url and curseforge.get("file-id"):
        file_id = int(curseforge["file-id"])
        url = (
            "https://mediafilez.forgecdn.net/files/"
            f"{file_id // 1000}/{file_id % 1000}/"
            f"{urllib.parse.quote(filename)}"
        )
    return {
        "name": str(data.get("name") or path.stem),
        "side": str(data.get("side") or "both").lower(),
        "filename": filename,
        "url": url,
        "hash": str(download.get("hash") or ""),
        "hash_format": str(download.get("hash-format") or ""),
    }


def _user_cache_dir() -> Path:
    if sys.platform == "darwin":
        return Path.home() / "Library" / "Caches"
    if sys.platform == "win32":
        return Path(os.environ.get("LOCALAPPDATA", str(Path.home() / "AppData" / "Local")))
    return Path(os.environ.get("XDG_CACHE_HOME", str(Path.home() / ".cache")))


def packwiz_cache_dir() -> Path:
    override = os.environ.get("PACKWIZ_CACHE")
    if override:
        return Path(override)
    return _user_cache_dir() / "packwiz" / "cache"


def _algo_for(hash_format: str, file_hash: str) -> str | None:
    name = hash_format.lower().replace("-", "")
    if name in {"sha1", "sha256", "sha512"}:
        return name
    length = len(file_hash)
    if length == 40:
        return "sha1"
    if length == 64:
        return "sha256"
    if length == 128:
        return "sha512"
    return None


def _file_digest(path: Path, algo: str) -> str:
    hasher = hashlib.new(algo)
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            hasher.update(chunk)
    return hasher.hexdigest()


def _hash_matches(path: Path, file_hash: str, hash_format: str) -> bool:
    if not file_hash or not path.is_file() or path.stat().st_size <= 0:
        return False
    algo = _algo_for(hash_format, file_hash)
    if algo is None:
        return False
    return _file_digest(path, algo) == file_hash.lower()


def _load_packwiz_index(cache: Path) -> dict[str, Path]:
    index_path = cache / "index.json"
    if not index_path.is_file():
        return {}
    data = json.loads(index_path.read_text())
    hashes = data.get("Hashes") or {}
    sha256s = hashes.get("sha256") or []
    lengths = hashes.get("length-bytes") or []
    found: dict[str, Path] = {}
    for algo in ("sha1", "sha256", "sha512"):
        for index, value in enumerate(hashes.get(algo) or []):
            if not value or index >= len(sha256s) or not sha256s[index]:
                continue
            digest = str(sha256s[index])
            # Packwiz stores <hash[:2]>/<hash[2:]>, not the full hash as the filename.
            path = cache / digest[:2] / digest[2:]
            if not path.is_file() or path.stat().st_size <= 0:
                continue
            if index < len(lengths) and str(lengths[index]) not in {"", "None"}:
                try:
                    expected = int(lengths[index])
                except (TypeError, ValueError):
                    expected = 0
                if expected and path.stat().st_size != expected:
                    continue
            found[str(value).lower()] = path
    return found


class ModFileCache:
    """Reuse packwiz's content cache, then jars this repo downloaded earlier."""

    def __init__(
        self,
        packwiz_cache: Path | None = None,
        local_cache: Path | None = None,
    ) -> None:
        self.packwiz_cache = packwiz_cache if packwiz_cache is not None else packwiz_cache_dir()
        self.local_cache = local_cache if local_cache is not None else LOCAL_MOD_CACHE
        self._index: dict[str, Path] | None = None

    def index(self) -> dict[str, Path]:
        if self._index is None:
            self._index = _load_packwiz_index(self.packwiz_cache)
        return self._index

    def find(self, filename: str, file_hash: str, hash_format: str) -> Path | None:
        digest = file_hash.lower()
        if digest:
            local = self.local_cache / digest
            if _hash_matches(local, digest, hash_format):
                return local
            indexed = self.index().get(digest)
            if indexed is not None:
                return indexed
        imported = self.packwiz_cache / "import" / filename
        if imported.is_file() and (
            not digest or _hash_matches(imported, digest, hash_format)
        ):
            return imported
        return None

    def remember(self, file_hash: str, hash_format: str, src: Path) -> None:
        digest = file_hash.lower()
        if not digest or _algo_for(hash_format, digest) is None:
            return
        if not _hash_matches(src, digest, hash_format):
            src.unlink(missing_ok=True)
            raise SystemExit(f"hash mismatch for {src.name}")
        dest = self.local_cache / digest
        dest.parent.mkdir(parents=True, exist_ok=True)
        if not dest.exists():
            shutil.copyfile(src, dest)


def _download(url: str, dest: Path) -> None:
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(request, timeout=120) as response:
            dest.write_bytes(response.read())
    except urllib.error.HTTPError as exc:
        raise SystemExit(f"download failed for {dest.name}: HTTP {exc.code} {url}") from exc


def _place_cached(src: Path, dest: Path) -> None:
    try:
        os.link(src, dest)
    except OSError:
        shutil.copyfile(src, dest)


def _copy_or_download(cache: ModFileCache, meta: dict[str, str], dest: Path) -> bool:
    """Place a cached file at dest. Return True when a download was required."""
    cached = cache.find(meta["filename"], meta["hash"], meta["hash_format"])
    if cached is not None:
        _place_cached(cached, dest)
        return False
    print(f"  download {meta['filename']}")
    _download(meta["url"], dest)
    cache.remember(meta["hash"], meta["hash_format"], dest)
    return True


def _part_path(dest: Path, index: int) -> Path:
    if index <= 1:
        return dest
    return dest.with_name(f"{dest.stem}-part{index}{dest.suffix}")


def _write_zip_parts(
    work: Path, dest: Path, max_part_bytes: int | None = None
) -> list[Path]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists():
        dest.unlink()
    for stale in dest.parent.glob(f"{dest.stem}-part*{dest.suffix}"):
        stale.unlink()

    files = sorted(
        (p for p in work.rglob("*") if p.is_file()),
        key=lambda p: p.relative_to(work).as_posix(),
    )
    buckets: list[list[Path]] = [[]]
    current_bytes = 0
    for file_path in files:
        size = file_path.stat().st_size
        if max_part_bytes and buckets[-1] and current_bytes + size > max_part_bytes:
            buckets.append([])
            current_bytes = 0
        buckets[-1].append(file_path)
        current_bytes += size

    written: list[Path] = []
    for index, bucket in enumerate(buckets, start=1):
        part = _part_path(dest, index)
        with zipfile.ZipFile(part, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            for file_path in bucket:
                archive.write(file_path, file_path.relative_to(work).as_posix())
        written.append(part)
    return written


def _assemble_server_tree(pack: dict[str, str], work: Path) -> tuple[int, int, int, int]:
    mods_out = work / "mods"
    mods_out.mkdir(parents=True)

    cache = ModFileCache()
    included = 0
    skipped_client = 0
    extra = 0
    downloaded = 0
    for toml_path in sorted(MODS_DIR.glob("*.pw.toml")):
        meta = _mod_meta(toml_path)
        if meta["side"] == "client":
            skipped_client += 1
            continue
        if not meta["url"] or not meta["filename"]:
            raise SystemExit(f"{toml_path.name} is missing download url or filename")
        if _copy_or_download(cache, meta, mods_out / meta["filename"]):
            downloaded += 1
        included += 1

    for folder in SIDED_FOLDERS:
        source = PACK_DIR / folder
        if not source.is_dir():
            continue
        out = work / folder
        out.mkdir(parents=True, exist_ok=True)
        for toml_path in sorted(source.glob("*.pw.toml")):
            meta = _mod_meta(toml_path)
            if meta["side"] == "client":
                skipped_client += 1
                continue
            if not meta["url"] or not meta["filename"]:
                raise SystemExit(f"{toml_path.name} is missing download url or filename")
            if _copy_or_download(cache, meta, out / meta["filename"]):
                downloaded += 1
            extra += 1

    if CONFIG_DIR.is_dir():
        copied = False
        for item in CONFIG_DIR.iterdir():
            if item.name.startswith("."):
                continue
            target = work / "config" / item.name
            target.parent.mkdir(parents=True, exist_ok=True)
            if item.is_dir():
                shutil.copytree(item, target, dirs_exist_ok=True)
            else:
                shutil.copy2(item, target)
            copied = True
        if copied:
            print("  copied pack/config into server zip")

    if GLOBAL_PACKS_DIR.is_dir():
        shutil.copytree(GLOBAL_PACKS_DIR, work / "global_packs", dirs_exist_ok=True)
        print("  copied pack/global_packs into server zip")

    if KUBEJS_DIR.is_dir():
        shutil.copytree(KUBEJS_DIR, work / "kubejs", dirs_exist_ok=True)
        print("  copied pack/kubejs into server zip")

    if included == 0:
        print("  no server/both mods; writing an empty server-mods zip")

    return included, extra, skipped_client, downloaded


def build_server_mods_parts(
    pack: dict[str, str],
    dest: Path,
    *,
    max_part_bytes: int | None = MAX_GITHUB_SERVER_ZIP_BYTES,
) -> list[Path]:
    work = DIST_DIR / "_server-build"
    if work.exists():
        shutil.rmtree(work)
    included, extra, skipped_client, downloaded = _assemble_server_tree(pack, work)
    parts = _write_zip_parts(work, dest, max_part_bytes=max_part_bytes)
    shutil.rmtree(work)
    part_label = f" in {len(parts)} parts" if len(parts) > 1 else ""
    print(
        f"server mods zip {dest.name}{part_label} ({included} jars, {extra} pack files, "
        f"skipped {skipped_client} client-only, "
        f"{included + extra - downloaded} cached, {downloaded} downloaded)"
    )
    return parts


def build_server_mods_zip(pack: dict[str, str], dest: Path) -> Path:
    return build_server_mods_parts(pack, dest, max_part_bytes=None)[0]


def atlauncher_instructions(paths: dict[str, Path]) -> str:
    zip_path = paths["client_zip"]
    mrpack_path = paths["mrpack"]
    return (
        "ATLauncher (friends):\n"
        "  1. Send them the .mrpack (preferred) or the .zip from dist/.\n"
        f"     {mrpack_path}\n"
        f"     {zip_path}\n"
        "  2. Instances tab -> Import -> Browse -> select that file -> Import.\n"
        "  3. Name the instance and click Install.\n"
        "  4. Set that instance's Java arguments to -XX:+UseG1GC (pack/user_jvm_args.txt).\n"
        "  5. Play.\n"
        "  CurseForge search will not find this pack until that listing is public."
    )


def build_all() -> tuple[dict[str, str], dict[str, Path]]:
    pack = read_pack(PACK_TOML)
    paths = export_client_artifacts(pack)
    build_server_mods_zip(pack, paths["server_zip"])
    return pack, paths


def _demo_externalize_and_split() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        mrpack = root / "pack.mrpack"
        jar_bytes = b"dummy-jar-bytes"
        jar_sha1 = hashlib.sha1(jar_bytes).hexdigest()
        with zipfile.ZipFile(mrpack, "w") as out:
            out.writestr("modrinth.index.json", json.dumps({"files": []}))
            out.writestr("overrides/mods/test.jar", jar_bytes)
            out.writestr("overrides/config/keep.toml", "k = 1\n")
        moved = externalize_curseforge_mrpack_overrides(
            mrpack,
            {
                "overrides/mods/test.jar": {
                    "path": "mods/test.jar",
                    "url": "https://mediafilez.forgecdn.net/files/1234/567/test.jar",
                    "expected_sha1": jar_sha1,
                    "env": {"client": "required", "server": "required"},
                }
            },
        )
        assert moved == 1
        with zipfile.ZipFile(mrpack) as saved:
            names = set(saved.namelist())
            assert "overrides/mods/test.jar" not in names
            assert "overrides/config/keep.toml" in names
            idx = json.loads(saved.read("modrinth.index.json"))
            assert len(idx["files"]) == 1
            assert idx["files"][0]["path"] == "mods/test.jar"
            assert idx["files"][0]["hashes"]["sha1"] == jar_sha1

        work = root / "work"
        (work / "mods").mkdir(parents=True)
        (work / "mods" / "a.jar").write_bytes(b"a" * 600)
        (work / "mods" / "b.jar").write_bytes(b"b" * 600)
        parts = _write_zip_parts(work, root / "server-mods.zip", max_part_bytes=800)
        assert [p.name for p in parts] == ["server-mods.zip", "server-mods-part2.zip"]
        assert len(_write_zip_parts(work, root / "server-mods.zip", max_part_bytes=None)) == 1
        assert not (root / "server-mods-part2.zip").exists()


if __name__ == "__main__":
    _demo_embed_pack_icon()
    _demo_externalize_and_split()
    print("pack_artifacts self-check passed")
