+++
path = "mods/betternether-neoforge.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# betternether-neoforge

BetterNether: New Dawn (`betternether`, `BetterNether-21.0.35.jar`, `both` sides) overhauls The Nether with 23 biomes, 11 structures (incl. Nether Cities, Pyramids, Ghast Hives, Altars), 7 entities, 2 enchantments (`obsidian_breaker`, `ruby_fire`), 42 special blocks, and 702 items/blocks (Cincinnasite & Nether Ruby gear, lava boats, flora, building sets).

Required dependencies: `bclib`, `wover`, `wunderlib` (shared with [betterend-neoforge](betterend-neoforge.md)). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **Armageddon gear locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js:39-40,47`):**
  - `forge:diamond_tools`: `betternether:cincinnasite_*(sword|pickaxe|axe|shovel|hoe)`, `betternether:nether_ruby_{sword,pickaxe,axe,shovel,hoe}`.
  - `forge:diamond_armor`: `betternether:{cincinnasite,nether_ruby}_{helmet,chestplate,leggings,boots}`.
- **Ported cutting recipes:** `pack/global_packs/required_data/lead-leylines-compat-recipes/data/fcbn/` holds **51** Farmer's Cutting: BetterNether recipes.
- **Guidebook fix:** `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/betternether/patchouli_books/betternether_book/en_us/{categories/intro,entries/intro/welcome}.json`.
- **Default configs:** `world.json` (`city_in_overworld = false`), `default_game_rules.json` (`egg_plant.{mob,player}_damage = true`, `piglin.{ignore,wear}_nether_armor = true`), `integrations.properties` (`farmers_delight = true`), and Cristel Lib `structure_{toggle,placement}_config.json5`.

### Problems found

- **Legacy plural data folders in jar:** Ships `data/betternether/loot_tables/` (37 JSONs), `data/wover/tags/blocks/` (3 JSONs), and `data/forge/tags/` (10 JSONs) alongside singular 1.21.1 folders.
- **Large mixin footprint (23 common + 7 client):** Modifies lava boat physics, Nether portals (`PortalShapeMixin`), Piglin armor/equipment (`PiglinAiMixin`, `PiglinBruteMixin`), mining speed (`obsidian_breaker.PlayerMixin`), and `RecipeManager.fromJson` (skips `techreborn` recipes when TechReborn is absent).

## Technical behaviour

- **Key common mixins (`betternether.mixins.common.json`):** `LavaBoatMixin` (lets `#betternether:boats` ride lava), `PortalShapeMixin` (custom Nether portal frame support), `RecipeManagerMixin` (cancels `techreborn` recipes if unloaded), `PiglinAiMixin` / `PiglinBruteMixin` (Nether armor pacifies Piglins / equips Brutes), `obsidian_breaker.PlayerMixin` (mining speed scaling).
- **Farmer's Delight compat:** Enabled via `integrations.properties` (`farmers_delight=true`).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Nether biomes (1) | `betternether:{bone_reef,crimson_glowing_woods,crimson_pinewood,flooded_deltas,gloomwood,gravel_desert,magma_land,nether_grasslands,nether_jungle,nether_mushroom_forest,nether_mushroom_forest_edge,nether_swampland,nether_swampland_terraces,old_fungiwoods}` | 23 biomes in `minecraft:the_nether`. |
| Nether biomes (2) | `betternether:{old_swampland,old_warped_woods,poor_nether_grasslands,soul_plain,sulfuric_bone_reef,upside_down_forest,upside_down_forest_cleared,wart_forest,wart_forest_edge}` | 23 biomes in `minecraft:the_nether`. |
| Altars | `betternether:altars` | betternether:altars, surface_structures |
| Gardens | `betternether:gardens` | betternether:gardens, surface_structures |
| Ghast Hive | `betternether:ghast_hive` | betternether:ghast_hive, surface_structures |
| Jungle Temples | `betternether:jungle_temples` | betternether:jungle_temples, surface_structures |
| Mega Lava Lake | `betternether:mega_lava_lake` | betternether:mega_lava_lake, surface_structures |
| Nether City | `betternether:nether_city` | betternether:nether_city, surface_structures |
| Pillars | `betternether:pillars` | betternether:pillars, surface_structures |
| Portals | `betternether:portals` | betternether:portals, surface_structures |
| Pyramid | `betternether:pyramid` | betternether:pyramid, surface_structures |
| Respawn Points | `betternether:respawn_points` | betternether:respawn_points, surface_structures |
| Spawn Altar Ladder | `betternether:spawn_altar_ladder` | betternether:spawn_altar_ladder, surface_structures |

## Creatures and NPCs

| Name | ID | Stats |
| --- | --- | --- |
| Firefly | `betternether:firefly` | ambient, health 1 |
| Flying Pig | `betternether:flying_pig` | ambient, health 6, damage 3, armor 1 |
| Hydrogen Jellyfish | `betternether:hydrogen_jellyfish` | ambient, health 0.5, damage 20 |
| Jungle Skeleton | `betternether:jungle_skeleton` | monster, health 20, damage 2 |
| Naga | `betternether:naga` | monster, health 10, damage 3, armor 2 |
| Naga Projectile | `betternether:naga_projectile` | misc, health 20 |
| Skull | `betternether:skull` | monster, health 4, damage 1 |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Obsidian Breaker | `betternether:obsidian_breaker` | Enchantment (max V). |
| Rubys' Fire | `betternether:ruby_fire` | Enchantment (max I). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks (1) | `betternether:{anchor_tree_vine,anchor_tree_wall_hanging_sign,anchor_tree_wall_sign,brown_large_mushroom,eye_vine,eyeball,eyeball_small,giant_mold,gloomwood_dark_wall_hanging_sign,gloomwood_dark_wall_sign,gloomwood_wall_hanging_sign,gloomwood_wall_sign,golden_lumabus_vine,ink_bush,jellyfish_mushroom,lucis_mushroom,lumabus_vine,mushroom_fir_trunk}` | 42 block entries. |
| Special blocks (2) | `betternether:{mushroom_fir_wall_hanging_sign,mushroom_fir_wall_sign,nether_mushroom_wall_hanging_sign,nether_mushroom_wall_sign,nether_reed_wall_hanging_sign,nether_reed_wall_sign,nether_sakura_wall_hanging_sign,nether_sakura_wall_sign,potted_plant,red_large_mushroom,rubeus_wall_hanging_sign,rubeus_wall_sign,soul_lily,stalagnate_trunk,stalagnate_wall_hanging_sign,stalagnate_wall_sign,veined_sand,wart_roots}` | 42 block entries. |
| Special blocks (3) | `betternether:{wart_wall_hanging_sign,wart_wall_sign,willow_branch,willow_trunk,willow_wall_hanging_sign,willow_wall_sign}` | 42 block entries. |
| Mob spawn eggs | `betternether:spawn_egg_*` | All 6 creative spawn eggs. |
| Items (1) | `betternether:{acacia_bar_stool,acacia_chair,acacia_taburet,agave,agave_leaf,agave_medicine,anchor_tree_bar_stool,anchor_tree_bark,anchor_tree_barrel,anchor_tree_boat,anchor_tree_bookshelf,anchor_tree_button,anchor_tree_cabinet,anchor_tree_chair,anchor_tree_chest,anchor_tree_chest_boat,anchor_tree_chiseled_bookshelf,anchor_tree_composter,anchor_tree_crafting_table,anchor_tree_door}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (2) | `betternether:{anchor_tree_fence,anchor_tree_gate,anchor_tree_hanging_sign,anchor_tree_ladder,anchor_tree_leaves,anchor_tree_log,anchor_tree_planks,anchor_tree_plate,anchor_tree_sapling,anchor_tree_sign,anchor_tree_slab,anchor_tree_stairs,anchor_tree_stripped_bark,anchor_tree_stripped_log,anchor_tree_taburet,anchor_tree_trapdoor,anchor_tree_wall,bamboo_bar_stool,bamboo_chair,bamboo_taburet}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (3) | `betternether:{bar_stool_cincinnasite,barrel_cactus,basalt_bricks,basalt_bricks_slab,basalt_bricks_stairs,basalt_bricks_wall,basalt_furnace,basalt_slab,basalt_stalactite,birch_bar_stool,birch_chair,birch_taburet,black_apple,black_apple_seed,black_bush,black_vine,blackstone_furnace,blackstone_stalactite,bleached_gloomsculk,blooming_vine}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (4) | `betternether:{blue_crying_obsidian,blue_obsidian,blue_obsidian_bricks,blue_obsidian_bricks_slab,blue_obsidian_bricks_stairs,blue_obsidian_glass,blue_obsidian_glass_pane,blue_obsidian_rod_tiles,blue_obsidian_tile,blue_obsidian_tile_slab,blue_obsidian_tile_small,blue_obsidian_tile_stairs,blue_weeping_obsidian,bone_block,bone_button,bone_cincinnasite_door,bone_grass,bone_mushroom,bone_plate,bone_reed_door}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (5) | `betternether:{bone_slab,bone_stairs,bone_stalactite,bone_tile,bone_wall,bowl_upgrade_smithing_template,brick_pot,bricks_fire_bowl,bricks_fire_bowl_soul,ceiling_mushrooms,chair_cincinnasite,cherry_bar_stool,cherry_chair,cherry_taburet,chest_of_drawers,cincinnasite,cincinnasite_anvil,cincinnasite_axe,cincinnasite_axe_diamond,cincinnasite_bars}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (6) | `betternether:{cincinnasite_block,cincinnasite_boots,cincinnasite_brick_plate,cincinnasite_bricks,cincinnasite_bricks_pillar,cincinnasite_button,cincinnasite_carved,cincinnasite_chain,cincinnasite_chestplate,cincinnasite_diamond_upgrade_smithing_template,cincinnasite_fire_bowl,cincinnasite_fire_bowl_soul,cincinnasite_forge,cincinnasite_forged,cincinnasite_frame,cincinnasite_helmet,cincinnasite_hoe,cincinnasite_hoe_diamond,cincinnasite_ingot,cincinnasite_knife}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (7) | `betternether:{cincinnasite_lantern,cincinnasite_lantern_small,cincinnasite_leggings,cincinnasite_ore,cincinnasite_pedestal,cincinnasite_pickaxe,cincinnasite_pickaxe_diamond,cincinnasite_pillar,cincinnasite_plate,cincinnasite_pot,cincinnasite_shears,cincinnasite_shovel,cincinnasite_shovel_diamond,cincinnasite_slab,cincinnasite_stairs,cincinnasite_sword,cincinnasite_sword_diamond,cincinnasite_tile_large,cincinnasite_tile_small,cincinnasite_wall}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (8) | `betternether:{crimson_bar_stool,crimson_barrel,crimson_boat,crimson_bookshelf,crimson_chair,crimson_chest,crimson_chest_boat,crimson_composter,crimson_crafting_table,crimson_ladder,crimson_taburet,dark_oak_bar_stool,dark_oak_chair,dark_oak_taburet,egg_plant,eye_seed,farmland,feather_fern,flaming_ruby_axe,flaming_ruby_boots}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (9) | `betternether:{flaming_ruby_chestplate,flaming_ruby_helmet,flaming_ruby_hoe,flaming_ruby_knife,flaming_ruby_leggings,flaming_ruby_pickaxe,flaming_ruby_shovel,flaming_ruby_sword,flaming_ruby_upgrade_smithing_template,geyser,giant_lucis,giant_mold_sapling,gloomgrass,gloomsculk_crystal,gloomsculk_geode,gloomsculk_geode_crystal,gloomsculk_lamp,gloomsculk_vine,gloomwisp_vine,gloomwood_bar_stool}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (10) | `betternether:{gloomwood_bark,gloomwood_barrel,gloomwood_bleached_leaves,gloomwood_boat,gloomwood_bookshelf,gloomwood_button,gloomwood_cabinet,gloomwood_chair,gloomwood_chest,gloomwood_chest_boat,gloomwood_chiseled_bookshelf,gloomwood_composter,gloomwood_crafting_table,gloomwood_dark_bar_stool,gloomwood_dark_bark,gloomwood_dark_barrel,gloomwood_dark_bookshelf,gloomwood_dark_button,gloomwood_dark_cabinet,gloomwood_dark_chair}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (11) | `betternether:{gloomwood_dark_chest,gloomwood_dark_chiseled_bookshelf,gloomwood_dark_composter,gloomwood_dark_crafting_table,gloomwood_dark_door,gloomwood_dark_fence,gloomwood_dark_gate,gloomwood_dark_hanging_sign,gloomwood_dark_ladder,gloomwood_dark_log,gloomwood_dark_molten_log,gloomwood_dark_planks,gloomwood_dark_plate,gloomwood_dark_sign,gloomwood_dark_slab,gloomwood_dark_stairs,gloomwood_dark_stripped_bark,gloomwood_dark_stripped_log,gloomwood_dark_taburet,gloomwood_dark_trapdoor}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (12) | `betternether:{gloomwood_dark_wall,gloomwood_door,gloomwood_fence,gloomwood_gate,gloomwood_hanging_sign,gloomwood_ladder,gloomwood_leaves,gloomwood_log,gloomwood_planks,gloomwood_plate,gloomwood_sapling,gloomwood_sign,gloomwood_slab,gloomwood_stairs,gloomwood_stripped_bark,gloomwood_stripped_log,gloomwood_taburet,gloomwood_transition_cabinet,gloomwood_transition_log,gloomwood_transition_planks}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (13) | `betternether:{gloomwood_transition_stripped_log,gloomwood_trapdoor,gloomwood_wall,glowstone_pile,glowstone_stalactite,golden_lumabus_seed,golden_vine,gray_mold,herbal_medicine,hook_mushroom,hook_mushroom_cooked,ink_bush_seed,jellyfish_mushroom_sapling,jungle_bar_stool,jungle_chair,jungle_grass,jungle_moss,jungle_plant,jungle_taburet,lapis_pile}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (14) | `betternether:{lucis_spore,lumabus_seed,magma_flower,mangrove_bar_stool,mangrove_chair,mangrove_taburet,molten_gloomsculk,moss_cover,mushroom_fir_bar_stool,mushroom_fir_bark,mushroom_fir_barrel,mushroom_fir_boat,mushroom_fir_bookshelf,mushroom_fir_button,mushroom_fir_cabinet,mushroom_fir_chair,mushroom_fir_chest,mushroom_fir_chest_boat,mushroom_fir_chiseled_bookshelf,mushroom_fir_composter}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (15) | `betternether:{mushroom_fir_crafting_table,mushroom_fir_door,mushroom_fir_fence,mushroom_fir_gate,mushroom_fir_hanging_sign,mushroom_fir_ladder,mushroom_fir_log,mushroom_fir_planks,mushroom_fir_plate,mushroom_fir_sapling,mushroom_fir_sign,mushroom_fir_slab,mushroom_fir_stairs,mushroom_fir_stem,mushroom_fir_stripped_bark,mushroom_fir_stripped_log,mushroom_fir_taburet,mushroom_fir_trapdoor,mushroom_fir_trimmed_chest,mushroom_fir_wall}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (16) | `betternether:{mushroom_grass,music_disc_gloom_wisps,music_disc_gloom_woods,music_disc_gloomsculk,neon_equisetum,nether_brewing_stand,nether_brick_tile_large,nether_brick_tile_slab,nether_brick_tile_small,nether_brick_tile_stairs,nether_brick_wall,nether_cactus,nether_grass,nether_lapis_ore,nether_mushroom_bar_stool,nether_mushroom_barrel,nether_mushroom_boat,nether_mushroom_bookshelf,nether_mushroom_button,nether_mushroom_cabinet}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (17) | `betternether:{nether_mushroom_chair,nether_mushroom_chest,nether_mushroom_chest_boat,nether_mushroom_chiseled_bookshelf,nether_mushroom_composter,nether_mushroom_crafting_table,nether_mushroom_door,nether_mushroom_fence,nether_mushroom_gate,nether_mushroom_hanging_sign,nether_mushroom_ladder,nether_mushroom_planks,nether_mushroom_plate,nether_mushroom_sign,nether_mushroom_slab,nether_mushroom_stairs,nether_mushroom_stem,nether_mushroom_taburet,nether_mushroom_trapdoor,nether_mushroom_wall}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (18) | `betternether:{nether_mycelium,nether_redstone_ore,nether_reed_bar_stool,nether_reed_barrel,nether_reed_bookshelf,nether_reed_button,nether_reed_cabinet,nether_reed_chair,nether_reed_chest,nether_reed_chest_raft,nether_reed_chiseled_bookshelf,nether_reed_composter,nether_reed_crafting_table,nether_reed_door,nether_reed_fence,nether_reed_gate,nether_reed_hanging_sign,nether_reed_ladder,nether_reed_planks,nether_reed_plate}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (19) | `betternether:{nether_reed_raft,nether_reed_roof,nether_reed_roof_slab,nether_reed_roof_stairs,nether_reed_sign,nether_reed_slab,nether_reed_stairs,nether_reed_stem,nether_reed_taburet,nether_reed_trapdoor,nether_reed_wall,nether_ruby,nether_ruby_axe,nether_ruby_block,nether_ruby_boots,nether_ruby_chestplate,nether_ruby_helmet,nether_ruby_hoe,nether_ruby_knife,nether_ruby_leggings}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (20) | `betternether:{nether_ruby_ore,nether_ruby_pickaxe,nether_ruby_shovel,nether_ruby_slab,nether_ruby_stairs,nether_ruby_sword,nether_sakura_bar_stool,nether_sakura_bark,nether_sakura_barrel,nether_sakura_boat,nether_sakura_bookshelf,nether_sakura_button,nether_sakura_cabinet,nether_sakura_chair,nether_sakura_chest,nether_sakura_chest_boat,nether_sakura_chiseled_bookshelf,nether_sakura_composter,nether_sakura_crafting_table,nether_sakura_door}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (21) | `betternether:{nether_sakura_fence,nether_sakura_gate,nether_sakura_hanging_sign,nether_sakura_ladder,nether_sakura_leaves,nether_sakura_log,nether_sakura_planks,nether_sakura_plate,nether_sakura_sapling,nether_sakura_sign,nether_sakura_slab,nether_sakura_stairs,nether_sakura_stripped_bark,nether_sakura_stripped_log,nether_sakura_taburet,nether_sakura_trapdoor,nether_sakura_wall,netherite_fire_bowl,netherite_fire_bowl_soul,netherrack_furnace}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (22) | `betternether:{netherrack_moss,netherrack_slab,netherrack_stairs,netherrack_stalactite,netherrack_wall,oak_bar_stool,oak_chair,oak_taburet,obsidian_bricks,obsidian_bricks_slab,obsidian_bricks_stairs,obsidian_glass,obsidian_glass_pane,obsidian_rod_tiles,obsidian_tile,obsidian_tile_slab,obsidian_tile_small,obsidian_tile_stairs,orange_mushroom,pale_gloomgrass}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (23) | `betternether:{pig_statue_respawner,quartz_glass,quartz_glass_black,quartz_glass_blue,quartz_glass_brown,quartz_glass_cyan,quartz_glass_framed,quartz_glass_framed_black,quartz_glass_framed_blue,quartz_glass_framed_brown,quartz_glass_framed_cyan,quartz_glass_framed_gray,quartz_glass_framed_green,quartz_glass_framed_light_blue,quartz_glass_framed_light_gray,quartz_glass_framed_lime,quartz_glass_framed_magenta,quartz_glass_framed_orange,quartz_glass_framed_pane,quartz_glass_framed_pane_black}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (24) | `betternether:{quartz_glass_framed_pane_blue,quartz_glass_framed_pane_brown,quartz_glass_framed_pane_cyan,quartz_glass_framed_pane_gray,quartz_glass_framed_pane_green,quartz_glass_framed_pane_light_blue,quartz_glass_framed_pane_light_gray,quartz_glass_framed_pane_lime,quartz_glass_framed_pane_magenta,quartz_glass_framed_pane_orange,quartz_glass_framed_pane_pink,quartz_glass_framed_pane_purple,quartz_glass_framed_pane_red,quartz_glass_framed_pane_white,quartz_glass_framed_pane_yellow,quartz_glass_framed_pink,quartz_glass_framed_purple,quartz_glass_framed_red,quartz_glass_framed_white,quartz_glass_framed_yellow}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (25) | `betternether:{quartz_glass_gray,quartz_glass_green,quartz_glass_light_blue,quartz_glass_light_gray,quartz_glass_lime,quartz_glass_magenta,quartz_glass_orange,quartz_glass_pane,quartz_glass_pane_black,quartz_glass_pane_blue,quartz_glass_pane_brown,quartz_glass_pane_cyan,quartz_glass_pane_gray,quartz_glass_pane_green,quartz_glass_pane_light_blue,quartz_glass_pane_light_gray,quartz_glass_pane_lime,quartz_glass_pane_magenta,quartz_glass_pane_orange,quartz_glass_pane_pink}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (26) | `betternether:{quartz_glass_pane_purple,quartz_glass_pane_red,quartz_glass_pane_white,quartz_glass_pane_yellow,quartz_glass_pink,quartz_glass_purple,quartz_glass_red,quartz_glass_white,quartz_glass_yellow,red_mold,roof_tile_cincinnasite,roof_tile_cincinnasite_slab,roof_tile_cincinnasite_stairs,roof_tile_nether_bricks,roof_tile_nether_bricks_slab,roof_tile_nether_bricks_stairs,rubeus_bar_stool,rubeus_bark,rubeus_barrel,rubeus_boat}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (27) | `betternether:{rubeus_bookshelf,rubeus_button,rubeus_cabinet,rubeus_chair,rubeus_chest,rubeus_chest_boat,rubeus_chiseled_bookshelf,rubeus_composter,rubeus_cone,rubeus_crafting_table,rubeus_door,rubeus_fence,rubeus_gate,rubeus_hanging_sign,rubeus_ladder,rubeus_leaves,rubeus_log,rubeus_planks,rubeus_plate,rubeus_sapling}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (28) | `betternether:{rubeus_sign,rubeus_slab,rubeus_stairs,rubeus_stripped_bark,rubeus_stripped_log,rubeus_taburet,rubeus_trapdoor,rubeus_wall,sepia_bone_grass,sepia_mushroom_grass,smoker,soul_grass,soul_lily_sapling,soul_sandstone,soul_sandstone_chiseled,soul_sandstone_cut,soul_sandstone_cut_slab,soul_sandstone_cut_stairs,soul_sandstone_slab,soul_sandstone_smooth}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (29) | `betternether:{soul_sandstone_smooth_slab,soul_sandstone_smooth_stairs,soul_sandstone_stairs,soul_sandstone_wall,soul_vein,spruce_bar_stool,spruce_chair,spruce_taburet,stalagnate_bar_stool,stalagnate_bark,stalagnate_barrel,stalagnate_boat,stalagnate_bookshelf,stalagnate_bowl,stalagnate_bowl_apple,stalagnate_bowl_mushroom,stalagnate_bowl_wart,stalagnate_button,stalagnate_cabinet,stalagnate_chair}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (30) | `betternether:{stalagnate_chest,stalagnate_chest_boat,stalagnate_chiseled_bookshelf,stalagnate_composter,stalagnate_crafting_table,stalagnate_door,stalagnate_fence,stalagnate_gate,stalagnate_hanging_sign,stalagnate_ladder,stalagnate_log,stalagnate_planks,stalagnate_plate,stalagnate_roof,stalagnate_roof_slab,stalagnate_roof_stairs,stalagnate_seed,stalagnate_sign,stalagnate_slab,stalagnate_stairs}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (31) | `betternether:{stalagnate_stem,stalagnate_stripped_bark,stalagnate_stripped_log,stalagnate_taburet,stalagnate_trapdoor,stalagnate_wall,swamp_grass,swampland_grass,taburet_cincinnasite,veined_gloomsculk,wall_moss,wall_mushroom_brown,wall_mushroom_red,warped_bar_stool,warped_barrel,warped_boat,warped_bookshelf,warped_chair,warped_chest,warped_chest_boat}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (32) | `betternether:{warped_composter,warped_crafting_table,warped_ladder,warped_taburet,wart_bar_stool,wart_bark,wart_barrel,wart_boat,wart_bookshelf,wart_button,wart_cabinet,wart_chair,wart_chest,wart_chest_boat,wart_chiseled_bookshelf,wart_composter,wart_crafting_table,wart_door,wart_fence,wart_gate}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (33) | `betternether:{wart_hanging_sign,wart_ladder,wart_log,wart_planks,wart_plate,wart_roof,wart_roof_slab,wart_roof_stairs,wart_seed,wart_sign,wart_slab,wart_stairs,wart_stripped_bark,wart_stripped_log,wart_taburet,wart_trapdoor,wart_wall,weeping_obsidian,whispering_gourd,whispering_gourd_lantern}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (34) | `betternether:{whispering_gourd_vine,willow_bar_stool,willow_bark,willow_barrel,willow_boat,willow_bookshelf,willow_button,willow_cabinet,willow_chair,willow_chest,willow_chest_boat,willow_chiseled_bookshelf,willow_composter,willow_crafting_table,willow_door,willow_fence,willow_gate,willow_hanging_sign,willow_ladder,willow_leaves}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |
| Items (35) | `betternether:{willow_log,willow_planks,willow_plate,willow_roof,willow_roof_slab,willow_roof_stairs,willow_sapling,willow_sign,willow_slab,willow_stairs,willow_stripped_bark,willow_stripped_log,willow_taburet,willow_torch,willow_trapdoor,willow_wall}` | 702 items total incl. eggs; full details in `betternether-neoforge.tsv`. |

## Lore and guidance

- Ships Patchouli guidebook (`betternether_book`), patched by `lead-leylines-guidebook-fixes`.

## Integrations

- **Dependencies:** `bclib`, `wover`, `wunderlib`.
- **Pack scripts & datapacks:** `armageddon_gear_tags.js:39-40,47`, `lead-leylines-compat-recipes/data/fcbn/` (51 recipes), `lead-leylines-guidebook-fixes/`.

## Needs a runtime test

- Confirm Nether biome blending and structure spacing alongside [jadens-nether-expansion](jadens-nether-expansion.md) and other Nether mods (`docs/mods/nether.md`).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/betternether-neoforge/main/`: `LavaBoatMixin.java`, `PortalShapeMixin.java`, `RecipeManagerMixin.java`, `PiglinAiMixin.java`, `PiglinBruteMixin.java`, `obsidian_breaker/PlayerMixin.java`.
- Jar data: `BetterNether-21.0.35.jar` (legacy plural folder counts).
- Configs & pack files: `.cache/mod-reference/server-config/betternether/{world,default_game_rules}.json`, `integrations.properties`, `pack/kubejs/server_scripts/armageddon_gear_tags.js`, `pack/global_packs/required_data/lead-leylines-compat-recipes/data/fcbn/`, `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/`.
- Runtime data: `docs/mods/reference/data/betternether-neoforge.tsv`.
