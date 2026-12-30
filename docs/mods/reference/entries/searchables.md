+++
path = "mods/searchables.pw.toml"
kind = "library"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# Searchables

Searchables (`searchables`, `Searchables-neoforge-1.21.1-1.0.2.jar`, `client` side, MIT license, author `Jaredlll08`) is a UI library providing search bars with autocomplete and search-type filtering. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `Searchables-neoforge-1.21.1-1.0.2.jar` (`side = "client"`, `pack/mods/searchables.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[4,)` and `minecraft` `[1.21.1]`. No access transformer and no nested JarJar libraries.
- **Mixins (`defaultRequire = 1`, refmap `searchables.refmap.json`):**
  - `searchables.mixins.json` (`JAVA_18`): `0` common, `0` server, `1` client accessor (`AccessEditBox`).
  - `searchables.neoforge.mixins.json` (`JAVA_21`): empty (`0` mixins).

## Integrations

- **Required by:** [controlling](controlling.md) (`>=1.0.1`).

## Evidence

- `pack/mods/searchables.pw.toml` (`Searchables-neoforge-1.21.1-1.0.2.jar`, sha1 `5b8a0b43a474c066371b2e16f9bfb88622552a74`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `searchables.mixins.json`, `searchables.neoforge.mixins.json`.
