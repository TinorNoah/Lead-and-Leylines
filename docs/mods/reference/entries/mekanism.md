+++
path = "mods/mekanism.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# mekanism

Mekanism (`mekanism`, `Mekanism-1.21.1-10.7.20.86.jar`, `both` sides) is the core high-tech machinery, ore-processing, gas/chemical, QIO storage, radiation, and MekaSuit/Meka-Tool mod. It adds 1 entity (`robit`), 1 flame entity (`flame`), 18 special blocks, 65 chemicals, 31 Meka-Tool/MekaSuit modules, and 383 items/blocks/machines.

No required dependencies and **zero mixins**.

## In this pack

- **Armageddon gear locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js:72,78`):** Locks `mekanism:meka_tool` (`#forge:elvenite_tools`) and `mekanism:mekasuit_{helmet,bodyarmor,pants,boots}` (`#forge:elvenite_armor`) behind Tier 5 (`Elvenite Keeper`).
- **Fractured Realities & quests:** `pack/kubejs/server_scripts/fractured_realities_recipes.js:26,40,97,137,154,168,207,220,231,323,338,433,493,497,538,593,609` uses `steel_casing`, `ultimate_control_circuit`, `pellet_polonium`, and `pellet_antimatter` (incl. `fracture_seal_doom` and `fracture_seal_oblivion`). Quests: `act3_orbital_frontier.snbt:100` (`pellet_antimatter`), `fracture_mastery_cache.snbt:39` (`alloy_atomic`).
- **AlmostUnified:** Listed 5th (`minecraft` → `kubejs` → `alltheores` → `modern_industrialization` → `mekanism` → ...) in `pack/config/almostunified/unification/materials.json` (`docs/mods/configs.md:58`).
- **Default configs (`.cache/mod-reference/server-config/Mekanism/`):** 16 TOML files (`general.toml`, `gear.toml`, `tiers.toml`, `world.toml`, `machine-usage.toml`, `machine-storage.toml`, etc.); `allowChunkloading = true`, `maxUpgradeMultiplier = 10`. Note: Mekanism Covers is dropped due to Sodium 0.8.13 mixin crash (`docs/mods/content.md:55,123`).

### Problems found

- **No technical/mixin issues found:** Zero mixins in the jar.
- **58 items show empty `obtain` in TSV:** AlmostUnified-unified metals/ores/dusts/nuggets (`bronze`, `lead`, `osmium`, `steel`, `tin`, `uranium`, `fluorite`, `silver`), 22 chemical/gas fluid buckets, and `bounding_block`.
- **Addons & radiation:** Shares radiation space with HBM, Theoretical Sciences (`shareRadiationWithOtherMods = true`), Create Nuclear, and Create: New Age.

## Technical behaviour

- **Chemicals & modules:** Registers 65 gases/chemicals (slurries, acids, fuels, isotopes, pigments, antimatter) and 31 Meka-Tool/MekaSuit upgrade modules.
- **Chunk loading:** `general.allowChunkloading = true` enables Anchor Upgrades (also checked by [mekanism-robit-workforce](mekanism-robit-workforce.md)).
- **Worldgen:** 7 biome modifiers add osmium, tin, lead, uranium, fluorite, and salt ore features.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Companion entity | `mekanism:robit` | Mobile crafting/smelting/storage bot (extended by `mekanism-robit-workforce`). |
| Helper (`entity-other`) | `mekanism:flame` | Flamethrower projectile entity. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Modules | `mekanism:{attack_amplification_unit,blasting_unit,charge_distribution_unit,color_modulation_unit,dosimeter_unit,electrolytic_breathing_unit,elytra_unit,energy_unit,excavation_escalation_unit,farming_unit,fortune_unit,frost_walker_unit,geiger_unit,gravitational_modulating_unit,gyroscopic_stabilization_unit,hydraulic_propulsion_unit,hydrostatic_repulsor_unit,inhalation_purification_unit,jetpack_unit,laser_dissipation_unit,locomotive_boosting_unit,magnetic_attraction_unit,motorized_servo_unit,nutritional_injection_unit,radiation_shielding_unit,shearing_unit,silk_touch_unit,soul_surfer_unit,teleportation_unit,vein_mining_unit,vision_enhancement_unit}` | 31 registered Meka-Tool / MekaSuit upgrade units. |
| Chemicals (1) | `mekanism:{antimatter,aqua,bio,black,blue,brine,brown,carbon,chlorine,clean_copper,clean_gold,clean_iron,clean_lead,clean_osmium,clean_tin,clean_uranium,cyan,dark_red,diamond,dirty_copper,dirty_gold,dirty_iron,dirty_lead,dirty_osmium,dirty_tin,dirty_uranium,empty,ethene,fissile_fuel,fungi,gold,gray,green}` | Part of 65 registered Mekanism chemicals (gases/slurries/pigments/infuse types). |
| Chemicals (2) | `mekanism:{hydrofluoric_acid,hydrogen,hydrogen_chloride,light_blue,light_gray,lime,lithium,magenta,nuclear_waste,orange,osmium,oxygen,pink,plutonium,polonium,purple,red,redstone,refined_obsidian,sodium,spent_nuclear_waste,steam,sulfur_dioxide,sulfur_trioxide,sulfuric_acid,superheated_sodium,tin,uranium_hexafluoride,uranium_oxide,water_vapor,white,yellow}` | Part of 65 registered Mekanism chemicals (gases/slurries/pigments/infuse types). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `mekanism:{brine,chlorine,ethene,heavy_water,hydrofluoric_acid,hydrogen,hydrogen_chloride,lithium,nutritional_paste,oxygen,sodium,steam,sulfur_dioxide,sulfur_trioxide,sulfuric_acid,superheated_sodium,uranium_hexafluoride,uranium_oxide}` | 18 `block` entries. |
| Items (1) | `mekanism:{advanced_bin,advanced_chemical_tank,advanced_combining_factory,advanced_compressing_factory,advanced_control_circuit,advanced_crushing_factory,advanced_energy_cube,advanced_enriching_factory,advanced_fluid_tank,advanced_induction_cell,advanced_induction_provider,advanced_infusing_factory,advanced_injecting_factory,advanced_logistical_transporter,advanced_mechanical_pipe,advanced_pressurized_tube,advanced_purifying_factory,advanced_sawing_factory,advanced_smelting_factory,advanced_thermodynamic_conductor,advanced_tier_installer,advanced_universal_cable,alloy_atomic,alloy_infused,alloy_reinforced,antiprotonic_nucleosynthesizer,atomic_disassembler,basic_bin,basic_chemical_tank,basic_combining_factory,basic_compressing_factory,basic_control_circuit,basic_crushing_factory,basic_energy_cube,basic_enriching_factory,basic_fluid_tank,basic_induction_cell,basic_induction_provider,basic_infusing_factory,basic_injecting_factory,basic_logistical_transporter,basic_mechanical_pipe,basic_pressurized_tube,basic_purifying_factory,basic_sawing_factory,basic_smelting_factory,basic_thermodynamic_conductor,basic_tier_installer,basic_universal_cable,bio_fuel}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (2) | `mekanism:{block_bio_fuel,block_bronze,block_charcoal,block_fluorite,block_lead,block_osmium,block_raw_lead,block_raw_osmium,block_raw_tin,block_raw_uranium,block_refined_glowstone,block_refined_obsidian,block_salt,block_steel,block_tin,block_uranium,boiler_casing,boiler_valve,bounding_block,brine_bucket,canteen,cardboard_box,chargepad,chemical_crystallizer,chemical_dissolution_chamber,chemical_infuser,chemical_injection_chamber,chemical_oxidizer,chemical_washer,chlorine_bucket,clump_copper,clump_gold,clump_iron,clump_lead,clump_osmium,clump_tin,clump_uranium,combiner,configuration_card,configurator,crafting_formula,creative_bin,creative_chemical_tank,creative_energy_cube,creative_fluid_tank,crusher,crystal_copper,crystal_gold,crystal_iron,crystal_lead}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (3) | `mekanism:{crystal_osmium,crystal_tin,crystal_uranium,deepslate_fluorite_ore,deepslate_lead_ore,deepslate_osmium_ore,deepslate_silver_ore,deepslate_tin_ore,deepslate_uranium_ore,dictionary,digital_miner,dimensional_stabilizer,dirty_dust_copper,dirty_dust_gold,dirty_dust_iron,dirty_dust_lead,dirty_dust_osmium,dirty_dust_tin,dirty_dust_uranium,dirty_netherite_scrap,diversion_transporter,dosimeter,dust_bronze,dust_charcoal,dust_coal,dust_copper,dust_diamond,dust_emerald,dust_fluorite,dust_gold,dust_iron,dust_lapis_lazuli,dust_lead,dust_lithium,dust_netherite,dust_obsidian,dust_osmium,dust_quartz,dust_refined_obsidian,dust_steel,dust_sulfur,dust_tin,dust_uranium,dye_base,dynamic_tank,dynamic_valve,electric_bow,electric_pump,electrolytic_core,electrolytic_separator}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (4) | `mekanism:{elite_bin,elite_chemical_tank,elite_combining_factory,elite_compressing_factory,elite_control_circuit,elite_crushing_factory,elite_energy_cube,elite_enriching_factory,elite_fluid_tank,elite_induction_cell,elite_induction_provider,elite_infusing_factory,elite_injecting_factory,elite_logistical_transporter,elite_mechanical_pipe,elite_pressurized_tube,elite_purifying_factory,elite_sawing_factory,elite_smelting_factory,elite_thermodynamic_conductor,elite_tier_installer,elite_universal_cable,energized_smelter,energy_tablet,enriched_carbon,enriched_diamond,enriched_gold,enriched_iron,enriched_redstone,enriched_refined_obsidian,enriched_tin,enrichment_chamber,ethene_bucket,flamethrower,fluidic_plenisher,fluorite_gem,fluorite_ore,formulaic_assemblicator,free_runners,free_runners_armored,fuelwood_heater,gauge_dropper,geiger_counter,hazmat_boots,hazmat_gown,hazmat_mask,hazmat_pants,hdpe_elytra,hdpe_pellet,hdpe_rod}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (5) | `mekanism:{hdpe_sheet,hdpe_stick,heavy_water_bucket,hydrofluoric_acid_bucket,hydrogen_bucket,hydrogen_chloride_bucket,induction_casing,induction_port,industrial_alarm,ingot_bronze,ingot_lead,ingot_osmium,ingot_refined_glowstone,ingot_refined_obsidian,ingot_steel,ingot_tin,ingot_uranium,isotopic_centrifuge,jetpack,jetpack_armored,laser,laser_amplifier,laser_tractor_beam,lead_ore,lithium_bucket,logistical_sorter,meka_tool,mekasuit_bodyarmor,mekasuit_boots,mekasuit_helmet,mekasuit_pants,metallurgic_infuser,modification_station,module_attack_amplification_unit,module_base,module_blasting_unit,module_charge_distribution_unit,module_color_modulation_unit,module_dosimeter_unit,module_electrolytic_breathing_unit,module_elytra_unit,module_energy_unit,module_excavation_escalation_unit,module_farming_unit,module_fortune_unit,module_frost_walker_unit,module_geiger_unit,module_gravitational_modulating_unit,module_gyroscopic_stabilization_unit,module_hydraulic_propulsion_unit}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (6) | `mekanism:{module_hydrostatic_repulsor_unit,module_inhalation_purification_unit,module_jetpack_unit,module_laser_dissipation_unit,module_locomotive_boosting_unit,module_magnetic_attraction_unit,module_motorized_servo_unit,module_nutritional_injection_unit,module_radiation_shielding_unit,module_shearing_unit,module_silk_touch_unit,module_soul_surfer_unit,module_teleportation_unit,module_vein_mining_unit,module_vision_enhancement_unit,network_reader,nugget_bronze,nugget_lead,nugget_osmium,nugget_refined_glowstone,nugget_refined_obsidian,nugget_steel,nugget_tin,nugget_uranium,nutritional_liquifier,nutritional_paste_bucket,oredictionificator,osmium_compressor,osmium_ore,oxygen_bucket,painting_machine,pellet_antimatter,pellet_plutonium,pellet_polonium,personal_barrel,personal_chest,pigment_extractor,pigment_mixer,portable_qio_dashboard,portable_teleporter,precision_sawmill,pressure_disperser,pressurized_reaction_chamber,purification_chamber,qio_dashboard,qio_drive_array,qio_drive_base,qio_drive_hyper_dense,qio_drive_supermassive,qio_drive_time_dilating}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (7) | `mekanism:{qio_exporter,qio_importer,qio_redstone_adapter,quantum_entangloporter,radioactive_waste_barrel,raw_lead,raw_osmium,raw_tin,raw_uranium,reprocessed_fissile_fragment,resistive_heater,restrictive_transporter,robit,rotary_condensentrator,salt,sawdust,scuba_mask,scuba_tank,security_desk,seismic_reader,seismic_vibrator,shard_copper,shard_gold,shard_iron,shard_lead,shard_osmium,shard_tin,shard_uranium,silver_ore,sodium_bucket,solar_neutron_activator,sps_casing,sps_port,steam_bucket,steel_casing,structural_glass,substrate,sulfur_dioxide_bucket,sulfur_trioxide_bucket,sulfuric_acid_bucket,supercharged_coil,superheated_sodium_bucket,superheating_element,teleportation_core,teleporter,teleporter_frame,thermal_evaporation_block,thermal_evaporation_controller,thermal_evaporation_valve,tin_ore}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |
| Items (8) | `mekanism:{ultimate_bin,ultimate_chemical_tank,ultimate_combining_factory,ultimate_compressing_factory,ultimate_control_circuit,ultimate_crushing_factory,ultimate_energy_cube,ultimate_enriching_factory,ultimate_fluid_tank,ultimate_induction_cell,ultimate_induction_provider,ultimate_infusing_factory,ultimate_injecting_factory,ultimate_logistical_transporter,ultimate_mechanical_pipe,ultimate_pressurized_tube,ultimate_purifying_factory,ultimate_sawing_factory,ultimate_smelting_factory,ultimate_thermodynamic_conductor,ultimate_tier_installer,ultimate_universal_cable,upgrade_anchor,upgrade_chemical,upgrade_energy,upgrade_filter,upgrade_muffling,upgrade_speed,upgrade_stone_generator,uranium_hexafluoride_bucket,uranium_ore,uranium_oxide_bucket,yellow_cake_uranium}` | Part of 383 items/blocks/machines/cables/gear; full stats in `mekanism.tsv`. |

## Integrations

- **Pack scripts & quests:** `armageddon_gear_tags.js`, `fractured_realities_recipes.js`, `act3_orbital_frontier.snbt`, `fracture_mastery_cache.snbt`, AlmostUnified.
- **Addons in pack:** [mekanism-generators](mekanism-generators.md), [mekanism-elements](mekanism-elements.md), [mekanism-robit-workforce](mekanism-robit-workforce.md), Mekanism Curios, RS/Sophisticated/XNet/Create compat (`docs/mods/content.md:55`).

## Needs a runtime test

- Verify `Mekanism` radiation interaction with `theoreticalsciences`'s `shareRadiationWithOtherMods = true` and confirm Armageddon Tier 5 lock applies cleanly to `meka_tool` / `mekasuit_*`.

## Evidence

- Jar metadata: `Mekanism-1.21.1-10.7.20.86.jar` (0 mixins).
- Pack files: `pack/kubejs/server_scripts/{armageddon_gear_tags,fractured_realities_recipes}.js`, `pack/config/ftbquests/quests/{chapters/act3_orbital_frontier,reward_tables/fracture_mastery_cache}.snbt`.
- Configs: `.cache/mod-reference/server-config/Mekanism/*.toml`.
- Runtime data: `docs/mods/reference/data/mekanism.tsv`.
