+++
path = "mods/harvest-with-ease.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Harvest with ease

Harvest with ease (`harvest_with_ease`, `harvest-with-ease-neoforge-1.21-9.4.0.jar`, `both` sides, GPL-3.0-or-later, authors `Crystal Spider, Moonstone Webber, Noir`) enables right-click crop harvesting without breaking blocks (`0` TSV rows, `0` lang keys, `0` active mixins).

## In this pack

- **Build:** `harvest-with-ease-neoforge-1.21-9.4.0.jar` (`sha1:26d0f6f428f04110351f0274fda4ffe3620df38d`, CurseForge `602171` / file `5968872`, `side = "both"`, `pack/mods/harvest-with-ease.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0,)`), `minecraft` (`[1.21,)`), and `cobweb` (`[1.1.2,)`, `AFTER`).
- **Mixins:** Both `harvest_with_ease.mixins.json` and `harvest_with_ease.neoforge.mixins.json` are empty (`0` mixins).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`harvest_with_ease-common.toml`):**
  - `[compatibility]`: `crops = []`, `blacklist = []`.
  - `[balancing]`: `"require hoe" = false`, `"damage on harvest" = 0`, `"exhaustion multiplier" = 1.0`, `"exp on harvest" = 0`, `"gather drops" = false`.
  - `[multiharvest]`: `tiers = ["none", "wood", "stone", "iron", "gold", "diamond", "netherite"]`, `"multi-harvest starting tier" = "wood"`, `"starting harvest area size" = "SINGLE"`, `"area increment step" = "NONE"`.

## Technical behaviour

- **Default multi-harvest state:** With `"starting harvest area size" = "SINGLE"` and `"area increment step" = "NONE"`, multi-harvest is effectively disabled out of the box (right-click harvests a single 1×1 crop at a time).
- **Metadata & docs:** `pack.mcmeta` declares `pack_format = 34`. Matches `docs/mods/utility.md:58`.

## Integrations

- **Required library:** `cobweb` (`[1.1.2,)`).

## Evidence

- `pack/mods/harvest-with-ease.pw.toml` (`harvest-with-ease-neoforge-1.21-9.4.0.jar`, sha1 `26d0f6f428f04110351f0274fda4ffe3620df38d`, CurseForge `602171` / `5968872`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin configs from dossier.
- Runtime config: `harvest_with_ease-common.toml`.
