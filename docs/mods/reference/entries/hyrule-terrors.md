+++
path = "mods/hyrule-terrors.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# hyrule-terrors

Zelda: Hyrule Terrors (`hyrule_terrors`, `Hyrule_Terrors-neoforge-3.1.2-1.21.1.jar`, `both` sides) adds BOTW/TOTK-inspired monsters (Bokoblins, Chuchus, Keese, Lizalfos, Stalmoblins), 3 bosses (Hinox, Guardian Stalker, Master Kohga), Koroks & Hestu, fairies & Great Fairy fountains, Blood Moon nights, cooking-pot dishes, the Master Sword & Hylian Shield, ancient horse armor, and 12 structures.

Required dependencies: `architectury`, `azurelib`, `cloth_config`.

## In this pack

- **No pack overrides or scripts:** `hyrule_terrors` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default config (`.cache/mod-reference/server-config/hyrule_terrors.json5`):** `bloodMoonEnable = true` (every `8` days, `1.0` chance, respawns Hinox/Guardians/Kohga, `0.45` bonus drop chance), `masterSwordEnable = true` (`+6.0` vs evil, awakens in Nether/End or near sculk/bosses, `8.0` beam dmg), `fairyAutoRevive = true` (`10` half-hearts), `greatFairyArmorUpgrades = true`, `naviStartWithPlayer = false`, `ocarinaEnable = true` (cross-dimension soaring enabled), `addLegendaryChestLoot = true`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/hyrule_terrors/structure_placement_config.json5` manages all 10 structure sets. Two stale `-had-error.json5` files exist alongside them containing only 6 older structures (`bokoblin_fort*`, `great_fairy_fountain`, `guardian_ruins`, `hinox_clearing` — missing `korok_backpack_camp`, `korok_grove`, `korok_puzzles`, `yiga_hideout_arena`).

### Problems found

- **Stale Cristel Lib `-had-error.json5` files:** Generated runtime cache holds `structure_{placement,toggle}_config-had-error.json5` from an earlier 6-structure schema.
- **No Armageddon tier lock:** Hyrule Terrors weapons (including the Master Sword) and armor are not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Steel ingot unified / no local recipe:** `hyrule_terrors:steel` shows empty `obtain` in `hyrule-terrors.tsv`.

## Technical behaviour

- **6 mixins (`hyrule_terrors.mixins.json`, 1 common + 5 client):**
  - `AbstractHorseAncientMixin`: calls `AncientHorseManager.tickHorse` every horse tick.
  - Client: `ClientLevelBloodMoonMixin`, `FogRendererBloodMoonMixin`, `LevelRendererBloodMoonMixin` (Blood Moon sky/fog/moon tint), `HorseArmorLayerAncientMixin` + `HorseModelAccessor` (glowmask and crests for ancient horse armor).
- **Wandering Trader & Hestu trades:** `HTWandererTradesNeoForge` hooks `WandererTradesEvent` (`HyruleTrades.generic()` / `HyruleTrades.rare()`). `HestuEntity.java:382-383` sells `forest_dwellers_sword` (`6× korok_seed`) and `forest_dwellers_bow` (`8× korok_seed`) and accepts Korok Seeds for satchel upgrades.
- **Korok puzzles & fairies:** Solving Korok puzzles spawns `KorokEntity` giving `2× hyrule_terrors:korok_seed` (`KorokEntity.java:556`). Bottling fairies yields `bottled_{,blue_,green_,purple_,yellow_}fairy` (auto-revive enabled by default).
- **Curios:** `data/curios/tags/item/charm.json` registers `hyrule_terrors:fairy_charm`.
- **Cooking pot dishes:** `dubious_food`, `fairy_tonic`, `hearty_simmered_fruit`, `simmered_fruit`, `{meat,mushroom,seafood,tough_meat}_skewer` are produced by the mod's cooking mechanic rather than standard crafting recipes.

## Bosses, raids and events

| Name | ID | Stats | Spawn / placement | Notes |
| --- | --- | --- | --- | --- |
| Master Kohga | `hyrule_terrors:master_kohga` | 380 HP, 12 dmg, 10 armor | `yiga_hideout_arena` (`spawnWeight = 0`) | Boulder dmg `13.0`, stun `80`t, `100` XP, respawns on Blood Moon. |
| Guardian Stalker | `hyrule_terrors:guardian_stalker` | 360 HP, 14 dmg, 14 armor | `guardian_ruins` (`spawnWeight = 0`) | Dormant spawn, `36.0` leg HP, `28.0` laser dmg (`8`t parry window), respawns on Blood Moon. |
| Hinox | `hyrule_terrors:hinox` | 260 HP, 14 dmg, 6 armor | `hinox_clearing` (`spawnWeight = 0`) | Sleeping spawn, necklace stealing allowed, `2.0×` eye crit, `64`t stun, respawns on Blood Moon. |

## Creatures and NPCs

| Name | ID | Stats | Spawn / placement | Drops / notes |
| --- | --- | --- | --- | --- |
| Bokoblin | `hyrule_terrors:bokoblin` | monster, health 18, damage 3 | spawns in 83 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elementa... | loot entities/bokoblin |
| Blue Chuchu | `hyrule_terrors:chuchu` | monster, health 10, damage 2 | spawns in 70 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elementa... | loot entities/chuchu |
| Red Chuchu | `hyrule_terrors:chuchu_red` | monster, health 10, damage 2 | spawns in 40 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:atacama_outback, biomeswe... | loot entities/chuchu_red |
| White Chuchu | `hyrule_terrors:chuchu_white` | monster, health 12, damage 2 | spawns in 36 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, biomeswevego... | loot entities/chuchu_white |
| Yellow Chuchu | `hyrule_terrors:chuchu_yellow` | monster, health 10, damage 2 | spawns in 84 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elementa... | loot entities/chuchu_yellow |
| Electric Keese | `hyrule_terrors:electric_keese` | monster, health 14, damage 3 | spawns in 28 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:atacama_outback, biomeswe... | loot entities/electric_keese |
| Fairy | `hyrule_terrors:fairy` | ambient, health 6 | spawns in 27 biomes: biomeswevegone:allium_shrubland, biomeswevegone:amaranth_grassland, biomes... | - |
| Fire Keese | `hyrule_terrors:fire_keese` | monster, health 14, damage 3 | spawns in 51 biomes: betternether:bone_reef, betternether:crimson_glowing_woods, betternether:c... | loot entities/fire_keese |
| Hestu | `hyrule_terrors:hestu` | creature, health 60 | spawns in 112 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_element... | - |
| Ice Keese | `hyrule_terrors:ice_keese` | monster, health 14, damage 3 | spawns in 36 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, biomeswevego... | loot entities/ice_keese |
| Keese | `hyrule_terrors:keese` | monster, health 10, damage 2 | spawns in 296 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_element... | loot entities/keese |
| Backpack Korok | `hyrule_terrors:korok_backpack` | creature, health 20 | Puzzle / companion / spawned | - |
| Heart Korok | `hyrule_terrors:korok_heart` | creature, health 20 | Puzzle / companion / spawned | - |
| Maple Korok | `hyrule_terrors:korok_maple` | creature, health 20 | Puzzle / companion / spawned | - |
| Tall Korok | `hyrule_terrors:korok_tall` | creature, health 20 | Puzzle / companion / spawned | - |
| Lizalfos | `hyrule_terrors:lizalfos` | monster, health 20, damage 4 | spawns in 86 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elementa... | loot entities/lizalfos |
| Navi | `hyrule_terrors:navi` | ambient, health 20 | Puzzle / companion / spawned | - |
| Stalmoblin | `hyrule_terrors:stalmoblin` | monster, health 30, damage 6 | spawns in 160 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_element... | loot entities/stalmoblin |

Helper / projectile entities (`entity-other`, 8 total):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & attacks | `hyrule_terrors:{ancient_arrow,earthwake_wave,guardian_laser,hinox_boulder,kohga_iron_boulder,kohga_spiky_boulder,sword_beam,wind_slash}` | Ancient arrow, Guardian laser, boulders, sword beam, wind slash, earthwake wave. |

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Bokoblin Fort | `hyrule_terrors:bokoblin_fort` | minecraft:jigsaw, top_layer_modification | hyrule_terrors:bokoblin_fort spacing 56/16; 83 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+80) |
| Bokoblin Fort Tree 1 | `hyrule_terrors:bokoblin_fort_tree_1` | minecraft:jigsaw, top_layer_modification | hyrule_terrors:bokoblin_fort_tree_1 spacing 56/16; 57 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+54) |
| Bokoblin Fort Tree 2 | `hyrule_terrors:bokoblin_fort_tree_2` | minecraft:jigsaw, top_layer_modification | hyrule_terrors:bokoblin_fort_tree_2 spacing 56/16; 57 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+54) |
| Great Fairy Fountain | `hyrule_terrors:great_fairy_fountain` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:great_fairy_fountain spacing 72/32; 118 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+115) |
| Guardian Ruins | `hyrule_terrors:guardian_ruins` | minecraft:jigsaw, top_layer_modification | hyrule_terrors:guardian_ruins spacing 68/28; 48 biomes: biomeswevegone:allium_shrubland, biomeswevegone:amaranth_grassland, biomeswevegone:araucaria_savanna (+45) |
| Hinox Clearing | `hyrule_terrors:hinox_clearing` | minecraft:jigsaw, top_layer_modification | hyrule_terrors:hinox_clearing spacing 64/28; 110 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+107) |
| Korok Backpack Camp | `hyrule_terrors:korok_backpack_camp` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:korok_backpack_camp spacing 48/24; 112 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+109) |
| Korok Flower Ring | `hyrule_terrors:korok_flower_ring` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:korok_puzzles spacing 28/14; 112 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+109) |
| Korok Grove | `hyrule_terrors:korok_grove` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:korok_grove spacing 64/32; 112 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+109) |
| Korok Leaf Pile | `hyrule_terrors:korok_leaf_pile` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:korok_puzzles spacing 28/14; 112 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+109) |
| Korok Pinwheel Stump | `hyrule_terrors:korok_pinwheel_stump` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:korok_puzzles spacing 28/14; 112 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+109) |
| Yiga Hideout Arena | `hyrule_terrors:yiga_hideout_arena` | hyrule_terrors:dry_jigsaw, top_layer_modification | hyrule_terrors:yiga_hideout_arena spacing 56/24; 40 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:atacama_outback, biomeswevegone:baobab_savanna (+37) |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Frost Resistance | `hyrule_terrors:frost_resistance` | Status effect. |
| Shock Resistance | `hyrule_terrors:shock_resistance` | Status effect. |

## Items and gear

Wall block (`block` kind in TSV):

| Name | ID | Stats |
| --- | --- | --- |
| Bokoblin Head | `hyrule_terrors:bokoblin_wall_head` | hardness 1 |

Spawn eggs (`*_spawn_egg`, 20 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Mob spawn eggs | `hyrule_terrors:*_spawn_egg` | All 20 creative spawn eggs. |

Items, weapons, armor, dishes, and Korok blocks (105 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Items (1) | `hyrule_terrors:{ancient_arrow,ancient_bow,ancient_core,ancient_gear,ancient_horse_armor,ancient_screw,ancient_shield,ancient_spring,barbarian_boots,barbarian_chestplate,barbarian_helmet,barbarian_leggings,bokoblin_arm,bokoblin_fang,bokoblin_head,bokoblin_horn}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |
| Items (2) | `hyrule_terrors:{bottled_blue_fairy,bottled_fairy,bottled_green_fairy,bottled_purple_fairy,bottled_yellow_fairy,boulder_breaker,chilly_elixir,chuchu_jelly,chuchu_jelly_red,chuchu_jelly_white,chuchu_jelly_yellow,cooking_pot,dubious_food,earthwake_scroll,electro_elixir,evil_spirit_boots}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |
| Items (3) | `hyrule_terrors:{evil_spirit_chestplate,evil_spirit_helmet,evil_spirit_leggings,fairy_charm,fairy_tonic,fireproof_elixir,forest_dwellers_bow,forest_dwellers_sword,great_fairy_fountain,hasty_elixir,hearty_elixir,hearty_simmered_fruit,hero_boots,hero_chestplate,hero_helmet,hero_leggings}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |
| Items (4) | `hyrule_terrors:{hestus_gift,hinox_guts,hinox_toenail,hinox_tooth,hylian_shield,keese_eyeball,knight_boots,knight_chestplate,knight_helmet,knight_leggings,knights_claymore,kohga_mask,korok_camp_marker,korok_flower_bud,korok_leaf_pile,korok_pinwheel_stump}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |
| Items (5) | `hyrule_terrors:{korok_satchel,korok_seed,lizal_spear,lizalfos_horn,lizalfos_horn_dagger,lizalfos_tail,lizalfos_talon,mastersword,meat_skewer,mighty_bananas,mighty_elixir,mighty_meat_skewer,mushroom_skewer,music_disc_great_fairy_fountain,music_disc_master_kohga,ocarina_of_time}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |
| Items (6) | `hyrule_terrors:{phantom_boots,phantom_chestplate,phantom_helmet,phantom_leggings,rupee,rupee_blue,rupee_red,seafood_skewer,silver_longsword,simmered_fruit,sneaky_elixir,spiked_moblin_club,stealth_boots,stealth_chestplate,stealth_helmet,stealth_leggings}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |
| Items (7) | `hyrule_terrors:{steel,sword_beam,tough_elixir,tough_meat_skewer,windcleaver,zora_boots,zora_chestplate,zora_helmet,zora_leggings}` | Full stats in `hyrule-terrors.tsv`; `forest_dwellers_sword` / `forest_dwellers_bow` sold by Hestu for Korok Seeds; dishes cooked in-world. |

## Integrations

- **Dependencies:** `architectury`, `azurelib`, `cloth_config`.
- **Curios:** Registers `hyrule_terrors:fairy_charm` in `charm`.
- **Cristel Lib:** Manages 10 structure sets (stale `-had-error` files remain in runtime config cache).

## Needs a runtime test

- Confirm whether `hyrule_terrors:bloodMoonEnable` visually conflicts with [myths-n-legends](myths-n-legends.md)'s `MoonMixin` during overlapping Blood Moon events.
- Confirm whether `hyrule_terrors` weapons (especially Master Sword) should be gated in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/hyrule-terrors/main/net/bandit/hyrule_terrors/`: `mixin/*`, `neoforge/HTWandererTradesNeoForge.java`, `entity/mobs/{Hestu,Korok}Entity.java`.
- Configs: `.cache/mod-reference/server-config/hyrule_terrors.json5`, `.cache/mod-reference/server-config/cristellib/hyrule_terrors/*.json5`.
- Jar data: `Hyrule_Terrors-neoforge-3.1.2-1.21.1.jar` (`data/curios/tags/item/charm.json`).
- Runtime data: `docs/mods/reference/data/hyrule-terrors.tsv`.
