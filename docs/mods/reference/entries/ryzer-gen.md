+++
path = "mods/ryzer-gen.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Ryzer Gen

Ryzer Gen (`ryzergen`, `ryzergen-0.2.3-alpha.jar`, `both` sides, MIT, author `Ryzer`) is a nuclear power progression mod moving from a sealed microreactor through fission stations, breeder reactors, spent fuel cooling/reprocessing, electrorefining, a 7×7 Mega Drill, robotic crafting assemblers, and an experimental Dyson swarm. It registers **126** runtime entries (**1** block `ryzergen:drill_pier` + **125** items; **36** empty-obtain rows across unified ores/metals, reactor burnup products, `next_tier`-gated items, and `swarm_controller`).

Required dependencies: `neoforge` `[21.1.249,)`, `minecraft` `[1.21.1]`. Optional runtime compat: `accessories` (`AccessoriesCompat`) / `curios` tags for `geiger_counter` (`belt`) and `dosimeter_ring` (`ring`). Bundled JarJar libraries: none.

## In this pack

- **Pack config override:** `pack/config/ryzergen-common.toml` overrides upstream `players.give_handbook = true` (`Config.java:245`) to **`false`**, keeping first-join Operator's Handbooks disabled (craftable instead). All other values match upstream defaults, including `preview.next_tier = false` and `sky.round_sun = true`.
- **Quest reference:** `pack/config/ftbquests/quests/chapters/tech_nuclear_quantum.snbt:37` uses `ryzergen:reactor_heart`.
- **All 8 ores enabled alongside unified ore mods:** `pack/config/ryzergen-common.toml` keeps `generate_ores = true` and every individual switch `true` (`uranium`, `lead`, `silver`, `aluminium`, `fluorite`, `salt`, `tungsten`, `monazite`). Runtime data shows `monazite_ore`/`salt_ore` (and deepslate variants) still retain mined loot, while the other 6 ore pairs, raw ores, and base ingots have empty obtain rows (unified/replaced via tags).
- **Key balance values (`pack/config/ryzergen-common.toml`):**
  - `[microreactor]`: `output = 200` FE/t dry, `fuel_life = 48000` ticks, `coolant_use = 1` mB/t, `meltdowns = true` (`power = 5.0`).
  - `[cables]`: energy `1000` FE/t, items `8` per `20` ticks, fluids `250` mB/t, gas `1000` mB/t.
  - `[water]`: pump `100` mB/t (`10` FE/t), `steam_per_water = 10`, pressure tank `32000` mB, fluid tank `16000` mB.
  - `[battery]`: lead-acid `200000` FE / `500` FE/t; LFP rack `2000000` FE / `2000` FE/t (`container_coolant_use = 2` mB/t).
  - `[fission_station]`: `meltdowns = true` (`power = 8.0`, `crater_radius = 24`), `flux_tilt_seconds = 300`, `reserve_seconds_per_bay = 120`, `sodium_fire = true`.
  - `[steady_state]`: `enabled = true` (caps: microreactor `125%`, station `150%`, breeder `175%` at `128` loads).
  - `[fuel_cycle]`: `require_cooling = true` (core `300` s, rod `600` s, `pool_water_use = 2` mB/t).
  - `[radiation]`: `enabled = true`, `strength = 1.0`, `affect_mobs = true`. `[announcer]`: `enabled = true`.
  - `[mega_drill]`: `draw = 160` FE/t (scales with speed²), `water_per_layer = 4000` mB, `glaze_walls = true`, `deep_bore = true` (`400%` draw, `3` draws/cycle).
  - `[assembler]`: `draw = 40` FE/t (scales with speed²), `show_items = true`. `[preview]`: `next_tier = false`.
- **Client sky mixins (`ryzergen.mixins.json`):** 0 common, 2 client (`ClientLevelMixin`, `LevelRendererMixin`). `LevelRendererMixin` replaces vanilla's square sun with a round glowing disc (`sky.round_sun = true`, `require = 0`) and hides the moon when `SunSwarmClient.sunGone()` is true; `ClientLevelMixin` dims sky/clouds/stars during an active Overworld Dyson swarm.

## Technical behaviour

- **Worldgen (8 Overworld ore biome modifiers):** `ryzergen:configurable_ore` (`ConfigurableOreBiomeModifier`) gates each ore feature on its config toggle: `aluminium` (count `6`, trapezoid Y `0..96`), `fluorite` (count `4`, uniform Y `-16..64`), `lead` (count `8`, trapezoid Y `-32..64`), `monazite` (count `2`, uniform Y `-32..48`), `salt` (count `3`, uniform Y `32..80`), `silver` (count `4`, trapezoid Y `-64..32`), `tungsten` (count `2`, trapezoid Y `-64..0`), `uranium` (count `3`, trapezoid Y `-56..24`).
- **Radiation damage type (`ryzergen:radiation`):** Tagged under `bypasses_armor`, `bypasses_shield`, and `no_knockback`.
- **Dyson swarm controller (`SwarmControllerItem`):** Requires permission level `2`; right-click advances phases (`LAUNCHING` → `CLOSING` → `collapsing` / `WORMHOLE`), Shift+right-click resets.
- **Wearable slots:** Both `accessories` and `curios` item tags register `ryzergen:geiger_counter` (`belt`) and `ryzergen:dosimeter_ring` (`ring`).
- **Data footprint:** `123` advancements, `115` recipes, `68` loot tables, `57` `c:` item tags, `17` `c:` block tags, `4` `c:` fluid tags, `1` structure (`mega_drill_floor.nbt`), `1,395` lang keys (`539` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Structure block (1) | `ryzergen:drill_pier` | hardness 5; no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Components & fittings | `ryzergen:advanced_control_board` | recipe crafting_shaped×1 [ryzergen:advanced_control_board] |
| Processing machines, assembler & mega drill | `ryzergen:alloy_smelter` | recipe crafting_shaped×1 [ryzergen:alloy_smelter]; mined ryzergen:alloy_smelter |
| Ores, metals & materials | `ryzergen:aluminium_ingot` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:aluminium_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Processing machines, assembler & mega drill | `ryzergen:assembler_arm` | recipe crafting_shaped×1 [ryzergen:assembler_arm]; mined ryzergen:assembler_arm |
| Processing machines, assembler & mega drill | `ryzergen:assembler_controller` | recipe crafting_shaped×1 [ryzergen:assembler_controller]; mined ryzergen:assembler_controller |
| Processing machines, assembler & mega drill | `ryzergen:assembler_frame` | recipe crafting_shaped×1 [ryzergen:assembler_frame]; mined ryzergen:assembler_frame |
| Components & fittings | `ryzergen:basic_control_board` | recipe crafting_shaped×1 [ryzergen:basic_control_board] |
| Logistics, fluids & batteries | `ryzergen:battery_controller` | recipe crafting_shaped×1 [ryzergen:battery_controller]; mined ryzergen:battery_controller |
| Fuels, blankets & waste | `ryzergen:bred_thorium_blanket` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Fuels, blankets & waste | `ryzergen:bred_uranium_blanket` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Reactors & spent fuel pool | `ryzergen:breeder_core` | recipe crafting_shaped×1 [ryzergen:breeder_core]; mined ryzergen:breeder_core |
| Reactors & spent fuel pool | `ryzergen:breeder_frame` | recipe crafting_shaped×1 [ryzergen:breeder_frame]; mined ryzergen:breeder_frame |
| Fuels, blankets & waste | `ryzergen:breeder_fuel` | recipe ryzergen:fabricating×1 [ryzergen:fabricating/breeder_fuel] |
| Reactors & spent fuel pool | `ryzergen:breeder_shell` | recipe crafting_shaped×1 [ryzergen:breeder_shell]; mined ryzergen:breeder_shell |
| Components & fittings | `ryzergen:busbar_fittings` | recipe crafting_shaped×1 [ryzergen:busbar_fittings] |
| Logistics, fluids & batteries | `ryzergen:container_frame` | recipe crafting_shaped×1 [ryzergen:container_frame]; mined ryzergen:container_frame |
| Reactors & spent fuel pool | `ryzergen:control_rod` | recipe crafting_shaped×1 [ryzergen:control_rod] |
| Reactors & spent fuel pool | `ryzergen:coolant_jacket` | recipe crafting_shaped×1 [ryzergen:coolant_jacket]; mined ryzergen:coolant_jacket |
| Reactors & spent fuel pool | `ryzergen:coolant_reserve` | recipe crafting_shaped×1 [ryzergen:coolant_reserve]; mined ryzergen:coolant_reserve |
| Processing machines, assembler & mega drill | `ryzergen:core_cracker` | recipe crafting_shaped×1 [ryzergen:core_cracker]; mined ryzergen:core_cracker |
| Tools, curios, previews & creative | `ryzergen:creative_battery` | mined ryzergen:creative_battery |
| Tools, curios, previews & creative | `ryzergen:creative_sodium_tank` | mined ryzergen:creative_sodium_tank |
| Tools, curios, previews & creative | `ryzergen:creative_water_tank` | mined ryzergen:creative_water_tank |
| Components & fittings | `ryzergen:cryogenic_fittings` | recipe crafting_shaped×1 [ryzergen:cryogenic_fittings] |
| Ores, metals & materials | `ryzergen:deepslate_aluminium_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:deepslate_fluorite_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:deepslate_lead_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:deepslate_monazite_ore` | mined ryzergen:deepslate_monazite_ore |
| Ores, metals & materials | `ryzergen:deepslate_salt_ore` | mined ryzergen:deepslate_salt_ore |
| Ores, metals & materials | `ryzergen:deepslate_silver_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:deepslate_tungsten_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:deepslate_uranium_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Fuels, blankets & waste | `ryzergen:depleted_fuel_core` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Tools, curios, previews & creative | `ryzergen:dosimeter_ring` | wearable in `curios`/`accessories` `ring` slot |
| Processing machines, assembler & mega drill | `ryzergen:drill_frame` | recipe crafting_shaped×1 [ryzergen:drill_frame]; mined ryzergen:drill_frame |
| Processing machines, assembler & mega drill | `ryzergen:drill_head_mk1` | recipe crafting_shaped×1 [ryzergen:drill_head_mk1] |
| Processing machines, assembler & mega drill | `ryzergen:drill_head_mk2` | recipe crafting_shaped×1 [ryzergen:drill_head_mk2] |
| Processing machines, assembler & mega drill | `ryzergen:drill_head_mk3` | recipe crafting_shaped×1 [ryzergen:drill_head_mk3] |
| Processing machines, assembler & mega drill | `ryzergen:electric_alloy_smelter` | recipe crafting_shaped×1 [ryzergen:electric_alloy_smelter]; mined ryzergen:electric_alloy_smelter |
| Processing machines, assembler & mega drill | `ryzergen:electrorefiner` | recipe crafting_shaped×1 [ryzergen:electrorefiner]; mined ryzergen:electrorefiner |
| Logistics, fluids & batteries | `ryzergen:energy_cable` | recipe crafting_shaped×1 [ryzergen:energy_cable]; mined ryzergen:energy_cable |
| Fuels, blankets & waste | `ryzergen:fission_waste` | recipe ryzergen:electrorefining×2, ryzergen:reprocessing×3 [ryzergen:electrorefining/spent_breeder_fuel (+4)] |
| Tools, curios, previews & creative | `ryzergen:flow_scanner` | recipe crafting_shaped×1 [ryzergen:flow_scanner] |
| Logistics, fluids & batteries | `ryzergen:fluid_pipe` | recipe crafting_shaped×1 [ryzergen:fluid_pipe]; mined ryzergen:fluid_pipe |
| Logistics, fluids & batteries | `ryzergen:fluid_tank` | recipe crafting_shaped×1 [ryzergen:fluid_tank]; mined ryzergen:fluid_tank |
| Ores, metals & materials | `ryzergen:fluorite` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:fluorite_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Processing machines, assembler & mega drill | `ryzergen:fuel_fabricator` | recipe crafting_shaped×1 [ryzergen:fuel_fabricator]; mined ryzergen:fuel_fabricator |
| Tools, curios, previews & creative | `ryzergen:fusion_preview` | mined ryzergen:fusion_preview |
| Logistics, fluids & batteries | `ryzergen:gas_pipe` | recipe crafting_shaped×1 [ryzergen:gas_pipe]; mined ryzergen:gas_pipe |
| Tools, curios, previews & creative | `ryzergen:geiger_counter` | wearable in `curios`/`accessories` `belt` slot |
| Ores, metals & materials | `ryzergen:graphite` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:graphite_block` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Logistics, fluids & batteries | `ryzergen:home_battery` | recipe crafting_shaped×1 [ryzergen:home_battery]; mined ryzergen:home_battery |
| Logistics, fluids & batteries | `ryzergen:intake_pump` | recipe crafting_shaped×1 [ryzergen:intake_pump]; mined ryzergen:intake_pump |
| Fuels, blankets & waste | `ryzergen:irradiated_target_rod` | gated behind `preview.next_tier = false` (no recipes active) |
| Logistics, fluids & batteries | `ryzergen:item_pipe` | recipe crafting_shaped×1 [ryzergen:item_pipe]; mined ryzergen:item_pipe |
| Logistics, fluids & batteries | `ryzergen:lead_acid_module` | recipe crafting_shaped×1 [ryzergen:lead_acid_module] |
| Ores, metals & materials | `ryzergen:lead_ingot` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:lead_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Logistics, fluids & batteries | `ryzergen:lfp_battery_rack` | recipe crafting_shaped×1 [ryzergen:lfp_battery_rack] |
| Ores, metals & materials | `ryzergen:lithium_dust` | recipe ryzergen:extracting×1 [ryzergen:extracting/lithium] |
| Processing machines, assembler & mega drill | `ryzergen:lithium_extractor` | recipe crafting_shaped×1 [ryzergen:lithium_extractor]; mined ryzergen:lithium_extractor |
| Fuels, blankets & waste | `ryzergen:lithium_target_rod` | gated behind `preview.next_tier = false` (no recipes active) |
| Processing machines, assembler & mega drill | `ryzergen:mega_drill_controller` | recipe crafting_shaped×1 [ryzergen:mega_drill_controller]; mined ryzergen:mega_drill_controller |
| Tools, curios, previews & creative | `ryzergen:mega_drill_preview` | mined ryzergen:mega_drill_preview |
| Ores, metals & materials | `ryzergen:monazite_ore` | mined ryzergen:monazite_ore |
| Processing machines, assembler & mega drill | `ryzergen:monazite_processor` | recipe crafting_shaped×1 [ryzergen:monazite_processor]; mined ryzergen:monazite_processor |
| Fuels, blankets & waste | `ryzergen:mox_fuel_rod` | recipe ryzergen:fabricating×1 [ryzergen:fabricating/mox_fuel_rod] |
| Tools, curios, previews & creative | `ryzergen:operators_handbook` | recipe crafting_shapeless×1 [ryzergen:operators_handbook] |
| Ores, metals & materials | `ryzergen:plutonium_ingot` | recipe crafting_shaped×1 [ryzergen:plutonium_ingot_from_nuggets] |
| Ores, metals & materials | `ryzergen:plutonium_nugget` | recipe crafting_shapeless×1, ryzergen:electrorefining×1, ryzergen:reprocessing×2 [ryzergen:electrorefining/bred_uranium_blanket (+3)] |
| Reactors & spent fuel pool | `ryzergen:pool_controller` | recipe crafting_shaped×1 [ryzergen:pool_controller]; mined ryzergen:pool_controller |
| Reactors & spent fuel pool | `ryzergen:pool_crane` | recipe crafting_shaped×1 [ryzergen:pool_crane]; mined ryzergen:pool_crane |
| Reactors & spent fuel pool | `ryzergen:pool_liner` | recipe crafting_shaped×1 [ryzergen:pool_liner]; mined ryzergen:pool_liner |
| Logistics, fluids & batteries | `ryzergen:pressure_tank` | recipe crafting_shaped×1 [ryzergen:pressure_tank]; mined ryzergen:pressure_tank |
| Ores, metals & materials | `ryzergen:raw_aluminium` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:raw_lead` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:raw_monazite` | mined ryzergen:deepslate_monazite_ore, ryzergen:monazite_ore; loot ryzergen:mega_drill/deep_bore_mk3 |
| Ores, metals & materials | `ryzergen:raw_silver` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:raw_tungsten` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:raw_uranium` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Reactors & spent fuel pool | `ryzergen:reactor_heart` | recipe crafting_shaped×1 [ryzergen:reactor_heart]; mined ryzergen:reactor_heart |
| Reactors & spent fuel pool | `ryzergen:reactor_machine_unit` | recipe crafting_shaped×1 [ryzergen:reactor_machine_unit]; mined ryzergen:reactor_machine_unit |
| Processing machines, assembler & mega drill | `ryzergen:reprocessor` | recipe crafting_shaped×1 [ryzergen:reprocessor]; mined ryzergen:reprocessor |
| Ores, metals & materials | `ryzergen:salt` | mined ryzergen:deepslate_salt_ore, ryzergen:salt_ore; loot ryzergen:mega_drill/deep_bore_mk1, ryzergen:mega_drill/deep_bore_mk2, ryzergen:mega_drill/deep_bore_mk3 |
| Ores, metals & materials | `ryzergen:salt_ore` | mined ryzergen:salt_ore |
| Fuels, blankets & waste | `ryzergen:sealed_fuel_core` | recipe crafting_shaped×1 [ryzergen:sealed_fuel_core] |
| Ores, metals & materials | `ryzergen:silicon` | recipe ryzergen:alloying×1 [ryzergen:silicon_from_alloying] |
| Ores, metals & materials | `ryzergen:silicon_carbide` | recipe ryzergen:alloying×1 [ryzergen:silicon_carbide_from_alloying] |
| Components & fittings | `ryzergen:silver_fittings` | recipe crafting_shaped×1 [ryzergen:silver_fittings] |
| Ores, metals & materials | `ryzergen:silver_ingot` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:silver_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:sodium_ingot` | recipe ryzergen:electrorefining×1 [ryzergen:electrorefining/sodium] |
| Processing machines, assembler & mega drill | `ryzergen:speed_module` | recipe crafting_shaped×1 [ryzergen:speed_module] |
| Fuels, blankets & waste | `ryzergen:spent_breeder_fuel` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Fuels, blankets & waste | `ryzergen:spent_kernels` | recipe ryzergen:cracking×1 [ryzergen:cracking/depleted_fuel_core] |
| Fuels, blankets & waste | `ryzergen:spent_mox_rod` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Fuels, blankets & waste | `ryzergen:spent_u233_rod` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Fuels, blankets & waste | `ryzergen:spent_uranium_rod` | in-world reactor burnup/breeding product (no direct recipe/loot) |
| Reactors & spent fuel pool | `ryzergen:station_casing` | recipe crafting_shaped×1 [ryzergen:station_casing]; mined ryzergen:station_casing |
| Reactors & spent fuel pool | `ryzergen:station_core` | recipe crafting_shaped×1 [ryzergen:station_core]; mined ryzergen:station_core |
| Reactors & spent fuel pool | `ryzergen:station_glass` | recipe crafting_shaped×1 [ryzergen:station_glass]; mined ryzergen:station_glass |
| Ores, metals & materials | `ryzergen:steel_ingot` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Tools, curios, previews & creative | `ryzergen:sun_gate_preview` | mined ryzergen:sun_gate_preview |
| Tools, curios, previews & creative | `ryzergen:swarm_controller` | OP-only (perm level 2) Dyson swarm phase controller; Shift+RMB resets; no recipe |
| Reactors & spent fuel pool | `ryzergen:thermal_unit` | recipe crafting_shaped×1 [ryzergen:thermal_unit]; mined ryzergen:thermal_unit |
| Fuels, blankets & waste | `ryzergen:thorium_blanket` | recipe ryzergen:fabricating×1 [ryzergen:fabricating/thorium_blanket] |
| Ores, metals & materials | `ryzergen:thorium_ingot` | recipe ryzergen:electrorefining×1, ryzergen:monazite_processing×1, ryzergen:reprocessing×1 [ryzergen:electrorefining/bred_thorium_blanket (+2)] |
| Ores, metals & materials | `ryzergen:transuranic_metal` | recipe ryzergen:electrorefining×2 [ryzergen:electrorefining/spent_breeder_fuel (+1)] |
| Fuels, blankets & waste | `ryzergen:triso_pellets` | recipe crafting_shapeless×1, ryzergen:fabricating×1 [ryzergen:fabricating/triso_pellets (+1)] |
| Ores, metals & materials | `ryzergen:tungsten_ingot` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:tungsten_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Processing machines, assembler & mega drill | `ryzergen:tungsten_tip` | durability 160; recipe crafting_shaped×1 [ryzergen:tungsten_tip] |
| Reactors & spent fuel pool | `ryzergen:turbine_rotor` | recipe crafting_shaped×1 [ryzergen:turbine_rotor]; mined ryzergen:turbine_rotor |
| Fuels, blankets & waste | `ryzergen:u233_fuel_rod` | recipe ryzergen:fabricating×1 [ryzergen:fabricating/u233_fuel_rod] |
| Ores, metals & materials | `ryzergen:uranium_233_ingot` | recipe ryzergen:electrorefining×1 [ryzergen:electrorefining/bred_thorium_blanket] |
| Fuels, blankets & waste | `ryzergen:uranium_blanket` | recipe ryzergen:fabricating×1 [ryzergen:fabricating/uranium_blanket] |
| Fuels, blankets & waste | `ryzergen:uranium_fuel_rod` | recipe ryzergen:fabricating×1 [ryzergen:fabricating/uranium_fuel_rod] |
| Ores, metals & materials | `ryzergen:uranium_ingot` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Ores, metals & materials | `ryzergen:uranium_ore` | no direct recipe/loot in runtime data (unified/replaced ore or metal) |
| Fuels, blankets & waste | `ryzergen:waste_cask` | recipe crafting_shaped×1 [ryzergen:waste_cask]; mined ryzergen:waste_cask |
| Tools, curios, previews & creative | `ryzergen:wrench` | recipe crafting_shaped×1 [ryzergen:wrench] |
| Ores, metals & materials | `ryzergen:yttrium_ingot` | recipe ryzergen:monazite_processing×1 [ryzergen:monazite_processing/raw_monazite] |

## Integrations

- **Curios / Accessories:** Optional `accessories` compat code (`AccessoriesCompat`) plus `curios` and `accessories` tags for `geiger_counter` (`belt`) and `dosimeter_ring` (`ring`).
- **Shared tags & cross-mod recipes:** Recipes accept `c:` tags (`c:ingots/uranium`, `c:raw_materials/lead`, etc.); `basic_control_board` / `advanced_control_board` and metals match recipes across `mekanism`, `modern_industrialization`, `alltheores`, `alchemistry`, and `celestech`.
- **Quests:** Referenced in `pack/config/ftbquests/quests/chapters/tech_nuclear_quantum.snbt:37` (`ryzergen:reactor_heart`).

## Needs a runtime test

- Confirm `LevelRendererMixin`'s `round_sun` / `drawMoon` `@WrapWithCondition` hooks (`require = 0`) behave cleanly alongside shaders/sky-rendering mods on the client.
- Verify whether all 8 `ryzergen` ores should remain enabled alongside `alltheores` and `modern_industrialization` worldgen.

## Evidence

- Jar metadata & data: `ryzergen-0.2.3-alpha.jar` (`META-INF/neoforge.mods.toml`, `ryzergen.mixins.json`, `data/ryzergen/neoforge/biome_modifier/`, `data/ryzergen/worldgen/placed_feature/`, `data/ryzergen/damage_type/radiation.json`, `data/curios/tags/item/`, `data/accessories/tags/item/`).
- Decompiled source: `.cache/mod-reference/src/ryzer-gen/main/com/ryzer/ryzergen/` (`Config.java`, `mixin/ClientLevelMixin.java`, `mixin/LevelRendererMixin.java`, `sky/SwarmControllerItem.java`).
- Pack files: `pack/config/ryzergen-common.toml`, `pack/config/ftbquests/quests/chapters/tech_nuclear_quantum.snbt:37`.
- Runtime data: `docs/mods/reference/data/ryzer-gen.tsv` (126 rows).
