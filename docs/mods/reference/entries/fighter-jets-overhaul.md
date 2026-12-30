+++
path = "mods/fighter-jets-overhaul.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# SKY ACES

SKY ACES (`f22raptor`, `f22raptor-neoforge-1.21.1-1.69.0.jar`, `both` sides) adds fighter jets, WWII warbirds, helicopters, warships, submarines, walkable vehicle interiors (`f22raptor:interiors`), air refueling, ground/air defense turrets (`ciws`, `patriot_launcher`), a military airbase, missions, and dogfights. It registers 417 TSV IDs: 1 block (`interior_station`), 1 dimension (`f22raptor:interiors`), 56 `entity-other` vehicles/turrets/munitions, and 359 items.

No required dependencies.

## In this pack

- **First-join airbase disabled (`pack/config/f22raptor-server.toml`):** Sets `generateAirbase = false` to avoid a ~174 s first-join `AirbaseSpawner.surveyStep` server stall and free spawn Patriot/CIWS turrets (`docs/mods/configs.md:27`, `docs/mods/rules.md:69`).
- **Custom Deployable Military Airbase (`kubejs:deployable_airbase`):**
  - `pack/kubejs/startup_scripts/deployable_airbase.js`: registers `kubejs:deployable_airbase` using the `f22raptor:item/portable_hangar` model.
  - `pack/global_packs/required_data/lead-leylines-compat-recipes/data/f22raptor/recipe/deployable_airbase.json`: crafted in `aircraft_assembly` from `command_console`, `radar_antenna`, 2× `patriot_launcher`, 2× `ciws`, `fuel_truck`, 2× `munitions_loader`, 4× `modern_industrialization:quantum_circuit`, and 1× `minecraft:nether_star`.
  - `pack/kubejs/server_scripts/deployable_airbase.js`: right-clicking in the Overworld checks `CarrierConstruction.isBuilding(level)`, executes `/f22raptor airbase` at permission level 2, adds a 40-tick cooldown, and consumes the item (unless creative).
- **Progression recipe:** `pack/kubejs/server_scripts/fractured_realities_recipes.js:527` uses `f22raptor:portable_hangar`.
- **Key server config (`pack/config/f22raptor-server.toml`):**
  - **Flight & preloading:** `maxSpeed = 2.7`, `afterburnerMaxSpeed = 4.0`, `supersonicSpeed = 3.2`, `landingModeMaxSpeed = 1.35`, **`chunkPreloadSeconds = 3.0`**, `allowPersonalFlightStyles = true`, `weatherEffects = true`.
  - **Damage, raids & explosives:** `maxIntegrity = 200.0`, **`catastrophicExplosionBreaksBlocks = true`** (`power = 6.0`, `catastrophicExplosionFire = true`), **`missileImpactBreaksBlocks = true`**, **`baseRaids = true`**, `cannonDamage = 7.0`, `basicMissileDamage = 30.0` (radius `3.0`), `advancedMissileDamage = 45.0` (radius `4.0`), `torpedoDamage = 80.0` (radius `5.0`).
  - **Fuel:** `fuelCapacity = 12000.0`, `fuelPerItem = 3000.0`, `afterburnerMultiplier = 4.5`.
- **Empty `obtain` items (2 in TSV):**
  - `f22raptor:fuel_nozzle`: placed directly into the player's hand by `FuelPumpBlockEntity.java:56-59` when refueling.
  - `f22raptor:su27_flanker`: hostile enemy jet spawned in Java by `TacticalRadioBlockEntity.java:191` (`AircraftEntity.createHostile`).

### Problems found

- **Destructive munitions & wrecks enabled:** `catastrophicExplosionBreaksBlocks = true`, `catastrophicExplosionFire = true`, `missileImpactBreaksBlocks = true`, and `baseRaids = true`.
- **Unlisted dimension:** `f22raptor:interiors` (walkable interiors) is not listed in `dimension_locks_and_collisions.js`.
- **Flight-path chunk preloading:** `chunkPreloadSeconds = 3.0` priority-loads/generates chunks ahead of fast piloted aircraft.
- **No Armageddon gear locks:** Aircraft, warships, and munitions are not gated in `armageddon_gear_tags.js`.

## Technical behaviour

- **Mixins (`f22raptor.mixins.json`, `JAVA_21`):** 2 common mixins (`ServerGamePacketListenerImplMixin`, `TrackedEntityMixin`) and 1 client mixin (`MinecraftGlowMixin`). Because SKY ACES owns the vehicle-speed packet patch, `too-fast`'s matching patch is a `require = 0` no-op (`docs/mods/utility.md:73`).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Dimension | `f22raptor:interiors` | Walkable interiors dimension for large aircraft/ships (`interior_station` block). Not listed in `dimension_locks_and_collisions.js`. |

## Weapons and vehicles

| Group | IDs | Notes |
| --- | --- | --- |
| Vehicles, turrets & munitions (`entity-other`) | `f22raptor:{a10_warthog,a6m_zero,ah64_apache,aircraft_factory_line,arleigh_burke,av8b_harrier,b2_spirit,bf109,c130_hercules,cannon_round,ch47_chinook,ciws,command_console,e2_hawkeye,ejection_seat,eurofighter_typhoon,f14_tomcat,f15e_strike_eagle,f16_fighting_falcon,f18_super_hornet,f22_raptor,f2_viper_zero,f35_lightning,f35b_lightning,flare,fuel_truck,gato_submarine,heavy_hangar_line,i201_submarine,j20_dragon,jas39_gripen,kc135_tanker,mig29_fulcrum,mirage_2000,missile,mq9_reaper,munitions_loader,nimitz_carrier,p51_mustang,patriot_launcher,radar_antenna,rafale,ship_radar,shipyard_line,spitfire,sr71_blackbird,su27_flanker,su30_sm,su57_felon,supply_crate,t_class_submarine,type_vii_uboat,uh60_black_hawk,v22_osprey,warbird_workshop_line,yak3}` | 56 entities: fighters, bombers, warbirds, helicopters, warships, Patriot/CIWS turrets, ejection seats, cannon rounds, missiles, and torpedoes. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Interior Station block | `f22raptor:interior_station` | Interactive station inside walkable vehicle interiors. |
| Aircraft, parts, munitions & tools (1) | `f22raptor:{a10_warthog,a6m_zero,aa_searchlight,ah64_apache,air_compressor,aircraft_assembly_table,aircraft_chalkboard,aircraft_factory,airdrop_beacon,airframe_panel,airshow_billboard,ammo_crate_stack,ammo_crates,anemometer,anemometer_mast,antenna_mast,anti_g_suit,approach_light,apron_bollard,arcade_cabinet,arleigh_burke,armament_table,armory_counter,arresting_gear,arresting_hook,arresting_wire,assembly_conveyor,atc_console,atc_desk,av8b_harrier,avionics_module,b2_spirit,baggage_carousel,baggage_cart,barometer_panel,bf109,blast_fence,bleacher_bench,boarding_ladder,bomb,bomb_cart,bomb_stack,briefing_board,briefing_lectern,buffet_counter,bunting_pole,c130_hercules,c4_charge,cake_display,camo_net_post,camo_netting,camp_cot,camp_stove,cannon_ammo,cargo_container}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |
| Aircraft, parts, munitions & tools (2) | `f22raptor:{cargo_net_pile,cargo_scale,carrier_deck,catapult_track,ch47_chinook,check_in_desk,chock_and_cones,chute_drying_rack,chute_locker,chute_packing_table,ciws,classroom_desk,coffee_counter,coffee_kiosk,coffee_urn,command_console,comms_console,crash_axe_board,crew_bench,crew_bunk,crew_contract,crew_fridge,crypto_terminal,dart_board_stand,dartboard,de_icing_wand,deck_line_red,deck_line_white,deck_line_yellow,deck_tractor,deicing_cart,departure_board,deployable_carrier,depth_charge,detonator,dining_chair,drop_tank,drop_tank_cradle,dumbbell_rack,duty_free_shelf,e2_hawkeye,ecm_pod,ejection_seat,ejection_seat_display,elevator_control,elevator_platform,engine_stand,eurofighter_typhoon,extinguisher_stand,f14_tomcat,f15e_strike_eagle,f16_fighting_falcon,f18_super_hornet,f22_raptor,f2_viper_zero}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |
| Aircraft, parts, munitions & tools (3) | `f22raptor:{f35_lightning,f35b_lightning,field_generator,field_phone,field_stretcher,field_tent,fire_bell,fire_control_console,fire_extinguisher,fire_extinguisher_cart,fire_hydrant,flag_stand,flak_battery,flare_cartridge,flight_helmet,flight_simulator,flight_strip_board,floodlight_tower,fly_by_wire_computer,foam_tank,fod_bin,fod_sweeper,foot_locker,forecast_board,forklift_pallet,fpv_drone,fuel_bowser_hose,fuel_drums,fuel_nozzle,fuel_pump,fuel_refinery,fuel_truck,g_suit_rack,gate_podium,gate_sign,gato_submarine,globe_stand,ground_control_terminal,gym_bench,gym_mat_stack,harm,harness_bench,hazard_stripe_block,headset_hook,headset_rack,heavy_hangar,hellfire,helmet_shelf,hose_cabinet,hose_reel,hull_plate,hydraulic_jack,hydraulic_mule,i201_submarine,info_kiosk}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |
| Aircraft, parts, munitions & tools (4) | `f22raptor:{ir_missile,j20_dragon,jas39_gripen,jerry_cans,jerrycan_rack,jersey_barrier,jet_blast_deflector,jet_engine,jet_fuel,jet_fuel_pump,jhmcs_helmet,jump_light,kc135_tanker,kettlebell_rack,kevlar_shelf,kill_board,landing_lens,laser_bomb,laser_designator,laundry_cart,life_raft_pack,locker_bench,loudspeaker_pole,lounge_sofa,luggage_trolley,magazine_crate,maintenance_kit,maintenance_logbook,manpads_rack,map_table,marine_diesel,marker_smoke,marshaller_stand,mechanic_tool_cart,medical_cabinet,mess_table,mig29_fulcrum,mirage_2000,missile_crate,missile_rack,mobile_airstairs,model_jet_stand,model_plane_stand,mq9_reaper,munitions_loader,nav_globe,nav_kit,naval_landing_gear,nimitz_carrier,nitrogen_cart,officers_dining_table,oil_drum_pair,oxygen_bottle_rack,oxygen_bottles,p51_mustang}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |
| Aircraft, parts, munitions & tools (5) | `f22raptor:{packed_chute_rack,paint_kit,pallet_stack,parachute_rack,parts_shelf,patriot_launcher,pilot_lockers,pilot_manual,pilot_radio,pilot_ready_bench,pinball_machine,ping_pong_table,piston_engine,plotting_table,pool_table,popcorn_cart,portable_hangar,power_cart,preflight_checklist,pressure_suit,propeller,propeller_display,punching_bag,pyrotechnic_compound,radar_antenna,radar_console,radar_dish,radar_dish_mast,radar_dome_model,radar_jammer,radar_missile,radar_plot_table,radar_scope_console,radio_rack,rafale,rain_gauge,ration_crates,rbf_stand,rec_couch,red_alert_lamp,repair_wrench,reserve_chute_crate,rifle_rack,rocket,rope_barrier,rotor_blade_rack,rowing_machine,runway_edge_light,runway_floodlight,runway_light,runway_repair_kit,runway_sign,runway_sign_board,runway_threshold_light,sam_site}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |
| Aircraft, parts, munitions & tools (6) | `f22raptor:{sand_buckets,sandbag_wall,sandbags,sat_dish,sat_uplink,searchlight,security_scanner,ship_radar,shipyard,sidearm_case,signal_flag_rack,signal_flare,signal_light_gun,sim_cockpit,smoke_canister_rack,snack_machine,sonar_array,sonobuoy,souvenir_stand,spitfire,spotting_scope,squadron_flag,sr71_blackbird,static_line_board,status_board,stealth_plate,steam_catapult,stinger,su27_flanker,su30_sm,su57_felon,supply_pallet,survival_kit,survival_suit,t_class_submarine,tactical_radio,taxiway_sign,teleprinter,teletype,terminal_planter,terminal_seats,ticket_booth,tie_down_chains,tire_stack,tool_cart,tool_chest,tool_pegboard,torpedo,tow_bar,tower_binoculars,tower_chair,tower_radar_scope,tower_wind_vane,traffic_cone,treadmill}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |
| Aircraft, parts, munitions & tools (7) | `f22raptor:{trophy_cabinet,trophy_case,turnout_gear_rack,type_vii_uboat,uh60_black_hawk,uld_container,v22_osprey,variable_sweep_wing,vending_machine,vest_stand,warbird_workshop,warning_beacon,water_bomber,water_cooler,weapons_loader,weather_balloon_crate,weather_station,weight_bench,wheel_chock_rack,wheel_chocks,windsock,windsock_pole,wine_cabinet,wing_jack,wing_portrait,workbench_vice,workshop_lamp,yak3,zulu_clock_stand}` | 359 items; full stats in `fighter-jets-overhaul.tsv`. |

## Integrations

- **Pack scripts & recipes:** [kubejs](kubejs.md) (`deployable_airbase`), [modern-industrialization](modern-industrialization.md) (`quantum_circuit` in `deployable_airbase.json`).
- **Mixin interaction:** [too-fast](too-fast.md) (`require = 0` no-op vehicle-constant patch).

## Needs a runtime test

- Confirm `catastrophicExplosionBreaksBlocks = true` and `missileImpactBreaksBlocks = true` behave appropriately near claims/bases.
- Confirm `kubejs:deployable_airbase` spawns the airbase cleanly in multiplayer without stalling the server thread.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/fighter-jets-overhaul/main/`: `block/entity/FuelPumpBlockEntity.java:56-59`, `block/entity/TacticalRadioBlockEntity.java:191`.
- Jar metadata: `f22raptor-neoforge-1.21.1-1.69.0.jar` (`f22raptor.mixins.json`).
- Pack files: `pack/config/f22raptor-server.toml`, `pack/kubejs/{startup_scripts,server_scripts}/deployable_airbase.js`, `pack/global_packs/required_data/lead-leylines-compat-recipes/data/f22raptor/recipe/deployable_airbase.json`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:527`.
- Runtime data: `docs/mods/reference/data/fighter-jets-overhaul.tsv` (417 rows).
