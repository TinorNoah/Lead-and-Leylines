+++
path = "mods/voltex.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# voltex

Voltex (`industrial_core`, `Voltex-3.1.0-neoforge-1.21.1.jar`, `both` sides) is a full industrial tech mod featuring FE generation/storage, cables, fluids, logistics, heat networks, nanites, an industrial Virtual Miner, cryo chamber, electromagnet, and late-game multiblocks. It adds 14 special blocks, 1 helper entity (`plasma_wave`), and 347 items/blocks/materials.

No required dependencies and **zero mixins**.

## In this pack

- **Login guide stripped; Akashic Tome used:** `pack/kubejs/server_scripts/first_join_guides.js:4` removes login-granted `industrial_core:manual`; `pack/config/ftbquests/quests/chapters/getting_started.snbt:62-65,501-504` bundles it in the starter Akashic Tome.
- **Pack recipes & quests:** `pack/kubejs/server_scripts/fractured_realities_recipes.js:82` and `pack/config/ftbquests/quests/chapters/tech_nuclear_quantum.snbt:32` reference `industrial_core:carbon_composite_ingot`.
- **AlmostUnified:** Listed in `pack/config/almostunified/unification/materials.json` after `reinhardtshbm` (`docs/mods/configs.md:58`).
- **Default config (`.cache/mod-reference/server-config/industrial_core-common.toml`):** `minerDedupOres = true`, `minerOrePriority = ["industrial_core", "minecraft"]`, `antigravColumnLimit = 24`, `devTools = false`.

### Problems found

- **Miner ore priority out of sync with AlmostUnified:** `industrial_core-common.toml` defaults to `minerOrePriority = ["industrial_core", "minecraft"]` (its comment explicitly recommends matching AlmostUnified's priority order and references `forge:ores/<material>` tags).
- **Empty legacy `data/forge/tags/` directory** inside the jar (unused in NeoForge 1.21.1).
- **49 items show empty `obtain` in TSV:** Primarily AlmostUnified-unified metals/ores/dusts/plates (`aluminum`, `bauxite`, `bronze`, `copper`, `diamond`, `electrum`, `emerald`, `gold`, `invar`, `iron`, `lapis`, `lead`, `netherite`, `nickel`, `silver`, `tin`) plus 4 `data_card_*` items (`cryophysics`, `crystallography`, `matter`, `stellar`).

## Technical behaviour

- **Zero mixins:** Clean NeoForge registration with no mixin manifest.
- **Virtual Miner dedup:** Deduplicates ores yielded by Virtual Miner lenses according to `minerOrePriority`.
- **Antigrav column guard:** Caps active antigrav columns at `24` per level (`antigravColumnLimit`).
- **Manual:** `industrial_core:manual` is craftable (glass + iron + book + redstone) in addition to the Akashic Tome entry.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Helper (`entity-other`) | `industrial_core:plasma_wave` | Projectile / wave entity. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `industrial_core:{cryo_frame,electromagnet_frame,industrial_miner_shell,miner_frame,multiblock_blast_furnace_frame,multiblock_compressor_frame,multiblock_crafter_frame,multiblock_fluid_enricher_frame,multiblock_furnace_frame,multiblock_liquefier_frame,multiblock_macerator_frame,multiblock_magnet_frame,multiblock_rolling_mill_frame,multiblock_washer_frame}` | 14 `block` entries. |
| Items (1) | `industrial_core:{accelerator,accelerator_mk1,accelerator_mk2,activated_catalyst,advanced_heat_exchanger,advanced_heat_vent,advanced_parallel_module,aluminum_dust,aluminum_ingot,aluminum_plate,amethyst_crystal,amethyst_dust,antigrav_column,armor_module_air_mining,armor_module_battery,armor_module_feeding,armor_module_flight_speed,armor_module_jetpack,armor_module_jump,armor_module_night_vision,armor_module_run_speed,armor_module_vertical_flight,armor_sheet,assembly_table,bare_copper_wire,bare_crystalline_wire,bare_emerald_wire,bare_ferro_wire,bare_gold_wire,bare_heavy_wire,bare_netherite_wire,barrel_t1,barrel_t2,barrel_t3,basic_catalyst,battery,battery_charger,bauxite_ore,biomass,bioreactor,blast_furnace,blast_upgrade_forced_air,blast_upgrade_oxygen_boost,bronze_dust,bronze_ingot}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (2) | `industrial_core:{bronze_plate,capsule,capsule_filler,carbon_composite_ingot,carbon_fiber,carbon_mesh,carbon_plate,charging_plate,chemical_input_port,chemical_output_port,coal_dust,coal_generator,coil_holder,coil_winding,component_heat_vent,composite,composite_ingot,compressor,condensate_ampoule,condensator,control_unit,copper_cable,copper_dust,copper_plate,copper_solenoid,crate_t1,crate_t2,crate_t3,creative_barrel,crusher,cryo_casing,cryo_core,cryo_crystal,cryo_glass,cryo_rod,cryo_rod_t2,cryo_rod_t3,cryogenic_heat_exchanger,cryolite,crystal_cluster,crystal_fiber,crystal_ingot,crystal_plate,crystalline_channel,crystallizer}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (3) | `industrial_core:{cultivator,cultivator_biostimulator,cultivator_resonator,cultivator_t2,cutters,data_card_blank,data_card_cryophysics,data_card_crystallography,data_card_matter,data_card_stellar,data_transfer_matrix,deepslate_bauxite_ore,deepslate_lead_ore,deepslate_tin_ore,depth_module_2,depth_module_3,diamond_dust,diamond_plate,drill_beacon,drill_module_efficiency_1,drill_module_efficiency_2,drill_module_efficiency_3,drill_module_efficiency_4,drill_module_efficiency_5,drill_module_energy_saving_1,drill_module_energy_saving_2,drill_module_energy_saving_3,drill_module_filter,drill_module_fortune_1,drill_module_fortune_2,drill_module_fortune_3,drill_module_silk_touch,electric_drill,electric_furnace,electric_motor,electric_motor_advanced,electric_motor_extended,electric_wrench,electromagnet_core,electrum_block,electrum_ingot,electrum_plate,emerald_cluster,emerald_dust,emerald_flux_cable}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (4) | `industrial_core:{emerald_plate,empty_fuel_rod,energy_backpack_t1,energy_backpack_t2,energy_backpack_t3,energy_bank,energy_bank_t2,energy_bank_t3,energy_blade,evolution_chamber,exotic_matter,extractor,ferro_cable,fluid_enricher,fluid_hub,fluid_puller,fluid_pusher,fluid_valve,flux_core,gauss_rifle,glass_fiber,gold_conductor,gold_dust,gold_plate,graphite_rod,hammer,hardened_steel_ingot,hardened_steel_rod,heart_of_voltex,heat_conductor,heat_exchanger,heat_pipe,heat_pipe_t2,heat_probe,heat_resistant_plating,heat_vent,heavy_magistral,hub_upgrade_t1,hub_upgrade_t2,hub_upgrade_t3,industrial_drill,industrial_miner_core,industrial_miner_frame,integral_heat_vent,invar_block}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (5) | `industrial_core:{invar_ingot,invar_plate,iron_cluster,iron_drill_tip,iron_dust,iron_plate,item_hub,item_puller,item_pusher,kronit,kronium_alloy,lapis_dust,lapis_plate,lava_generator,lead_dust,lead_ingot,lead_ore,lead_plate,liquefier,lithium,lithium_battery,lithium_dust,logic_board,logistics_linker,logistics_node,machine_casing,magnet_copper_coil,magnet_graviton_coil,magnet_superconductor_coil,manipulator,manual,material_container,matter_fabricator,me_input_port,me_output_port,me_pattern_port,mechanism_block,mechanism_no_pause,mechanism_parallel_1,mechanism_parallel_2,mechanism_parallel_3,mechanism_speed_1,mechanism_speed_2,mechanism_speed_3,metal_former}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (6) | `industrial_core:{microcontroller,miner_casing,miner_core,miner_lens_1,miner_lens_2,miner_lens_3,miner_lens_4,mineral_dust,multiblock_blast_furnace,multiblock_casing,multiblock_casing_advanced,multiblock_compressor,multiblock_crafter,multiblock_energy_port,multiblock_fluid_enricher,multiblock_furnace,multiblock_heat_port,multiblock_input_port,multiblock_liquefier,multiblock_macerator,multiblock_magnet,multiblock_output_port,multiblock_rolling_mill,multiblock_washer,nanite_lab,nanite_strain,netherite_drill_tip,netherite_dust,netherite_fiber_cable,netherite_plate,nexite_boots,nexite_chestplate,nexite_helmet,nexite_leggings,nickel_block,nickel_dust,nickel_ingot,ore_washer,panel_combiner,parallel_module,phase_lock_upgrade,phase_splitter,photonic_lens,piezo_element,plasma_boots}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (7) | `industrial_core:{plasma_chestplate,plasma_core,plasma_helmet,plasma_leggings,port_frame,port_upgrade_advanced,port_upgrade_basic,quantum_capacitor,quantum_parallel_module,raw_aluminum,raw_aluminum_block,raw_lead,raw_lead_block,raw_tin,raw_tin_block,recipe_exporter,refrigeration_chamber,resin_collector,resin_leaves,resin_log,resin_sapling,resonance_matrix,resonant_catalyst,restructor,restructor_t2,rod_fabricator,rubber,servo_drive,signal_receiver,silicon,silicon_dust,silver_block,silver_dust,silver_ingot,singularity_core,solar_panel_t1,solar_panel_t10,solar_panel_t2,solar_panel_t3,solar_panel_t4,solar_panel_t5,solar_panel_t6,solar_panel_t7,solar_panel_t8,solar_panel_t9}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |
| Items (8) | `industrial_core:{solder,star_shard,stellar_matrix,stone_generator,structural_block,structure_wand,superconducting_strand,superconducting_winding,superconducting_wire,superconductor_coil,textolite_board,thermal_insulation,thermogenerator,thermostation_core,thermostation_expander,thermostation_radiator,tin_dust,tin_ingot,tin_ore,tin_plate,tool_base,transistor,tree_resin,universal_catalyst,voltex_ingot,voltex_plate,water_generator,wind_turbine_base,wind_turbine_blade,wind_turbine_mast,wind_turbine_nacelle,wind_turbine_rotor}` | Part of 347 items/blocks/machines/plates/data cards; full stats in `voltex.tsv`. |

## Integrations

- **Pack scripts & quests:** `first_join_guides.js`, `fractured_realities_recipes.js`, `getting_started.snbt`, `tech_nuclear_quantum.snbt`.
- **Unification:** `pack/config/almostunified/unification/materials.json`.

## Needs a runtime test

- Confirm whether `minerOrePriority` should be updated in `pack/config/industrial_core-common.toml` to match AlmostUnified's ore priority order.

## Evidence

- Jar metadata & data: `Voltex-3.1.0-neoforge-1.21.1.jar` (0 mixins, `data/industrial_core/recipe/manual.json`, empty `data/forge/tags/`).
- Pack files: `pack/kubejs/server_scripts/{first_join_guides,fractured_realities_recipes}.js`, `pack/config/ftbquests/quests/chapters/{getting_started,tech_nuclear_quantum}.snbt`.
- Config: `.cache/mod-reference/server-config/industrial_core-common.toml`.
- Runtime data: `docs/mods/reference/data/voltex.tsv`.
