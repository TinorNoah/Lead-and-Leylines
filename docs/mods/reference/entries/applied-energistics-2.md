+++
path = "mods/applied-energistics-2.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# applied-energistics-2

Applied Energistics 2 (`ae2`, `appliedenergistics2-19.2.20.jar`, `both` sides) is the core ME digital storage, networking, and autocrafting mod. It adds 1 spatial dimension & biome (`spatial_storage`), 1 structure (`meteorite`), 1 villager profession (`fluix_researcher`), 1 entity (`tiny_tnt_primed`), and 364 items/blocks/cables/cells.

Includes 125 AE2 GuideME files (`assets/ae2/ae2guide/`).

## In this pack

- **Gated Controller recipe (`pack/kubejs/server_scripts/fractured_realities_recipes.js:47-58`):** Replaces `ae2:controller` with a Tier 4 recipe requiring `ae2:smooth_sky_stone_block`, `armageddon_mod:elvenite_ingot`, `modern_industrialization:electronic_circuit`, and `deeperdarker:reinforced_echo_shard`.
- **Other pack recipes & quests:** `fractured_realities_recipes.js:108,192-193,233,432,492` uses `singularity`, `quantum_entangled_singularity`, and `wireless_booster` (incl. `fracture_seal_voiderite`). Quests: `tech_applied_energistics.snbt`, `act1_chromatic_abyss.snbt:89` (`controller`), `reward_tables/ae2_parts.snbt`, `fracture_mastery_cache.snbt:24`.
- **`leylines_patches` integration:** `AppliedSticksAE2` bridges Construction Sticks with AE2 (`#appliedsticks:construction_sticks`).
- **Default config (`.cache/mod-reference/server-config/ae2-common.toml`):** `channels = "DEFAULT"`, `matterCannonBlockDamage = true`, `tinyTntBlockDamage = true`, `spatialAnchorEnableRandomTicks = true`, `formationPlaneEntityLimit = 128`, `craftingCalculationTimePerTick = 5`, `growthAccelerator = 10`, `annihilationPlaneSkyDustGeneration = true`, `spawnPressesInMeteorites = true`, `spawnFlawlessOnly = false`, `condenser.matterBalls = 256`, `condenser.singularity = 256000`, `powerRatios.forgeEnergy = 0.5`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/ae2/{structure_toggle_config,structure_placement_config}.json5` enable `meteorite` (`32/8`, `salt 124895654`).

### Problems found

- **8 common + 8 client mixins (`ae2.mixins.json`, plugin `appeng.mixins.ConfigPlugin`):** Common: `chunkloading.ChunkMapMixin`, `spatial.MinecraftServerMixin`, `AnvilMenuMixin`, `EnchantmentHelperMixin`, `ItemEntityMixin`, `tests.{StructureUtilsMixin,TestCommandMixin}`, `StructureTemplateMixin`. Client: `AbstractContainerScreenMixin`, `GuiGraphicsMixin`, `WrappedGenericStackTooltipModIdMixin`, `PickColorMixin`, `TextureAtlasMixin`, `PonderWorldMixin`, `ModelBakeryMixin`, `VariantDeserializerMixin`.
- **20 items show empty `obtain` in TSV:** Creative/debug items (`creative_storage_cell`, `debug_*`), encoded pattern types, P2P tunnel variants (attuned in-world), `facade`, `cable_bus`, `matrix_frame`, `missing_content`, `name_press`, `wrapped_generic_stack`.
- **Cross-mod mixin overlap:** Both [omnisequence-transfinite](omnisequence-transfinite.md) and [ufo-future](ufo-future.md) heavily patch AE2's crafting CPUs and pattern providers.

## Technical behaviour

- **Channels & energy:** `channels = "DEFAULT"` (8/32 channels); `powerRatios.forgeEnergy = 0.5` (2 FE = 1 AE); `p2pTunnelEnergyTax = 0.025`, `p2pTunnelTransportTax = 0.025`.
- **Spatial storage:** Isolated `ae2:spatial_storage` dimension and biome; `spatialPowerMultiplier = 1250.0`, `spatialPowerExponent = 1.35`. Note: Born in Chaos's `neoforge:any` biome modifiers accidentally include `ae2:spatial_storage`!
- **Curios:** Adds `#curios:curio` / item tags (`curios/tags/item×2`).

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Spatial Storage | `ae2:spatial_storage` | Dimension & biome | Isolated spatial-cell pocket dimension. |
| Meteorite | `ae2:meteorite` | Structure, `32/8` | Sky stone & processor presses (`spawnPressesInMeteorites = true`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Villager profession | `ae2:fluix_researcher` | Trades AE2 crystals, presses, and parts. |
| Helper (`entity-other`) | `ae2:tiny_tnt_primed` | Primed Tiny TNT entity. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Items (1) | `ae2:{16k_crafting_storage,1k_crafting_storage,256k_crafting_storage,4k_crafting_storage,64k_crafting_storage,advanced_card,annihilation_core,annihilation_plane,basic_card,black_covered_cable,black_covered_dense_cable,black_glass_cable,black_lumen_paint_ball,black_paint_ball,black_smart_cable,black_smart_dense_cable,blank_pattern,blue_covered_cable,blue_covered_dense_cable,blue_glass_cable,blue_lumen_paint_ball,blue_paint_ball,blue_smart_cable,blue_smart_dense_cable,brown_covered_cable,brown_covered_dense_cable,brown_glass_cable,brown_lumen_paint_ball,brown_paint_ball,brown_smart_cable,brown_smart_dense_cable,cable_anchor,cable_bus,cable_energy_acceptor,cable_interface,cable_pattern_provider,calculation_processor,calculation_processor_press,capacity_card,cell_component_16k,cell_component_1k,cell_component_256k,cell_component_4k,cell_component_64k,cell_workbench,certus_quartz_axe,certus_quartz_crystal,certus_quartz_cutting_knife,certus_quartz_dust,certus_quartz_hoe}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (2) | `ae2:{certus_quartz_pickaxe,certus_quartz_shovel,certus_quartz_sword,certus_quartz_wrench,charged_certus_quartz_crystal,charged_staff,charger,chest,chipped_budding_quartz,chiseled_quartz_block,chiseled_quartz_slab,chiseled_quartz_stairs,chiseled_quartz_wall,color_applicator,condenser,controller,conversion_monitor,crafting_accelerator,crafting_card,crafting_monitor,crafting_pattern,crafting_terminal,crafting_unit,crank,creative_energy_cell,creative_storage_cell,crystal_resonance_generator,cut_quartz_block,cut_quartz_slab,cut_quartz_stairs,cut_quartz_wall,cyan_covered_cable,cyan_covered_dense_cable,cyan_glass_cable,cyan_lumen_paint_ball,cyan_paint_ball,cyan_smart_cable,cyan_smart_dense_cable,damaged_budding_quartz,dark_monitor,debug_card,debug_cube_gen,debug_energy_gen,debug_eraser,debug_item_gen,debug_meteorite_placer,debug_phantom_node,debug_replicator_card,dense_energy_cell,drive}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (3) | `ae2:{ender_dust,energy_acceptor,energy_card,energy_cell,energy_level_emitter,engineering_processor,engineering_processor_press,entropy_manipulator,equal_distribution_card,export_bus,facade,fe_p2p_tunnel,flawed_budding_quartz,flawless_budding_quartz,fluid_cell_housing,fluid_p2p_tunnel,fluid_storage_cell_16k,fluid_storage_cell_1k,fluid_storage_cell_256k,fluid_storage_cell_4k,fluid_storage_cell_64k,fluix_axe,fluix_block,fluix_covered_cable,fluix_covered_dense_cable,fluix_crystal,fluix_dust,fluix_glass_cable,fluix_hoe,fluix_pearl,fluix_pickaxe,fluix_shovel,fluix_slab,fluix_smart_cable,fluix_smart_dense_cable,fluix_stairs,fluix_sword,fluix_upgrade_smithing_template,fluix_wall,formation_core,formation_plane,fuzzy_card,gray_covered_cable,gray_covered_dense_cable,gray_glass_cable,gray_lumen_paint_ball,gray_paint_ball,gray_smart_cable,gray_smart_dense_cable,green_covered_cable}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (4) | `ae2:{green_covered_dense_cable,green_glass_cable,green_lumen_paint_ball,green_paint_ball,green_smart_cable,green_smart_dense_cable,growth_accelerator,guide,import_bus,inscriber,interface,inverted_toggle_bus,inverter_card,io_port,item_cell_housing,item_p2p_tunnel,item_storage_cell_16k,item_storage_cell_1k,item_storage_cell_256k,item_storage_cell_4k,item_storage_cell_64k,large_quartz_bud,level_emitter,light_blue_covered_cable,light_blue_covered_dense_cable,light_blue_glass_cable,light_blue_lumen_paint_ball,light_blue_paint_ball,light_blue_smart_cable,light_blue_smart_dense_cable,light_detector,light_gray_covered_cable,light_gray_covered_dense_cable,light_gray_glass_cable,light_gray_lumen_paint_ball,light_gray_paint_ball,light_gray_smart_cable,light_gray_smart_dense_cable,light_p2p_tunnel,lime_covered_cable,lime_covered_dense_cable,lime_glass_cable,lime_lumen_paint_ball,lime_paint_ball,lime_smart_cable,lime_smart_dense_cable,logic_processor,logic_processor_press,magenta_covered_cable,magenta_covered_dense_cable}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (5) | `ae2:{magenta_glass_cable,magenta_lumen_paint_ball,magenta_paint_ball,magenta_smart_cable,magenta_smart_dense_cable,matrix_frame,matter_ball,matter_cannon,me_p2p_tunnel,medium_quartz_bud,memory_card,meteorite_compass,missing_content,molecular_assembler,monitor,mysterious_cube,name_press,nether_quartz_axe,nether_quartz_cutting_knife,nether_quartz_hoe,nether_quartz_pickaxe,nether_quartz_shovel,nether_quartz_sword,nether_quartz_wrench,network_tool,not_so_mysterious_cube,orange_covered_cable,orange_covered_dense_cable,orange_glass_cable,orange_lumen_paint_ball,orange_paint_ball,orange_smart_cable,orange_smart_dense_cable,paint,pattern_access_terminal,pattern_encoding_terminal,pattern_provider,pink_covered_cable,pink_covered_dense_cable,pink_glass_cable,pink_lumen_paint_ball,pink_paint_ball,pink_smart_cable,pink_smart_dense_cable,portable_fluid_cell_16k,portable_fluid_cell_1k,portable_fluid_cell_256k,portable_fluid_cell_4k,portable_fluid_cell_64k,portable_item_cell_16k}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (6) | `ae2:{portable_item_cell_1k,portable_item_cell_256k,portable_item_cell_4k,portable_item_cell_64k,printed_calculation_processor,printed_engineering_processor,printed_logic_processor,printed_silicon,processing_pattern,purple_covered_cable,purple_covered_dense_cable,purple_glass_cable,purple_lumen_paint_ball,purple_paint_ball,purple_smart_cable,purple_smart_dense_cable,quantum_entangled_singularity,quantum_link,quantum_ring,quartz_block,quartz_brick_slab,quartz_brick_stairs,quartz_brick_wall,quartz_bricks,quartz_cluster,quartz_fiber,quartz_fixture,quartz_glass,quartz_pillar,quartz_pillar_slab,quartz_pillar_stairs,quartz_pillar_wall,quartz_slab,quartz_stairs,quartz_vibrant_glass,quartz_wall,red_covered_cable,red_covered_dense_cable,red_glass_cable,red_lumen_paint_ball,red_paint_ball,red_smart_cable,red_smart_dense_cable,redstone_card,redstone_p2p_tunnel,semi_dark_monitor,silicon,silicon_press,singularity,sky_dust}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (7) | `ae2:{sky_stone_block,sky_stone_brick,sky_stone_brick_slab,sky_stone_brick_stairs,sky_stone_brick_wall,sky_stone_chest,sky_stone_slab,sky_stone_small_brick,sky_stone_small_brick_slab,sky_stone_small_brick_stairs,sky_stone_small_brick_wall,sky_stone_stairs,sky_stone_tank,sky_stone_wall,small_quartz_bud,smithing_table_pattern,smooth_quartz_block,smooth_quartz_slab,smooth_quartz_stairs,smooth_quartz_wall,smooth_sky_stone_block,smooth_sky_stone_chest,smooth_sky_stone_slab,smooth_sky_stone_stairs,smooth_sky_stone_wall,spatial_anchor,spatial_cell_component_128,spatial_cell_component_16,spatial_cell_component_2,spatial_io_port,spatial_pylon,spatial_storage_cell_128,spatial_storage_cell_16,spatial_storage_cell_2,speed_card,stonecutting_pattern,storage_bus,storage_monitor,terminal,tiny_tnt,toggle_bus,vibration_chamber,view_cell,void_card,white_covered_cable,white_covered_dense_cable,white_glass_cable,white_lumen_paint_ball,white_paint_ball,white_smart_cable}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |
| Items (8) | `ae2:{white_smart_dense_cable,wireless_access_point,wireless_booster,wireless_crafting_terminal,wireless_receiver,wireless_terminal,wrapped_generic_stack,yellow_covered_cable,yellow_covered_dense_cable,yellow_glass_cable,yellow_lumen_paint_ball,yellow_paint_ball,yellow_smart_cable,yellow_smart_dense_cable}` | Part of 364 items/blocks/cables/cells/presses/processors; full stats in `applied-energistics-2.tsv`. |

## Integrations

- **Pack scripts & quests:** `fractured_realities_recipes.js`, `tech_applied_energistics.snbt`, `act1_chromatic_abyss.snbt`, `ae2_parts.snbt`, `leylines_patches` (`AppliedSticksAE2`).
- **Major addons in pack:** [omnisequence-transfinite](omnisequence-transfinite.md), [ufo-future](ufo-future.md), ExtendedAE, AdvancedAE, MEGA Cells, Applied Mekanistics, etc. (`docs/mods/content.md:53`).

## Needs a runtime test

- Confirm AE2 autocrafting and pattern encoding stability with both OmniSequence: Transfinite and UFO FUTURE active, and verify `ae2:controller` Tier 4 recipe matches `act1_chromatic_abyss.snbt`.

## Evidence

- Jar metadata: `appliedenergistics2-19.2.20.jar` (`ae2.mixins.json`).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:47-58`, `pack/config/ftbquests/quests/chapters/{tech_applied_energistics,act1_chromatic_abyss}.snbt`, `reward_tables/ae2_parts.snbt`.
- Configs: `.cache/mod-reference/server-config/ae2-common.toml`, `cristellib/ae2/*.json5`.
- Runtime data: `docs/mods/reference/data/applied-energistics-2.tsv`.
