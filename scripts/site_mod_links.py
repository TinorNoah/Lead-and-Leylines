#!/usr/bin/env python3
"""Write site/src/data/mod-links.json: which installed mods each mod requires.

Reads the required dependencies every jar declares (neoforge.mods.toml), so the site never
guesses links from names. Rerun after adding, removing or updating mods:

    python scripts/site_mod_links.py "<instance>/.minecraft/mods"
"""

import io
import json
import re
import sys
import tomllib
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IGNORED = {"minecraft", "neoforge", "forge", "java", "fml", "javafml"}


def read_jar(data) -> tuple[set[str], set[str], set[str]]:
    """Return (own ids, ids bundled inside, required ids) for one jar."""
    own, bundled, required = set(), set(), set()
    with zipfile.ZipFile(data) as jar:
        names = set(jar.namelist())
        if "META-INF/neoforge.mods.toml" in names:
            text = jar.read("META-INF/neoforge.mods.toml").decode("utf-8-sig", "replace")
            try:
                meta = tomllib.loads(text)
            except tomllib.TOMLDecodeError:
                # Night Config accepts raw newlines and tabs in strings; tomllib does not.
                meta = tomllib.loads(re.sub(r'(?<!["])"(?!")[^"]*"(?!")', lambda m: re.sub(r"[\n\t\r]", " ", m[0]), text))
            own = {m["modId"] for m in meta.get("mods", []) if "modId" in m}
            deps = meta.get("dependencies", {})
            for group in deps.values() if isinstance(deps, dict) else [deps]:
                for dep in group if isinstance(group, list) else [group]:
                    kind = str(dep.get("type", "required" if dep.get("mandatory", True) else "optional")).lower()
                    if kind == "required":
                        required.add(dep["modId"])
        for name in names:
            if name.startswith("META-INF/jarjar/") and name.endswith(".jar"):
                inner_own, inner_bundled, _ = read_jar(io.BytesIO(jar.read(name)))
                bundled |= inner_own | inner_bundled
    return own, bundled, required - IGNORED


def main() -> None:
    mods_dir = Path(sys.argv[1])
    catalog = json.loads((ROOT / "docs/installed/catalog.json").read_text(encoding="utf-8"))
    jars, missing, failed = {}, [], []
    for mod in catalog["mods"]:
        if not mod["filename"].endswith(".jar"):
            continue
        path = mods_dir / mod["filename"]
        if not path.exists():
            missing.append(mod["filename"])
            continue
        try:
            jars[mod["file"]] = read_jar(path)
        except (zipfile.BadZipFile, tomllib.TOMLDecodeError, KeyError) as error:
            failed.append(f"{mod['filename']}: {error}")

    provider = {}
    for file, (_, bundled, _) in jars.items():
        for mod_id in bundled:
            provider.setdefault(mod_id, file)
    for file, (own, _, _) in jars.items():
        provider.update(dict.fromkeys(own, file))

    links, unresolved = {}, set()
    for file, (own, bundled, required) in sorted(jars.items()):
        targets = set()
        for mod_id in required - own - bundled:
            if mod_id in provider:
                targets.add(provider[mod_id])
            else:
                unresolved.add(f"{file} -> {mod_id}")
        if targets - {file}:
            links[file] = sorted(targets - {file})

    out = ROOT / "site/src/data/mod-links.json"
    out.write_text(json.dumps(links, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"{len(jars)} jars read, {len(links)} mods need another, {sum(map(len, links.values()))} links")
    for label, items in (("not in folder", missing), ("unreadable", failed), ("not installed", sorted(unresolved))):
        if items:
            print(f"{label} ({len(items)}): " + "; ".join(items[:12]))


if __name__ == "__main__":
    main()
