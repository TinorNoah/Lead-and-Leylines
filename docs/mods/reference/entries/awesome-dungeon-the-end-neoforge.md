+++
path = "mods/awesome-dungeon-the-end-neoforge.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Awesome Dungeon The End edition - Neoforge

Awesome Dungeon The End edition (`awesomedungeonend`, `awesomedungeonend-neoforge-1.21.1-3.1.1.jar`, `both` sides, All Rights Reserved, author `JTorLeon Studios`) adds `5` End dungeon structures to `minecraft:end_highlands` and `minecraft:end_midlands` (`5` TSV rows, `0` lang keys, `0` mixins).

## In this pack

- **Build:** `awesomedungeonend-neoforge-1.21.1-3.1.1.jar` (`sha1:7700b06f808800aad9699dd98ac699ce7892c93f`, CurseForge `537531` / file `7061818`, `side = "both"`, `pack/mods/awesome-dungeon-the-end-neoforge.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1,)`), `minecraft` (`[1.21.1,)`), and `libraryferret` (`[4.0.0,)`).
- **Mixins:** None (commented out in `META-INF/neoforge.mods.toml`).
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `awesomedungeonend_1.properties`: all `5` structures enabled (`boolean.<name>.enable=true`); `aws_all_end_structures` `spacing = 20`, `separation = 15`, `salt = 49082056`.
  - Cristel Lib (`cristellib/awesomedungeonend/structure_{toggle,placement}_config.json5`): all `5` enabled in `aws_end_structure` with `spacing = 20`, `separation = 15`, `salt = 19482856`.

## Dimensions, biomes and structures

All `5` structures use type `awesomedungeonend:awesome_end_structure` (`surface_structures`) in structure set `awesomedungeonend:aws_end_structure` (`spacing 20/15`, biomes `minecraft:end_highlands`, `minecraft:end_midlands`).

| Name | ID | Notes |
| --- | --- | --- |
| — | `awesomedungeonend:end_castle_evoker` | `aws_end_structure`, `spacing 20/15`; `minecraft:end_highlands`, `minecraft:end_midlands` |
| — | `awesomedungeonend:end_hardcastle` | `aws_end_structure`, `spacing 20/15`; `minecraft:end_highlands`, `minecraft:end_midlands` |
| — | `awesomedungeonend:end_palace` | `aws_end_structure`, `spacing 20/15`; `minecraft:end_highlands`, `minecraft:end_midlands` |
| — | `awesomedungeonend:end_pill` | `aws_end_structure`, `spacing 20/15`; `minecraft:end_highlands`, `minecraft:end_midlands` |
| — | `awesomedungeonend:end_pyramid` | `aws_end_structure`, `spacing 20/15`; `minecraft:end_highlands`, `minecraft:end_midlands` |

## Technical behaviour

- **Loot:** Ships `1` chest loot table (`data/awesomedungeonend/loot_table/chests/awesome_dungeon.json`).
- **Legacy data & format:** `pack.mcmeta` declares `pack_format = 15`, and `6` advancement JSONs sit in the legacy plural folder `data/awesomedungeonend/advancements/` (`root.json` plus `5` `find_normal.json` files), which 1.21.1's singular `advancement/` loader ignores.
- **Config salt mismatch:** `awesomedungeonend_1.properties` lists `aws_all_end_structures.salt = 49082056` while Cristel Lib's generated config lists `aws_end_structure.salt = 19482856`.

## Integrations

- **Required:** `libraryferret` (`[4.0.0,)`).

## Evidence

- `pack/mods/awesome-dungeon-the-end-neoforge.pw.toml` (`awesomedungeonend-neoforge-1.21.1-3.1.1.jar`, sha1 `7700b06f808800aad9699dd98ac699ce7892c93f`, CurseForge `537531` / `7061818`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and jar data file listing.
- Runtime configs: `awesomedungeonend_1.properties`, `cristellib/awesomedungeonend/structure_{toggle,placement}_config.json5`.
- Runtime inventory: `docs/mods/reference/data/awesome-dungeon-the-end-neoforge.tsv` (`5` structures).
