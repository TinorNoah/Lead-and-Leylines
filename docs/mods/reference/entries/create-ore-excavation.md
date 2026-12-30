+++
path = "mods/create-ore-excavation.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Ore Excavation

Create Ore Excavation (`createoreexcavation`, `createoreexcavation-1.21-1.6.8.jar`, `both` sides, MIT License, author `tom5454`) adds rotational-force ore drilling machines, fluid well extractors, and chunk-based ore/fluid veins for [Create](create.md) (`14` TSV rows: `3` blocks + `11` items, `0` empty-obtain).

## In this pack

- **Build:** `createoreexcavation-1.21-1.6.8.jar` (`sha1:9a76b86ec7470d4bd7332f22d6e50a3693098c10`, CurseForge `649832` / file `7199305`, `side = "both"`, `pack/mods/create-ore-excavation.pw.toml`).
- **Dependencies:** Requires `neoforge` (`[21.1,)`), `minecraft` (`[1.21,1.21.1]`), and [Create](create.md) (`[6.0.7,)`). Optional: `kubejs` (`[2101.7.2-build.295,)`) and `kubejs_create` (`[2101.3.1-build.14,)`).
- **Mixins:** None.
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `createoreexcavation-server.toml`: `importantInfo = true`, `finiteAmountBase = 1000` (range `> 1`), `defaultInfinite = true`, `maxExtractorsPerVein = 0` (range `0..64`, `0` = infinite), `veinFinderNear = 1` (range `1..8` chunks), `veinFinderFar = 25` (range `1..1000`), `veinFinderCd = 100` (range `10..1000` ticks).
  - `createoreexcavation-common.toml`: `importantInfo = true` (notice pointing users to the server config).

## Resources, machines and logistics

### Multiblock helper blocks (`3` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Multiblock IO | `createoreexcavation:io_block` | hardness 10 |
| Multiblock Rotational Input | `createoreexcavation:kinetic_input` | hardness 10 |
| Multiblock | `createoreexcavation:multiblock` | hardness 10 |

### Drills, machines, tools, and raw ores (`11` `item` rows)

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Diamond Drill | `createoreexcavation:diamond_drill` | `crafting_shaped` ×1 (`createoreexcavation:diamond_drill`); used in `minecraft:netherite_drill_smithing` |
| Iron Drill | `createoreexcavation:drill` | `crafting_shaped` ×1 (`createoreexcavation:drill`); used in `createoreexcavation:diamond_drill` |
| Drilling Machine | `createoreexcavation:drilling_machine` | `create:mechanical_crafting` ×1 (`createoreexcavation:drilling_machine`); mined |
| Fluid Well Extractor | `createoreexcavation:extractor` | `create:mechanical_crafting` ×1 (`createoreexcavation:extractor`); mined |
| Netherite Drill | `createoreexcavation:netherite_drill` | `smithing_transform` ×1 (`minecraft:netherite_drill_smithing`); used in `drilling/hardened_diamond`, `drilling/netherite` |
| Raw Diamond | `createoreexcavation:raw_diamond` | `createoreexcavation:drilling` ×2 (`drilling/diamond` +1); used in `cutting/diamond_cutting`, `ore_vein_type/diamond` (+1) |
| Raw Emerald | `createoreexcavation:raw_emerald` | `createoreexcavation:drilling` ×1 (`drilling/emerald`); used in `cutting/emerald_cutting`, `ore_vein_type/emerald` |
| Raw Redstone | `createoreexcavation:raw_redstone` | `createoreexcavation:drilling` ×1 (`drilling/redstone`); used in `crushing/redstone_crushing`, `milling/redstone_milling` (+1) |
| Sample Drill | `createoreexcavation:sample_drill` | `create:mechanical_crafting` ×1 (`createoreexcavation:sample_drill`); mined |
| Ore Vein Atlas | `createoreexcavation:vein_atlas` | `crafting_shaped` ×1 (`createoreexcavation:vein_atlas`) |
| Ore Vein Finder | `createoreexcavation:vein_finder` | `crafting_shaped` ×1 (`createoreexcavation:vein_finder`) |

## Technical behaviour

- **Worldgen & built-in veins:** The jar ships `15` `ore_vein_type` recipes (`coal`, `copper`, `diamond`, `emerald`, `glowstone`, `gold`, `hardened_diamond`, `iron`, `lapis`, `nether_gold`, `netherite`, `quartz`, `redstone`, `water`, `zinc`), `14` corresponding `drilling/` recipes, `1` `extractor/water` recipe, and `1` ComputerCraft turtle upgrade (`data/createoreexcavation/computercraft/turtle_upgrade/vein_finder.json`).
- **Commands (`COECommand.java`, permission level `2`):** `/coe setvein`, `/coe removevein`, `/coe locate`.
- **Doc drift (`docs/mods/phase2-followups.md:14`):** That note lists `modId="kubejs"` as having an unspecified (mandatory) dependency type. In `createoreexcavation-1.21-1.6.8.jar`'s `META-INF/neoforge.mods.toml`, both `kubejs` and `kubejs_create` explicitly declare `type="optional"`.
- **Legacy plural `data/` folders:** Alongside the active 1.21.1 singular folders (`data/createoreexcavation/recipe/` ×41, `loot_table/` ×3, `advancement/` ×4, `tags/` ×1; `data/minecraft/recipe/netherite_drill_smithing.json`), the jar also contains empty directory entries for legacy plural folders (`advancements/`, `loot_tables/`, `recipes/`, `tags/items/`, `minecraft/recipes/`, `minecraft/advancements/`, `minecraft/tags/blocks/`).

## Integrations

- **Required:** [Create](create.md).
- **Optional:** `kubejs` (installed), `kubejs_create` (not installed — Create Ore Excavation registers its own fallback `ProcessingOutputJS`), ComputerCraft turtle upgrade JSON.

## Evidence

- `pack/mods/create-ore-excavation.pw.toml` (`createoreexcavation-1.21-1.6.8.jar`, sha1 `9a76b86ec7470d4bd7332f22d6e50a3693098c10`, CurseForge `649832` / `7199305`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, decompiled `COECommand.java`.
- Runtime configs: `createoreexcavation-{server,common}.toml`.
- Runtime inventory: `docs/mods/reference/data/create-ore-excavation.tsv` (`3` blocks, `11` items, `0` empty-obtain).
