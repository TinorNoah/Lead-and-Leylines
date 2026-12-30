+++
path = "mods/superb-warfare.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# [SBW] Superb Warfare

Superb Warfare (`superbwarfare`, `superbwarfare-0.8.9.2-hotfix-mc1.21.1-e0c2b27f.jar`, `both` sides) is the pack's third firearm system beside TaCZ and Vic's Point Blank, adding modern guns, weapon perks (43), explosives/mines, artillery, drones, turrets, ground vehicles, and aircraft. It registers 509 TSV IDs: 5 mob effects, 4 living entities, 88 `entity-other` vehicles/turrets/projectiles, 43 perks, 1 villager profession (`superbwarfare:armory`), and 368 items.

Required dependency: `simplebedrockmodel` (also bundled). Bundled JarJar libraries (7): `cloth-config`, `curios`, `flywheel`, `geckolib`, `ponder`, `rhino`, `simplebedrockmodel`. Includes 32 Patchouli manual files (`superb_warfare_manual`).

## In this pack

- **Vehicle Assembling Table gated (`pack/kubejs/server_scripts/fractured_realities_recipes.js:88-99`):** Replaces `superbwarfare:vehicle_assembling_table` with `lead_leylines:gated_sbw_vehicle_table` (Tier 5: `oritech:adamant_ingot`, `modern_industrialization:digital_circuit`, `#c:ingots/steel`, `mekanism:steel_casing`, `superbwarfare:cemented_carbide_ingot`). Also uses `cemented_carbide_ingot` in `kubejs:fracture_seal_doom` (line `493`) and `vehicle_assembling_table` at line `526`.
- **Atlas fix (`pack/global_packs/required_resources/lead-leylines-item-atlas-fixes/assets/superbwarfare/textures/item/lod/bocek.png`):** Downscales `2048×2048` LOD texture to `512` (`docs/mods/content.md:38`).
- **Quest:** `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt:88` tracks `superbwarfare:vehicle_assembling_table`.
- **Common config (`.cache/mod-reference/server-config/superbwarfare-common.toml`):** `respawn_reload = true`, `global_indication = true`, `respawn_auto_armor = true`.
- **Server config (`.cache/mod-reference/server-config/superbwarfare-server.toml`):**
  - **Spawns:** `spawn_senpai = false`, `spawn_steel_coil = false`, `spawn_mob_with_guns = false`.
  - **Projectiles & chunk loading:** `allow_projectile_destroy_blocks = false`, **`projectile_chunk_loading = true`**, `max_projectile_chunks_force_loaded = 256`, `max_projectile_chunks_loaded_each_tick = 32`, `projectile_chunk_age = 20`.
  - **Explosions:** **`explosion_destroy = true`**, `explosion_penetration_ratio = 15`, `extra_explosion_effect = true`, `friendly_mines = true` (C4: `300` dmg / radius `10`; M67: `120` / `6`; RGO: `90` / `5`; Claymore: `140` / `4`; EDD: `60` / `3`).
- **Empty `obtain` items (56 in TSV):** 24 ore/ingot/block/plate/powder items (unified/redundant metals), 22 perk items, 2 creative items (`creative_ammo_box`, `creative_vehicle_key`), 2 spawn eggs (`senpai`, `steel_coil`), and 6 special/internal items (`beast`, `crust`, `empty_gun`, `potion_mortar_shell`, `tactical_terminal`, `vehicle_gun`).

### Problems found

- **Projectile force-chunk-loading enabled:** `projectile_chunk_loading = true` allows up to `256` force-loaded chunks (`32`/tick) while munitions are in flight.
- **Destructive explosives enabled:** `explosion_destroy = true` with C4 radius `10` / `300` damage.
- **Dead legacy plural paths:** Ships `data/superbwarfare/loot_tables/grant_manual.json` and `data/create/tags/blocks/wrench_pickup.json` (ignored on NeoForge 1.21.1).
- **No Armageddon gear locks:** Firearms, armor, explosives, and vehicles are not tagged in `armageddon_gear_tags.js`.

## Technical behaviour

- **Mixins (`mixins.superbwarfare.json`, `JAVA_21`):** 17 common mixins and 25 client mixins.
- **Global Loot Modifiers (4):** `ancient_cpu_chest`, `common_chest`, `epic_chest`, `rare_chest` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).
- **Villager & Wandering Trader trades (`ModVillagers.kt`):** Registers `superbwarfare:armory` profession trades (`addCustomTrades`) and Wandering Trader offers (`addWandererTrade`).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Villager profession | `superbwarfare:armory` | Arms dealer villager profession (`ModVillagers`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entities | `superbwarfare:{dps_generator,senpai,steel_coil,target}` | `dps_generator`, `target` (range dummy), `senpai` (disabled spawn), `steel_coil` (disabled spawn). |
| Vehicles, turrets & ordnance (`entity-other`) | `superbwarfare:{a_10a,ac_130h,agm_65,ah_6,air_sheep,annihilator,bl_132,blu_43,bmp_2,bor_57,bradley,c4,cannon_shell,catapult_shuttle,claymore,drone,edd,fh_77bw,fim_92_missile,flare_decoy,grapeshot,gun_grenade,hand_grenade,happiest_ghast,hpj_11,igla_9k38_missile,j_16,javelin_missile,ju_87,kh_39,kirov,kv_16,laser_tower,lav_150,lav_25,lav_ad,m18_smoke_grenade,m_1a_2,medical_kit,medium_rocket,melon_bomb,mi_28,mk_42,mk_82,mk_84,mle_1934,mortar,mortar_shell,plz_05,prism_tank,prismatic_bolt,projectile,ptkm_1r,ptkm_projectile,rgo_grenade,rpg_rocket_standard,rpg_rocket_tbg,ru_3m14_missile,ru_9m100_missile,ru_9m336_missile,sc_250,sc_50,small_cannon_shell,small_rocket,smoke_decoy,sodayo_pick_up,sodayo_pick_up_hmg,sodayo_pick_up_rocket,sodayo_pick_up_tow,speedboat,super_star_projectile,swarm_drone,t_90a,taser_bullet,tiny_speedboat,tm_62,tom_6,tow,truck,turret_wreck,type_63,vehicle_assembling_table,waveforce_tower,wheel_chair,white_phosphorus_projectile,wire_guide_missile,yx_100,ztz_99a}` | 88 entities covering aircraft (`a_10a`, `ac_130h`, `ah_6`), armor (`bmp_2`, `bradley`, etc.), turrets, drones, mines, grenades, missiles, and shells; full list in `superb-warfare.tsv`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `superbwarfare:{burn,phosphorus_fire,shock,strike_protection,trauma}` | `burn`, `phosphorus_fire`, `shock`, `strike_protection`, `trauma`. |
| Gun perks | `superbwarfare:{ap_bullet,aqua_bullet,backpack_linked_magazine,battle_of_wits,beast_bullet,blade_bullet,brain_storm,cast_no_shadows,cupid_arrow,desperado,eager_edge,fair_means,field_doctor,firefly,fourth_times_charm,gutshot_straight,he_bullet,head_seeker,heal_clip,high_impact_reserves,incendiary_bullet,intelligent_chip,jhp_bullet,kill_clip,killing_tally,longer_wire,magnificent_howl,micro_missile,monster_hunter,one_two_punch,phase_penetrating_bullet,phosphorus_flame_bullet,poisonous_bullet,powerful_attraction,powerful_cooler,regeneration,riot_bullet,silver_bullet,subsistence,target_lock,turbo_charger,volt_overload,vorpal_weapon}` | 43 weapon perk definitions (ammo, reload, damage, utility perks). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Ammo, ordnance & explosives | `superbwarfare:{blu_43_mine,c4_bomb,claymore_mine,creative_ammo_box,extra_large_anti_ground_missile,flying_flare_ammo,hand_grenade,handgun_ammo,handgun_ammo_box,heavy_ammo,javelin_missile,large_anti_air_missile,large_anti_ground_missile,large_shell_ap,large_shell_cm,large_shell_gs,large_shell_he,large_shell_wp,lunge_mine,m18_smoke_grenade,medium_anti_air_missile,medium_anti_ground_missile,medium_shell_aa,medium_shell_ap,medium_shell_gs,medium_shell_he,mortar_barrel,mortar_base_plate,mortar_bipod,mortar_deployer,mortar_shell,mortar_shell_smoke,mortar_shell_wp,potion_mortar_shell,rgo_grenade,rifle_ammo,rifle_ammo_box,shotgun_ammo,shotgun_ammo_box,small_shell_aa,small_shell_ap,small_shell_gs,small_shell_he,sniper_ammo,sniper_ammo_box,vehicle_smoke_ammo}` | 46 items; full stats in `superb-warfare.tsv`. |
| Guns, vehicles, tools, armor & misc (1) | `superbwarfare:{aa_12,aircraft_catapult,ak_12,ak_47,ammo_box,ammo_perk_data_chip,ancient_cpu,ap_head,artillery_indicator,awm,barbed_wire,battery,beast,biogas_generator,blueprint_research_table,bocek,boost_research_module,cannon_core,catapult_controller,catapult_shuttle,cell,cemented_carbide_action,cemented_carbide_axe,cemented_carbide_barrel,cemented_carbide_hammer,cemented_carbide_hoe,cemented_carbide_pickaxe,cemented_carbide_shovel,cemented_carbide_spring,cemented_carbide_sword,cemented_carbide_trigger,charging_station,cm_head,common_material_pack,container,creative_charging_station,creative_superb_item_interface,creative_vehicle_key,crowbar,crust,crystal_action,crystal_barrel,crystal_spring,crystal_trigger,damage_perk_data_chip,data_chip_substrate,defuser,detonator,devotion,diamond_hammer}` | 197 items; full stats in `superb-warfare.tsv`. |
| Guns, vehicles, tools, armor & misc (2) | `superbwarfare:{directional_research_module,dog_tag,dps_generator_deployer,dragon_teeth,drone,edd,effective_research_module,electric_baton,empty_gun,empty_perk,engineering_plastic,enlargement_research_module,epic_material_pack,firing_parameters,fumo_25,functional_perk_data_chip,fusee,galena,ge_helmet_m_35,glock_17,glock_18,golden_hammer,grain,grenade_40mm,gs_head,hammer,handsome_goggles,he_head,heavy_armament_module,high_energy_explosives,hk_416,homemade_shotgun,hunting_rifle,iff,igla_9k38,insidious,iron_action,iron_barrel,iron_spring,iron_trigger,javelin,jump_pad,k_98,knife,large_aerial_bomb,large_battery_pack,large_motor,large_propeller,laser_unit,legendary_material_pack}` | 197 items; full stats in `superb-warfare.tsv`. |
| Guns, vehicles, tools, armor & misc (3) | `superbwarfare:{light_armament_module,lucky_container,m_1911,m_2_hb,m_4,m_60,m_79,m_870,m_98b,marlin,medical_kit,medium_aerial_bomb,medium_armament_module,medium_battery_pack,medium_rocket_ap,medium_rocket_cm,medium_rocket_he,military_shovel,minigun,missile_engine,mk_14,monitor,mosin_nagant,motor,mp_443,mp_5,netherite_action,netherite_barrel,netherite_hammer,netherite_spring,netherite_trigger,ntw_20,parachute,primer,propeller,ptkm_1r,qbz_191,qbz_95,ql_1031,rare_material_pack,reforging_table,repair_tool,rpg,rpg_rocket_standard,rpg_rocket_tbg,rpk,ru_chest_6b43,ru_helmet_6b47,sandbag,scheelite}` | 197 items; full stats in `superb-warfare.tsv`. |
| Guns, vehicles, tools, armor & misc (4) | `superbwarfare:{secondary_cataclysm,seeker,sentinel,shortcut_pack,skin_spray,sks,slime_covered_leather,small_aerial_bomb,small_battery_pack,small_container,small_rocket,steel_action,steel_barrel,steel_hammer,steel_pipe,steel_spring,steel_trigger,super_star_shooter,superb_item_interface,superb_material_pack,svd,swarm_drone,t_baton,tactical_terminal,target_deployer,taser,taser_electrode,thermal_imaging_goggles,tm_62,tow_bar,towline,trachelium,track,transcript,tungsten_rod,us_chest_iotv,us_helmet_pasgt,vector,vehicle_assembling_table,vehicle_damage_analyzer,vehicle_deployer,vehicle_gun,vehicle_key,vehicle_reset_kit,virtual_material_pack,wheel,wp_head}` | 197 items; full stats in `superb-warfare.tsv`. |
| Ores, ingots, plates & blueprints (1) | `superbwarfare:{aa_12_blueprint,ak_12_blueprint,ak_47_blueprint,annihilator_blueprint,armor_plate,awm_blueprint,bl_132_blueprint,bocek_blueprint,cemented_carbide_block,cemented_carbide_ingot,coal_iron_powder,coal_powder,common_blueprint_data_chip,copper_plate,deepslate_galena_ore,deepslate_scheelite_ore,deepslate_silver_ore,devotion_blueprint,epic_blueprint_data_chip,galena_ore,glock_17_blueprint,glock_18_blueprint,hk_416_blueprint,hpj_11_blueprint,hunting_rifle_blueprint,igla_9k38_blueprint,insidious_blueprint,iron_powder,javelin_blueprint,k_98_blueprint,lead_block,lead_ingot,legendary_blueprint_data_chip,m_1911_blueprint,m_2_hb_blueprint,m_4_blueprint,m_60_blueprint,m_79_blueprint,m_870_blueprint,m_98b_blueprint,marlin_blueprint,minigun_blueprint,mk_14_blueprint,mk_42_blueprint,mle_1934_blueprint,mosin_nagant_blueprint,mp_443_blueprint,mp_5_blueprint,ntw_20_blueprint,qbz_191_blueprint}` | 80 items; full stats in `superb-warfare.tsv`. |
| Ores, ingots, plates & blueprints (2) | `superbwarfare:{qbz_95_blueprint,ql_1031_blueprint,rare_blueprint_data_chip,raw_cemented_carbide_powder,raw_galena_block,raw_scheelite_block,raw_silver,raw_silver_block,rpg_blueprint,rpk_blueprint,scheelite_ore,secondary_cataclysm_blueprint,sentinel_blueprint,silver_block,silver_ingot,silver_ore,sks_blueprint,steel_block,steel_ingot,steel_plate,super_star_shooter_blueprint,superb_blueprint_data_chip,svd_blueprint,taser_blueprint,trachelium_blueprint,tungsten_block,tungsten_ingot,tungsten_powder,vector_blueprint,virtual_blueprint_data_chip}` | 80 items; full stats in `superb-warfare.tsv`. |
| Perk chips | `superbwarfare:{ap_bullet,aqua_bullet,backpack_linked_magazine,battle_of_wits,beast_bullet,blade_bullet,brain_storm,cast_no_shadows,cupid_arrow,desperado,eager_edge,fair_means,field_doctor,firefly,fourth_times_charm,gutshot_straight,he_bullet,head_seeker,heal_clip,high_impact_reserves,incendiary_bullet,intelligent_chip,jhp_bullet,kill_clip,killing_tally,longer_wire,magnificent_howl,micro_missile,monster_hunter,one_two_punch,phase_penetrating_bullet,phosphorus_flame_bullet,poisonous_bullet,powerful_attraction,powerful_cooler,regeneration,riot_bullet,silver_bullet,subsistence,target_lock,turbo_charger,volt_overload,vorpal_weapon}` | 43 items; full stats in `superb-warfare.tsv`. |
| Spawn eggs | `superbwarfare:{senpai_spawn_egg,steel_coil_spawn_egg}` | 2 items; full stats in `superb-warfare.tsv`. |

## Integrations

- **Bundled dependencies / related mods:** [curios](curios.md), [geckolib](geckolib.md), [create](create.md), [patchouli](patchouli.md).
- **Progression bridges:** [oritech](oritech.md), [mekanism](mekanism.md), [modern-industrialization](modern-industrialization.md) (used in gated Vehicle Assembling Table recipe).

## Needs a runtime test

- Monitor TPS impact of `projectile_chunk_loading = true` (`max_projectile_chunks_force_loaded = 256`) during sustained artillery/missile fire.
- Confirm `explosion_destroy = true` respects server claims for C4/grenades.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/superb-warfare/main/`: `init/ModVillagers.java:42,387`.
- Jar metadata & data: `superbwarfare-0.8.9.2-hotfix-mc1.21.1-e0c2b27f.jar` (`mixins.superbwarfare.json`, 4 GLM JSONs, legacy `data/superbwarfare/loot_tables/grant_manual.json` & `data/create/tags/blocks/wrench_pickup.json`).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:88-99,493,526`, `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt:88`, `lead-leylines-item-atlas-fixes/assets/superbwarfare/textures/item/lod/bocek.png`.
- Configs: `.cache/mod-reference/server-config/superbwarfare-{common,server}.toml`.
- Runtime data: `docs/mods/reference/data/superb-warfare.tsv` (509 rows).
