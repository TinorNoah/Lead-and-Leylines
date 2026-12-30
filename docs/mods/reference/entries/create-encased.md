+++
path = "mods/create-encased.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Encased

Create Encased (`createcasing`, `Create-Encased-1.21.1-1.10.1-fix1.jar`, `both` sides, MIT license, author `iglee42`) adds encased variants of Create shafts, cogwheels, gearboxes, mixers, presses, depots, belts, and chain drives across vanilla, Create, and decorative casings (`781` TSV rows: `42` blocks + `739` items, `466` empty-obtain).

## In this pack

- **Build:** `Create-Encased-1.21.1-1.10.1-fix1.jar` (`side = "both"`, `pack/mods/create-encased.pw.toml`).
- **Existing docs:** Mentioned in `docs/mods/configs.md:11` (KubeJS dependency) and `docs/mods/content.md:110`.
- **Pack orphan-loot overrides (`pack/global_packs/required_data/lead-leylines-orphan-loot/data/createcasing/loot_table/blocks/`):** Ships `8` loot tables (`brass_slicer`, `copper_slicer`, `creative_slicer`, `industrial_iron_slicer`, `railway_slicer`, `refined_radiance_slicer`, `shadow_steel_slicer`, `weathered_iron_slicer`) to silence orphan loot warnings when Slice & Dice is absent.
- **Runtime config (`createcasing-common.toml`):** `casingBlockSwappable = true`, `shaftCogwheelsSwappable = true`, `configurableGearboxRequiresShaft = true`, `configurableGearboxChangeTwoFaces = false`, `encasedBlocksUsesOwnKeys = false`, `shouldWoodenShaftBreak = false`, `shouldGlassShaftBreak = false`, `maxSpeedWoodenShaft = 32`.

## Resources, machines and logistics

### Blocks without standalone item rows (`42` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Andesite Encased Andesite Fluid Pipe | `createcasing:andesite_encased_andesite_fluid_pipe` | hardness 3 |
| Andesite Encased Brass Fluid Pipe | `createcasing:andesite_encased_brass_fluid_pipe` | hardness 3 |
| Andesite Encased Fluid Pipe | `createcasing:andesite_encased_fluid_pipe` | hardness 3 |
| Andesite Encased Zinc Fluid Pipe | `createcasing:andesite_encased_zinc_fluid_pipe` | hardness 3 |
| Andesite Glass Fluid Pipe | `createcasing:andesite_glass_fluid_pipe` | hardness 3 |
| Brass Encased Andesite Fluid Pipe | `createcasing:brass_encased_andesite_fluid_pipe` | hardness 3 |
| Brass Encased Brass Fluid Pipe | `createcasing:brass_encased_brass_fluid_pipe` | hardness 3 |
| Brass Encased Fluid Pipe | `createcasing:brass_encased_fluid_pipe` | hardness 3 |
| Brass Encased Zinc Fluid Pipe | `createcasing:brass_encased_zinc_fluid_pipe` | hardness 3 |
| Brass Glass Fluid Pipe | `createcasing:brass_glass_fluid_pipe` | hardness 3 |
| Copper Encased Andesite Fluid Pipe | `createcasing:copper_encased_andesite_fluid_pipe` | hardness 3 |
| Copper Encased Brass Fluid Pipe | `createcasing:copper_encased_brass_fluid_pipe` | hardness 3 |
| Copper Encased Zinc Fluid Pipe | `createcasing:copper_encased_zinc_fluid_pipe` | hardness 3 |
| Creative Encased Andesite Fluid Pipe | `createcasing:creative_encased_andesite_fluid_pipe` | hardness 3 |
| Creative Encased Brass Fluid Pipe | `createcasing:creative_encased_brass_fluid_pipe` | hardness 3 |
| Creative Encased Fluid Pipe | `createcasing:creative_encased_fluid_pipe` | hardness 3 |
| Creative Encased Zinc Fluid Pipe | `createcasing:creative_encased_zinc_fluid_pipe` | hardness 3 |
| Industrial Iron Encased Andesite Fluid Pipe | `createcasing:industrial_iron_encased_andesite_fluid_pipe` | hardness 3 |
| Industrial Iron Encased Brass Fluid Pipe | `createcasing:industrial_iron_encased_brass_fluid_pipe` | hardness 3 |
| Industrial Iron Encased Fluid Pipe | `createcasing:industrial_iron_encased_fluid_pipe` | hardness 3 |
| Industrial Iron Encased Zinc Fluid Pipe | `createcasing:industrial_iron_encased_zinc_fluid_pipe` | hardness 3 |
| Train Encased Andesite Fluid Pipe | `createcasing:railway_encased_andesite_fluid_pipe` | hardness 3 |
| Train Encased Brass Fluid Pipe | `createcasing:railway_encased_brass_fluid_pipe` | hardness 3 |
| Train Encased Fluid Pipe | `createcasing:railway_encased_fluid_pipe` | hardness 3 |
| Train Encased Zinc Fluid Pipe | `createcasing:railway_encased_zinc_fluid_pipe` | hardness 3 |
| Refined Radiance Encased Andesite Fluid Pipe | `createcasing:refined_radiance_encased_andesite_fluid_pipe` | hardness 3 |
| Refined Radiance Encased Brass Fluid Pipe | `createcasing:refined_radiance_encased_brass_fluid_pipe` | hardness 3 |
| Refined Radiance Encased Fluid Pipe | `createcasing:refined_radiance_encased_fluid_pipe` | hardness 3 |
| Refined Radiance Encased Zinc Fluid Pipe | `createcasing:refined_radiance_encased_zinc_fluid_pipe` | hardness 3 |
| Shadow Steel Encased Andesite Fluid Pipe | `createcasing:shadow_steel_encased_andesite_fluid_pipe` | hardness 3 |
| Shadow Steel Encased Brass Fluid Pipe | `createcasing:shadow_steel_encased_brass_fluid_pipe` | hardness 3 |
| Shadow Steel Encased Fluid Pipe | `createcasing:shadow_steel_encased_fluid_pipe` | hardness 3 |
| Shadow Steel Encased Zinc Fluid Pipe | `createcasing:shadow_steel_encased_zinc_fluid_pipe` | hardness 3 |
| Weathered Iron Encased Andesite Fluid Pipe | `createcasing:weathered_iron_encased_andesite_fluid_pipe` | hardness 3 |
| Weathered Iron Encased Brass Fluid Pipe | `createcasing:weathered_iron_encased_brass_fluid_pipe` | hardness 3 |
| Weathered Iron Encased Fluid Pipe | `createcasing:weathered_iron_encased_fluid_pipe` | hardness 3 |
| Weathered Iron Encased Zinc Fluid Pipe | `createcasing:weathered_iron_encased_zinc_fluid_pipe` | hardness 3 |
| Zinc Encased Andesite Fluid Pipe | `createcasing:zinc_encased_andesite_fluid_pipe` | hardness 3 |
| Zinc Encased Brass Fluid Pipe | `createcasing:zinc_encased_brass_fluid_pipe` | hardness 3 |
| Zinc Encased Fluid Pipe | `createcasing:zinc_encased_fluid_pipe` | hardness 3 |
| Zinc Encased Zinc Fluid Pipe | `createcasing:zinc_encased_zinc_fluid_pipe` | hardness 3 |
| Zinc Glass Fluid Pipe | `createcasing:zinc_glass_fluid_pipe` | hardness 3 |

### Encased kinetics, gearboxes, shafts, and parts (`739` `item` rows)

The **`466` empty-obtain items** consist of:
- `464` `*_encased_*` in-world encased variants (applied by right-clicking shafts/cogwheels/machines with casings).
- `createcasing:vertical_creative_gearbox` (creative-only).
- `createcasing:zinc_sheet` (unified/replaced at runtime).

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Acacia Cogwheel | `createcasing:acacia_cogwheel` | mined createcasing:acacia_cogwheel, createcasing:andesite_encased_acacia_cogwheel (+9) |
| Acacia Large Cogwheel | `createcasing:acacia_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/acacia_manual_only (+1)]; mine... |
| Acacia Shaft | `createcasing:acacia_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/acacia]; mined createcasing:acacia_shaft, createcasing:andesit... |
| Andesite Automatic Clutch | `createcasing:andesite_automatic_clutch` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/auto_clutch (+2)]; mined createcasing:andesite... |
| Andesite Cogwheel | `createcasing:andesite_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/cogwheels/andesite_manual_only (+1)]; mined cr... |
| Andesite Configurable Gearbox | `createcasing:andesite_configurable_gearbox` | recipe crafting_shaped×1, crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearbox (+2)];... |
| Andesite Encased Acacia Cogwheel | `createcasing:andesite_encased_acacia_cogwheel` | — |
| Andesite Encased Acacia Large Cogwheel | `createcasing:andesite_encased_acacia_large_cogwheel` | — |
| Andesite Encased Acacia Shaft | `createcasing:andesite_encased_acacia_shaft` | — |
| Andesite Encased Andesite Cogwheel | `createcasing:andesite_encased_andesite_cogwheel` | — |
| Andesite Encased Andesite Large Cogwheel | `createcasing:andesite_encased_andesite_large_cogwheel` | — |
| Andesite Encased Bamboo Cogwheel | `createcasing:andesite_encased_bamboo_cogwheel` | — |
| Andesite Encased Bamboo Large Cogwheel | `createcasing:andesite_encased_bamboo_large_cogwheel` | — |
| Andesite Encased Bamboo Shaft | `createcasing:andesite_encased_bamboo_shaft` | — |
| Andesite Encased Birch Cogwheel | `createcasing:andesite_encased_birch_cogwheel` | — |
| Andesite Encased Birch Large Cogwheel | `createcasing:andesite_encased_birch_large_cogwheel` | — |
| Andesite Encased Birch Shaft | `createcasing:andesite_encased_birch_shaft` | — |
| Andesite Encased Brass Cogwheel | `createcasing:andesite_encased_brass_cogwheel` | — |
| Andesite Encased Brass Large Cogwheel | `createcasing:andesite_encased_brass_large_cogwheel` | — |
| Andesite Encased Brass Shaft | `createcasing:andesite_encased_brass_shaft` | — |
| Andesite Encased Cherry Cogwheel | `createcasing:andesite_encased_cherry_cogwheel` | — |
| Andesite Encased Cherry Large Cogwheel | `createcasing:andesite_encased_cherry_large_cogwheel` | — |
| Andesite Encased Cherry Shaft | `createcasing:andesite_encased_cherry_shaft` | — |
| Andesite Encased Copper Cogwheel | `createcasing:andesite_encased_copper_cogwheel` | — |
| Andesite Encased Copper Large Cogwheel | `createcasing:andesite_encased_copper_large_cogwheel` | — |
| Andesite Encased Copper Shaft | `createcasing:andesite_encased_copper_shaft` | — |
| Andesite Encased Crimson Cogwheel | `createcasing:andesite_encased_crimson_cogwheel` | — |
| Andesite Encased Crimson Large Cogwheel | `createcasing:andesite_encased_crimson_large_cogwheel` | — |
| Andesite Encased Crimson Shaft | `createcasing:andesite_encased_crimson_shaft` | — |
| Andesite Encased Dark Oak Cogwheel | `createcasing:andesite_encased_dark_oak_cogwheel` | — |
| Andesite Encased Dark Oak Large Cogwheel | `createcasing:andesite_encased_dark_oak_large_cogwheel` | — |
| Andesite Encased Dark Oak Shaft | `createcasing:andesite_encased_dark_oak_shaft` | — |
| Andesite Encased Glass Shaft | `createcasing:andesite_encased_glass_shaft` | — |
| Andesite Encased Jungle Cogwheel | `createcasing:andesite_encased_jungle_cogwheel` | — |
| Andesite Encased Jungle Large Cogwheel | `createcasing:andesite_encased_jungle_large_cogwheel` | — |
| Andesite Encased Jungle Shaft | `createcasing:andesite_encased_jungle_shaft` | — |
| Andesite Encased Mangrove Cogwheel | `createcasing:andesite_encased_mangrove_cogwheel` | — |
| Andesite Encased Mangrove Large Cogwheel | `createcasing:andesite_encased_mangrove_large_cogwheel` | — |
| Andesite Encased Mangrove Shaft | `createcasing:andesite_encased_mangrove_shaft` | — |
| Andesite Encased MLDEG Shaft | `createcasing:andesite_encased_mldeg_shaft` | — |
| Andesite Encased Oak Cogwheel | `createcasing:andesite_encased_oak_cogwheel` | — |
| Andesite Encased Oak Large Cogwheel | `createcasing:andesite_encased_oak_large_cogwheel` | — |
| Andesite Encased Oak Shaft | `createcasing:andesite_encased_oak_shaft` | — |
| Andesite Encased Spruce Shaft | `createcasing:andesite_encased_spruce_shaft` | — |
| Andesite Encased Warped Cogwheel | `createcasing:andesite_encased_warped_cogwheel` | — |
| Andesite Encased Warped Large Cogwheel | `createcasing:andesite_encased_warped_large_cogwheel` | — |
| Andesite Encased Warped Shaft | `createcasing:andesite_encased_warped_shaft` | — |
| Andesite Encased Zinc Cogwheel | `createcasing:andesite_encased_zinc_cogwheel` | — |
| Andesite Encased Zinc Large Cogwheel | `createcasing:andesite_encased_zinc_large_cogwheel` | — |
| Andesite Encased Zinc Shaft | `createcasing:andesite_encased_zinc_shaft` | — |
| Andesite Fluid Pipe | `createcasing:andesite_fluid_pipe` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_pipes/andesite_manual_only (+1)]; mined ... |
| Andesite Fluid Tank | `createcasing:andesite_fluid_tank` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_tanks/andesite_manual_only (+1)]; mined ... |
| Andesite Fluid Valve | `createcasing:andesite_fluid_valve` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_valves/andesite_manual_only (+1)]; mined... |
| Andesite Hose Pulley | `createcasing:andesite_hose_pulley` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/hose_pulleys/andesite_manual_only (+1)]; mined... |
| Andesite Item Drain | `createcasing:andesite_item_drain` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/item_drains/andesite_manual_only (+1)]; mined ... |
| Andesite Large Cogwheel | `createcasing:andesite_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/andesite_manual_only (+1)]; mi... |
| Andesite Mechanical Pump | `createcasing:andesite_mechanical_pump` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mechanical_pumps/andesite_manual_only (+1)]; m... |
| Andesite Portable Fluid Interface | `createcasing:andesite_portable_fluid_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/portable_fluid_interfaces/andesite_manual_only... |
| Andesite Alloy Sheet | `createcasing:andesite_sheet` | recipe create:pressing×1 [createcasing:pressing/andesite_alloy] |
| Andesite Smart Fluid Pipe | `createcasing:andesite_smart_fluid_pipe` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/smart_fluid_pipes/andesite_manual_only (+1)]; ... |
| Andesite Spout | `createcasing:andesite_spout` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/spouts/andesite_manual_only (+1)]; mined creat... |
| Andesite Steam Engine | `createcasing:andesite_steam_engine` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/steam_engines/andesite_manual_only (+1)]; mine... |
| Andesite Steam Whistle | `createcasing:andesite_steam_whistle` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/steam_whistles/andesite_manual_only (+1)]; min... |
| Andesite Valve Handle | `createcasing:andesite_valve_handle` | mined createcasing:andesite_valve_handle |
| Bamboo Cogwheel | `createcasing:bamboo_cogwheel` | mined createcasing:andesite_encased_bamboo_cogwheel, createcasing:bamboo_cogwheel (+9) |
| Bamboo Large Cogwheel | `createcasing:bamboo_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/bamboo_manual_only (+1)]; mine... |
| Bamboo Shaft | `createcasing:bamboo_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/bamboo]; mined createcasing:andesite_encased_bamboo_shaft, cre... |
| Birch Cogwheel | `createcasing:birch_cogwheel` | mined createcasing:andesite_encased_birch_cogwheel, createcasing:birch_cogwheel (+9) |
| Birch Large Cogwheel | `createcasing:birch_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/birch_manual_only (+1)]; mined... |
| Birch Shaft | `createcasing:birch_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/birch]; mined createcasing:andesite_encased_birch_shaft, creat... |
| Brass Adjustable Chain Gearshift | `createcasing:brass_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/brass_manual_only (+1)]; mine... |
| Brass Automatic Clutch | `createcasing:brass_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/brass_manual_only (+1)]; mined c... |
| Brass Chain Conveyor | `createcasing:brass_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/brass_manual_only (+1)]; mined... |
| Brass Clutch | `createcasing:brass_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/brass_manual_only (+1)]; mined create... |
| Brass Cogwheel | `createcasing:brass_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/cogwheels/brass_manual_only (+1)]; mined creat... |
| Brass Configurable Gearbox | `createcasing:brass_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/brass_manual_only (+1)]... |
| Brass Deployer | `createcasing:brass_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/brass_manual_only (+1)]; mined creat... |
| Brass Depot | `createcasing:brass_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/brass_manual_only (+1)]; mined createca... |
| Brass Encased Acacia Cogwheel | `createcasing:brass_encased_acacia_cogwheel` | — |
| Brass Encased Acacia Large Cogwheel | `createcasing:brass_encased_acacia_large_cogwheel` | — |
| Brass Encased Acacia Shaft | `createcasing:brass_encased_acacia_shaft` | — |
| Brass Encased Andesite Cogwheel | `createcasing:brass_encased_andesite_cogwheel` | — |
| Brass Encased Andesite Large Cogwheel | `createcasing:brass_encased_andesite_large_cogwheel` | — |
| Brass Encased Bamboo Cogwheel | `createcasing:brass_encased_bamboo_cogwheel` | — |
| Brass Encased Bamboo Large Cogwheel | `createcasing:brass_encased_bamboo_large_cogwheel` | — |
| Brass Encased Bamboo Shaft | `createcasing:brass_encased_bamboo_shaft` | — |
| Brass Encased Birch Cogwheel | `createcasing:brass_encased_birch_cogwheel` | — |
| Brass Encased Birch Large Cogwheel | `createcasing:brass_encased_birch_large_cogwheel` | — |
| Brass Encased Birch Shaft | `createcasing:brass_encased_birch_shaft` | — |
| Brass Encased Brass Cogwheel | `createcasing:brass_encased_brass_cogwheel` | — |
| Brass Encased Brass Large Cogwheel | `createcasing:brass_encased_brass_large_cogwheel` | — |
| Brass Encased Brass Shaft | `createcasing:brass_encased_brass_shaft` | — |
| Brass Encased Chain Drive | `createcasing:brass_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/brass_manual_only (+1)]; mined cr... |
| Brass Encased Cherry Cogwheel | `createcasing:brass_encased_cherry_cogwheel` | — |
| Brass Encased Cherry Large Cogwheel | `createcasing:brass_encased_cherry_large_cogwheel` | — |
| Brass Encased Cherry Shaft | `createcasing:brass_encased_cherry_shaft` | — |
| Brass Encased Copper Cogwheel | `createcasing:brass_encased_copper_cogwheel` | — |
| Brass Encased Copper Large Cogwheel | `createcasing:brass_encased_copper_large_cogwheel` | — |
| Brass Encased Copper Shaft | `createcasing:brass_encased_copper_shaft` | — |
| Brass Encased Crimson Cogwheel | `createcasing:brass_encased_crimson_cogwheel` | — |
| Brass Encased Crimson Large Cogwheel | `createcasing:brass_encased_crimson_large_cogwheel` | — |
| Brass Encased Crimson Shaft | `createcasing:brass_encased_crimson_shaft` | — |
| Brass Encased Dark Oak Cogwheel | `createcasing:brass_encased_dark_oak_cogwheel` | — |
| Brass Encased Dark Oak Large Cogwheel | `createcasing:brass_encased_dark_oak_large_cogwheel` | — |
| Brass Encased Dark Oak Shaft | `createcasing:brass_encased_dark_oak_shaft` | — |
| Brass Encased Fan | `createcasing:brass_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/brass_manual_only (+1)]; mined cr... |
| Brass Encased Glass Shaft | `createcasing:brass_encased_glass_shaft` | — |
| Brass Encased Jungle Cogwheel | `createcasing:brass_encased_jungle_cogwheel` | — |
| Brass Encased Jungle Large Cogwheel | `createcasing:brass_encased_jungle_large_cogwheel` | — |
| Brass Encased Jungle Shaft | `createcasing:brass_encased_jungle_shaft` | — |
| Brass Encased Mangrove Cogwheel | `createcasing:brass_encased_mangrove_cogwheel` | — |
| Brass Encased Mangrove Large Cogwheel | `createcasing:brass_encased_mangrove_large_cogwheel` | — |
| Brass Encased Mangrove Shaft | `createcasing:brass_encased_mangrove_shaft` | — |
| Brass Encased MLDEG Shaft | `createcasing:brass_encased_mldeg_shaft` | — |
| Brass Encased Oak Cogwheel | `createcasing:brass_encased_oak_cogwheel` | — |
| Brass Encased Oak Large Cogwheel | `createcasing:brass_encased_oak_large_cogwheel` | — |
| Brass Encased Oak Shaft | `createcasing:brass_encased_oak_shaft` | — |
| Brass Encased Spruce Shaft | `createcasing:brass_encased_spruce_shaft` | — |
| Brass Encased Warped Cogwheel | `createcasing:brass_encased_warped_cogwheel` | — |
| Brass Encased Warped Large Cogwheel | `createcasing:brass_encased_warped_large_cogwheel` | — |
| Brass Encased Warped Shaft | `createcasing:brass_encased_warped_shaft` | — |
| Brass Encased Zinc Cogwheel | `createcasing:brass_encased_zinc_cogwheel` | — |
| Brass Encased Zinc Large Cogwheel | `createcasing:brass_encased_zinc_large_cogwheel` | — |
| Brass Encased Zinc Shaft | `createcasing:brass_encased_zinc_shaft` | — |
| Brass Fluid Pipe | `createcasing:brass_fluid_pipe` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_pipes/brass_manual_only (+1)]; mined cre... |
| Brass Fluid Tank | `createcasing:brass_fluid_tank` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_tanks/brass_manual_only (+1)]; mined cre... |
| Brass Fluid Valve | `createcasing:brass_fluid_valve` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_valves/brass_manual_only (+1)]; mined cr... |
| Brass Gearbox | `createcasing:brass_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/brass_from_vertical (+2)]; mined cre... |
| Brass Gearshift | `createcasing:brass_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/brass_manual_only (+1)]; mined crea... |
| Brass Hose Pulley | `createcasing:brass_hose_pulley` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/hose_pulleys/brass_manual_only (+1)]; mined cr... |
| Brass Item Drain | `createcasing:brass_item_drain` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/item_drains/brass_manual_only (+1)]; mined cre... |
| Brass Large Cogwheel | `createcasing:brass_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/brass_manual_only (+1)]; mined... |
| Brass Mechanical Drill | `createcasing:brass_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/brass_manual_only (+1)]; mined createca... |
| Brass Mechanical Harvester | `createcasing:brass_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/brass_manual_only (+1)]; mined crea... |
| Brass Mechanical Plough | `createcasing:brass_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/brass_manual_only (+1)]; mined createc... |
| Brass Mechanical Pump | `createcasing:brass_mechanical_pump` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mechanical_pumps/brass_manual_only (+1)]; mine... |
| Brass Mechanical Roller | `createcasing:brass_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/brass_manual_only (+1)]; mined createc... |
| Brass Mechanical Saw | `createcasing:brass_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/brass_manual_only (+1)]; mined createcasi... |
| Brass Mixer | `createcasing:brass_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/brass_manual_only (+1)]; mined createca... |
| Brass Portable Fluid Interface | `createcasing:brass_portable_fluid_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/portable_fluid_interfaces/brass_manual_only (+... |
| Brass Portable Storage Interface | `createcasing:brass_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/brass_manual_only (+1)]; mi... |
| Brass Press | `createcasing:brass_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/brass_manual_only (+1)]; mined createc... |
| Brass Shaft | `createcasing:brass_shaft` | recipe crafting_shapeless×1, create:cutting×1, create:deploying×1 [createcasing:crafting/shafts/brass_manual_only (+2... |
| Brass Smart Fluid Pipe | `createcasing:brass_smart_fluid_pipe` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/smart_fluid_pipes/brass_manual_only (+1)]; min... |
| Brass Spout | `createcasing:brass_spout` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/spouts/brass_manual_only (+1)]; mined createca... |
| Brass Steam Engine | `createcasing:brass_steam_engine` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/steam_engines/brass_manual_only (+1)]; mined c... |
| Brass Steam Whistle | `createcasing:brass_steam_whistle` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/steam_whistles/brass_manual_only (+1)]; mined ... |
| Brass Valve Handle | `createcasing:brass_valve_handle` | mined createcasing:brass_valve_handle |
| Cherry Cogwheel | `createcasing:cherry_cogwheel` | mined createcasing:andesite_encased_cherry_cogwheel, createcasing:brass_encased_cherry_cogwheel (+9) |
| Cherry Large Cogwheel | `createcasing:cherry_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/cherry_manual_only (+1)]; mine... |
| Cherry Shaft | `createcasing:cherry_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/cherry]; mined createcasing:andesite_encased_cherry_shaft, cre... |
| Chorium Ingot | `createcasing:chorium_ingot` | recipe create:sequenced_assembly×1 [createcasing:sequenced_assembly/chorium_ingot] |
| Chorium Sheet | `createcasing:chorium_sheet` | recipe create:pressing×1 [createcasing:pressing/chorium] |
| Copper Adjustable Chain Gearshift | `createcasing:copper_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/copper_manual_only (+1)]; min... |
| Copper Automatic Clutch | `createcasing:copper_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/copper_manual_only (+1)]; mined ... |
| Copper Chain Conveyor | `createcasing:copper_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/copper_manual_only (+1)]; mine... |
| Copper Clutch | `createcasing:copper_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/copper_manual_only (+1)]; mined creat... |
| Copper Cogwheel | `createcasing:copper_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/cogwheels/copper_manual_only (+1)]; mined crea... |
| Copper Configurable Gearbox | `createcasing:copper_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/copper_manual_only (+1)... |
| Copper Deployer | `createcasing:copper_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/copper_manual_only (+1)]; mined crea... |
| Copper Depot | `createcasing:copper_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/copper_manual_only (+1)]; mined createc... |
| Copper Encased Acacia Cogwheel | `createcasing:copper_encased_acacia_cogwheel` | — |
| Copper Encased Acacia Large Cogwheel | `createcasing:copper_encased_acacia_large_cogwheel` | — |
| Copper Encased Acacia Shaft | `createcasing:copper_encased_acacia_shaft` | — |
| Copper Encased Andesite Cogwheel | `createcasing:copper_encased_andesite_cogwheel` | — |
| Copper Encased Andesite Large Cogwheel | `createcasing:copper_encased_andesite_large_cogwheel` | — |
| Copper Encased Bamboo Cogwheel | `createcasing:copper_encased_bamboo_cogwheel` | — |
| Copper Encased Bamboo Large Cogwheel | `createcasing:copper_encased_bamboo_large_cogwheel` | — |
| Copper Encased Bamboo Shaft | `createcasing:copper_encased_bamboo_shaft` | — |
| Copper Encased Birch Cogwheel | `createcasing:copper_encased_birch_cogwheel` | — |
| Copper Encased Birch Large Cogwheel | `createcasing:copper_encased_birch_large_cogwheel` | — |
| Copper Encased Birch Shaft | `createcasing:copper_encased_birch_shaft` | — |
| Copper Encased Brass Cogwheel | `createcasing:copper_encased_brass_cogwheel` | — |
| Copper Encased Brass Large Cogwheel | `createcasing:copper_encased_brass_large_cogwheel` | — |
| Copper Encased Brass Shaft | `createcasing:copper_encased_brass_shaft` | — |
| Copper Encased Chain Drive | `createcasing:copper_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/copper_manual_only (+1)]; mined c... |
| Copper Encased Cherry Cogwheel | `createcasing:copper_encased_cherry_cogwheel` | — |
| Copper Encased Cherry Large Cogwheel | `createcasing:copper_encased_cherry_large_cogwheel` | — |
| Copper Encased Cherry Shaft | `createcasing:copper_encased_cherry_shaft` | — |
| Copper Encased Cogwheel | `createcasing:copper_encased_cogwheel` | — |
| Copper Encased Copper Cogwheel | `createcasing:copper_encased_copper_cogwheel` | — |
| Copper Encased Copper Large Cogwheel | `createcasing:copper_encased_copper_large_cogwheel` | — |
| Copper Encased Copper Shaft | `createcasing:copper_encased_copper_shaft` | — |
| Copper Encased Crimson Cogwheel | `createcasing:copper_encased_crimson_cogwheel` | — |
| Copper Encased Crimson Large Cogwheel | `createcasing:copper_encased_crimson_large_cogwheel` | — |
| Copper Encased Crimson Shaft | `createcasing:copper_encased_crimson_shaft` | — |
| Copper Encased Dark Oak Cogwheel | `createcasing:copper_encased_dark_oak_cogwheel` | — |
| Copper Encased Dark Oak Large Cogwheel | `createcasing:copper_encased_dark_oak_large_cogwheel` | — |
| Copper Encased Dark Oak Shaft | `createcasing:copper_encased_dark_oak_shaft` | — |
| Copper Encased Fan | `createcasing:copper_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/copper_manual_only (+1)]; mined c... |
| Copper Encased Glass Shaft | `createcasing:copper_encased_glass_shaft` | — |
| Copper Encased Jungle Cogwheel | `createcasing:copper_encased_jungle_cogwheel` | — |
| Copper Encased Jungle Large Cogwheel | `createcasing:copper_encased_jungle_large_cogwheel` | — |
| Copper Encased Jungle Shaft | `createcasing:copper_encased_jungle_shaft` | — |
| Copper Encased Large Cogwheel | `createcasing:copper_encased_large_cogwheel` | — |
| Copper Encased Mangrove Cogwheel | `createcasing:copper_encased_mangrove_cogwheel` | — |
| Copper Encased Mangrove Large Cogwheel | `createcasing:copper_encased_mangrove_large_cogwheel` | — |
| Copper Encased Mangrove Shaft | `createcasing:copper_encased_mangrove_shaft` | — |
| Copper Encased MLDEG Shaft | `createcasing:copper_encased_mldeg_shaft` | — |
| Copper Encased Oak Cogwheel | `createcasing:copper_encased_oak_cogwheel` | — |
| Copper Encased Oak Large Cogwheel | `createcasing:copper_encased_oak_large_cogwheel` | — |
| Copper Encased Oak Shaft | `createcasing:copper_encased_oak_shaft` | — |
| Copper Encased Shaft | `createcasing:copper_encased_shaft` | — |
| Copper Encased Spruce Shaft | `createcasing:copper_encased_spruce_shaft` | — |
| Copper Encased Warped Cogwheel | `createcasing:copper_encased_warped_cogwheel` | — |
| Copper Encased Warped Large Cogwheel | `createcasing:copper_encased_warped_large_cogwheel` | — |
| Copper Encased Warped Shaft | `createcasing:copper_encased_warped_shaft` | — |
| Copper Encased Zinc Cogwheel | `createcasing:copper_encased_zinc_cogwheel` | — |
| Copper Encased Zinc Large Cogwheel | `createcasing:copper_encased_zinc_large_cogwheel` | — |
| Copper Encased Zinc Shaft | `createcasing:copper_encased_zinc_shaft` | — |
| Copper Gearbox | `createcasing:copper_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/copper_from_vertical (+2)]; mined cr... |
| Copper Gearshift | `createcasing:copper_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/copper_manual_only (+1)]; mined cre... |
| Copper Large Cogwheel | `createcasing:copper_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/copper_manual_only (+1)]; mine... |
| Copper Mechanical Drill | `createcasing:copper_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/copper_manual_only (+1)]; mined createc... |
| Copper Mechanical Harvester | `createcasing:copper_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/copper_manual_only (+1)]; mined cre... |
| Copper Mechanical Plough | `createcasing:copper_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/copper_manual_only (+1)]; mined create... |
| Copper Mechanical Roller | `createcasing:copper_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/copper_manual_only (+1)]; mined create... |
| Copper Mechanical Saw | `createcasing:copper_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/copper_manual_only (+1)]; mined createcas... |
| Copper Mixer | `createcasing:copper_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/copper_manual_only (+1)]; mined createc... |
| Copper Portable Storage Interface | `createcasing:copper_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/copper_manual_only (+1)]; m... |
| Copper Press | `createcasing:copper_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/copper_manual_only (+1)]; mined create... |
| Copper Shaft | `createcasing:copper_shaft` | recipe crafting_shapeless×1, create:cutting×1, create:deploying×1 [createcasing:crafting/shafts/copper_manual_only (+... |
| Creative Adjustable Chain Gearshift | `createcasing:creative_adjustable_chain_gearshift` | mined createcasing:creative_adjustable_chain_gearshift |
| Creative Automatic Clutch | `createcasing:creative_automatic_clutch` | mined createcasing:creative_automatic_clutch |
| Creative Casing | `createcasing:creative_casing` | mined createcasing:creative_casing |
| Creative Chain Conveyor | `createcasing:creative_chain_conveyor` | mined createcasing:creative_chain_conveyor |
| Creative Clutch | `createcasing:creative_clutch` | mined createcasing:creative_clutch |
| Creative Cogwheel | `createcasing:creative_cogwheel` | mined createcasing:creative_cogwheel |
| Creative Configurable Gearbox | `createcasing:creative_configurable_gearbox` | mined createcasing:creative_configurable_gearbox |
| Creative Deployer | `createcasing:creative_deployer` | mined createcasing:creative_deployer |
| Creative Depot | `createcasing:creative_depot` | mined createcasing:creative_depot |
| Creative Encased Acacia Cogwheel | `createcasing:creative_encased_acacia_cogwheel` | — |
| Creative Encased Acacia Large Cogwheel | `createcasing:creative_encased_acacia_large_cogwheel` | — |
| Creative Encased Acacia Shaft | `createcasing:creative_encased_acacia_shaft` | — |
| Creative Encased Andesite Cogwheel | `createcasing:creative_encased_andesite_cogwheel` | — |
| Creative Encased Andesite Large Cogwheel | `createcasing:creative_encased_andesite_large_cogwheel` | — |
| Creative Encased Bamboo Cogwheel | `createcasing:creative_encased_bamboo_cogwheel` | — |
| Creative Encased Bamboo Large Cogwheel | `createcasing:creative_encased_bamboo_large_cogwheel` | — |
| Creative Encased Bamboo Shaft | `createcasing:creative_encased_bamboo_shaft` | — |
| Creative Encased Birch Cogwheel | `createcasing:creative_encased_birch_cogwheel` | — |
| Creative Encased Birch Large Cogwheel | `createcasing:creative_encased_birch_large_cogwheel` | — |
| Creative Encased Birch Shaft | `createcasing:creative_encased_birch_shaft` | — |
| Creative Encased Brass Cogwheel | `createcasing:creative_encased_brass_cogwheel` | — |
| Creative Encased Brass Large Cogwheel | `createcasing:creative_encased_brass_large_cogwheel` | — |
| Creative Encased Brass Shaft | `createcasing:creative_encased_brass_shaft` | — |
| Creative Encased Chain Drive | `createcasing:creative_encased_chain_drive` | mined createcasing:creative_encased_chain_drive |
| Creative Encased Cherry Cogwheel | `createcasing:creative_encased_cherry_cogwheel` | — |
| Creative Encased Cherry Large Cogwheel | `createcasing:creative_encased_cherry_large_cogwheel` | — |
| Creative Encased Cherry Shaft | `createcasing:creative_encased_cherry_shaft` | — |
| Creative Encased Cogwheel | `createcasing:creative_encased_cogwheel` | — |
| Creative Encased Copper Cogwheel | `createcasing:creative_encased_copper_cogwheel` | — |
| Creative Encased Copper Large Cogwheel | `createcasing:creative_encased_copper_large_cogwheel` | — |
| Creative Encased Copper Shaft | `createcasing:creative_encased_copper_shaft` | — |
| Creative Encased Crimson Cogwheel | `createcasing:creative_encased_crimson_cogwheel` | — |
| Creative Encased Crimson Large Cogwheel | `createcasing:creative_encased_crimson_large_cogwheel` | — |
| Creative Encased Crimson Shaft | `createcasing:creative_encased_crimson_shaft` | — |
| Creative Encased Dark Oak Cogwheel | `createcasing:creative_encased_dark_oak_cogwheel` | — |
| Creative Encased Dark Oak Large Cogwheel | `createcasing:creative_encased_dark_oak_large_cogwheel` | — |
| Creative Encased Dark Oak Shaft | `createcasing:creative_encased_dark_oak_shaft` | — |
| Creative Encased Fan | `createcasing:creative_encased_fan` | mined createcasing:creative_encased_fan |
| Creative Encased Glass Shaft | `createcasing:creative_encased_glass_shaft` | — |
| Creative Encased Jungle Cogwheel | `createcasing:creative_encased_jungle_cogwheel` | — |
| Creative Encased Jungle Large Cogwheel | `createcasing:creative_encased_jungle_large_cogwheel` | — |
| Creative Encased Jungle Shaft | `createcasing:creative_encased_jungle_shaft` | — |
| Creative Encased Large Cogwheel | `createcasing:creative_encased_large_cogwheel` | — |
| Creative Encased Mangrove Cogwheel | `createcasing:creative_encased_mangrove_cogwheel` | — |
| Creative Encased Mangrove Large Cogwheel | `createcasing:creative_encased_mangrove_large_cogwheel` | — |
| Creative Encased Mangrove Shaft | `createcasing:creative_encased_mangrove_shaft` | — |
| Creative Encased MLDEG Shaft | `createcasing:creative_encased_mldeg_shaft` | — |
| Creative Encased Oak Cogwheel | `createcasing:creative_encased_oak_cogwheel` | — |
| Creative Encased Oak Large Cogwheel | `createcasing:creative_encased_oak_large_cogwheel` | — |
| Creative Encased Oak Shaft | `createcasing:creative_encased_oak_shaft` | — |
| Creative Encased Shaft | `createcasing:creative_encased_shaft` | — |
| Creative Encased Spruce Shaft | `createcasing:creative_encased_spruce_shaft` | — |
| Creative Encased Warped Cogwheel | `createcasing:creative_encased_warped_cogwheel` | — |
| Creative Encased Warped Large Cogwheel | `createcasing:creative_encased_warped_large_cogwheel` | — |
| Creative Encased Warped Shaft | `createcasing:creative_encased_warped_shaft` | — |
| Creative Encased Zinc Cogwheel | `createcasing:creative_encased_zinc_cogwheel` | — |
| Creative Encased Zinc Large Cogwheel | `createcasing:creative_encased_zinc_large_cogwheel` | — |
| Creative Encased Zinc Shaft | `createcasing:creative_encased_zinc_shaft` | — |
| Creative Gearbox | `createcasing:creative_gearbox` | mined createcasing:creative_gearbox |
| Creative Gearshift | `createcasing:creative_gearshift` | mined createcasing:creative_gearshift |
| Creative Mechanical Drill | `createcasing:creative_mechanical_drill` | mined createcasing:creative_mechanical_drill |
| Creative Mechanical Harvester | `createcasing:creative_mechanical_harvester` | mined createcasing:creative_mechanical_harvester |
| Creative Mechanical Plough | `createcasing:creative_mechanical_plough` | mined createcasing:creative_mechanical_plough |
| Creative Mechanical Roller | `createcasing:creative_mechanical_roller` | mined createcasing:creative_mechanical_roller |
| Creative Mechanical Saw | `createcasing:creative_mechanical_saw` | mined createcasing:creative_mechanical_saw |
| Creative Mixer | `createcasing:creative_mixer` | mined createcasing:creative_mixer |
| Creative Portable Storage Interface | `createcasing:creative_portable_storage_interface` | mined createcasing:creative_portable_storage_interface |
| Creative Press | `createcasing:creative_press` | mined createcasing:creative_press |
| Crimson Cogwheel | `createcasing:crimson_cogwheel` | mined createcasing:andesite_encased_crimson_cogwheel, createcasing:brass_encased_crimson_cogwheel (+9) |
| Crimson Large Cogwheel | `createcasing:crimson_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/crimson_manual_only (+1)]; min... |
| Crimson Shaft | `createcasing:crimson_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/crimson]; mined createcasing:andesite_encased_crimson_shaft, c... |
| Dark Oak Cogwheel | `createcasing:dark_oak_cogwheel` | mined createcasing:andesite_encased_dark_oak_cogwheel, createcasing:brass_encased_dark_oak_cogwheel (+9) |
| Dark Oak Large Cogwheel | `createcasing:dark_oak_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/dark_oak_manual_only (+1)]; mi... |
| Dark Oak Shaft | `createcasing:dark_oak_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/dark_oak]; mined createcasing:andesite_encased_dark_oak_shaft,... |
| Glass Shaft | `createcasing:glass_shaft` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/shafts/glass_manual_only (+1)]; mined createca... |
| Industrial Iron Adjustable Chain Gearshift | `createcasing:industrial_iron_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/industrial_iron_manual_only (... |
| Industrial Iron Automatic Clutch | `createcasing:industrial_iron_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/industrial_iron_manual_only (+1)... |
| Industrial Iron Chain Conveyor | `createcasing:industrial_iron_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/industrial_iron_manual_only (+... |
| Industrial Iron Clutch | `createcasing:industrial_iron_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/industrial_iron_manual_only (+1)]; mi... |
| Industrial Iron Configurable Gearbox | `createcasing:industrial_iron_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/industrial_iron_manual_... |
| Industrial Iron Deployer | `createcasing:industrial_iron_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/industrial_iron_manual_only (+1)]; m... |
| Industrial Iron Depot | `createcasing:industrial_iron_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/industrial_iron_manual_only (+1)]; mine... |
| Industrial Iron Encased Acacia Cogwheel | `createcasing:industrial_iron_encased_acacia_cogwheel` | — |
| Industrial Iron Encased Acacia Large Cogwheel | `createcasing:industrial_iron_encased_acacia_large_cogwheel` | — |
| Industrial Iron Encased Acacia Shaft | `createcasing:industrial_iron_encased_acacia_shaft` | — |
| Industrial Iron Encased Andesite Cogwheel | `createcasing:industrial_iron_encased_andesite_cogwheel` | — |
| Industrial Iron Encased Andesite Large Cogwheel | `createcasing:industrial_iron_encased_andesite_large_cogwheel` | — |
| Industrial Iron Encased Bamboo Cogwheel | `createcasing:industrial_iron_encased_bamboo_cogwheel` | — |
| Industrial Iron Encased Bamboo Large Cogwheel | `createcasing:industrial_iron_encased_bamboo_large_cogwheel` | — |
| Industrial Iron Encased Bamboo Shaft | `createcasing:industrial_iron_encased_bamboo_shaft` | — |
| Industrial Iron Encased Birch Cogwheel | `createcasing:industrial_iron_encased_birch_cogwheel` | — |
| Industrial Iron Encased Birch Large Cogwheel | `createcasing:industrial_iron_encased_birch_large_cogwheel` | — |
| Industrial Iron Encased Birch Shaft | `createcasing:industrial_iron_encased_birch_shaft` | — |
| Industrial Iron Encased Brass Cogwheel | `createcasing:industrial_iron_encased_brass_cogwheel` | — |
| Industrial Iron Encased Brass Large Cogwheel | `createcasing:industrial_iron_encased_brass_large_cogwheel` | — |
| Industrial Iron Encased Brass Shaft | `createcasing:industrial_iron_encased_brass_shaft` | — |
| Industrial Iron Encased Chain Drive | `createcasing:industrial_iron_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/industrial_iron_manual_only (+1)]... |
| Industrial Iron Encased Cherry Cogwheel | `createcasing:industrial_iron_encased_cherry_cogwheel` | — |
| Industrial Iron Encased Cherry Large Cogwheel | `createcasing:industrial_iron_encased_cherry_large_cogwheel` | — |
| Industrial Iron Encased Cherry Shaft | `createcasing:industrial_iron_encased_cherry_shaft` | — |
| Industrial Iron Encased Cogwheel | `createcasing:industrial_iron_encased_cogwheel` | — |
| Industrial Iron Encased Copper Cogwheel | `createcasing:industrial_iron_encased_copper_cogwheel` | — |
| Industrial Iron Encased Copper Large Cogwheel | `createcasing:industrial_iron_encased_copper_large_cogwheel` | — |
| Industrial Iron Encased Copper Shaft | `createcasing:industrial_iron_encased_copper_shaft` | — |
| Industrial Iron Encased Crimson Cogwheel | `createcasing:industrial_iron_encased_crimson_cogwheel` | — |
| Industrial Iron Encased Crimson Large Cogwheel | `createcasing:industrial_iron_encased_crimson_large_cogwheel` | — |
| Industrial Iron Encased Crimson Shaft | `createcasing:industrial_iron_encased_crimson_shaft` | — |
| Industrial Iron Encased Dark Oak Cogwheel | `createcasing:industrial_iron_encased_dark_oak_cogwheel` | — |
| Industrial Iron Encased Dark Oak Large Cogwheel | `createcasing:industrial_iron_encased_dark_oak_large_cogwheel` | — |
| Industrial Iron Encased Dark Oak Shaft | `createcasing:industrial_iron_encased_dark_oak_shaft` | — |
| Industrial Iron Encased Fan | `createcasing:industrial_iron_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/industrial_iron_manual_only (+1)]... |
| Industrial Iron Encased Glass Shaft | `createcasing:industrial_iron_encased_glass_shaft` | — |
| Industrial Iron Encased Jungle Cogwheel | `createcasing:industrial_iron_encased_jungle_cogwheel` | — |
| Industrial Iron Encased Jungle Large Cogwheel | `createcasing:industrial_iron_encased_jungle_large_cogwheel` | — |
| Industrial Iron Encased Jungle Shaft | `createcasing:industrial_iron_encased_jungle_shaft` | — |
| Industrial Iron Encased Large Cogwheel | `createcasing:industrial_iron_encased_large_cogwheel` | — |
| Industrial Iron Encased Mangrove Cogwheel | `createcasing:industrial_iron_encased_mangrove_cogwheel` | — |
| Industrial Iron Encased Mangrove Large Cogwheel | `createcasing:industrial_iron_encased_mangrove_large_cogwheel` | — |
| Industrial Iron Encased Mangrove Shaft | `createcasing:industrial_iron_encased_mangrove_shaft` | — |
| Industrial Iron Encased MLDEG Shaft | `createcasing:industrial_iron_encased_mldeg_shaft` | — |
| Industrial Iron Encased Oak Cogwheel | `createcasing:industrial_iron_encased_oak_cogwheel` | — |
| Industrial Iron Encased Oak Large Cogwheel | `createcasing:industrial_iron_encased_oak_large_cogwheel` | — |
| Industrial Iron Encased Oak Shaft | `createcasing:industrial_iron_encased_oak_shaft` | — |
| Industrial Iron Encased Shaft | `createcasing:industrial_iron_encased_shaft` | — |
| Industrial Iron Encased Spruce Shaft | `createcasing:industrial_iron_encased_spruce_shaft` | — |
| Industrial Iron Encased Warped Cogwheel | `createcasing:industrial_iron_encased_warped_cogwheel` | — |
| Industrial Iron Encased Warped Large Cogwheel | `createcasing:industrial_iron_encased_warped_large_cogwheel` | — |
| Industrial Iron Encased Warped Shaft | `createcasing:industrial_iron_encased_warped_shaft` | — |
| Industrial Iron Encased Zinc Cogwheel | `createcasing:industrial_iron_encased_zinc_cogwheel` | — |
| Industrial Iron Encased Zinc Large Cogwheel | `createcasing:industrial_iron_encased_zinc_large_cogwheel` | — |
| Industrial Iron Encased Zinc Shaft | `createcasing:industrial_iron_encased_zinc_shaft` | — |
| Industrial Iron Gearbox | `createcasing:industrial_iron_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/industrial_iron_from_vertical (+2)];... |
| Industrial Iron Gearshift | `createcasing:industrial_iron_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/industrial_iron_manual_only (+1)]; ... |
| Industrial Iron Mechanical Drill | `createcasing:industrial_iron_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/industrial_iron_manual_only (+1)]; mine... |
| Industrial Iron Mechanical Harvester | `createcasing:industrial_iron_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/industrial_iron_manual_only (+1)]; ... |
| Industrial Iron Mechanical Plough | `createcasing:industrial_iron_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/industrial_iron_manual_only (+1)]; min... |
| Industrial Iron Mechanical Roller | `createcasing:industrial_iron_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/industrial_iron_manual_only (+1)]; min... |
| Industrial Iron Mechanical Saw | `createcasing:industrial_iron_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/industrial_iron_manual_only (+1)]; mined ... |
| Industrial Iron Mixer | `createcasing:industrial_iron_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/industrial_iron_manual_only (+1)]; mine... |
| Industrial Iron Portable Storage Interface | `createcasing:industrial_iron_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/industrial_iron_manual_only... |
| Industrial Iron Press | `createcasing:industrial_iron_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/industrial_iron_manual_only (+1)]; min... |
| Industrial Iron Sheet | `createcasing:industrial_iron_sheet` | recipe create:pressing×1 [createcasing:pressing/industrial_iron] |
| Jungle Cogwheel | `createcasing:jungle_cogwheel` | mined createcasing:andesite_encased_jungle_cogwheel, createcasing:brass_encased_jungle_cogwheel (+9) |
| Jungle Large Cogwheel | `createcasing:jungle_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/jungle_manual_only (+1)]; mine... |
| Jungle Shaft | `createcasing:jungle_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/jungle]; mined createcasing:andesite_encased_jungle_shaft, cre... |
| Mangrove Cogwheel | `createcasing:mangrove_cogwheel` | mined createcasing:andesite_encased_mangrove_cogwheel, createcasing:brass_encased_mangrove_cogwheel (+9) |
| Mangrove Large Cogwheel | `createcasing:mangrove_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/mangrove_manual_only (+1)]; mi... |
| Mangrove Shaft | `createcasing:mangrove_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/mangrove]; mined createcasing:andesite_encased_mangrove_shaft,... |
| MLDEG Shaft | `createcasing:mldeg_shaft` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/shafts/mldeg_manual_only (+1)]; mined createca... |
| Oak Cogwheel | `createcasing:oak_cogwheel` | mined createcasing:andesite_encased_oak_cogwheel, createcasing:brass_encased_oak_cogwheel (+9) |
| Oak Large Cogwheel | `createcasing:oak_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/oak_manual_only (+1)]; mined c... |
| Oak Shaft | `createcasing:oak_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/oak]; mined createcasing:andesite_encased_oak_shaft, createcas... |
| Processing Chorium Ingot | `createcasing:processing_chorium` | recipe create:sequenced_assembly×1 [createcasing:sequenced_assembly/chorium_ingot] |
| Train Adjustable Chain Gearshift | `createcasing:railway_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/railway_manual_only (+1)]; mi... |
| Train Automatic Clutch | `createcasing:railway_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/railway_manual_only (+1)]; mined... |
| Train Chain Conveyor | `createcasing:railway_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/railway_manual_only (+1)]; min... |
| Train Clutch | `createcasing:railway_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/railway_manual_only (+1)]; mined crea... |
| Train Configurable Gearbox | `createcasing:railway_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/railway_manual_only (+1... |
| Train Deployer | `createcasing:railway_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/railway_manual_only (+1)]; mined cre... |
| Train Depot | `createcasing:railway_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/railway_manual_only (+1)]; mined create... |
| Train Encased Acacia Cogwheel | `createcasing:railway_encased_acacia_cogwheel` | — |
| Train Encased Acacia Large Cogwheel | `createcasing:railway_encased_acacia_large_cogwheel` | — |
| Train Encased Acacia Shaft | `createcasing:railway_encased_acacia_shaft` | — |
| Train Encased Andesite Cogwheel | `createcasing:railway_encased_andesite_cogwheel` | — |
| Train Encased Andesite Large Cogwheel | `createcasing:railway_encased_andesite_large_cogwheel` | — |
| Train Encased Bamboo Cogwheel | `createcasing:railway_encased_bamboo_cogwheel` | — |
| Train Encased Bamboo Large Cogwheel | `createcasing:railway_encased_bamboo_large_cogwheel` | — |
| Train Encased Bamboo Shaft | `createcasing:railway_encased_bamboo_shaft` | — |
| Train Encased Birch Cogwheel | `createcasing:railway_encased_birch_cogwheel` | — |
| Train Encased Birch Large Cogwheel | `createcasing:railway_encased_birch_large_cogwheel` | — |
| Train Encased Birch Shaft | `createcasing:railway_encased_birch_shaft` | — |
| Train Encased Brass Cogwheel | `createcasing:railway_encased_brass_cogwheel` | — |
| Train Encased Brass Large Cogwheel | `createcasing:railway_encased_brass_large_cogwheel` | — |
| Train Encased Brass Shaft | `createcasing:railway_encased_brass_shaft` | — |
| Train Encased Chain Drive | `createcasing:railway_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/railway_manual_only (+1)]; mined ... |
| Train Encased Cherry Cogwheel | `createcasing:railway_encased_cherry_cogwheel` | — |
| Train Encased Cherry Large Cogwheel | `createcasing:railway_encased_cherry_large_cogwheel` | — |
| Train Encased Cherry Shaft | `createcasing:railway_encased_cherry_shaft` | — |
| Train Encased Cogwheel | `createcasing:railway_encased_cogwheel` | — |
| Train Encased Copper Cogwheel | `createcasing:railway_encased_copper_cogwheel` | — |
| Train Encased Copper Large Cogwheel | `createcasing:railway_encased_copper_large_cogwheel` | — |
| Train Encased Copper Shaft | `createcasing:railway_encased_copper_shaft` | — |
| Train Encased Crimson Cogwheel | `createcasing:railway_encased_crimson_cogwheel` | — |
| Train Encased Crimson Large Cogwheel | `createcasing:railway_encased_crimson_large_cogwheel` | — |
| Train Encased Crimson Shaft | `createcasing:railway_encased_crimson_shaft` | — |
| Train Encased Dark Oak Cogwheel | `createcasing:railway_encased_dark_oak_cogwheel` | — |
| Train Encased Dark Oak Large Cogwheel | `createcasing:railway_encased_dark_oak_large_cogwheel` | — |
| Train Encased Dark Oak Shaft | `createcasing:railway_encased_dark_oak_shaft` | — |
| Train Encased Fan | `createcasing:railway_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/railway_manual_only (+1)]; mined ... |
| Train Encased Glass Shaft | `createcasing:railway_encased_glass_shaft` | — |
| Train Encased Jungle Cogwheel | `createcasing:railway_encased_jungle_cogwheel` | — |
| Train Encased Jungle Large Cogwheel | `createcasing:railway_encased_jungle_large_cogwheel` | — |
| Train Encased Jungle Shaft | `createcasing:railway_encased_jungle_shaft` | — |
| Train Encased Large Cogwheel | `createcasing:railway_encased_large_cogwheel` | — |
| Train Encased Mangrove Cogwheel | `createcasing:railway_encased_mangrove_cogwheel` | — |
| Train Encased Mangrove Large Cogwheel | `createcasing:railway_encased_mangrove_large_cogwheel` | — |
| Train Encased Mangrove Shaft | `createcasing:railway_encased_mangrove_shaft` | — |
| Train Encased MLDEG Shaft | `createcasing:railway_encased_mldeg_shaft` | — |
| Train Encased Oak Cogwheel | `createcasing:railway_encased_oak_cogwheel` | — |
| Train Encased Oak Large Cogwheel | `createcasing:railway_encased_oak_large_cogwheel` | — |
| Train Encased Oak Shaft | `createcasing:railway_encased_oak_shaft` | — |
| Train Encased Shaft | `createcasing:railway_encased_shaft` | — |
| Train Encased Spruce Shaft | `createcasing:railway_encased_spruce_shaft` | — |
| Train Encased Warped Cogwheel | `createcasing:railway_encased_warped_cogwheel` | — |
| Train Encased Warped Large Cogwheel | `createcasing:railway_encased_warped_large_cogwheel` | — |
| Train Encased Warped Shaft | `createcasing:railway_encased_warped_shaft` | — |
| Train Encased Zinc Cogwheel | `createcasing:railway_encased_zinc_cogwheel` | — |
| Train Encased Zinc Large Cogwheel | `createcasing:railway_encased_zinc_large_cogwheel` | — |
| Train Encased Zinc Shaft | `createcasing:railway_encased_zinc_shaft` | — |
| Train Gearbox | `createcasing:railway_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/railway_from_vertical (+2)]; mined c... |
| Train Gearshift | `createcasing:railway_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/railway_manual_only (+1)]; mined cr... |
| Train Mechanical Drill | `createcasing:railway_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/railway_manual_only (+1)]; mined create... |
| Train Mechanical Harvester | `createcasing:railway_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/railway_manual_only (+1)]; mined cr... |
| Train Mechanical Plough | `createcasing:railway_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/railway_manual_only (+1)]; mined creat... |
| Train Mechanical Roller | `createcasing:railway_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/railway_manual_only (+1)]; mined creat... |
| Train Mechanical Saw | `createcasing:railway_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/railway_manual_only (+1)]; mined createca... |
| Train Mixer | `createcasing:railway_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/railway_manual_only (+1)]; mined create... |
| Train Portable Storage Interface | `createcasing:railway_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/railway_manual_only (+1)]; ... |
| Train Press | `createcasing:railway_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/railway_manual_only (+1)]; mined creat... |
| Recaser | `createcasing:recaser` | recipe crafting_shaped×1 [createcasing:crafting/recaser] |
| Refined Radiance Adjustable Chain Gearshift | `createcasing:refined_radiance_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/refined_radiance_manual_only ... |
| Refined Radiance Automatic Clutch | `createcasing:refined_radiance_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/refined_radiance_manual_only (+1... |
| Refined Radiance Chain Conveyor | `createcasing:refined_radiance_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/refined_radiance_manual_only (... |
| Refined Radiance Clutch | `createcasing:refined_radiance_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/refined_radiance_manual_only (+1)]; m... |
| Refined Radiance Configurable Gearbox | `createcasing:refined_radiance_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/refined_radiance_manual... |
| Refined Radiance Deployer | `createcasing:refined_radiance_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/refined_radiance_manual_only (+1)]; ... |
| Refined Radiance Depot | `createcasing:refined_radiance_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/refined_radiance_manual_only (+1)]; min... |
| Refined Radiance Encased Acacia Cogwheel | `createcasing:refined_radiance_encased_acacia_cogwheel` | — |
| Refined Radiance Encased Acacia Large Cogwheel | `createcasing:refined_radiance_encased_acacia_large_cogwheel` | — |
| Refined Radiance Encased Acacia Shaft | `createcasing:refined_radiance_encased_acacia_shaft` | — |
| Refined Radiance Encased Andesite Cogwheel | `createcasing:refined_radiance_encased_andesite_cogwheel` | — |
| Refined Radiance Encased Andesite Large Cogwheel | `createcasing:refined_radiance_encased_andesite_large_cogwheel` | — |
| Refined Radiance Encased Bamboo Cogwheel | `createcasing:refined_radiance_encased_bamboo_cogwheel` | — |
| Refined Radiance Encased Bamboo Large Cogwheel | `createcasing:refined_radiance_encased_bamboo_large_cogwheel` | — |
| Refined Radiance Encased Bamboo Shaft | `createcasing:refined_radiance_encased_bamboo_shaft` | — |
| Refined Radiance Encased Birch Cogwheel | `createcasing:refined_radiance_encased_birch_cogwheel` | — |
| Refined Radiance Encased Birch Large Cogwheel | `createcasing:refined_radiance_encased_birch_large_cogwheel` | — |
| Refined Radiance Encased Birch Shaft | `createcasing:refined_radiance_encased_birch_shaft` | — |
| Refined Radiance Encased Brass Cogwheel | `createcasing:refined_radiance_encased_brass_cogwheel` | — |
| Refined Radiance Encased Brass Large Cogwheel | `createcasing:refined_radiance_encased_brass_large_cogwheel` | — |
| Refined Radiance Encased Brass Shaft | `createcasing:refined_radiance_encased_brass_shaft` | — |
| Refined Radiance Encased Chain Drive | `createcasing:refined_radiance_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/refined_radiance_manual_only (+1)... |
| Refined Radiance Encased Cherry Cogwheel | `createcasing:refined_radiance_encased_cherry_cogwheel` | — |
| Refined Radiance Encased Cherry Large Cogwheel | `createcasing:refined_radiance_encased_cherry_large_cogwheel` | — |
| Refined Radiance Encased Cherry Shaft | `createcasing:refined_radiance_encased_cherry_shaft` | — |
| Refined Radiance Encased Cogwheel | `createcasing:refined_radiance_encased_cogwheel` | — |
| Refined Radiance Encased Copper Cogwheel | `createcasing:refined_radiance_encased_copper_cogwheel` | — |
| Refined Radiance Encased Copper Large Cogwheel | `createcasing:refined_radiance_encased_copper_large_cogwheel` | — |
| Refined Radiance Encased Copper Shaft | `createcasing:refined_radiance_encased_copper_shaft` | — |
| Refined Radiance Encased Crimson Cogwheel | `createcasing:refined_radiance_encased_crimson_cogwheel` | — |
| Refined Radiance Encased Crimson Large Cogwheel | `createcasing:refined_radiance_encased_crimson_large_cogwheel` | — |
| Refined Radiance Encased Crimson Shaft | `createcasing:refined_radiance_encased_crimson_shaft` | — |
| Refined Radiance Encased Dark Oak Cogwheel | `createcasing:refined_radiance_encased_dark_oak_cogwheel` | — |
| Refined Radiance Encased Dark Oak Large Cogwheel | `createcasing:refined_radiance_encased_dark_oak_large_cogwheel` | — |
| Refined Radiance Encased Dark Oak Shaft | `createcasing:refined_radiance_encased_dark_oak_shaft` | — |
| Refined Radiance Encased Fan | `createcasing:refined_radiance_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/refined_radiance_manual_only (+1)... |
| Refined Radiance Encased Glass Shaft | `createcasing:refined_radiance_encased_glass_shaft` | — |
| Refined Radiance Encased Jungle Cogwheel | `createcasing:refined_radiance_encased_jungle_cogwheel` | — |
| Refined Radiance Encased Jungle Large Cogwheel | `createcasing:refined_radiance_encased_jungle_large_cogwheel` | — |
| Refined Radiance Encased Jungle Shaft | `createcasing:refined_radiance_encased_jungle_shaft` | — |
| Refined Radiance Encased Large Cogwheel | `createcasing:refined_radiance_encased_large_cogwheel` | — |
| Refined Radiance Encased Mangrove Cogwheel | `createcasing:refined_radiance_encased_mangrove_cogwheel` | — |
| Refined Radiance Encased Mangrove Large Cogwheel | `createcasing:refined_radiance_encased_mangrove_large_cogwheel` | — |
| Refined Radiance Encased Mangrove Shaft | `createcasing:refined_radiance_encased_mangrove_shaft` | — |
| Refined Radiance Encased MLDEG Shaft | `createcasing:refined_radiance_encased_mldeg_shaft` | — |
| Refined Radiance Encased Oak Cogwheel | `createcasing:refined_radiance_encased_oak_cogwheel` | — |
| Refined Radiance Encased Oak Large Cogwheel | `createcasing:refined_radiance_encased_oak_large_cogwheel` | — |
| Refined Radiance Encased Oak Shaft | `createcasing:refined_radiance_encased_oak_shaft` | — |
| Refined Radiance Encased Shaft | `createcasing:refined_radiance_encased_shaft` | — |
| Refined Radiance Encased Spruce Shaft | `createcasing:refined_radiance_encased_spruce_shaft` | — |
| Refined Radiance Encased Warped Cogwheel | `createcasing:refined_radiance_encased_warped_cogwheel` | — |
| Refined Radiance Encased Warped Large Cogwheel | `createcasing:refined_radiance_encased_warped_large_cogwheel` | — |
| Refined Radiance Encased Warped Shaft | `createcasing:refined_radiance_encased_warped_shaft` | — |
| Refined Radiance Encased Zinc Cogwheel | `createcasing:refined_radiance_encased_zinc_cogwheel` | — |
| Refined Radiance Encased Zinc Large Cogwheel | `createcasing:refined_radiance_encased_zinc_large_cogwheel` | — |
| Refined Radiance Encased Zinc Shaft | `createcasing:refined_radiance_encased_zinc_shaft` | — |
| Refined Radiance Gearbox | `createcasing:refined_radiance_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/refined_radiance_from_vertical (+2)]... |
| Refined Radiance Gearshift | `createcasing:refined_radiance_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/refined_radiance_manual_only (+1)];... |
| Refined Radiance Mechanical Drill | `createcasing:refined_radiance_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/refined_radiance_manual_only (+1)]; min... |
| Refined Radiance Mechanical Harvester | `createcasing:refined_radiance_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/refined_radiance_manual_only (+1)];... |
| Refined Radiance Mechanical Plough | `createcasing:refined_radiance_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/refined_radiance_manual_only (+1)]; mi... |
| Refined Radiance Mechanical Roller | `createcasing:refined_radiance_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/refined_radiance_manual_only (+1)]; mi... |
| Refined Radiance Mechanical Saw | `createcasing:refined_radiance_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/refined_radiance_manual_only (+1)]; mined... |
| Refined Radiance Mixer | `createcasing:refined_radiance_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/refined_radiance_manual_only (+1)]; min... |
| Refined Radiance Portable Storage Interface | `createcasing:refined_radiance_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/refined_radiance_manual_onl... |
| Refined Radiance Press | `createcasing:refined_radiance_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/refined_radiance_manual_only (+1)]; mi... |
| Refined Radiance Sheet | `createcasing:refined_radiance_sheet` | recipe create:pressing×1 [createcasing:pressing/refined_radiance] |
| Shadow Steel Adjustable Chain Gearshift | `createcasing:shadow_steel_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/shadow_steel_manual_only (+1)... |
| Shadow Steel Automatic Clutch | `createcasing:shadow_steel_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/shadow_steel_manual_only (+1)]; ... |
| Shadow Steel Chain Conveyor | `createcasing:shadow_steel_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/shadow_steel_manual_only (+1)]... |
| Shadow Steel Clutch | `createcasing:shadow_steel_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/shadow_steel_manual_only (+1)]; mined... |
| Shadow Steel Configurable Gearbox | `createcasing:shadow_steel_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/shadow_steel_manual_onl... |
| Shadow Steel Deployer | `createcasing:shadow_steel_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/shadow_steel_manual_only (+1)]; mine... |
| Shadow Steel Depot | `createcasing:shadow_steel_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/shadow_steel_manual_only (+1)]; mined c... |
| Shadow Steel Encased Acacia Cogwheel | `createcasing:shadow_steel_encased_acacia_cogwheel` | — |
| Shadow Steel Encased Acacia Large Cogwheel | `createcasing:shadow_steel_encased_acacia_large_cogwheel` | — |
| Shadow Steel Encased Acacia Shaft | `createcasing:shadow_steel_encased_acacia_shaft` | — |
| Shadow Steel Encased Andesite Cogwheel | `createcasing:shadow_steel_encased_andesite_cogwheel` | — |
| Shadow Steel Encased Andesite Large Cogwheel | `createcasing:shadow_steel_encased_andesite_large_cogwheel` | — |
| Shadow Steel Encased Bamboo Cogwheel | `createcasing:shadow_steel_encased_bamboo_cogwheel` | — |
| Shadow Steel Encased Bamboo Large Cogwheel | `createcasing:shadow_steel_encased_bamboo_large_cogwheel` | — |
| Shadow Steel Encased Bamboo Shaft | `createcasing:shadow_steel_encased_bamboo_shaft` | — |
| Shadow Steel Encased Birch Cogwheel | `createcasing:shadow_steel_encased_birch_cogwheel` | — |
| Shadow Steel Encased Birch Large Cogwheel | `createcasing:shadow_steel_encased_birch_large_cogwheel` | — |
| Shadow Steel Encased Birch Shaft | `createcasing:shadow_steel_encased_birch_shaft` | — |
| Shadow Steel Encased Brass Cogwheel | `createcasing:shadow_steel_encased_brass_cogwheel` | — |
| Shadow Steel Encased Brass Large Cogwheel | `createcasing:shadow_steel_encased_brass_large_cogwheel` | — |
| Shadow Steel Encased Brass Shaft | `createcasing:shadow_steel_encased_brass_shaft` | — |
| Shadow Steel Encased Chain Drive | `createcasing:shadow_steel_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/shadow_steel_manual_only (+1)]; m... |
| Shadow Steel Encased Cherry Cogwheel | `createcasing:shadow_steel_encased_cherry_cogwheel` | — |
| Shadow Steel Encased Cherry Large Cogwheel | `createcasing:shadow_steel_encased_cherry_large_cogwheel` | — |
| Shadow Steel Encased Cherry Shaft | `createcasing:shadow_steel_encased_cherry_shaft` | — |
| Shadow Steel Encased Cogwheel | `createcasing:shadow_steel_encased_cogwheel` | — |
| Shadow Steel Encased Copper Cogwheel | `createcasing:shadow_steel_encased_copper_cogwheel` | — |
| Shadow Steel Encased Copper Large Cogwheel | `createcasing:shadow_steel_encased_copper_large_cogwheel` | — |
| Shadow Steel Encased Copper Shaft | `createcasing:shadow_steel_encased_copper_shaft` | — |
| Shadow Steel Encased Crimson Cogwheel | `createcasing:shadow_steel_encased_crimson_cogwheel` | — |
| Shadow Steel Encased Crimson Large Cogwheel | `createcasing:shadow_steel_encased_crimson_large_cogwheel` | — |
| Shadow Steel Encased Crimson Shaft | `createcasing:shadow_steel_encased_crimson_shaft` | — |
| Shadow Steel Encased Dark Oak Cogwheel | `createcasing:shadow_steel_encased_dark_oak_cogwheel` | — |
| Shadow Steel Encased Dark Oak Large Cogwheel | `createcasing:shadow_steel_encased_dark_oak_large_cogwheel` | — |
| Shadow Steel Encased Dark Oak Shaft | `createcasing:shadow_steel_encased_dark_oak_shaft` | — |
| Shadow Steel Encased Fan | `createcasing:shadow_steel_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/shadow_steel_manual_only (+1)]; m... |
| Shadow Steel Encased Glass Shaft | `createcasing:shadow_steel_encased_glass_shaft` | — |
| Shadow Steel Encased Jungle Cogwheel | `createcasing:shadow_steel_encased_jungle_cogwheel` | — |
| Shadow Steel Encased Jungle Large Cogwheel | `createcasing:shadow_steel_encased_jungle_large_cogwheel` | — |
| Shadow Steel Encased Jungle Shaft | `createcasing:shadow_steel_encased_jungle_shaft` | — |
| Shadow Steel Encased Large Cogwheel | `createcasing:shadow_steel_encased_large_cogwheel` | — |
| Shadow Steel Encased Mangrove Cogwheel | `createcasing:shadow_steel_encased_mangrove_cogwheel` | — |
| Shadow Steel Encased Mangrove Large Cogwheel | `createcasing:shadow_steel_encased_mangrove_large_cogwheel` | — |
| Shadow Steel Encased Mangrove Shaft | `createcasing:shadow_steel_encased_mangrove_shaft` | — |
| Shadow Steel Encased MLDEG Shaft | `createcasing:shadow_steel_encased_mldeg_shaft` | — |
| Shadow Steel Encased Oak Cogwheel | `createcasing:shadow_steel_encased_oak_cogwheel` | — |
| Shadow Steel Encased Oak Large Cogwheel | `createcasing:shadow_steel_encased_oak_large_cogwheel` | — |
| Shadow Steel Encased Oak Shaft | `createcasing:shadow_steel_encased_oak_shaft` | — |
| Shadow Steel Encased Shaft | `createcasing:shadow_steel_encased_shaft` | — |
| Shadow Steel Encased Spruce Shaft | `createcasing:shadow_steel_encased_spruce_shaft` | — |
| Shadow Steel Encased Warped Cogwheel | `createcasing:shadow_steel_encased_warped_cogwheel` | — |
| Shadow Steel Encased Warped Large Cogwheel | `createcasing:shadow_steel_encased_warped_large_cogwheel` | — |
| Shadow Steel Encased Warped Shaft | `createcasing:shadow_steel_encased_warped_shaft` | — |
| Shadow Steel Encased Zinc Cogwheel | `createcasing:shadow_steel_encased_zinc_cogwheel` | — |
| Shadow Steel Encased Zinc Large Cogwheel | `createcasing:shadow_steel_encased_zinc_large_cogwheel` | — |
| Shadow Steel Encased Zinc Shaft | `createcasing:shadow_steel_encased_zinc_shaft` | — |
| Shadow Steel Gearbox | `createcasing:shadow_steel_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/shadow_steel_from_vertical (+2)]; mi... |
| Shadow Steel Gearshift | `createcasing:shadow_steel_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/shadow_steel_manual_only (+1)]; min... |
| Shadow Steel Mechanical Drill | `createcasing:shadow_steel_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/shadow_steel_manual_only (+1)]; mined c... |
| Shadow Steel Mechanical Harvester | `createcasing:shadow_steel_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/shadow_steel_manual_only (+1)]; min... |
| Shadow Steel Mechanical Plough | `createcasing:shadow_steel_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/shadow_steel_manual_only (+1)]; mined ... |
| Shadow Steel Mechanical Roller | `createcasing:shadow_steel_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/shadow_steel_manual_only (+1)]; mined ... |
| Shadow Steel Mechanical Saw | `createcasing:shadow_steel_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/shadow_steel_manual_only (+1)]; mined cre... |
| Shadow Steel Mixer | `createcasing:shadow_steel_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/shadow_steel_manual_only (+1)]; mined c... |
| Shadow Steel Portable Storage Interface | `createcasing:shadow_steel_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/shadow_steel_manual_only (+... |
| Shadow Steel Press | `createcasing:shadow_steel_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/shadow_steel_manual_only (+1)]; mined ... |
| Shadow Steel Sheet | `createcasing:shadow_steel_sheet` | recipe create:pressing×1 [createcasing:pressing/shadow_steel] |
| Spruce Shaft | `createcasing:spruce_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/spruce]; mined createcasing:andesite_encased_spruce_shaft, cre... |
| Brass Vertical Gearbox | `createcasing:vertical_brass_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/brass_vertical] |
| Copper Vertical Gearbox | `createcasing:vertical_copper_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/copper_vertical] |
| Creative Vertical Gearbox | `createcasing:vertical_creative_gearbox` | — |
| Industrial Iron Vertical Gearbox | `createcasing:vertical_industrial_iron_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/industrial_iron_vertical] |
| Train Vertical Gearbox | `createcasing:vertical_railway_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/railway_vertical] |
| Vertical Refined Radiance Gearbox | `createcasing:vertical_refined_radiance_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/refined_radiance_vertical] |
| Vertical Shadow Steel Gearbox | `createcasing:vertical_shadow_steel_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/shadow_steel_vertical] |
| Weathered Iron Vertical Gearbox | `createcasing:vertical_weathered_iron_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/weathered_iron_vertical] |
| Vertical Zinc Gearbox | `createcasing:vertical_zinc_gearbox` | recipe crafting_shapeless×1 [createcasing:crafting/gearboxes/zinc_vertical] |
| Warped Cogwheel | `createcasing:warped_cogwheel` | mined createcasing:andesite_encased_warped_cogwheel, createcasing:brass_encased_warped_cogwheel (+9) |
| Warped Large Cogwheel | `createcasing:warped_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/warped_manual_only (+1)]; mine... |
| Warped Shaft | `createcasing:warped_shaft` | recipe crafting_shaped×1 [createcasing:crafting/shafts/warped]; mined createcasing:andesite_encased_warped_shaft, cre... |
| Weathered Iron Adjustable Chain Gearshift | `createcasing:weathered_iron_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/weathered_iron_manual_only (+... |
| Weathered Iron Automatic Clutch | `createcasing:weathered_iron_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/weathered_iron_manual_only (+1)]... |
| Weathered Iron Chain Conveyor | `createcasing:weathered_iron_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/weathered_iron_manual_only (+1... |
| Weathered Iron Clutch | `createcasing:weathered_iron_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/weathered_iron_manual_only (+1)]; min... |
| Weathered Iron Configurable Gearbox | `createcasing:weathered_iron_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/weathered_iron_manual_o... |
| Weathered Iron Deployer | `createcasing:weathered_iron_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/weathered_iron_manual_only (+1)]; mi... |
| Weathered Iron Depot | `createcasing:weathered_iron_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/weathered_iron_manual_only (+1)]; mined... |
| Weathered Iron Encased Acacia Cogwheel | `createcasing:weathered_iron_encased_acacia_cogwheel` | — |
| Weathered Iron Encased Acacia Large Cogwheel | `createcasing:weathered_iron_encased_acacia_large_cogwheel` | — |
| Weathered Iron Encased Acacia Shaft | `createcasing:weathered_iron_encased_acacia_shaft` | — |
| Weathered Iron Encased Andesite Cogwheel | `createcasing:weathered_iron_encased_andesite_cogwheel` | — |
| Weathered Iron Encased Andesite Large Cogwheel | `createcasing:weathered_iron_encased_andesite_large_cogwheel` | — |
| Weathered Iron Encased Bamboo Cogwheel | `createcasing:weathered_iron_encased_bamboo_cogwheel` | — |
| Weathered Iron Encased Bamboo Large Cogwheel | `createcasing:weathered_iron_encased_bamboo_large_cogwheel` | — |
| Weathered Iron Encased Bamboo Shaft | `createcasing:weathered_iron_encased_bamboo_shaft` | — |
| Weathered Iron Encased Birch Cogwheel | `createcasing:weathered_iron_encased_birch_cogwheel` | — |
| Weathered Iron Encased Birch Large Cogwheel | `createcasing:weathered_iron_encased_birch_large_cogwheel` | — |
| Weathered Iron Encased Birch Shaft | `createcasing:weathered_iron_encased_birch_shaft` | — |
| Weathered Iron Encased Brass Cogwheel | `createcasing:weathered_iron_encased_brass_cogwheel` | — |
| Weathered Iron Encased Brass Large Cogwheel | `createcasing:weathered_iron_encased_brass_large_cogwheel` | — |
| Weathered Iron Encased Brass Shaft | `createcasing:weathered_iron_encased_brass_shaft` | — |
| Weathered Iron Encased Chain Drive | `createcasing:weathered_iron_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/weathered_iron_manual_only (+1)];... |
| Weathered Iron Encased Cherry Cogwheel | `createcasing:weathered_iron_encased_cherry_cogwheel` | — |
| Weathered Iron Encased Cherry Large Cogwheel | `createcasing:weathered_iron_encased_cherry_large_cogwheel` | — |
| Weathered Iron Encased Cherry Shaft | `createcasing:weathered_iron_encased_cherry_shaft` | — |
| Weathered Iron Encased Cogwheel | `createcasing:weathered_iron_encased_cogwheel` | — |
| Weathered Iron Encased Copper Cogwheel | `createcasing:weathered_iron_encased_copper_cogwheel` | — |
| Weathered Iron Encased Copper Large Cogwheel | `createcasing:weathered_iron_encased_copper_large_cogwheel` | — |
| Weathered Iron Encased Copper Shaft | `createcasing:weathered_iron_encased_copper_shaft` | — |
| Weathered Iron Encased Crimson Cogwheel | `createcasing:weathered_iron_encased_crimson_cogwheel` | — |
| Weathered Iron Encased Crimson Large Cogwheel | `createcasing:weathered_iron_encased_crimson_large_cogwheel` | — |
| Weathered Iron Encased Crimson Shaft | `createcasing:weathered_iron_encased_crimson_shaft` | — |
| Weathered Iron Encased Dark Oak Cogwheel | `createcasing:weathered_iron_encased_dark_oak_cogwheel` | — |
| Weathered Iron Encased Dark Oak Large Cogwheel | `createcasing:weathered_iron_encased_dark_oak_large_cogwheel` | — |
| Weathered Iron Encased Dark Oak Shaft | `createcasing:weathered_iron_encased_dark_oak_shaft` | — |
| Weathered Iron Encased Fan | `createcasing:weathered_iron_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/weathered_iron_manual_only (+1)];... |
| Weathered Iron Encased Glass Shaft | `createcasing:weathered_iron_encased_glass_shaft` | — |
| Weathered Iron Encased Jungle Cogwheel | `createcasing:weathered_iron_encased_jungle_cogwheel` | — |
| Weathered Iron Encased Jungle Large Cogwheel | `createcasing:weathered_iron_encased_jungle_large_cogwheel` | — |
| Weathered Iron Encased Jungle Shaft | `createcasing:weathered_iron_encased_jungle_shaft` | — |
| Weathered Iron Encased Large Cogwheel | `createcasing:weathered_iron_encased_large_cogwheel` | — |
| Weathered Iron Encased Mangrove Cogwheel | `createcasing:weathered_iron_encased_mangrove_cogwheel` | — |
| Weathered Iron Encased Mangrove Large Cogwheel | `createcasing:weathered_iron_encased_mangrove_large_cogwheel` | — |
| Weathered Iron Encased Mangrove Shaft | `createcasing:weathered_iron_encased_mangrove_shaft` | — |
| Weathered Iron Encased MLDEG Shaft | `createcasing:weathered_iron_encased_mldeg_shaft` | — |
| Weathered Iron Encased Oak Cogwheel | `createcasing:weathered_iron_encased_oak_cogwheel` | — |
| Weathered Iron Encased Oak Large Cogwheel | `createcasing:weathered_iron_encased_oak_large_cogwheel` | — |
| Weathered Iron Encased Oak Shaft | `createcasing:weathered_iron_encased_oak_shaft` | — |
| Weathered Iron Encased Shaft | `createcasing:weathered_iron_encased_shaft` | — |
| Weathered Iron Encased Spruce Shaft | `createcasing:weathered_iron_encased_spruce_shaft` | — |
| Weathered Iron Encased Warped Cogwheel | `createcasing:weathered_iron_encased_warped_cogwheel` | — |
| Weathered Iron Encased Warped Large Cogwheel | `createcasing:weathered_iron_encased_warped_large_cogwheel` | — |
| Weathered Iron Encased Warped Shaft | `createcasing:weathered_iron_encased_warped_shaft` | — |
| Weathered Iron Encased Zinc Cogwheel | `createcasing:weathered_iron_encased_zinc_cogwheel` | — |
| Weathered Iron Encased Zinc Large Cogwheel | `createcasing:weathered_iron_encased_zinc_large_cogwheel` | — |
| Weathered Iron Encased Zinc Shaft | `createcasing:weathered_iron_encased_zinc_shaft` | — |
| Weathered Iron Gearbox | `createcasing:weathered_iron_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/weathered_iron_from_vertical (+2)]; ... |
| Weathered Iron Gearshift | `createcasing:weathered_iron_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/weathered_iron_manual_only (+1)]; m... |
| Weathered Iron Mechanical Drill | `createcasing:weathered_iron_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/weathered_iron_manual_only (+1)]; mined... |
| Weathered Iron Mechanical Harvester | `createcasing:weathered_iron_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/weathered_iron_manual_only (+1)]; m... |
| Weathered Iron Mechanical Plough | `createcasing:weathered_iron_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/weathered_iron_manual_only (+1)]; mine... |
| Weathered Iron Mechanical Roller | `createcasing:weathered_iron_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/weathered_iron_manual_only (+1)]; mine... |
| Weathered Iron Mechanical Saw | `createcasing:weathered_iron_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/weathered_iron_manual_only (+1)]; mined c... |
| Weathered Iron Mixer | `createcasing:weathered_iron_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/weathered_iron_manual_only (+1)]; mined... |
| Weathered Iron Portable Storage Interface | `createcasing:weathered_iron_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/weathered_iron_manual_only ... |
| Weathered Iron Press | `createcasing:weathered_iron_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/weathered_iron_manual_only (+1)]; mine... |
| Weathered Iron Sheet | `createcasing:weathered_iron_sheet` | recipe create:pressing×1 [createcasing:pressing/weathered_iron] |
| Zinc Adjustable Chain Gearshift | `createcasing:zinc_adjustable_chain_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_gearshifts/zinc_manual_only (+1)]; mined... |
| Zinc Automatic Clutch | `createcasing:zinc_automatic_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/auto_clutches/zinc_manual_only (+1)]; mined cr... |
| Zinc Casing | `createcasing:zinc_casing` | recipe create:item_application×1 [createcasing:item_application/zinc_casing]; mined createcasing:zinc_casing |
| Zinc Chain Conveyor | `createcasing:zinc_chain_conveyor` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_conveyors/zinc_manual_only (+1)]; mined ... |
| Zinc Clutch | `createcasing:zinc_clutch` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/clutches/zinc_manual_only (+1)]; mined createc... |
| Zinc Cogwheel | `createcasing:zinc_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/cogwheels/zinc_manual_only (+1)]; mined create... |
| Zinc Configurable Gearbox | `createcasing:zinc_configurable_gearbox` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/configurable_gearboxes/zinc_manual_only (+1)];... |
| Zinc Deployer | `createcasing:zinc_deployer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/deployers/zinc_manual_only (+1)]; mined create... |
| Zinc Depot | `createcasing:zinc_depot` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/depots/zinc_manual_only (+1)]; mined createcas... |
| Zinc Encased Acacia Cogwheel | `createcasing:zinc_encased_acacia_cogwheel` | — |
| Zinc Encased Acacia Large Cogwheel | `createcasing:zinc_encased_acacia_large_cogwheel` | — |
| Zinc Encased Acacia Shaft | `createcasing:zinc_encased_acacia_shaft` | — |
| Zinc Encased Andesite Cogwheel | `createcasing:zinc_encased_andesite_cogwheel` | — |
| Zinc Encased Andesite Large Cogwheel | `createcasing:zinc_encased_andesite_large_cogwheel` | — |
| Zinc Encased Bamboo Cogwheel | `createcasing:zinc_encased_bamboo_cogwheel` | — |
| Zinc Encased Bamboo Large Cogwheel | `createcasing:zinc_encased_bamboo_large_cogwheel` | — |
| Zinc Encased Bamboo Shaft | `createcasing:zinc_encased_bamboo_shaft` | — |
| Zinc Encased Birch Cogwheel | `createcasing:zinc_encased_birch_cogwheel` | — |
| Zinc Encased Birch Large Cogwheel | `createcasing:zinc_encased_birch_large_cogwheel` | — |
| Zinc Encased Birch Shaft | `createcasing:zinc_encased_birch_shaft` | — |
| Zinc Encased Brass Cogwheel | `createcasing:zinc_encased_brass_cogwheel` | — |
| Zinc Encased Brass Large Cogwheel | `createcasing:zinc_encased_brass_large_cogwheel` | — |
| Zinc Encased Brass Shaft | `createcasing:zinc_encased_brass_shaft` | — |
| Zinc Encased Chain Drive | `createcasing:zinc_encased_chain_drive` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/chain_drives/zinc_manual_only (+1)]; mined cre... |
| Zinc Encased Cherry Cogwheel | `createcasing:zinc_encased_cherry_cogwheel` | — |
| Zinc Encased Cherry Large Cogwheel | `createcasing:zinc_encased_cherry_large_cogwheel` | — |
| Zinc Encased Cherry Shaft | `createcasing:zinc_encased_cherry_shaft` | — |
| Zinc Encased Cogwheel | `createcasing:zinc_encased_cogwheel` | — |
| Zinc Encased Copper Cogwheel | `createcasing:zinc_encased_copper_cogwheel` | — |
| Zinc Encased Copper Large Cogwheel | `createcasing:zinc_encased_copper_large_cogwheel` | — |
| Zinc Encased Copper Shaft | `createcasing:zinc_encased_copper_shaft` | — |
| Zinc Encased Crimson Cogwheel | `createcasing:zinc_encased_crimson_cogwheel` | — |
| Zinc Encased Crimson Large Cogwheel | `createcasing:zinc_encased_crimson_large_cogwheel` | — |
| Zinc Encased Crimson Shaft | `createcasing:zinc_encased_crimson_shaft` | — |
| Zinc Encased Dark Oak Cogwheel | `createcasing:zinc_encased_dark_oak_cogwheel` | — |
| Zinc Encased Dark Oak Large Cogwheel | `createcasing:zinc_encased_dark_oak_large_cogwheel` | — |
| Zinc Encased Dark Oak Shaft | `createcasing:zinc_encased_dark_oak_shaft` | — |
| Zinc Encased Fan | `createcasing:zinc_encased_fan` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/encased_fans/zinc_manual_only (+1)]; mined cre... |
| Zinc Encased Glass Shaft | `createcasing:zinc_encased_glass_shaft` | — |
| Zinc Encased Jungle Cogwheel | `createcasing:zinc_encased_jungle_cogwheel` | — |
| Zinc Encased Jungle Large Cogwheel | `createcasing:zinc_encased_jungle_large_cogwheel` | — |
| Zinc Encased Jungle Shaft | `createcasing:zinc_encased_jungle_shaft` | — |
| Zinc Encased Large Cogwheel | `createcasing:zinc_encased_large_cogwheel` | — |
| Zinc Encased Mangrove Cogwheel | `createcasing:zinc_encased_mangrove_cogwheel` | — |
| Zinc Encased Mangrove Large Cogwheel | `createcasing:zinc_encased_mangrove_large_cogwheel` | — |
| Zinc Encased Mangrove Shaft | `createcasing:zinc_encased_mangrove_shaft` | — |
| Zinc Encased MLDEG Shaft | `createcasing:zinc_encased_mldeg_shaft` | — |
| Zinc Encased Oak Cogwheel | `createcasing:zinc_encased_oak_cogwheel` | — |
| Zinc Encased Oak Large Cogwheel | `createcasing:zinc_encased_oak_large_cogwheel` | — |
| Zinc Encased Oak Shaft | `createcasing:zinc_encased_oak_shaft` | — |
| Zinc Encased Shaft | `createcasing:zinc_encased_shaft` | — |
| Zinc Encased Spruce Shaft | `createcasing:zinc_encased_spruce_shaft` | — |
| Zinc Encased Warped Cogwheel | `createcasing:zinc_encased_warped_cogwheel` | — |
| Zinc Encased Warped Large Cogwheel | `createcasing:zinc_encased_warped_large_cogwheel` | — |
| Zinc Encased Warped Shaft | `createcasing:zinc_encased_warped_shaft` | — |
| Zinc Encased Zinc Cogwheel | `createcasing:zinc_encased_zinc_cogwheel` | — |
| Zinc Encased Zinc Large Cogwheel | `createcasing:zinc_encased_zinc_large_cogwheel` | — |
| Zinc Encased Zinc Shaft | `createcasing:zinc_encased_zinc_shaft` | — |
| Zinc Fluid Pipe | `createcasing:zinc_fluid_pipe` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_pipes/zinc_manual_only (+1)]; mined crea... |
| Zinc Fluid Tank | `createcasing:zinc_fluid_tank` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_tanks/zinc_manual_only (+1)]; mined crea... |
| Zinc Fluid Valve | `createcasing:zinc_fluid_valve` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/fluid_valves/zinc_manual_only (+1)]; mined cre... |
| Zinc Gearbox | `createcasing:zinc_gearbox` | recipe crafting_shapeless×2, create:deploying×1 [createcasing:crafting/gearboxes/zinc_from_vertical (+2)]; mined crea... |
| Zinc Gearshift | `createcasing:zinc_gearshift` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/gearshifts/zinc_manual_only (+1)]; mined creat... |
| Zinc Hose Pulley | `createcasing:zinc_hose_pulley` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/hose_pulleys/zinc_manual_only (+1)]; mined cre... |
| Zinc Item Drain | `createcasing:zinc_item_drain` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/item_drains/zinc_manual_only (+1)]; mined crea... |
| Zinc Large Cogwheel | `createcasing:zinc_large_cogwheel` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/large_cogwheels/zinc_manual_only (+1)]; mined ... |
| Zinc Mechanical Drill | `createcasing:zinc_mechanical_drill` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/drills/zinc_manual_only (+1)]; mined createcas... |
| Zinc Mechanical Harvester | `createcasing:zinc_mechanical_harvester` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/harvesters/zinc_manual_only (+1)]; mined creat... |
| Zinc Mechanical Plough | `createcasing:zinc_mechanical_plough` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/ploughs/zinc_manual_only (+1)]; mined createca... |
| Zinc Mechanical Pump | `createcasing:zinc_mechanical_pump` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mechanical_pumps/zinc_manual_only (+1)]; mined... |
| Zinc Mechanical Roller | `createcasing:zinc_mechanical_roller` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/rollers/zinc_manual_only (+1)]; mined createca... |
| Zinc Mechanical Saw | `createcasing:zinc_mechanical_saw` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/saws/zinc_manual_only (+1)]; mined createcasin... |
| Zinc Mixer | `createcasing:zinc_mixer` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/mixers/zinc_manual_only (+1)]; mined createcas... |
| Zinc Portable Fluid Interface | `createcasing:zinc_portable_fluid_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/portable_fluid_interfaces/zinc_manual_only (+1... |
| Zinc Portable Storage Interface | `createcasing:zinc_portable_storage_interface` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/storage_interfaces/zinc_manual_only (+1)]; min... |
| Zinc Press | `createcasing:zinc_press` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/presses/zinc_manual_only (+1)]; mined createca... |
| Zinc Shaft | `createcasing:zinc_shaft` | recipe crafting_shapeless×1, create:cutting×1, create:deploying×1 [createcasing:crafting/shafts/zinc_manual_only (+2)... |
| Zinc Sheet | `createcasing:zinc_sheet` | — |
| Zinc Smart Fluid Pipe | `createcasing:zinc_smart_fluid_pipe` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/smart_fluid_pipes/zinc_manual_only (+1)]; mine... |
| Zinc Spout | `createcasing:zinc_spout` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/spouts/zinc_manual_only (+1)]; mined createcas... |
| Zinc Steam Engine | `createcasing:zinc_steam_engine` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/steam_engines/zinc_manual_only (+1)]; mined cr... |
| Zinc Steam Whistle | `createcasing:zinc_steam_whistle` | recipe crafting_shapeless×1, create:deploying×1 [createcasing:crafting/steam_whistles/zinc_manual_only (+1)]; mined c... |
| Zinc Valve Handle | `createcasing:zinc_valve_handle` | mined createcasing:zinc_valve_handle |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21,)`, `minecraft` `[1.21,)`, `create` `[6.0.10,)` (`AFTER`, [create](create.md)). Optional: `kubejs` `[2101,)` (`AFTER`, [kubejs](kubejs.md)), `sliceanddice` `[4.3.0,)`. Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`createcasing.mixins.json`, `JAVA_21`):** `29` common + `16` client (`45` total).
- **Data:** `771` `loot_table`, `563` `recipe`, `291` `advancement`, `74` `create/tags`, `14` `c/tags`, `2` `minecraft/tags`.

## Integrations

- **Required dependency:** [create](create.md).
- **Optional:** [kubejs](kubejs.md).

## Evidence

- `pack/mods/create-encased.pw.toml` (`Create-Encased-1.21.1-1.10.1-fix1.jar`, sha1 `2499c4fb1c18638206f230d55b7c8335e621ee78`, `side = "both"`).
- `pack/global_packs/required_data/lead-leylines-orphan-loot/data/createcasing/loot_table/blocks/` (`8` files).
- `META-INF/neoforge.mods.toml`, `createcasing.mixins.json`, `META-INF/accesstransformer.cfg`.
- Runtime config `createcasing-common.toml`.
- Runtime inventory: `docs/mods/reference/data/create-encased.tsv` (`42` blocks, `739` items, `466` empty-obtain).
- `docs/mods/configs.md:11`, `docs/mods/content.md:110`.
