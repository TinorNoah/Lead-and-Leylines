+++
path = "mods/the-twilight-forest.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# the-twilight-forest

The Twilight Forest (`twilightforest`, `twilightforest-1.21.1-4.8.3345-universal.jar`, `both` sides) adds the Twilight Forest dimension (`twilightforest:twilight_forest`), 22 biomes, 21 progression structures, 59 living entities (7 main bosses + Questing Ram + giants), 4 enchantments, 1 effect (`twilightforest:frosted`), 128 special block states, 660 items/blocks, the Uncrafting Table, and Magic Tree cores.

Required dependencies: none. Uses bundled `s.tf-asm-4.8.3345` (`TFCoreMod.java`, 31 ASM transformers) instead of standard Mixin JSONs. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **Dimension lock (`pack/kubejs/server_scripts/dimension_locks_and_collisions.js:9`):** `twilightforest:twilight_forest` requires `armageddon_mod:the_emerald_keeper`.
- **Armageddon gear locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js:21-45`):**
  - Iron/mid tier: `ironwood_{sword,pickaxe,axe,shovel,hoe}`, `steeleaf_{sword,pickaxe,axe,shovel,hoe}`, `knightmetal_{sword,pickaxe,axe}`, and `{ironwood,steeleaf,knightmetal}_{helmet,chestplate,leggings,boots}`.
  - Diamond tier: `fiery_{sword,pickaxe}` and `{fiery,phantom,yeti,arctic}_{helmet,chestplate,leggings,boots}`.
- **Cross-mod recipes (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):** Uses `twilightforest:lich_trophy` (`builder_stone`, line 277) and `twilightforest:fiery_ingot` (line 295 & `fracture_seal_emerald`, line 488).
- **Quests (`pack/config/ftbquests/quests/chapters/act1_verdant_veil.snbt:32,61`):** Tasks for entering `twilightforest:twilight_forest` and collecting `twilightforest:lich_trophy`.
- **Pack datapacks & UI:**
  - `lead-leylines-compat-recipes/data/fctf/recipe/` adds 50 wood/stripping/planks compat recipes.
  - `lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json` maps `block_and_chain` and `cube_of_annihilation` to `apotheosis:bow`.
  - `pack/config/tooltipoverhaul/custom_frames.json:1171` defines `ll_ns_twilightforest`.
- **Default server config (`.cache/mod-reference/server-config/twilightforest-common.toml`):** `bossesSpawnDropChests = true`, `casketUUIDLocking = false`, `multiplayerFightAdjuster = "NONE"`, `disableUncrafting = false`, `disableUncraftingTable = false`, `uncraftingXpCostMultiplier = 1.0`, `disableUncraftingRecipes = ["twilightforest:giant_log_to_oak_planks"]`, `timeCoreRange = transformationCoreRange = miningCoreRange = sortingCoreRange = 16`, `parryNonTwilightAttacks = false`, `shieldParryTicksArrow = 40`.
- **AttributeFix & Cristel Lib:** `.cache/mod-reference/server-config/attributefix/twilightforest/{clone_count,max_shield_strength,minion_count}.json` and `.cache/mod-reference/server-config/cristellib/twilightforest/{structure_toggle_config,structure_placement_config}.json5`.

### Problems found

- **Uncrafting Table enabled by default:** `disableUncrafting = false` and `disableUncraftingTable = false` with only `twilightforest:giant_log_to_oak_planks` blacklisted — players can reverse most shaped recipes for XP across the entire pack.
- **31 ASM transformers (`nested-s.tf-asm-4.8.3345`):** Coremod patches rendering, armor/elytra visibility, beardifiers, chunk status, rain checks, structure loading, damage sources, pathfinding, water sprint/walk, slime bounce, and book naming.
- **Uncapped / un-locked utility artifacts:** `block_and_chain` and `cube_of_annihilation` are not in `armageddon_gear_tags.js`.

## Technical behaviour

- **Boss progression & loot chests:** Bosses spawn their drops in a chest at their spawn point (`bossesSpawnDropChests = true`), except Knight Phantoms. Defeating bosses unlocks Twilight biome barriers (`twilightforest:twilight` advancement progression).
- **Dead coral recipes (`data/minecraft/recipe/`):** 15 recipes add dead coral/block/fan conversions under `minecraft:` — no vanilla overrides.
- **Magic Trees:** Timewood, Transformation, Minewood, and Sortingwood cores each operate within radius `16`.
- **Shield parrying:** `40`-tick parry window for Twilight projectiles (`parryNonTwilightAttacks = false`).
- **Travellers' Backpack / compat:** Registers 24 `travellers-modifier` entries in `the-twilight-forest.tsv`.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Twilight Forest | `twilightforest:twilight_forest` | Dimension | Locked behind `armageddon_mod:the_emerald_keeper`. NoiseBasedChunkGenerator (dd3b9e3)     preset     = none     noise      = twilightforest:twilight_noise_gen     features   = minecraft(107), twilightforest(531), apotheosis(132), netherite_tweaks_luna(176) |
| Biomes (1) | `twilightforest:{clearing,dark_forest,dark_forest_center,dense_forest,dense_mushroom_forest,enchanted_forest,final_plateau,fire_swamp,firefly_forest,forest,glacier,highlands,highlands_underground,lake}` | 22 biomes | Inside `twilightforest:twilight_forest`. |
| Biomes (2) | `twilightforest:{mushroom_forest,oak_savannah,snowy_forest,spooky_forest,stream,swamp,thornlands,underground}` | 22 biomes | Inside `twilightforest:twilight_forest`. |
| Aurora Palace | `twilightforest:aurora_palace` | twilightforest:aurora_palace, surface_structures | aurora_palace spacing ?/?; 1 biomes: glacier |
| Camp | `twilightforest:camp` | twilightforest:camp, surface_structures | camp spacing 36/28; 5 biomes: clearing, firefly_forest, forest (+2) |
| Dark Tower | `twilightforest:dark_tower` | twilightforest:dark_tower, surface_structures | dark_tower spacing ?/?; 1 biomes: dark_forest_center |
| Fallen Trunk | `twilightforest:fallen_trunk` | twilightforest:fallen_trunk, surface_structures | fallen_trunk spacing 14/10; 8 biomes: dense_forest, dense_mushroom_forest, enchanted_fores... |
| Final Castle | `twilightforest:final_castle` | twilightforest:final_castle, surface_structures | final_castle spacing ?/?; 1 biomes: final_plateau |
| Giant House | `twilightforest:giant_house` | twilightforest:giant_house, top_layer_modification | giant_house spacing ?/?; 1 biomes: highlands |
| Hedge Maze | `twilightforest:hedge_maze` | twilightforest:hedge_maze, surface_structures | hedge_maze spacing ?/?; 8 biomes: clearing, dense_forest, dense_mushroom_forest (+5) |
| Hollow Tree | `twilightforest:hollow_tree` | twilightforest:hollow_tree, surface_structures | hollow_tree spacing 14/10; 8 biomes: dense_forest, dense_mushroom_forest, enchanted_forest... |
| Hydra Lair | `twilightforest:hydra_lair` | twilightforest:hydra_lair, surface_structures | hydra_lair spacing ?/?; 1 biomes: fire_swamp |
| Knight Stronghold | `twilightforest:knight_stronghold` | twilightforest:knight_stronghold, underground_structures | knight_stronghold spacing ?/?; 1 biomes: dark_forest |
| Labyrinth | `twilightforest:labyrinth` | twilightforest:labyrinth, underground_structures | labyrinth spacing ?/?; 1 biomes: swamp |
| Large Hollow Hill | `twilightforest:large_hollow_hill` | twilightforest:hollow_hill, surface_structures | large_hollow_hill spacing ?/?; 8 biomes: clearing, dense_forest, dense_mushroom_forest (+5... |
| Lich Tower | `twilightforest:lich_tower` | twilightforest:lich_tower, surface_structures | lich_tower spacing ?/?; 8 biomes: clearing, dense_forest, dense_mushroom_forest (+5) |
| Medium Hollow Hill | `twilightforest:medium_hollow_hill` | twilightforest:hollow_hill, surface_structures | medium_hollow_hill spacing ?/?; 8 biomes: clearing, dense_forest, dense_mushroom_forest (+... |
| Mushroom Tower | `twilightforest:mushroom_tower` | twilightforest:mushroom_tower, surface_structures | in no structure set; 1 biomes: dense_mushroom_forest |
| Naga Courtyard | `twilightforest:naga_courtyard` | twilightforest:naga_courtyard, surface_structures | naga_courtyard spacing ?/?; 8 biomes: clearing, dense_forest, dense_mushroom_forest (+5) |
| Quest Grove | `twilightforest:quest_grove` | twilightforest:quest_grove, surface_structures | quest_grove spacing ?/?; 1 biomes: enchanted_forest |
| Small Hollow Hill | `twilightforest:small_hollow_hill` | twilightforest:hollow_hill, surface_structures | small_hollow_hill spacing ?/?; 8 biomes: clearing, dense_forest, dense_mushroom_forest (+5... |
| Swamp Hollow Tree | `twilightforest:swamp_hollow_tree` | twilightforest:hollow_tree, surface_structures | hollow_tree spacing 14/10; 1 biomes: swamp |
| Troll Cave | `twilightforest:troll_cave` | twilightforest:troll_cave, underground_structures | troll_cave spacing ?/?; 1 biomes: highlands |
| Yeti Cave | `twilightforest:yeti_cave` | twilightforest:yeti_cave, surface_structures | yeti_cave spacing ?/?; 1 biomes: snowy_forest |

## Bosses, raids and events

| Name | ID | Stats | Encounter | Notes |
| --- | --- | --- | --- | --- |
| Hydra | `twilightforest:hydra` | 360 HP | Hydra Lair (Fire Swamp) | Drops Fiery Blood, Hydra Chops, Trophy. |
| Ur-Ghast | `twilightforest:ur_ghast` | 250 HP | Dark Tower | Drops Fiery Tears, Carminite, Trophy. |
| Alpha Yeti | `twilightforest:alpha_yeti` | 200 HP, 1 dmg | Yeti Lair | Drops Alpha Yeti Fur, Ice Bombs, Trophy. |
| Snow Queen | `twilightforest:snow_queen` | 200 HP, 7 dmg | Aurora Palace | Drops Tri-Bow / Seeker Bow, Trophy. |
| Naga | `twilightforest:naga` | 120 HP, 5 dmg | Naga Courtyard | Drops Naga Scales, Trophy. |
| Minoshroom | `twilightforest:minoshroom` | 120 HP, 2 dmg | Labyrinth | Drops Diamond Minotaur Axe, Meef Stroganoff, Trophy. |
| Twilight Lich | `twilightforest:lich` | 100 HP, 3 dmg | Lich Tower | Drops Scepters, `lich_trophy` (used in `builder_stone`). |
| Knight Phantom | `twilightforest:knight_phantom` | 35 HP, 1 dmg (group) | Goblin Knight Stronghold | Drops Phantom armor & Knightmetal. |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Questing Ram | `twilightforest:quest_ram` | 70 HP. Found in the Quest Grove. The wool quest grants the Crumble Horn and other rewards. |
| Mobs & wildlife (1) | `twilightforest:{adherent,armored_giant,bighorn_sheep,blockchain_goblin,boar,carminite_broodling,carminite_ghastguard,carminite_ghastling,carminite_golem,death_tome,deer,dwarf_rabbit,fire_beetle,giant_miner}` | Full per-mob stats in `the-twilight-forest.tsv`. |
| Mobs & wildlife (2) | `twilightforest:{harbinger_cube,hedge_spider,helmet_crab,hostile_wolf,ice_crystal,king_spider,kobold,lich_minion,lower_goblin_knight,loyal_zombie,maze_slime,minotaur,mist_wolf,mosquito_swarm}` | Full per-mob stats in `the-twilight-forest.tsv`. |
| Mobs & wildlife (3) | `twilightforest:{penguin,pinch_beetle,plateau_boss,raven,redcap,redcap_sapper,rising_zombie,roving_cube,skeleton_druid,slime_beetle,snow_guardian,squirrel,stable_ice_core,swarm_spider}` | Full per-mob stats in `the-twilight-forest.tsv`. |
| Mobs & wildlife (4) | `twilightforest:{tiny_bird,towerwood_borer,troll,unstable_ice_core,upper_goblin_knight,winter_wolf,wraith,yeti}` | Full per-mob stats in `the-twilight-forest.tsv`. |
| Projectiles & fx (1) | `twilightforest:{chain_block,charm_effect,cube_of_annihilation,falling_ice,hydra_mortar,ice_arrow,ice_snowball,lich_bolt,lich_bomb,magic_painting,moonworm_shot,nature_bolt,protection_box,seeker_arrow}` | 21 non-living entities, projectiles, falling/thrown objects. |
| Projectiles & fx (2) | `twilightforest:{slider,slime_blob,thrown_block,thrown_ice,thrown_wep,tome_bolt,wand_bolt}` | 21 non-living entities, projectiles, falling/thrown objects. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Frosted | `twilightforest:frosted` | Status effect. |
| Chill Aura | `twilightforest:chill_aura` | Enchantment (max III). |
| Destruction | `twilightforest:destruction` | Enchantment (max III). |
| Fire React | `twilightforest:fire_react` | Enchantment (max III). |
| Renewal | `twilightforest:renewal` | Enchantment (max I). |
| Travellers modifiers (1) | `twilightforest:{agile_ranger,all_night_goggles,aquatic_agility,arrow_magnetism,auto_repair,double_jump,efficient_eater,gradual_glide,haste,high_jump,item_display,perfect_dodge,red_thread_vision,side_step}` | 24 `travellers-modifier` entries from `the-twilight-forest.tsv`. |
| Travellers modifiers (2) | `twilightforest:{slimy_soles,stealth,step_up,straight_ahead,swap_hotbar,swap_hotbar_ability,swift_swim,unrestrained,water_walk,zoom}` | 24 `travellers-modifier` entries from `the-twilight-forest.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks (1) | `twilightforest:{alpha_yeti_wall_trophy,antibuilt_block,beanstalk_grower,built_block,canopy_wall_hanging_sign,canopy_wall_sign,creeper_wall_skull_candle,dark_wall_hanging_sign,dark_wall_sign,fake_diamond,fake_gold,hardened_dark_leaves,hollow_acacia_log_climbable,hollow_acacia_log_horizontal,hollow_acacia_log_vertical,hollow_birch_log_climbable,hollow_birch_log_horizontal,hollow_birch_log_vertical}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (2) | `twilightforest:{hollow_canopy_log_climbable,hollow_canopy_log_horizontal,hollow_canopy_log_vertical,hollow_cherry_log_climbable,hollow_cherry_log_horizontal,hollow_cherry_log_vertical,hollow_crimson_stem_climbable,hollow_crimson_stem_horizontal,hollow_crimson_stem_vertical,hollow_dark_log_climbable,hollow_dark_log_horizontal,hollow_dark_log_vertical,hollow_dark_oak_log_climbable,hollow_dark_oak_log_horizontal,hollow_dark_oak_log_vertical,hollow_jungle_log_climbable,hollow_jungle_log_horizontal,hollow_jungle_log_vertical}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (3) | `twilightforest:{hollow_mangrove_log_climbable,hollow_mangrove_log_horizontal,hollow_mangrove_log_vertical,hollow_mining_log_climbable,hollow_mining_log_horizontal,hollow_mining_log_vertical,hollow_oak_log_climbable,hollow_oak_log_horizontal,hollow_oak_log_vertical,hollow_sorting_log_climbable,hollow_sorting_log_horizontal,hollow_sorting_log_vertical,hollow_spruce_log_climbable,hollow_spruce_log_horizontal,hollow_spruce_log_vertical,hollow_time_log_climbable,hollow_time_log_horizontal,hollow_time_log_vertical}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (4) | `twilightforest:{hollow_transformation_log_climbable,hollow_transformation_log_horizontal,hollow_transformation_log_vertical,hollow_twilight_oak_log_climbable,hollow_twilight_oak_log_horizontal,hollow_twilight_oak_log_vertical,hollow_vangrove_log_climbable,hollow_vangrove_log_horizontal,hollow_vangrove_log_vertical,hollow_warped_stem_climbable,hollow_warped_stem_horizontal,hollow_warped_stem_vertical,hydra_wall_trophy,knight_phantom_wall_trophy,lich_wall_trophy,mangrove_wall_hanging_sign,mangrove_wall_sign,mining_wall_hanging_sign}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (5) | `twilightforest:{mining_wall_sign,minoshroom_wall_trophy,naga_wall_trophy,ominous_black_candle,ominous_blue_candle,ominous_brown_candle,ominous_candle,ominous_cyan_candle,ominous_fire,ominous_gray_candle,ominous_green_candle,ominous_light_blue_candle,ominous_light_gray_candle,ominous_lime_candle,ominous_magenta_candle,ominous_orange_candle,ominous_pink_candle,ominous_purple_candle}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (6) | `twilightforest:{ominous_red_candle,ominous_white_candle,ominous_yellow_candle,piglin_wall_skull_candle,player_wall_skull_candle,potted_canopy_sapling,potted_darkwood_sapling,potted_dead_thorn,potted_fiddlehead,potted_green_thorn,potted_hollow_oak_sapling,potted_mangrove_sapling,potted_mayapple,potted_mining_sapling,potted_mushgloom,potted_rainbow_oak_sapling,potted_sorting_sapling,potted_thorn}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (7) | `twilightforest:{potted_time_sapling,potted_transformation_sapling,potted_twilight_oak_sapling,quest_ram_wall_trophy,reactor_debris,skeleton_wall_skull_candle,snow_queen_wall_trophy,sorting_wall_hanging_sign,sorting_wall_sign,time_wall_hanging_sign,time_wall_sign,transformation_wall_hanging_sign,transformation_wall_sign,twilight_oak_wall_hanging_sign,twilight_portal,twilight_wall_sign,unbreakable_vanishing_block,ur_ghast_wall_trophy}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Special blocks (8) | `twilightforest:{wither_skeleton_wall_skull_candle,zombie_wall_skull_candle}` | 128 block entries (boss spawners, force fields, candles, signs, wall blocks). |
| Mob spawn eggs | `twilightforest:*_spawn_egg` | All 51 creative spawn eggs. |
| Items (1) | `twilightforest:{acacia_banister,acacia_drying_rack,alpha_yeti_banner_pattern,alpha_yeti_boss_spawner,alpha_yeti_fur,alpha_yeti_trophy,antibuilder,arctic_boots,arctic_chestplate,arctic_fur,arctic_fur_block,arctic_helmet,arctic_leggings,armor_shard,armor_shard_cluster,aurora_block,aurora_pillar,aurora_slab,auroralized_glass,bamboo_banister}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (2) | `twilightforest:{bamboo_drying_rack,beanstalk_leaves,beef_jerky,berry_medley,birch_banister,birch_drying_rack,blackberry,blackberry_bush,blightberry,blightberry_bush,block_and_chain,blue_castle_door,blue_castle_rune_brick,blue_force_field,blueberry,blueberry_bush,bold_castle_brick_pillar,bold_castle_brick_stairs,bold_castle_brick_tile,bold_stone_pillar}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (3) | `twilightforest:{borer_essence,brazier,brittle_potion_flask,brown_thorns,burnt_thorns,candelabra,canopy_banister,canopy_boat,canopy_bookshelf,canopy_button,canopy_chest,canopy_chest_boat,canopy_door,canopy_drying_rack,canopy_fence,canopy_fence_gate,canopy_hanging_sign,canopy_leaves,canopy_log,canopy_planks}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (4) | `twilightforest:{canopy_pressure_plate,canopy_sapling,canopy_sign,canopy_slab,canopy_stairs,canopy_trapdoor,canopy_trapped_chest,canopy_window,canopy_window_pane,canopy_wood,carminite,carminite_block,carminite_builder,carminite_reactor,castle_brick,castle_brick_stairs,castle_roof_tile,charm_of_keeping_1,charm_of_keeping_2,charm_of_keeping_3}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (5) | `twilightforest:{charm_of_life_1,charm_of_life_2,cherry_banister,cherry_drying_rack,chicken_jerky,chiseled_canopy_bookshelf,cicada,cicada_jar,cinder_furnace,cinder_log,cinder_wood,clover_patch,cod_jerky,cooked_meef,cooked_venison,copper_berry,copper_nugget,copper_oreberry,coronation_carpet,cracked_castle_brick}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (6) | `twilightforest:{cracked_castle_brick_stairs,cracked_deadrock,cracked_etched_nagastone,cracked_mazestone,cracked_nagastone_pillar,cracked_nagastone_stairs_left,cracked_nagastone_stairs_right,cracked_towerwood,cracked_underbrick,creeper_skull_candle,crimson_banister,crimson_drying_rack,crown_splinter,crumble_horn,cube_of_annihilation,cube_talisman,cut_mazestone,dark_banister,dark_boat,dark_button}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (7) | `twilightforest:{dark_chest,dark_chest_boat,dark_door,dark_drying_rack,dark_fence,dark_fence_gate,dark_hanging_sign,dark_leaves,dark_log,dark_oak_banister,dark_oak_drying_rack,dark_planks,dark_pressure_plate,dark_sign,dark_slab,dark_stairs,dark_tower_miniature_structure,dark_trapdoor,dark_trapped_chest,dark_wood}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (8) | `twilightforest:{darkwood_sapling,deadrock,decorative_mazestone,diamond_minotaur_axe,duskberry,duskberry_bush,emperors_cloth,encased_castle_brick_pillar,encased_castle_brick_stairs,encased_castle_brick_tile,encased_fire_jet,encased_smoker,encased_towerwood,ender_bow,essence_berry,essence_oreberry,etched_nagastone,exanimate_essence,experiment_115,fallen_leaves}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (9) | `twilightforest:{fiddlehead,fiery_block,fiery_blood,fiery_boots,fiery_chestplate,fiery_helmet,fiery_ingot,fiery_leggings,fiery_pickaxe,fiery_sword,fiery_tears,filled_magic_map,filled_maze_map,filled_ore_map,final_boss_boss_spawner,fire_jet,firefly,firefly_jar,firefly_particle_spawner,fluffy_cloud}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (10) | `twilightforest:{fortification_scepter,four_leaf_clover,fugu_jerky,gelatinous_maze_slime_drop,gelatinous_slime_drop,ghast_trap,giant_cobblestone,giant_leaves,giant_log,giant_obsidian,giant_pickaxe,giant_sword,glass_sword,gold_berry,gold_minotaur_axe,gold_oreberry,greater_potion_flask,green_force_field,green_thorns,hedge}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (11) | `twilightforest:{hollow_acacia_log,hollow_birch_log,hollow_canopy_log,hollow_cherry_log,hollow_crimson_stem,hollow_dark_log,hollow_dark_oak_log,hollow_jungle_log,hollow_mangrove_log,hollow_mining_log,hollow_oak_log,hollow_oak_sapling,hollow_sorting_log,hollow_spruce_log,hollow_time_log,hollow_transformation_log,hollow_twilight_oak_log,hollow_vangrove_log,hollow_warped_stem,huge_lily_pad}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (12) | `twilightforest:{huge_mushgloom,huge_mushgloom_stem,huge_stalk,huge_water_lily,hydra_banner_pattern,hydra_boss_spawner,hydra_chop,hydra_trophy,ice_bomb,ice_bow,ice_sword,infested_towerwood,iron_berry,iron_ladder,iron_oreberry,ironwood_axe,ironwood_block,ironwood_boots,ironwood_chestplate,ironwood_helmet}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (13) | `twilightforest:{ironwood_hoe,ironwood_ingot,ironwood_leggings,ironwood_pickaxe,ironwood_shovel,ironwood_sword,jungle_banister,jungle_drying_rack,keepsake_casket,knight_phantom_banner_pattern,knight_phantom_boss_spawner,knight_phantom_trophy,knightmetal_axe,knightmetal_block,knightmetal_boots,knightmetal_chestplate,knightmetal_helmet,knightmetal_ingot,knightmetal_leggings,knightmetal_pickaxe}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (14) | `twilightforest:{knightmetal_ring,knightmetal_shield,knightmetal_sword,lamp_of_cinders,lich_banner_pattern,lich_boss_spawner,lich_tower_miniature_structure,lich_trophy,lifedrain_scepter,liveroot,liveroot_block,locked_vanishing_block,magic_beans,magic_map,magic_map_focus,magic_painting,maloberry,maloberry_bush,mangrove_banister,mangrove_boat}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (15) | `twilightforest:{mangrove_button,mangrove_chest,mangrove_chest_boat,mangrove_door,mangrove_drying_rack,mangrove_fence,mangrove_fence_gate,mangrove_hanging_sign,mangrove_leaves,mangrove_log,mangrove_planks,mangrove_pressure_plate,mangrove_root,mangrove_sapling,mangrove_sign,mangrove_slab,mangrove_stairs,mangrove_trapdoor,mangrove_trapped_chest,mangrove_wood}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (16) | `twilightforest:{mason_jar,mayapple,maze_map,maze_map_focus,maze_slime_ball,maze_slime_block,maze_wafer,mazebreaker_pickaxe,mazestone,mazestone_border,mazestone_brick,mazestone_mosaic,meef_jerky,meef_stroganoff,mining_banister,mining_boat,mining_button,mining_chest,mining_chest_boat,mining_door}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (17) | `twilightforest:{mining_drying_rack,mining_fence,mining_fence_gate,mining_hanging_sign,mining_leaves,mining_log,mining_log_core,mining_planks,mining_pressure_plate,mining_sapling,mining_sign,mining_slab,mining_stairs,mining_trapdoor,mining_trapped_chest,mining_wood,minoshroom_banner_pattern,minoshroom_boss_spawner,minoshroom_trophy,minotaur_labyrinth_miniature_structure}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (18) | `twilightforest:{monster_jerky,moon_dial,moonworm,moonworm_queen,moss_patch,moss_soup,mossy_castle_brick,mossy_castle_brick_stairs,mossy_etched_nagastone,mossy_mazestone,mossy_nagastone_pillar,mossy_nagastone_stairs_left,mossy_nagastone_stairs_right,mossy_towerwood,mossy_underbrick,mushgloom,music_disc_findings,music_disc_home,music_disc_maker,music_disc_motion}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (19) | `twilightforest:{music_disc_radiance,music_disc_steps,music_disc_superstitious,music_disc_thread,music_disc_wayfarer,mutton_jerky,mystic_crown,naga_banner_pattern,naga_boss_spawner,naga_chestplate,naga_courtyard_miniature_structure,naga_leggings,naga_scale,naga_trophy,nagastone,nagastone_head,nagastone_pillar,nagastone_stairs_left,nagastone_stairs_right,oak_banister}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (20) | `twilightforest:{oak_drying_rack,orange_force_field,ore_magnet,ore_map,ore_meter,peacock_feather_fan,phantom_chestplate,phantom_helmet,piglin_skull_candle,pink_castle_door,pink_castle_rune_brick,pink_force_field,player_skull_candle,pocket_watch,pork_jerky,quest_ram_banner_pattern,quest_ram_trophy,rabbit_jerky,rainbow_oak_leaves,rainbow_oak_sapling}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (21) | `twilightforest:{rainy_cloud,raspberry,raspberry_bush,raven_feather,raw_ironwood,raw_meef,raw_venison,reappearing_block,red_thread,root,root_strand,rope,salmon_jerky,seeker_bow,shika_senbei,sinister_spawner,skeleton_skull_candle,skull_chest,skyberry,skyberry_bush}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (22) | `twilightforest:{slider,smoker,snow_queen_banner_pattern,snow_queen_boss_spawner,snow_queen_trophy,snowy_cloud,sorting_banister,sorting_boat,sorting_button,sorting_chest,sorting_chest_boat,sorting_door,sorting_drying_rack,sorting_fence,sorting_fence_gate,sorting_hanging_sign,sorting_leaves,sorting_log,sorting_log_core,sorting_planks}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (23) | `twilightforest:{sorting_pressure_plate,sorting_sapling,sorting_sign,sorting_slab,sorting_stairs,sorting_trapdoor,sorting_trapped_chest,sorting_wood,spiral_bricks,spruce_banister,spruce_drying_rack,stale_bread,steeleaf_axe,steeleaf_block,steeleaf_boots,steeleaf_chestplate,steeleaf_helmet,steeleaf_hoe,steeleaf_ingot,steeleaf_leggings}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (24) | `twilightforest:{steeleaf_pickaxe,steeleaf_shovel,steeleaf_sword,stingberry,stingberry_bush,stripped_canopy_log,stripped_canopy_wood,stripped_dark_log,stripped_dark_wood,stripped_mangrove_log,stripped_mangrove_wood,stripped_mining_log,stripped_mining_wood,stripped_sorting_log,stripped_sorting_wood,stripped_time_log,stripped_time_wood,stripped_transformation_log,stripped_transformation_wood,stripped_twilight_oak_log}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (25) | `twilightforest:{stripped_twilight_oak_wood,stronghold_shield,tanned_leather,tannin,terrorcotta_arcs,terrorcotta_curves,terrorcotta_lines,thick_castle_brick,thorn_leaves,thorn_rose,time_banister,time_boat,time_button,time_chest,time_chest_boat,time_door,time_drying_rack,time_fence,time_fence_gate,time_hanging_sign}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (26) | `twilightforest:{time_leaves,time_log,time_log_core,time_planks,time_pressure_plate,time_sapling,time_sign,time_slab,time_stairs,time_trapdoor,time_trapped_chest,time_wood,torchberries,torchberry_plant,tower_key,towerwood,transformation_banister,transformation_boat,transformation_button,transformation_chest}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (27) | `twilightforest:{transformation_chest_boat,transformation_door,transformation_drying_rack,transformation_fence,transformation_fence_gate,transformation_hanging_sign,transformation_leaves,transformation_log,transformation_log_core,transformation_planks,transformation_powder,transformation_pressure_plate,transformation_sapling,transformation_sign,transformation_slab,transformation_stairs,transformation_trapdoor,transformation_trapped_chest,transformation_wood,travellers_belt}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (28) | `twilightforest:{travellers_boots,travellers_gloves,travellers_goggles,travellers_vest,travellers_wings,treated_leather,triple_bow,trollber,trollsteinn,trollvidr,trophy_pedestal,tropical_fish_jerky,twilight_oak_banister,twilight_oak_boat,twilight_oak_button,twilight_oak_chest,twilight_oak_chest_boat,twilight_oak_door,twilight_oak_drying_rack,twilight_oak_fence}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (29) | `twilightforest:{twilight_oak_fence_gate,twilight_oak_hanging_sign,twilight_oak_leaves,twilight_oak_log,twilight_oak_planks,twilight_oak_pressure_plate,twilight_oak_sapling,twilight_oak_sign,twilight_oak_slab,twilight_oak_stairs,twilight_oak_trapdoor,twilight_oak_trapped_chest,twilight_oak_wood,twilight_portal_miniature_structure,twilight_scepter,twisted_stone,twisted_stone_pillar,uberous_soil,uncrafting_table,underbrick}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (30) | `twilightforest:{underbrick_floor,unripe_trollber,ur_ghast_banner_pattern,ur_ghast_boss_spawner,ur_ghast_trophy,vangrove_banister,vangrove_drying_rack,vanishing_block,venison_jerky,violet_castle_door,violet_castle_rune_brick,violet_force_field,warped_banister,warped_drying_rack,weathered_deadrock,wispy_cloud,wither_skeleton_skull_candle,worn_castle_brick,worn_castle_brick_stairs,wrought_iron_bar}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |
| Items (31) | `twilightforest:{wrought_iron_fence,yellow_castle_door,yellow_castle_rune_brick,yeti_boots,yeti_chestplate,yeti_helmet,yeti_leggings,zombie_scepter,zombie_skull_candle}` | Full per-item stats/recipes in `the-twilight-forest.tsv` (660 items total incl. eggs). |

## Integrations

- **Companion mods:** [twilight-endgame](twilight-endgame.md), [epic-fight-twilight-forest-compat](epic-fight-twilight-forest-compat.md), [spellbooks-of-twilight-irons-spells-x-the-twilight](spellbooks-of-twilight-irons-spells-x-the-twilight.md), [twilight-arcana](twilight-arcana.md), [twilight-forest-dungeons-villages](twilight-forest-dungeons-villages.md), [twilights-flavors-delight](twilights-flavors-delight.md).
- **Pack scripts & datapacks:** `dimension_locks_and_collisions.js`, `armageddon_gear_tags.js`, `fractured_realities_recipes.js`, `lead-leylines-compat-recipes/data/fctf/`, `lead-leylines-load-fixes/` (Apotheosis bow overrides for `block_and_chain` & `cube_of_annihilation`), `tooltipoverhaul/custom_frames.json:1171`, `act1_verdant_veil.snbt`.
- **AttributeFix & Cristel Lib:** Attribute caps and structure configs generated under runtime server config.

## Needs a runtime test

- Confirm whether the enabled Uncrafting Table allows any unintended cross-mod exploit loops (e.g. reversing KubeJS/MI/Apotheosis recipes for XP).
- Confirm `block_and_chain` and `cube_of_annihilation` Apotheosis bow overrides work cleanly in-game.

## Evidence

- Configs & pack files: `.cache/mod-reference/server-config/twilightforest-common.toml`, `pack/kubejs/server_scripts/{dimension_locks_and_collisions,armageddon_gear_tags,fractured_realities_recipes}.js`, `pack/config/ftbquests/quests/chapters/act1_verdant_veil.snbt`, `pack/global_packs/required_data/lead-leylines-compat-recipes/data/fctf/`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json`, `pack/config/tooltipoverhaul/custom_frames.json:1171`.
- Jar inspection: `twilightforest-1.21.1-4.8.3345-universal.jar` (`data/minecraft/recipe/*`, `nested-s.tf-asm-4.8.3345`).
- Runtime data: `docs/mods/reference/data/the-twilight-forest.tsv`.
