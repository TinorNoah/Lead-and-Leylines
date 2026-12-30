#!/usr/bin/env python3
"""Maintain docs/mods/reference/: generated inventories, topic indexes, and the coverage check.

Procedure: docs/installed/MAINTENANCE.md ("Mod reference").

  export            Boot a throwaway local server and dump its final registries, recipes, loot,
                    tags, spawns, and trades to .cache/mod-reference/runtime/ (about 5 minutes).
  data [PATH ...]   Rewrite data/<slug>.tsv from that dump plus the pinned jars (default: all).
  index             Rewrite INDEX.md and topics/*.md from the hand-written pages.
  stamp PATH ...    Record build, download hash, and override hashes after a page was reviewed.
  claim NAME        Reserve the next entry in QUEUE.txt for one agent and print where its facts are.
  show ID ...       Print what the dump says about an ID (recipes, loot, tags, class, spawns, pages).
  check             List missing, duplicate, removed, and stale records, broken links, and named
                    content no page explains. Writes nothing. Exit 1 when anything needs work.

PATH is a packwiz path relative to pack/ (mods/create.pw.toml) or a pack page
(pack/kubejs-scripts). A clean check proves records exist and match this build. It cannot
prove a sentence is true: that still needs someone reading the code.
"""

from __future__ import annotations

import argparse
import datetime as dt
import fnmatch
import functools
import hashlib
import io
import json
import re
import sys
import tomllib
import zipfile
import zlib
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from typing import Any

try:
    import fcntl
except ImportError:  # Windows: stamp from one agent at a time
    fcntl = None

ROOT = Path(__file__).resolve().parents[1]
PACK = ROOT / "pack"
REF = ROOT / "docs" / "mods" / "reference"
COVERAGE = REF / "coverage.json"
CACHE = ROOT / ".cache" / "mod-reference"
RUNTIME = CACHE / "runtime"
CACHE_JARS = ROOT / ".cache" / "mod-files"

# Hand-written pages for what the pack itself adds: page -> tracked pack/ globs.
PACK_PAGES = {
    "pack/kubejs-scripts": ["kubejs/**"],
    "pack/datapacks": ["global_packs/**"],
    "pack/configs": ["config/**"],
    "pack/quests": ["config/ftbquests/**"],
}
# Tracked by their pack page only: they name half the pack, so every edit would flag every mod.
NOT_AUTO = ("config/ftbquests/", "config/defaultoptions/", "config/global_packs.toml", "config/structurify.json")

KINDS = {"content", "addon", "integration", "library", "client", "performance", "fix",
         "gun-pack", "datapack", "resource-pack", "shader"}
# Page headings that feed topics/<file>.md
TOPICS = {
    "Creatures and NPCs": "creatures",
    "Bosses, raids and events": "bosses",
    "Dimensions, biomes and structures": "places",
    "Companions, mounts and golems": "companions",
    "Items and gear": "gear",
    "Abilities and progression": "abilities",
    "Weapons and vehicles": "weapons-and-vehicles",
    "Resources, machines and logistics": "resources-and-machines",
    "Food and farming": "food-and-farming",
    "Lore and guidance": "lore",
}


def slug_of(path: str) -> str:
    return path if path.startswith("pack/") else Path(path).name.removesuffix(".pw.toml")


def page_of(path: str) -> Path:
    return REF / (f"{path}.md" if path.startswith("pack/") else f"entries/{slug_of(path)}.md")


def live_entries() -> dict[str, dict[str, Any]]:
    """Every packwiz entry in the pack, keyed by its path under pack/."""
    out = {}
    for toml in sorted(PACK.rglob("*.pw.toml")):
        data = tomllib.loads(toml.read_text(encoding="utf-8"))
        dl = data["download"]
        out[toml.relative_to(PACK).as_posix()] = {
            "name": data.get("name", toml.name), "build": data["filename"],
            "side": data.get("side", "both"), "hash": f"{dl['hash-format']}:{dl['hash'].lower()}",
        }
    return out


@functools.cache
def _prism_files() -> dict[str, list[Path]]:
    found: dict[str, list[Path]] = defaultdict(list)
    base = Path.home() / "Library/Application Support/PrismLauncher/instances"
    for folder in ("mods", "resourcepacks", "shaderpacks", "tacz", "pointblank", "datapacks"):
        for path in base.glob(f"*/.minecraft/{folder}/*"):
            found[path.name].append(path)
    return found


def archive_for(entry: dict[str, Any]) -> Path | None:
    """The local file whose bytes match the packwiz hash, or None. Names alone prove nothing."""
    fmt, digest = entry["hash"].split(":")
    for path in [CACHE_JARS / digest, *CACHE_JARS.glob(f"{digest}*"), *_prism_files()[entry["build"]]]:
        if path.is_file() and hashlib.new(fmt, path.read_bytes()).hexdigest() == digest:
            return path
    return None


def mod_meta(zf: zipfile.ZipFile, build: str) -> tuple[list[str], list[str], list[str]]:
    """(mod ids, required dependency ids, bundled mod ids) from one jar."""
    ids: list[str] = []
    deps: list[str] = []
    names = set(zf.namelist())
    for name in ("META-INF/neoforge.mods.toml", "META-INF/mods.toml"):
        if name not in names:
            continue
        raw = zf.read(name).decode("utf-8", "replace")
        try:
            data = tomllib.loads(raw)
            ids = [m["modId"] for m in data.get("mods", []) if "modId" in m]
            tables = data.get("dependencies", {})
            for rows in (tables.values() if isinstance(tables, dict) else [tables]):
                deps += [d["modId"] for d in rows if isinstance(d, dict) and "modId" in d
                         and (d.get("type", "required") == "required" and d.get("mandatory", True))]
        except (tomllib.TOMLDecodeError, KeyError):
            ids = re.findall(r'^\s*modId\s*=\s*"([^"]+)"', raw, re.M)[:1]
        break
    if not ids and build.endswith(".jar"):
        ids = {"kotlinforforge": ["kotlinforforge"], "mezz_config": ["mezz_config"]}.get(
            next((k for k in ("kotlinforforge", "mezz_config") if k in build.lower()), ""), [])
    bundled = []
    for name in names:
        if name.endswith(".jar"):
            try:
                with zipfile.ZipFile(io.BytesIO(zf.read(name))) as nested:
                    bundled += mod_meta(nested, name)[0]
            except zipfile.BadZipFile:
                pass
    skip = {"minecraft", "neoforge", "forge"}
    return ids, sorted({d for d in deps if d not in skip}), sorted(set(bundled) - set(ids))


def file_hash(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:16]


@functools.cache
def override_index() -> dict[str, set[str]]:
    """namespace -> pack files that configure, override, or script against it."""
    out: dict[str, set[str]] = defaultdict(set)
    for path in PACK.rglob("*"):
        rel = path.relative_to(PACK).as_posix()
        if not path.is_file() or rel.startswith(NOT_AUTO) or not rel.startswith(("config/", "global_packs/", "kubejs/")):
            continue
        parts = rel.split("/")
        for i, part in enumerate(parts[:-1]):
            if part in ("data", "assets"):
                out[parts[i + 1]].add(rel)
        if parts[0] == "config":
            stem = parts[1].split(".")[0]
            out[stem].add(rel)
            out[re.sub(r"-(common|client|server|startup|mixins?)$", "", stem)].add(rel)
        if path.suffix in {".json", ".js", ".toml", ".mcfunction", ".json5"}:
            # compat recipes mention many mods as inputs: count data/ files for the namespaces they name
            for ns in set(re.findall(r"[\"'^/#]([a-z][a-z0-9_.-]+):[a-z_]", path.read_text("utf-8", "replace"))):
                out[ns].add(rel)
    return out


def overrides_for(path: str, ids: list[str]) -> dict[str, str]:
    if path in PACK_PAGES:
        files = {f for pat in PACK_PAGES[path] for f in PACK.glob(pat) if f.is_file()}
        if path == "pack/configs":
            files = {f for f in files if "ftbquests" not in f.parts}
    else:
        index = override_index()
        files = {PACK / f for mid in ids if mid not in {"minecraft", "neoforge", "c"} for f in index.get(mid, ())}
    # A big datapack is tracked per folder, so one entry never carries hundreds of hashes.
    grouped: dict[str, list[Path]] = defaultdict(list)
    for f in files:
        rel = f.relative_to(PACK).as_posix().split("/")
        grouped["/".join(rel[:3]) + "/" if rel[0] == "global_packs" else "/".join(rel)].append(f)
    return {key: hashlib.sha256("".join(f"{f.relative_to(PACK).as_posix()}{file_hash(f)}" for f in sorted(fs)).encode()).hexdigest()[:16]
            for key, fs in sorted(grouped.items())}


def load_coverage() -> dict[str, Any]:
    return json.loads(COVERAGE.read_text("utf-8")) if COVERAGE.is_file() else {}


# --- hand-written pages -------------------------------------------------------------------------

def read_page(path: Path) -> tuple[dict[str, Any], str]:
    """TOML front matter between +++ lines, then Markdown."""
    text = path.read_text(encoding="utf-8")
    if not text.startswith("+++\n"):
        raise ValueError("no +++ front matter")
    head, body = text[4:].split("\n+++\n", 1)
    return tomllib.loads(head), body


def tables_under(body: str, heading: str) -> list[list[str]]:
    """Data rows of every table below '## heading' (sub-headings included)."""
    match = re.search(rf"^## {re.escape(heading)}\s*\n(.*?)(?=^## |\Z)", body, re.M | re.S)
    rows = []
    lines = match.group(1).splitlines() if match else []
    for i, line in enumerate(lines):
        if line.startswith("|") and not re.match(r"^\|[\s:|-]+\|?\s*$", line):
            if i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|?\s*$", lines[i + 1]):
                continue  # header row
            rows.append([c.strip().replace("\\|", "|") for c in re.split(r"(?<!\\)\|", line.strip().strip("|"))])
    return rows


ID_TOKEN = re.compile(r"`#?([a-z0-9_.*{},-]+:[a-z0-9_./*{},-]+)`")


def id_patterns(body: str) -> set[str]:
    """Backticked IDs and globs. `a:{x,y}_z` expands; `*` matches anything."""
    out: set[str] = set()
    todo = ID_TOKEN.findall(body)
    while todo:
        token = todo.pop()
        brace = re.search(r"\{([^{}]*)\}", token)
        if brace:
            todo += [token[: brace.start()] + opt + token[brace.end():] for opt in brace.group(1).split(",")]
        else:
            out.add(token)
    return out


def uncovered(ids: set[str], patterns: set[str]) -> list[str]:
    left = ids - patterns
    for pat in (p for p in patterns if "*" in p):
        rx = re.compile(fnmatch.translate(pat))
        left = {i for i in left if not rx.match(i)}
    return sorted(left)


# --- generated inventory ------------------------------------------------------------------------

def load_dump(name: str) -> dict[str, Any]:
    path = RUNTIME / f"{name}.json"
    if not path.is_file():
        raise SystemExit(f"missing {path}; run: python3 scripts/mod_reference.py export")
    return json.loads(path.read_text("utf-8"))


# Registries and data folders whose entries are named content players meet, beyond items, blocks,
# entities, structures, biomes, dimensions, enchantments, and effects. Add one when a new mod needs it.
NAMED = {
    "minecraft:villager_profession": "profession", "epicfight:skill": "skill", "irons_spellbooks:spells": "spell",
    "irons_spellbooks:schools": "spell-school", "irons_jewelry:pattern": "jewelry-pattern", "irons_jewelry:material": "jewelry-material",
    "mekanism:module": "module", "mekanism:chemical": "chemical", "modulargolems:modifier": "golem-modifier",
    "neovitae:ritual": "ritual", "neovitae:sentient_upgrades": "sentient-upgrade", "simplyswords:gem_power": "gem-power",
    "superbwarfare:perk": "perk", "forbidden_arcanus:hephaestus_forge/ritual": "ritual", "replication:matter_types": "matter",
    "twilight:travellers_modifiers": "travellers-modifier", "netherexp:antidote": "antidote", "marvel:veronica_suit_preset": "suit-preset",
    "aquamirae:ability_set": "ability-set", "little_big_redstone:logic": "logic-part", "eclipticseasons:special_days": "special-day",
    "eternal_starlight:boarwarf_profession": "profession", "create:potato_projectile/type": "potato-projectile",
    "spectrum:pastel_upgrade": "pastel-upgrade",
}
NAMED_DATA = {"affixes": "affix", "gems": "gem", "apothic_invaders": "invader", "gateways": "gateway", "ts_research": "research"}
PACK_OWNED = {"kubejs": "pack/kubejs-scripts", "lead_leylines": "pack/datapacks", "leadleylines": "pack/datapacks"}
OUT_KEY = re.compile(r"result|output|product|(^|_)out($|_)|drops?$|loot", re.I)
RL = re.compile(r"^#?[a-z0-9_.-]+:[a-z0-9_./-]+$")


def walk_recipe(node: Any, outs: set[str], ins: set[str], is_out: bool = False) -> None:
    if isinstance(node, dict):
        for key, val in node.items():
            if key not in ("type", "category", "group", "neoforge:conditions", "conditions"):
                walk_recipe(val, outs, ins, is_out or bool(OUT_KEY.search(key)))
            if key == "tag" and isinstance(val, str) and not is_out:
                ins.add("#" + val)
    elif isinstance(node, list):
        for val in node:
            walk_recipe(val, outs, ins, is_out)
    elif isinstance(node, str) and RL.match(node):
        (outs if is_out else ins).add(node)


def loot_items(node: Any, found: set[str]) -> None:
    if isinstance(node, dict):
        if node.get("type") in ("minecraft:item", "item") and isinstance(node.get("name"), str):
            found.add(node["name"])
        if node.get("type") in ("minecraft:tag", "tag") and isinstance(node.get("name"), str):
            found.add("#" + node["name"])
        if node.get("type") in ("minecraft:loot_table", "loot_table") and isinstance(node.get("value"), str):
            found.add("@" + node["value"])
        for val in node.values():
            loot_items(val, found)
    elif isinstance(node, list):
        for val in node:
            loot_items(val, found)


def few(items: Any, limit: int = 4) -> str:
    rows = sorted(items)
    return ", ".join(rows[:limit]) + (f" (+{len(rows) - limit})" if len(rows) > limit else "")


def gun_pack_rows(zf: zipfile.ZipFile, lang: dict[str, str]) -> list[tuple[str, ...]]:
    """TaCZ guns are data, not registry entries. Read index/ and recipes from the pack zip."""
    rows, recipes = [], set()
    for name in zf.namelist():
        if re.search(r"(?:^|/)data/[^/]+/recipes?/.*\.json$", name):
            recipes |= set(re.findall(r'"id"\s*:\s*"([a-z0-9_.-]+:[a-z0-9_./-]+)"', zf.read(name).decode("utf-8", "replace")))
    for name in sorted(zf.namelist()):
        m = re.search(r"(?:^|/)data/([^/]+)/index/(guns|ammo|attachments|blocks)/(.+)\.json$", name)
        if not m:
            continue
        text = re.sub(r"^\s*//.*$", "", zf.read(name).decode("utf-8", "replace"), flags=re.M)
        try:
            data = json.loads(text)
        except json.JSONDecodeError:
            data = {}
        rid = f"{m[1]}:{m[3]}"
        rows.append((m[2].rstrip("s"), rid, lang.get(data.get("name", ""), data.get("name", "")),
                     str(data.get("type", "")), "gunsmith table recipe" if rid in recipes else "", ""))
    return sorted(set(rows))


def scan_archive(archive: Path, build: str, digest: str) -> dict[str, Any]:
    """Everything the inventory needs from one jar, cached by download hash."""
    cached = CACHE / "scan" / f"{digest}.json"
    if cached.is_file():
        return json.loads(cached.read_text("utf-8"))
    lang: dict[str, str] = {}
    out: dict[str, Any] = {"assets": [], "data": [], "nbt": {}, "bad_nbt": [], "data_ns": [], "lang": lang}
    with zipfile.ZipFile(archive) as zf:
        out["ids"], out["depends"], out["bundled"] = mod_meta(zf, build)
        for name in zf.namelist():
            if m := re.search(r"(?:^|/)assets/([^/]+)/lang/en_us\.json$", name):
                out["assets"].append(m[1])
                try:
                    lang |= {k: v for k, v in json.loads(zf.read(name).decode("utf-8-sig", "replace"), strict=False).items() if isinstance(v, str)}
                except json.JSONDecodeError:
                    pass
            elif (m := re.match(r"data/([^/]+)/([a-z_]+)/(.+)\.json$", name)) and m[2] in NAMED_DATA:
                out["data"].append((NAMED_DATA[m[2]], f"{m[1]}:{m[3]}", "", "", "data file", ""))
            elif name.endswith(".nbt") and name.startswith("data/"):
                raw = zf.read(name)
                if raw[:2] == b"\x1f\x8b":
                    try:
                        raw = zlib.decompressobj(31).decompress(raw)  # tolerates truncated files
                    except zlib.error:
                        out["bad_nbt"].append(name)
                where = name.removeprefix("data/").removesuffix(".nbt").replace("/structures/", ":").replace("/structure/", ":")
                # NBT strings carry a two-byte length, so an ID always follows a zero or low byte
                out["nbt"][where] = sorted({t.decode() for t in re.findall(rb"\x00[\x03-\x7f]([a-z0-9_.-]{2,40}:[a-z0-9_./-]+)", raw)})
        out["data_ns"] = sorted({n.split("/")[1] for n in zf.namelist() if n.startswith("data/") and n.count("/") > 1})
        out["guns"] = gun_pack_rows(zf, lang)
    cached.parent.mkdir(parents=True, exist_ok=True)
    cached.write_text(json.dumps(out, ensure_ascii=False), "utf-8")
    return out


def write_search_tags() -> None:
    """Keep the site's combat filters reproducible without shipping the runtime dump."""
    groups = {}
    for registry, tags in {
        "entity": ["c:bosses", "twilightforest:bosses", "dungeonnowloading:bosses",
                   "armageddon_mod:bosses", "kryzenth:abyss_bosses", "resonant_arcana:bosses",
                   "block_factorys_bosses:bf_boss"],
        "item": ["minecraft:swords", "c:weapons", "c:tools/melee_weapon", "c:tools/ranged_weapon",
                 "c:tools/spear", "c:tools/tridents", "c:tools/mace", "simplymore:weapon_types/all",
                 "minecraft:enchantable/weapon"],
    }.items():
        dump = load_dump("tags_" + registry)
        matches: dict[str, str] = {}
        for tag in tags:
            for rid in dump.get(tag, []):
                if not rid.startswith("minecraft:"):
                    matches.setdefault(rid, "#" + tag)
        groups[registry] = matches
    for rid, cls in load_dump("classes")["item"].items():
        if rid.startswith("minecraft:"):
            continue
        if cls.endswith(".GunItem") or (".superbwarfare.item.gun." in cls and
                rid not in {"superbwarfare:repair_tool", "superbwarfare:empty_gun"}):
            groups["item"][rid] = "Gun class"
        elif cls.endswith(("SwordItem", "BowItem", "CrossbowItem", "TridentItem", "DaggerItem", "SpearItem")):
            groups["item"].setdefault(rid, cls.split(".")[-1])
    (REF / "data/search-tags.json").write_text(json.dumps(groups, indent=2, sort_keys=True) + "\n", "utf-8")


def build_data(only: list[str]) -> int:
    live = live_entries()
    items, blocks, entities = load_dump("items"), load_dump("blocks"), load_dump("entities")
    recipes, loot, trades = load_dump("recipes"), load_dump("loot"), load_dump("trades")
    biomes, structures = load_dump("biomes"), load_dump("structures")
    str_biomes, str_sets, dims = load_dump("structure_biomes"), load_dump("structure_sets"), load_dump("dimensions")
    enchants, effects, item_tags = load_dump("enchantments"), load_dump("effects"), load_dump("tags_item")
    registries = load_dump("all_registries")

    owner: dict[str, str] = {}
    assets: dict[str, str] = {}
    langs: dict[str, dict[str, str]] = {}
    in_nbt: dict[str, set[str]] = defaultdict(set)   # entity id -> structure templates
    archives = {path: archive_for(entry) for path, entry in live.items()}
    if lost := [path for path, archive in archives.items() if archive is None]:
        raise SystemExit(f"no local file matches the pinned hash (run scripts/update_prism.py): {', '.join(lost)}")
    with ProcessPoolExecutor(4) as pool:
        scans = dict(zip(live, pool.map(scan_archive, archives.values(), [e["build"] for e in live.values()],
                                        [e["hash"].split(":")[1] for e in live.values()])))
    for path, scan in scans.items():
        langs[path] = scan["lang"]
        for mid in scan["ids"]:
            owner[mid] = path
        for ns in [*scan["bundled"], *scan["assets"]]:
            assets.setdefault(ns, path)
    for path, scan in scans.items():
        for ns in scan["data_ns"]:  # last resort: content registered under a namespace no mod ID or lang file claims
            assets.setdefault(ns, path)
        for where, tokens in scan["nbt"].items():
            for token in tokens:
                if token in entities:
                    in_nbt[token].add(where)

    def home(rid: str) -> str | None:
        ns = rid.split(":")[0]
        if ns == "minecraft":  # several jars ship a minecraft lang file or data folder; none of them owns vanilla
            return None
        return PACK_OWNED.get(ns) or owner.get(ns) or assets.get(ns)

    tags_of: dict[str, list[str]] = defaultdict(list)
    for tag, members in item_tags.items():
        for member in members:
            tags_of[member].append(tag)
    made: dict[str, set[str]] = defaultdict(set)
    used: dict[str, set[str]] = defaultdict(set)
    for rid, recipe in recipes.items():
        outs: set[str] = set()
        ins: set[str] = set()
        walk_recipe(recipe, outs, ins)
        for out in outs:
            made[out].add(rid)
        for ing in ins:
            used[ing].add(rid)
    dropped: dict[str, set[str]] = defaultdict(set)
    for table, body in loot.items():
        found: set[str] = set()
        loot_items(body, found)
        for item in found:
            for real in item_tags.get(item[1:], []) if item.startswith("#") else [item]:
                dropped[real].add(table)
    sold: dict[str, set[str]] = defaultdict(set)
    for prof, levels in trades.items():
        for level, offers in levels.items():
            for offer in offers:
                if " -> " in offer:
                    sold[offer.split(" -> ")[1].split("x ", 1)[1]].add(f"{prof} level {level}")
    spawns: dict[str, set[str]] = defaultdict(set)
    for biome, info in biomes.items():
        for rows_ in info["spawns"].values():
            for row in rows_:
                spawns[row.split(" ")[0]].add(biome)
    over: dict[str, set[str]] = defaultdict(set)
    for sid, body in structures.items():
        for ent in re.findall(r'"type": ?"([a-z0-9_.-]+:[a-z0-9_./-]+)"', json.dumps(body.get("spawn_overrides", {}))):
            over[ent].add(sid)
    biome_dims: dict[str, set[str]] = defaultdict(set)
    for dim, info in dims.items():
        for biome in info["biomes"]:
            biome_dims[biome].add(dim)
    set_of = {s["structure"]: (sid, body["placement"]) for sid, body in str_sets.items() for s in body["structures"]}

    def obtain(iid: str) -> str:
        parts = []
        if made[iid]:
            types = defaultdict(int)
            for rid in made[iid]:
                types[str(recipes[rid].get("type", "?"))] += 1
            parts.append("recipe " + few(f"{t.removeprefix('minecraft:')}×{n}" for t, n in types.items()) + f" [{few(made[iid], 1)}]")
        tables = dropped[iid]
        mined = {t for t in tables if ":blocks/" in t}
        if mined:
            parts.append("mined " + few((t.replace(":blocks/", ":") for t in mined), 2))
        if tables - mined:
            parts.append("loot " + few(tables - mined, 3))
        if sold[iid]:
            parts.append("trade " + few(sold[iid], 2))
        return "; ".join(parts)

    def uses(iid: str) -> str:
        # c: tags are ingredients; tool, armour, and enchantability tags would list half the recipe book
        tags = [t for t in tags_of[iid] if t.startswith("c:") and not t.startswith(("c:tools", "c:armors", "c:enchantables"))]
        found = used[iid] | {r for t in tags for r in used["#" + t]}
        return f"{len(found)}: {few(found, 2)}" if found else ""

    rows: dict[str, list[tuple[str, ...]]] = defaultdict(list)
    stray: dict[str, int] = defaultdict(int)

    def put(kind: str, rid: str, name: str, stats: str = "", source: str = "", used_in: str = "") -> None:
        path = home(rid)
        if path is None:
            if not rid.startswith("minecraft:"):
                stray[rid.split(":")[0]] += 1
            return
        rows[path].append((kind, rid, name, stats, source, used_in))

    def nice(rid: str, prefix: str) -> str:
        path = home(rid)
        return langs.get(path or "", {}).get(f"{prefix}.{rid.replace(':', '.').replace('/', '.')}", "")

    for iid, i in items.items():
        stats = [f"{k} {i[k]:.3g}" if k == "saturation" else f"{k} {i[k]:g}" for k in ("durability", "nutrition", "saturation") if k in i]
        for attr in i.get("attributes", [])[:7]:
            aid, op, amount, slot = attr.split(" ")
            value = f"{float(amount):+.3g}" if op == "ADD_VALUE" else f"{float(amount):+.0%}"
            stats.append(f"{aid.removeprefix('minecraft:').removeprefix('generic.').removeprefix('player.')} {value} {slot.lower()}")
        put("item", iid, i["name"], ", ".join(stats), obtain(iid), uses(iid))
    for bid, b in blocks.items():
        if bid not in items:
            put("block", bid, b["name"], f"hardness {b['hardness']:g}", obtain(bid))
    for eid, e in entities.items():
        a = {k.split(":")[1].removeprefix("generic."): v for k, v in e.get("attributes", {}).items()}
        stats = [e["category"].lower()] + [f"{k.replace('max_', '').replace('attack_', '')} {a[k]:g}" for k in ("max_health", "attack_damage", "armor") if a.get(k)]
        where = []
        if spawns[eid]:
            where.append(f"spawns in {len(spawns[eid])} biomes: {few(spawns[eid], 3)}")
        if over[eid]:
            where.append("structure spawns " + few(over[eid], 3))
        if in_nbt[eid]:
            where.append("placed in " + few(in_nbt[eid], 3))
        if "attributes" in e or where:
            put("entity", eid, e["name"], ", ".join(stats), "; ".join(where), f"loot {e['loot']}" if e["loot"] in loot else "")
        else:
            put("entity-other", eid, e["name"], e["category"].lower())
    for sid, body in structures.items():
        info = set_of.get(sid)
        place = f"{info[0]} spacing {info[1].get('spacing', '?')}/{info[1].get('separation', '?')}" if info else "in no structure set"
        put("structure", sid, nice(sid, "structure"), f"{body.get('type')}, {body.get('step')}",
            f"{place}; {len(str_biomes.get(sid, []))} biomes: {few(str_biomes.get(sid, []), 3)}")
    for bid, info in biomes.items():
        put("biome", bid, nice(bid, "biome"), f"temperature {info['temperature']:g}", "in " + (few(biome_dims[bid]) or "no dimension"),
            f"{sum(map(len, info['spawns'].values()))} spawn rows")
    for did, info in dims.items():
        put("dimension", did, nice(did, "dimension"), info["generator"].rsplit(".", 1)[-1], f"{len(info['biomes'])} biomes")
    for eid, body in enchants.items():
        put("enchantment", eid, nice(eid, "enchantment"), f"max level {body.get('max_level')}", f"on {body.get('supported_items')}")
    for eid, body in effects.items():
        put("effect", eid, body.get("name", ""))
    for reg, kind in NAMED.items():
        for rid in registries.get(reg, []):
            tail, found = rid.replace(":", "."), ""
            for path in {home(rid), home(reg)} - {None}:
                for pre in (kind, "spell", "skill", "school", reg.split(":")[0] + "." + kind, reg.split(":")[1], kind.replace("-", "_")):
                    found = found or langs.get(path, {}).get(f"{pre}.{tail}", "") or langs.get(path, {}).get(f"{pre}.{tail}.name", "")
            put(kind, rid, found, "", f"registry {reg}")
    for path, scan in scans.items():
        rows[path] += [tuple(r) for r in [*scan["data"], *scan["guns"]]]

    out_dir = REF / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    write_search_tags()
    total = 0
    for path in [*live, *PACK_PAGES]:
        if only and path not in only:
            continue
        target = data_file(path)
        if rows[path]:
            clean = [[re.sub(r"[\t\r\n]+|§.", " ", c).strip() for c in r] for r in sorted(set(rows[path]))]
            target.write_text("kind\tid\tname\tstats\tobtain\tused_in\n" + "\n".join("\t".join(r).rstrip("\t") for r in clean) + "\n", "utf-8")
            total += len(clean)
        elif target.exists():
            target.unlink()
    print(f"wrote {total} rows; namespaces with no owner: {dict(sorted(stray.items(), key=lambda x: -x[1]))}")
    return 0


def data_file(path: str) -> Path:
    return REF / "data" / f"{slug_of(path).replace('/', '-')}.tsv"


def data_ids(path: str) -> set[str]:
    tsv = data_file(path)
    if not tsv.is_file():
        return set()
    return {line.split("\t", 2)[1] for line in tsv.read_text("utf-8").splitlines()[1:]}


def cmd_show(ids: list[str]) -> int:
    """Everything the final pack data says about an ID, and which pages mention it."""
    recipes, loot, tags = load_dump("recipes"), load_dump("loot"), load_dump("tags_item")
    for rid in ids:
        print(f"== {rid}")
        for tsv in sorted((REF / "data").glob("*.tsv")):
            for line in tsv.read_text("utf-8").splitlines():
                if line.split("\t")[1] == rid:
                    print(f"[{tsv.stem}] {line}")
        for registry, classes in load_dump("classes").items():
            if rid in classes:
                print(f"class ({registry}): {classes[rid]}")
        for name in ("structures", "structure_sets", "structure_biomes", "biomes", "enchantments", "dimensions"):
            if rid in (dump := load_dump(name)):
                print(f"{name}: {json.dumps(dump[rid])[:3000]}")
        mine = {rid, *(f"#{t}" for t, members in tags.items() if rid in members)}
        print("item tags:", ", ".join(sorted(mine - {rid})) or "none")
        for kind in ("block", "entity", "fluid", "structure", "biome"):
            if found := sorted(f"#{t}" for t, members in load_dump(f"tags_{kind}").items() if rid in members):
                print(f"{kind} tags:", ", ".join(found))
        made, used = [], []
        for recipe_id, recipe in recipes.items():
            outs: set[str] = set()
            ins: set[str] = set()
            walk_recipe(recipe, outs, ins)
            if rid in outs or recipe_id == rid:
                made.append(f"  {recipe_id}: {json.dumps(recipe)[:700]}")
            elif rid in ins or any(t in ins for t in mine if t.startswith("#c:")):
                used.append(recipe_id)
        print(f"made by {len(made)} recipes:", *made[:6], sep="\n")
        print(f"used by {len(used)} recipes: {few(used, 25)}")
        tables = [t for t, body in loot.items() if f'"{rid}"' in json.dumps(body)]
        print(f"in {len(tables)} loot tables: {few(tables, 25)}")
        if rid in loot:
            print(f"loot table: {json.dumps(loot[rid])[:3000]}")
        pages = [p.relative_to(REF).as_posix() for p in REF.rglob("*.md") if rid in p.read_text("utf-8")]
        print("pages:", ", ".join(sorted(pages)) or "none")
    return 0


# --- commands -----------------------------------------------------------------------------------

def cmd_export() -> int:
    """Boot a throwaway server with the current pack and collect its final data."""
    import shutil
    import smoke_test as smoke

    work = CACHE / "server"
    work.mkdir(parents=True, exist_ok=True)
    pack, java = smoke.read_pack(smoke.PACK_TOML), smoke.find_java()
    smoke.install_neoforge(pack, work, java)
    smoke.sync_overlay_and_mods(pack, work)
    smoke.write_eula_and_properties(work, smoke.free_port())
    smoke.wipe_runtime(work)
    dump, classes = work / "kubejs" / "dump", work / "local" / "kubejs" / "export"
    for old in (dump, classes):
        shutil.rmtree(old, ignore_errors=True)
    shutil.copy2(ROOT / "scripts" / "reference_dump.js", work / "kubejs" / "server_scripts" / "zz_reference_dump.js")
    server = smoke.LiveServer(work, java, 1500, 8192)
    try:
        if server.wait_boot():
            return 1
        while not (dump / "_errors.json").is_file() and server.remaining() > 0 and server.wait_line(1) is not None:
            pass
        if not (dump / "_errors.json").is_file():
            print("the dump did not finish; read the server log above")
            return 1
        server.send("kubejs export debug")  # class names, and the original JSON of recipes the codec cannot encode
        while not (classes / "index.json").is_file() and server.remaining() > 0 and server.wait_line(1) is not None:
            pass
        server.drain(5)
    finally:
        server.kill()
    RUNTIME.mkdir(parents=True, exist_ok=True)
    for file in dump.glob("*.json"):
        shutil.copy2(file, RUNTIME / file.name)
    recipes = load_dump("recipes")
    for rid, recipe in recipes.items():
        original = classes / "recipes" / rid.split(":")[0] / f"{rid.split(':')[1]}.json"
        if "encode_error" in recipe and original.is_file():
            recipes[rid] = json.loads(original.read_text("utf-8"))
    (RUNTIME / "recipes.json").write_text(json.dumps(recipes, ensure_ascii=False), "utf-8")
    names = {}
    for file in (classes / "registries").rglob("*.json"):
        rows = {k: v for k, v in json.loads(file.read_text("utf-8")).items() if not v.startswith("net.minecraft.")}
        if rows:
            names[file.relative_to(classes / "registries").as_posix().removesuffix(".json")] = rows
    (RUNTIME / "classes.json").write_text(json.dumps(names), "utf-8")
    for error in json.loads((dump / "_errors.json").read_text("utf-8")):
        print(f"dump error: {error}")
    print(f"wrote {RUNTIME.relative_to(ROOT)}: {len(load_dump('items'))} items, {len(recipes)} recipes")
    return 0


def cmd_stamp(paths: list[str]) -> int:
    lock = Path(__file__).open()  # held until return, so two agents stamping cannot drop each other's rows
    if fcntl:
        fcntl.flock(lock, fcntl.LOCK_EX)
    live, cov, bad = live_entries(), load_coverage(), 0
    for path in paths:
        page = page_of(path)
        if path not in live and path not in PACK_PAGES:
            print(f"not in the pack: {path}")
            bad += 1
            continue
        try:
            head, _ = read_page(page)
        except (OSError, ValueError, tomllib.TOMLDecodeError) as err:
            print(f"{page.relative_to(ROOT)}: {err}")
            bad += 1
            continue
        row = {"page": page.relative_to(REF).as_posix(), "status": head.get("status", "partial"),
               "kind": head.get("kind", "pack"), "evidence": head.get("evidence", []), "gaps": head.get("gaps", []),
               "checked": str(head.get("checked", dt.date.today()))}
        ids: list[str] = []
        if path in live:
            archive = archive_for(live[path])
            if archive is None:
                print(f"{path}: no local file matches the pinned hash (run scripts/update_prism.py)")
                bad += 1
                continue
            with zipfile.ZipFile(archive) as zf:
                ids, deps, bundled = mod_meta(zf, live[path]["build"])
            row |= {**live[path], "mod_ids": ids, "depends": deps, "bundled": bundled}
        row["overrides"] = overrides_for(path, ids)
        cov[path] = row
    cov = {k: v for k, v in cov.items() if k in live or k in PACK_PAGES or page_of(k).is_file()}
    COVERAGE.write_text(json.dumps(dict(sorted(cov.items())), indent=1, ensure_ascii=False) + "\n", "utf-8")
    print(f"stamped {len(paths) - bad} of {len(paths)}")
    return 1 if bad else 0


def cmd_claim(who: str) -> int:
    """Reserve the next queued entry by creating its page, so parallel agents never take the same one."""
    safe = re.sub(r"[^\w .-]", "", who)
    for path in (REF / "QUEUE.txt").read_text("utf-8").split():
        page = page_of(path)
        try:
            page.parent.mkdir(parents=True, exist_ok=True)
            with page.open("x", encoding="utf-8") as fh:
                fh.write(f'''+++
path = "{path}"
kind = "{'pack' if path in PACK_PAGES else 'content'}"
status = "partial"
evidence = []
checked = {dt.date.today()}
gaps = ["claimed by {safe}, not written yet"]
+++

# {slug_of(path)}
''')
        except FileExistsError:
            continue
        print(f"{path}\n  page:  {page.relative_to(ROOT)}" + ("" if path in PACK_PAGES else f"\n  facts: .cache/mod-reference/kit/dossier/{slug_of(path)}.md\n  code:  .cache/mod-reference/src/{slug_of(path)}/"))
        return 0
    print("nothing left to claim")
    return 1


def cmd_index() -> int:
    """INDEX.md and topics/*.md, built from page front matter and tables."""
    catalog = {m["file"]: m for m in json.loads((ROOT / "docs/installed/catalog.json").read_text("utf-8"))["mods"]}
    live = live_entries()
    note = "<!-- Generated by scripts/mod_reference.py index. Edit the entry pages instead. -->\n\n"
    groups: dict[str, list[str]] = defaultdict(list)
    topics: dict[str, list[tuple[str, str, str, str]]] = defaultdict(list)
    for path in [*live, *PACK_PAGES]:
        page = page_of(path)
        if not page.is_file():
            continue
        head, body = read_page(page)
        title = next(iter(re.findall(r"^# (.+)$", body, re.M)), slug_of(path))
        rel = page.relative_to(REF).as_posix()
        first = next((p.strip() for p in body.split("\n\n")[1:] if p.strip() and not p.startswith(("#", "|"))), "")
        first = re.split(r"(?<=[a-z0-9)`][.!?]) ", re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", first.replace("\n", " ")))[0].replace("|", "/")
        row = catalog.get(Path(path).name, {})
        section = row.get("category", "the pack's own additions" if path in PACK_PAGES else "shaders")
        groups[section].append(f"| [{title}]({rel}) | {head.get('kind', 'pack')} | {head.get('status', '')} | {first} |")
        for heading, topic in TOPICS.items():
            for cells in tables_under(body, heading):
                if len(cells) > 1 and "`" in cells[1]:
                    topics[topic].append((cells[0], cells[1], title, rel))
    total = sum(map(len, groups.values()))
    counts: dict[str, dict[str, int]] = {name: defaultdict(int) for name in ("folder", "side", "content")}
    for path, entry in live.items():
        counts["folder"][path.split("/")[0]] += 1
        counts["side"][entry["side"]] += 1
    for tsv in (REF / "data").glob("*.tsv"):
        for line in tsv.read_text("utf-8").splitlines()[1:]:
            counts["content"][line.split("\t")[0]] += 1
    said = {name: ", ".join(f"{k} {v:,}" for k, v in sorted(c.items(), key=lambda x: -x[1])) for name, c in counts.items()}
    lines = [f"{note}# Every entry\n\n{len(live)} packwiz entries and {len(PACK_PAGES)} pages for the pack's own additions; {total} pages written. How to use them: [README.md](README.md).\n\n"
             f"- Entries by folder: {said['folder']}\n- Entries by side: {said['side']}\n- Named IDs in `data/`: {said['content']}\n"]
    for section in sorted(groups):
        lines.append(f"\n## {section.replace('-', ' ').capitalize()} ({len(groups[section])})\n\n| Entry | Kind | Status | What it is |\n|---|---|---|---|")
        lines += sorted(groups[section], key=str.lower)
    (REF / "INDEX.md").write_text("\n".join(lines) + "\n", "utf-8")
    (REF / "topics").mkdir(exist_ok=True)
    for heading, topic in TOPICS.items():
        rows = sorted(set(topics[topic]), key=lambda r: re.sub(r"[^a-z0-9]", "", r[0].lower()))
        table = "\n".join(f"| {n} | {i} | [{t}](../{r}) |".replace("\n", " ") for n, i, t, r in rows)
        (REF / "topics" / f"{topic}.md").write_text(
            f"{note}# {heading}\n\n{len(rows)} rows from the \"{heading}\" tables. The page has the details.\n\n| Name | ID | Page |\n|---|---|---|\n{table}\n", "utf-8")
    print(f"indexed {total} pages, {sum(map(len, topics.values()))} topic rows")
    return 0


def check_problems() -> tuple[dict[str, list[str]], dict[str, Any]]:
    live, cov = live_entries(), load_coverage()
    want = [*live, *PACK_PAGES]
    out: dict[str, list[str]] = defaultdict(list)
    slugs: dict[str, str] = {}
    for path in live:
        if slug_of(path) in slugs:
            out["duplicate"].append(f"{path} and {slugs[slug_of(path)]} share one page name")
        slugs[slug_of(path)] = path
    owner: dict[str, str] = {}
    for path, row in cov.items():
        for mid in row.get("mod_ids", []):
            if mid in owner and path in live and owner[mid] in live:
                out["duplicate"].append(f"mod id {mid}: {owner[mid]} and {path}")
            owner[mid] = path

    def linked(path: str) -> str:
        ids = set(cov.get(path, {}).get("mod_ids", []))
        names = {p for p, r in cov.items() if ids & set(r.get("depends", []))}
        name = page_of(path).name
        for other in pages:
            if f"({name}" in bodies[other] or f"/{name}" in bodies[other]:
                names.add(other)
        names.discard(path)
        return f"; recheck {', '.join(sorted(names))}" if names else ""

    pages, bodies, heads = [], {}, {}
    for path in want:
        page = page_of(path)
        if not page.is_file():
            continue
        try:
            heads[path], bodies[path] = read_page(page)
            pages.append(path)
        except (ValueError, tomllib.TOMLDecodeError) as err:
            out["bad page"].append(f"{page.relative_to(ROOT)}: {err}")
    known = {page_of(p) for p in want}
    for page in [*REF.glob("entries/*.md"), *REF.glob("pack/*.md")]:
        if page not in known:
            path = next((p for p, r in cov.items() if r["page"] == page.relative_to(REF).as_posix()), page.stem)
            out["removed"].append(f"{path}: page {page.relative_to(ROOT)} has no pack entry{linked(path)}")
    for path in cov:
        if path not in want and not page_of(path).is_file():
            out["removed"].append(f"{path}: still in coverage.json{linked(path)}")

    named = explained = 0
    for path in want:
        if path not in bodies:
            out["missing"].append(f"{path}: no page")
            continue
        row, head, body = cov.get(path), heads[path], bodies[path]
        if head.get("path") != path:
            out["bad page"].append(f"{path}: front matter says {head.get('path')!r}")
        if path in live and head.get("kind") not in KINDS:
            out["bad page"].append(f"{path}: kind {head.get('kind')!r}")
        if re.search(r"\b(TODO|TBD|FIXME|placeholder page)\b", body):
            out["bad page"].append(f"{path}: placeholder text")
        if row is None:
            out["missing"].append(f"{path}: page exists but was never stamped")
        else:
            if path in live and row["hash"] != live[path]["hash"]:
                out["stale build"].append(f"{path}: documented {row['build']}, pack has {live[path]['build']}{linked(path)}")
            now = overrides_for(path, row.get("mod_ids", []))
            changed = sorted(k for k in now.keys() | row["overrides"].keys() if now.get(k) != row["overrides"].get(k))
            if changed:
                out["override changed"].append(f"{path}: {', '.join(changed)}")
            if row["status"] != "verified":
                out["incomplete"].append(f"{path}: status {row['status']}: {'; '.join(row['gaps']) or 'no reason given'}")
        ids = data_ids(path)
        gone = uncovered(ids, id_patterns(body))
        named += len(ids)
        explained += len(ids) - len(gone)
        if gone:
            out["unexplained content"].append(f"{path}: {len(gone)} of {len(ids)}: {', '.join(gone[:8])}")
    for page in REF.rglob("*.md"):
        for target in re.findall(r"\]\(([^)#\s]+)(?:#[^)]*)?\)", page.read_text("utf-8")):
            if not re.match(r"[a-z]+:", target) and not (page.parent / target).exists():
                out["broken link"].append(f"{page.relative_to(ROOT)} -> {target}")
    return out, {"entries": len(live), "pack pages": len(PACK_PAGES), "stamped": len(cov), "named ids": named, "explained ids": explained}


def cmd_check() -> int:
    problems, totals = check_problems()
    for kind, rows in problems.items():
        print(f"\n{kind} ({len(rows)})")
        for row in rows:
            print(f"  {row}")
    print("\n" + ", ".join(f"{k}: {v}" for k, v in totals.items()))
    return 1 if problems else 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("command", choices=["export", "data", "index", "stamp", "check", "show", "claim"])
    parser.add_argument("paths", nargs="*")
    args = parser.parse_args()
    if args.command == "stamp":
        return cmd_stamp(args.paths or [*live_entries(), *PACK_PAGES])
    if args.command == "export":
        return cmd_export()
    if args.command == "data":
        return build_data(args.paths)
    if args.command == "index":
        return cmd_index()
    if args.command == "claim":
        return cmd_claim(" ".join(args.paths) or "unnamed agent")
    if args.command == "show":
        return cmd_show(args.paths)
    return cmd_check()


if __name__ == "__main__":
    sys.exit(main())
