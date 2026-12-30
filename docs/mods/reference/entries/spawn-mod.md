+++
path = "mods/spawn-mod.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# spawn-mod

Spawn (`spawn`, `spawn-4.0.8-1.21.1.jar`, `both` sides) is a wildlife, ocean, and island-biome mod adding 28 living entities (including the Stranded and Firekeeper miniboss-tier mobs, Dodos, Seals, Octopuses, Sea Cows, Barbed, and Flukeshrooms), 10 biomes, 8 island/ocean structures, 19 extra block states, and 242 items/blocks, plus field-guide pages and heavy worldgen/compat mixins.

Required dependencies: `teallib`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **Clam spawns disabled:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/spawn/neoforge/biome_modifier/add_clam.json` replaces the jar's `neoforge:add_spawns` (`spawn:clam`, weight `50`) with `{"type": "neoforge:none"}`.
- **Anthill archaeology emptied:** `pack/global_packs/required_data/lead-leylines-orphan-loot/data/spawn/loot_table/archaeology/anthill.json` replaces the jar's archaeology table (`string`, `leather`, `fallen_leaves`, `clay`, mushrooms, `ant_pupa`, `roly_poly`) with `{"type": "minecraft:empty"}`.
- **Default configs:** `.cache/mod-reference/server-config/spawn-server.toml` runs at defaults (`unbreakable_locked_chests = true`, `barnacle_turtle = true`, `skeleton_convert_into_barbed = true`, `seahorse_jockeys_drop_disc = true`, `creeper_drops_barbaric = true`, `sunflower_replacement = true`, `evoker_booby_transformation = true`, `drowned_placement_changes = true`, plus wolves/cats/ocelots hunting dodos and polar bears hunting seals).
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/spawn/{structure_toggle_config,structure_placement_config}.json5` keep all 8 structures enabled (`dodo_island` has no placement config entry and reports `spacing ?/?`).

### Problems found

- **Orphaned clam recipes:** `add_clam.json` disables `spawn:clam` spawning, while `spawn:clam` still has no recipe/loot obtain path in `spawn-mod.tsv` yet feeds 4 cooking recipes (`cooked_clam`, etc.).
- **Heavy mixin footprint (4 configs, 70+ targets):** Includes worldgen injection (`OverworldBiomeBuilderMixin`, `MultiNoiseBiomeSourceMixin`, `NoiseGeneratorSettingsMixin`, `MinecraftServerMixin`, `VanillaRegistriesMixin`), `NaturalSpawnerMixin` (`SpawnPlacements.isSpawnPositionOk` returns `true` for `#spawn:overridden_spawns`), and compat mixins for Create (`OrientedContraptionEntityMixin`), Nature's Compass (`BiomeSearchWorkerMixin`), and Structurify (`StructureCheckerMixin`).
- **Missing lang keys:** Wall coral fans (`{dead_,}{heart,reed,spike,thorn,wax}_coral_wall_fan`) and `sunflower_plant` use raw `block.spawn.*` keys in `spawn-mod.tsv`.
- **Emptied anthill archaeology table:** `spawn:archaeology/anthill` is deliberately replaced with `minecraft:empty` by `lead-leylines-orphan-loot`.

## Technical behaviour

- **4 mixin configs:**
  - `spawn.mixins.json` (43 common + 13 accessors + 11 client): injects Spawn's 10 biomes (`OverworldBiomeBuilderMixin`, `MultiNoiseBiomeSourceMixin.spawn$restoreDroppedBiomes`, `NoiseGeneratorSettingsMixin`, `MinecraftServerMixin`, `VanillaRegistriesMixin`), redirects `/locate biome` for the 6 island/tide-pool biomes to their structures (`LocateCommandMixin` + `ChunkGeneratorMixin`), bypasses placement checks for `#spawn:overridden_spawns` (`NaturalSpawnerMixin`), and adds Octopus-owned chests (`ChestBlockEntityMixin`), Jukebox hooks (`JukeboxBlockEntityMixin`), Evoker/Booby, Drowned, Wolf/Cat/Ocelot/PolarBear, and Skeleton/Barbed tweaks.
  - `spawn.create.mixins.json`: `OrientedContraptionEntityMixin` (handles `CrabBubble` dismounting from Create contraptions).
  - `spawn.naturescompass.mixins.json`: `BiomeSearchWorkerMixin` (integrates Nature's Compass searches with Spawn island structures).
  - `spawn.structurify.mixins.json`: `StructureCheckerMixin` (integrates Structurify checks).
- **Custom mob categories:** Uses `spawn_water_decoration` (`clam`) and `spawn_flukeshrooms` (`flukeshroom`).
- **Data systems:** Ships `spawn/spawn_block_recipes` (23), `spawn/teallib` (147), `spawn/lithostitched` (9), `spawn/hullback_dirt` (7), and `spawn/fieldguide` (5) / `fieldguide/fieldguide` (4).

## Creatures and NPCs

| Name | ID | Stats | Spawn / placement | Drops / notes |
| --- | --- | --- | --- | --- |
| Angler Fish | `spawn:angler_fish` | water_ambient, health 16, damage 10 | Special / structure / bucket / spawned | loot entities/angler_fish |
| Ant | `spawn:ant` | creature, health 10, damage 3 | placed in ant_mount/ant_mount_bottom, ant_mount/ant_mount_bottom_2, ant_mount/ant_mount_top (+1... | - |
| Barbed | `spawn:barbed` | monster, health 20, damage 2 | spawns in 6 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_oce... | loot entities/barbed |
| Barracuda | `spawn:barracuda` | water_creature, health 16, damage 8 | spawns in 2 biomes: minecraft:deep_lukewarm_ocean, deep_warm_ocean | - |
| Blenny | `spawn:blenny` | water_ambient, health 3 | Special / structure / bucket / spawned | loot entities/blenny |
| Bluefish | `spawn:bluefish` | water_ambient, health 5, damage 1 | spawns in 3 biomes: minecraft:cold_ocean, minecraft:deep_ocean, minecraft:ocean | loot entities/bluefish |
| Booby | `spawn:booby` | creature, health 10, damage 2 | Special / structure / bucket / spawned | loot entities/booby |
| Clam | `spawn:clam` | spawn_water_decoration, health 10, armor 5 | Special / structure / bucket / spawned | - |
| Coastal Crab | `spawn:coastal_crab` | water_creature, health 8, armor 8 | spawns in 8 biomes: minecraft:beach, minecraft:cold_ocean, minecraft:frozen_ocean (+5) | - |
| Dodo | `spawn:dodo` | creature, health 10 | Special / structure / bucket / spawned | loot entities/dodo |
| Firekeeper | `spawn:firekeeper` | monster, health 60, damage 8, armor 5 | Special / structure / bucket / spawned | loot entities/firekeeper |
| Flukeshroom | `spawn:flukeshroom` | spawn_flukeshrooms, health 30 | spawns in 1 biomes: minecraft:mushroom_fields | loot entities/flukeshroom |
| Hamster | `spawn:hamster` | creature, health 6, damage 1 | spawns in 3 biomes: minecraft:meadow, minecraft:plains, minecraft:sunflower_plains | - |
| Herring | `spawn:herring` | water_ambient, health 2 | spawns in 5 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean, minecraft:lukewarm_oce... | loot entities/herring |
| Iguana | `spawn:iguana` | creature, health 16, damage 4 | Special / structure / bucket / spawned | - |
| Marine Iguana | `spawn:marine_iguana` | creature, health 16, damage 4 | Special / structure / bucket / spawned | - |
| Octopus | `spawn:octopus` | water_creature, health 20 | spawns in 14 biomes: biomeswevegone:dead_sea, biomeswevegone:lush_stacks, minecraft:cold_ocean ... | - |
| Pilot Fish | `spawn:pilot_fish` | water_ambient, health 4 | Special / structure / bucket / spawned | loot entities/pilot_fish |
| Sea Cow | `spawn:sea_cow` | water_creature, health 30 | spawns in 1 biomes: seagrass_meadow | loot entities/sea_cow |
| Seahorse | `spawn:seahorse` | water_ambient, health 4 | spawns in 2 biomes: minecraft:warm_ocean, seagrass_meadow | - |
| Seal | `spawn:seal` | creature, health 16, damage 3 | spawns in 1 biomes: minecraft:frozen_ocean | - |
| Snail | `spawn:snail` | creature, health 12 | spawns in 57 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elementa... | - |
| Spider Crab | `spawn:spider_crab` | monster, health 16, damage 2 | spawns in 4 biomes: minecraft:cold_ocean, minecraft:frozen_ocean, cold_island (+1) | loot entities/spider_crab |
| Stickbug | `spawn:stickbug` | creature, health 4 | Special / structure / bucket / spawned | loot entities/stickbug |
| Stranded | `spawn:stranded` | misc, health 80, damage 15 | Special / structure / bucket / spawned | loot entities/stranded |
| Sunfish | `spawn:sunfish` | water_creature, health 6 | spawns in 3 biomes: minecraft:cold_ocean, minecraft:deep_lukewarm_ocean, minecraft:lukewarm_oce... | - |
| Tuna | `spawn:tuna` | water_creature, health 15, damage 3 | spawns in 1 biomes: minecraft:deep_ocean | loot entities/tuna |
| Tuna Egg | `spawn:tuna_egg` | misc, health 10 | Special / structure / bucket / spawned | - |

Helper / projectile entities (`entity-other`, 8 total):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & boats | `spawn:{barb,bird_egg,boat,chest_boat,crab_bubble,frozen_crab_bubble,melon_seed,sneezed_salt}` | Projectiles, crab bubbles, boats, and sneezed salt. |

## Dimensions, biomes and structures

| Name | ID | Type & stats | Placement / dimension |
| --- | --- | --- | --- |
| Ant Gardens | `spawn:ant_gardens` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Cold Island | `spawn:cold_island` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Deep Warm Ocean | `spawn:deep_warm_ocean` | Biome (temperature 0.5) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Dodo Island | `spawn:dodo_island` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Rocky Shore | `spawn:rocky_shore` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Sandy Island | `spawn:sandy_island` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Seagrass Meadow | `spawn:seagrass_meadow` | Biome (temperature 0.5) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Tide Pool | `spawn:tide_pool` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Tropical Island | `spawn:tropical_island` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Volcanic Island | `spawn:volcanic_island` | Biome (temperature 0.8) | in excessive_utilities:quantum_quarry, minecraft:overworld |
| Ant Mount | `spawn:ant_mount` | Structure (minecraft:jigsaw, surface_structures) | spawn:ant_mount spacing 32/16; 1 biomes: spawn:ant_gardens |
| Cold Island | `spawn:cold_island` | Structure (spawn:cold_island, surface_structures) | spawn:cold_island spacing 30/10; 1 biomes: minecraft:deep_cold_ocean |
| Dodo Island | `spawn:dodo_island` | Structure (spawn:dodo_island, surface_structures) | spawn:dodo_island spacing ?/?; 4 biomes: minecraft:deep_cold_ocean, minecraft:deep_lukewarm_ocean, minecraft:deep_ocean (+1) |
| Octopolis | `spawn:octopolis` | Structure (minecraft:jigsaw, surface_structures) | spawn:octopolis spacing 48/16; 4 biomes: minecraft:deep_ocean, minecraft:lukewarm_ocean, minecraft:ocean (+1) |
| Sandy Island | `spawn:sandy_island` | Structure (spawn:sandy_island, surface_structures) | spawn:sandy_island spacing 30/10; 1 biomes: minecraft:deep_lukewarm_ocean |
| Tide Pool | `spawn:tide_pool` | Structure (spawn:tide_pool, surface_structures) | spawn:tide_pool spacing 40/20; 1 biomes: minecraft:deep_cold_ocean |
| Tropical Island | `spawn:tropical_island` | Structure (spawn:tropical_island, surface_structures) | spawn:tropical_island spacing 30/10; 3 biomes: minecraft:warm_ocean, spawn:deep_warm_ocean, terralith:deep_warm_ocean |
| Volcanic Island | `spawn:volcanic_island` | Structure (spawn:volcanic_island, surface_structures) | spawn:volcanic_island spacing 40/20; 3 biomes: minecraft:warm_ocean, spawn:deep_warm_ocean, terralith:deep_warm_ocean |

## Items and gear

Special / wall / potted blocks (`block` kind in TSV, 19 total):

| Group | IDs | Notes |
| --- | --- | --- |
| Wall & potted blocks | `spawn:{date_sapling,date_wall_hanging_sign,date_wall_sign,dead_heart_coral_wall_fan,dead_reed_coral_wall_fan,dead_spike_coral_wall_fan,dead_thorn_coral_wall_fan,dead_wax_coral_wall_fan,heart_coral_wall_fan,potted_date_sapling,potted_sweet_berry_bush,reed_coral_wall_fan,rotten_wall_hanging_sign,rotten_wall_sign,spike_coral_wall_fan,sunflower_plant,thorn_coral_wall_fan,trimmed_seagrass,wax_coral_wall_fan}` | Coral wall fans, signs, saplings, `sunflower_plant`, `trimmed_seagrass`. |

Spawn eggs & fish/mob buckets:

| Group | IDs | Notes |
| --- | --- | --- |
| Mob spawn eggs | `spawn:*_spawn_egg` | All 27 creative spawn eggs. |
| Mob buckets | `spawn:*_bucket` | All 12 aquatic/critter buckets. |

Items, blocks, foods, and relics (203 items):

| Group | IDs | Notes |
| --- | --- | --- |
| Items (1) | `spawn:{algal_reefstone,algal_reefstone_slab,algal_reefstone_stairs,algal_reefstone_wall,algal_sand,angler_fish,ant_farm,ant_mound,ant_pupa,anthill,barnacle,barnacle_cluster,big_sea_pickle,big_snail_shell,blasted_sand,blasted_sandstone}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (2) | `spawn:{blasted_sandstone_slab,blasted_sandstone_stairs,blasted_sandstone_wall,blue_footed_boots,bluefish,bluefish_roll,bluefish_slice,booby_egg,booby_egg_shard,broad_grass,canned_herring,captured_octopus,casting_net,chiseled_blasted_sandstone,clam,clam_case_purple}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (3) | `spawn:{clam_case_red,clam_case_white,clam_case_yellow,clam_chowder,coastal_crab_claw,cooked_bluefish,cooked_bluefish_slice,cooked_clam,cooked_dodo,cooked_herring,cooked_herring_slice,cooked_tuna_chunk,cooked_tuna_slice,crab_boil,crab_boil_block,cracked_rotten_planks}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (4) | `spawn:{crown_pottery_sherd,cut_blasted_sandstone,cut_blasted_sandstone_slab,dangling_date_leaves,date_bunch,date_button,date_chest_raft,date_cookie,date_door,date_fence,date_fence_gate,date_hanging_sign,date_leaves,date_log,date_planks,date_pressure_plate}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (5) | `spawn:{date_raft,date_seed,date_sign,date_slab,date_stairs,date_trapdoor,dates,dead_heart_coral,dead_heart_coral_block,dead_heart_coral_fan,dead_reed_coral,dead_reed_coral_block,dead_reed_coral_fan,dead_sea_star,dead_sea_urchin,dead_spike_coral}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (6) | `spawn:{dead_spike_coral_block,dead_spike_coral_fan,dead_thorn_coral,dead_thorn_coral_block,dead_thorn_coral_fan,dead_wax_coral,dead_wax_coral_block,dead_wax_coral_fan,dodo,dodo_translator,dried_hamster,escargot,fall_dragon_reeds,fallen_leaves,fly_bottle,ghostly_mucus_block}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (7) | `spawn:{hamster_wheel,hazy_algae_block,heart_coral,heart_coral_block,heart_coral_fan,heart_of_the_sun,heliostone,heliostone_slab,heliostone_stairs,heliostone_wall,herring,herring_roll,herring_slice,iguana_egg,item_in_a_bottle,magmatic_splatter}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (8) | `spawn:{marine_iguana_egg,moonstone,moray_crevice,mucus,mucus_block,music_disc_barbaric,music_disc_dally,music_disc_jammed,music_disc_rain,music_disc_rot,music_disc_water_horse,octoduct,pigment_shifter,potted_sweet_berries,red_algae,red_algae_block}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (9) | `spawn:{red_algae_carpet,reed_coral,reed_coral_block,reed_coral_fan,reefstone,reefstone_slab,reefstone_stairs,reefstone_tile_slab,reefstone_tile_stairs,reefstone_tile_wall,reefstone_tiles,reefstone_wall,roasted_sunflower_seeds,rotten_boat,rotten_button,rotten_chest_boat}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (10) | `spawn:{rotten_door,rotten_fence,rotten_fence_gate,rotten_hanging_sign,rotten_log,rotten_log_anthill,rotten_planks,rotten_pressure_plate,rotten_sign,rotten_slab,rotten_stairs,rotten_trapdoor,rotten_wood,school_pottery_sherd,sea_bunny,sea_star}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (11) | `spawn:{sea_urchin,shell_fragments,shell_pottery_sherd,short_windswept_grass,smooth_blasted_sandstone,smooth_blasted_sandstone_slab,smooth_blasted_sandstone_stairs,snail_eggs,snail_shell,snail_shell_tile_slab,snail_shell_tile_stairs,snail_shell_tiles,spade_pottery_sherd,spawn,spawn_eggs,spike_coral}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (12) | `spawn:{spike_coral_block,spike_coral_fan,spring_dragon_reeds,steamed_clams,stripped_date_log,stripped_rotten_log,stripped_rotten_wood,summer_dragon_reeds,sunflower,sunflower_seeds,sunstone,suspicious_stick,tall_windswept_grass,thorn_coral,thorn_coral_block,thorn_coral_fan}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |
| Items (13) | `spawn:{tropical_wildflowers,tuna_chunk,tuna_roll,tuna_sandwich,tuna_slice,unstable_heliostone,wax_coral,wax_coral_block,wax_coral_fan,winter_dragon_reeds,zombified_flower}` | Full details in `spawn-mod.tsv`; includes `booby_egg` (60 food/recipe uses), `crab_boil`, `dodo_translator`, `heart_of_the_sun`, `ant_mound`, `tall_windswept_grass`, `fly_bottle`, `item_in_a_bottle`. |

## Integrations

- **Dependencies:** `teallib`.
- **Direct mixin compat:** Create (`OrientedContraptionEntityMixin`), Nature's Compass (`BiomeSearchWorkerMixin`), Structurify (`StructureCheckerMixin`).
- **Pack datapacks:** `lead-leylines-load-fixes` disables `spawn:add_clam`; `lead-leylines-orphan-loot` empties `spawn:archaeology/anthill`.
- **Cristel Lib:** Generates toggle/placement configs for all 8 structures (`dodo_island` missing placement entry).

## Needs a runtime test

- Confirm Spawn's `OverworldBiomeBuilderMixin` + `MultiNoiseBiomeSourceMixin` interact cleanly with [kryzenth](kryzenth.md)'s `rare_overlay` world preset override (`normal.json`).
- Verify `spawn:dodo_island` generates cleanly without a `structure_placement_config.json5` entry.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/spawn-mod/main/com/ninni/spawn/`: `mixin/{ChunkGenerator,ChestBlockEntity,JukeboxBlockEntity,LocateCommand,MinecraftServer,MultiNoiseBiomeSource,NaturalSpawner,NoiseGeneratorSettings,OverworldBiomeBuilder,VanillaRegistries}Mixin.java`, `compat/{create,naturescompass,structurify}/mixin/*.java`.
- Pack overrides: `pack/global_packs/required_data/lead-leylines-load-fixes/data/spawn/neoforge/biome_modifier/add_clam.json`, `pack/global_packs/required_data/lead-leylines-orphan-loot/data/spawn/loot_table/archaeology/anthill.json`.
- Configs: `.cache/mod-reference/server-config/spawn-server.toml`, `.cache/mod-reference/server-config/cristellib/spawn/*.json5`.
- Runtime data: `docs/mods/reference/data/spawn-mod.tsv`.
