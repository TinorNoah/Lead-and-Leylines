+++
path = "mods/creeperhost-presents-steves-carts.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# StevesCarts2

StevesCarts2 (`stevescarts`, `stevescarts-1.21-1.2.18-neoforge.jar`, `both` sides, `All Rights Reserved`, author(s) `VSWE, CreeperHost`) adds modular minecart assembly, hulls, engines, tools, and automated rail carts (`199` TSV rows, `1557` jar entries, `234` data, `703` assets).

## In this pack

- **Build:** `stevescarts-1.21-1.2.18-neoforge.jar` (`sha1:c613e2a17f012fd735ca72e8c726c5b9f108fb09`, CurseForge `551524` / file `7368915`, `side = "both"`, `pack/mods/creeperhost-presents-steves-carts.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "stevescarts"`, `version = "1.2.18"`, `displayName = "StevesCarts2"`.
- **Declared non-loader dependencies:** `polylib` (required, `[2100.0.3,)`).
- **Mixins:** None.
- **Runtime config:** `config/stevescarts-common.toml`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| entity.stevescarts.cake | `stevescarts:cake` | misc |
| Modular Cart | `stevescarts:modular_cart` | misc |

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Module Toggler | `stevescarts:blockactivator` | Obtain: recipe crafting_shaped×1 [stevescarts:block/module_toggler]; mined stevescarts:blockactivator |
| Advanced Detector Rail | `stevescarts:blockadvdetector` | Obtain: recipe crafting_shaped×1 [stevescarts:blockadvdetector]; mined stevescarts:blockadvdetector |
| Cargo Manager | `stevescarts:blockcargomanager` | Obtain: recipe crafting_shaped×1 [stevescarts:block/cargo_manager]; mined stevescarts:blockcargomanager |
| Cart Assembler | `stevescarts:blockcartassembler` | Obtain: recipe crafting_shaped×1 [stevescarts:block/cart_assembler]; mined stevescarts:blockcartassembler |
| External Distributor | `stevescarts:blockdistributor` | Obtain: recipe crafting_shaped×1 [stevescarts:block/external_distributor]; mined stevescarts:blockdistributor; Used in: 1: stevescarts:upgrade/manager_bridge |
| Junction Rail | `stevescarts:blockjunction` | Obtain: recipe crafting_shaped×1 [stevescarts:block/junction_rail]; mined stevescarts:blockjunction |
| Liquid Manager | `stevescarts:blockliquidmanager` | Obtain: recipe crafting_shaped×1 [stevescarts:block/liquid_manager]; mined stevescarts:blockliquidmanager |
| Advanced PCB | `stevescarts:component_advanced_pcb` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_advanced_pcb]; Used in: 21: stevescarts:block/module_toggler, stevescarts:component/component_blank_upgrade (+19) |
| Advanced Solar Panel | `stevescarts:component_advanced_solar_panel` | Obtain: recipe crafting_shaped×2 [stevescarts:component/component_adv_solar_panel_1 (+1)]; Used in: 1: stevescarts:module/compact_solar_engine |
| Basket | `stevescarts:component_basket` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_basket] |
| Birch Log | `stevescarts:component_birch_log` | Used in: 1: stevescarts:component/component_log_planks_birch |
| Birch Twig | `stevescarts:component_birch_twig` | Used in: 1: stevescarts:component/component_twig_sticks |
| Blade Arm | `stevescarts:component_blade_arm` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_blade_arm]; Used in: 1: stevescarts:module/lawn_mower |
| Blank Upgrade | `stevescarts:component_blank_upgrade` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_blank_upgrade]; Used in: 15: stevescarts:upgrade/batteries, stevescarts:upgrade/c02_friendly (+13) |
| Blue Pigment | `stevescarts:component_blue_pigment` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_blue_pigment] |
| Burning Easter Egg | `stevescarts:component_burning_easter_egg` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_burning_easter_egg] |
| Chest Lock | `stevescarts:component_chest_lock` | Obtain: recipe crafting_shaped×2 [stevescarts:component/component_chest_lock_1 (+1)]; Used in: 5: stevescarts:module/extreme_melter, stevescarts:module/front_chests (+3) |
| Chest Pane | `stevescarts:component_chest_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_chest_pane]; Used in: 7: stevescarts:component/component_huge_chest_pane, stevescarts:component/component_iron_pane (+5) |
| Chocolate Easter Egg | `stevescarts:component_chocolate_easter_egg` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_chocolate_easter_egg] |
| Cleaning Core | `stevescarts:component_cleaning_core` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_cleaning_core]; Used in: 1: stevescarts:module/cleaning_machine |
| Cleaning Fan | `stevescarts:component_cleaning_fan` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_cleaning_fan]; Used in: 3: stevescarts:component/component_cleaning_core, stevescarts:component/component_liquid_cleaning_core (+1) |
| Cleaning Tube | `stevescarts:component_cleaning_tube` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_cleaning_tube]; Used in: 2: stevescarts:component/component_cleaning_core, stevescarts:module/cleaning_machine |
| Dynamic Pane | `stevescarts:component_dynamic_pane` | Obtain: recipe crafting_shaped×2 [stevescarts:component/component_dynamic_pane_1 (+1)]; Used in: 2: stevescarts:component/component_huge_dynamic_pane, stevescarts:component/component_large_dynamic_pane |
| Dynamite | `stevescarts:component_dynamite` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_dynamite]; Used in: 1: stevescarts:module/dynamite_carrier |
| Empty Disk | `stevescarts:component_empty_disk` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_empty_disk]; Used in: 6: stevescarts:module/crop_nether_wart, stevescarts:module/detector_animal (+4) |
| Enhanced Galgadorian Metal | `stevescarts:component_enhanced_galgadorian_metal` | Obtain: recipe crafting_shaped×1, smelting×1 [stevescarts:block/enhanced_galgadorian_ingot (+1)]; Used in: 2: stevescarts:block/enhanced_galgadorian_block, stevescarts:module/galgadorian_drill |
| Entity Analyzer | `stevescarts:component_entity_analyzer` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_entity_analyzer]; Used in: 1: stevescarts:module/adv_shooter |
| Entity Scanner | `stevescarts:component_entity_scanner` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_entity_scanner]; Used in: 1: stevescarts:module/adv_shooter |
| Explosive Easter Egg | `stevescarts:component_explosive_easter_egg` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_explosive_easter_egg] |
| Eye of Galgador | `stevescarts:component_eye_of_galgador` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_eye_of_galgador]; Used in: 4: stevescarts:component/component_lump_of_galgador, stevescarts:module/ore_extractor (+2) |
| Fuse | `stevescarts:component_fuse` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_fuse]; Used in: 2: stevescarts:component/component_dynamite, stevescarts:module/firework_display |
| Galgadorian Metal | `stevescarts:component_galgadorian_metal` | Obtain: recipe crafting_shaped×1, smelting×1 [stevescarts:block/galgadorian_ingot (+1)]; Used in: 11: stevescarts:component/component_galgadorian_saw_blade, stevescarts:component/component_galgadorian_wheels (+9) |
| Galgadorian Saw Blade | `stevescarts:component_galgadorian_saw_blade` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_galgadorian_saw_blade]; Used in: 1: stevescarts:module/galgadorian_wood_cutter_1 |
| Galgadorian Wheels | `stevescarts:component_galgadorian_wheels` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_galgadorian_wheels]; Used in: 1: stevescarts:module/galgadorian_hull |
| Glass o'Magic | `stevescarts:component_glass_o_magic` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_glass_o_magic]; Used in: 1: stevescarts:module/invisibility_core |
| Glistering Easter Egg | `stevescarts:component_glistering_easter_egg` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_glistering_easter_egg] |
| Graphical Interface | `stevescarts:component_graphical_interface` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_graphical_interface]; Used in: 1: stevescarts:module/adv_control_system |
| Green Pigment | `stevescarts:component_green_pigment` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_green_pigment] |
| Green Wrapping Paper | `stevescarts:component_green_wrapping_paper` | Registered in pack data. |
| Hardened Mesh | `stevescarts:component_hardened_mesh` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_hardened_mesh]; Used in: 2: stevescarts:component/component_stabilized_metal, stevescarts:module/hardened_drill |
| Hardened Saw Blade | `stevescarts:component_hardened_saw_blade` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_hardened_saw_blade]; Used in: 1: stevescarts:module/hardened_wood_cutter_1 |
| Huge Chest Pane | `stevescarts:component_huge_chest_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_huge_chest_pane]; Used in: 2: stevescarts:module/side_chests, stevescarts:module/top_chests |
| Huge Dynamic Pane | `stevescarts:component_huge_dynamic_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_huge_dynamic_pane] |
| Huge Iron Pane | `stevescarts:component_huge_iron_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_huge_iron_pane]; Used in: 1: stevescarts:block/cargo_manager |
| Huge Tank Pane | `stevescarts:component_huge_sctank_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_huge_tank_pane]; Used in: 4: stevescarts:module/advanced_tank, stevescarts:module/open_tank (+2) |
| Iron Blade | `stevescarts:component_iron_blade` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_iron_blade]; Used in: 1: stevescarts:component/component_blade_arm |
| Iron Pane | `stevescarts:component_iron_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_iron_pane]; Used in: 4: stevescarts:component/component_dynamic_pane_1, stevescarts:component/component_dynamic_pane_2 (+2) |
| Iron Wheels | `stevescarts:component_iron_wheels` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_iron_wheels]; Used in: 3: stevescarts:module/mechanical_pig, stevescarts:module/standard_hull (+1) |
| Jungle Log | `stevescarts:component_jungle_log` | Used in: 1: stevescarts:component/component_log_planks_jungle |
| Jungle Twig | `stevescarts:component_jungle_twig` | Used in: 1: stevescarts:component/component_twig_sticks |
| Large Chest Pane | `stevescarts:component_large_chest_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_large_chest_pane]; Used in: 2: stevescarts:module/front_chests, stevescarts:module/side_chests |
| Large Dynamic Pane | `stevescarts:component_large_dynamic_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_large_dynamic_pane]; Used in: 1: stevescarts:block/cargo_manager |
| Large Iron Pane | `stevescarts:component_large_iron_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_large_iron_pane]; Used in: 1: stevescarts:block/cargo_manager |
| Large Lump of Galgador | `stevescarts:component_large_lump_of_galgador` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_large_lump_of_galgador]; Used in: 1: stevescarts:component/component_enhanced_galgadorian_metal |
| Large Tank Pane | `stevescarts:component_large_sctank_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_large_tank_pane]; Used in: 2: stevescarts:module/front_tank, stevescarts:module/side_tank |
| Liquid Cleaning Core | `stevescarts:component_liquid_cleaning_core` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_liquid_cleaning_core]; Used in: 1: stevescarts:module/liquid_cleaner |
| Liquid Cleaning Tube | `stevescarts:component_liquid_cleaning_tube` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_liquid_cleaning_tube]; Used in: 2: stevescarts:component/component_liquid_cleaning_core, stevescarts:module/liquid_cleaner |
| Lump of Galgador | `stevescarts:component_lump_of_galgador` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_lump_of_galgador]; Used in: 2: stevescarts:component/component_galgadorian_metal, stevescarts:component/component_large_lump_of_galgador |
| Oak Log | `stevescarts:component_oak_log` | Used in: 1: stevescarts:component/component_log_planks_oak |
| Oak Twig | `stevescarts:component_oak_twig` | Used in: 1: stevescarts:component/component_twig_sticks |
| Painted Easter Egg | `stevescarts:component_painted_easter_egg` | Registered in pack data. |
| Pipe | `stevescarts:component_pipe` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_pipe]; Used in: 2: stevescarts:module/adv_shooter, stevescarts:module/shooter |
| Raw Handle | `stevescarts:component_raw_handle` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_raw_handle]; Used in: 1: stevescarts:component/component_refined_handle |
| Raw Hardener | `stevescarts:component_raw_hardener` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_raw_hardener]; Used in: 1: stevescarts:component/component_refind_hardener |
| Red Gift Ribbon | `stevescarts:component_red_gift_ribbon` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_red_gift_ribbon] |
| Red Pigment | `stevescarts:component_red_pigment` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_red_pigment] |
| Red Wrapping Paper | `stevescarts:component_red_wrapping_paper` | Registered in pack data. |
| Refined Handle | `stevescarts:component_refined_handle` | Obtain: recipe smelting×1 [stevescarts:component/component_refined_handle]; Used in: 2: stevescarts:component/component_speed_handle, stevescarts:module/break_handle |
| Refined Hardener | `stevescarts:component_refined_hardener` | Obtain: recipe smelting×1 [stevescarts:component/component_refind_hardener]; Used in: 3: stevescarts:component/component_hardened_mesh, stevescarts:component/component_stabilized_metal (+1) |
| Reinforced Metal | `stevescarts:component_reinforced_metal` | Obtain: recipe crafting_shaped×1, smelting×1 [stevescarts:block/reinforced_metal_ingot (+1)]; Used in: 17: stevescarts:component/component_blank_upgrade, stevescarts:component/component_galgadorian_wheels (+15) |
| Reinforced Wheels | `stevescarts:component_reinforced_wheels` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_reinforced_wheels]; Used in: 1: stevescarts:module/reinforced_hull |
| Saw Blade | `stevescarts:component_saw_blade` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_saw_blade]; Used in: 1: stevescarts:module/basic_wood_cutter |
| Tank Pane | `stevescarts:component_sctank_pane` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_tank_pane]; Used in: 7: stevescarts:component/component_huge_tank_pane, stevescarts:component/component_large_tank_pane (+5) |
| Tank Valve | `stevescarts:component_sctank_valve` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_tank_valve]; Used in: 6: stevescarts:module/advanced_tank, stevescarts:module/front_tank (+4) |
| Shooting Station | `stevescarts:component_shooting_station` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_shooting_station]; Used in: 2: stevescarts:module/adv_shooter, stevescarts:module/shooter |
| Simple PCB | `stevescarts:component_simple_pcb` | Obtain: recipe crafting_shaped×2 [stevescarts:component/component_simple_pcb_1 (+1)]; Used in: 40: stevescarts:block/cart_assembler, stevescarts:block/external_distributor (+38) |
| Sock | `stevescarts:component_sock` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_sock] |
| Solar Panel | `stevescarts:component_solar_panel_component` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_solar_panel]; Used in: 5: stevescarts:component/component_adv_solar_panel_1, stevescarts:component/component_adv_solar_panel_2 (+3) |
| Speed Handle | `stevescarts:component_speed_handle` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_speed_handle]; Used in: 1: stevescarts:module/adv_control_system |
| Spruce Log | `stevescarts:component_spruce_log` | Used in: 1: stevescarts:component/component_log_planks_spruce |
| Spruce Twig | `stevescarts:component_spruce_twig` | Used in: 1: stevescarts:component/component_twig_sticks |
| Stabilized Metal | `stevescarts:component_stabilized_metal` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_stabilized_metal]; Used in: 2: stevescarts:component/component_lump_of_galgador, stevescarts:component/component_reinforced_metal |
| Stolen Present | `stevescarts:component_stolen_present` | Registered in pack data. |
| Stuffed Sock | `stevescarts:component_stuffed_sock` | Registered in pack data. |
| Tri-torch | `stevescarts:component_tri_torch` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_tri_torch]; Used in: 1: stevescarts:module/torch_placer |
| Warm hat | `stevescarts:component_warm_hat` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_warm_hat] |
| Wheel | `stevescarts:component_wheel` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_wheel]; Used in: 1: stevescarts:module/adv_control_system |
| Wood Cutting Core | `stevescarts:component_wood_cutting_core` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_wood_cutting_core]; Used in: 3: stevescarts:module/basic_wood_cutter, stevescarts:module/galgadorian_wood_cutter_1 (+1) |
| Wooden Wheels | `stevescarts:component_wooden_wheels` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_wooden_wheels]; Used in: 2: stevescarts:module/pumpkin_chariot, stevescarts:module/wooden_hull |
| Yellow Gift Ribbon | `stevescarts:component_yellow_gift_ribbon` | Obtain: recipe crafting_shaped×1 [stevescarts:component/component_yellow_gift_ribbon] |
| Enhanced Galgadorian Block | `stevescarts:enhanced_galgadorian_metal` | Obtain: recipe crafting_shaped×1 [stevescarts:block/enhanced_galgadorian_block]; mined stevescarts:enhanced_galgadorian_metal; Used in: 1: stevescarts:block/enhanced_galgadorian_ingot |
| Galgadorian Block | `stevescarts:galgadorian_metal` | Obtain: recipe crafting_shaped×1 [stevescarts:galgadorian_metal]; mined stevescarts:galgadorian_metal; Used in: 1: stevescarts:block/galgadorian_ingot |
| Modular Cart | `stevescarts:modularcart` | Registered in pack data. |
| Advanced Control System | `stevescarts:module_advanced_control_system` | Obtain: recipe crafting_shaped×1 [stevescarts:module/adv_control_system] |
| Advanced Crafter | `stevescarts:module_advanced_crafter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/adv_crafter] |
| Advanced Tank | `stevescarts:module_advanced_sctank` | Obtain: recipe crafting_shaped×1 [stevescarts:module/advanced_tank]; Used in: 1: stevescarts:block/liquid_manager |
| Advanced Shooter | `stevescarts:module_advanced_shooter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/adv_shooter] |
| Advanced Smelter | `stevescarts:module_advanced_smelter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/adv_smelter] |
| Advanced Thermal Engine | `stevescarts:module_advanced_thermal_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/adv_thermal_engine] |
| Basic Drill | `stevescarts:module_basic_drill` | Obtain: recipe crafting_shaped×1 [stevescarts:module/basic_drill]; Used in: 1: stevescarts:module/hardened_drill |
| Basic Farmer | `stevescarts:module_basic_farmer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/basic_farmer]; Used in: 1: stevescarts:module/galgadorian_farmer_2 |
| Basic Solar Engine | `stevescarts:module_basic_solar_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/basic_solar_engine] |
| Basic Wood Cutter | `stevescarts:module_basic_wood_cutter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/basic_wood_cutter]; Used in: 2: minecraft:netherite_wood_cutter, stevescarts:module/hardened_wood_cutter_2 |
| Brake Handle | `stevescarts:module_brake_handle` | Obtain: recipe crafting_shaped×1 [stevescarts:module/break_handle] |
| Bridge Builder | `stevescarts:module_bridge_builder` | Obtain: recipe crafting_shaped×1 [stevescarts:module/bridge_builder] |
| Cage | `stevescarts:module_cage` | Obtain: recipe crafting_shaped×1 [stevescarts:module/cage] |
| Cake Server | `stevescarts:module_cake_server` | Obtain: recipe crafting_shaped×1 [stevescarts:module/cake_server] |
| Chunk Loader | `stevescarts:module_chunk_loader` | Obtain: recipe crafting_shaped×1 [stevescarts:module_chunk_loader] |
| Cleaning Machine | `stevescarts:module_cleaning_machine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/cleaning_machine] |
| Coal Engine | `stevescarts:module_coal_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/coal_engine] |
| Compact Solar Engine | `stevescarts:module_compact_solar_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/compact_solar_engine] |
| Crafter | `stevescarts:module_crafter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/crafter]; Used in: 1: stevescarts:module/adv_crafter |
| Creative Engine | `stevescarts:module_creative_engine` | Registered in pack data. |
| Creative Hull | `stevescarts:module_creative_hull` | Registered in pack data. |
| Crop: Nether Wart | `stevescarts:module_crop_nether_wart` | Obtain: recipe crafting_shaped×1 [stevescarts:module/crop_nether_wart] |
| Divine Shield | `stevescarts:module_divine_shield` | Obtain: recipe crafting_shaped×1 [stevescarts:module/divine_shield] |
| Drill Intelligence | `stevescarts:module_drill_intelligence` | Obtain: recipe crafting_shaped×1 [stevescarts:module/drill_intelligence] |
| Dynamite Carrier | `stevescarts:module_dynamite_carrier` | Obtain: recipe crafting_shaped×1 [stevescarts:module/dynamite_carrier] |
| Enchanter | `stevescarts:module_enchanter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/enchanter] |
| Entity Detector: Animal | `stevescarts:module_entity_detector_animal` | Obtain: recipe crafting_shaped×1 [stevescarts:module/detector_animal] |
| Entity Detector: Bat | `stevescarts:module_entity_detector_bat` | Obtain: recipe crafting_shaped×1 [stevescarts:module/detector_bat] |
| Entity Detector: Monster | `stevescarts:module_entity_detector_monster` | Obtain: recipe crafting_shaped×1 [stevescarts:module/detector_monster] |
| Entity Detector: Player | `stevescarts:module_entity_detector_player` | Obtain: recipe crafting_shaped×1 [stevescarts:module/detector_player] |
| Entity Detector: Villager | `stevescarts:module_entity_detector_villager` | Obtain: recipe crafting_shaped×1 [stevescarts:module/detector_villager] |
| Experience Bank | `stevescarts:module_experience_bank` | Obtain: recipe crafting_shaped×1 [stevescarts:module/experience_bank] |
| Extreme Melter | `stevescarts:module_extreme_melter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/extreme_melter] |
| Fertilizer | `stevescarts:module_fertilizer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/fertilizer] |
| Firework display | `stevescarts:module_firework_display` | Obtain: recipe crafting_shaped×1 [stevescarts:module/firework_display] |
| Freezer | `stevescarts:module_freezer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/freezer] |
| Front Chest | `stevescarts:module_front_chest` | Obtain: recipe crafting_shaped×1 [stevescarts:module/front_chests] |
| Front Tank | `stevescarts:module_front_sctank` | Obtain: recipe crafting_shaped×1 [stevescarts:module/front_tank] |
| Galgadorian Drill | `stevescarts:module_galgadorian_drill` | Obtain: recipe crafting_shaped×1 [stevescarts:module/galgadorian_drill] |
| Galgadorian Farmer | `stevescarts:module_galgadorian_farmer` | Obtain: recipe crafting_shaped×2 [stevescarts:module/galgadorian_farmer_1 (+1)] |
| Galgadorian Hull | `stevescarts:module_galgadorian_hull` | Obtain: recipe crafting_shaped×1 [stevescarts:module/galgadorian_hull] |
| Galgadorian Wood Cutter | `stevescarts:module_galgadorian_wood_cutter` | Obtain: recipe crafting_shaped×2 [stevescarts:module/galgadorian_wood_cutter_1 (+1)] |
| Hardened Drill | `stevescarts:module_hardened_drill` | Obtain: recipe crafting_shaped×1 [stevescarts:module/hardened_drill]; Used in: 1: stevescarts:module/galgadorian_drill |
| Hardened Wood Cutter | `stevescarts:module_hardened_wood_cutter` | Obtain: recipe crafting_shaped×2 [stevescarts:module/hardened_wood_cutter_1 (+1)]; Used in: 1: stevescarts:module/galgadorian_wood_cutter_2 |
| Height Controller | `stevescarts:module_height_controller` | Obtain: recipe crafting_shaped×1 [stevescarts:module/hight_controller] |
| Hydrator | `stevescarts:module_hydrator` | Obtain: recipe crafting_shaped×1 [stevescarts:module/hydrator] |
| Incinerator | `stevescarts:module_incinerator` | Obtain: recipe crafting_shaped×1 [stevescarts:module/incinerator] |
| Information Provider | `stevescarts:module_information_provider` | Obtain: recipe crafting_shaped×1 [stevescarts:module/information_provider] |
| Internal Tank | `stevescarts:module_internal_sctank` | Obtain: recipe crafting_shaped×1 [stevescarts:module/internal_tank] |
| Internal Storage | `stevescarts:module_internal_storage` | Obtain: recipe crafting_shaped×1 [stevescarts:module/internal_chests] |
| Invisibility Core | `stevescarts:module_invisibility_core` | Obtain: recipe crafting_shaped×1 [stevescarts:module/invisibility_core] |
| Iron Drill | `stevescarts:module_iron_drill` | Obtain: recipe crafting_shaped×1 [stevescarts:module/iron_drill] |
| Large Railer | `stevescarts:module_large_railer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/large_railer] |
| Lawn Mower | `stevescarts:module_lawn_mower` | Obtain: recipe crafting_shaped×1 [stevescarts:module/lawn_mower] |
| Liquid Cleaner | `stevescarts:module_liquid_cleaner` | Obtain: recipe crafting_shaped×1 [stevescarts:module/liquid_cleaner] |
| Liquid Sensors | `stevescarts:module_liquid_sensors` | Obtain: recipe crafting_shaped×1 [stevescarts:module/liquid_sensors] |
| Mechanical Pig | `stevescarts:module_mechanical_pig` | Obtain: recipe crafting_shaped×1 [stevescarts:module/mechanical_pig] |
| Melter | `stevescarts:module_melter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/melter] |
| Milker | `stevescarts:module_milker` | Obtain: recipe crafting_shaped×1 [stevescarts:module/milker] |
| Netherite Wood Cutter | `stevescarts:module_netherite_wood_cutter` | Obtain: recipe smithing_transform×1 [minecraft:netherite_wood_cutter] |
| Note Sequencer | `stevescarts:module_note_sequencer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/note_sequencer] |
| Open Tank | `stevescarts:module_open_sctank` | Obtain: recipe crafting_shaped×1 [stevescarts:module/open_tank] |
| Ore Extractor | `stevescarts:module_ore_extractor` | Obtain: recipe crafting_shaped×1 [stevescarts:module/ore_extractor] |
| Planter Range Extender | `stevescarts:module_planter_range_extender` | Obtain: recipe crafting_shaped×1 [stevescarts:module/planter_range_extender] |
| Power Observer | `stevescarts:module_power_observer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/power_observer] |
| Pumpkin chariot | `stevescarts:module_pumpkin_chariot` | Obtain: recipe crafting_shaped×1 [stevescarts:module/pumpkin_chariot] |
| Railer | `stevescarts:module_railer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/railer]; Used in: 1: stevescarts:module/large_railer |
| Reinforced Hull | `stevescarts:module_reinforced_hull` | Obtain: recipe crafting_shaped×1 [stevescarts:module/reinforced_hull] |
| Seat | `stevescarts:module_seat` | Obtain: recipe crafting_shaped×1 [stevescarts:module/seat] |
| Shooter | `stevescarts:module_shooter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/shooter] |
| Side Chests | `stevescarts:module_side_chests` | Obtain: recipe crafting_shaped×1 [stevescarts:module/side_chests] |
| Side Tanks | `stevescarts:module_side_tanks` | Obtain: recipe crafting_shaped×1 [stevescarts:module/side_tank] |
| Smelter | `stevescarts:module_smelter` | Obtain: recipe crafting_shaped×1 [stevescarts:module/smelter]; Used in: 1: stevescarts:module/adv_smelter |
| Solar Engine | `stevescarts:module_solar_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/solar_engine] |
| Standard Hull | `stevescarts:module_standard_hull` | Obtain: recipe crafting_shaped×2 [stevescarts:module/standard_hull (+1)] |
| Steve's Arcade | `stevescarts:module_steves_arcade` | Obtain: recipe crafting_shaped×1 [stevescarts:module/steves_arcade] |
| Thermal Engine | `stevescarts:module_thermal_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/thermal_engine]; Used in: 1: stevescarts:module/adv_thermal_engine |
| Tiny Coal Engine | `stevescarts:module_tiny_coal_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:module/tiny_coal_engine] |
| Top Chest | `stevescarts:module_top_chest` | Obtain: recipe crafting_shaped×1 [stevescarts:module/top_chests] |
| Top Tank | `stevescarts:module_top_sctank` | Obtain: recipe crafting_shaped×1 [stevescarts:module/top_tank] |
| Torch Placer | `stevescarts:module_torch_placer` | Obtain: recipe crafting_shaped×1 [stevescarts:module/torch_placer] |
| Track Remover | `stevescarts:module_track_remover` | Obtain: recipe crafting_shaped×1 [stevescarts:module/track_remover] |
| Wooden Hull | `stevescarts:module_wooden_hull` | Obtain: recipe crafting_shaped×1 [stevescarts:module/wooden_hull] |
| Reinforced Metal Block | `stevescarts:reinforced_metal` | Obtain: recipe crafting_shaped×1 [stevescarts:reinforced_metal]; mined stevescarts:reinforced_metal; Used in: 1: stevescarts:block/reinforced_metal_ingot |
| Upgrade: Batteries | `stevescarts:upgrade_batteries` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/batteries]; mined stevescarts:upgrade_batteries; Used in: 1: stevescarts:upgrade/power_crystal |
| Upgrade: Cart Crane | `stevescarts:upgrade_cart_crane` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/cart_crane]; mined stevescarts:upgrade_cart_crane |
| Upgrade: Cart Deployer | `stevescarts:upgrade_cart_deployer` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/cart_deployer]; mined stevescarts:upgrade_cart_deployer |
| Upgrade: Cart Modifier | `stevescarts:upgrade_cart_modifier` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/cart_modifier]; mined stevescarts:upgrade_cart_modifier |
| Upgrade: CO2 friendly | `stevescarts:upgrade_cotwo_friendly` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/c02_friendly]; mined stevescarts:upgrade_cotwo_friendly |
| Upgrade: Creative Mode | `stevescarts:upgrade_creative_mode` | Obtain: mined stevescarts:upgrade_creative_mode |
| Upgrade: Entropy | `stevescarts:upgrade_entropy` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/entropy]; mined stevescarts:upgrade_entropy |
| Upgrade: Experienced assembler | `stevescarts:upgrade_experienced_assembler` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/experienced_assembler_1]; mined stevescarts:upgrade_experienced_assembler; Used in: 1: stevescarts:upgrade/new_era |
| Upgrade: Generic engine | `stevescarts:upgrade_generic_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/generic_engine]; mined stevescarts:upgrade_generic_engine |
| Upgrade: Industrial espionage | `stevescarts:upgrade_industrial_espionage` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/industrial_espionage]; mined stevescarts:upgrade_industrial_espionage |
| Upgrade: Manager Bridge | `stevescarts:upgrade_manager_bridge` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/manager_bridge]; mined stevescarts:upgrade_manager_bridge |
| Upgrade: Module input | `stevescarts:upgrade_module_input` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/input]; mined stevescarts:upgrade_module_input |
| Upgrade: Module knowledge | `stevescarts:upgrade_module_knowledge` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/knowledge]; mined stevescarts:upgrade_module_knowledge; Used in: 1: stevescarts:upgrade/industrial_espionage |
| Upgrade: New Era | `stevescarts:upgrade_new_era` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/new_era]; mined stevescarts:upgrade_new_era |
| Upgrade: Power Crystal | `stevescarts:upgrade_power_crystal` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/power_crystal]; mined stevescarts:upgrade_power_crystal |
| Upgrade: Production line | `stevescarts:upgrade_production_line` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/production_line]; mined stevescarts:upgrade_production_line |
| Upgrade: Quick Demolisher | `stevescarts:upgrade_quick_demolisher` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/quick_demolisher]; mined stevescarts:upgrade_quick_demolisher; Used in: 1: stevescarts:upgrade/entropy |
| Upgrade: Redstone Control | `stevescarts:upgrade_redstone_control` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/redstone_control]; mined stevescarts:upgrade_redstone_control |
| Upgrade: Solar Panel | `stevescarts:upgrade_solar_panel` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/solar_panel]; mined stevescarts:upgrade_solar_panel |
| Upgrade: Thermal Engine | `stevescarts:upgrade_thermal_engine` | Obtain: recipe crafting_shaped×1 [stevescarts:upgrade/thermal_engine]; mined stevescarts:upgrade_thermal_engine |

## Integrations

- **Requires:** [PolyLib](polylib.md).

## Evidence

- `pack/mods/creeperhost-presents-steves-carts.pw.toml` (`stevescarts-1.21-1.2.18-neoforge.jar`, sha1 `c613e2a17f012fd735ca72e8c726c5b9f108fb09`, CurseForge `551524` / file `7368915`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/creeperhost-presents-steves-carts.tsv` (`199` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/stevescarts-common.toml`.
