+++
path = "mods/iceandfire-ce.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# iceandfire-ce

IceAndFire Community Edition (`iceandfire`, `IceAndFireCE-1.21.1-neoforge-2.2.3.jar`, `both` sides) brings dragons (fire, ice, lightning), mythical beasts, dread mobs, dragonsteel/dragonbone forging, a Scriber villager profession (`iceandfire:scribe`), and 13 worldgen structures. Bundles `integration` (`nested-integration-neoforge-0.2`).

Required dependencies: `jupiter`, `uranus`.

## In this pack

- **Configs (`pack/config/iceandfire/iaf-common.json`, `iaf-client.json`):** Match the generated server-config defaults (`diff` empty). Notable values: `dragon.maxHealth = 500.0`, `dragon.generate.skeletons = false` (no worldgen skeletons; slain dragons still leave corpses), `dragon.griefing = true`, `softBlockGriefing = false`, `tamedGriefing = true`, `pixie.stealItems = false`, `cyclops.maxHealth = 150.0`, `hydra.maxHealth = 250.0`, `dreadQueenMaxHealth = 750.0`, `dangerousDistanceLimit = 1000.0`, `customMainMenu = false`, `dragonAuto3rdPerson = false`.
- **Nether worldgen datapacks:** `lead-leylines-nether-fire-dragons` (`fire.json`) and `lead-leylines-nether-pixies` (`pixie_village.json`) replace those structure biome tags with `["#minecraft:is_nether", "#c:is_nether"]`, placing Fire Dragon roosts/caves and Pixie Villages in the Nether (37 biomes).
- **In Control! spawn rule (`pack/config/incontrol/spawn.json`):** Denies `iceandfire:ice_dragon` and `iceandfire:lightning_dragon` `onjoin` within `1500` blocks of Overworld world spawn.
- **Armageddon progression locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js:37-63`):**
  - `forge:diamond_tools`: `iceandfire:dragonbone_{sword,pickaxe,axe,shovel,hoe,bow}*`
  - `forge:diamond_armor`: `iceandfire:armor_{red,bronze,green,gray,blue,white,sapphire,silver,electric,amethyst,copper,black}_{helmet,chestplate,leggings,boots}`
  - `forge:netherite_tools` / `forge:netherite_armor`: `iceandfire:dragonsteel_{fire,ice,lightning}_*`
  - **`iceandfire:copper_pickaxe` intentionally unlocked (`docs/mods/rules.md:73`):** Used as the early pre-Iron-Colossus tool to mine redstone and zinc.
- **Cross-mod recipes (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):** Uses `iceandfire:dragonbone` (`builder_stone`, line 276), all three dragon hearts (`keystone_verdant_crown`, lines 386–390), `dragonsteel_{ice,lightning}_ingot` (`fracture_seal_diamond`, line 489), and `dragonsteel_fire_ingot` (`fracture_seal_netherite`, line 490).
- **Quests:** `getting_started.snbt:168` (`copper_pickaxe`, 100 XP), `act1_verdant_veil.snbt:117-122` (ice & lightning dragon hearts), `combat_arsenal_bosses.snbt:186-196` (all 3 dragonsteel ingots, 1500 XP).
- **AlmostUnified (`pack/config/almostunified/unification/materials.json:12`):** Lists `iceandfire` at priority 10 (after `minecraft`, `kubejs`, `alltheores`, `modern_industrialization`, `mekanism`, `create`, `oritech`, `reinhardtshbm`, `industrial_core`), explaining why `silver_*` / `copper_nugget` show empty `obtain` in `iceandfire-ce.tsv`.
- **Other pack files:** `pack/config/tooltipoverhaul/custom_frames.json:1157` (`ll_ns_iceandfire`), `.cache/mod-reference/server-config/attributefix/iceandfire/generic.dragon_forge_speed.json` (`modify_range: false`, max `1024.0`), `.cache/mod-reference/server-config/cristellib/iceandfire/*.json5` (all structures enabled at default spacing).

### Problems found

- **`dread_queen` entity absent from registry:** `iaf-common.json` exposes `misc.dreadQueenMaxHealth = 750.0` and the jar registers `dread_queen_staff` / `dread_queen_sword`, yet no `iceandfire:dread_queen` entity appears in `iceandfire-ce.tsv`.
- **Dragon base attribute HP vs config HP:** `fire_dragon`, `ice_dragon`, `lightning_dragon`, and `sea_serpent` register base attribute HP `20` (scaled dynamically by stage/config up to `500.0`).
- **Worldgen warning suppression:** `WorldGenRegionMixin.java:25-28` suppresses `Util.logAndPauseIfInIde` write-violation warnings whenever `currentlyGenerating` contains `"iceandfire"`.
- **No Epic Fight armor compat addon:** `docs/mods/deferred.md:35` notes the armor compat addon only targets CE `2.1` and is removed while the pack runs CE `2.2.3`.

## Technical behaviour

- **Mixins (`iceandfire.mixins.json`, 6 common + 3 client):**
  - `ChickenMixin`: replaces chicken eggs with `iceandfire:rotten_egg` when `chickensLayRottenEggs` is true at `cockatrice.eggChance` (`0.0333`).
  - `LivingEntityAccessor`: exposes `getBaseExperienceReward`.
  - `LivingEntityMixin`: triggers `SUMMON_GHOST_SWORD` on hand swing and calls `FrozenStatusEffect.onRemoved` when `iceandfire:frozen` clears.
  - `MobMixin`: makes `WitherSkeleton` drop `0–1` `iceandfire:witherbone` when killed by a player.
  - `StructureManagerMixin`: cancels `IceDragonCaveStructure` and `IceDragonRoostStructure` generation in `Level.END` when `preventIceDragonStructuresInEnd` is enabled.
  - `WorldGenRegionMixin`: skips `logAndPauseIfInIde` on `iceandfire` worldgen writes.
  - Client: `LevelRendererMixin` (lightning bolt rendering), `PanoramaRendererMixin` & `TitleScreenMixin` (custom title screen when `customMainMenu` is true; disabled in pack).
- **Scriber villager (`IafTrades.java`, `iceandfire:scribe`):** Uses `iceandfire:lectern`. Trades manuscripts, bookshelves, paper, and ash (level 1); silver ingots, fire/lightning/frost lilies, dragon ice spikes, sapphires, empty jars, amethyst (level 2); dragon bone, chains, pixie dust, fire/ice/lightning dragon flesh (level 3); dragon bone, shiny scales, dread shards, stymphalian feathers, troll tusks (level 4); serpent/hydra fangs and ectoplasm (level 5).
- **Dragon corpses & forging:** Slain dragons yield skulls, hearts, blood, scales, and eggs directly from the corpse entity (`loot.{skull,heart,blood} = true`). Dragonsteel ingots are forged in Dragonforges (`dragonforge_{fire,ice,lightning}_core`).

## Bosses, raids and events

| Name | ID | Stats | Placement / spawn | Drops / notes |
| --- | --- | --- | --- | --- |
| Fire Dragon | `iceandfire:fire_dragon` | 20 attr HP (config max 500), 17 cfg dmg | Roosts & caves (Nether, 37 biomes) | Corpse looting: fire skull/heart/blood, scales, bones, eggs. |
| Ice Dragon | `iceandfire:ice_dragon` | 20 attr HP (config max 500), 17 cfg dmg | Roosts & caves (93 biomes; blocked <1500b) | Corpse looting: ice skull/heart/blood, scales, bones, eggs. |
| Lightning Dragon | `iceandfire:lightning_dragon` | 20 attr HP (config max 500), 17 cfg dmg | Roosts & caves (58 biomes; blocked <1500b) | Corpse looting: lightning skull/heart/blood, scales, bones, eggs. |
| Hydra | `iceandfire:hydra` | 250 HP, 3 dmg, 1 armor | `iceandfire:hydra_cave` (15 biomes) | Hydra fang & loot. |
| Cyclops | `iceandfire:cyclops` | 150 HP, 15 dmg (40 bite), 20 armor | `iceandfire:cyclops_cave` (10 biomes) | `entities/cyclops`. |
| Gorgon | `iceandfire:gorgon` | 100 HP, 3 dmg, 1 armor | `iceandfire:gorgon_temple` (10 biomes) | Gorgon head (petrifies targets). |
| Dread Lich | `iceandfire:dread_lich` | 50 HP, 1 dmg, 2 armor | 91 biomes / `mausoleum` | `lich_staff` & dread loot. |

## Creatures and NPCs

| Name | ID | Stats | Placement / spawn | Drops / notes |
| --- | --- | --- | --- | --- |
| Amphithere | `iceandfire:amphithere` | creature, health 50, damage 7 | spawns in 16 biomes: ars_elemental:flourishing_forest, biomeswevegone:crag_gardens, biomes... | loot entities/amphithere |
| Cockatrice | `iceandfire:cockatrice` | creature, health 40, damage 5, armor 2 | spawns in 14 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:baobab_savanna, biom... | loot entities/cockatrice |
| Death Worm | `iceandfire:deathworm` | creature, health 10, damage 3, armor 3 | Structure / event / spawned | - |
| Dragon Egg | `iceandfire:dragon_egg` | misc, health 10 | placed in compatstructures/compats/nest_fire_dragon/nest_fire_dragon_egg, compatstructures... | - |
| Dragon Skull | `iceandfire:dragon_skull` | misc, health 10 | Structure / event / spawned | - |
| Dread Beast | `iceandfire:dread_beast` | monster, health 30, damage 4, armor 1 | Structure / event / spawned | loot entities/dread_beast |
| Dread Ghoul | `iceandfire:dread_ghoul` | monster, health 30, damage 5, armor 4 | Structure / event / spawned | loot entities/dread_ghoul |
| Dread Knight Horse | `iceandfire:dread_horse` | monster, health 25, armor 4 | Structure / event / spawned | - |
| Dread Knight | `iceandfire:dread_knight` | monster, health 40, damage 2, armor 20 | Structure / event / spawned | loot entities/dread_knight |
| Dread Scuttler | `iceandfire:dread_scuttler` | monster, health 40, damage 7, armor 10 | Structure / event / spawned | loot entities/dread_scuttler |
| Dread Thrall | `iceandfire:dread_thrall` | monster, health 20, damage 2, armor 2 | Structure / event / spawned | loot entities/dread_thrall |
| Ghost | `iceandfire:ghost` | monster, health 30, damage 3, armor 1 | Structure / event / spawned | loot entities/ghost |
| Hippocampus | `iceandfire:hippocampus` | water_creature, health 40, damage 1 | Structure / event / spawned | loot entities/hippocampus |
| Hippogryph | `iceandfire:hippogryph` | creature, health 40, damage 5 | spawns in 101 biomes: ars_elemental:flashing_forest, biomeswevegone:araucaria_savanna, bio... | loot entities/hippogryph |
| Skull | `iceandfire:mob_skull` | misc, health 10 | Structure / event / spawned | - |
| Pixie | `iceandfire:pixie` | creature, health 10 | Structure / event / spawned | loot entities/pixie |
| Sea Serpent | `iceandfire:sea_serpent` | creature, health 20, damage 1, armor 3 | placed in compatstructures/compats/nest_sea | loot entities/sea_serpent |
| Siren | `iceandfire:siren` | creature, health 50, damage 6 | placed in compatstructures/compats/large_island | loot entities/siren |
| Stone Statue | `iceandfire:stone_statue` | creature, health 20, damage 1 | Structure / event / spawned | - |
| Stymphalian Bird | `iceandfire:stymphalian_bird` | creature, health 24, damage 6, armor 4 | Structure / event / spawned | loot entities/stymphalian_bird |
| Troll | `iceandfire:troll` | monster, health 50, damage 10, armor 9 | spawns in 121 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_el... | - |

Villager profession:

| Name | ID | Workstation | Notes |
| --- | --- | --- | --- |
| Scribe | `iceandfire:scribe` | `iceandfire:lectern` | 5 trade tiers (`IafTrades.java`). |

Helper & projectile entities (`entity-other`, 19 total):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & fx (1) | `iceandfire:{amphithere_arrow,chain_tie,cockatrice_egg,deathworm_egg,dragon_arrow,dread_lich_skull,fire_dragon_charge,ghost_sword,hippogryph_egg,hydra_arrow,hydra_breath,ice_dragon_charge}` | Dragon breaths, chain, arrows, feathers, trident, eggs. |
| Projectiles & fx (2) | `iceandfire:{lightning_dragon_charge,pixie_charge,sea_serpent_arrow,sea_serpent_bubbles,stymphalian_arrow,stymphalian_feather,tide_trident}` | Dragon breaths, chain, arrows, feathers, trident, eggs. |

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Cyclops Cave | `iceandfire:cyclops_cave` | iceandfire:cyclops_cave, surface_structures | iceandfire:cyclops_cave spacing 32/12; 10 biomes: ars_elemental:cascading_forest, biomeswevegone:basalt_barrera, biomeswevegone:dacite_shore (+7) |
| Fire Dragon Cave | `iceandfire:fire_dragon_cave` | iceandfire:fire_dragon_cave, underground_structures | iceandfire:dragon_cave spacing 36/24; 37 biomes: betternether:bone_reef, betternether:crimson_glowing_woods, betternether:crimson_pinewood (+34) |
| Fire Dragon Roost | `iceandfire:fire_dragon_roost` | iceandfire:fire_dragon_roost, surface_structures | iceandfire:dragon_roost spacing 30/12; 37 biomes: betternether:bone_reef, betternether:crimson_glowing_woods, betternether:crimson_pinewood (+34) |
| Gorgon Temple | `iceandfire:gorgon_temple` | iceandfire:gorgon_temple, surface_structures | iceandfire:gorgon_temple spacing 64/24; 10 biomes: ars_elemental:cascading_forest, biomeswevegone:basalt_barrera, biomeswevegone:dacite_shore (+7) |
| Graveyard | `iceandfire:graveyard` | iceandfire:graveyard, surface_structures | iceandfire:graveyard spacing 56/28; 197 biomes: minecraft:badlands, minecraft:bamboo_jungle, minecraft:birch_forest (+194) |
| Hydra Cave | `iceandfire:hydra_cave` | iceandfire:hydra_cave, surface_structures | iceandfire:hydra_cave spacing 32/12; 15 biomes: ars_elemental:cascading_forest, biomeswevegone:bayou, biomeswevegone:cypress_swamplands (+12) |
| Ice Dragon Cave | `iceandfire:ice_dragon_cave` | iceandfire:ice_dragon_cave, underground_structures | iceandfire:dragon_cave spacing 36/24; 93 biomes: biomeswevegone:black_forest, biomeswevegone:canadian_shield, biomeswevegone:cika_woods (+90) |
| Ice Dragon Roost | `iceandfire:ice_dragon_roost` | iceandfire:ice_dragon_roost, surface_structures | iceandfire:dragon_roost spacing 30/12; 93 biomes: biomeswevegone:black_forest, biomeswevegone:canadian_shield, biomeswevegone:cika_woods (+90) |
| Lightning Dragon Cave | `iceandfire:lightning_dragon_cave` | iceandfire:lightning_dragon_cave, underground_structures | iceandfire:dragon_cave spacing 36/24; 58 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:araucaria_savanna (+55) |
| Lightning Dragon Roost | `iceandfire:lightning_dragon_roost` | iceandfire:lightning_dragon_roost, surface_structures | iceandfire:dragon_roost spacing 30/12; 58 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:araucaria_savanna (+55) |
| Mausoleum | `iceandfire:mausoleum` | iceandfire:mausoleum, surface_structures | iceandfire:mausoleum spacing 64/24; 93 biomes: biomeswevegone:black_forest, biomeswevegone:canadian_shield, biomeswevegone:cika_woods (+90) |
| Pixie Village | `iceandfire:pixie_village` | iceandfire:pixie_village, surface_structures | iceandfire:pixie_village spacing 16/8; 37 biomes: betternether:bone_reef, betternether:crimson_glowing_woods, betternether:crimson_pinewood (+34) |
| Siren Island | `iceandfire:siren_island` | iceandfire:siren_island, surface_structures | iceandfire:siren_island spacing 60/24; 16 biomes: biomeswevegone:dead_sea, biomeswevegone:lush_stacks, minecraft:cold_ocean (+13) |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Depetrification | `iceandfire:depetrification` | Status effect. |
| Frozen | `iceandfire:frozen` | Status effect. |
| Siren Charm | `iceandfire:siren_charm` | Status effect. |

## Items and gear

Unobtainable / wall blocks (`block` kind in TSV):

| Name | ID | Stats |
| --- | --- | --- |
| Burnt Out Torch | `iceandfire:burnt_torch_wall` | hardness 0 |
| Dreadstone Torch | `iceandfire:dread_torch_wall` | hardness 0 |

Spawn eggs (`spawn_egg_*`, 24 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Mob spawn eggs | `iceandfire:spawn_egg_*` | All 24 creative spawn eggs. |

Items, armor, weapons, blocks, and drops (483 items, grouped compactly):

| Group | IDs | Notes |
| --- | --- | --- |
| Items (1) | `iceandfire:{ambrosia,amphithere_arrow,amphithere_feather,amphithere_macuahuitl,amphithere_skull,armor_amethyst_boots,armor_amethyst_chestplate,armor_amethyst_helmet,armor_amethyst_leggings,armor_black_boots,armor_black_chestplate,armor_black_helmet,armor_black_leggings,armor_blue_boots,armor_blue_chestplate,armor_blue_helmet,armor_blue_leggings,armor_bronze_boots}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (2) | `iceandfire:{armor_bronze_chestplate,armor_bronze_helmet,armor_bronze_leggings,armor_copper_boots,armor_copper_chestplate,armor_copper_helmet,armor_copper_leggings,armor_copper_metal_boots,armor_copper_metal_chestplate,armor_copper_metal_helmet,armor_copper_metal_leggings,armor_electric_boots,armor_electric_chestplate,armor_electric_helmet,armor_electric_leggings,armor_gray_boots,armor_gray_chestplate,armor_gray_helmet}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (3) | `iceandfire:{armor_gray_leggings,armor_green_boots,armor_green_chestplate,armor_green_helmet,armor_green_leggings,armor_red_boots,armor_red_chestplate,armor_red_helmet,armor_red_leggings,armor_sapphire_boots,armor_sapphire_chestplate,armor_sapphire_helmet,armor_sapphire_leggings,armor_silver_boots,armor_silver_chestplate,armor_silver_helmet,armor_silver_leggings,armor_silver_metal_boots}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (4) | `iceandfire:{armor_silver_metal_chestplate,armor_silver_metal_helmet,armor_silver_metal_leggings,armor_white_boots,armor_white_chestplate,armor_white_helmet,armor_white_leggings,ash,banner_pattern_amphithere,banner_pattern_bird,banner_pattern_dread,banner_pattern_eye,banner_pattern_fae,banner_pattern_feather,banner_pattern_fire,banner_pattern_fire_head,banner_pattern_gorgon,banner_pattern_hippocampus}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (5) | `iceandfire:{banner_pattern_hippogryph_head,banner_pattern_ice,banner_pattern_ice_head,banner_pattern_lightning,banner_pattern_lightning_head,banner_pattern_mermaid,banner_pattern_sea_serpent,banner_pattern_troll,banner_pattern_weezer,bestiary,blindfold,burnt_torch,cannoli,chain,chain_sticky,chared_cobblestone,chared_dirt,chared_dirt_path}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (6) | `iceandfire:{chared_grass,chared_gravel,chared_stone,cockatrice_eye,cockatrice_scepter,cockatrice_skull,cooked_rice_with_fire_dragon_meat,cooked_rice_with_ice_dragon_meat,cooked_rice_with_lightning_dragon_meat,copper_axe,copper_hoe,copper_nugget,copper_pickaxe,copper_pile,copper_shovel,copper_sword,crackled_cobblestone,crackled_dirt}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (7) | `iceandfire:{crackled_dirt_path,crackled_grass,crackled_gravel,crackled_stone,creative_dragon_meal,cyclops_eye,cyclops_skull,deathworm_chitin_red,deathworm_chitin_white,deathworm_chitin_yellow,deathworm_egg,deathworm_egg_giant,deathworm_gauntlet_red,deathworm_gauntlet_white,deathworm_gauntlet_yellow,deathworm_red_boots,deathworm_red_chestplate,deathworm_red_helmet}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (8) | `iceandfire:{deathworm_red_leggings,deathworm_tounge,deathworm_white_boots,deathworm_white_chestplate,deathworm_white_helmet,deathworm_white_leggings,deathworm_yellow_boots,deathworm_yellow_chestplate,deathworm_yellow_helmet,deathworm_yellow_leggings,deepslate_silver_ore,diamond_hippogryph_armor,dragon_bone_block,dragon_bone_wall,dragon_debug_stick,dragon_flute,dragon_horn,dragon_ice}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (9) | `iceandfire:{dragon_ice_spikes,dragon_meal,dragon_seeker,dragon_skull_fire,dragon_skull_ice,dragon_skull_lightning,dragon_stick,dragonarmor_copper_body,dragonarmor_copper_head,dragonarmor_copper_neck,dragonarmor_copper_tail,dragonarmor_diamond_body,dragonarmor_diamond_head,dragonarmor_diamond_neck,dragonarmor_diamond_tail,dragonarmor_dragon_steel_fire_body,dragonarmor_dragon_steel_fire_head,dragonarmor_dragon_steel_fire_neck}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (10) | `iceandfire:{dragonarmor_dragon_steel_fire_tail,dragonarmor_dragon_steel_ice_body,dragonarmor_dragon_steel_ice_head,dragonarmor_dragon_steel_ice_neck,dragonarmor_dragon_steel_ice_tail,dragonarmor_dragon_steel_lightning_body,dragonarmor_dragon_steel_lightning_head,dragonarmor_dragon_steel_lightning_neck,dragonarmor_dragon_steel_lightning_tail,dragonarmor_gold_body,dragonarmor_gold_head,dragonarmor_gold_neck,dragonarmor_gold_tail,dragonarmor_iron_body,dragonarmor_iron_head,dragonarmor_iron_neck,dragonarmor_iron_tail,dragonarmor_netherite_body}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (11) | `iceandfire:{dragonarmor_netherite_head,dragonarmor_netherite_neck,dragonarmor_netherite_tail,dragonarmor_silver_body,dragonarmor_silver_head,dragonarmor_silver_neck,dragonarmor_silver_tail,dragonbone,dragonbone_arrow,dragonbone_axe,dragonbone_bow,dragonbone_hoe,dragonbone_pickaxe,dragonbone_shovel,dragonbone_sword,dragonbone_sword_fire,dragonbone_sword_ice,dragonbone_sword_lightning}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (12) | `iceandfire:{dragonegg_amethyst,dragonegg_black,dragonegg_blue,dragonegg_bronze,dragonegg_copper,dragonegg_electric,dragonegg_gray,dragonegg_green,dragonegg_red,dragonegg_sapphire,dragonegg_silver,dragonegg_white,dragonforge_fire_brick,dragonforge_fire_core,dragonforge_fire_core_disabled,dragonforge_fire_input,dragonforge_ice_brick,dragonforge_ice_core}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (13) | `iceandfire:{dragonforge_ice_core_disabled,dragonforge_ice_input,dragonforge_lightning_brick,dragonforge_lightning_core,dragonforge_lightning_core_disabled,dragonforge_lightning_input,dragonscale_amethyst,dragonscale_black,dragonscale_blue,dragonscale_bronze,dragonscale_copper,dragonscale_electric,dragonscale_gray,dragonscale_green,dragonscale_red,dragonscale_sapphire,dragonscale_silver,dragonscale_white}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (14) | `iceandfire:{dragonscales_amethyst,dragonscales_black,dragonscales_blue,dragonscales_bronze,dragonscales_copper,dragonscales_electric,dragonscales_gray,dragonscales_green,dragonscales_red,dragonscales_sapphire,dragonscales_silver,dragonscales_white,dragonsteel_fire_axe,dragonsteel_fire_block,dragonsteel_fire_boots,dragonsteel_fire_chestplate,dragonsteel_fire_helmet,dragonsteel_fire_hoe}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (15) | `iceandfire:{dragonsteel_fire_ingot,dragonsteel_fire_leggings,dragonsteel_fire_pickaxe,dragonsteel_fire_shovel,dragonsteel_fire_sword,dragonsteel_ice_axe,dragonsteel_ice_block,dragonsteel_ice_boots,dragonsteel_ice_chestplate,dragonsteel_ice_helmet,dragonsteel_ice_hoe,dragonsteel_ice_ingot,dragonsteel_ice_leggings,dragonsteel_ice_pickaxe,dragonsteel_ice_shovel,dragonsteel_ice_sword,dragonsteel_lightning_axe,dragonsteel_lightning_block}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (16) | `iceandfire:{dragonsteel_lightning_boots,dragonsteel_lightning_chestplate,dragonsteel_lightning_helmet,dragonsteel_lightning_hoe,dragonsteel_lightning_ingot,dragonsteel_lightning_leggings,dragonsteel_lightning_pickaxe,dragonsteel_lightning_shovel,dragonsteel_lightning_sword,dread_key,dread_knight_sword,dread_queen_staff,dread_queen_sword,dread_shard,dread_spawner,dread_stone,dread_stone_bricks,dread_stone_bricks_chiseled}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (17) | `iceandfire:{dread_stone_bricks_cracked,dread_stone_bricks_mossy,dread_stone_face,dread_stone_slab,dread_stone_stairs,dread_stone_tile,dread_sword,dread_torch,dreadwood_leaves,dreadwood_log,dreadwood_planks,dreadwood_planks_lock,dreadwood_sapling,earplugs,ectoplasm,egginice,epic_dragon_seeker,fire_dragon_blood}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (18) | `iceandfire:{fire_dragon_flesh,fire_dragon_heart,fire_lily,fire_stew,fishing_spear,forest_troll_leather_boots,forest_troll_leather_chestplate,forest_troll_leather_helmet,forest_troll_leather_leggings,frost_lily,frost_stew,frost_troll_leather_boots,frost_troll_leather_chestplate,frost_troll_leather_helmet,frost_troll_leather_leggings,frozen_cobblestone,frozen_dirt,frozen_dirt_path}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (19) | `iceandfire:{frozen_grass,frozen_gravel,frozen_splinters,frozen_stone,ghost_chest,ghost_cream,ghost_ingot,ghost_sword,godly_dragon_seeker,gold_hippogryph_armor,gold_pile,gorgon_head,graveyard_soil,hippocampus_fin,hippocampus_slapper,hippogryph_egg,hippogryph_skull,hippogryph_sword}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (20) | `iceandfire:{hippogryph_talon,hydra_arrow,hydra_fang,hydra_heart,hydra_skull,ice_dragon_blood,ice_dragon_flesh,ice_dragon_heart,iron_hippogryph_armor,lectern,legendary_dragon_seeker,lich_staff,lightning_dragon_blood,lightning_dragon_flesh,lightning_dragon_heart,lightning_lily,lightning_stew,manuscript}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (21) | `iceandfire:{mountain_troll_leather_boots,mountain_troll_leather_chestplate,mountain_troll_leather_helmet,mountain_troll_leather_leggings,nest,netherite_hippogryph_armor,pixie_dust,pixie_dust_milky_tea,pixie_house_birch,pixie_house_dark_oak,pixie_house_mushroom_brown,pixie_house_mushroom_red,pixie_house_oak,pixie_house_spruce,pixie_jar_0,pixie_jar_1,pixie_jar_2,pixie_jar_3}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (22) | `iceandfire:{pixie_jar_4,pixie_jar_empty,pixie_wand,pixie_wings,podium_acacia,podium_birch,podium_dark_oak,podium_jungle,podium_oak,podium_spruce,raw_silver,raw_silver_block,rotten_egg,sapphire_block,sapphire_gem,sapphire_ore,sea_serpent_arrow,sea_serpent_fang}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (23) | `iceandfire:{sea_serpent_scale_block_blue,sea_serpent_scale_block_bronze,sea_serpent_scale_block_deepblue,sea_serpent_scale_block_green,sea_serpent_scale_block_purple,sea_serpent_scale_block_red,sea_serpent_scale_block_teal,sea_serpent_scales_blue,sea_serpent_scales_bronze,sea_serpent_scales_deepblue,sea_serpent_scales_green,sea_serpent_scales_purple,sea_serpent_scales_red,sea_serpent_scales_teal,seaserpent_skull,sheep_boots,sheep_chestplate,sheep_helmet}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (24) | `iceandfire:{sheep_leggings,shiny_scales,sickly_dragon_meal,silver_axe,silver_block,silver_hoe,silver_ingot,silver_nugget,silver_ore,silver_pickaxe,silver_pile,silver_shovel,silver_sword,siren_flute,siren_tear,stone_statue,stymphalian_arrow,stymphalian_bird_dagger}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (25) | `iceandfire:{stymphalian_bird_feather,stymphalian_feather_bundle,stymphalian_skull,summoning_crystal_fire,summoning_crystal_ice,summoning_crystal_lightning,tide_blue_boots,tide_blue_chestplate,tide_blue_helmet,tide_blue_leggings,tide_bronze_boots,tide_bronze_chestplate,tide_bronze_helmet,tide_bronze_leggings,tide_deepblue_boots,tide_deepblue_chestplate,tide_deepblue_helmet,tide_deepblue_leggings}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (26) | `iceandfire:{tide_green_boots,tide_green_chestplate,tide_green_helmet,tide_green_leggings,tide_purple_boots,tide_purple_chestplate,tide_purple_helmet,tide_purple_leggings,tide_red_boots,tide_red_chestplate,tide_red_helmet,tide_red_leggings,tide_teal_boots,tide_teal_chestplate,tide_teal_helmet,tide_teal_leggings,tide_trident,tide_trident_inventory}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |
| Items (27) | `iceandfire:{troll_leather_forest,troll_leather_frost,troll_leather_mountain,troll_skull,troll_tusk,troll_weapon_axe,troll_weapon_column,troll_weapon_column_forest,troll_weapon_column_frost,troll_weapon_hammer,troll_weapon_trunk,troll_weapon_trunk_frost,weezer_blue_album,wither_shard,witherbone}` | Full per-item stats in `iceandfire-ce.tsv`; silver/copper unified by AlmostUnified; dragon hearts/skulls/eggs from corpse looting. |

## Lore and guidance

- Ships a Patchouli book entry (`assets/iceandfire/patchouli_books/iceandfire/en_us/{categories,entries}/introduction.json`) alongside the Bestiary / Manuscript progression.

## Integrations

- **Dependencies:** `jupiter`, `uranus`, bundled `integration` (`nested-integration-neoforge-0.2`).
- **Pack datapacks & scripts:** `lead-leylines-nether-fire-dragons`, `lead-leylines-nether-pixies`, `armageddon_gear_tags.js`, `fractured_realities_recipes.js`, `incontrol/spawn.json`.
- **Unification & UI:** AlmostUnified (`materials.json:12`), Tooltip Overhaul (`custom_frames.json:1157`), AttributeFix (`generic.dragon_forge_speed.json`), Cristel Lib (`cristellib/iceandfire/*.json5`).
- **Addons:** [loot-integrations-ice-and-fire](loot-integrations-ice-and-fire.md), `compat-epic-fight-ice-and-fire` datapack.

## Needs a runtime test

- Confirm whether `iceandfire:dread_queen` is intentionally omitted or spawned differently in CE `2.2.3`.
- Confirm Nether Fire Dragon roosts/caves and Pixie Villages generate cleanly with `lead-leylines-nether-{fire-dragons,pixies}`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/iceandfire-ce/main/com/iafenvoy/iceandfire/`: `mixin/{Chicken,LivingEntity,Mob,StructureManager,WorldGenRegion}Mixin.java`, `mixin/LivingEntityAccessor.java`, `registry/IafTrades.java`.
- Jar inspection: `IceAndFireCE-1.21.1-neoforge-2.2.3.jar` (`iceandfire.mixins.json`, Patchouli files, `META-INF/jarjar/integration-neoforge-0.2.jar`).
- Pack files: `pack/config/iceandfire/{iaf-common,iaf-client}.json`, `pack/global_packs/required_data/lead-leylines-nether-{fire-dragons,pixies}/**`, `pack/config/incontrol/spawn.json`, `pack/kubejs/server_scripts/{armageddon_gear_tags,fractured_realities_recipes}.js`, `pack/config/almostunified/unification/materials.json`, `pack/config/ftbquests/quests/chapters/{getting_started,act1_verdant_veil,combat_arsenal_bosses}.snbt`, `docs/mods/rules.md:73`.
- Runtime data: `docs/mods/reference/data/iceandfire-ce.tsv`.
