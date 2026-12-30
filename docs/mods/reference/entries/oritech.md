+++
path = "mods/oritech.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# oritech

Oritech (`oritech`, `oritech-neoforge-1.21.1-1.2.14.jar`, `both` sides) adds animated factory multiblocks, particle accelerators, reactors, black hole energy, a bedrock extractor, jetpacks, portable laser, and oil/ore processing running on shared Forge Energy. It adds 42 special blocks, 1 helper entity (`portal_entity`), and 288 items/blocks.

Required dependencies: `architectury`, `athena`, `geckolib`. Bundles `grandpower` (`3.0.2`).

## In this pack

- **No committed config override:** Uses defaults (`.cache/mod-reference/server-config/oritech-{common,startup}.toml`); `docs/mods/configs.md:54` notes `worldGeneration.easyFindFeatures = true` (surface oil fountains and boulders).
- **Ported Create compat datapack:** `pack/global_packs/required_data/lead-leylines-oritech-create-compat/` ships 18 Create recipes ported from Create Oritech Compat 1.0 (`docs/mods/configs.md:56`).
- **Fractured Realities & quests:**
  - `pack/kubejs/server_scripts/fractured_realities_recipes.js:25,39,42,94,113,322,431,436,493,539` uses `energite_ingot`, `adamant_ingot`, and `black_hole_block` (incl. `fracture_seal_doom`).
  - Quests: `act1_astral_shatter.snbt:105` (`black_hole_block`), `tech_nuclear_quantum.snbt:70` (`energite_ingot`).
- **AlmostUnified & perf:** Listed ahead of `reinhardtshbm` and `industrial_core` in `pack/config/almostunified/unification/materials.json` (`docs/mods/configs.md:58`). Invasive Optimizations fixes an Oritech hot path (`docs/mods/performance.md:68`).
- **Default config highlights:** `additiveAddons = true`, `layeredExtenders = false`, `machineFrameMaxLength = 64`, `worldGeneration.easyFindFeatures = true`, `portableLaserConfig.explosionStrength = 6` (`energyPerBoom = 100000`), `basicJetpack`/`exoJetpack`/`elytraJetpack`/`exoElytraJetpack` (`speed = 0.4/1.5/0.6/1.4`).

### Problems found

- **Direct vanilla loot table override:** Overrides `data/minecraft/loot_table/blocks/jungle_leaves.json` to add `oritech:banana` (instead of using a global loot modifier).
- **56 items show empty `obtain` in TSV:** AlmostUnified-unified metals/ores (`biosteel_ingot`, `nickel`, `platinum`, `uranium`, `electrum`, `steel`, `copper`/`gold`/`iron` dusts), 11 `resource_node_*` bedrock nodes, 12 `still_*_bucket` fluid buckets, `black_hole_block`, and `tainted_refinery_block`.
- **3 common + 3 client mixins:** `oritech.mixins.json` (`EntityLaserDropsMixin`, `EntityLaserDropsMixin$LivingEntityMixin`, `MachineControllerLifecycleMixin`, client `CapeLayerMixin`, `HumanoidModelMixin`) and `oritech_forge.mixins.json` (client `ExtendMachineRenderBounds`).

## Technical behaviour

- **Shared Forge Energy:** Bundles `grandpower` (`3.0.2`) for energy API compatibility across loaders.
- **Addon & machine frame system:** Machine cores scale with extenders (`machineFrameMaxLength = 64`); addon speed/efficiency/ultimate/chamber/burst multipliers live in `oritech-startup.toml`.
- **Oritech Things companion:** Adds tiered addon blocks (tiers 2–9; see `docs/mods/configs.md:55`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Helper (`entity-other`) | `oritech:portal_entity` | Portal helper entity. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `oritech:{addon_indicator_block,black_hole_inner,black_hole_middle,black_hole_outer,block_destroyer_head,block_fertilizer_head,block_placer_head,creative_tank_item_model,energy_pipe_connection,fluid_pipe_connection,frame_gantry_arm,framed_energy_pipe_connection,framed_fluid_pipe_connection,framed_item_pipe_connection,framed_superconductor_connection,hangar_door_helper,item_pipe_connection,machine_core_hidden,pump_trunk_block,quarry_beam_ring,reactor_cold_indicator_block,reactor_explosion_large,reactor_explosion_medium,reactor_explosion_small,reactor_hot_indicator_block,reactor_medium_indicator_block,still_biofuel_block,still_diesel_block,still_fuel_block,still_heavy_oil_block,still_mineral_slurry_block,still_naphtha_block,still_oil_block,still_sheol_fire_block,still_silicon_wash_block,still_steam_block,still_strange_matter_block,still_sulfuric_acid_block,superconductor_connection,tank_item_model,tech_door_hinge,transparent_item_pipe_connection}` | 42 `block` entries. |
| Items (1) | `oritech:{accelerator_controller,accelerator_motor,accelerator_ring,accelerator_sensor,adamant_block,adamant_dust,adamant_ingot,advanced_augment_station,advanced_battery,advanced_computing_engine,arcane_augment_station,assembler_block,atomic_forge_block,augment_application_block,banana,basic_battery,basic_generator_block,big_solar_panel_block,bio_generator_block,biomass,biomass_block,biosteel_block,biosteel_dust,biosteel_ingot,black_hole_block,camo_paint,capacitor_addon_extender,carbon_fibre_strands,carbon_plating_block,carbon_plating_pressure_plate,carbon_plating_slab,carbon_plating_stairs,ceiling_light,ceiling_light_hanging,centrifuge_block,chainsaw,charger_block,clay_catalyst_beads,coal_dust,cooler_block,copper_clump,copper_dust,copper_gem,copper_nugget,creative_storage_block,creative_tank_block,crop_filter_addon,deep_drill_block}` | Part of 288 items/blocks/machines/tools/buckets; full stats in `oritech.tsv`. |
| Items (2) | `oritech:{deepslate_nickel_ore,deepslate_platinum_ore,deepslate_uranium_ore,destroyer_block,diamond_paint,drone_port_block,dubios_container,duratium_block,duratium_dust,duratium_ingot,electric_mace,electrum_block,electrum_dust,electrum_ingot,enchanter_block,enchantment_catalyst_block,enderic_compound,enderic_lens,endstone_platinum_ore,energite_block,energite_dust,energite_ingot,energy_pipe,energy_pipe_duct_block,exo_boots,exo_chestplate,exo_helmet,exo_jetpack,exo_leggings,fertilizer_block,fluid_pipe,fluid_pipe_duct_block,flux_gate,fluxite,fluxite_block,fluxite_paint,foundry_block,fragment_forge_block,framed_energy_pipe,framed_fluid_pipe,framed_item_pipe,framed_superconductor,fuel_generator_block,gold_clump,gold_dust,gold_gem,hand_drill,hangar_door}` | Part of 288 items/blocks/machines/tools/buckets; full stats in `oritech.tsv`. |
| Items (3) | `oritech:{heisenberg_compensator,industrial_glass_block,industrial_paint,ion_thruster,iron_clump,iron_dust,iron_gem,iron_plating_block,iron_plating_pressure_plate,iron_plating_slab,iron_plating_stairs,item_filter_block,item_pipe,item_pipe_duct_block,jetpack,jetpack_elytra,jetpack_exo_elytra,large_storage_block,laser_arm_block,lava_generator_block,low_yield_nuke,machine_acceptor_addon,machine_burst_addon,machine_capacitor_addon,machine_combi_addon,machine_core_1,machine_core_2,machine_core_3,machine_core_4,machine_core_5,machine_core_6,machine_core_7,machine_efficiency_addon,machine_extender,machine_fluid_addon,machine_frame_block,machine_hunter_addon,machine_inventory_proxy_addon,machine_plating_block,machine_plating_pressure_plate,machine_plating_slab,machine_plating_stairs,machine_processing_addon,machine_redstone_addon,machine_silk_touch_addon,machine_speed_addon,machine_ultimate_addon,machine_yield_addon}` | Part of 288 items/blocks/machines/tools/buckets; full stats in `oritech.tsv`. |
| Items (4) | `oritech:{magnetic_coil,metal_beam_block,metal_girder_block,motor,netherite_paint,nickel_block,nickel_clump,nickel_dust,nickel_gem,nickel_ingot,nickel_nugget,nickel_ore,nickel_plating_block,nickel_plating_pressure_plate,nickel_plating_slab,nickel_plating_stairs,nuke,orange_paint,overcharged_crystal,packed_wheat,particle_collector_block,pipe_booster_block,placer_block,plastic_block,plastic_sheet,platinum_block,platinum_clump,platinum_dust,platinum_gem,platinum_ingot,platinum_nugget,plutonium_dust,plutonium_pellet,polymer_resin,portable_laser,power_pole_block,powered_furnace_block,processing_unit,prometheum_ingot,promethium_axe,promethium_pickaxe,pulverizer_block,pump_block,quarry_addon,quartz_dust,raw_biopolymer,raw_nickel,raw_nickel_block}` | Part of 288 items/blocks/machines/tools/buckets; full stats in `oritech.tsv`. |
| Items (5) | `oritech:{raw_platinum,raw_platinum_block,raw_silicon,raw_uranium,raw_uranium_block,reactor_absorber_port,reactor_condenser,reactor_controller,reactor_double_rod,reactor_energy_port,reactor_fuel_port,reactor_heat_pipe,reactor_quad_rod,reactor_redstone_port,reactor_reflector,reactor_rod,reactor_vent,reactor_wall,redstone_paint,refinery_block,refinery_module_block,reinforced_carbon_sheet,resource_node_coal,resource_node_copper,resource_node_diamond,resource_node_emerald,resource_node_gold,resource_node_iron,resource_node_lapis,resource_node_nickel,resource_node_platinum,resource_node_redstone,resource_node_uranium,sculk_paint,shrinker_block,silicon,silicon_block,silicon_wafer,simple_augment_station,small_copper_clump,small_copper_dust,small_gold_clump,small_gold_dust,small_iron_clump,small_iron_dust,small_nickel_clump,small_nickel_dust,small_platinum_clump}` | Part of 288 items/blocks/machines/tools/buckets; full stats in `oritech.tsv`. |
| Items (6) | `oritech:{small_platinum_dust,small_plutonium_dust,small_plutonium_pellet,small_storage_block,small_tank_block,small_uranium_dust,small_uranium_pellet,solid_biofuel,spawner_cage_block,spawner_controller_block,steam_boiler_addon,steam_engine_block,steel_block,steel_dust,steel_ingot,still_biofuel_bucket,still_diesel_bucket,still_fuel_bucket,still_heavy_oil_bucket,still_mineral_slurry_bucket,still_naphtha_bucket,still_oil_bucket,still_sheol_fire_bucket,still_silicon_wash_bucket,still_steam_bucket,still_strange_matter_bucket,still_sulfuric_acid_bucket,super_ai_chip,superconductor,superconductor_duct_block,tainted_refinery_block,target_designator,tech_button,tech_door,tech_lever,transparent_item_pipe,treefeller_block,unholy_intelligence,unstable_container,uranium_crystal,uranium_dust,uranium_dust_block,uranium_gem,uranium_pellet,weed_killer,white_paint,wither_crop_block,wrench}` | Part of 288 items/blocks/machines/tools/buckets; full stats in `oritech.tsv`. |

## Integrations

- **Dependencies:** `architectury`, `athena`, `geckolib`; bundles `grandpower`.
- **Pack datapack/scripts/quests:** `lead-leylines-oritech-create-compat` (18 recipes), `fractured_realities_recipes.js`, `act1_astral_shatter.snbt`, `tech_nuclear_quantum.snbt`.
- **Unification & optimization:** `pack/config/almostunified/unification/materials.json`, Invasive Optimizations (`docs/mods/performance.md:68`).

## Needs a runtime test

- Confirm `jungle_leaves.json` override does not conflict with other mods that drop items from jungle leaves (e.g., Farmer's Delight / forestry/flora mods).

## Evidence

- Jar metadata & data: `oritech-neoforge-1.21.1-1.2.14.jar` (`oritech.mixins.json`, `oritech_forge.mixins.json`, `data/minecraft/loot_table/blocks/jungle_leaves.json`).
- Pack files: `pack/global_packs/required_data/lead-leylines-oritech-create-compat/` (18 recipes), `pack/kubejs/server_scripts/fractured_realities_recipes.js`, `pack/config/ftbquests/quests/chapters/{act1_astral_shatter,tech_nuclear_quantum}.snbt`.
- Configs: `.cache/mod-reference/server-config/oritech-{common,startup}.toml`.
- Runtime data: `docs/mods/reference/data/oritech.tsv`.
