+++
path = "mods/myths-n-legends.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# myths-n-legends

Myths & Legends (`mythsandlegends`, `mythsandlegends-1.1.0.jar`, `both` sides) is a dark-fantasy folklore mod adding 25 living entities (including 3 bosses: The Black Charro, Cogwork Construct, and Warborn Aegis, plus The Chronicler NPC), 5 structures, 1 biome (`mythsandlegends:umbral_wasteland`), 2 status effects, 13 research-gated crafting unlocks, 5 Curios relics, Blood Moon sky events, and 147 items/blocks.

Required dependencies: [curios](curios.md), [geckolib](geckolib.md). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `mythsandlegends` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default configs:** `.cache/mod-reference/server-config/mythsandlegends-common.toml` runs at defaults (`overrideMinecraftCape = false`, `music.enable = true`, `mobs.disable_imp = false`, `black_charro.health = 370.0`, `possessed_armor_inquisitor.health = 120.0`, `amarok.health = 100.0`, `omecuaime.health = 125.0`, `lampad.health = 35.0`).
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/mythsandlegends/{structure_toggle_config,structure_placement_config}.json5` keep all 5 structures enabled at default spacing (`ancient_vestiges` 64/50, `mausoleum` 64/50, `old_camp` 64/50, `scorched_nest` 27/4; `chronicler_house` has no placement config entry and reports `spacing ?/?`).

### Problems found

- **Unobtainable `cogcore`:** `CogworkConstructEntity.java:253` checks `itemStack.is(MLItems.COGCORE)` to activate a dormant Cogwork Construct, but `cogcore` has no recipe, loot table, or loot modifier in the jar/runtime data.
- **Very rare `ritual_flame` loot chance:** `RitualFlameLootModifier.java` rolls only `0.3%` (`0.003F`) in Nether Bastion and Fortress chests.
- **Unreachable biome in default worldgen:** `mythsandlegends:umbral_wasteland` reports `in no dimension` in `myths-n-legends.tsv`.
- **No Armageddon tier lock:** No Myths & Legends gear appears in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Note on `data/minecraft/recipe/` (18 files):** All 18 recipes under the `minecraft:` namespace are Myths & Legends' own `forsaken_stone`, `umbral_sandstone`, and `marigold` stonecutting/dye recipes — none override vanilla recipes.

## Technical behaviour

- **4 mixins (`mythsandlegends.mixins.json`, all common):**
  - `CraftingMenuMixin`: intercepts `slotChangedCraftingGrid` and returns `Optional.empty()` whenever a recipe requires one of the 13 `data/mythsandlegends/research/` entries the player has not completed.
  - `MoonMixin`: swaps the sky moon texture during active Blood Moon events (`ClientEvents.isBloodMoonActive`).
  - `SunMixin`: swaps the sky sun texture inside `mythsandlegends:umbral_wasteland`.
  - `ZombieMixin`: converts any `Zombie` standing in powder snow for `200` ticks (10 s) into a `mythsandlegends:draugr`.
- **Global loot modifiers (`data/mythsandlegends/loot_modifiers/`):**
  - `ritual_flame.json`: `0.3%` (`0.003F`) in `BASTION_{TREASURE,OTHER,BRIDGE,HOGLIN_STABLE}` and `NETHER_BRIDGE` chests.
  - `tainted_bell.json`: `20%` (`0.2F`) in `STRONGHOLD_LIBRARY`, `ANCIENT_CITY`, and `WOODLAND_MANSION` chests.
- **13 research entries (`data/mythsandlegends/research/`):** `antique_emblem_research`, `copper_coin_research`, `gargoyle_anatomy_research`, `gargoyle_arsenal_research`, `higa_amulet_research`, `molten_fist_research`, `nightfrost_toolset_research`, `noctifer_tenebris`, `spirit_supressing_bell_research`, `stone_sanctum_table_research`, `tenebrite_refinement_research`, `torngarsuk_blessing`, `winter_stalker_armor_research`.
- **Curios relics (`data/curios/tags/item/`):** `belt` (`fire_heart`), `body` (`antique_emblem`), `charm` (`higa_amulet`), `necklace` (`necklace_of_torngarsuk`), `ring` (`svarogs_ring`).
- **Command / NPC:** `mythsandlegends:chronicler` is an NPC living in `chronicler_house` tied to `ritual_flame` and lore/research progression.

## Bosses, raids and events

| Name | ID | Stats | Spawn / placement | Drops / notes |
| --- | --- | --- | --- | --- |
| Warborn Aegis | `mythsandlegends:warborn_aegis` | 400 HP, 8 dmg, 12 armor | Boss encounter | Boss (no loot table key in TSV). |
| The Black Charro | `mythsandlegends:black_charro` | 370 HP, 5 dmg, 4 armor | Boss encounter | `entities/black_charro`. |
| Cogwork Construct | `mythsandlegends:cogwork_construct` | 280 HP, 8 dmg, 6 armor | Activated with `cogcore` | Dormant until given `mythsandlegends:cogcore` (`CogworkConstructEntity:253`). |
| Omecuaime | `mythsandlegends:omecuaime` | 125 HP, 12 dmg, 4 armor | 15 biomes | Mini-boss / folklore monster. |
| Possessed Armor Inquisitor | `mythsandlegends:possessed_armor_inquisitor` | 120 HP, 8 dmg, 12 armor | `old_camp` | `entities/possessed_armor`. |
| Amarok | `mythsandlegends:amarok` | 100 HP, 8 dmg, 4 armor | 34 cold biomes | `entities/amarok`. |

## Creatures and NPCs

| Name | ID | Stats | Spawn / obtain | Drops / notes |
| --- | --- | --- | --- | --- |
| Abaddon | `mythsandlegends:abaddon` | monster, health 45, damage 6.5, armor 3.5 | spawns in 3 biomes: minecraft:crimson_forest, minecraft:warped_forest, regions_unexplored:infer... | loot entities/abaddon |
| Alp | `mythsandlegends:alp` | monster, health 10, damage 2 | spawns in 15 biomes: ars_elemental:cascading_forest, biomeswevegone:bayou, biomeswevegone:cypre... | - |
| The Chronicler | `mythsandlegends:chronicler` | misc, health 20 | Structure / event / spawned | - |
| Cogling | `mythsandlegends:cogling` | monster, health 5, damage 1.5, armor 0.5 | Structure / event / spawned | - |
| Condemned Soul | `mythsandlegends:condemned` | monster, health 12, damage 2 | spawns in 2 biomes: minecraft:soul_sand_valley, umbral_wasteland | loot entities/condemned |
| Draugr | `mythsandlegends:draugr` | monster, health 35, damage 4, armor 3 | spawns in 34 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, minecraft:fr... | - |
| Eidolon | `mythsandlegends:eidolon` | monster, health 45, damage 6.5 | spawns in 2 biomes: minecraft:soul_sand_valley, umbral_wasteland | - |
| Gargoyle | `mythsandlegends:gargoyle` | monster, health 60, damage 6 | spawns in 34 biomes: ars_elemental:flashing_forest, biomeswevegone:canadian_shield, biomesweveg... | loot entities/gargoyle |
| Gearbound Headsman | `mythsandlegends:gearbound_headsman` | monster, health 45, damage 6.5, armor 2 | Structure / event / spawned | - |
| Imp | `mythsandlegends:imp` | monster, health 5, damage 3 | spawns in 1 biomes: minecraft:basalt_deltas | - |
| Imp Clone | `mythsandlegends:imp_clone` | monster, health 2.5, damage 1.5 | Structure / event / spawned | loot entities/imp_clone |
| Jiangshi | `mythsandlegends:jiangshi` | monster, health 25, damage 4, armor 2 | Structure / event / spawned | loot entities/jiangshi |
| Karakondjul | `mythsandlegends:karakondjul` | monster, health 50, damage 5.5, armor 5 | spawns in 34 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, minecraft:fr... | loot entities/karakondjul |
| Lampad | `mythsandlegends:lampad` | monster, health 30, damage 6, armor 2 | spawns in 3 biomes: minecraft:crimson_forest, minecraft:warped_forest, regions_unexplored:infer... | loot entities/lampad |
| Possessed Armor Knight | `mythsandlegends:possessed_armor` | monster, health 30, damage 2, armor 8 | placed in ancient_vestiges/ancient_vestiges_center, ancient_vestiges/ancient_vestiges_left, anc... | loot entities/possessed_armor |
| Possessed Armor Archer | `mythsandlegends:possessed_armor_archer` | monster, health 25, damage 2, armor 4 | placed in ancient_vestiges/ancient_vestiges_center, ancient_vestiges/ancient_vestiges_right, ol... | loot entities/possessed_armor_archer |
| Possessed Armor Lancer | `mythsandlegends:possessed_armor_lancer` | monster, health 60, damage 6, armor 10 | placed in ancient_vestiges/ancient_vestiges_center, ancient_vestiges/ancient_vestiges_left | loot entities/possessed_armor_lancer |
| Scorched Sentinel | `mythsandlegends:scorched_sentinel` | monster, health 35, damage 6 | placed in scorched_nest/mobs/scorched_sentinel | loot entities/scorched_sentinel |
| Shade Jelly | `mythsandlegends:shade_jelly` | creature, health 10 | spawns in 2 biomes: minecraft:deep_dark, umbral_wasteland | - |

Helper / projectile entities (`entity-other`, 11 total):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & fx | `mythsandlegends:{cursed_lightning,effect_screen_shake,falling_block,frost_spike,hell_light,infernal_thorn,molten_ball,shadow_horse,thrown_block,umbral_hand,umbral_orb}` | Combat projectiles, mounts (`shadow_horse`), and screen shake. |

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Umbral Wasteland | `mythsandlegends:umbral_wasteland` | Biome (temperature 0.7) | in no dimension |
| Ancient Vestiges | `mythsandlegends:ancient_vestiges` | minecraft:jigsaw, surface_structures | mythsandlegends:ancient_vestiges spacing 128/100; 26 biomes: biomeswevegone:allium_shrubland, biomeswevegone:amaranth_grassland, biomeswevegone:coconino_meadow (+23) |
| Chronicler House | `mythsandlegends:chronicler_house` | minecraft:jigsaw, surface_structures | mythsandlegends:chronicler_house spacing ?/?; 297 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+294) |
| Mausoleum | `mythsandlegends:mausoleum` | minecraft:jigsaw, surface_structures | mythsandlegends:mausoleum spacing 128/100; 27 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevegone:red_rock_peaks (+24) |
| Old Camp | `mythsandlegends:old_camp` | minecraft:jigsaw, surface_structures | mythsandlegends:old_camp spacing 128/100; 12 biomes: minecraft:flower_forest, minecraft:meadow, regions_unexplored:mauve_hills (+9) |
| Scorched Nest | `mythsandlegends:scorched_nest` | minecraft:jigsaw, lakes | mythsandlegends:scorched_nest spacing 54/8; 1 biomes: minecraft:basalt_deltas |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Petrified | `mythsandlegends:petrified` | Status effect. |
| Spirit Suppression | `mythsandlegends:spirit_suppression` | Status effect. |

## Items and gear

Potted blocks (`block` kind in TSV):

| Name | ID | Stats |
| --- | --- | --- |
| block.mythsandlegends.potted_abyss_bush | `mythsandlegends:potted_abyss_bush` | hardness 0 |
| block.mythsandlegends.potted_marigold | `mythsandlegends:potted_marigold` | hardness 0 |
| block.mythsandlegends.potted_mourning_thorns | `mythsandlegends:potted_mourning_thorns` | hardness 0 |

Spawn eggs (`*_spawn_egg`, 24 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Mob spawn eggs | `mythsandlegends:*_spawn_egg` | All 24 creative spawn eggs. |

Items, relics, blocks, and advancement icons (123 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Items (1) | `mythsandlegends:{abyss_bush,abyss_stares_back,altar_of_the_dead,amarok_essence,ancient_copper_coin,antique_emblem,around_the_world,blood_moon,bloodstone_brick,bloodstone_brick_slab,bloodstone_brick_stairs,bloodstone_brick_wall,bound_soul_block,bound_soul_ingot,bound_soul_slab,bound_soul_stairs}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (2) | `mythsandlegends:{brass_bars,brass_block,brass_chute,brass_grate,brass_ingot,brass_slab,brass_stairs,brass_trapdoor,brass_wall,candle_wall_sconce,cast_shroom,chiseled_forsaken_stone,chiseled_umbral_sandstone,cogcore,copper_coin_sword,core_of_abaddon}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (3) | `mythsandlegends:{cursed_core,cursed_core_block,cut_brass,cut_brass_stairs,cut_umbral_sandstone,cut_umbral_sandstone_slab,ethereal_flame,fire_heart,forsaken_stone,forsaken_stone_brick,forsaken_stone_brick_slab,forsaken_stone_brick_stairs,forsaken_stone_brick_wall,gargoyle_arm,gargoyle_axe,gargoyle_effigy}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (4) | `mythsandlegends:{gargoyle_fragment,gargoyle_head,gargoyle_leg,gargoyle_shard,gargoyle_torso,gargoyle_wing,glacial_binding,higa_amulet,infernum_block,infernum_ingot,infernum_upgrade_smithing_template,infernum_warplate_boots,infernum_warplate_chestplate,infernum_warplate_helmet,infernum_warplate_leggings,ironshade_boots}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (5) | `mythsandlegends:{ironshade_chestplate,ironshade_helmet,ironshade_leggings,karakondjul_horn,karakondjul_pelt,karakondjul_pelt_block,karakondjul_pelt_carpet,lantern_of_hecate,maledictum_shield,marigold,molten_fist,mourning_thorns,music_disc_bloody_remnants,music_disc_cursed_rider,music_disc_dormant_sentinel,necklace_of_torngarsuk}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (6) | `mythsandlegends:{nightfrost_axe,nightfrost_dagger,nightfrost_hoe,nightfrost_pickaxe,nightfrost_shovel,noctifer_tenebris,pointed_bloodstone,polished_bloodstone,polished_bloodstone_slab,polished_bloodstone_stairs,possessed_armor_fragment,refined_tenebrite,research_notes,ritual_flame,scorched_bone,scorched_bone_block}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (7) | `mythsandlegends:{scorched_skin,smooth_umbral_sandstone,smooth_umbral_sandstone_slab,smooth_umbral_sandstone_stairs,soulbinder_amulet,soulpiercer_boots,soulpiercer_chestplate,soulpiercer_helmet,soulpiercer_leggings,spirit_suppressing_bell,steam_vent,stone_sanctum_table,stony_shield,svarogs_ring,tainted_bell,tenebrite_shard}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |
| Items (8) | `mythsandlegends:{tombstone,umbral_sand,umbral_sandstone,umbral_sandstone_slab,umbral_sandstone_stairs,umbral_sandstone_wall,winter_stalker_boots,winter_stalker_chestplate,winter_stalker_helmet,winter_stalker_leggings,wooden_barricade}` | Full details in `myths-n-legends.tsv`; `ritual_flame` & `tainted_bell` via global loot modifiers; `cogcore` unobtainable; `abyss_stares_back`, `around_the_world`, `blood_moon`, `karakondjul_horn` are advancement icons. |

## Integrations

- **Dependencies:** [curios](curios.md) (5 slot tags), [geckolib](geckolib.md).
- **Cristel Lib:** Manages structure toggle and placement configs for all 5 structures.

## Needs a runtime test

- Confirm whether `mythsandlegends:cogcore` can be obtained anywhere in-game (none found in recipes, loot tables, or loot modifiers).
- Confirm whether `CraftingMenuMixin` interacts cleanly with other recipe-hiding/crafting UIs.
- Confirm whether `mythsandlegends:chronicler_house` generates cleanly despite missing a `structure_placement_config.json5` entry.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/myths-n-legends/main/com/ovinter/mythsandlegends/`: `mixin/{CraftingMenu,Moon,Sun,Zombie}Mixin.java`, `datagen/loot/{RitualFlame,TaintedBell}LootModifier.java`, `entity/.../CogworkConstructEntity.java`.
- Jar data: `mythsandlegends-1.1.0.jar` (`data/minecraft/recipe/*`, `data/minecraft/advancement/*`, `data/mythsandlegends/loot_modifiers/*`, `data/mythsandlegends/research/*`, `data/curios/tags/item/*`).
- Configs: `.cache/mod-reference/server-config/mythsandlegends-common.toml`, `.cache/mod-reference/server-config/cristellib/mythsandlegends/*.json5`.
- Runtime data: `docs/mods/reference/data/myths-n-legends.tsv`.
