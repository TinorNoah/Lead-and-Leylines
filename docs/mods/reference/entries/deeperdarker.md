+++
path = "mods/deeperdarker.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# deeperdarker

Deeper and Darker (`deeperdarker`, `deeperdarker-neoforge-1.21.1-1.4.1.jar`, `both` sides) adds the Otherside sculk dimension (`deeperdarker:otherside`), 4 biomes, the Ancient Temple structure, 11 living entities (incl. the 200 HP Stalker and 100 HP Shriek Worm), 4 enchantments, 2 effects, Warden & Resonarium gear, Soul Elytra, Sculk Transmitters, 12 special blocks, 216 items/blocks, and 20 `minecraft:structure/` Ancient City portal overrides.

Required dependencies: none. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **Dimension lock (`pack/kubejs/server_scripts/dimension_locks_and_collisions.js:25`):** `deeperdarker:otherside` requires `armageddon_mod:the_netherite_keeper`.
- **Armageddon gear locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js:54,62`):** Locks `deeperdarker:warden_{sword,pickaxe,axe,shovel,hoe}` in `forge:netherite_tools` and `deeperdarker:warden_{helmet,chestplate,leggings,boots}` in `forge:netherite_armor`.
- **Cross-mod recipes & quests:** `fractured_realities_recipes.js:29,56,307,357` uses `deeperdarker:reinforced_echo_shard`; `pack/config/ftbquests/quests/chapters/act1_chromatic_abyss.snbt:6,60` uses `deeperdarker:heart_of_the_deep` as chapter icon and includes a `deeperdarker:otherside` dimension task.
- **AlmostUnified (`pack/config/almostunified/unification/materials.json`):** Lists `deeperdarker` in `mod_priorities` (last in list).
- **Default config (`.cache/mod-reference/server-config/deeperdarker-common.toml`):** `fakeVaseChance = 0.16`, `stalkerSpawnChance = 0.3125`, `soulElytraCooldown = 600`t, `wardenHeartPulses = true`, `snapperDropLimit = 8`, `othersidePortalWidth = 6`, `othersidePortalHeight = 3`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/deeperdarker/{structure_toggle_config,structure_placement_config}.json5` enable `ancient_temple` (`spacing: 28`, `separation: 8` pre-Structurify; runtime `56/16`).

### Problems found

- **Ancient City structure overrides:** Ships 20 files under `data/minecraft/structure/` to expand Ancient City portal frames.
- **Sculk Transmitter remote container access:** `ContainerMenuMixin`, `PlayerMixin`, `ServerPlayerMixin`, and `ServerGamePacketListenerImplMixin` bypass `stillValid` distance checks while a `SculkTransmitterItem` is active.
- **Unlocked `soul_elytra` / `resonarium` / sonic items:** Only `warden_*` tools and armor are locked in `armageddon_gear_tags.js`.

## Technical behaviour

- **9 mixins (`deeperdarker.mixins.json`, 8 common + 1 client):**
  - `ContainerMenuMixin`, `PlayerMixin`, `ServerPlayerMixin`, `ServerGamePacketListenerImplMixin`: allow remote menu interaction via `SculkTransmitterItem.stillValid`.
  - `WardenMixin` & `VibrationListenerMixin`: prevent Wardens and sculk sensors from targeting/hearing `#deeperdarker:sculk` entities.
  - `HangingEntityItemMixin` & `PaintingMixin`: support random painting variant placement/tooltips.
  - Client: `PhantomRendererMixin` swaps Phantom texture inside `deeperdarker:otherside` to `sculk_phantom.png`.
- **7 global loot modifiers (`data/deeperdarker/loot_modifiers/`):** Adds `warden_heart` & `warden_carapace` to Wardens, `warden_carapace` & `warden_upgrade` to Ancient Cities, and `resonarium_upgrade` to Ancient Cities, Trial Chambers (`reward_common`), and Stronghold Corridors.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Otherside | `deeperdarker:otherside` | Dimension | Locked behind `armageddon_mod:the_netherite_keeper`. NoiseBasedChunkGenerator (32436e13)     preset     = none     noise      = deeperdarker:otherside     features   = minecraft(6), apotheosis(24), deeperdarker(68), netherite_tweaks_luna(32) |
| Blooming Caverns | `deeperdarker:blooming_caverns` | Biome (temperature -0.3) | In `deeperdarker:otherside`. |
| Deeplands | `deeperdarker:deeplands` | Biome (temperature -0.5) | In `deeperdarker:otherside`. |
| Echoing Forest | `deeperdarker:echoing_forest` | Biome (temperature 0.3) | In `deeperdarker:otherside`. |
| Overcast Columns | `deeperdarker:overcast_columns` | Biome (temperature 0.6) | In `deeperdarker:otherside`. |
| Ancient Temple | `deeperdarker:ancient_temple` | minecraft:jigsaw, underground_structures | ancient_temples spacing 56/16; 1 biomes: deeplands |

## Bosses, raids and events

| Name | ID | Stats | Spawn / placement | Notes |
| --- | --- | --- | --- | --- |
| Stalker | `deeperdarker:stalker` | 200 HP, 22 dmg, 4 armor | Fake vases (`31.25%`) / `das:deep_fortress` | Heavy ambush threat in the Otherside. |
| Shriek Worm | `deeperdarker:shriek_worm` | 100 HP, 7 dmg | Otherside sculk | Mini-boss worm encounter. |

## Creatures and NPCs

| Name | ID | Stats | Spawn / notes |
| --- | --- | --- | --- |
| Anger Pot | `deeperdarker:anger_pot` | monster, health 40, damage 5 | Vase / spawned / structure |
| Angler Fish | `deeperdarker:angler_fish` | water_creature, health 6, damage 3 | spawns in 1 biomes: blooming_caverns |
| Fear Pot | `deeperdarker:fear_pot` | monster, health 30, damage 5 | Vase / spawned / structure |
| Sculk Centipede | `deeperdarker:sculk_centipede` | monster, health 20, damage 3 | spawns in 1 biomes: deeplands |
| Sculk Leech | `deeperdarker:sculk_leech` | monster, health 4, damage 1 | Vase / spawned / structure |
| Sculk Snapper | `deeperdarker:sculk_snapper` | monster, health 12, damage 3 | spawns in 3 biomes: blooming_caverns, deeplands, echoing_forest; placed in das:deep_fortre... |
| Shattered | `deeperdarker:shattered` | monster, health 50, damage 6, armor 3.5 | spawns in 2 biomes: deeplands, echoing_forest; placed in das:deep_fortress, das:deep_spawn... |
| Sludge | `deeperdarker:sludge` | monster, health 16, damage 4 | spawns in 1 biomes: blooming_caverns |
| Sorrow Pot | `deeperdarker:sorrow_pot` | monster, health 20, damage 5 | Vase / spawned / structure |

Non-living entities (`entity-other`): `deeperdarker:{boat,chest_boat}`.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Sculk Affinity | `deeperdarker:sculk_affinity` | Status effect. |
| Sculk Omen | `deeperdarker:sculk_omen` | Status effect. |
| Catalysis | `deeperdarker:catalysis` | max level 3 (on #minecraft:enchantable/weapon). |
| Reverberation | `deeperdarker:reverberation` | max level 3 (on #deeperdarker:sonic_weapon). |
| Sculk Smite | `deeperdarker:sculk_smite` | max level 5 (on #minecraft:enchantable/weapon). |
| Volume | `deeperdarker:volume` | max level 4 (on #deeperdarker:sonic_weapon). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `deeperdarker:{bloom_wall_hanging_sign,bloom_wall_sign,echo_wall_hanging_sign,echo_wall_sign,glowing_roots_plant,glowing_vines,glowing_vines_plant,otherside_portal,potted_blooming_stem,potted_echo_sapling,sculk_tendrils_plant,sculk_vines_plant}` | 12 block entries (portal, vases, signs, etc.). |
| Mob spawn eggs | `deeperdarker:*_spawn_egg` | All 11 creative spawn eggs. |
| Items (1) | `deeperdarker:{ancient_compass,ancient_vase,angler_fish,black_sculk_transmitter,bloom_berries,bloom_boat,bloom_button,bloom_chest_boat,bloom_door,bloom_fence,bloom_fence_gate,bloom_hanging_sign,bloom_planks,bloom_pressure_plate,bloom_sign,bloom_slab,bloom_stairs,bloom_trapdoor,blooming_moss_block,blooming_sculk_stone}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (2) | `deeperdarker:{blooming_stem,blue_sculk_transmitter,bordered_lite_block,brittle_gloomsherd,brown_sculk_transmitter,chiseled_gloomslate,chiseled_sculk_stone,cobbled_gloomslate,cobbled_gloomslate_slab,cobbled_gloomslate_stairs,cobbled_gloomslate_wall,cobbled_sculk_stone,cobbled_sculk_stone_slab,cobbled_sculk_stone_stairs,cobbled_sculk_stone_wall,cooked_angler_fish,crystallized_amber,cut_gloomslate,cut_gloomslate_slab,cut_gloomslate_stairs}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (3) | `deeperdarker:{cut_gloomslate_wall,cut_sculk_stone,cut_sculk_stone_slab,cut_sculk_stone_stairs,cut_sculk_stone_wall,cyan_sculk_transmitter,dark_heart_gloomsherd,echo_boat,echo_button,echo_chest_boat,echo_door,echo_fence,echo_fence_gate,echo_hanging_sign,echo_leaves,echo_log,echo_planks,echo_pressure_plate,echo_sapling,echo_sign}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (4) | `deeperdarker:{echo_slab,echo_soil,echo_stairs,echo_trapdoor,echo_wood,enriched_gloomslate_bricks,gleam_gel,gleam_gel_block,gloomsherd,gloomslate,gloomslate_brick_fence,gloomslate_brick_slab,gloomslate_brick_stairs,gloomslate_brick_wall,gloomslate_bricks,gloomslate_coal_ore,gloomslate_copper_ore,gloomslate_diamond_ore,gloomslate_emerald_ore,gloomslate_gold_ore}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (5) | `deeperdarker:{gloomslate_iron_ore,gloomslate_lapis_ore,gloomslate_light,gloomslate_pot,gloomslate_redstone_ore,gloomslate_slab,gloomslate_stairs,gloomslate_tile_slab,gloomslate_tile_stairs,gloomslate_tile_wall,gloomslate_tiles,gloomslate_wall,gloomy_cactus,gloomy_geyser,gloomy_grass,gloomy_sculk,glowing_flowers,glowing_grass,glowing_roots,gray_sculk_transmitter}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (6) | `deeperdarker:{green_sculk_transmitter,grime_ball,grime_brick,heart_of_the_deep,ice_lily,infested_sculk,light_blue_sculk_transmitter,light_gray_sculk_transmitter,lily_flower,lime_sculk_transmitter,listener_gloomsherd,lite,lite_block,magenta_sculk_transmitter,orange_sculk_transmitter,pink_sculk_transmitter,polished_gloomslate,polished_gloomslate_slab,polished_gloomslate_stairs,polished_gloomslate_wall}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (7) | `deeperdarker:{polished_sculk_stone,polished_sculk_stone_slab,polished_sculk_stone_stairs,polished_sculk_stone_wall,porous_sculk_gleam,purple_sculk_transmitter,red_sculk_transmitter,reinforced_echo_shard,resonarium,resonarium_axe,resonarium_boots,resonarium_chestplate,resonarium_helmet,resonarium_hoe,resonarium_leggings,resonarium_pickaxe,resonarium_plate,resonarium_shovel,resonarium_sword,resonarium_upgrade_smithing_template}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (8) | `deeperdarker:{sculk_bone,sculk_gleam,sculk_grime,sculk_grime_brick_slab,sculk_grime_brick_stairs,sculk_grime_brick_wall,sculk_grime_bricks,sculk_jaw,sculk_stone,sculk_stone_brick_slab,sculk_stone_brick_stairs,sculk_stone_brick_wall,sculk_stone_bricks,sculk_stone_coal_ore,sculk_stone_copper_ore,sculk_stone_diamond_ore,sculk_stone_emerald_ore,sculk_stone_gold_ore,sculk_stone_iron_ore,sculk_stone_lapis_ore}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (9) | `deeperdarker:{sculk_stone_redstone_ore,sculk_stone_slab,sculk_stone_stairs,sculk_stone_tile_slab,sculk_stone_tile_stairs,sculk_stone_tile_wall,sculk_stone_tiles,sculk_stone_wall,sculk_tendrils,sculk_transmitter,sculk_vines,smooth_gloomslate,smooth_gloomslate_slab,smooth_gloomslate_stairs,smooth_gloomslate_wall,smooth_sculk_stone,smooth_sculk_stone_slab,smooth_sculk_stone_stairs,smooth_sculk_stone_wall,snapper_gloomsherd}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (10) | `deeperdarker:{sonorous_staff,soul_crystal,soul_dust,soul_elytra,soundproof_glass,stripped_blooming_stem,stripped_echo_log,stripped_echo_wood,temple_gloomsherd,transmission_gloomsherd,ward_gloomsherd,warden_axe,warden_boots,warden_carapace,warden_chestplate,warden_helmet,warden_hoe,warden_leggings,warden_pickaxe,warden_shovel}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |
| Items (11) | `deeperdarker:{warden_sword,warden_upgrade_smithing_template,wayfinder_gloomsherd,white_sculk_transmitter,yellow_sculk_transmitter}` | Full stats/recipes in `deeperdarker.tsv` (216 items total incl. eggs). |

## Integrations

- **Companion addon:** [deeper-additional-structures](deeper-additional-structures.md) adds extra structures (and places `stalker` in `das:deep_fortress`, `das:deep_spawner_3`).
- **Pack scripts & quests:** `dimension_locks_and_collisions.js:25`, `armageddon_gear_tags.js:54,62`, `fractured_realities_recipes.js:29,56,307,357`, `act1_chromatic_abyss.snbt:6,60`.
- **AlmostUnified & Cristel Lib:** Material priority and `ancient_temple` placement config.

## Needs a runtime test

- Confirm `SculkTransmitterItem` remote menu access interacts safely with other mods' container/claim checks on a dedicated server.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/deeperdarker/main/`: `ContainerMenuMixin.java`, `HangingEntityItemMixin.java`, `PaintingMixin.java`, `PhantomRendererMixin.java`, `PlayerMixin.java`, `ServerGamePacketListenerImplMixin.java`, `ServerPlayerMixin.java`, `VibrationListenerMixin.java`, `WardenMixin.java`.
- Jar data: `deeperdarker-neoforge-1.21.1-1.4.1.jar` (`data/deeperdarker/loot_modifiers/*`, `data/minecraft/structure/*`).
- Configs & pack files: `.cache/mod-reference/server-config/deeperdarker-common.toml`, `cristellib/deeperdarker/*.json5`, `pack/kubejs/server_scripts/{dimension_locks_and_collisions,armageddon_gear_tags,fractured_realities_recipes}.js`, `pack/config/ftbquests/quests/chapters/act1_chromatic_abyss.snbt`.
- Runtime data: `docs/mods/reference/data/deeperdarker.tsv`.
