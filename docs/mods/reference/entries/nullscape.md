+++
path = "mods/nullscape.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Nullscape

Nullscape (`nullscape`, `Nullscape_1.21.x_v1.2.14.jar`, `both` sides, `modLoader = "lowcodefml"`, Stardust Labs License, author `Stardust Labs`, credits `Starmute`, `catter1`) is a data-only End overhaul adding alien terrain, `3` biomes, and `2` structures (`5` TSV rows, `0` lang keys, `0` mixins).

## In this pack

- **Build:** `Nullscape_1.21.x_v1.2.14.jar` (`sha1:ae8e1cbd5de6cf6f450bb44cd69cd284dad690dd`, CurseForge `570354` / file `7078265`, `side = "both"`, `pack/mods/nullscape.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `minecraft` `[1.21,1.22)` (`mandatory = true`), `neoforge` `[21,)` (`mandatory = false`). No mod dependencies.
- **Mixins / code:** None (`lowcodefml` data-only jar).
- **Pack overrides:** None under `pack/`.
- **Runtime configs (Cristel Lib `cristellib/nullscape/structure_{toggle,placement}_config.json5`):**
  - `dragon_skeleton`: enabled, `spacing = 22`, `separation = 12`, `salt = 461798080`.
  - `rift`: enabled, `spacing = 20`, `separation = 12`, `salt = 917305732`.
  - `minecraft:end_cities`: `minecraft:end_city` enabled, `spacing = 26`, `separation = 18`, `salt = 10387313`.

## Dimensions, biomes and structures

| Name | ID | Notes |
| --- | --- | --- |
| — | `nullscape:crystal_peaks` | biome, temp `0.5`, in `minecraft:the_end` and `excessive_utilities:quantum_quarry_end`, `55` spawn rows |
| — | `nullscape:shadowlands` | biome, temp `2`, in `minecraft:the_end` and `excessive_utilities:quantum_quarry_end`, `56` spawn rows |
| — | `nullscape:void_barrens` | biome, temp `0.5`, in `minecraft:the_end` and `excessive_utilities:quantum_quarry_end`, `55` spawn rows |
| — | `nullscape:dragon_skeleton` | `minecraft:jigsaw`, `surface_structures`, runtime `spacing 44/24`, in `nullscape:shadowlands` |
| — | `nullscape:rift` | `minecraft:jigsaw`, `surface_structures`, runtime `spacing 40/24`, in `nullscape:shadowlands` |

## Technical behaviour

- **2× spacing difference:** Runtime TSV spacing/separation for `nullscape:dragon_skeleton` (`44/24`) and `nullscape:rift` (`40/24`) is exactly 2× Cristel Lib's generated placement config values (`22/12` and `20/12`).
- **Vanilla `data/minecraft/` overrides:** Replaces `dimension/the_end.json`, `dimension_type/the_end.json`, `worldgen/noise_settings/{end,end_island}.json`, `worldgen/density_function/end/map_simple_terrain.json`, `worldgen/structure_set/end_cities.json`, all `5` vanilla End biomes (`end_barrens`, `end_highlands`, `end_midlands`, `small_end_islands`, `the_end`), `loot_table/blocks/amethyst_block.json`, block tags (`base_stone_overworld`, `glowstone`, `infiniburn_end`, `sculk_replaceable_world_gen`), and biome tags (`has_structure/end_city`, `is_end`).
- **Doc alignment:** Matches `docs/mods/worldgen.md:20` and `docs/mods/rules.md:28`.

## Integrations

- **End stack:** Runs alongside [Unusual End](unusual-end.md) and `betterend` (BetterEnd: New Dawn); Stardust Labs companion to [Terralith](terralith.md).
- **Quarry integration:** All `3` biomes appear in `excessive_utilities:quantum_quarry_end` in the runtime TSV.

## Evidence

- `pack/mods/nullscape.pw.toml` (`Nullscape_1.21.x_v1.2.14.jar`, sha1 `ae8e1cbd5de6cf6f450bb44cd69cd284dad690dd`, CurseForge `570354` / `7078265`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, and `data/minecraft/` override listing.
- Runtime configs: `cristellib/nullscape/structure_{toggle,placement}_config.json5`.
- Runtime inventory: `docs/mods/reference/data/nullscape.tsv` (`3` biomes, `2` structures).
