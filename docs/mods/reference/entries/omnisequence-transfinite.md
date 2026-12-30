+++
path = "mods/omnisequence-transfinite.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# omnisequence-transfinite

OmniSequence: Transfinite (`molecularmanipulator`, `omnisequence-transfinite-21.3.1.3.jar`, `both` sides) is an endgame AE2 / ExtendedAE expansion adding molecular rewriting, matter fabrication, long-count pattern crafting, virtual crafting CPUs, the Transfinite Compute Nexus, and quantum-linked Singularity Hub resource collection. It adds 1 void dimension (`detached_signal_realm`), 2 fixed-position End structures, 1 entity, 1 helper entity, 1 special block, and 92 items/blocks.

Required dependencies: `ae2`, `appliedenhancements`, `extendedae`, `ldlib2`. Includes 48 AE2 GuideME files (`assets/molecularmanipulator/ae2guide/`).

## In this pack

- **No pack overrides or scripts:** `molecularmanipulator` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/molecularmanipulator/structure_toggle_config.json5` enables both `end_warp_ruin` and `twin_singularity_observation_ring`.
- **No server config file:** No TOML/JSON config generated in `.cache/mod-reference/server-config/`.

### Problems found

- **Very large mixin surface (87 common + 23 client in `molecularmanipulator.mixins.json`):** Note that the jar manifest lists 87 common mixins (vs 60 in the dossier summary). Heavy cross-mod hooks into vanilla crafting, AE2, ExtendedAE, AdvancedAE, Lithium collision, JEI, and camera/player rendering:
  - **RecipeLock (×26+):** Vanilla (`RecipeManager`, crafting/quick-move/slots/furnace/stonecutter/smithing/campfire/crafter), AE2 (Molecular Assembler, Inscriber, Crafting Term, Pattern Provider), ExtendedAE (crafting/inscriber threads, polling, executor, search), and AdvancedAE (reaction chamber, quantum crafter).
  - **DetachedSignal & BuildingChunkLock:** Server/chunk/player tick hooks, chunk locking, node pausing, reservations, and capabilities.
  - **GhostMatter / Simulation Lantern:** Damage, fluid, game renderer, server/client inventory click/hotbar hooks.
  - **Gravity & Singularity:** Player/entity/living/projectile gravity, singularity entity/Lithium collision, and player carriage.
  - **CraftingCPU / SequenceArray / EcoOmni:** Assembler matrix calculator/cluster, crafting status/logic, task progress, batching, dispatch.
  - **Client / JEI (23):** Encode keys, GPU mesh data, screen/camera/rendering, JEI/AE2Utility stack amount & recipe lock layouts.
- **Custom fixed structure placement (`spacing ?/?` in TSV):** Both structures use `"type": "molecularmanipulator:fixed"` rather than `random_spread`.
- **5 items show empty `obtain` in TSV:** `creative_star_signal_disk`, `folded_building_package`, `recovered_pattern_input`, `singularity_sequence_matter_bucket`, and `star_marrow_seed`.

## Technical behaviour

- **Fixed-coordinate End structures:** `end_warp_ruin` spawns at fixed chunk `(0, 14)` (`salt 92824714`) and `twin_singularity_observation_ring` at fixed chunk `(512, 512)` (`salt 92824713`) across 32 End/BetterEnd biomes.
- **Matter fabrication & research:** Most endgame blocks craft via `molecularmanipulator:matter_fabrication` recipes gated behind `molecularmanipulator:research/*` progression locks.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Detached Signal Realm | `molecularmanipulator:detached_signal_realm` | Flat void dimension | `minecraft:the_void`, empty layers, no features. |
| End Warp Ruin | `molecularmanipulator:end_warp_ruin` | `surface_structures`, `molecularmanipulator:fixed` | Fixed at chunk `(0, 14)` across 32 End/BetterEnd biomes. |
| Twin Singularity Observation Ring | `molecularmanipulator:twin_singularity_observation_ring` | `surface_structures`, `molecularmanipulator:fixed` | Fixed at chunk `(512, 512)` across 32 End/BetterEnd biomes; places `twin_singularity_observation_ring_effects`. |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entity | `molecularmanipulator:twin_singularity_observation_ring_effects` | Observation ring visual/logic entity. |
| Helper (`entity-other`) | `molecularmanipulator:singularity_assembly` | Singularity multiblock assembly entity. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special block | `molecularmanipulator:singularity_sequence_matter` | Hardness `100`. |
| Items (1) | `molecularmanipulator:{assembler_matrix_molecular_core,black_hole,black_hole_capture_node,building_access_terminal,compact_singularity_hub,computation_crystal_pylon,computation_data_entangler,computation_energy_stabilizer,computation_output_node,creative_star_signal_disk,damaged_star_marrow_parent_rock,end_warp_pad,event_horizon_flux_pillar,event_horizon_lens,event_horizon_singularity_hub,event_horizon_stabilizer,flawed_star_marrow_parent_rock,flawless_star_marrow_parent_rock,folded_building_package,folding_assembler,ghost_matter,gravity_crystal,gravity_gilded_block,heavily_damaged_star_marrow_parent_rock,infinite_crafting_storage,infinite_parallel_matrix,matter_fabrication_casing,matter_fabrication_coil,matter_fabrication_controller,matter_fabrication_core,matter_fabrication_fluid_input}` | Part of 92 items/blocks/multiblock parts; full details in `omnisequence-transfinite.tsv`. |
| Items (2) | `molecularmanipulator:{matter_fabrication_fluid_output,matter_fabrication_glass,matter_fabrication_item_input,matter_fabrication_item_output,matter_fabrication_pattern_assembly,matter_fabrication_stabilizer,miniature_supernova,molecular_auto_crafter,molecular_center_casing,molecular_center_coil,molecular_center_controller,molecular_center_core,molecular_center_glass,molecular_center_stabilizer,molecular_manipulator,omni_computation_casing,omni_computation_controller,omni_computation_glass,primordial_crystal_core,quantum_star_position_anchor,recovered_pattern_input,reference_star_position_anchor,sequence_wireless_hub,simulation_lantern,singularity_base_casing,singularity_base_slab,singularity_base_stairs,singularity_crystal_tower,singularity_ring_track,singularity_sequence_matter_bucket,spacetime_anchor_pillar}` | Part of 92 items/blocks/multiblock parts; full details in `omnisequence-transfinite.tsv`. |
| Items (3) | `molecularmanipulator:{star_chart_calibrator,star_chart_circuit_board,star_chart_processor,star_computation_engine_casing,star_computation_engine_core,star_computation_observation_port,star_marrow_alloy_ingot,star_marrow_crystal,star_marrow_crystal_block,star_marrow_crystal_bud_large,star_marrow_crystal_bud_medium,star_marrow_crystal_bud_small,star_marrow_crystal_cluster,star_marrow_crystal_dust,star_marrow_seed,star_orrery_engraved_plinth,star_orrery_gilded_plinth,star_sea_calculation_mainframe,star_signal_storage_cell,star_signal_storage_component,terminal_star_position_anchor,transfinite_compute_nexus,twin_singularity_observation_ring_input_cradle,twin_singularity_observation_ring_output_cradle,twin_singularity_observation_ring_platform,twin_singularity_observation_ring_power_interface,universal_pattern_matrix,warp_coordinate_inscription,white_hole,white_hole_resource_core}` | Part of 92 items/blocks/multiblock parts; full details in `omnisequence-transfinite.tsv`. |

## Integrations

- **Dependencies:** `ae2`, `appliedenhancements`, `extendedae`, `ldlib2`.
- **Cross-mod mixin targets:** Vanilla, AE2, ExtendedAE, AdvancedAE, Lithium, JEI, AE2Utility.

## Needs a runtime test

- Watch carefully for conflicts between OmniSequence's `RecipeLock*` / `CraftingCPU*` / `EcoOmni*` mixins and **UFO FUTURE**'s AE2 `CraftingCPU*` / `PatternEncoding*` / `Nexus*` mixins (both heavily patch AE2 crafting CPUs and pattern providers).

## Evidence

- Jar metadata & data: `omnisequence-transfinite-21.3.1.3.jar` (`molecularmanipulator.mixins.json`, `data/molecularmanipulator/dimension/detached_signal_realm.json`, `data/molecularmanipulator/worldgen/structure_set/*.json`).
- Config: `.cache/mod-reference/server-config/cristellib/molecularmanipulator/structure_toggle_config.json5`.
- Runtime data: `docs/mods/reference/data/omnisequence-transfinite.tsv`.
