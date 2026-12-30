+++
path = "mods/ufo-future.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# ufo-future

UFO FUTURE (`ufo`, `ufo-3.0.5.jar`, `both` sides) is an endgame AE2 expansion adding high-scale multiblocks (Stellar Nexus, Quantum Computation Nexus, DMA, QMF, Cryoforge, Slicer), BigInteger/Infinity storage cells, stellar fluids, and modular RF stellar armor. It adds 14 special blocks and 221 items/blocks.

Required dependencies: `ae2`, `ae2addonlib`, `raishxcore`. Includes 111 AE2 GuideME files (`assets/ufo/ae2guide/`).

## In this pack

- **No pack overrides or scripts:** `ufo` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Asset warnings noted:** Listed in `docs/mods/configs.md:61` for missing model/texture warnings during client reloads.
- **Default configs (`.cache/mod-reference/server-config/ufo/`):**
  - `common.toml`: `infinity_cell_energy_cost = 8.0` AE/t; Productive Bees conversion/nugget chances for `white_dwarf_fragment` (`0.08`/`0.15`), `neutron_star_fragment` (`0.05`/`0.1`), `pulsar_fragment` (`0.03`/`0.06`).
  - `server.toml`: `stellar.explosion.enableBlockGrief = false` (`maxRadius = 24`, `allowedDimensions = ["minecraft:overworld"]`), `performance.maxExternalAccelerationTicksPerGameTick = 64`, `craftingCpuTickBudgetMillis = 10`, `nexus.maxPatternDispatchesPerTick = 16384`, `nexus.ignorePatternEnergy = true`, `nexus.energyThrottle = false`, `machines.recipeEnergyMultiplier = 0.25`, `armor.moduleCaps` (e.g. `flight_speed = 400`, `reach_distance = 32`, `regeneration_level = 10`, `strike_multiplier = 100`, `reprisal_multiplier = 1000`, `luck_level = 20`).
  - `wireless.toml`: `range = 128`, `maxLinks = 1024`, `buffs.enabled = true` (DMA saturation `10`, multiblock saturation `4`, up to `+20%` speed / `-10%` energy / `-15%` heat).

### Problems found

- **Legacy plural `recipes/` folder:** Ships `data/ufo/recipes/quantum_pattern_provider_part.json` (plural `recipes/`, ignored in NeoForge 1.21.1).
- **17 common + 9 client mixins overlapping OmniSequence / AE2:** Patches `CraftingCPUCluster`, `AggregateCraftingCpuLogic`, `PatternEncodingTermMenu`, `NexusVirtualCraftingCluster`, `MEStorageScreen`, `CPUSelectionList`, `ModelBakery`, JEMI, and EMI.
- **22 items show empty `obtain` in TSV:** 14 fluid buckets, 5 `storage_cell_side_*` casing parts (`40m`, `100m`, `250m`, `750m`, `infinity`), `infinity_genesis_cell`, `reality_ripper`, and `scar`.
- **Placeholder update URL:** `neoforge.mods.toml` retains `example.invalid` in its update JSON URL (real GitHub/docs URLs are set).
- **No Armageddon locks:** High-cap RF stellar armor/weapons (`armor.moduleCaps`) are not gated in `armageddon_gear_tags.js`.

## Technical behaviour

- **Common mixins (17, `ufo.mixins.json`):** Accessors/invokers for AE2 crafting & pattern encoding (`AccessorBuiltInModelHooks`, `AccessorCraftingTaskProgress`, `AccessorExecutingCraftingJob`, `AccessorPatternEncodingTermMenu`, `InvokerElapsedTimeTracker`, `InvokerCraftingCPUCluster`, `InvokerPatternProviderLogic`), plus `MixinQuantumPatternDelivery`, `MixinCraftingCPUCluster`, `MixinAggregatePatternRecovery`, `MixinAggregateCraftingCpuLogic`, `MixinPatternEncodingAutoUpload`, `MixinTianshuPatternEncodingAutoUpload`, `MixinKeyTypeSelection`, `MixinMmrAsyncShutdownGuard`, `MixinNexusCraftingUnitOwnership`, `MixinNexusVirtualCraftingCluster`.
- **Client mixins (9):** `MixinCPUSelectionList`, `AccessorAbstractContainerScreen`, `MixinMEStorageScreen`, `MixinModelBakery`, `MixinJemiStructureRecipe`, `MixinEmiStructureInput`, `MixinEmiStellarRecipeHeight`, `MixinEmiStellarRecipeTab`, `MixinEmiOptionalChemicalItems`.
- **Productive Bees compat:** Ships data for 7 bees (`cryotheum`, `matter_ball`, `neutron_star_fragment`, `pulsar_fragment`, `scrap`, `scrap_box`, `white_dwarf_fragment`).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `ufo:{bose_einstein_condensate_block,gelid_cryotheum_block,liquid_starlight_fluid_block,neutron_star_fragment_fluid_block,primordial_matter_fluid_block,pulsar_fragment_fluid_block,raw_star_matter_plasma_fluid_block,spatial_fluid_block,stable_coolant_block,temporal_fluid_block,transcending_matter_fluid_block,uu_amplifier_fluid_block,uu_matter_fluid_block,white_dwarf_fragment_fluid_block}` | 14 `block` entries. |
| Items (1) | `ufo:{150m_mega_co_processor,1b_mega_crafting_storage,1qd_mega_crafting_storage,1t_mega_crafting_storage,250t_mega_crafting_storage,2b_mega_co_processor,300m_mega_co_processor,50b_mega_crafting_storage,50m_mega_co_processor,750m_mega_co_processor,ae_energy_input_hatch,aether_containment_capsule,bose_einstein_condensate_bucket,charged_enriched_neutronium_sphere,chrono_catalyst_t1,chrono_catalyst_t2,chrono_catalyst_t3,corporeal_matter,cosmic_string_component_matrix,dark_matter,dimensional_catalyst,dimensional_matter_assembler,dimensional_processor,dimensional_processor_press,dust_blizz,dust_cryotheum,enriched_neutronium_sphere,entropy_assembler_core_casing,entropy_computer_condensation_matrix,entropy_singularity_casing,event_horizon_component_matrix,gelid_cryotheum_bucket,graviton_plated_casing,hyper_dense_component_matrix,infinity_amethyst_shard_cell,infinity_antimatter_pellet_cell,infinity_black_dye_cell,infinity_blue_dye_cell,infinity_brown_dye_cell,infinity_cobbled_deepslate_cell,infinity_cobblestone_cell,infinity_cyan_dye_cell,infinity_end_stone_cell,infinity_fabrication_singularity_controller,infinity_genesis_cell}` | Part of 221 items/blocks/cells/armor/components; full stats in `ufo-future.tsv`. |
| Items (2) | `ufo:{infinity_glass_cell,infinity_gravel_cell,infinity_gray_dye_cell,infinity_green_dye_cell,infinity_hdpe_pellet_cell,infinity_lava_cell,infinity_light_blue_dye_cell,infinity_light_gray_dye_cell,infinity_lime_dye_cell,infinity_magenta_dye_cell,infinity_netherrack_cell,infinity_oak_log_cell,infinity_obsidian_cell,infinity_orange_dye_cell,infinity_pink_dye_cell,infinity_plutonium_pellet_cell,infinity_polonium_pellet_cell,infinity_purple_dye_cell,infinity_red_dye_cell,infinity_sand_cell,infinity_sky_stone_cell,infinity_water_cell,infinity_white_dye_cell,infinity_yellow_dye_cell,liquid_starlight_bucket,matterflow_catalyst_t1,matterflow_catalyst_t2,matterflow_catalyst_t3,me_massive_fluid_hatch,me_massive_input_hatch,me_massive_output_hatch,neutron_fluid_cell_housing,neutron_star_fragment_block,neutron_star_fragment_bucket,neutron_star_fragment_dust,neutron_star_fragment_ingot,neutron_star_fragment_nugget,neutron_star_fragment_rod,neutron_star_matter,neutron_star_reservoir_beaco,neutron_star_reservoir_core,neutron_star_reservoir_echo,neutron_star_reservoir_nexus,neutron_star_reservoir_singularity,neutron_star_storage_component_100m}` | Part of 221 items/blocks/cells/armor/components; full stats in `ufo-future.tsv`. |
| Items (3) | `ufo:{neutron_star_storage_component_250m,neutron_star_storage_component_40m,neutron_star_storage_component_750m,neutron_star_storage_component_infinity,neutronium_sphere,nuclear_star,obsidian_matrix,overflux_catalyst_t1,overflux_catalyst_t2,overflux_catalyst_t3,phase_shift_component_matrix,primordial_matter_bucket,printed_dimensional_processor,proto_matter,pulsar_cell_housing,pulsar_chamber_beaco,pulsar_chamber_core,pulsar_chamber_echo,pulsar_chamber_nexus,pulsar_chamber_singularity,pulsar_fragment_block,pulsar_fragment_bucket,pulsar_fragment_dust,pulsar_fragment_ingot,pulsar_fragment_nugget,pulsar_matter,pulsar_storage_component_100m,pulsar_storage_component_250m,pulsar_storage_component_40m,pulsar_storage_component_750m,pulsar_storage_component_infinity,quantum_anomaly,quantum_catalyst_t1,quantum_catalyst_t2,quantum_catalyst_t3,quantum_computation_nexus_controller,quantum_cryoforge_controller,quantum_energy_cell,quantum_grid_link,quantum_hyper_mechanical_casing,quantum_interface,quantum_lattice_frame,quantum_matter_fabricator_controller,quantum_pattern_buffer,quantum_pattern_fabrication_matrix_controller}` | Part of 221 items/blocks/cells/armor/components; full stats in `ufo-future.tsv`. |
| Items (4) | `ufo:{quantum_pattern_hatch,quantum_pattern_provider_part,quantum_pattern_proxy,quantum_processor_assembler_controller,quantum_slicer_controller,quantum_wireless_tool,raw_star_matter_plasma_bucket,reality_ripper,safe_containment_matter,scar,scrap,scrap_box,spatial_fluid_bucket,stable_coolant_bucket,stellar_field_generator_t1,stellar_field_generator_t2,stellar_field_generator_t3,stellar_nexus_controller,storage_cell_side_100m,storage_cell_side_250m,storage_cell_side_40m,storage_cell_side_750m,storage_cell_side_infinity,structure_scanner,temporal_fluid_bucket,tesseract_component_matrix,thermal_resistor_boots,thermal_resistor_chest,thermal_resistor_mask,thermal_resistor_pants,thermal_resistor_plating,transcending_matter_bucket,ufo_abyssal_sight_card,ufo_adaptive_biosphere_card,ufo_aegis_singularity_card,ufo_astral_wings_card,ufo_axe,ufo_boots,ufo_bow,ufo_chestplate,ufo_chrono_regenerator_card,ufo_cloaking_field_card,ufo_energy_cell,ufo_entropy_magnet_card,ufo_fishing_rod}` | Part of 221 items/blocks/cells/armor/components; full stats in `ufo-future.tsv`. |
| Items (5) | `ufo:{ufo_greatsword,ufo_hammer,ufo_helmet,ufo_hoe,ufo_kinetic_overdrive_card,ufo_leggings,ufo_loot_singularity_card,ufo_matter_translocator_card,ufo_phase_step_card,ufo_pickaxe,ufo_quantum_relay_card,ufo_reality_anchor_card,ufo_reprisal_matrix_card,ufo_shovel,ufo_singularity_strike_card,ufo_staff,ufo_sword,ufo_upgrade_card,ufo_void_flight_card,unstable_white_hole_matter,uu_amplifier_bucket,uu_matter_bucket,uu_matter_crystal,white_dwarf_cell_beaco,white_dwarf_cell_core,white_dwarf_cell_echo,white_dwarf_cell_nexus,white_dwarf_cell_singularity,white_dwarf_fragment_block,white_dwarf_fragment_bucket,white_dwarf_fragment_dust,white_dwarf_fragment_ingot,white_dwarf_fragment_nugget,white_dwarf_fragment_rod,white_dwarf_item_cell_housing,white_dwarf_matter,white_dwarf_storage_component_100m,white_dwarf_storage_component_250m,white_dwarf_storage_component_40m,white_dwarf_storage_component_750m,white_dwarf_storage_component_infinity}` | Part of 221 items/blocks/cells/armor/components; full stats in `ufo-future.tsv`. |

## Integrations

- **Dependencies:** `ae2`, `ae2addonlib`, `raishxcore`.
- **Optional compat:** Productive Bees (7 bees + 19 recipes), EMI, JEMI, Tianshu.
- **Overlaps AE2 mixins with:** [omnisequence-transfinite](omnisequence-transfinite.md).

## Needs a runtime test

- Verify AE2 crafting CPU behavior and pattern encoding screens with both `ufo` and `molecularmanipulator` (OmniSequence: Transfinite) installed, and confirm whether `data/ufo/recipes/quantum_pattern_provider_part.json` needs porting to `recipe/`.

## Evidence

- Jar metadata & data: `ufo-3.0.5.jar` (`ufo.mixins.json`, `META-INF/neoforge.mods.toml`, `data/ufo/recipes/quantum_pattern_provider_part.json`, `data/productivebees/**`).
- Configs: `.cache/mod-reference/server-config/ufo/{common,server,wireless}.toml`.
- Runtime data: `docs/mods/reference/data/ufo-future.tsv`.
