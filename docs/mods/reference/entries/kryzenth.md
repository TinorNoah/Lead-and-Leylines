+++
path = "mods/kryzenth.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# kryzenth

Kryzenth: Myths & Meteors (`kryzenth`, `kryzenth-2.0.1.jar`, `both` sides) is a massive folklore, meteor-mining, and boss-progression mod adding 2 dimensions (`kryzenth:abyss`, `kryzenth:underworld`), 10 biomes, 19 structures, 147 living entities (including multi-mythology bosses up to the 2,500 HP Star Devourer), 52 enchantments, 9 status effects, 1,324 items/blocks, Curios jewelry, a 7×7 Infinity Forge, and a Royal Anvil.

Required dependencies: [geckolib](geckolib.md). No mixins inside the Kryzenth jar (`mixins: []`). Exact-pinned at `2.0.1` by [leylines-patches](leylines-patches.md) (`docs/mods/rules.md:53`). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **Meteor tuning (`pack/config/kryzenth-common.toml`):** Overrides 5 defaults from `.cache/mod-reference/server-config/kryzenth-common.toml`: `craterRadius` `6` → `3`, `meteorsPerShowerNight` `4` → `2`, `weightDiamond` `6` → `0`, `weightEmerald` `6` → `0`, and `netheriteChance` `0.002` → `0.0`. All other sections (`powers.armorFlight = true`, `abyssal_rifts.enabled = true`, `gashadokuro.enabled = true`, `veyrath.naturalSpawn = true`, `veyrath.cometBreaksBlocks = false`) stay at default.
- **`lead-leylines-load-fixes` worldgen overrides:** Fixes the 1.21.1 `UniformInt` JSON codec mismatch (flattening nested `"value": {min_inclusive, max_inclusive}`) across 5 files under `pack/global_packs/required_data/lead-leylines-load-fixes/data/kryzenth/`: `dimension_type/abyss.json` and 4 tree features (`golden_maple.json`, `red_maple.json`, `pale_tree_big.json`, `pale_tree_thin.json`).
- **`leylines_patches` mixins (exact pin `2.0.1`):**
  - `ClientKryzenthCapeLayerMixin`: replaces SRG field `"f_115291_"` with Mojmap `"layers"` inside `BackArmorCapeLayer.install`.
  - `KryzenthJeiMobInfoMixin`: null-guards `SpawnEggItem.getType(stack)` inside `KryzenthJeiPlugin.mobInfo` (substitutes `ItemStack.EMPTY` when `stack` is null).
  - `ServerKryzenthRoyalArmorMixin`: empty `@Pseudo` stub targeting `com.kryzenth.royal.RoyalArmorItem`.
- **Quests:** `pack/config/ftbquests/quests/chapters/field_surveys.snbt:70-110` adds optional survey quests for visiting `kryzenth:underworld` (`cerberus_heart` icon) and earning `kryzenth:enter_abyss` (`heart_altar` icon).
- **No dimension locks / Armageddon locks:** Not referenced in `pack/kubejs/` (`dimension_locks_and_collisions.js` and `armageddon_gear_tags.js` do not list Kryzenth dimensions or gear).
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/kryzenth/{structure_toggle_config,structure_placement_config}.json5` manage all 19 structures at default spacing.

### Problems found

- **Vanilla `normal` world preset override:** The jar ships `data/minecraft/worldgen/world_preset/normal.json`, wrapping the Overworld `multi_noise` biome source in `kryzenth:rare_overlay` to inject `pale_grove`, `blossom_vale`, `ashen_battlefield`, `colossus_desert`, and `storm_canyon`. That is why those 5 biomes appear as `in no dimension` or inside `excessive_utilities:quantum_quarry` in `kryzenth.tsv` instead of a standard Overworld biome list.
- **1.21.1 `UniformInt` JSON schema bug (patched):** The jar's `dimension_type/abyss.json` and 4 tree `configured_feature` JSONs nest `min_inclusive`/`max_inclusive` under `"value"` alongside `"type": "minecraft:uniform"`; fixed by `lead-leylines-load-fixes`.
- **Client SRG field name bug (patched):** `BackArmorCapeLayer.install` reflects SRG `"f_115291_"` instead of Mojmap `"layers"`; patched by `leylines_patches` (`ClientKryzenthCapeLayerMixin`).
- **JEI null `ItemStack` crash (patched):** `KryzenthJeiPlugin.mobInfo` calls `SpawnEggItem.getType` with a potentially null stack; patched by `KryzenthJeiMobInfoMixin`.
- **No Armageddon tier lock:** Kryzenth weapons/armor (including high-tier Royal, Primordial, Infinitium, and Astralite sets) are not locked in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Missing lang keys:** `royal_{iron,gold,diamond}_body` display raw `item.kryzenth.royal_*_body` keys in `kryzenth.tsv`.

## Technical behaviour

- **Meteor showers & Abyssal rifts (`kryzenth-common.toml`):** Natural meteors fall near mountains/hills (`minSurfaceY = 70`, every `~6.0` days avg, night-only), with `10%` nightly meteor showers. In this pack, craters are halved to radius `3`, shower count halved to `2`, and diamond/emerald/netherite vanilla meteor ores are zeroed out. Abyssal Rifts open at night on open surface (`0.0015`/s, `8` min real cooldown).
- **Abyss portal (`HeartAltarBlock.java` / `AbyssPortal.java`):** Found at `kryzenth:abyss_portal` in `kryzenth:colossus_desert`. Activate by filling all 8 `HeartAltarBlock` pedestals with `kryzenth:abyssal_heart`, `kryzenth:ice_heart`, `kryzenth:abyss_heart`, `kryzenth:zhulong_heart`, `kryzenth:dreadnought_heart`, `kryzenth:anubis_heart`, `kryzenth:cerberus_heart`, and `kryzenth:vampiric_heart`.
- **Underworld portal (`HadesGate.java` / `UnderworldTravel.java`):** Defeating Cerberus inside `kryzenth:cerberus_den` opens the gate to `kryzenth:underworld` (flat void-style dimension).
- **Royal Anvil (`RoyalAnvilMenu.java`):** Code-only forging/restyling station for `royal_{iron,gold,diamond}_*` armor, weapons, and shields (not in `runtime/recipes.json`).
- **Infinity Forge (`InfinityForgeRecipes.java`):** Code-only `7×7` crafting table with 33 recipes producing `infinity_catalyst`, `infinitium_*` gear & `starbreaker`, `primordial_call` + `primordial_*` gear, and `astralite_*` gear & `astralite_firmament_ruin`.
- **Auto-smelt loot modifier (`pyrolite_smelt.json`):** `kryzenth:pyrolite_pickaxe` and `kryzenth:vulcryst_pickaxe` auto-smelt drops when not enchanted with Silk Touch.
- **Curios slots (`data/curios/tags/item/`):** `charm` (8 items: `amber_charm`, `meteor_detector`, `storm_eye`, `ankh`, `eye_of_horus`, `scarab_amulet`, `golden_scarab_amulet`, `colossus_talisman`), `necklace` (5 items: `fenrir_amulet`, `ammit_fang_necklace`, `salt_necklace`, `jade_amulet`, `blood_fang_amulet`), `ring` (1 item: `jade_ring`).
- **Flight:** Full Kryzenth set with winged chestplate enables survival flight (`armorFlight = true`, 1 durability per 5 s).

## Dimensions, biomes and structures

| Name | ID | Type & generator / placement | Notes |
| --- | --- | --- | --- |
| The Abyss | `kryzenth:abyss` | Dimension | NoiseBasedChunkGenerator (69cf031d)     preset     = none     noise      = kryzenth:abyss     features   = kryzenth(20), apotheosis(24), netherite_tweaks_luna(32) (4 biomes) |
| underworld | `kryzenth:underworld` | Dimension | FlatLevelSource (4121c01e)     preset     = none     features   = none (1 biomes) |
| Crystal Forest | `kryzenth:abyss_crystal_forest` | Biome (temperature 0.5) | in kryzenth:abyss |
| Isles of Bone and Flesh | `kryzenth:abyss_flesh_isles` | Biome (temperature 0.5) | in kryzenth:abyss |
| Mist Sea | `kryzenth:abyss_mist_sea` | Biome (temperature 0.5) | in kryzenth:abyss |
| Ancient Ruins | `kryzenth:abyss_ruins` | Biome (temperature 0.5) | in kryzenth:abyss |
| Ashen Battlefield | `kryzenth:ashen_battlefield` | Biome (temperature 0.8) | in no dimension |
| Blossom Vale | `kryzenth:blossom_vale` | Biome (temperature 0.7) | in no dimension |
| Colossus Desert | `kryzenth:colossus_desert` | Biome (temperature 2) | in excessive_utilities:quantum_quarry |
| Pale Island | `kryzenth:pale_grove` | Biome (temperature 0.6) | in excessive_utilities:quantum_quarry |
| Storm Canyon | `kryzenth:storm_canyon` | Biome (temperature 0.9) | in excessive_utilities:quantum_quarry |
| underworld | `kryzenth:underworld` | Biome (temperature 0.6) | in kryzenth:underworld |
| Abyss Portal | `kryzenth:abyss_portal` | Structure (kryzenth:abyss_portal, surface_structures) | kryzenth:abyss_portal spacing 32/16; 1 biomes: kryzenth:colossus_desert |
| Cerberus Den | `kryzenth:cerberus_den` | Structure (minecraft:jigsaw, surface_structures) | kryzenth:cerberus_den spacing 68/24; 4 biomes: minecraft:crimson_forest, minecraft:nether_wastes, minecraft:soul_sand_valley (+1) |
| Dark Tower | `kryzenth:dark_tower` | Structure (kryzenth:dark_tower, surface_structures) | kryzenth:dark_tower spacing 112/48; 11 biomes: minecraft:birch_forest, minecraft:dark_forest, minecraft:forest (+8) |
| Dune Temple | `kryzenth:dune_temple` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:dune_temple spacing 72/24; 1 biomes: minecraft:desert |
| Dune Temple Mesa | `kryzenth:dune_temple_mesa` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:dune_temple spacing 72/24; 14 biomes: biomeswevegone:red_rock_peaks, biomeswevegone:red_rock_valley, biomeswevegone:rugged_badlands (+11) |
| Frost Den | `kryzenth:frost_den` | Structure (kryzenth:frost_den, underground_structures) | kryzenth:frost_den spacing 72/28; 7 biomes: minecraft:frozen_peaks, minecraft:grove, minecraft:ice_spikes (+4) |
| Hydra Arena | `kryzenth:hydra_arena` | Structure (minecraft:jigsaw, surface_structures) | kryzenth:hydra_arena spacing 72/28; 1 biomes: minecraft:mangrove_swamp |
| Oni Fortress | `kryzenth:oni_fortress` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:oni_fortress spacing 44/18; 1 biomes: kryzenth:blossom_vale |
| Pale Nest | `kryzenth:pale_nest` | Structure (minecraft:jigsaw, surface_structures) | kryzenth:pale_nest spacing 16/6; 1 biomes: kryzenth:pale_grove |
| Pale Ruins | `kryzenth:pale_ruins` | Structure (minecraft:jigsaw, surface_structures) | kryzenth:pale_ruins spacing 6/2; 1 biomes: kryzenth:pale_grove |
| Pyramid | `kryzenth:pyramid` | Structure (kryzenth:pyramid, surface_structures) | kryzenth:pyramid spacing 88/36; 1 biomes: minecraft:desert |
| Quetzal Temple | `kryzenth:quetzal_temple` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:quetzal_temple spacing 80/28; 16 biomes: ars_elemental:flourishing_forest, biomeswevegone:crag_gardens, biomeswevegone:fragment_jungle (+13) |
| Steam Town | `kryzenth:steam_town` | Structure (kryzenth:steam_town, underground_structures) | kryzenth:steam_town spacing 88/36; 297 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+294) |
| Tidal Sanctum | `kryzenth:tidal_sanctum` | Structure (minecraft:jigsaw, surface_structures) | kryzenth:tidal_sanctum spacing 80/32; 7 biomes: minecraft:deep_cold_ocean, minecraft:deep_frozen_ocean, minecraft:deep_lukewarm_ocean (+4) |
| Titan Arena | `kryzenth:titan_arena` | Structure (kryzenth:titan_arena, top_layer_modification) | kryzenth:titan_arena spacing 48/16; 4 biomes: kryzenth:abyss_crystal_forest, kryzenth:abyss_flesh_isles, kryzenth:abyss_mist_sea (+1) |
| Vale Ruins | `kryzenth:vale_ruins` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:vale_ruins spacing 16/6; 1 biomes: kryzenth:blossom_vale |
| Vampire Outpost | `kryzenth:vampire_outpost` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:vampire_outpost spacing 52/18; 1 biomes: minecraft:dark_forest |
| Vampire Tower | `kryzenth:vampire_tower` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:vampire_tower spacing 68/24; 1 biomes: minecraft:dark_forest |
| War Camp | `kryzenth:war_camp` | Structure (kryzenth:dry_land, surface_structures) | kryzenth:war_camp spacing 12/4; 1 biomes: kryzenth:ashen_battlefield |

## Bosses, raids and events

Entities with `>= 100` HP:

| Name | ID | Stats | Spawn / obtain | Drops / notes |
| --- | --- | --- | --- | --- |
| Anubis, Lord of the Dead | `kryzenth:anubis` | monster, health 650, damage 16, armor 14 | Summoned / boss event / altar | loot entities/anubis |
| Bake-kujira | `kryzenth:bake_kujira` | monster, health 120, damage 10, armor 8 | spawns in 2 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean | loot entities/bake_kujira |
| Basilisk | `kryzenth:basilisk` | monster, health 180, damage 11, armor 10 | spawns in 2 biomes: minecraft:plains, minecraft:sunflower_plains | loot entities/basilisk |
| Boitatá | `kryzenth:boitata` | monster, health 650, damage 16, armor 14 | Summoned / boss event / altar | loot entities/boitata |
| Bone Vulture | `kryzenth:bone_vulture` | monster, health 420, damage 16, armor 12 | spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevego... | loot entities/bone_vulture |
| Celestial Whale | `kryzenth:celestial_whale` | monster, health 1200, armor 14 | Summoned / boss event / altar | loot entities/celestial_whale |
| Cerberus | `kryzenth:cerberus` | monster, health 500, damage 13, armor 12 | placed in nether/cerberus_den | loot entities/cerberus |
| Charon, the Ferryman | `kryzenth:charon` | monster, health 600, damage 14, armor 14 | Summoned / boss event / altar | loot entities/charon |
| Colossus Worm | `kryzenth:colossus_worm` | monster, health 300, damage 14, armor 10 | spawns in 1 biomes: colossus_desert | loot entities/colossus_worm |
| Crimson Shogun | `kryzenth:crimson_shogun` | monster, health 240, damage 13, armor 14 | Summoned / boss event / altar | - |
| Crystal Monarch | `kryzenth:crystal_monarch` | monster, health 360, damage 14, armor 14 | spawns in 1 biomes: abyss_crystal_forest | loot entities/crystal_monarch |
| Dreadnought | `kryzenth:dreadnought` | monster, health 650, damage 20, armor 16 | Summoned / boss event / altar | loot entities/dreadnought |
| Dunemaw | `kryzenth:dunemaw` | monster, health 140, damage 12, armor 6 | spawns in 4 biomes: minecraft:badlands, minecraft:desert, minecraft:eroded_badlands (+1); place... | loot entities/dunemaw |
| Elder Leshy | `kryzenth:elder_leshy` | monster, health 160, damage 15, armor 12 | spawns in 26 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:mangro... | loot entities/elder_leshy |
| Flesh Abomination | `kryzenth:flesh_mother` | monster, health 180, damage 12, armor 6 | spawns in 1 biomes: abyss_flesh_isles | loot entities/flesh_mother |
| Forgotten King | `kryzenth:forgotten_king` | monster, health 300, damage 13, armor 12 | spawns in 1 biomes: abyss_ruins | loot entities/forgotten_king |
| Fulgrath, the Thunderwolf | `kryzenth:fulgrath` | creature, health 180, damage 13, armor 10 | spawns in 1 biomes: storm_canyon | loot entities/fulgrath |
| Gashadokuro | `kryzenth:gashadokuro` | monster, health 400, damage 16, armor 10 | Summoned / boss event / altar | loot entities/gashadokuro |
| Gorvathar | `kryzenth:gorvathar` | monster, health 450, damage 16, armor 12 | spawns in 2 biomes: minecraft:plains, minecraft:sunflower_plains | loot entities/gorvathar |
| Shade of Hades | `kryzenth:hades_shade` | monster, health 750, damage 18, armor 18 | Summoned / boss event / altar | loot entities/hades_shade |
| Hrímgnýr | `kryzenth:hrimgnyr` | monster, health 360, damage 14, armor 12 | spawns in 7 biomes: minecraft:frozen_peaks, minecraft:grove, minecraft:ice_spikes (+4) | loot entities/hrimgnyr |
| Mangrove Hydra | `kryzenth:hydra` | monster, health 420, damage 14, armor 14 | placed in swamp/hydra_arena | loot entities/hydra |
| Ice Drake | `kryzenth:ice_drake` | creature, health 120, damage 12, armor 8 | spawns in 5 biomes: minecraft:grove, minecraft:ice_spikes, minecraft:snowy_plains (+2) | loot entities/ice_drake |
| Indigo Shogun | `kryzenth:indigo_shogun` | monster, health 240, damage 13, armor 14 | Summoned / boss event / altar | - |
| Ironhorn | `kryzenth:ironhorn` | misc, health 100, damage 10, armor 10 | Summoned / boss event / altar | - |
| Kraken | `kryzenth:kraken` | water_creature, health 300, damage 12, armor 6 | spawns in 2 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean | loot entities/kraken |
| Kryzthar, the Abyssal Eye | `kryzenth:kryzthar` | monster, health 450, damage 14, armor 12 | Summoned / boss event / altar | loot entities/kryzthar |
| Leviathan | `kryzenth:leviathan` | monster, health 700, damage 24, armor 12 | Summoned / boss event / altar | loot entities/leviathan |
| Mist Elder | `kryzenth:mist_elder` | monster, health 180, damage 10, armor 8 | spawns in 1 biomes: abyss_mist_sea | loot entities/mist_elder |
| Níðhöggr | `kryzenth:nidhoggr` | monster, health 600, damage 16, armor 16 | Summoned / boss event / altar | loot entities/nidhoggr |
| Níðhöggr Drake | `kryzenth:nidhoggr_drake` | creature, health 150, damage 12, armor 12 | Summoned / boss event / altar | - |
| Nine-Tailed Kitsune | `kryzenth:nine_tailed_kitsune` | monster, health 220, damage 9, armor 6 | spawns in 1 biomes: blossom_vale | loot entities/nine_tailed_kitsune |
| Oni Warlord | `kryzenth:oni_warlord` | monster, health 200, damage 14, armor 10 | placed in oni_fortress/fortress | loot entities/oni_warlord |
| Portal Guardian | `kryzenth:portal_guardian` | monster, health 220, damage 14, armor 14 | placed in abyss/ancient_portal | loot entities/portal_guardian |
| Primordial Meteor | `kryzenth:primordial_meteor` | misc, health 1000 | Summoned / boss event / altar | - |
| Flesh Mother | `kryzenth:primordial_mother` | monster, health 520, damage 16, armor 10 | Summoned / boss event / altar | loot entities/primordial_mother |
| Quetzalcoatl | `kryzenth:quetzalcoatl` | monster, health 900, damage 18, armor 16 | Summoned / boss event / altar | loot entities/quetzalcoatl |
| Sanguivore, the Blood Beast | `kryzenth:sanguivore` | monster, health 520, damage 14, armor 12 | placed in vampire/vampire_tower | loot entities/sanguivore |
| Guardian Sphinx | `kryzenth:sphinx` | monster, health 220, damage 12, armor 12 | spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevego... | loot entities/sphinx |
| Stalactite Colossus | `kryzenth:stalactite_colossus` | monster, health 120, damage 13, armor 12 | spawns in 295 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_element... | loot entities/stalactite_colossus |
| Ysh'Tharoth, the Star Devourer | `kryzenth:star_devourer` | monster, health 2500, damage 46, armor 14 | Summoned / boss event / altar | - |
| Steam Golem | `kryzenth:steam_golem` | misc, health 120, damage 12, armor 6 | Summoned / boss event / altar | - |
| Steam Mech | `kryzenth:steam_mech` | misc, health 120, armor 6 | Summoned / boss event / altar | - |
| Sylvarok | `kryzenth:sylvarok` | creature, health 120, damage 12, armor 10 | spawns in 3 biomes: minecraft:bamboo_jungle, minecraft:jungle, minecraft:sparse_jungle | loot entities/sylvarok |
| Thanatos, Death | `kryzenth:thanatos` | monster, health 550, damage 16, armor 10 | Summoned / boss event / altar | loot entities/thanatos |
| Tidal Kraken | `kryzenth:tidal_kraken` | monster, health 220, damage 16, armor 4 | placed in sea/tidal_sanctum | loot entities/tidal_kraken |
| Tuskhorn | `kryzenth:tuskhorn` | monster, health 340, damage 16, armor 12 | spawns in 14 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:baobab_savanna, biomeswev... | loot entities/tuskhorn |
| Veyrath, the Storm Comet | `kryzenth:veyrath` | monster, health 760, damage 16, armor 15 | Summoned / boss event / altar | loot entities/veyrath |
| Void Titan | `kryzenth:void_titan` | monster, health 1800, damage 28, armor 20 | Summoned / boss event / altar | loot entities/void_titan |
| White Wendigo | `kryzenth:white_wendigo` | monster, health 180, damage 13, armor 8 | spawns in 4 biomes: minecraft:old_growth_pine_taiga, minecraft:old_growth_spruce_taiga, minecra... | loot entities/white_wendigo |
| Ymir, the Father of Frost | `kryzenth:ymir` | monster, health 250, damage 14, armor 14 | Summoned / boss event / altar | loot entities/ymir |
| Zhulong, the Crimson Dragon | `kryzenth:zhulong` | monster, health 750, damage 16, armor 14 | Summoned / boss event / altar | loot entities/zhulong |
| Crimson Dragon | `kryzenth:zhulong_drake` | creature, health 150, damage 12, armor 12 | Summoned / boss event / altar | - |

## Creatures and NPCs

Entities below `100` HP:

| Name | ID | Stats | Spawn / obtain |
| --- | --- | --- | --- |
| Abyssal Anglerfish | `kryzenth:abyssal_angler` | water_creature, health 48, damage 9, armor 4 | spawns in 2 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean |
| Abyssal Bat | `kryzenth:abyssal_bat` | monster, health 14, damage 4 | spawns in 1 biomes: abyss_crystal_forest |
| Abyssal Crawler | `kryzenth:abyssal_crawler` | monster, health 28, damage 6, armor 4 | placed in tower/dark_tower |
| Abyssal Servant | `kryzenth:abyssal_servant` | monster, health 32, damage 4, armor 8 | spawns in 2 biomes: abyss_crystal_forest, abyss_ruins |
| Watching Eye | `kryzenth:abyssal_watcher` | monster, health 22, damage 5, armor 2 | spawns in 1 biomes: abyss_mist_sea; placed in tower/dark_tower |
| Aka Oni | `kryzenth:aka_oni` | monster, health 44, damage 9, armor 4 | spawns in 1 biomes: blossom_vale; structure spawns oni_fortress; placed in oni_fortress/fortres... |
| Ammit | `kryzenth:ammit` | monster, health 90, damage 9, armor 6 | spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevego... |
| Ancient Knight | `kryzenth:ancient_knight` | monster, health 32, damage 4, armor 2 | structure spawns steam_town; placed in steam_town/barracks |
| Ao Oni | `kryzenth:ao_oni` | monster, health 32, damage 7, armor 2 | spawns in 1 biomes: blossom_vale; structure spawns oni_fortress; placed in oni_fortress/fortres... |
| Sentinel Crystal | `kryzenth:arena_ward` | misc, health 60, armor 10 | Summoned / internal |
| Aurochs | `kryzenth:aurochs` | creature, health 30, damage 6, armor 2 | spawns in 15 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:baobab_savanna, biomeswev... |
| Bai Hu | `kryzenth:baihu_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Bakeneko | `kryzenth:bakeneko_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Baku | `kryzenth:baku` | creature, health 40 | spawns in 2 biomes: minecraft:cherry_grove, minecraft:flower_forest |
| Blood Moon Werewolf | `kryzenth:blood_moon_werewolf` | monster, health 70, damage 9, armor 6 | spawns in 3 biomes: minecraft:birch_forest, minecraft:forest, minecraft:old_growth_birch_forest |
| Bloodwing | `kryzenth:bloodwing` | monster, health 70, damage 9, armor 4 | spawns in 5 biomes: minecraft:dark_forest, minecraft:forest, minecraft:old_growth_pine_taiga (+... |
| Bone Scorpion | `kryzenth:bone_scorpion` | monster, health 40, damage 6, armor 8 | spawns in 1 biomes: colossus_desert |
| Bone Spitter | `kryzenth:bone_spitter` | monster, health 26, damage 4, armor 4 | spawns in 1 biomes: abyss_flesh_isles |
| Carnivorous Firefly Swarm | `kryzenth:carnivorous_firefly_swarm` | monster, health 22, damage 2.5 | spawns in 2 biomes: minecraft:mangrove_swamp, minecraft:swamp |
| Caucasian Eagle | `kryzenth:caucasian_eagle` | creature, health 60, damage 7, armor 4 | spawns in 2 biomes: minecraft:birch_forest, minecraft:old_growth_birch_forest |
| Chiwen | `kryzenth:chiwen` | water_creature, health 36, damage 5 | spawns in 3 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_oce... |
| Crystal Golem | `kryzenth:crystal_golem` | monster, health 80, damage 12, armor 12 | spawns in 1 biomes: abyss_crystal_forest |
| Salt Crystal Lizard | `kryzenth:crystal_lizard` | creature, health 10 | spawns in 1 biomes: colossus_desert |
| Deep Weaver | `kryzenth:deep_weaver` | monster, health 32, damage 6, armor 4 | spawns in 295 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_element... |
| Dunemaw Tadpole | `kryzenth:dunemaw_tadpole` | creature, health 10, damage 1 | placed in dune_temple/desert, dune_temple/mesa |
| Fallen Samurai | `kryzenth:fallen_samurai` | monster, health 30, damage 3, armor 2 | spawns in 1 biomes: ashen_battlefield |
| entity.kryzenth.falling_star | `kryzenth:falling_star` | misc, health 10 | Summoned / internal |
| Fenghuang | `kryzenth:fenghuang_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Fenrir | `kryzenth:fenrir` | monster, health 90, damage 10, armor 8 | spawns in 9 biomes: minecraft:frozen_peaks, minecraft:frozen_river, minecraft:grove (+6) |
| Finir | `kryzenth:finir` | monster, health 34, damage 6, armor 4 | spawns in 8 biomes: minecraft:frozen_peaks, minecraft:frozen_river, minecraft:grove (+5); place... |
| Flesh Horror | `kryzenth:flesh_horror` | monster, health 36, damage 6 | spawns in 1 biomes: abyss_flesh_isles |
| Flesh Leech | `kryzenth:flesh_leech` | monster, health 12, damage 2 | spawns in 1 biomes: abyss_flesh_isles |
| Fūjin | `kryzenth:fujin_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Gashadokuro | `kryzenth:gashadokuro_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Giant Hermit Crab | `kryzenth:giant_hermit_crab` | creature, health 50, damage 8, armor 10 | spawns in 1 biomes: minecraft:beach |
| Miasmor | `kryzenth:green_blaze` | monster, health 24, damage 5 | spawns in 1 biomes: abyss_ruins; placed in nest/nest, tower/dark_tower |
| Hati | `kryzenth:hati` | misc, health 40, damage 7, armor 4 | Summoned / internal |
| Hooded Merchant | `kryzenth:hooded_merchant` | creature, health 24 | Summoned / internal |
| Jackal | `kryzenth:jackal` | monster, health 16, damage 4 | spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevego... |
| Jade Mantis | `kryzenth:jade_mantis` | monster, health 30, damage 7, armor 4 | spawns in 3 biomes: minecraft:bamboo_jungle, minecraft:jungle, minecraft:sparse_jungle |
| Jade Turtle | `kryzenth:jade_turtle` | creature, health 60, armor 10 | spawns in 16 biomes: biomeswevegone:dead_sea, biomeswevegone:lush_stacks, blossom_vale (+13) |
| Jungle Tarantula | `kryzenth:jungle_tarantula` | monster, health 30, damage 5, armor 2 | spawns in 16 biomes: ars_elemental:flourishing_forest, biomeswevegone:crag_gardens, biomesweveg... |
| Kamaitachi | `kryzenth:kamaitachi` | creature, health 18, damage 5, armor 2 | spawns in 1 biomes: blossom_vale |
| Kamaitachi | `kryzenth:kamaitachi_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Kappa | `kryzenth:kappa` | monster, health 28, damage 6, armor 4 | spawns in 2 biomes: blossom_vale, minecraft:river |
| Kappa | `kryzenth:kappa_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Karasu-Tengu | `kryzenth:karasu_tengu` | monster, health 50, damage 7, armor 4 | spawns in 1 biomes: blossom_vale |
| Kasa-obake | `kryzenth:kasa_obake` | monster, health 26, damage 4, armor 2 | spawns in 1 biomes: blossom_vale |
| Kitsune Illusion | `kryzenth:kitsune_illusion` | misc, health 1, damage 2 | Summoned / internal |
| Kitsune | `kryzenth:kitsune_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Komainu | `kryzenth:komainu_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Kuro Oni | `kryzenth:kuro_oni` | monster, health 28, damage 4, armor 1 | structure spawns oni_fortress; placed in oni_fortress/fortress |
| Leshy | `kryzenth:leshy` | monster, health 60, damage 9, armor 6 | spawns in 26 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:mangro... |
| Lirial | `kryzenth:lirial` | creature, health 40 | spawns in 1 biomes: blossom_vale |
| Lumen Manta | `kryzenth:lumen_manta` | water_creature, health 40 | spawns in 4 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean, minecraft:lukewarm_oce... |
| Lunareth | `kryzenth:lunareth` | creature, health 34 | spawns in 7 biomes: minecraft:frozen_peaks, minecraft:grove, minecraft:ice_spikes (+4) |
| Reflection | `kryzenth:mirage_clone` | misc, health 20 | Summoned / internal |
| Mist Stalker | `kryzenth:mist_stalker` | monster, health 30, damage 7 | spawns in 1 biomes: abyss_mist_sea |
| Mochiusa | `kryzenth:mochiusa` | creature, health 10 | spawns in 1 biomes: blossom_vale |
| Mochiusa Devourer | `kryzenth:mochiusa_devourer` | monster, health 30, damage 14, armor 10 | Summoned / internal |
| Moss Boar | `kryzenth:moss_boar` | creature, health 22, damage 5, armor 2 | spawns in 57 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elementa... |
| Mummy | `kryzenth:mummy` | monster, health 26, damage 5, armor 4 | spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevego... |
| Shark | `kryzenth:mystic_shark` | water_creature, health 40, damage 9 | spawns in 14 biomes: biomeswevegone:dead_sea, biomeswevegone:lush_stacks, minecraft:cold_ocean ... |
| Nue | `kryzenth:nue_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Ore Lizard | `kryzenth:ore_lizard` | ambient, health 10 | spawns in 295 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_element... |
| Pale Bear | `kryzenth:pale_bear` | creature, health 40, damage 7, armor 2 | spawns in 1 biomes: pale_grove |
| Qilin | `kryzenth:qilin_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Raijin | `kryzenth:raijin_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Raiju | `kryzenth:raiju_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Resonance Crystal | `kryzenth:resonance_crystal` | misc, health 30 | Summoned / internal |
| Rimestalker | `kryzenth:rimestalker` | monster, health 44, damage 7, armor 4 | spawns in 34 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, minecraft:fr... |
| Ruin Sentinel | `kryzenth:ruin_sentinel` | monster, health 90, damage 13, armor 14 | spawns in 1 biomes: abyss_ruins |
| Ryujin | `kryzenth:ryujin_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Salt Armadillo | `kryzenth:salt_armadillo` | creature, health 14, armor 6 | spawns in 1 biomes: colossus_desert |
| Scarab | `kryzenth:scarab` | monster, health 6, damage 3, armor 2 | spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevego... |
| Shirogami | `kryzenth:shirogami` | creature, health 16 | spawns in 2 biomes: blossom_vale, pale_grove |
| Sköll | `kryzenth:skoll` | misc, health 40, damage 7, armor 4 | Summoned / internal |
| Sky Whale | `kryzenth:sky_whale` | creature, health 80 | spawns in 35 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, colossus_des... |
| Skyfin | `kryzenth:skyfin` | creature, health 4 | spawns in 1 biomes: colossus_desert |
| Steam Glider | `kryzenth:steam_glider` | misc, health 30, armor 2 | Summoned / internal |
| Fulminara | `kryzenth:storm_jaguar` | creature, health 80, damage 10, armor 5 | spawns in 1 biomes: storm_canyon |
| Tanuki | `kryzenth:tanuki_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Tengu | `kryzenth:tengu_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Uraeus Cobra | `kryzenth:uraeus_cobra` | monster, health 18, damage 4, armor 2 | spawns in 1 biomes: minecraft:desert |
| Ushi-oni | `kryzenth:ushi_oni_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Vampire Pillager | `kryzenth:vampire_pillager` | monster, health 28, damage 5, armor 2 | structure spawns vampire_outpost, vampire_tower; placed in vampire/vampire_outpost, vampire/vam... |
| Vampire Vindicator | `kryzenth:vampire_vindicator` | monster, health 30, damage 6, armor 3 | structure spawns vampire_outpost, vampire_tower; placed in vampire/vampire_outpost, vampire/vam... |
| Void Ray | `kryzenth:void_ray` | creature, health 40, damage 6 | spawns in 1 biomes: abyss_mist_sea |
| Voltstag | `kryzenth:voltstag` | creature, health 18 | spawns in 1 biomes: storm_canyon |
| Wendigo | `kryzenth:wendigo` | monster, health 40, damage 7, armor 4 | spawns in 4 biomes: minecraft:old_growth_pine_taiga, minecraft:old_growth_spruce_taiga, minecra... |
| Yatagarasu | `kryzenth:yatagarasu_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Yin-Yang Spirit | `kryzenth:yin_yang_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Yuki-onna | `kryzenth:yuki_onna_spirit` | misc, health 40, damage 1 | Summoned / internal |
| Zhulong Spirit | `kryzenth:zhulong_spirit` | misc, health 40, damage 1 | Summoned / internal |

Helper / projectile entities (`entity-other`, 52 total):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & fx (1) | `kryzenth:{abyssal_rift,boitata_spirit,bone_shard,celestial_rift,celestial_serpent,celestial_storm,copper_hawk,crescent_slash,crystal_shard,dunemaw_tongue,eclipse_orb,flesh_lash,frost_bolt,green_fireball}` | Non-living projectiles, beams, meteors, and visual effects. |
| Projectiles & fx (2) | `kryzenth:{guardian_chakram,hammer_meteor,holy_smite,holy_zone,ice_boulder,ice_spike,kitsune_foxfire,kujira_shot,light_arrow,meteor,nidhoggr_vortex,oni_fireball,ore_arrow,pale_boat}` | Non-living projectiles, beams, meteors, and visual effects. |
| Projectiles & fx (3) | `kryzenth:{pale_chest_boat,quetzal_feather,rime_spike,spat_bone,spectral_whale,stalactite_shard,star_blade,star_bolt,steam_bullet,steam_cannonball,steam_hook,storm_strike,styx_boat,sylvarok_roots}` | Non-living projectiles, beams, meteors, and visual effects. |
| Projectiles & fx (4) | `kryzenth:{tesla_arc,tidal_spectral_arrow,tidal_tipped_arrow,underworld_bolt,venom_spit,void_collapse,web_shot,yokai_slash,zhulong_flame,zhulong_wrath}` | Non-living projectiles, beams, meteors, and visual effects. |

## Abilities and progression

| Name | ID | Type / notes |
| --- | --- | --- |
| Abyss Fury | `kryzenth:abyss_fury` | Status effect. |
| Bleeding | `kryzenth:bleeding` | Status effect. |
| Child of the Celestial | `kryzenth:celestial_child` | Status effect. |
| Crystalline Legacy | `kryzenth:crystalline_legacy` | Status effect. |
| Flesh Awakening | `kryzenth:flesh_awakening` | Status effect. |
| Green Fire | `kryzenth:green_fire` | Status effect. |
| Moon Child | `kryzenth:moon_child` | Status effect. |
| Sporesight | `kryzenth:sporesight` | Status effect. |
| Voltaic Pulse | `kryzenth:voltaic_pulse` | Status effect. |
| Enchantments (1) | `kryzenth:{abyssal_fury,abyssal_vigor,arcane_power,arcane_ward,armor_breaker,berserker,bloodthirst,clarity,cleave,deep_tide,dune_strider,earthquake,executioner,explosive_arrow}` | Custom enchantments (`data/kryzenth/enchantment/`). |
| Enchantments (2) | `kryzenth:{final_reaping,frost_arrow,frost_fangs,frost_ward,frostbite,giant_slayer,hellfire,hunters_mark,iaijutsu,iron_will,kryzenth_touch,leaping,lunar_howl,magnetism}` | Custom enchantments (`data/kryzenth/enchantment/`). |
| Enchantments (3) | `kryzenth:{moonlight_mending,night_eye,phantom_step,precise_strike,prospector,quick_gears,retribution,riposte,second_wind,shadow_blade,soul_harvest,spreading_venom,stomp,stone_heart}` | Custom enchantments (`data/kryzenth/enchantment/`). |
| Enchantments (4) | `kryzenth:{storm_strike,swiftness,total_eclipse,uppercut,venom_edge,vitality,void_arrow,wild_moon,will_o_wisp,wisdom}` | Custom enchantments (`data/kryzenth/enchantment/`). |

## Items and gear

Special blocks (`block` kind in TSV):

| Name | ID | Stats / notes |
| --- | --- | --- |
| Abyss Portal | `kryzenth:abyss_portal` | hardness -1 |
| Hades Gate Veil | `kryzenth:hades_portal` | hardness -1 |

Spawn eggs (`*_spawn_egg`, 117 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Mob spawn eggs | `kryzenth:*_spawn_egg` | All 117 creative spawn eggs for Kryzenth entities. |

Grouped material, tool, armor, and wood families:

| Family | IDs | Notes |
| --- | --- | --- |
| `abyss_stone` | `kryzenth:abyss_stone{_slab,_stairs,_wall}` | 3 related items. |
| `abyss_stone_brick` | `kryzenth:abyss_stone_brick{_slab,_stairs,_wall}` | 3 related items. |
| `abyssal` | `kryzenth:abyssal{_axe,_boots,_bow,_chestplate,_fragment,_heart,_helmet,_hoe,_leggings,_pickaxe,_scythe,_shield,_shovel,_sword}` | 14 related items. |
| `ancient_copper` | `kryzenth:ancient_copper{_axe,_block,_boots,_chestplate,_crossbow,_helmet,_hoe,_ingot,_leggings,_nugget,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `ancient_copper_diving` | `kryzenth:ancient_copper_diving{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `astralite` | `kryzenth:astralite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. Crafted at `kryzenth:infinity_forge` (7×7 code recipes). |
| `basilisk` | `kryzenth:basilisk{_boots,_chestplate,_helmet,_leggings,_scale}` | 5 related items. |
| `bog` | `kryzenth:bog{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `boitata` | `kryzenth:boitata{_boots,_chestplate,_helmet,_leggings,_scale,_spear}` | 6 related items. |
| `borealite` | `kryzenth:borealite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_sword}` | 15 related items. |
| `bronze` | `kryzenth:bronze{_axe,_block,_boots,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_spear,_sword}` | 15 related items. AlmostUnified-compatible bronze material. |
| `celestial_whale` | `kryzenth:celestial_whale{_boots,_chestplate,_helmet,_leggings,_scale}` | 5 related items. |
| `celestium` | `kryzenth:celestium{_axe,_block,_boots,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `chronalite` | `kryzenth:chronalite{_axe,_block,_boots,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_staff,_sword}` | 14 related items. |
| `chronalite_meteor_brick` | `kryzenth:chronalite_meteor_brick{_slab,_stairs,_wall}` | 3 related items. |
| `colossus_worm` | `kryzenth:colossus_worm{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `cracked_pale_brick` | `kryzenth:cracked_pale_brick{_slab,_stairs,_wall}` | 3 related items. |
| `crimson_shogun` | `kryzenth:crimson_shogun{_boots,_chestplate,_fragment,_helmet,_leggings}` | 5 related items. |
| `crystal_golem` | `kryzenth:crystal_golem{_boots,_chestplate,_fragment,_helmet,_leggings}` | 5 related items. |
| `eclipsium` | `kryzenth:eclipsium{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_pickaxe,_shield,_shovel,_sword}` | 13 related items. |
| `engineer_exo` | `kryzenth:engineer_exo{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `equinoxium` | `kryzenth:equinoxium{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_pickaxe,_shield,_shovel,_sword}` | 13 related items. |
| `frostjarl` | `kryzenth:frostjarl{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `fulgrath` | `kryzenth:fulgrath{_boots,_chestplate,_greatsword,_helmet,_leggings}` | 5 related items. |
| `fulgurite` | `kryzenth:fulgurite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_sword}` | 15 related items. |
| `glacial_brick` | `kryzenth:glacial_brick{_slab,_stairs,_wall}` | 3 related items. |
| `gorvathar` | `kryzenth:gorvathar{_boots,_chestplate,_greatsword,_helmet,_leggings,_scale}` | 6 related items. |
| `gravitium` | `kryzenth:gravitium{_axe,_block,_boots,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 13 related items. |
| `gravitium_meteor_brick` | `kryzenth:gravitium_meteor_brick{_slab,_stairs,_wall}` | 3 related items. |
| `hades` | `kryzenth:hades{_boots,_chestplate,_fragment,_helmet,_leggings}` | 5 related items. |
| `heavy_moon_silver` | `kryzenth:heavy_moon_silver{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `hydra` | `kryzenth:hydra{_boots,_chestplate,_helmet,_leggings,_scale}` | 5 related items. |
| `indigo_shogun` | `kryzenth:indigo_shogun{_boots,_chestplate,_fragment,_helmet,_leggings}` | 5 related items. |
| `infinitium` | `kryzenth:infinitium{_block,_boots,_bow,_chestplate,_helmet,_ingot,_leggings,_shield,_sword}` | 9 related items. Crafted at `kryzenth:infinity_forge` (7×7 code recipes). |
| `jade` | `kryzenth:jade{_boots,_chestplate,_helmet,_leggings,_scale,_shield}` | 6 related items. |
| `kraken` | `kryzenth:kraken{_boots,_chestplate,_glaive,_helmet,_leggings}` | 5 related items. |
| `kryzenth` | `kryzenth:kryzenth{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_sword}` | 15 related items. |
| `leviathan` | `kryzenth:leviathan{_boots,_chestplate,_helmet,_leggings,_scale}` | 5 related items. |
| `living_crystal` | `kryzenth:living_crystal{_axe,_hoe,_pickaxe,_shovel,_sword}` | 5 related items. |
| `lunar_hunter` | `kryzenth:lunar_hunter{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `maple` | `kryzenth:maple{_button,_door,_fence,_fence_gate,_log,_planks,_pressure_plate,_slab,_stairs,_trapdoor,_wood}` | 11 related items. |
| `metamorphite` | `kryzenth:metamorphite{_axe,_block,_boots,_chestplate,_helmet,_ingot,_leggings,_nugget,_ore,_spear,_sword}` | 11 related items. |
| `metamorphite_meteor_brick` | `kryzenth:metamorphite_meteor_brick{_slab,_stairs,_wall}` | 3 related items. |
| `meteor_brick` | `kryzenth:meteor_brick{_slab,_stairs,_wall}` | 3 related items. |
| `miragite` | `kryzenth:miragite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `moon_silver` | `kryzenth:moon_silver{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_spear,_sword}` | 16 related items. |
| `nidhoggr` | `kryzenth:nidhoggr{_boots,_chestplate,_greatsword,_helmet,_leggings,_scale}` | 6 related items. |
| `nihilium` | `kryzenth:nihilium{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_pickaxe,_shield,_shovel,_sword}` | 13 related items. |
| `nullite` | `kryzenth:nullite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `oni_samurai` | `kryzenth:oni_samurai{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `paladin` | `kryzenth:paladin{_axe,_boots,_chestplate,_helmet,_hoe,_leggings,_pickaxe,_shield,_shovel,_sword}` | 10 related items. |
| `pale` | `kryzenth:pale{_boat,_button,_chest_boat,_door,_fence,_fence_gate,_leaves,_log,_planks,_pressure_plate,_sapling,_slab,_stairs,_trapdoor,_wood}` | 15 related items. |
| `pale_brick` | `kryzenth:pale_brick{_slab,_stairs,_wall}` | 3 related items. |
| `primordial` | `kryzenth:primordial{_boots,_chestplate,_helmet,_leggings,_scale}` | 5 related items. Crafted at `kryzenth:infinity_forge` (7×7 code recipes). |
| `primordial_flesh` | `kryzenth:primordial_flesh{_boots,_chestplate,_fragment,_helmet,_leggings}` | 5 related items. |
| `pyrolite` | `kryzenth:pyrolite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `quetzal` | `kryzenth:quetzal{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `restored_copper` | `kryzenth:restored_copper{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `rimestalker` | `kryzenth:rimestalker{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `royal` | `kryzenth:royal{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `royal_diamond` | `kryzenth:royal_diamond{_boots,_chestplate,_halberd,_helmet,_leggings,_mace,_shield,_sword}` | 8 related items. Forged/restyled at `kryzenth:royal_anvil`. |
| `royal_gold` | `kryzenth:royal_gold{_boots,_chestplate,_halberd,_helmet,_leggings,_mace,_shield,_sword}` | 8 related items. Forged/restyled at `kryzenth:royal_anvil`. |
| `royal_iron` | `kryzenth:royal_iron{_boots,_chestplate,_halberd,_helmet,_leggings,_mace,_shield,_sword}` | 8 related items. Forged/restyled at `kryzenth:royal_anvil`. |
| `rusted_samurai` | `kryzenth:rusted_samurai{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `samurai` | `kryzenth:samurai{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `sanguivore` | `kryzenth:sanguivore{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `shinobi` | `kryzenth:shinobi{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `steamsteel` | `kryzenth:steamsteel{_block,_ingot,_nugget}` | 3 related items. |
| `storm_stone_brick` | `kryzenth:storm_stone_brick{_slab,_stairs,_wall}` | 3 related items. |
| `thalassite` | `kryzenth:thalassite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `tuskhorn` | `kryzenth:tuskhorn{_boots,_chestplate,_helmet,_leggings,_mace}` | 5 related items. |
| `umbralite` | `kryzenth:umbralite{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `vampire_hunter` | `kryzenth:vampire_hunter{_boots,_chestplate,_crossbow,_helmet,_leggings}` | 5 related items. |
| `veyrath` | `kryzenth:veyrath{_boots,_chestplate,_glaive,_helmet,_leggings}` | 5 related items. |
| `void` | `kryzenth:void{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `voidwood` | `kryzenth:voidwood{_button,_door,_fence,_fence_gate,_leaves,_log,_planks,_pressure_plate,_sapling,_slab,_stairs,_trapdoor}` | 12 related items. |
| `voltbark` | `kryzenth:voltbark{_button,_door,_fence,_fence_gate,_leaves,_log,_planks,_pressure_plate,_sapling,_slab,_stairs,_trapdoor,_wood}` | 13 related items. |
| `vulcryst` | `kryzenth:vulcryst{_axe,_block,_boots,_bow,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `wendigo` | `kryzenth:wendigo{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `widmanite` | `kryzenth:widmanite{_axe,_block,_boots,_chestplate,_helmet,_hoe,_ingot,_leggings,_nugget,_ore,_pickaxe,_shield,_shovel,_sword}` | 14 related items. |
| `yokai_samurai` | `kryzenth:yokai_samurai{_boots,_chestplate,_helmet,_leggings}` | 4 related items. |
| `zhulong` | `kryzenth:zhulong{_boots,_chestplate,_heart,_helmet,_leggings,_scale}` | 6 related items. |

Remaining items and blocks (587 items, grouped compactly):

| Group | IDs | Notes |
| --- | --- | --- |
| Misc items (1) | `kryzenth:{abyss_altar,abyss_crystal_block,abyss_crystal_cluster,abyss_heart,abyss_moss,abyss_portal_frame,abyss_soil,abyss_stone,abyss_stone_bricks,abyss_stone_pillar,abyss_trident,abyssal_chest,abyssal_meat,abyssal_stew,abyssal_upgrade_template,abyssal_wing}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (2) | `kryzenth:{abyssal_winged_chestplate,amber,amber_capsule,amber_charm,amber_with_insect,ammit_fang,ammit_fang_necklace,ancestral_heart,ancient_bark,ancient_copper_gate,ancient_copper_hawk,ancient_copper_hawk_explosive,ancient_copper_hawk_fire,ancient_copper_hawk_frost,ancient_copper_hawk_storm,ancient_copper_jetpack_chestplate}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (3) | `kryzenth:{ancient_guardian_saddle,ancient_jungle_flower,ankh,annihilator,anti_curse_seal,anubis_heart,anubis_sarcophagus,armored_mech_chassis,ash_sand,astralite_apple,astralite_firmament_ruin,astralite_meteor_rock,aurochs_horn,aurochs_war_horn,bake_kujira_bone,banded_storm_stone}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (4) | `kryzenth:{basilisk_eye,basilisk_fang,basilisk_fang_blade,bestiary,blood_fang_amulet,blood_moon_fang,bloodcap,blossom_chest,boitata_eye,borealite_upgrade_template,brass_cartridge,brass_drill,brass_pipe,brazier,broken_katana,bronze_cannon}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (5) | `kryzenth:{buried_katana,buried_yari,cannonball,canopic_jar_duamutef,canopic_jar_hapy,canopic_jar_imsety,canopic_jar_qebehsenuef,carved_maple_planks,caucasian_feather,caucasian_harness,caucasian_lure,celestial_bow,celestial_chest,celestial_choir_bell,celestial_choir_blade,celestial_rock}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (6) | `kryzenth:{celestial_staff,celestium_apple,celestium_upgrade_template,celestium_winged_chestplate,cerberus_heart,charged_storm_shard,charon_lantern,charred_log,chiseled_abyss_stone,chiseled_chronalite_meteor_bricks,chiseled_gravitium_meteor_bricks,chiseled_metamorphite_meteor_bricks,chiseled_meteor_bricks,chiwen_ridge_ornament,chiwen_scale,choir_heart}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (7) | `kryzenth:{chronalite_meteor_bricks,chronalite_meteor_rock,chronalite_upgrade_template,cogwork,colossus_fang,colossus_talisman,colossus_worm_carapace,comet_core,conductive_membrane,convergence_blade,cooked_abyssal_meat,cooked_aurochs_meat,cooked_crab_meat,cooked_kraken_tentacle,cooked_moss_boar_chop,cooked_shark_meat}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (8) | `kryzenth:{cooked_shirogami_meat,cooked_skyfin,cooked_voltstag_venison,copper_mech_plating,cracked_abyss_stone_bricks,cracked_chronalite_meteor_bricks,cracked_glacial_bricks,cracked_gravitium_meteor_bricks,cracked_metamorphite_meteor_bricks,cracked_meteor_bricks,cracked_pale_bricks,crimson_claw,crimson_dagger,crimson_glaive,crimson_thirst,crown_shard}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (9) | `kryzenth:{crumbling_sandstone,crystal_maul,crystal_silk,dart_trap,deepslate_bronze_ore,devourer_boots,devourer_eye,devourer_hood,devourer_leggings,devourer_mantle,devourer_pelt,diamond_drill,dreadnought_heart,dreadnought_plating,dunemaw_boots,dunemaw_hide}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (10) | `kryzenth:{dunemaw_hood,dunemaw_lash,dunemaw_leggings,dunemaw_saddle,dunemaw_vest,eclipse_glaive,elder_eye,elder_root_maul,empty_tome,enchanted_astralite_apple,enchanted_celestium_apple,enchanted_infinitium_apple,enchanted_kryzenth_apple,enchanted_umbralite_apple,equinox_glaive,eternal_winter_heart}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (11) | `kryzenth:{exo_module_climber,exo_module_drill,exo_module_jetpack,exo_module_lens,exo_module_magnet,exo_module_piston,exo_module_plating,exo_module_rebreather,exo_module_soles,exo_module_spring,exo_module_stabilizer,exo_module_thermal,exo_module_turbine,explosive_cannonball,explosive_steam_turret,eye_of_horus}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (12) | `kryzenth:{eyed_flesh,fallen_samurai_armor,feathered_sun_heart,fenrir_amulet,fenrir_bite,fenrir_fang,finir_boots,finir_hood,finir_leggings,finir_mantle,finir_pelt,fire_steam_rifle,fire_steam_turret,fire_vent,firmament_ruin,firmament_sigil}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (13) | `kryzenth:{flamethrower,flesh_block,flesh_cleaver,flesh_womb,frost_cannonball,frost_chest,frost_crystal,frost_crystal_tome,frost_steam_turret,fulgrath_fur,fulgrath_horn,fulgrath_thunder_core,fulgurite_upgrade_template,fusion_bench,gashadokuro_odachi,gashadokuro_skull}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (14) | `kryzenth:{gilded_sandstone,glacial_bricks,glacial_pillar,glacial_stone,glacier_plate,gladiator_mech_chassis,gladiator_mech_legs,glider_bow_cannons,glider_brass_propeller,glider_extra_tank,glider_membrane_sails,glider_reinforced_envelope,glider_searchlight,glider_storm_coil,glowcap,glowcap_block}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (15) | `kryzenth:{glowcap_stem,golden_maple_leaves,golden_maple_sapling,golden_scarab_amulet,gorvathar_carapace,gorvathar_greataxe,gorvathar_horn,gorvathar_mane_feather,gorvathar_tail_spike,gravitium_meteor_bricks,gravitium_meteor_rock,green_blaze_rod,guardian_chakram,guardian_eye,guardian_glaive,hades_bident}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (16) | `kryzenth:{hallowed_silver_ingot,haunted_umbrella,haunted_washi,heart_altar,heart_of_the_jungle,heavy_mech_legs,heavy_moon_silver_upgrade_template,hieroglyph_sandstone,horror_heart,howl_essence,howl_totem,hrimgnyr_pelt,hrimgnyr_tusk,hungry_lumen,hydra_blade,hydra_fang}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (17) | `kryzenth:{hydra_venom_gland,ice_drake_armor,ice_drake_saddle,ice_heart,incendiary_cannonball,infernal_boiler,infinitium_apple,infinitium_multitool,infinity_catalyst,infinity_forge,iron_grate,iron_mech_plating,ironhorn,jackal_statue,jade,jade_amulet}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (18) | `kryzenth:{jade_jian,jade_mantis_claw,jade_ring,jungle_chest,kamaitachi_claw,kamaitachi_salve,karasu_feather,kasa_obake_eye,katana,khopesh,kitsune_tail,kraken_beak,kraken_hide,kraken_tentacle,kryzenth_apple,kryzenth_core}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (19) | `kryzenth:{kryzenth_drill,kryzenth_forge_template,kryzenth_meteor_hammer,kryzenth_shears,kryzenth_winged_chestplate,kryzenth_wings_upgrade,kujira_cannon,lantern_vine,leshy_bark,leviathan_fang,leviathan_fang_sword,light_mech_chassis,light_mech_legs,living_crystal,living_crystal_tome,lumen_gland}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (20) | `kryzenth:{luminescent_bulb,lunar_pelt,lure_lantern,mantis_sickle,maple_shoji,mech_chainsaw,mech_harvester,mech_jetpack,mech_shield,mech_sword,mech_workbench,metamorphite_meteor_bricks,metamorphite_meteor_rock,metamorphite_tool,metamorphite_upgrade_template,meteor_bricks}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (21) | `kryzenth:{meteor_detector,meteor_diamond_ore,meteor_emerald_ore,meteor_gold_ore,meteor_iron_ore,meteor_rock,meteor_ward,miragite_upgrade_template,mist_claw,mist_fang,monarch_crystal,mothers_maw,mummy_linen,nidhoggr_egg,nidhoggr_tail_spear,nullite_upgrade_template}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (22) | `kryzenth:{oni_horn,oni_kanabo,oni_sake,onibi,packed_steam_mech,painted_hieroglyph_sandstone,pale_bloom,pale_bricks,pale_chest,pale_heartfruit,pale_pillar,petrified_lightning,pharaoh_bust,pharaoh_chest,pharaoh_collar,pharaoh_nemes}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (23) | `kryzenth:{pharaoh_sandals,pharaoh_shendyt,polished_abyss_stone,polished_abyss_stone_slab,polished_abyss_stone_stairs,polished_brass_pipe,polished_chronalite_meteor_rock,polished_chronalite_meteor_rock_slab,polished_chronalite_meteor_rock_stairs,polished_copper_plate_slab,polished_copper_plate_stairs,polished_copper_plates,polished_gravitium_meteor_rock,polished_gravitium_meteor_rock_slab,polished_gravitium_meteor_rock_stairs,polished_metamorphite_meteor_rock}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (24) | `kryzenth:{polished_metamorphite_meteor_rock_slab,polished_metamorphite_meteor_rock_stairs,polished_meteor_rock,polished_meteor_rock_slab,polished_meteor_rock_stairs,polished_riveted_brass,primordial_blade,primordial_call,primordial_fang,prismatic_greataxe,pyrolite_upgrade_template,quadruped_mech_legs,quetzal_plume,quicksand,raw_astralite,raw_aurochs_meat}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (25) | `kryzenth:{raw_borealite,raw_bronze,raw_bronze_block,raw_celestium,raw_chronalite,raw_crab_meat,raw_fulgurite,raw_gravitium,raw_kryzenth,raw_metamorphite,raw_miragite,raw_moon_silver,raw_moss_boar_chop,raw_nullite,raw_pyrolite,raw_shark_meat}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (26) | `kryzenth:{raw_shirogami_meat,raw_skyfin,raw_thalassite,raw_umbralite,raw_vulcryst,raw_widmanite,red_maple_leaves,red_maple_sapling,reinforced_boiler,restored_copper_jetpack_chestplate,rime_spine,riveted_brass,rotary_gun,royal_anvil,royal_diamond_body,royal_gold_body}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (27) | `kryzenth:{royal_iron_body,royal_upgrade_template,rune_algiz,rune_altar,rune_berkana,rune_blank,rune_eihwaz,rune_fehu,rune_hagalaz,rune_isa,rune_jera,rune_laguz,rune_perthro,rune_raidho,rune_reliquary,rune_sowilo}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (28) | `kryzenth:{rune_thurisaz,rune_tiwaz,rune_uruz,runed_glacial_bricks,runed_pale_bricks,rusted_cannon,rusted_kabuto,rusted_katana,rusted_plate_slab,rusted_plate_stairs,rusted_plates,rusted_weapon_pile,sakura_mochi,salt_block,salt_cluster,salt_crystal}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (29) | `kryzenth:{salt_necklace,salt_tome,sanguine_repeater,sanguivore_pelt,sarcophagus,scarab_amulet,scarab_nest,scarab_shell,scorpion_stinger,sentinel_blade,sentinel_core,serpent_altar,shirogami_armor,shock_steam_rifle,smoldering_log,sparkbrush}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (30) | `kryzenth:{spike_trap,spirit_table,staff_of_ra,stalactite_heart,stalactite_mech_chassis,stalactite_mech_legs,star_devourer,starbreaker,starpetal,starry_lapis_tiles,steam_boiler,steam_cannon,steam_chest,steam_glider,steam_grappling_hook,steam_hammer}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (31) | `kryzenth:{steam_jetpack,steam_lamp,steam_mech_chassis,steam_mech_legs,steam_repair_kit,steam_rifle,steam_turret,steam_vent,steamsteel_flail,steamsteel_mech_chassis,steamsteel_mech_legs,steamsteel_rocket_fist,storm_crystal,storm_crystal_block,storm_essence,storm_eye}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (32) | `kryzenth:{storm_jaguar_pelt,storm_saddle,storm_shard,storm_steam_turret,storm_stone,storm_stone_bricks,storm_tome,storm_turf,stripped_maple_log,stripped_maple_wood,stripped_pale_log,stripped_pale_wood,stripped_voidwood,stripped_voidwood_log,stripped_voltbark_log,stripped_voltbark_wood}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (33) | `kryzenth:{stuck_arrows,styx_boat,styx_obol,sun_disk,sylvarok_fang,sylvarok_petal,tarantula_fang,tarantula_spear,tengu_sai,tengu_talon,tesla_coil,thalassite_upgrade_template,thanatos_scythe,thirteen_hearts_blade,tidal_coffer,tidecaller}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (34) | `kryzenth:{titan_bow,titan_sigil,torn_crimson_banner,torn_indigo_banner,toxic_orb,tricephalic_flail,tuskhorn_hide,tuskhorn_horn,tuskhorn_tusk,umbral_reaper,umbralite_apple,umbralite_upgrade_template,underworld_chest,uraeus_fang,vampire_blood_vial,vampire_coffer}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (35) | `kryzenth:{vampiric_heart,venom_dagger,veyrath_storm_scale,veyrath_winged_chestplate,void_ray_hide,void_ray_spear,void_titan_fragment,voidbloom,voidbreaker,voidwood,voltstag_antler,voltstag_venison,vulcryst_schism,vulture_plume,vulture_plume_boots,war_chest}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (36) | `kryzenth:{was_scepter,wendigo_hide,whetstone,white_wendigo_antler,widmanite_upgrade_template,wild_essence,winblue_block,winblue_cluster,winblue_crystal,winblue_tome,wind_kama,wing_sickle,wingreen_block,wingreen_cluster,wingreen_crystal,wingreen_tome}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |
| Misc items (37) | `kryzenth:{winred_block,winred_cluster,winred_crystal,winred_tome,worm_tooth,ymir_axe,ymir_seal,yokai_bone,yokai_katana,zhulong_egg,zhulong_whisker}` | Curios, drops, bosses, relics, structures, blocks, and consumables (`kryzenth.tsv`). |

## Integrations

- **`leylines_patches`:** Exact-pins `kryzenth` at `2.0.1` (`docs/mods/rules.md:53`) and applies `ClientKryzenthCapeLayerMixin`, `KryzenthJeiMobInfoMixin`, and empty stub `ServerKryzenthRoyalArmorMixin`.
- **`lead-leylines-load-fixes`:** Overrides `dimension_type/abyss.json` and 4 tree `configured_feature` JSONs to fix 1.21.1 `UniformInt` schema errors.
- **Dependencies:** [geckolib](geckolib.md) (required).
- **Curios:** Registers 8 `charm`, 5 `necklace`, and 1 `ring` items.
- **Cristel Lib:** Manages structure toggle and placement configs for all 19 structures.
- **FTB Quests:** Optional `field_surveys.snbt` tasks for `kryzenth:underworld` and `kryzenth:enter_abyss`.

## Needs a runtime test

- Confirm `kryzenth:rare_overlay` Overworld biome injection works alongside Terralith / Biomes We've Gone and does not interfere with `excessive_utilities:quantum_quarry`.
- Verify `ClientKryzenthCapeLayerMixin` renders royal armor capes cleanly on a live client (smoke test skips client mixins).
- Decide whether high-tier Kryzenth weapons/armor (`royal_*`, `astralite_*`, `primordial_*`, `infinitium_*`) should be gated in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/kryzenth/main/com/kryzenth/`: `abyss/{AbyssPortal,HeartAltarBlock}.java`, `underworld/{HadesGate,UnderworldTravel}.java`, `royal/{Royal,RoyalAnvilMenu}.java`, `infinitium/InfinityForgeRecipes.java`, `primordial/*`, `shogun/*`, `astralite/Astralite.java`.
- Patch mixins under `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/`: `ClientKryzenthCapeLayerMixin.java`, `KryzenthJeiMobInfoMixin.java`, `ServerKryzenthRoyalArmorMixin.java`.
- Jar data: `kryzenth-2.0.1.jar` (`data/minecraft/worldgen/world_preset/normal.json`, `data/kryzenth/loot_modifiers/pyrolite_smelt.json`, `data/curios/tags/item/*.json`, `data/kryzenth/dimension/*.json`).
- Configs & pack files: `pack/config/kryzenth-common.toml`, `.cache/mod-reference/server-config/kryzenth-common.toml`, `.cache/mod-reference/server-config/cristellib/kryzenth/*.json5`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/kryzenth/**`, `pack/config/ftbquests/quests/chapters/field_surveys.snbt`, `docs/mods/rules.md:53`.
- Runtime data: `docs/mods/reference/data/kryzenth.tsv`.
