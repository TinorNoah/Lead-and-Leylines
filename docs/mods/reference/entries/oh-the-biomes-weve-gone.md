+++
path = "mods/oh-the-biomes-weve-gone.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Oh The Biomes We've Gone

Oh The Biomes We've Gone (`biomeswevegone`, `Oh-The-Biomes-Weve-Gone-NeoForge-2.6.4.jar`, `both` sides, All Rights Reserved, authors `Joseph T. McQuigg (JT122406)`, `AOCAWOL`, `YaBoiChips`, `Corgi Taco`) adds **55** runtime biomes, **18** structures, **4** mobs (+ **2** misc entities), **1** villager profession (`forager`), **169** technical/non-item blocks, and **934** items (`7` empty-obtain rows: `bwg_logo`, `lush_farmland`, `sandy_farmland`, `man_o_war_bucket`, and 3 spawn eggs). Total: **1,183** runtime rows.

Required dependencies: `neoforge` `[21.1.173,)`, `minecraft` `[1.21.1,)`, `terrablender` `[4.1.0.0,)`, `corgilib` `[5.0.0.2,)`, `ohthetreesyoullgrow` `[5.3.5,)`, `geckolib` `[4.6,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack datapacks touching OTBWG:**
  - `pack/global_packs/required_data/lead-leylines-compat-recipes/data/fcbwg/recipe/` (**165** consolidated Farmer's Cutting recipes).
  - `pack/global_packs/required_data/lead-leylines-load-fixes/data/agritechevolved/recipe/planter/crop/biomeswevegone/` (`japanses_orchid.json`, `pale_pumkin_seeds.json`) and `eclipticseasons/tags/worldgen/biome/rain/{arid,monsoonal,rainless}.json`.
- **Default configs (`.cache/mod-reference/server-config/biomeswevegone/`, no pack override):**
  - `world_generation.json`: `region_1_weight = region_2_weight = region_3_weight = 8`; all vanilla additions enabled; `biomeswevegone:eroded_borealis = false` by default (explaining 55 active runtime biomes vs 56 JSON files minus directory).
  - `trades.json`: `disableTrades = false`, `allowBWGForagerTrades = true`, `enableBWGVanillaProfessionTradeAdditions = true`, `enableBWGItemsTrades = true`.
  - `mob_spawn.json`: `man_o_war = true`, `oddion = true`. `misc.json`: Soul Fruit blindness enabled (`60` s, range `25`).
- **Stale docs flagged:** `docs/mods/worldgen.md:16` still lists `2.6.0` (installed: `2.6.4`), and `docs/mods/atm10-script-patterns.md:75`, `docs/mods/phase2-followups.md:117`, and `docs/mods/load-fixes-inventory.md:93` contain outdated notes claiming `biomeswevegone` is not installed.

## Technical behaviour

- **Common mixins (`biomeswevegone-common.mixins.json`, 4 common, 0 client):** `ChunkAccessMixin`, `EatBlockGoalMixin`, `ChunkStatusTasksMixin`, `SurfaceSystemMixin`.
- **Data footprint:** `999` loot tables, `681` `.nbt` structures, `671` advancements, `643` recipes (`+175` in `minecraft` namespace), `501` configured features, `170` placed features, `56` biome files/dir, `20` structures, `12` structure sets, `3` damage types, `3` jukebox songs, `1,169` lang keys (`67` tooltip/description/message/advancement keys).
- **Cristel Lib:** Generates `cristellib/biomeswevegone/structure_{toggle,placement}_config.json5` defaults.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Biome | `biomeswevegone:allium_shrubland` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `biomeswevegone:amaranth_grassland` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 99 spawn rows |
| Biome | `biomeswevegone:araucaria_savanna` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 99 spawn rows |
| Biome | `biomeswevegone:aspen_boreal` | temperature 0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 113 spawn rows |
| Biome | `biomeswevegone:atacama_outback` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 90 spawn rows |
| Biome | `biomeswevegone:baobab_savanna` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 99 spawn rows |
| Biome | `biomeswevegone:basalt_barrera` | temperature 0.85 in excessive_utilities:quantum_quarry, minecraft:overworld 80 spawn rows |
| Biome | `biomeswevegone:bayou` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `biomeswevegone:black_forest` | temperature 0.45 in excessive_utilities:quantum_quarry, minecraft:overworld 113 spawn rows |
| Biome | `biomeswevegone:canadian_shield` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 118 spawn rows |
| Biome | `biomeswevegone:cika_woods` | temperature 0.35 in excessive_utilities:quantum_quarry, minecraft:overworld 110 spawn rows |
| Biome | `biomeswevegone:coconino_meadow` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `biomeswevegone:coniferous_forest` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 113 spawn rows |
| Biome | `biomeswevegone:crag_gardens` | temperature 0.95 in excessive_utilities:quantum_quarry, minecraft:overworld 110 spawn rows |
| Biome | `biomeswevegone:crimson_tundra` | temperature 0.75 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `biomeswevegone:cypress_swamplands` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `biomeswevegone:cypress_wetlands` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `biomeswevegone:dacite_ridges` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 110 spawn rows |
| Biome | `biomeswevegone:dacite_shore` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 83 spawn rows |
| Biome | `biomeswevegone:dead_sea` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 80 spawn rows |
| Biome | `biomeswevegone:ebony_woods` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 97 spawn rows |
| Biome | `biomeswevegone:enchanted_tangle` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 125 spawn rows |
| Biome | `biomeswevegone:eroded_borealis` | temperature -0.5 in excessive_utilities:quantum_quarry 124 spawn rows |
| Biome | `biomeswevegone:firecracker_chaparral` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 94 spawn rows |
| Biome | `biomeswevegone:forgotten_forest` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `biomeswevegone:fragment_jungle` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 102 spawn rows |
| Biome | `biomeswevegone:frosted_coniferous_forest` | temperature -0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 113 spawn rows |
| Biome | `biomeswevegone:frosted_taiga` | temperature -0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `biomeswevegone:howling_peaks` | temperature -0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 133 spawn rows |
| Biome | `biomeswevegone:ironwood_gour` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 91 spawn rows |
| Biome | `biomeswevegone:jacaranda_jungle` | temperature 0.95 in excessive_utilities:quantum_quarry, minecraft:overworld 99 spawn rows |
| Biome | `biomeswevegone:lush_stacks` | temperature 1 in excessive_utilities:quantum_quarry, minecraft:overworld 92 spawn rows |
| Biome | `biomeswevegone:maple_taiga` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 97 spawn rows |
| Biome | `biomeswevegone:mojave_desert` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 87 spawn rows |
| Biome | `biomeswevegone:orchard` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 114 spawn rows |
| Biome | `biomeswevegone:overgrowth_woodlands` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 113 spawn rows |
| Biome | `biomeswevegone:pale_bog` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 89 spawn rows |
| Biome | `biomeswevegone:prairie` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 108 spawn rows |
| Biome | `biomeswevegone:pumpkin_valley` | temperature 0.35 in excessive_utilities:quantum_quarry, minecraft:overworld 94 spawn rows |
| Biome | `biomeswevegone:rainbow_beach` | temperature 0.85 in excessive_utilities:quantum_quarry, minecraft:overworld 80 spawn rows |
| Biome | `biomeswevegone:red_rock_peaks` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 98 spawn rows |
| Biome | `biomeswevegone:red_rock_valley` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 91 spawn rows |
| Biome | `biomeswevegone:redwood_thicket` | temperature 0.9 in excessive_utilities:quantum_quarry, minecraft:overworld 113 spawn rows |
| Biome | `biomeswevegone:rose_fields` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `biomeswevegone:rugged_badlands` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 85 spawn rows |
| Biome | `biomeswevegone:sakura_grove` | temperature 0.7 in excessive_utilities:quantum_quarry, minecraft:overworld 112 spawn rows |
| Biome | `biomeswevegone:shattered_glacier` | temperature -0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 91 spawn rows |
| Biome | `biomeswevegone:sierra_badlands` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 84 spawn rows |
| Biome | `biomeswevegone:skyris_vale` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 106 spawn rows |
| Biome | `biomeswevegone:temperate_grove` | temperature 0.75 in excessive_utilities:quantum_quarry, minecraft:overworld 92 spawn rows |
| Biome | `biomeswevegone:tropical_rainforest` | temperature 0.95 in excessive_utilities:quantum_quarry, minecraft:overworld 103 spawn rows |
| Biome | `biomeswevegone:weeping_witch_forest` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 117 spawn rows |
| Biome | `biomeswevegone:white_mangrove_marshes` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `biomeswevegone:windswept_desert` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 91 spawn rows |
| Biome | `biomeswevegone:zelkova_forest` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 111 spawn rows |
| Structure | `biomeswevegone:abandoned_prairie_house` | minecraft:jigsaw, surface_structures biomeswevegone:prairie_houses spacing 50/40; 1 biomes: biomeswevegone:prairie |
| Structure | `biomeswevegone:aspen_manor_1` | minecraft:jigsaw, surface_structures biomeswevegone:aspen_manors spacing 100/70; 1 biomes: biomeswevegone:aspen_boreal |
| Structure | `biomeswevegone:aspen_manor_2` | minecraft:jigsaw, surface_structures biomeswevegone:aspen_manors spacing 100/70; 1 biomes: biomeswevegone:aspen_boreal |
| Structure | `biomeswevegone:bog_trial` | minecraft:jigsaw, surface_structures biomeswevegone:bog_trial spacing 80/60; 1 biomes: biomeswevegone:pale_bog |
| Structure | `biomeswevegone:dripstone_arch` | biomeswevegone:arch, raw_generation biomeswevegone:dripstone_arches spacing 16/4; 1 biomes: biomeswevegone:dead_sea |
| Structure | `biomeswevegone:ironwood_gour_plateau` | biomeswevegone:overhang_plateau, raw_generation biomeswevegone:ironwood_gour_plateau spacing 8/2; 1 biomes: biomeswevegone:ironwood_gour |
| Structure | `biomeswevegone:large_cold_lake` | biomeswevegone:large_lake, raw_generation biomeswevegone:large_cold_lake spacing 64/16; 3 biomes: biomeswevegone:crimson_tundra, biomeswevegone:maple_taiga, biomeswevegone:overgrowth_woodlands |
| Structure | `biomeswevegone:lush_arch` | biomeswevegone:arch, raw_generation biomeswevegone:lush_arch spacing 16/4; 1 biomes: biomeswevegone:lush_stacks |
| Structure | `biomeswevegone:prairie_house` | minecraft:jigsaw, surface_structures biomeswevegone:prairie_houses spacing 50/40; 1 biomes: biomeswevegone:prairie |
| Structure | `biomeswevegone:red_rock_arch` | biomeswevegone:arch, raw_generation biomeswevegone:red_rock_arches spacing 32/8; 2 biomes: biomeswevegone:red_rock_peaks, biomeswevegone:red_rock_valley |
| Structure | `biomeswevegone:rugged_fossil` | minecraft:jigsaw, surface_structures biomeswevegone:rugged_fossils spacing 16/12; 1 biomes: biomeswevegone:rugged_badlands |
| Structure | `biomeswevegone:sharpened_rock` | biomeswevegone:sharpened_rock, raw_generation biomeswevegone:sharpened_rocks spacing 24/6; 1 biomes: biomeswevegone:rugged_badlands |
| Structure | `biomeswevegone:village/forgotten` | minecraft:jigsaw, surface_structures biomeswevegone:villages spacing 68/16; 1 biomes: biomeswevegone:forgotten_forest |
| Structure | `biomeswevegone:village/pumpkin_patch` | minecraft:jigsaw, surface_structures biomeswevegone:villages spacing 68/16; 2 biomes: biomeswevegone:cika_woods, biomeswevegone:pumpkin_valley |
| Structure | `biomeswevegone:village/red_rock` | minecraft:jigsaw, surface_structures biomeswevegone:villages spacing 68/16; 1 biomes: biomeswevegone:red_rock_valley |
| Structure | `biomeswevegone:village/salem` | minecraft:jigsaw, surface_structures biomeswevegone:villages spacing 68/16; 1 biomes: biomeswevegone:weeping_witch_forest |
| Structure | `biomeswevegone:village/skyris` | minecraft:jigsaw, surface_structures biomeswevegone:villages spacing 68/16; 1 biomes: biomeswevegone:skyris_vale |
| Structure | `biomeswevegone:village/swamp` | minecraft:jigsaw, surface_structures biomeswevegone:villages spacing 68/16; 2 biomes: biomeswevegone:cypress_swamplands, biomeswevegone:cypress_wetlands |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entity | `biomeswevegone:man_o_war` | water_creature, health 10, damage 3; spawns in 1 biomes: biomeswevegone:lush_stacks |
| Entity | `biomeswevegone:oddion` | creature, health 4; spawns in 1 biomes: biomeswevegone:allium_shrubland; placed in compatstructures/compats/biomeswevegone:oddion_cage |
| Entity | `biomeswevegone:pumpkin_warden` | misc, health 10; placed in biomeswevegone:village/pumpkin_patch/wards/pumpkin_ward |
| Entity | `biomeswevegone:wreath` | misc; placed in biomeswevegone:village/pumpkin_patch/houses/pumpkin_patch_small_house_5, biomeswevegone:village/pumpkin_patch/houses/pumpkin_patch_small_house_7, biomeswevegone:village/pumpkin_patch/houses/pumpkin_patch_temple_4 (+6) |
| Misc entity | `biomeswevegone:boat` | misc |
| Misc entity | `biomeswevegone:chest_boat` | misc |
| Villager profession | `biomeswevegone:forager` |  (`allowBWGForagerTrades = true`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Block (non-item) | `biomeswevegone:apple_fruit` | hardness 0 |
| Block (non-item) | `biomeswevegone:aspen_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:aspen_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:attached_pale_pumpkin_stem` | hardness 0 |
| Block (non-item) | `biomeswevegone:baobab_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:baobab_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:blooming_aloe_vera` | hardness 0 |
| Block (non-item) | `biomeswevegone:blue_enchanted_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:blue_enchanted_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:blue_glowcane` | hardness 0 |
| Block (non-item) | `biomeswevegone:blueberry_bush` | hardness 0; recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/blueberries] |
| Block (non-item) | `biomeswevegone:cattail` | hardness 0 |
| Block (non-item) | `biomeswevegone:cika_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:cika_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:cypress_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:cypress_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:ebony_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:ebony_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:fir_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:fir_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:florus_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:florus_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:fluorescent_cattail` | hardness 0 |
| Block (non-item) | `biomeswevegone:green_apple_fruit` | hardness 0 |
| Block (non-item) | `biomeswevegone:green_enchanted_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:green_enchanted_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:green_glowcane` | hardness 0 |
| Block (non-item) | `biomeswevegone:holly_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:holly_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:ironwood_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:ironwood_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:jacaranda_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:jacaranda_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:mahogany_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:mahogany_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:maple_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:maple_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:oddion_crop` | hardness 0; recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/oddion_bulb] |
| Block (non-item) | `biomeswevegone:pale_pumpkin_stem` | hardness 0; recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/pale_pumpkin_seeds] |
| Block (non-item) | `biomeswevegone:palm_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:palm_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:pine_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:pine_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:potted_allium_flower_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_alpine_bellflower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_amaranth` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_angelica` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_araucaria_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_aspen_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_baobab_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_begonia` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_bistort` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_black_rose` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_blue_enchanted_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_blue_sage` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_blue_spruce_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_brown_birch_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_brown_oak_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_brown_zelkova_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_california_poppy` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_cika_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_crocus` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_cyan_amaranth` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_cyan_rose` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_cyan_tulip` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_cypress_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_daffodil` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_ebony_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_fairy_slipper` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_fir_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_firecracker_flower_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_golden_spined_cactus` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_green_enchanted_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_green_tulip` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_guzmania` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_holly_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_horseweed` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_hydrangea_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_incan_lily` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_indigo_jacaranda_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_indigo_jacaranda_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_iris` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_ironwood_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_jacaranda_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_jacaranda_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_kovan_flower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_lazarus_bellflower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_lollipop_flower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_magenta_amaranth` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_magenta_tulip` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_mahogany_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_maple_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_mini_cactus` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_orange_amaranth` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_orange_birch_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_orange_daisy` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_orange_oak_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_orange_spruce_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_orchard_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_osiria_rose` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_palm_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_palo_verde_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_peach_leather_flower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_pine_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_pink_allium` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_pink_allium_flower_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_pink_anemone` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_pink_daffodil` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_prickly_pear_cactus` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_protea_flower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_purple_amaranth` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_purple_sage` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_purple_tulip` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_rainbow_eucalyptus_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_red_birch_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_red_maple_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_red_oak_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_red_spruce_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_redwood_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_richea` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_rose` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_shrub` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_silver_maple_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_silver_vase_flower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_skyris_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_snowdrops` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_spirit_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_violet_leather_flower` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_allium` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_allium_flower_bush` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_anemone` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_mangrove_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_puffball` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_sage` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_white_sakura_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_willow_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_winter_cyclamen` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_winter_rose` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_winter_scilla` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_winter_succulent` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_witch_hazel_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_yellow_birch_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_yellow_daffodil` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_yellow_sakura_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_yellow_spruce_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_yellow_tulip` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_yucca_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:potted_zelkova_sapling` | hardness 0 |
| Block (non-item) | `biomeswevegone:rainbow_eucalyptus_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:rainbow_eucalyptus_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:red_glowcane` | hardness 0 |
| Block (non-item) | `biomeswevegone:redwood_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:redwood_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:sakura_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:sakura_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:skyris_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:skyris_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:spirit_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:spirit_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:white_mangrove_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:white_mangrove_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:white_puffball` | hardness 0; recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/white_puffball_spores] |
| Block (non-item) | `biomeswevegone:willow_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:willow_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:witch_hazel_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:witch_hazel_wall_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:yellow_glowcane` | hardness 0 |
| Block (non-item) | `biomeswevegone:zelkova_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `biomeswevegone:zelkova_wall_sign` | hardness 1 |
| Flora, decor & misc | `biomeswevegone:allium_flower_bush` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/allium_flower_bush (+1)]; mined biomeswevegone:allium_flower_bush, biomeswevegone:potted_allium_flower_bush |
| Flora, decor & misc | `biomeswevegone:allium_oddion_soup` | nutrition 8, saturation 16; recipe crafting_shaped×1 [biomeswevegone:allium_oddion_soup]; loot biomeswevegone:chests/village/forgotten/house |
| Flora, decor & misc | `biomeswevegone:allium_petal_block` | recipe crafting_shaped×1 [minecraft:allium_petal_block]; mined biomeswevegone:allium_petal_block |
| Food & crops | `biomeswevegone:aloe_vera` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/aloe_vera]; mined biomeswevegone:aloe_vera, biomeswevegone:blooming_aloe_vera; loot biomeswevegone:chests/village/red_rock/cleric, biomeswevegone:chests/village/red_rock/house |
| Food & crops | `biomeswevegone:aloe_vera_juice` | nutrition 3, saturation 6; recipe crafting_shapeless×1 [biomeswevegone:aloe_vera_juice]; loot biomeswevegone:chests/village/red_rock/cleric, biomeswevegone:chests/village/red_rock/house, biomeswevegone:chests/village/red_rock/market |
| Flora, decor & misc | `biomeswevegone:alpine_bellflower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/alpine_bellflower (+1)]; mined biomeswevegone:alpine_bellflower, biomeswevegone:potted_alpine_bellflower |
| Flora, decor & misc | `biomeswevegone:amaranth` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/amaranth (+1)]; mined biomeswevegone:amaranth, biomeswevegone:potted_amaranth |
| Flora, decor & misc | `biomeswevegone:angelica` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/angelica (+1)]; mined biomeswevegone:angelica, biomeswevegone:potted_angelica |
| Woodsets, boats & foliage | `biomeswevegone:araucaria_leaves` | mined biomeswevegone:araucaria_leaves; loot botanytrees:tree_drops/biomeswevegone/araucaria |
| Woodsets, boats & foliage | `biomeswevegone:araucaria_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/araucaria]; mined biomeswevegone:araucaria_leaves, biomeswevegone:araucaria_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/araucaria |
| Woodsets, boats & foliage | `biomeswevegone:aspen_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/aspen (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:aspen_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:aspen_bookshelf]; mined biomeswevegone:aspen_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:aspen_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:aspen_button (+1)]; mined biomeswevegone:aspen_button |
| Woodsets, boats & foliage | `biomeswevegone:aspen_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:aspen_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:aspen_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:aspen_crafting_table]; mined biomeswevegone:aspen_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:aspen_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_door (+1)]; mined biomeswevegone:aspen_door |
| Woodsets, boats & foliage | `biomeswevegone:aspen_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_fence (+1)]; mined biomeswevegone:aspen_fence |
| Woodsets, boats & foliage | `biomeswevegone:aspen_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_fence_gate (+1)]; mined biomeswevegone:aspen_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:aspen_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:aspen_hanging_sign]; mined biomeswevegone:aspen_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:aspen_leaves` | mined biomeswevegone:aspen_leaves; loot botanytrees:tree_drops/biomeswevegone/aspen |
| Woodsets, boats & foliage | `biomeswevegone:aspen_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/aspen]; mined biomeswevegone:aspen_log; loot botanytrees:tree_drops/biomeswevegone/aspen |
| Woodsets, boats & foliage | `biomeswevegone:aspen_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/aspen (+20)]; mined biomeswevegone:aspen_planks |
| Woodsets, boats & foliage | `biomeswevegone:aspen_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_pressure_plate (+1)]; mined biomeswevegone:aspen_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:aspen_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/aspen]; mined biomeswevegone:aspen_leaves, biomeswevegone:aspen_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/aspen |
| Woodsets, boats & foliage | `biomeswevegone:aspen_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_sign (+1)]; mined biomeswevegone:aspen_sign |
| Woodsets, boats & foliage | `biomeswevegone:aspen_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_slab (+1)]; mined biomeswevegone:aspen_slab |
| Woodsets, boats & foliage | `biomeswevegone:aspen_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_stairs (+1)]; mined biomeswevegone:aspen_stairs |
| Woodsets, boats & foliage | `biomeswevegone:aspen_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:aspen_trapdoor (+1)]; mined biomeswevegone:aspen_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:aspen_wood` | recipe crafting_shaped×1 [biomeswevegone:aspen_wood]; mined biomeswevegone:aspen_wood |
| Woodsets, boats & foliage | `biomeswevegone:baobab_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/baobab (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:baobab_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:baobab_bookshelf]; mined biomeswevegone:baobab_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:baobab_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:baobab_button (+1)]; mined biomeswevegone:baobab_button |
| Woodsets, boats & foliage | `biomeswevegone:baobab_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:baobab_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:baobab_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:baobab_crafting_table]; mined biomeswevegone:baobab_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:baobab_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_door (+1)]; mined biomeswevegone:baobab_door |
| Woodsets, boats & foliage | `biomeswevegone:baobab_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_fence (+1)]; mined biomeswevegone:baobab_fence |
| Woodsets, boats & foliage | `biomeswevegone:baobab_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_fence_gate (+1)]; mined biomeswevegone:baobab_fence_gate |
| Food & crops | `biomeswevegone:baobab_fruit` | nutrition 2, saturation 1.4; recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/baobab]; mined biomeswevegone:baobab_fruit, biomeswevegone:ripe_baobab_leaves; loot botanytrees:tree_drops/biomeswevegone/baobab |
| Woodsets, boats & foliage | `biomeswevegone:baobab_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:baobab_hanging_sign]; mined biomeswevegone:baobab_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:baobab_leaves` | mined biomeswevegone:baobab_leaves; loot botanytrees:tree_drops/biomeswevegone/baobab |
| Woodsets, boats & foliage | `biomeswevegone:baobab_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/baobab]; mined biomeswevegone:baobab_log; loot botanytrees:tree_drops/biomeswevegone/baobab |
| Woodsets, boats & foliage | `biomeswevegone:baobab_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/baobab (+20)]; mined biomeswevegone:baobab_planks |
| Woodsets, boats & foliage | `biomeswevegone:baobab_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_pressure_plate (+1)]; mined biomeswevegone:baobab_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:baobab_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/baobab]; mined biomeswevegone:baobab_leaves, biomeswevegone:baobab_sapling (+3); loot botanytrees:tree_drops/biomeswevegone/baobab |
| Woodsets, boats & foliage | `biomeswevegone:baobab_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_sign (+1)]; mined biomeswevegone:baobab_sign |
| Woodsets, boats & foliage | `biomeswevegone:baobab_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_slab (+1)]; mined biomeswevegone:baobab_slab |
| Woodsets, boats & foliage | `biomeswevegone:baobab_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_stairs (+1)]; mined biomeswevegone:baobab_stairs |
| Woodsets, boats & foliage | `biomeswevegone:baobab_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:baobab_trapdoor (+1)]; mined biomeswevegone:baobab_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:baobab_wood` | recipe crafting_shaped×1 [biomeswevegone:baobab_wood]; mined biomeswevegone:baobab_wood |
| Flora, decor & misc | `biomeswevegone:barrel_cactus` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/barrel_cactus]; mined biomeswevegone:barrel_cactus |
| Flora, decor & misc | `biomeswevegone:beach_grass` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/beach_grass]; mined biomeswevegone:beach_grass, biomeswevegone:tall_beach_grass; loot botanypots:botanypots/biomeswevegone/crop/tall_beach_grass |
| Flora, decor & misc | `biomeswevegone:begonia` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/begonia (+1)]; mined biomeswevegone:begonia, biomeswevegone:potted_begonia |
| Flora, decor & misc | `biomeswevegone:bistort` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/bistort (+1)]; mined biomeswevegone:bistort, biomeswevegone:potted_bistort |
| Flora, decor & misc | `biomeswevegone:black_ice` | recipe crafting_shaped×1 [biomeswevegone:black_ice]; mined biomeswevegone:black_ice |
| Flora, decor & misc | `biomeswevegone:black_rose` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/black_rose (+1)]; mined biomeswevegone:black_rose, biomeswevegone:potted_black_rose |
| Stone, sand & terrain blocks | `biomeswevegone:black_sand` | recipe crafting_shaped×1, create:milling×2, mekanism:crushing×1 [biomeswevegone:black_sand (+3)]; mined biomeswevegone:black_sand |
| Stone, sand & terrain blocks | `biomeswevegone:black_sandstone` | recipe crafting_shaped×1 [biomeswevegone:black_sandstone]; mined biomeswevegone:black_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:black_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:black_sandstone_slab (+1)]; mined biomeswevegone:black_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:black_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:black_sandstone_stairs (+1)]; mined biomeswevegone:black_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:black_sandstone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:black_sandstone_wall (+1)]; mined biomeswevegone:black_sandstone_wall |
| Flora, decor & misc | `biomeswevegone:blooming_oddion` | nutrition 9, saturation 21.6; recipe crafting_shaped×1 [biomeswevegone:blooming_oddion] |
| Woodsets, boats & foliage | `biomeswevegone:blooming_witch_hazel_leaves` | mined biomeswevegone:blooming_witch_hazel_leaves |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/blue_enchanted (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:blue_enchanted_bookshelf]; mined biomeswevegone:blue_enchanted_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:blue_enchanted_button (+1)]; mined biomeswevegone:blue_enchanted_button |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:blue_enchanted_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:blue_enchanted_crafting_table]; mined biomeswevegone:blue_enchanted_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_door (+1)]; mined biomeswevegone:blue_enchanted_door |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_fence (+1)]; mined biomeswevegone:blue_enchanted_fence |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_fence_gate (+1)]; mined biomeswevegone:blue_enchanted_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:blue_enchanted_hanging_sign]; mined biomeswevegone:blue_enchanted_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_leaves` | mined biomeswevegone:blue_enchanted_leaves; loot botanytrees:tree_drops/biomeswevegone/blue_enchanted |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/blue_enchanted]; mined biomeswevegone:blue_enchanted_log; loot botanytrees:tree_drops/biomeswevegone/blue_enchanted |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/blue_enchanted (+20)]; mined biomeswevegone:blue_enchanted_planks |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_pressure_plate (+1)]; mined biomeswevegone:blue_enchanted_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/blue_enchanted]; mined biomeswevegone:blue_enchanted_leaves, biomeswevegone:blue_enchanted_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/blue_enchanted |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_sign (+1)]; mined biomeswevegone:blue_enchanted_sign |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_slab (+1)]; mined biomeswevegone:blue_enchanted_slab |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_stairs (+1)]; mined biomeswevegone:blue_enchanted_stairs |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:blue_enchanted_trapdoor (+1)]; mined biomeswevegone:blue_enchanted_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:blue_enchanted_wood` | recipe crafting_shaped×1 [biomeswevegone:blue_enchanted_wood]; mined biomeswevegone:blue_enchanted_wood |
| Flora, decor & misc | `biomeswevegone:blue_glow_bottle` | recipe crafting_shapeless×1 [biomeswevegone:blue_glow_bottle]; mined biomeswevegone:blue_glow_bottle |
| Flora, decor & misc | `biomeswevegone:blue_glowcane_powder` | recipe crafting_shapeless×1, create:milling×1 [biomeswevegone:blue_glowcane_powder (+1)] |
| Flora, decor & misc | `biomeswevegone:blue_glowcane_shoot` | recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/blue_glowcane_shoot]; mined biomeswevegone:blue_glowcane; loot biomeswevegone:chests/village/swamp/forager |
| Flora, decor & misc | `biomeswevegone:blue_rose_bush` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/blue_rose_bush (+1)]; mined biomeswevegone:blue_rose_bush |
| Flora, decor & misc | `biomeswevegone:blue_sage` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/blue_sage (+1)]; mined biomeswevegone:blue_sage, biomeswevegone:potted_blue_sage |
| Stone, sand & terrain blocks | `biomeswevegone:blue_sand` | recipe crafting_shaped×1, create:milling×2, mekanism:crushing×1 [biomeswevegone:blue_sand (+3)]; mined biomeswevegone:blue_sand |
| Stone, sand & terrain blocks | `biomeswevegone:blue_sandstone` | recipe crafting_shaped×1 [biomeswevegone:blue_sandstone]; mined biomeswevegone:blue_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:blue_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:blue_sandstone_slab (+1)]; mined biomeswevegone:blue_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:blue_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:blue_sandstone_stairs (+1)]; mined biomeswevegone:blue_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:blue_sandstone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:blue_sandstone_wall (+1)]; mined biomeswevegone:blue_sandstone_wall |
| Woodsets, boats & foliage | `biomeswevegone:blue_spruce_leaves` | mined biomeswevegone:blue_spruce_leaves; loot botanytrees:tree_drops/biomeswevegone/blue_spruce |
| Woodsets, boats & foliage | `biomeswevegone:blue_spruce_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/blue_spruce]; mined biomeswevegone:blue_spruce_leaves, biomeswevegone:blue_spruce_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/blue_spruce |
| Food & crops | `biomeswevegone:blueberries` | nutrition 2, saturation 0.4; recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/blueberries]; mined biomeswevegone:blueberry_bush |
| Food & crops | `biomeswevegone:blueberry_pie` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [biomeswevegone:blueberry_pie] |
| Flora, decor & misc | `biomeswevegone:borealis_ice` | mined biomeswevegone:borealis_ice |
| Woodsets, boats & foliage | `biomeswevegone:brown_birch_leaves` | mined biomeswevegone:brown_birch_leaves; loot botanytrees:tree_drops/biomeswevegone/brown_birch |
| Woodsets, boats & foliage | `biomeswevegone:brown_birch_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/brown_birch]; mined biomeswevegone:brown_birch_leaves, biomeswevegone:brown_birch_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/brown_birch |
| Flora, decor & misc | `biomeswevegone:brown_mushroom_stem` | mined biomeswevegone:brown_mushroom_stem |
| Woodsets, boats & foliage | `biomeswevegone:brown_oak_leaves` | mined biomeswevegone:brown_oak_leaves; loot botanytrees:tree_drops/biomeswevegone/brown_oak |
| Woodsets, boats & foliage | `biomeswevegone:brown_oak_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/brown_oak]; mined biomeswevegone:brown_oak_leaves, biomeswevegone:brown_oak_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/brown_oak |
| Woodsets, boats & foliage | `biomeswevegone:brown_zelkova_leaves` | mined biomeswevegone:brown_zelkova_leaves; loot botanytrees:tree_drops/biomeswevegone/brown_zelkova |
| Woodsets, boats & foliage | `biomeswevegone:brown_zelkova_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/brown_zelkova]; mined biomeswevegone:brown_zelkova_leaves, biomeswevegone:brown_zelkova_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/brown_zelkova |
| Special, buckets & spawn eggs | `biomeswevegone:bwg_logo` | Internal mod logo/icon item (no survival recipe/loot). |
| Flora, decor & misc | `biomeswevegone:california_poppy` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/california_poppy (+1)]; mined biomeswevegone:california_poppy, biomeswevegone:potted_california_poppy |
| Flora, decor & misc | `biomeswevegone:carved_barrel_cactus` | mined biomeswevegone:carved_barrel_cactus |
| Flora, decor & misc | `biomeswevegone:carved_pale_pumpkin` | mined biomeswevegone:carved_pale_pumpkin |
| Flora, decor & misc | `biomeswevegone:cattail_sprout` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/cattail_sprout]; mined biomeswevegone:cattail, biomeswevegone:cattail_sprout; loot biomeswevegone:chests/village/red_rock/house, biomeswevegone:chests/village/red_rock/market, biomeswevegone:chests/village/swamp/house |
| Flora, decor & misc | `biomeswevegone:cattail_thatch` | recipe crafting_shaped×1 [biomeswevegone:cattail_thatch]; mined biomeswevegone:cattail_thatch; loot biomeswevegone:chests/village/red_rock/house, biomeswevegone:chests/village/red_rock/market |
| Flora, decor & misc | `biomeswevegone:cattail_thatch_carpet` | recipe crafting_shaped×1 [biomeswevegone:cattail_thatch_carpet]; mined biomeswevegone:cattail_thatch_carpet; loot spectrum:chests/city_below/picnic_basket |
| Woodsets, boats & foliage | `biomeswevegone:cattail_thatch_slab` | recipe crafting_shaped×1 [biomeswevegone:cattail_thatch_slab]; mined biomeswevegone:cattail_thatch_slab |
| Woodsets, boats & foliage | `biomeswevegone:cattail_thatch_stairs` | recipe crafting_shaped×1 [biomeswevegone:cattail_thatch_stairs]; mined biomeswevegone:cattail_thatch_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_black_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:chiseled_black_sandstone (+1)]; mined biomeswevegone:chiseled_black_sandstone |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_blue_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:chiseled_blue_sandstone (+1)]; mined biomeswevegone:chiseled_blue_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:chiseled_dacite_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/slabs_conversion_dacite_tiles (+4)]; mined biomeswevegone:chiseled_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:chiseled_dacite_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/stairs_conversion_dacite_tiles (+4)]; mined biomeswevegone:chiseled_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_dacite_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/walls_conversion_dacite_tiles (+4)]; mined biomeswevegone:chiseled_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_dacite_bricks` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/conversion_dacite_tiles (+5)]; mined biomeswevegone:chiseled_dacite_bricks |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_pink_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:chiseled_pink_sandstone (+1)]; mined biomeswevegone:chiseled_pink_sandstone |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_purple_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:chiseled_purple_sandstone (+1)]; mined biomeswevegone:chiseled_purple_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:chiseled_red_rock_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/slabs_conversion_red_rock_tiles (+4)]; mined biomeswevegone:chiseled_red_rock_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:chiseled_red_rock_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/stairs_conversion_red_rock_tiles (+4)]; mined biomeswevegone:chiseled_red_rock_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_red_rock_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/walls_conversion_red_rock_tiles (+4)]; mined biomeswevegone:chiseled_red_rock_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_red_rock_bricks` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/conversion_red_rock_tiles (+5)]; mined biomeswevegone:chiseled_red_rock_bricks; loot biomeswevegone:chests/village/red_rock/mason |
| Woodsets, boats & foliage | `biomeswevegone:chiseled_white_dacite_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/slabs_conversion_white_dacite_tiles (+4)]; mined biomeswevegone:chiseled_white_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:chiseled_white_dacite_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/stairs_conversion_white_dacite_tiles (+4)]; mined biomeswevegone:chiseled_white_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_white_dacite_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/walls_conversion_white_dacite_tiles (+4)]; mined biomeswevegone:chiseled_white_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_white_dacite_bricks` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/conversion_white_dacite_tiles (+5)]; mined biomeswevegone:chiseled_white_dacite_bricks |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_white_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:chiseled_white_sandstone (+1)]; mined biomeswevegone:chiseled_white_sandstone |
| Stone, sand & terrain blocks | `biomeswevegone:chiseled_windswept_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:chiseled_windswept_sandstone (+1)]; mined biomeswevegone:chiseled_windswept_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cika_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/cika (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:cika_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:cika_bookshelf]; mined biomeswevegone:cika_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:cika_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:cika_button (+1)]; mined biomeswevegone:cika_button |
| Woodsets, boats & foliage | `biomeswevegone:cika_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:cika_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:cika_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:cika_crafting_table]; mined biomeswevegone:cika_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:cika_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_door (+1)]; mined biomeswevegone:cika_door |
| Woodsets, boats & foliage | `biomeswevegone:cika_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_fence (+1)]; mined biomeswevegone:cika_fence |
| Woodsets, boats & foliage | `biomeswevegone:cika_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_fence_gate (+1)]; mined biomeswevegone:cika_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:cika_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:cika_hanging_sign]; mined biomeswevegone:cika_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:cika_leaves` | mined biomeswevegone:cika_leaves; loot botanytrees:tree_drops/biomeswevegone/cika |
| Woodsets, boats & foliage | `biomeswevegone:cika_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/cika]; mined biomeswevegone:cika_log; loot botanytrees:tree_drops/biomeswevegone/cika |
| Woodsets, boats & foliage | `biomeswevegone:cika_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/cika (+20)]; mined biomeswevegone:cika_planks |
| Woodsets, boats & foliage | `biomeswevegone:cika_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_pressure_plate (+1)]; mined biomeswevegone:cika_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:cika_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/cika]; mined biomeswevegone:cika_leaves, biomeswevegone:cika_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/cika |
| Woodsets, boats & foliage | `biomeswevegone:cika_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_sign (+1)]; mined biomeswevegone:cika_sign |
| Woodsets, boats & foliage | `biomeswevegone:cika_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_slab (+1)]; mined biomeswevegone:cika_slab |
| Woodsets, boats & foliage | `biomeswevegone:cika_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_stairs (+1)]; mined biomeswevegone:cika_stairs |
| Woodsets, boats & foliage | `biomeswevegone:cika_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cika_trapdoor (+1)]; mined biomeswevegone:cika_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:cika_wood` | recipe crafting_shaped×1 [biomeswevegone:cika_wood]; mined biomeswevegone:cika_wood |
| Flora, decor & misc | `biomeswevegone:clover_patch` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/clover_patch]; mined biomeswevegone:clover_patch |
| Food & crops | `biomeswevegone:cooked_oddion_bulb` | nutrition 5, saturation 5; recipe campfire_cooking×1, smelting×1, smoking×1 [biomeswevegone:cooked_oddion_bulb_from_campfire (+2)] |
| Food & crops | `biomeswevegone:cooked_white_puffball_cap` | nutrition 3, saturation 3.6; recipe campfire_cooking×1, smelting×1, smoking×1 [biomeswevegone:cooked_white_puffball_cap (+2)] |
| Food & crops | `biomeswevegone:cooked_yucca_fruit` | nutrition 5, saturation 4; recipe campfire_cooking×1, smelting×1, smoking×1 [biomeswevegone:cooked_yucca_fruit_from_camfire (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:cracked_dacite_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/slabs_conversion_dacite_bricks (+4)]; mined biomeswevegone:cracked_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:cracked_dacite_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/stairs_conversion_dacite_bricks (+4)]; mined biomeswevegone:cracked_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_dacite_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/walls_conversion_dacite_bricks (+4)]; mined biomeswevegone:cracked_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_dacite_bricks` | recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1, smelting×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/conversion_dacite_bricks (+3)]; mined biomeswevegone:cracked_dacite_bricks |
| Woodsets, boats & foliage | `biomeswevegone:cracked_red_rock_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/slabs_conversion_red_rock_bricks (+4)]; mined biomeswevegone:cracked_red_rock_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:cracked_red_rock_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/stairs_conversion_red_rock_bricks (+4)]; mined biomeswevegone:cracked_red_rock_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_red_rock_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/walls_conversion_red_rock_bricks (+4)]; mined biomeswevegone:cracked_red_rock_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_red_rock_bricks` | recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1, smelting×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/conversion_red_rock_bricks (+3)]; mined biomeswevegone:cracked_red_rock_bricks |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_red_sand` | mined biomeswevegone:cracked_red_sand |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_sand` | mined biomeswevegone:cracked_sand |
| Woodsets, boats & foliage | `biomeswevegone:cracked_white_dacite_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/slabs_conversion_white_dacite_bricks (+4)]; mined biomeswevegone:cracked_white_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:cracked_white_dacite_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/stairs_conversion_white_dacite_bricks (+4)]; mined biomeswevegone:cracked_white_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_white_dacite_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/walls_conversion_white_dacite_bricks (+4)]; mined biomeswevegone:cracked_white_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:cracked_white_dacite_bricks` | recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1, smelting×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/conversion_white_dacite_bricks (+3)]; mined biomeswevegone:cracked_white_dacite_bricks |
| Flora, decor & misc | `biomeswevegone:crocus` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/crocus (+1)]; mined biomeswevegone:crocus, biomeswevegone:potted_crocus |
| Stone, sand & terrain blocks | `biomeswevegone:cut_black_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:cut_black_sandstone (+1)]; mined biomeswevegone:cut_black_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cut_black_sandstone_slab` | recipe crafting_shaped×1, stonecutting×2 [biomeswevegone:cut_black_sandstone_slab (+2)]; mined biomeswevegone:cut_black_sandstone_slab |
| Stone, sand & terrain blocks | `biomeswevegone:cut_blue_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:cut_blue_sandstone (+1)]; mined biomeswevegone:cut_blue_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cut_blue_sandstone_slab` | recipe crafting_shaped×1, stonecutting×2 [biomeswevegone:cut_blue_sandstone_slab (+2)]; mined biomeswevegone:cut_blue_sandstone_slab |
| Stone, sand & terrain blocks | `biomeswevegone:cut_pink_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:cut_pink_sandstone (+1)]; mined biomeswevegone:cut_pink_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cut_pink_sandstone_slab` | recipe crafting_shaped×1, stonecutting×2 [biomeswevegone:cut_pink_sandstone_slab (+2)]; mined biomeswevegone:cut_pink_sandstone_slab |
| Stone, sand & terrain blocks | `biomeswevegone:cut_purple_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:cut_purple_sandstone (+1)]; mined biomeswevegone:cut_purple_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cut_purple_sandstone_slab` | recipe crafting_shaped×1, stonecutting×2 [biomeswevegone:cut_purple_sandstone_slab (+2)]; mined biomeswevegone:cut_purple_sandstone_slab |
| Stone, sand & terrain blocks | `biomeswevegone:cut_white_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:cut_white_sandstone (+1)]; mined biomeswevegone:cut_white_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cut_white_sandstone_slab` | recipe crafting_shaped×1, stonecutting×2 [biomeswevegone:cut_white_sandstone_slab (+2)]; mined biomeswevegone:cut_white_sandstone_slab |
| Stone, sand & terrain blocks | `biomeswevegone:cut_windswept_sandstone` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:cut_windswept_sandstone (+1)]; mined biomeswevegone:cut_windswept_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:cut_windswept_sandstone_slab` | recipe crafting_shaped×1, stonecutting×2 [biomeswevegone:cut_windswept_sandstone_slab (+2)]; mined biomeswevegone:cut_windswept_sandstone_slab |
| Flora, decor & misc | `biomeswevegone:cyan_amaranth` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/cyan_amaranth (+1)]; mined biomeswevegone:cyan_amaranth, biomeswevegone:potted_cyan_amaranth |
| Flora, decor & misc | `biomeswevegone:cyan_pitcher_plant` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/cyan_pitcher_plant (+1)]; mined biomeswevegone:cyan_pitcher_plant |
| Flora, decor & misc | `biomeswevegone:cyan_rose` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/cyan_rose (+1)]; mined biomeswevegone:cyan_rose, biomeswevegone:potted_cyan_rose |
| Flora, decor & misc | `biomeswevegone:cyan_tulip` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/cyan_tulip (+1)]; mined biomeswevegone:cyan_tulip, biomeswevegone:potted_cyan_tulip |
| Woodsets, boats & foliage | `biomeswevegone:cypress_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/cypress (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:cypress_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:cypress_bookshelf]; mined biomeswevegone:cypress_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:cypress_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:cypress_button (+1)]; mined biomeswevegone:cypress_button |
| Woodsets, boats & foliage | `biomeswevegone:cypress_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:cypress_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:cypress_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:cypress_crafting_table]; mined biomeswevegone:cypress_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:cypress_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_door (+1)]; mined biomeswevegone:cypress_door |
| Woodsets, boats & foliage | `biomeswevegone:cypress_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_fence (+1)]; mined biomeswevegone:cypress_fence |
| Woodsets, boats & foliage | `biomeswevegone:cypress_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_fence_gate (+1)]; mined biomeswevegone:cypress_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:cypress_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:cypress_hanging_sign]; mined biomeswevegone:cypress_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:cypress_leaves` | mined biomeswevegone:cypress_leaves; loot botanytrees:tree_drops/biomeswevegone/cypress |
| Woodsets, boats & foliage | `biomeswevegone:cypress_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/cypress]; mined biomeswevegone:cypress_log; loot botanytrees:tree_drops/biomeswevegone/cypress |
| Woodsets, boats & foliage | `biomeswevegone:cypress_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/cypress (+20)]; mined biomeswevegone:cypress_planks |
| Woodsets, boats & foliage | `biomeswevegone:cypress_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_pressure_plate (+1)]; mined biomeswevegone:cypress_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:cypress_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/cypress]; mined biomeswevegone:cypress_leaves, biomeswevegone:cypress_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/cypress |
| Woodsets, boats & foliage | `biomeswevegone:cypress_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_sign (+1)]; mined biomeswevegone:cypress_sign |
| Woodsets, boats & foliage | `biomeswevegone:cypress_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_slab (+1)]; mined biomeswevegone:cypress_slab |
| Woodsets, boats & foliage | `biomeswevegone:cypress_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_stairs (+1)]; mined biomeswevegone:cypress_stairs |
| Woodsets, boats & foliage | `biomeswevegone:cypress_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:cypress_trapdoor (+1)]; mined biomeswevegone:cypress_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:cypress_wood` | recipe crafting_shaped×1 [biomeswevegone:cypress_wood]; mined biomeswevegone:cypress_wood |
| Flora, decor & misc | `biomeswevegone:dacite` | recipe ars_nouveau:crush×2, mekanism:crushing×2, mekanism:enriching×1, smelting×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/conversion_cracked_dacite_bricks (+5)]; mined biomeswevegone:dacite |
| Woodsets, boats & foliage | `biomeswevegone:dacite_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/slabs_conversion_chiseled_dacite_bricks (+4)]; mined biomeswevegone:dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:dacite_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/stairs_conversion_chiseled_dacite_bricks (+4)]; mined biomeswevegone:dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:dacite_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/walls_conversion_chiseled_dacite_bricks (+4)]; mined biomeswevegone:dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:dacite_bricks` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/conversion_chiseled_dacite_bricks (+4)]; mined biomeswevegone:dacite_bricks |
| Flora, decor & misc | `biomeswevegone:dacite_cobblestone` | recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/conversion_dacite (+2)]; mined biomeswevegone:dacite, biomeswevegone:dacite_cobblestone (+2) |
| Woodsets, boats & foliage | `biomeswevegone:dacite_cobblestone_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/slabs_conversion_dacite (+4)]; mined biomeswevegone:dacite_cobblestone_slab |
| Woodsets, boats & foliage | `biomeswevegone:dacite_cobblestone_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/stairs_conversion_dacite (+4)]; mined biomeswevegone:dacite_cobblestone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:dacite_cobblestone_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/walls_conversion_dacite (+4)]; mined biomeswevegone:dacite_cobblestone_wall |
| Stone, sand & terrain blocks | `biomeswevegone:dacite_pillar` | recipe crafting_shaped×1 [biomeswevegone:dacite_pillar]; mined biomeswevegone:dacite_pillar |
| Woodsets, boats & foliage | `biomeswevegone:dacite_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/slabs_conversion_cracked_dacite_bricks (+4)]; mined biomeswevegone:dacite_slab |
| Woodsets, boats & foliage | `biomeswevegone:dacite_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/stairs_conversion_cracked_dacite_bricks (+4)]; mined biomeswevegone:dacite_stairs |
| Woodsets, boats & foliage | `biomeswevegone:dacite_tile_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/slabs_conversion_dacite_cobblestone (+4)]; mined biomeswevegone:dacite_tile_slab |
| Woodsets, boats & foliage | `biomeswevegone:dacite_tile_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/stairs_conversion_dacite_cobblestone (+4)]; mined biomeswevegone:dacite_tile_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:dacite_tile_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/walls_conversion_dacite_cobblestone (+4)]; mined biomeswevegone:dacite_tile_wall |
| Flora, decor & misc | `biomeswevegone:dacite_tiles` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/conversion_dacite_cobblestone (+4)]; mined biomeswevegone:dacite_tiles |
| Stone, sand & terrain blocks | `biomeswevegone:dacite_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/dacite/walls_conversion_cracked_dacite_bricks (+4)]; mined biomeswevegone:dacite_wall |
| Flora, decor & misc | `biomeswevegone:daffodil` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/daffodil (+1)]; mined biomeswevegone:daffodil, biomeswevegone:potted_daffodil |
| Flora, decor & misc | `biomeswevegone:delphinium` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/delphinium (+1)]; mined biomeswevegone:delphinium |
| Woodsets, boats & foliage | `biomeswevegone:ebony_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/ebony (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:ebony_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:ebony_bookshelf]; mined biomeswevegone:ebony_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:ebony_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:ebony_button (+1)]; mined biomeswevegone:ebony_button |
| Woodsets, boats & foliage | `biomeswevegone:ebony_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:ebony_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:ebony_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:ebony_crafting_table]; mined biomeswevegone:ebony_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:ebony_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_door (+1)]; mined biomeswevegone:ebony_door |
| Woodsets, boats & foliage | `biomeswevegone:ebony_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_fence (+1)]; mined biomeswevegone:ebony_fence |
| Woodsets, boats & foliage | `biomeswevegone:ebony_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_fence_gate (+1)]; mined biomeswevegone:ebony_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:ebony_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:ebony_hanging_sign]; mined biomeswevegone:ebony_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:ebony_leaves` | mined biomeswevegone:ebony_leaves; loot botanytrees:tree_drops/biomeswevegone/ebony |
| Woodsets, boats & foliage | `biomeswevegone:ebony_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/ebony]; mined biomeswevegone:ebony_log; loot botanytrees:tree_drops/biomeswevegone/ebony |
| Woodsets, boats & foliage | `biomeswevegone:ebony_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/ebony (+20)]; mined biomeswevegone:ebony_planks |
| Woodsets, boats & foliage | `biomeswevegone:ebony_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_pressure_plate (+1)]; mined biomeswevegone:ebony_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:ebony_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/ebony]; mined biomeswevegone:ebony_leaves, biomeswevegone:ebony_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/ebony |
| Woodsets, boats & foliage | `biomeswevegone:ebony_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_sign (+1)]; mined biomeswevegone:ebony_sign |
| Woodsets, boats & foliage | `biomeswevegone:ebony_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_slab (+1)]; mined biomeswevegone:ebony_slab |
| Woodsets, boats & foliage | `biomeswevegone:ebony_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_stairs (+1)]; mined biomeswevegone:ebony_stairs |
| Woodsets, boats & foliage | `biomeswevegone:ebony_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ebony_trapdoor (+1)]; mined biomeswevegone:ebony_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:ebony_wood` | recipe crafting_shaped×1 [biomeswevegone:ebony_wood]; mined biomeswevegone:ebony_wood |
| Flora, decor & misc | `biomeswevegone:fairy_slipper` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/fairy_slipper (+1)]; mined biomeswevegone:fairy_slipper, biomeswevegone:potted_fairy_slipper; loot biomeswevegone:chests/village/skyris/house |
| Woodsets, boats & foliage | `biomeswevegone:fir_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/fir (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:fir_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:fir_bookshelf]; mined biomeswevegone:fir_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:fir_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:fir_button (+1)]; mined biomeswevegone:fir_button |
| Woodsets, boats & foliage | `biomeswevegone:fir_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:fir_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:fir_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:fir_crafting_table]; mined biomeswevegone:fir_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:fir_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_door (+1)]; mined biomeswevegone:fir_door |
| Woodsets, boats & foliage | `biomeswevegone:fir_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_fence (+1)]; mined biomeswevegone:fir_fence |
| Woodsets, boats & foliage | `biomeswevegone:fir_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_fence_gate (+1)]; mined biomeswevegone:fir_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:fir_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:fir_hanging_sign]; mined biomeswevegone:fir_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:fir_leaves` | mined biomeswevegone:fir_leaves; loot botanytrees:tree_drops/biomeswevegone/fir |
| Woodsets, boats & foliage | `biomeswevegone:fir_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/fir]; mined biomeswevegone:fir_log; loot botanytrees:tree_drops/biomeswevegone/fir |
| Woodsets, boats & foliage | `biomeswevegone:fir_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/fir (+20)]; mined biomeswevegone:fir_planks |
| Woodsets, boats & foliage | `biomeswevegone:fir_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_pressure_plate (+1)]; mined biomeswevegone:fir_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:fir_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/fir]; mined biomeswevegone:fir_leaves, biomeswevegone:fir_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/fir |
| Woodsets, boats & foliage | `biomeswevegone:fir_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_sign (+1)]; mined biomeswevegone:fir_sign |
| Woodsets, boats & foliage | `biomeswevegone:fir_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_slab (+1)]; mined biomeswevegone:fir_slab |
| Woodsets, boats & foliage | `biomeswevegone:fir_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_stairs (+1)]; mined biomeswevegone:fir_stairs |
| Woodsets, boats & foliage | `biomeswevegone:fir_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:fir_trapdoor (+1)]; mined biomeswevegone:fir_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:fir_wood` | recipe crafting_shaped×1 [biomeswevegone:fir_wood]; mined biomeswevegone:fir_wood |
| Flora, decor & misc | `biomeswevegone:firecracker_flower_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/firecracker_flower_bush]; mined biomeswevegone:firecracker_flower_bush, biomeswevegone:potted_firecracker_flower_bush; loot biomeswevegone:chests/village/red_rock/house |
| Woodsets, boats & foliage | `biomeswevegone:firecracker_leaves` | mined biomeswevegone:firecracker_leaves |
| Woodsets, boats & foliage | `biomeswevegone:florus_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/florus (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:florus_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:florus_bookshelf]; mined biomeswevegone:florus_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:florus_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:florus_button (+1)]; mined biomeswevegone:florus_button |
| Woodsets, boats & foliage | `biomeswevegone:florus_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:florus_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:florus_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:florus_crafting_table]; mined biomeswevegone:florus_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:florus_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_door (+1)]; mined biomeswevegone:florus_door |
| Woodsets, boats & foliage | `biomeswevegone:florus_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_fence (+1)]; mined biomeswevegone:florus_fence |
| Woodsets, boats & foliage | `biomeswevegone:florus_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_fence_gate (+1)]; mined biomeswevegone:florus_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:florus_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:florus_hanging_sign]; mined biomeswevegone:florus_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:florus_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/florus (+20)]; mined biomeswevegone:florus_planks |
| Woodsets, boats & foliage | `biomeswevegone:florus_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_pressure_plate (+1)]; mined biomeswevegone:florus_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:florus_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_sign (+1)]; mined biomeswevegone:florus_sign |
| Woodsets, boats & foliage | `biomeswevegone:florus_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_slab (+1)]; mined biomeswevegone:florus_slab |
| Woodsets, boats & foliage | `biomeswevegone:florus_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_stairs (+1)]; mined biomeswevegone:florus_stairs |
| Flora, decor & misc | `biomeswevegone:florus_stem` | mined biomeswevegone:florus_stem |
| Woodsets, boats & foliage | `biomeswevegone:florus_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:florus_trapdoor (+1)]; mined biomeswevegone:florus_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:florus_wood` | recipe crafting_shaped×1 [biomeswevegone:florus_wood]; mined biomeswevegone:florus_wood |
| Flora, decor & misc | `biomeswevegone:flower_patch` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/flower_patch]; mined biomeswevegone:flower_patch |
| Woodsets, boats & foliage | `biomeswevegone:flowering_baobab_leaves` | mined biomeswevegone:flowering_baobab_leaves |
| Flora, decor & misc | `biomeswevegone:flowering_barrel_cactus` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/flowering_barrel_cactus]; mined biomeswevegone:flowering_barrel_cactus |
| Flora, decor & misc | `biomeswevegone:flowering_indigo_jacaranda_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/flowering_indigo_jacaranda_bush]; mined biomeswevegone:flowering_indigo_jacaranda_bush |
| Woodsets, boats & foliage | `biomeswevegone:flowering_indigo_jacaranda_leaves` | mined biomeswevegone:flowering_indigo_jacaranda_leaves |
| Woodsets, boats & foliage | `biomeswevegone:flowering_ironwood_leaves` | mined biomeswevegone:flowering_ironwood_leaves |
| Flora, decor & misc | `biomeswevegone:flowering_jacaranda_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/flowering_jacaranda_bush]; mined biomeswevegone:flowering_jacaranda_bush |
| Woodsets, boats & foliage | `biomeswevegone:flowering_jacaranda_leaves` | mined biomeswevegone:flowering_jacaranda_leaves |
| Woodsets, boats & foliage | `biomeswevegone:flowering_orchard_leaves` | mined biomeswevegone:flowering_orchard_leaves |
| Woodsets, boats & foliage | `biomeswevegone:flowering_palo_verde_leaves` | mined biomeswevegone:flowering_palo_verde_leaves |
| Woodsets, boats & foliage | `biomeswevegone:flowering_skyris_leaves` | mined biomeswevegone:flowering_skyris_leaves |
| Woodsets, boats & foliage | `biomeswevegone:flowering_spirit_leaves` | mined biomeswevegone:flowering_spirit_leaves |
| Flora, decor & misc | `biomeswevegone:flowering_tiny_lily_pads` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/flowering_tiny_lily_pads]; mined biomeswevegone:flowering_tiny_lily_pads |
| Woodsets, boats & foliage | `biomeswevegone:flowering_yucca_leaves` | mined biomeswevegone:flowering_yucca_leaves |
| Flora, decor & misc | `biomeswevegone:fluorescent_cattail_sprout` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/fluorescent_cattail_sprout]; mined biomeswevegone:fluorescent_cattail, biomeswevegone:fluorescent_cattail_sprout; loot biomeswevegone:chests/village/swamp/forager |
| Flora, decor & misc | `biomeswevegone:foragers_table` | recipe crafting_shaped×1 [biomeswevegone:foragers_table]; mined biomeswevegone:foragers_table |
| Flora, decor & misc | `biomeswevegone:foxglove` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/foxglove (+1)]; mined biomeswevegone:foxglove |
| Flora, decor & misc | `biomeswevegone:golden_spined_cactus` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/golden_spined_cactus]; mined biomeswevegone:golden_spined_cactus, biomeswevegone:potted_golden_spined_cactus |
| Food & crops | `biomeswevegone:green_apple` | nutrition 4, saturation 2.8; mined biomeswevegone:green_apple_fruit, biomeswevegone:green_apple_skyris_leaves; loot biomeswevegone:chests/village/skyris/house, botanytrees:tree_drops/biomeswevegone/skyris |
| Food & crops | `biomeswevegone:green_apple_pie` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [biomeswevegone:green_apple_pie] |
| Woodsets, boats & foliage | `biomeswevegone:green_apple_skyris_leaves` | mined biomeswevegone:green_apple_skyris_leaves |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/green_enchanted (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:green_enchanted_bookshelf]; mined biomeswevegone:green_enchanted_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:green_enchanted_button (+1)]; mined biomeswevegone:green_enchanted_button |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:green_enchanted_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:green_enchanted_crafting_table]; mined biomeswevegone:green_enchanted_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_door (+1)]; mined biomeswevegone:green_enchanted_door |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_fence (+1)]; mined biomeswevegone:green_enchanted_fence |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_fence_gate (+1)]; mined biomeswevegone:green_enchanted_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:green_enchanted_hanging_sign]; mined biomeswevegone:green_enchanted_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_leaves` | mined biomeswevegone:green_enchanted_leaves; loot botanytrees:tree_drops/biomeswevegone/green_enchanted |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/green_enchanted]; mined biomeswevegone:green_enchanted_log; loot botanytrees:tree_drops/biomeswevegone/green_enchanted |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/green_enchanted (+20)]; mined biomeswevegone:green_enchanted_planks |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_pressure_plate (+1)]; mined biomeswevegone:green_enchanted_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/green_enchanted]; mined biomeswevegone:green_enchanted_leaves, biomeswevegone:green_enchanted_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/green_enchanted |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_sign (+1)]; mined biomeswevegone:green_enchanted_sign |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_slab (+1)]; mined biomeswevegone:green_enchanted_slab |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_stairs (+1)]; mined biomeswevegone:green_enchanted_stairs |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:green_enchanted_trapdoor (+1)]; mined biomeswevegone:green_enchanted_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:green_enchanted_wood` | recipe crafting_shaped×1 [biomeswevegone:green_enchanted_wood]; mined biomeswevegone:green_enchanted_wood |
| Flora, decor & misc | `biomeswevegone:green_glow_bottle` | recipe crafting_shapeless×1 [biomeswevegone:green_glow_bottle]; mined biomeswevegone:green_glow_bottle |
| Flora, decor & misc | `biomeswevegone:green_glowcane_powder` | recipe crafting_shapeless×1, create:milling×1 [biomeswevegone:green_glowcane_powder (+1)] |
| Flora, decor & misc | `biomeswevegone:green_glowcane_shoot` | recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/green_glowcane_shoot]; mined biomeswevegone:green_glowcane; loot biomeswevegone:chests/village/swamp/forager |
| Flora, decor & misc | `biomeswevegone:green_mushroom` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/green_mushroom]; mined biomeswevegone:green_mushroom, biomeswevegone:green_mushroom_block; loot biomeswevegone:chests/village/pumpkin_patch/house, biomeswevegone:chests/village/salem/forager, biomeswevegone:chests/village/salem/house (+3) |
| Flora, decor & misc | `biomeswevegone:green_mushroom_block` | mined biomeswevegone:green_mushroom_block |
| Flora, decor & misc | `biomeswevegone:green_tulip` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/green_tulip (+1)]; mined biomeswevegone:green_tulip, biomeswevegone:potted_green_tulip |
| Flora, decor & misc | `biomeswevegone:guzmania` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/guzmania (+1)]; mined biomeswevegone:guzmania, biomeswevegone:potted_guzmania |
| Woodsets, boats & foliage | `biomeswevegone:holly_berry_leaves` | mined biomeswevegone:holly_berry_leaves |
| Woodsets, boats & foliage | `biomeswevegone:holly_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/holly (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:holly_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:holly_bookshelf]; mined biomeswevegone:holly_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:holly_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:holly_button (+1)]; mined biomeswevegone:holly_button |
| Woodsets, boats & foliage | `biomeswevegone:holly_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:holly_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:holly_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:holly_crafting_table]; mined biomeswevegone:holly_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:holly_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_door (+1)]; mined biomeswevegone:holly_door |
| Woodsets, boats & foliage | `biomeswevegone:holly_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_fence (+1)]; mined biomeswevegone:holly_fence |
| Woodsets, boats & foliage | `biomeswevegone:holly_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_fence_gate (+1)]; mined biomeswevegone:holly_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:holly_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:holly_hanging_sign]; mined biomeswevegone:holly_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:holly_leaves` | mined biomeswevegone:holly_leaves; loot botanytrees:tree_drops/biomeswevegone/holly |
| Woodsets, boats & foliage | `biomeswevegone:holly_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/holly]; mined biomeswevegone:holly_log; loot botanytrees:tree_drops/biomeswevegone/holly |
| Woodsets, boats & foliage | `biomeswevegone:holly_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/holly (+20)]; mined biomeswevegone:holly_planks |
| Woodsets, boats & foliage | `biomeswevegone:holly_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_pressure_plate (+1)]; mined biomeswevegone:holly_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:holly_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/holly]; mined biomeswevegone:holly_leaves, biomeswevegone:holly_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/holly |
| Woodsets, boats & foliage | `biomeswevegone:holly_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_sign (+1)]; mined biomeswevegone:holly_sign |
| Woodsets, boats & foliage | `biomeswevegone:holly_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_slab (+1)]; mined biomeswevegone:holly_slab |
| Woodsets, boats & foliage | `biomeswevegone:holly_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_stairs (+1)]; mined biomeswevegone:holly_stairs |
| Woodsets, boats & foliage | `biomeswevegone:holly_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:holly_trapdoor (+1)]; mined biomeswevegone:holly_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:holly_wood` | recipe crafting_shaped×1 [biomeswevegone:holly_wood]; mined biomeswevegone:holly_wood |
| Flora, decor & misc | `biomeswevegone:holly_wreath` | recipe crafting_shaped×1 [biomeswevegone:holly_wreath] |
| Flora, decor & misc | `biomeswevegone:horseweed` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/horseweed]; mined biomeswevegone:horseweed, biomeswevegone:potted_horseweed |
| Flora, decor & misc | `biomeswevegone:hydrangea_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/hydrangea_bush]; mined biomeswevegone:hydrangea_bush, biomeswevegone:potted_hydrangea_bush |
| Flora, decor & misc | `biomeswevegone:hydrangea_hedge` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/hydrangea_hedge]; mined biomeswevegone:hydrangea_hedge |
| Woodsets, boats & foliage | `biomeswevegone:imbued_blue_enchanted_wood` | mined biomeswevegone:imbued_blue_enchanted_wood |
| Woodsets, boats & foliage | `biomeswevegone:imbued_green_enchanted_wood` | mined biomeswevegone:imbued_green_enchanted_wood |
| Flora, decor & misc | `biomeswevegone:incan_lily` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/incan_lily (+1)]; mined biomeswevegone:incan_lily, biomeswevegone:potted_incan_lily |
| Flora, decor & misc | `biomeswevegone:indigo_jacaranda_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/indigo_jacaranda_bush]; mined biomeswevegone:indigo_jacaranda_bush, biomeswevegone:potted_indigo_jacaranda_bush |
| Woodsets, boats & foliage | `biomeswevegone:indigo_jacaranda_leaves` | mined biomeswevegone:indigo_jacaranda_leaves; loot botanytrees:tree_drops/biomeswevegone/indigo_jacaranda |
| Woodsets, boats & foliage | `biomeswevegone:indigo_jacaranda_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/indigo_jacaranda]; mined biomeswevegone:flowering_indigo_jacaranda_leaves, biomeswevegone:indigo_jacaranda_leaves (+2); loot botanytrees:tree_drops/biomeswevegone/indigo_jacaranda |
| Flora, decor & misc | `biomeswevegone:iris` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/iris (+1)]; mined biomeswevegone:iris, biomeswevegone:potted_iris |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/ironwood (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:ironwood_bookshelf]; mined biomeswevegone:ironwood_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:ironwood_button (+1)]; mined biomeswevegone:ironwood_button |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:ironwood_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:ironwood_crafting_table]; mined biomeswevegone:ironwood_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_door (+1)]; mined biomeswevegone:ironwood_door |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_fence (+1)]; mined biomeswevegone:ironwood_fence |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_fence_gate (+1)]; mined biomeswevegone:ironwood_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:ironwood_hanging_sign]; mined biomeswevegone:ironwood_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_leaves` | mined biomeswevegone:ironwood_leaves; loot botanytrees:tree_drops/biomeswevegone/ironwood |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/ironwood]; mined biomeswevegone:ironwood_log; loot botanytrees:tree_drops/biomeswevegone/ironwood |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/ironwood (+20)]; mined biomeswevegone:ironwood_planks |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_pressure_plate (+1)]; mined biomeswevegone:ironwood_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/ironwood]; mined biomeswevegone:flowering_ironwood_leaves, biomeswevegone:ironwood_leaves (+2); loot botanytrees:tree_drops/biomeswevegone/ironwood |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_sign (+1)]; mined biomeswevegone:ironwood_sign |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_slab (+1)]; mined biomeswevegone:ironwood_slab |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_stairs (+1)]; mined biomeswevegone:ironwood_stairs |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:ironwood_trapdoor (+1)]; mined biomeswevegone:ironwood_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:ironwood_wood` | recipe crafting_shaped×1 [biomeswevegone:ironwood_wood]; mined biomeswevegone:ironwood_wood |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/jacaranda (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:jacaranda_bookshelf]; mined biomeswevegone:jacaranda_bookshelf |
| Flora, decor & misc | `biomeswevegone:jacaranda_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/jacaranda_bush]; mined biomeswevegone:jacaranda_bush, biomeswevegone:potted_jacaranda_bush |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:jacaranda_button (+1)]; mined biomeswevegone:jacaranda_button |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:jacaranda_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:jacaranda_crafting_table]; mined biomeswevegone:jacaranda_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_door (+1)]; mined biomeswevegone:jacaranda_door |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_fence (+1)]; mined biomeswevegone:jacaranda_fence |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_fence_gate (+1)]; mined biomeswevegone:jacaranda_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:jacaranda_hanging_sign]; mined biomeswevegone:jacaranda_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_leaves` | mined biomeswevegone:jacaranda_leaves; loot botanytrees:tree_drops/biomeswevegone/jacaranda |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_log` | recipe agritechevolved:tree×2 [agritechevolved:planter/tree/biomeswevegone/indigo_jacaranda (+1)]; mined biomeswevegone:jacaranda_log; loot botanytrees:tree_drops/biomeswevegone/indigo_jacaranda, botanytrees:tree_drops/biomeswevegone/jacaranda |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/jacaranda (+20)]; mined biomeswevegone:jacaranda_planks |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_pressure_plate (+1)]; mined biomeswevegone:jacaranda_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/jacaranda]; mined biomeswevegone:flowering_jacaranda_leaves, biomeswevegone:jacaranda_leaves (+2); loot botanytrees:tree_drops/biomeswevegone/jacaranda |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_sign (+1)]; mined biomeswevegone:jacaranda_sign |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_slab (+1)]; mined biomeswevegone:jacaranda_slab |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_stairs (+1)]; mined biomeswevegone:jacaranda_stairs |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:jacaranda_trapdoor (+1)]; mined biomeswevegone:jacaranda_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:jacaranda_wood` | recipe crafting_shaped×1 [biomeswevegone:jacaranda_wood]; mined biomeswevegone:jacaranda_wood |
| Flora, decor & misc | `biomeswevegone:japanese_orchid` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/japanses_orchid (+1)]; mined biomeswevegone:japanese_orchid |
| Flora, decor & misc | `biomeswevegone:kovan_flower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/kovan_flower (+1)]; mined biomeswevegone:kovan_flower, biomeswevegone:potted_kovan_flower |
| Flora, decor & misc | `biomeswevegone:lazarus_bellflower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/lazarus_bellflower (+1)]; mined biomeswevegone:lazarus_bellflower, biomeswevegone:potted_lazarus_bellflower |
| Flora, decor & misc | `biomeswevegone:leaf_pile` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/leaf_pile]; mined biomeswevegone:leaf_pile |
| Flora, decor & misc | `biomeswevegone:lollipop_flower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/lollipop_flower (+1)]; mined biomeswevegone:lollipop_flower, biomeswevegone:potted_lollipop_flower |
| Flora, decor & misc | `biomeswevegone:lush_dirt` | mined biomeswevegone:lush_dirt, biomeswevegone:lush_dirt_path (+2) |
| Flora, decor & misc | `biomeswevegone:lush_dirt_path` | recipe create:pressing×2 [create:pressing/compat/biomeswevegone/lush_dirt_path (+1)] |
| Stone, sand & terrain blocks | `biomeswevegone:lush_farmland` | Tilled dirt block variant; drops dirt/lush dirt (no recipe/self-drop). |
| Flora, decor & misc | `biomeswevegone:lush_grass_block` | recipe create:filling×1 [create:filling/compat/biomeswevegone/lush_grass_block]; mined biomeswevegone:lush_grass_block |
| Flora, decor & misc | `biomeswevegone:magenta_amaranth` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/magenta_amaranth (+1)]; mined biomeswevegone:magenta_amaranth, biomeswevegone:potted_magenta_amaranth |
| Flora, decor & misc | `biomeswevegone:magenta_pitcher_plant` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/magenta_pitcher_plant (+1)]; mined biomeswevegone:magenta_pitcher_plant |
| Flora, decor & misc | `biomeswevegone:magenta_tulip` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/magenta_tulip (+1)]; mined biomeswevegone:magenta_tulip, biomeswevegone:potted_magenta_tulip |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/mahogany (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:mahogany_bookshelf]; mined biomeswevegone:mahogany_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:mahogany_button (+1)]; mined biomeswevegone:mahogany_button |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:mahogany_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:mahogany_crafting_table]; mined biomeswevegone:mahogany_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_door (+1)]; mined biomeswevegone:mahogany_door |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_fence (+1)]; mined biomeswevegone:mahogany_fence |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_fence_gate (+1)]; mined biomeswevegone:mahogany_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:mahogany_hanging_sign]; mined biomeswevegone:mahogany_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_leaves` | mined biomeswevegone:mahogany_leaves; loot botanytrees:tree_drops/biomeswevegone/mahogany |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/mahogany]; mined biomeswevegone:mahogany_log; loot botanytrees:tree_drops/biomeswevegone/mahogany |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/mahogany (+20)]; mined biomeswevegone:mahogany_planks |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_pressure_plate (+1)]; mined biomeswevegone:mahogany_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/mahogany]; mined biomeswevegone:mahogany_leaves, biomeswevegone:mahogany_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/mahogany |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_sign (+1)]; mined biomeswevegone:mahogany_sign |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_slab (+1)]; mined biomeswevegone:mahogany_slab |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_stairs (+1)]; mined biomeswevegone:mahogany_stairs |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:mahogany_trapdoor (+1)]; mined biomeswevegone:mahogany_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:mahogany_wood` | recipe crafting_shaped×1 [biomeswevegone:mahogany_wood]; mined biomeswevegone:mahogany_wood |
| Special, buckets & spawn eggs | `biomeswevegone:man_o_war_bucket` | Mob bucket obtained by scooping a `biomeswevegone:man_o_war`. |
| Special, buckets & spawn eggs | `biomeswevegone:man_o_war_spawn_egg` | Creative/admin spawn egg; no survival recipe/loot. |
| Woodsets, boats & foliage | `biomeswevegone:maple_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/maple (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:maple_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:maple_bookshelf]; mined biomeswevegone:maple_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:maple_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:maple_button (+1)]; mined biomeswevegone:maple_button |
| Woodsets, boats & foliage | `biomeswevegone:maple_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:maple_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:maple_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:maple_crafting_table]; mined biomeswevegone:maple_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:maple_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_door (+1)]; mined biomeswevegone:maple_door |
| Woodsets, boats & foliage | `biomeswevegone:maple_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_fence (+1)]; mined biomeswevegone:maple_fence |
| Woodsets, boats & foliage | `biomeswevegone:maple_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_fence_gate (+1)]; mined biomeswevegone:maple_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:maple_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:maple_hanging_sign]; mined biomeswevegone:maple_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:maple_leaves` | mined biomeswevegone:maple_leaves; loot botanytrees:tree_drops/biomeswevegone/maple |
| Woodsets, boats & foliage | `biomeswevegone:maple_log` | recipe agritechevolved:tree×3 [agritechevolved:planter/tree/biomeswevegone/maple (+2)]; mined biomeswevegone:maple_log; loot botanytrees:tree_drops/biomeswevegone/maple, botanytrees:tree_drops/biomeswevegone/red_maple, botanytrees:tree_drops/biomeswevegone/silver_maple |
| Woodsets, boats & foliage | `biomeswevegone:maple_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/maple (+20)]; mined biomeswevegone:maple_planks |
| Woodsets, boats & foliage | `biomeswevegone:maple_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_pressure_plate (+1)]; mined biomeswevegone:maple_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:maple_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/maple]; mined biomeswevegone:maple_leaves, biomeswevegone:maple_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/maple |
| Woodsets, boats & foliage | `biomeswevegone:maple_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_sign (+1)]; mined biomeswevegone:maple_sign |
| Woodsets, boats & foliage | `biomeswevegone:maple_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_slab (+1)]; mined biomeswevegone:maple_slab |
| Woodsets, boats & foliage | `biomeswevegone:maple_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_stairs (+1)]; mined biomeswevegone:maple_stairs |
| Woodsets, boats & foliage | `biomeswevegone:maple_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:maple_trapdoor (+1)]; mined biomeswevegone:maple_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:maple_wood` | recipe crafting_shaped×1 [biomeswevegone:maple_wood]; mined biomeswevegone:maple_wood |
| Flora, decor & misc | `biomeswevegone:mini_cactus` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/mini_cactus]; mined biomeswevegone:mini_cactus, biomeswevegone:potted_mini_cactus |
| Woodsets, boats & foliage | `biomeswevegone:mossy_dacite_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_dacite_brick_slab (+1)]; mined biomeswevegone:mossy_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:mossy_dacite_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_dacite_brick_stairs (+1)]; mined biomeswevegone:mossy_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_dacite_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_dacite_brick_wall (+1)]; mined biomeswevegone:mossy_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_dacite_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_dacite_bricks_from_moss_block (+1)]; mined biomeswevegone:mossy_dacite_bricks |
| Woodsets, boats & foliage | `biomeswevegone:mossy_red_rock_brick_slab` | recipe crafting_shaped×1, mekanism:metallurgic_infusing×1, stonecutting×1 [biomeswevegone:mossy_red_rock_brick_slab (+2)]; mined biomeswevegone:mossy_red_rock_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:mossy_red_rock_brick_stairs` | recipe crafting_shaped×1, mekanism:metallurgic_infusing×1, stonecutting×1 [biomeswevegone:mossy_red_rock_brick_stairs (+2)]; mined biomeswevegone:mossy_red_rock_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_red_rock_brick_wall` | recipe crafting_shaped×1, mekanism:metallurgic_infusing×1, stonecutting×1 [biomeswevegone:mossy_red_rock_brick_wall (+2)]; mined biomeswevegone:mossy_red_rock_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_red_rock_bricks` | recipe crafting_shapeless×2, mekanism:metallurgic_infusing×1 [mekanism:compat/biomeswevegone/metallurgic_infusing/red_rock/conversion_red_rock_bricks (+2)]; mined biomeswevegone:mossy_red_rock_bricks |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_stone` | recipe crafting_shapeless×2, mekanism:metallurgic_infusing×1 [mekanism:compat/biomeswevegone/metallurgic_infusing/mossy_stone/conversion_stone (+2)]; mined biomeswevegone:mossy_stone |
| Woodsets, boats & foliage | `biomeswevegone:mossy_stone_slab` | recipe crafting_shaped×1, mekanism:metallurgic_infusing×1, stonecutting×1 [biomeswevegone:mossy_stone_slab (+2)]; mined biomeswevegone:mossy_stone_slab |
| Woodsets, boats & foliage | `biomeswevegone:mossy_stone_stairs` | recipe crafting_shaped×1, mekanism:metallurgic_infusing×1, stonecutting×1 [biomeswevegone:mossy_stone_stairs (+2)]; mined biomeswevegone:mossy_stone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_stone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_stone_wall (+1)]; mined biomeswevegone:mossy_stone_wall |
| Woodsets, boats & foliage | `biomeswevegone:mossy_white_dacite_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_white_dacite_brick_slab (+1)]; mined biomeswevegone:mossy_white_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:mossy_white_dacite_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_white_dacite_brick_stairs (+1)]; mined biomeswevegone:mossy_white_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_white_dacite_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:mossy_white_dacite_brick_wall (+1)]; mined biomeswevegone:mossy_white_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:mossy_white_dacite_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_white_dacite_bricks_from_moss_block (+1)]; mined biomeswevegone:mossy_white_dacite_bricks |
| Flora, decor & misc | `biomeswevegone:mushroom_wreath` | recipe crafting_shaped×1 [biomeswevegone:mushroom_wreath] |
| Music discs | `biomeswevegone:music_disc_better_days` | loot biomeswevegone:chests/advancement/true_traveler/better_days_music_disc, dungeons_arise:chests/mines_treasure_small, dungeons_arise:chests/mining_system/mining_system_barrels (+4) |
| Music discs | `biomeswevegone:music_disc_pixie_club` | loot biomeswevegone:chests/village/forgotten/cartographer, biomeswevegone:chests/village/forgotten/house, biomeswevegone:chests/village/forgotten/temple (+6) |
| Flora, decor & misc | `biomeswevegone:oddion_bulb` | nutrition 2, saturation 1.4; recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/oddion]; mined biomeswevegone:oddion_crop; loot biomeswevegone:chests/village/forgotten/house, biomeswevegone:entities/oddion |
| Special, buckets & spawn eggs | `biomeswevegone:oddion_spawn_egg` | Creative/admin spawn egg; no survival recipe/loot. |
| Flora, decor & misc | `biomeswevegone:oddion_wreath` | recipe crafting_shaped×1 [biomeswevegone:oddion_wreath] |
| Flora, decor & misc | `biomeswevegone:orange_amaranth` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/orange_amaranth (+1)]; mined biomeswevegone:orange_amaranth, biomeswevegone:potted_orange_amaranth |
| Woodsets, boats & foliage | `biomeswevegone:orange_birch_leaves` | mined biomeswevegone:orange_birch_leaves; loot botanytrees:tree_drops/biomeswevegone/orange_birch |
| Woodsets, boats & foliage | `biomeswevegone:orange_birch_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/orange_birch]; mined biomeswevegone:orange_birch_leaves, biomeswevegone:orange_birch_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/orange_birch |
| Flora, decor & misc | `biomeswevegone:orange_daisy` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/orange_daisy (+1)]; mined biomeswevegone:orange_daisy, biomeswevegone:potted_orange_daisy |
| Woodsets, boats & foliage | `biomeswevegone:orange_oak_leaves` | mined biomeswevegone:orange_oak_leaves; loot botanytrees:tree_drops/biomeswevegone/orange_oak |
| Woodsets, boats & foliage | `biomeswevegone:orange_oak_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/orange_oak]; mined biomeswevegone:orange_oak_leaves, biomeswevegone:orange_oak_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/orange_oak |
| Woodsets, boats & foliage | `biomeswevegone:orange_spruce_leaves` | mined biomeswevegone:orange_spruce_leaves; loot botanytrees:tree_drops/biomeswevegone/orange_spruce |
| Woodsets, boats & foliage | `biomeswevegone:orange_spruce_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/orange_spruce]; mined biomeswevegone:orange_spruce_leaves, biomeswevegone:orange_spruce_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/orange_spruce |
| Woodsets, boats & foliage | `biomeswevegone:orchard_leaves` | mined biomeswevegone:orchard_leaves; loot botanytrees:tree_drops/biomeswevegone/orchard |
| Woodsets, boats & foliage | `biomeswevegone:orchard_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/orchard]; mined biomeswevegone:flowering_orchard_leaves, biomeswevegone:orchard_leaves (+3); loot botanytrees:tree_drops/biomeswevegone/orchard |
| Flora, decor & misc | `biomeswevegone:osiria_rose` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/osiria_rose (+1)]; mined biomeswevegone:osiria_rose, biomeswevegone:potted_osiria_rose |
| Stone, sand & terrain blocks | `biomeswevegone:overgrown_dacite` | mined biomeswevegone:overgrown_dacite |
| Stone, sand & terrain blocks | `biomeswevegone:overgrown_stone` | mined biomeswevegone:overgrown_stone |
| Flora, decor & misc | `biomeswevegone:packed_black_ice` | recipe crafting_shapeless×1 [biomeswevegone:packed_black_ice]; mined biomeswevegone:packed_black_ice |
| Flora, decor & misc | `biomeswevegone:packed_borealis_ice` | recipe crafting_shapeless×1 [biomeswevegone:packed_borealis_ice]; mined biomeswevegone:packed_borealis_ice |
| Flora, decor & misc | `biomeswevegone:packed_pale_mud` | recipe crafting_shapeless×1 [biomeswevegone:packed_pale_mud]; mined biomeswevegone:packed_pale_mud |
| Flora, decor & misc | `biomeswevegone:pale_jack_o_lantern` | recipe crafting_shaped×2 [biomeswevegone:pale_jack_o_lantern_from_soul_fruit (+1)]; mined biomeswevegone:pale_jack_o_lantern |
| Flora, decor & misc | `biomeswevegone:pale_mud` | recipe crafting_shaped×1 [biomeswevegone:pale_mud]; mined biomeswevegone:pale_mud |
| Stone, sand & terrain blocks | `biomeswevegone:pale_mud_bricks` | recipe crafting_shaped×1 [biomeswevegone:pale_mud_bricks]; mined biomeswevegone:pale_mud_bricks |
| Woodsets, boats & foliage | `biomeswevegone:pale_mud_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:pale_mud_bricks_slab (+1)]; mined biomeswevegone:pale_mud_bricks_slab |
| Woodsets, boats & foliage | `biomeswevegone:pale_mud_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:pale_mud_bricks_stairs (+1)]; mined biomeswevegone:pale_mud_bricks_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:pale_mud_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:pale_mud_bricks_wall (+1)]; mined biomeswevegone:pale_mud_bricks_wall |
| Flora, decor & misc | `biomeswevegone:pale_pumpkin` | recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/pale_pumkin_seeds]; mined biomeswevegone:pale_pumpkin |
| Flora, decor & misc | `biomeswevegone:pale_pumpkin_seeds` | recipe crafting_shapeless×1 [biomeswevegone:pale_pumpkin_seeds]; mined biomeswevegone:attached_pale_pumpkin_stem, biomeswevegone:pale_pumpkin_stem |
| Woodsets, boats & foliage | `biomeswevegone:palm_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/palm (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:palm_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:palm_bookshelf]; mined biomeswevegone:palm_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:palm_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:palm_button (+1)]; mined biomeswevegone:palm_button |
| Woodsets, boats & foliage | `biomeswevegone:palm_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:palm_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:palm_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:palm_crafting_table]; mined biomeswevegone:palm_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:palm_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_door (+1)]; mined biomeswevegone:palm_door |
| Woodsets, boats & foliage | `biomeswevegone:palm_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_fence (+1)]; mined biomeswevegone:palm_fence |
| Woodsets, boats & foliage | `biomeswevegone:palm_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_fence_gate (+1)]; mined biomeswevegone:palm_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:palm_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:palm_hanging_sign]; mined biomeswevegone:palm_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:palm_leaves` | mined biomeswevegone:palm_leaves; loot botanytrees:tree_drops/biomeswevegone/palm |
| Woodsets, boats & foliage | `biomeswevegone:palm_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/palm]; mined biomeswevegone:palm_log; loot botanytrees:tree_drops/biomeswevegone/palm |
| Woodsets, boats & foliage | `biomeswevegone:palm_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/palm (+20)]; mined biomeswevegone:palm_planks |
| Woodsets, boats & foliage | `biomeswevegone:palm_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_pressure_plate (+1)]; mined biomeswevegone:palm_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:palm_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/palm]; mined biomeswevegone:palm_leaves, biomeswevegone:palm_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/palm |
| Woodsets, boats & foliage | `biomeswevegone:palm_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_sign (+1)]; mined biomeswevegone:palm_sign |
| Woodsets, boats & foliage | `biomeswevegone:palm_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_slab (+1)]; mined biomeswevegone:palm_slab |
| Woodsets, boats & foliage | `biomeswevegone:palm_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_stairs (+1)]; mined biomeswevegone:palm_stairs |
| Woodsets, boats & foliage | `biomeswevegone:palm_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:palm_trapdoor (+1)]; mined biomeswevegone:palm_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:palm_wood` | recipe crafting_shaped×1 [biomeswevegone:palm_wood]; mined biomeswevegone:palm_wood |
| Woodsets, boats & foliage | `biomeswevegone:palo_verde_leaves` | mined biomeswevegone:palo_verde_leaves; loot botanytrees:tree_drops/biomeswevegone/palo_verde |
| Woodsets, boats & foliage | `biomeswevegone:palo_verde_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/palo_verde]; mined biomeswevegone:palo_verde_log; loot botanytrees:tree_drops/biomeswevegone/palo_verde |
| Woodsets, boats & foliage | `biomeswevegone:palo_verde_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/palo_verde]; mined biomeswevegone:flowering_palo_verde_leaves, biomeswevegone:palo_verde_leaves (+2); loot botanytrees:tree_drops/biomeswevegone/palo_verde |
| Woodsets, boats & foliage | `biomeswevegone:palo_verde_wood` | recipe crafting_shaped×1 [biomeswevegone:palo_verde_wood]; mined biomeswevegone:palo_verde_wood |
| Flora, decor & misc | `biomeswevegone:peach_leather_flower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/peach_leather_flower (+1)]; mined biomeswevegone:peach_leather_flower, biomeswevegone:potted_peach_leather_flower |
| Flora, decor & misc | `biomeswevegone:peat` | mined biomeswevegone:peat |
| Flora, decor & misc | `biomeswevegone:petal_wreath` | recipe crafting_shaped×1 [biomeswevegone:petal_wreath] |
| Woodsets, boats & foliage | `biomeswevegone:pine_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/pine (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:pine_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:pine_bookshelf]; mined biomeswevegone:pine_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:pine_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:pine_button (+1)]; mined biomeswevegone:pine_button |
| Woodsets, boats & foliage | `biomeswevegone:pine_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:pine_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:pine_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:pine_crafting_table]; mined biomeswevegone:pine_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:pine_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_door (+1)]; mined biomeswevegone:pine_door |
| Woodsets, boats & foliage | `biomeswevegone:pine_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_fence (+1)]; mined biomeswevegone:pine_fence |
| Woodsets, boats & foliage | `biomeswevegone:pine_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_fence_gate (+1)]; mined biomeswevegone:pine_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:pine_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:pine_hanging_sign]; mined biomeswevegone:pine_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:pine_leaves` | mined biomeswevegone:pine_leaves; loot botanytrees:tree_drops/biomeswevegone/pine |
| Woodsets, boats & foliage | `biomeswevegone:pine_log` | recipe agritechevolved:tree×2 [agritechevolved:planter/tree/biomeswevegone/araucaria (+1)]; mined biomeswevegone:pine_log; loot botanytrees:tree_drops/biomeswevegone/araucaria, botanytrees:tree_drops/biomeswevegone/pine |
| Woodsets, boats & foliage | `biomeswevegone:pine_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/pine (+20)]; mined biomeswevegone:pine_planks |
| Woodsets, boats & foliage | `biomeswevegone:pine_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_pressure_plate (+1)]; mined biomeswevegone:pine_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:pine_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/pine]; mined biomeswevegone:pine_leaves, biomeswevegone:pine_sapling (+1); loot botanytrees:tree_drops/biomeswevegone/pine |
| Woodsets, boats & foliage | `biomeswevegone:pine_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_sign (+1)]; mined biomeswevegone:pine_sign |
| Woodsets, boats & foliage | `biomeswevegone:pine_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_slab (+1)]; mined biomeswevegone:pine_slab |
| Woodsets, boats & foliage | `biomeswevegone:pine_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_stairs (+1)]; mined biomeswevegone:pine_stairs |
| Woodsets, boats & foliage | `biomeswevegone:pine_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:pine_trapdoor (+1)]; mined biomeswevegone:pine_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:pine_wood` | recipe crafting_shaped×1 [biomeswevegone:pine_wood]; mined biomeswevegone:pine_wood |
| Flora, decor & misc | `biomeswevegone:pink_allium` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/biomeswevegone/pink_allium (+2)]; mined biomeswevegone:pink_allium, biomeswevegone:potted_pink_allium |
| Flora, decor & misc | `biomeswevegone:pink_allium_flower_bush` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/pink_allium_flower_bush (+1)]; mined biomeswevegone:pink_allium_flower_bush, biomeswevegone:potted_pink_allium_flower_bush |
| Flora, decor & misc | `biomeswevegone:pink_allium_petal_block` | recipe crafting_shaped×1 [minecraft:pink_allium_petal_block]; mined biomeswevegone:pink_allium_petal_block |
| Flora, decor & misc | `biomeswevegone:pink_anemone` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/pink_anemone (+1)]; mined biomeswevegone:pink_anemone, biomeswevegone:potted_pink_anemone |
| Flora, decor & misc | `biomeswevegone:pink_daffodil` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/pink_daffodil (+1)]; mined biomeswevegone:pink_daffodil, biomeswevegone:potted_pink_daffodil |
| Stone, sand & terrain blocks | `biomeswevegone:pink_sand` | recipe crafting_shaped×1, create:milling×2, mekanism:crushing×1 [biomeswevegone:pink_sand (+3)]; mined biomeswevegone:pink_sand |
| Stone, sand & terrain blocks | `biomeswevegone:pink_sandstone` | recipe crafting_shaped×1 [biomeswevegone:pink_sandstone]; mined biomeswevegone:pink_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:pink_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:pink_sandstone_slab (+1)]; mined biomeswevegone:pink_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:pink_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:pink_sandstone_stairs (+1)]; mined biomeswevegone:pink_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:pink_sandstone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:pink_sandstone_wall (+1)]; mined biomeswevegone:pink_sandstone_wall |
| Stone, sand & terrain blocks | `biomeswevegone:podzol_dacite` | mined biomeswevegone:podzol_dacite |
| Flora, decor & misc | `biomeswevegone:poison_ivy` | mined biomeswevegone:poison_ivy; loot biomeswevegone:chests/village/salem/forager, biomeswevegone:chests/village/swamp/forager |
| Stone, sand & terrain blocks | `biomeswevegone:polished_red_rock` | recipe ars_nouveau:crush×1, create:sandpaper_polishing×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/conversion_cracked_red_rock_bricks (+4)]; mined biomeswevegone:polished_red_rock |
| Woodsets, boats & foliage | `biomeswevegone:polished_red_rock_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, create:sandpaper_polishing×1, mekanism:crushing×1 (+2) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/slabs_conversion_cracked_red_rock_bricks (+5)]; mined biomeswevegone:polished_red_rock_slab |
| Woodsets, boats & foliage | `biomeswevegone:polished_red_rock_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, create:sandpaper_polishing×1, mekanism:crushing×1 (+2) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/stairs_conversion_cracked_red_rock_bricks (+5)]; mined biomeswevegone:polished_red_rock_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:polished_red_rock_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, create:sandpaper_polishing×1, mekanism:crushing×1 (+2) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/walls_conversion_cracked_red_rock_bricks (+5)]; mined biomeswevegone:polished_red_rock_wall |
| Flora, decor & misc | `biomeswevegone:prairie_grass` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/prairie_grass]; mined biomeswevegone:prairie_grass, biomeswevegone:tall_prairie_grass; loot botanypots:botanypots/biomeswevegone/crop/tall_prairie_grass |
| Food & crops | `biomeswevegone:prickly_pear_cactus` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/prickly_pear_cactus]; mined biomeswevegone:potted_prickly_pear_cactus, biomeswevegone:prickly_pear_cactus |
| Flora, decor & misc | `biomeswevegone:protea_flower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/protea_flower (+1)]; mined biomeswevegone:potted_protea_flower, biomeswevegone:protea_flower |
| Flora, decor & misc | `biomeswevegone:pumpkin_burrow` | recipe crafting_shapeless×1 [biomeswevegone:pumpkin_burrow]; mined biomeswevegone:pumpkin_burrow |
| Special, buckets & spawn eggs | `biomeswevegone:pumpkin_warden_spawn_egg` | Creative/admin spawn egg; no survival recipe/loot. |
| Flora, decor & misc | `biomeswevegone:purple_amaranth` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/purple_amaranth (+1)]; mined biomeswevegone:potted_purple_amaranth, biomeswevegone:purple_amaranth |
| Flora, decor & misc | `biomeswevegone:purple_sage` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/purple_sage (+1)]; mined biomeswevegone:potted_purple_sage, biomeswevegone:purple_sage |
| Stone, sand & terrain blocks | `biomeswevegone:purple_sand` | recipe crafting_shaped×1, create:milling×2, mekanism:crushing×1 [biomeswevegone:purple_sand (+3)]; mined biomeswevegone:purple_sand |
| Stone, sand & terrain blocks | `biomeswevegone:purple_sandstone` | recipe crafting_shaped×1 [biomeswevegone:purple_sandstone]; mined biomeswevegone:purple_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:purple_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:purple_sandstone_slab (+1)]; mined biomeswevegone:purple_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:purple_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:purple_sandstone_stairs (+1)]; mined biomeswevegone:purple_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:purple_sandstone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:purple_sandstone_wall (+1)]; mined biomeswevegone:purple_sandstone_wall |
| Flora, decor & misc | `biomeswevegone:purple_tulip` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/purple_tulip (+1)]; mined biomeswevegone:potted_purple_tulip, biomeswevegone:purple_tulip |
| Flora, decor & misc | `biomeswevegone:quicksand` | mined biomeswevegone:quicksand |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/rainbow_eucalyptus (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:rainbow_eucalyptus_bookshelf]; mined biomeswevegone:rainbow_eucalyptus_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_button (+1)]; mined biomeswevegone:rainbow_eucalyptus_button |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:rainbow_eucalyptus_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:rainbow_eucalyptus_crafting_table]; mined biomeswevegone:rainbow_eucalyptus_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_door (+1)]; mined biomeswevegone:rainbow_eucalyptus_door |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_fence (+1)]; mined biomeswevegone:rainbow_eucalyptus_fence |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_fence_gate (+1)]; mined biomeswevegone:rainbow_eucalyptus_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:rainbow_eucalyptus_hanging_sign]; mined biomeswevegone:rainbow_eucalyptus_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_leaves` | mined biomeswevegone:rainbow_eucalyptus_leaves; loot botanytrees:tree_drops/biomeswevegone/rainbow_eucalyptus |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/rainbow_eucalyptus]; mined biomeswevegone:rainbow_eucalyptus_log; loot botanytrees:tree_drops/biomeswevegone/rainbow_eucalyptus |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/rainbow_eucalyptus (+20)]; mined biomeswevegone:rainbow_eucalyptus_planks |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_pressure_plate (+1)]; mined biomeswevegone:rainbow_eucalyptus_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/rainbow_eucalyptus]; mined biomeswevegone:potted_rainbow_eucalyptus_sapling, biomeswevegone:rainbow_eucalyptus_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/rainbow_eucalyptus |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_sign (+1)]; mined biomeswevegone:rainbow_eucalyptus_sign |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_slab (+1)]; mined biomeswevegone:rainbow_eucalyptus_slab |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_stairs (+1)]; mined biomeswevegone:rainbow_eucalyptus_stairs |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:rainbow_eucalyptus_trapdoor (+1)]; mined biomeswevegone:rainbow_eucalyptus_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:rainbow_eucalyptus_wood` | recipe crafting_shaped×1 [biomeswevegone:rainbow_eucalyptus_wood]; mined biomeswevegone:rainbow_eucalyptus_wood |
| Woodsets, boats & foliage | `biomeswevegone:red_birch_leaves` | mined biomeswevegone:red_birch_leaves; loot botanytrees:tree_drops/biomeswevegone/red_birch |
| Woodsets, boats & foliage | `biomeswevegone:red_birch_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/red_birch]; mined biomeswevegone:potted_red_birch_sapling, biomeswevegone:red_birch_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/red_birch |
| Flora, decor & misc | `biomeswevegone:red_glow_bottle` | recipe crafting_shapeless×1 [biomeswevegone:red_glow_bottle]; mined biomeswevegone:red_glow_bottle |
| Flora, decor & misc | `biomeswevegone:red_glowcane_powder` | recipe crafting_shapeless×1, create:milling×1 [biomeswevegone:red_glowcane_powder (+1)] |
| Flora, decor & misc | `biomeswevegone:red_glowcane_shoot` | recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/red_glowcane_shoot]; mined biomeswevegone:red_glowcane; loot biomeswevegone:chests/village/swamp/forager |
| Woodsets, boats & foliage | `biomeswevegone:red_maple_leaves` | mined biomeswevegone:red_maple_leaves; loot botanytrees:tree_drops/biomeswevegone/red_maple |
| Woodsets, boats & foliage | `biomeswevegone:red_maple_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/red_maple]; mined biomeswevegone:potted_red_maple_sapling, biomeswevegone:red_maple_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/red_maple |
| Woodsets, boats & foliage | `biomeswevegone:red_oak_leaves` | mined biomeswevegone:red_oak_leaves; loot botanytrees:tree_drops/biomeswevegone/red_oak |
| Woodsets, boats & foliage | `biomeswevegone:red_oak_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/red_oak]; mined biomeswevegone:potted_red_oak_sapling, biomeswevegone:red_oak_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/red_oak |
| Flora, decor & misc | `biomeswevegone:red_quicksand` | mined biomeswevegone:red_quicksand |
| Stone, sand & terrain blocks | `biomeswevegone:red_rock` | recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/conversion_polished_red_rock (+2)]; mined biomeswevegone:red_rock; loot biomeswevegone:chests/village/red_rock/house, biomeswevegone:chests/village/red_rock/mason |
| Woodsets, boats & foliage | `biomeswevegone:red_rock_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×2 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/slabs_conversion_chiseled_red_rock_bricks (+5)]; mined biomeswevegone:red_rock_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:red_rock_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×2 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/stairs_conversion_chiseled_red_rock_bricks (+5)]; mined biomeswevegone:red_rock_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:red_rock_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×2 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/walls_conversion_chiseled_red_rock_bricks (+5)]; mined biomeswevegone:red_rock_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:red_rock_bricks` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×2 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/conversion_chiseled_red_rock_bricks (+5)]; mined biomeswevegone:red_rock_bricks; loot biomeswevegone:chests/village/red_rock/mason |
| Woodsets, boats & foliage | `biomeswevegone:red_rock_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/slabs_conversion_polished_red_rock (+4)]; mined biomeswevegone:red_rock_slab |
| Woodsets, boats & foliage | `biomeswevegone:red_rock_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/stairs_conversion_polished_red_rock (+4)]; mined biomeswevegone:red_rock_stairs |
| Woodsets, boats & foliage | `biomeswevegone:red_rock_tile_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/slabs_conversion_red_rock (+4)]; mined biomeswevegone:red_rock_tile_slab |
| Woodsets, boats & foliage | `biomeswevegone:red_rock_tile_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/stairs_conversion_red_rock (+4)]; mined biomeswevegone:red_rock_tile_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:red_rock_tile_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/walls_conversion_red_rock (+4)]; mined biomeswevegone:red_rock_tile_wall |
| Flora, decor & misc | `biomeswevegone:red_rock_tiles` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/conversion_red_rock (+5)]; mined biomeswevegone:red_rock_tiles |
| Stone, sand & terrain blocks | `biomeswevegone:red_rock_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/red_rock/walls_conversion_polished_red_rock (+4)]; mined biomeswevegone:red_rock_wall |
| Woodsets, boats & foliage | `biomeswevegone:red_spruce_leaves` | mined biomeswevegone:red_spruce_leaves; loot botanytrees:tree_drops/biomeswevegone/red_spruce |
| Woodsets, boats & foliage | `biomeswevegone:red_spruce_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/red_spruce]; mined biomeswevegone:potted_red_spruce_sapling, biomeswevegone:red_spruce_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/red_spruce |
| Woodsets, boats & foliage | `biomeswevegone:redwood_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/redwood (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:redwood_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:redwood_bookshelf]; mined biomeswevegone:redwood_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:redwood_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:redwood_button (+1)]; mined biomeswevegone:redwood_button |
| Woodsets, boats & foliage | `biomeswevegone:redwood_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:redwood_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:redwood_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:redwood_crafting_table]; mined biomeswevegone:redwood_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:redwood_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_door (+1)]; mined biomeswevegone:redwood_door |
| Woodsets, boats & foliage | `biomeswevegone:redwood_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_fence (+1)]; mined biomeswevegone:redwood_fence |
| Woodsets, boats & foliage | `biomeswevegone:redwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_fence_gate (+1)]; mined biomeswevegone:redwood_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:redwood_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:redwood_hanging_sign]; mined biomeswevegone:redwood_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:redwood_leaves` | mined biomeswevegone:redwood_leaves; loot botanytrees:tree_drops/biomeswevegone/redwood |
| Woodsets, boats & foliage | `biomeswevegone:redwood_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/redwood]; mined biomeswevegone:redwood_log; loot botanytrees:tree_drops/biomeswevegone/redwood |
| Woodsets, boats & foliage | `biomeswevegone:redwood_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/redwood (+20)]; mined biomeswevegone:redwood_planks |
| Woodsets, boats & foliage | `biomeswevegone:redwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_pressure_plate (+1)]; mined biomeswevegone:redwood_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:redwood_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/redwood]; mined biomeswevegone:potted_redwood_sapling, biomeswevegone:redwood_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/redwood |
| Woodsets, boats & foliage | `biomeswevegone:redwood_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_sign (+1)]; mined biomeswevegone:redwood_sign |
| Woodsets, boats & foliage | `biomeswevegone:redwood_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_slab (+1)]; mined biomeswevegone:redwood_slab |
| Woodsets, boats & foliage | `biomeswevegone:redwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_stairs (+1)]; mined biomeswevegone:redwood_stairs |
| Woodsets, boats & foliage | `biomeswevegone:redwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:redwood_trapdoor (+1)]; mined biomeswevegone:redwood_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:redwood_wood` | recipe crafting_shaped×1 [biomeswevegone:redwood_wood]; mined biomeswevegone:redwood_wood |
| Flora, decor & misc | `biomeswevegone:richea` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/richea (+1)]; mined biomeswevegone:potted_richea, biomeswevegone:richea |
| Woodsets, boats & foliage | `biomeswevegone:ripe_baobab_leaves` | mined biomeswevegone:ripe_baobab_leaves |
| Woodsets, boats & foliage | `biomeswevegone:ripe_orchard_leaves` | mined biomeswevegone:ripe_orchard_leaves |
| Woodsets, boats & foliage | `biomeswevegone:ripe_yucca_leaves` | mined biomeswevegone:ripe_yucca_leaves |
| Stone, sand & terrain blocks | `biomeswevegone:rocky_stone` | recipe crafting_shapeless×1 [biomeswevegone:rocky_stone]; mined biomeswevegone:rocky_stone |
| Woodsets, boats & foliage | `biomeswevegone:rocky_stone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:rocky_stone_slab (+1)]; mined biomeswevegone:rocky_stone_slab |
| Woodsets, boats & foliage | `biomeswevegone:rocky_stone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:rocky_stone_stairs (+1)]; mined biomeswevegone:rocky_stone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:rocky_stone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:rocky_stone_wall (+1)]; mined biomeswevegone:rocky_stone_wall |
| Flora, decor & misc | `biomeswevegone:rose` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/biomeswevegone/rose (+2)]; mined biomeswevegone:potted_rose, biomeswevegone:rose |
| Flora, decor & misc | `biomeswevegone:rose_petal_block` | recipe crafting_shaped×1 [minecraft:rose_petal_block]; mined biomeswevegone:rose_petal_block |
| Flora, decor & misc | `biomeswevegone:rosy_wreath` | recipe crafting_shaped×1 [biomeswevegone:rosy_wreath] |
| Woodsets, boats & foliage | `biomeswevegone:sakura_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/sakura (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:sakura_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:sakura_bookshelf]; mined biomeswevegone:sakura_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:sakura_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:sakura_button (+1)]; mined biomeswevegone:sakura_button |
| Woodsets, boats & foliage | `biomeswevegone:sakura_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:sakura_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:sakura_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:sakura_crafting_table]; mined biomeswevegone:sakura_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:sakura_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_door (+1)]; mined biomeswevegone:sakura_door |
| Woodsets, boats & foliage | `biomeswevegone:sakura_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_fence (+1)]; mined biomeswevegone:sakura_fence |
| Woodsets, boats & foliage | `biomeswevegone:sakura_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_fence_gate (+1)]; mined biomeswevegone:sakura_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:sakura_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:sakura_hanging_sign]; mined biomeswevegone:sakura_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:sakura_log` | recipe agritechevolved:tree×2 [agritechevolved:planter/tree/biomeswevegone/white_sakura (+1)]; mined biomeswevegone:sakura_log; loot botanytrees:tree_drops/biomeswevegone/white_sakura, botanytrees:tree_drops/biomeswevegone/yellow_sakura |
| Woodsets, boats & foliage | `biomeswevegone:sakura_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/sakura (+20)]; mined biomeswevegone:sakura_planks |
| Woodsets, boats & foliage | `biomeswevegone:sakura_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_pressure_plate (+1)]; mined biomeswevegone:sakura_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:sakura_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_sign (+1)]; mined biomeswevegone:sakura_sign |
| Woodsets, boats & foliage | `biomeswevegone:sakura_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_slab (+1)]; mined biomeswevegone:sakura_slab |
| Woodsets, boats & foliage | `biomeswevegone:sakura_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_stairs (+1)]; mined biomeswevegone:sakura_stairs |
| Woodsets, boats & foliage | `biomeswevegone:sakura_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:sakura_trapdoor (+1)]; mined biomeswevegone:sakura_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:sakura_wood` | recipe crafting_shaped×1 [biomeswevegone:sakura_wood]; mined biomeswevegone:sakura_wood |
| Flora, decor & misc | `biomeswevegone:sandy_dirt` | recipe crafting_shapeless×1 [biomeswevegone:sandy_dirt]; mined biomeswevegone:sandy_dirt, biomeswevegone:sandy_dirt_path (+1) |
| Flora, decor & misc | `biomeswevegone:sandy_dirt_path` | recipe create:pressing×1 [create:pressing/compat/biomeswevegone/sandy_dirt_path] |
| Stone, sand & terrain blocks | `biomeswevegone:sandy_farmland` | Tilled sandy dirt block variant; drops dirt/sand (no recipe/self-drop). |
| Flora, decor & misc | `biomeswevegone:shelf_fungi` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/shelf_fungi]; mined biomeswevegone:shelf_fungi; loot biomeswevegone:chests/village/forgotten/house, spectrum:chests/city_below/seed_vault_treasure |
| Flora, decor & misc | `biomeswevegone:shrub` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/shrub]; mined biomeswevegone:potted_shrub, biomeswevegone:shrub |
| Woodsets, boats & foliage | `biomeswevegone:silver_maple_leaves` | mined biomeswevegone:silver_maple_leaves; loot botanytrees:tree_drops/biomeswevegone/silver_maple |
| Woodsets, boats & foliage | `biomeswevegone:silver_maple_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/silver_maple]; mined biomeswevegone:potted_silver_maple_sapling, biomeswevegone:silver_maple_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/silver_maple |
| Flora, decor & misc | `biomeswevegone:silver_vase_flower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/silver_vase_flower (+1)]; mined biomeswevegone:potted_silver_vase_flower, biomeswevegone:silver_vase_flower |
| Woodsets, boats & foliage | `biomeswevegone:skyris_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/skyris (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:skyris_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:skyris_bookshelf]; mined biomeswevegone:skyris_bookshelf; loot biomeswevegone:chests/village/skyris/library |
| Woodsets, boats & foliage | `biomeswevegone:skyris_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:skyris_button (+1)]; mined biomeswevegone:skyris_button |
| Woodsets, boats & foliage | `biomeswevegone:skyris_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:skyris_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:skyris_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:skyris_crafting_table]; mined biomeswevegone:skyris_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:skyris_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_door (+1)]; mined biomeswevegone:skyris_door |
| Woodsets, boats & foliage | `biomeswevegone:skyris_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_fence (+1)]; mined biomeswevegone:skyris_fence |
| Woodsets, boats & foliage | `biomeswevegone:skyris_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_fence_gate (+1)]; mined biomeswevegone:skyris_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:skyris_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:skyris_hanging_sign]; mined biomeswevegone:skyris_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:skyris_leaves` | mined biomeswevegone:skyris_leaves; loot botanytrees:tree_drops/biomeswevegone/skyris |
| Woodsets, boats & foliage | `biomeswevegone:skyris_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/skyris]; mined biomeswevegone:skyris_log; loot botanytrees:tree_drops/biomeswevegone/skyris |
| Woodsets, boats & foliage | `biomeswevegone:skyris_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/skyris (+20)]; mined biomeswevegone:skyris_planks |
| Woodsets, boats & foliage | `biomeswevegone:skyris_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_pressure_plate (+1)]; mined biomeswevegone:skyris_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:skyris_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/skyris]; mined biomeswevegone:flowering_skyris_leaves, biomeswevegone:green_apple_skyris_leaves (+3); loot biomeswevegone:chests/village/skyris/house, botanytrees:tree_drops/biomeswevegone/skyris |
| Woodsets, boats & foliage | `biomeswevegone:skyris_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_sign (+1)]; mined biomeswevegone:skyris_sign |
| Woodsets, boats & foliage | `biomeswevegone:skyris_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_slab (+1)]; mined biomeswevegone:skyris_slab |
| Woodsets, boats & foliage | `biomeswevegone:skyris_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_stairs (+1)]; mined biomeswevegone:skyris_stairs |
| Woodsets, boats & foliage | `biomeswevegone:skyris_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:skyris_trapdoor (+1)]; mined biomeswevegone:skyris_trapdoor |
| Flora, decor & misc | `biomeswevegone:skyris_vine` | mined biomeswevegone:skyris_vine; loot biomeswevegone:chests/village/skyris/house |
| Woodsets, boats & foliage | `biomeswevegone:skyris_wood` | recipe crafting_shaped×1 [biomeswevegone:skyris_wood]; mined biomeswevegone:skyris_wood |
| Stone, sand & terrain blocks | `biomeswevegone:smooth_black_sandstone` | recipe smelting×1 [biomeswevegone:smooth_black_sandstone]; mined biomeswevegone:smooth_black_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:smooth_black_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_black_sandstone_slab (+1)]; mined biomeswevegone:smooth_black_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:smooth_black_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_black_sandstone_stairs (+1)]; mined biomeswevegone:smooth_black_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:smooth_blue_sandstone` | recipe smelting×1 [biomeswevegone:smooth_blue_sandstone]; mined biomeswevegone:smooth_blue_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:smooth_blue_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_blue_sandstone_slab (+1)]; mined biomeswevegone:smooth_blue_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:smooth_blue_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_blue_sandstone_stairs (+1)]; mined biomeswevegone:smooth_blue_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:smooth_pink_sandstone` | recipe smelting×1 [biomeswevegone:smooth_pink_sandstone]; mined biomeswevegone:smooth_pink_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:smooth_pink_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_pink_sandstone_slab (+1)]; mined biomeswevegone:smooth_pink_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:smooth_pink_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_pink_sandstone_stairs (+1)]; mined biomeswevegone:smooth_pink_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:smooth_purple_sandstone` | recipe smelting×1 [biomeswevegone:smooth_purple_sandstone]; mined biomeswevegone:smooth_purple_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:smooth_purple_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_purple_sandstone_slab (+1)]; mined biomeswevegone:smooth_purple_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:smooth_purple_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_purple_sandstone_stairs (+1)]; mined biomeswevegone:smooth_purple_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:smooth_white_sandstone` | recipe smelting×1 [biomeswevegone:smooth_white_sandstone]; mined biomeswevegone:smooth_white_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:smooth_white_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_white_sandstone_slab (+1)]; mined biomeswevegone:smooth_white_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:smooth_white_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_white_sandstone_stairs (+1)]; mined biomeswevegone:smooth_white_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:smooth_windswept_sandstone` | recipe smelting×1 [biomeswevegone:smooth_windswept_sandstone]; mined biomeswevegone:smooth_windswept_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:smooth_windswept_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_windswept_sandstone_slab (+1)]; mined biomeswevegone:smooth_windswept_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:smooth_windswept_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:smooth_windswept_sandstone_stairs (+1)]; mined biomeswevegone:smooth_windswept_sandstone_stairs |
| Flora, decor & misc | `biomeswevegone:snowdrops` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/snowdrops (+1)]; mined biomeswevegone:potted_snowdrops, biomeswevegone:snowdrops |
| Food & crops | `biomeswevegone:soul_fruit` | nutrition 4, saturation 2.8; mined biomeswevegone:soul_fruit |
| Woodsets, boats & foliage | `biomeswevegone:spirit_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/spirit (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:spirit_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:spirit_bookshelf]; mined biomeswevegone:spirit_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:spirit_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:spirit_button (+1)]; mined biomeswevegone:spirit_button |
| Woodsets, boats & foliage | `biomeswevegone:spirit_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:spirit_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:spirit_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:spirit_crafting_table]; mined biomeswevegone:spirit_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:spirit_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_door (+1)]; mined biomeswevegone:spirit_door |
| Woodsets, boats & foliage | `biomeswevegone:spirit_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_fence (+1)]; mined biomeswevegone:spirit_fence |
| Woodsets, boats & foliage | `biomeswevegone:spirit_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_fence_gate (+1)]; mined biomeswevegone:spirit_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:spirit_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:spirit_hanging_sign]; mined biomeswevegone:spirit_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:spirit_leaves` | mined biomeswevegone:spirit_leaves; loot botanytrees:tree_drops/biomeswevegone/spirit |
| Woodsets, boats & foliage | `biomeswevegone:spirit_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/spirit]; mined biomeswevegone:spirit_log; loot botanytrees:tree_drops/biomeswevegone/spirit |
| Woodsets, boats & foliage | `biomeswevegone:spirit_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/spirit (+20)]; mined biomeswevegone:spirit_planks |
| Woodsets, boats & foliage | `biomeswevegone:spirit_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_pressure_plate (+1)]; mined biomeswevegone:spirit_pressure_plate |
| Flora, decor & misc | `biomeswevegone:spirit_roots` | mined biomeswevegone:spirit_roots |
| Woodsets, boats & foliage | `biomeswevegone:spirit_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/spirit]; mined biomeswevegone:flowering_spirit_leaves, biomeswevegone:potted_spirit_sapling (+2); loot botanytrees:tree_drops/biomeswevegone/spirit |
| Woodsets, boats & foliage | `biomeswevegone:spirit_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_sign (+1)]; mined biomeswevegone:spirit_sign |
| Woodsets, boats & foliage | `biomeswevegone:spirit_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_slab (+1)]; mined biomeswevegone:spirit_slab |
| Woodsets, boats & foliage | `biomeswevegone:spirit_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_stairs (+1)]; mined biomeswevegone:spirit_stairs |
| Woodsets, boats & foliage | `biomeswevegone:spirit_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:spirit_trapdoor (+1)]; mined biomeswevegone:spirit_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:spirit_wood` | recipe crafting_shaped×1 [biomeswevegone:spirit_wood]; mined biomeswevegone:spirit_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_aspen_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/aspen_log_to_stripped_aspen_log (+1)]; mined biomeswevegone:stripped_aspen_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_aspen_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_aspen_wood (+2)]; mined biomeswevegone:stripped_aspen_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_baobab_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/baobab_log_to_stripped_baobab_log (+1)]; mined biomeswevegone:stripped_baobab_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_baobab_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_baobab_wood (+2)]; mined biomeswevegone:stripped_baobab_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_blue_enchanted_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/blue_enchanted_log_to_stripped_blue_enchanted_log (+1)]; mined biomeswevegone:stripped_blue_enchanted_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_blue_enchanted_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_blue_enchanted_wood (+2)]; mined biomeswevegone:stripped_blue_enchanted_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_cika_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/cika_log_to_stripped_cika_log (+1)]; mined biomeswevegone:stripped_cika_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_cika_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_cika_wood (+2)]; mined biomeswevegone:stripped_cika_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_cypress_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/cypress_log_to_stripped_cypress_log (+1)]; mined biomeswevegone:stripped_cypress_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_cypress_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_cypress_wood (+2)]; mined biomeswevegone:stripped_cypress_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_ebony_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/ebony_log_to_stripped_ebony_log (+1)]; mined biomeswevegone:stripped_ebony_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_ebony_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_ebony_wood (+2)]; mined biomeswevegone:stripped_ebony_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_fir_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/fir_log_to_stripped_fir_log (+1)]; mined biomeswevegone:stripped_fir_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_fir_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_fir_wood (+2)]; mined biomeswevegone:stripped_fir_wood |
| Flora, decor & misc | `biomeswevegone:stripped_florus_stem` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/florus_stem_to_stripped_florus_stem (+1)]; mined biomeswevegone:stripped_florus_stem |
| Woodsets, boats & foliage | `biomeswevegone:stripped_florus_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_florus_wood (+2)]; mined biomeswevegone:stripped_florus_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_green_enchanted_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/green_enchanted_log_to_stripped_green_enchanted_log (+1)]; mined biomeswevegone:stripped_green_enchanted_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_green_enchanted_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_green_enchanted_wood (+2)]; mined biomeswevegone:stripped_green_enchanted_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_holly_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/holly_log_to_stripped_holly_log (+1)]; mined biomeswevegone:stripped_holly_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_holly_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_holly_wood (+2)]; mined biomeswevegone:stripped_holly_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_ironwood_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/ironwood_log_to_stripped_ironwood_log (+1)]; mined biomeswevegone:stripped_ironwood_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_ironwood_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_ironwood_wood (+2)]; mined biomeswevegone:stripped_ironwood_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_jacaranda_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/jacaranda_log_to_stripped_jacaranda_log (+1)]; mined biomeswevegone:stripped_jacaranda_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_jacaranda_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_jacaranda_wood (+2)]; mined biomeswevegone:stripped_jacaranda_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_mahogany_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/mahogany_log_to_stripped_mahogany_log (+1)]; mined biomeswevegone:stripped_mahogany_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_mahogany_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_mahogany_wood (+2)]; mined biomeswevegone:stripped_mahogany_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_maple_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/maple_log_to_stripped_maple_log (+1)]; mined biomeswevegone:stripped_maple_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_maple_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_maple_wood (+2)]; mined biomeswevegone:stripped_maple_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_palm_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/palm_log_to_stripped_palm_log (+1)]; mined biomeswevegone:stripped_palm_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_palm_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_palm_wood (+2)]; mined biomeswevegone:stripped_palm_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_palo_verde_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcbwg/palo_verde_log (+2)]; mined biomeswevegone:stripped_palo_verde_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_palo_verde_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcbwg/palo_verde_wood (+3)]; mined biomeswevegone:stripped_palo_verde_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_pine_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/pine_log_to_stripped_pine_log (+1)]; mined biomeswevegone:stripped_pine_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_pine_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_pine_wood (+2)]; mined biomeswevegone:stripped_pine_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_rainbow_eucalyptus_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/rainbow_eucalyptus_log_to_stripped_rainbow_eucalyptus_log (+1)]; mined biomeswevegone:stripped_rainbow_eucalyptus_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_rainbow_eucalyptus_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_rainbow_eucalyptus_wood (+2)]; mined biomeswevegone:stripped_rainbow_eucalyptus_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_redwood_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/redwood_log_to_stripped_redwood_log (+1)]; mined biomeswevegone:stripped_redwood_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_redwood_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_redwood_wood (+2)]; mined biomeswevegone:stripped_redwood_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_sakura_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/sakura_log_to_stripped_sakura_log (+1)]; mined biomeswevegone:stripped_sakura_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_sakura_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_sakura_wood (+2)]; mined biomeswevegone:stripped_sakura_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_skyris_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/skyris_log_to_stripped_skyris_log (+1)]; mined biomeswevegone:stripped_skyris_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_skyris_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_skyris_wood (+2)]; mined biomeswevegone:stripped_skyris_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_spirit_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/spirit_log_to_stripped_spirit_log (+1)]; mined biomeswevegone:stripped_spirit_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_spirit_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_spirit_wood (+2)]; mined biomeswevegone:stripped_spirit_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_white_mangrove_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/white_mangrove_log_to_stripped_white_mangrove_log (+1)]; mined biomeswevegone:stripped_white_mangrove_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_white_mangrove_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_white_mangrove_wood (+2)]; mined biomeswevegone:stripped_white_mangrove_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_willow_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/willow_log_to_stripped_willow_log (+1)]; mined biomeswevegone:stripped_willow_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_willow_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_willow_wood (+2)]; mined biomeswevegone:stripped_willow_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_witch_hazel_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/witch_hazel_log_to_stripped_witch_hazel_log (+1)]; mined biomeswevegone:stripped_witch_hazel_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_witch_hazel_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_witch_hazel_wood (+2)]; mined biomeswevegone:stripped_witch_hazel_wood |
| Woodsets, boats & foliage | `biomeswevegone:stripped_zelkova_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/biomeswevegone/zelkova_log_to_stripped_zelkova_log (+1)]; mined biomeswevegone:stripped_zelkova_log |
| Woodsets, boats & foliage | `biomeswevegone:stripped_zelkova_wood` | recipe crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [biomeswevegone:stripped_zelkova_wood (+2)]; mined biomeswevegone:stripped_zelkova_wood |
| Flora, decor & misc | `biomeswevegone:tall_allium` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/tall_allium (+1)]; mined biomeswevegone:tall_allium |
| Flora, decor & misc | `biomeswevegone:tall_beach_grass` | loot botanypots:botanypots/biomeswevegone/crop/tall_beach_grass |
| Flora, decor & misc | `biomeswevegone:tall_pink_allium` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/tall_pink_allium (+1)]; mined biomeswevegone:tall_pink_allium |
| Flora, decor & misc | `biomeswevegone:tall_prairie_grass` | loot botanypots:botanypots/biomeswevegone/crop/tall_prairie_grass |
| Flora, decor & misc | `biomeswevegone:tall_white_allium` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/tall_white_allium (+1)]; mined biomeswevegone:tall_white_allium |
| Flora, decor & misc | `biomeswevegone:tiny_lily_pads` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/tiny_lily_pads]; mined biomeswevegone:tiny_lily_pads |
| Flora, decor & misc | `biomeswevegone:violet_leather_flower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/violet_leather_flower (+1)]; mined biomeswevegone:potted_violet_leather_flower, biomeswevegone:violet_leather_flower |
| Flora, decor & misc | `biomeswevegone:water_silk` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/water_silk]; mined biomeswevegone:water_silk |
| Flora, decor & misc | `biomeswevegone:weeping_milkcap` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/weeping_milkcap]; mined biomeswevegone:weeping_milkcap, biomeswevegone:weeping_milkcap_mushroom_block; loot biomeswevegone:chests/village/salem/forager, biomeswevegone:chests/village/swamp/forager, spectrum:chests/city_below/seed_vault_treasure |
| Flora, decor & misc | `biomeswevegone:weeping_milkcap_mushroom_block` | mined biomeswevegone:weeping_milkcap_mushroom_block |
| Flora, decor & misc | `biomeswevegone:white_allium` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/biomeswevegone/white_allium (+2)]; mined biomeswevegone:potted_white_allium, biomeswevegone:white_allium |
| Flora, decor & misc | `biomeswevegone:white_allium_flower_bush` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/white_allium_flower_bush]; mined biomeswevegone:potted_white_allium_flower_bush, biomeswevegone:white_allium_flower_bush |
| Flora, decor & misc | `biomeswevegone:white_allium_petal_block` | recipe crafting_shaped×1 [minecraft:white_allium_petal_block]; mined biomeswevegone:white_allium_petal_block |
| Flora, decor & misc | `biomeswevegone:white_anemone` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/white_anemone (+1)]; mined biomeswevegone:potted_white_anemone, biomeswevegone:white_anemone |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite` | recipe ars_nouveau:crush×2, mekanism:crushing×2, mekanism:enriching×1, smelting×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/conversion_cracked_white_dacite_bricks (+5)]; mined biomeswevegone:white_dacite |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_brick_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/slabs_conversion_chiseled_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_brick_slab |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_brick_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/stairs_conversion_chiseled_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_brick_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite_brick_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/walls_conversion_chiseled_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_brick_wall |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite_bricks` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/conversion_chiseled_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_bricks |
| Flora, decor & misc | `biomeswevegone:white_dacite_cobblestone` | recipe ars_nouveau:crush×1, mekanism:crushing×1, mekanism:enriching×1 [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/conversion_white_dacite (+2)]; mined biomeswevegone:white_dacite, biomeswevegone:white_dacite_cobblestone (+2) |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_cobblestone_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/slabs_conversion_white_dacite (+4)]; mined biomeswevegone:white_dacite_cobblestone_slab |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_cobblestone_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/stairs_conversion_white_dacite (+4)]; mined biomeswevegone:white_dacite_cobblestone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite_cobblestone_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/walls_conversion_white_dacite (+4)]; mined biomeswevegone:white_dacite_cobblestone_wall |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite_pillar` | recipe crafting_shaped×1 [biomeswevegone:white_dacite_pillar]; mined biomeswevegone:white_dacite_pillar |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/slabs_conversion_cracked_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_slab |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/stairs_conversion_cracked_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_stairs |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_tile_slab` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/slabs_conversion_white_dacite_cobblestone (+4)]; mined biomeswevegone:white_dacite_tile_slab |
| Woodsets, boats & foliage | `biomeswevegone:white_dacite_tile_stairs` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/stairs_conversion_white_dacite_cobblestone (+4)]; mined biomeswevegone:white_dacite_tile_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite_tile_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/walls_conversion_white_dacite_cobblestone (+4)]; mined biomeswevegone:white_dacite_tile_wall |
| Flora, decor & misc | `biomeswevegone:white_dacite_tiles` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/conversion_white_dacite_cobblestone (+4)]; mined biomeswevegone:white_dacite_tiles |
| Stone, sand & terrain blocks | `biomeswevegone:white_dacite_wall` | recipe ars_nouveau:crush×1, crafting_shaped×1, mekanism:crushing×1, mekanism:enriching×1 (+1) [ars_unification:crush/mekanism/compat/biomeswevegone/crushing/white_dacite/walls_conversion_cracked_white_dacite_bricks (+4)]; mined biomeswevegone:white_dacite_wall |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/white_mangrove (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:white_mangrove_bookshelf]; mined biomeswevegone:white_mangrove_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:white_mangrove_button (+1)]; mined biomeswevegone:white_mangrove_button |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:white_mangrove_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:white_mangrove_crafting_table]; mined biomeswevegone:white_mangrove_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_door (+1)]; mined biomeswevegone:white_mangrove_door |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_fence (+1)]; mined biomeswevegone:white_mangrove_fence |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_fence_gate (+1)]; mined biomeswevegone:white_mangrove_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:white_mangrove_hanging_sign]; mined biomeswevegone:white_mangrove_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_leaves` | mined biomeswevegone:white_mangrove_leaves; loot botanytrees:tree_drops/biomeswevegone/white_mangrove |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/white_mangrove]; mined biomeswevegone:white_mangrove_log; loot botanytrees:tree_drops/biomeswevegone/white_mangrove |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/white_mangrove (+20)]; mined biomeswevegone:white_mangrove_planks |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_pressure_plate (+1)]; mined biomeswevegone:white_mangrove_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/white_mangrove]; mined biomeswevegone:potted_white_mangrove_sapling, biomeswevegone:white_mangrove_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/white_mangrove |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_sign (+1)]; mined biomeswevegone:white_mangrove_sign |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_slab (+1)]; mined biomeswevegone:white_mangrove_slab |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_stairs (+1)]; mined biomeswevegone:white_mangrove_stairs |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:white_mangrove_trapdoor (+1)]; mined biomeswevegone:white_mangrove_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:white_mangrove_wood` | recipe crafting_shaped×1 [biomeswevegone:white_mangrove_wood]; mined biomeswevegone:white_mangrove_wood |
| Flora, decor & misc | `biomeswevegone:white_mushroom_stem` | mined biomeswevegone:white_mushroom_stem |
| Stone, sand & terrain blocks | `biomeswevegone:white_overgrown_dacite` | mined biomeswevegone:white_overgrown_dacite |
| Stone, sand & terrain blocks | `biomeswevegone:white_podzol_dacite` | mined biomeswevegone:white_podzol_dacite |
| Flora, decor & misc | `biomeswevegone:white_puffball_cap` | nutrition 1, saturation 0.4; mined biomeswevegone:white_puffball; loot biomeswevegone:chests/village/swamp/house |
| Flora, decor & misc | `biomeswevegone:white_puffball_spores` | recipe create:milling×1 [create:milling/compat/biomeswevegone/white_puffball_cap]; mined biomeswevegone:potted_white_puffball, biomeswevegone:white_puffball; loot biomeswevegone:chests/village/salem/forager, biomeswevegone:chests/village/swamp/forager |
| Food & crops | `biomeswevegone:white_puffball_stew` | nutrition 9, saturation 18; recipe crafting_shapeless×1 [biomeswevegone:white_puffball_stew]; loot biomeswevegone:chests/village/salem/house |
| Flora, decor & misc | `biomeswevegone:white_sage` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/white_sage (+1)]; mined biomeswevegone:potted_white_sage, biomeswevegone:white_sage |
| Woodsets, boats & foliage | `biomeswevegone:white_sakura_leaves` | mined biomeswevegone:white_sakura_leaves; loot botanytrees:tree_drops/biomeswevegone/white_sakura |
| Flora, decor & misc | `biomeswevegone:white_sakura_petals` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/white_sakura_petals]; mined biomeswevegone:white_sakura_petals |
| Woodsets, boats & foliage | `biomeswevegone:white_sakura_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/white_sakura]; mined biomeswevegone:potted_white_sakura_sapling, biomeswevegone:white_sakura_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/white_sakura |
| Stone, sand & terrain blocks | `biomeswevegone:white_sand` | recipe crafting_shaped×1, create:milling×2, mekanism:crushing×1 [biomeswevegone:white_sand (+3)]; mined biomeswevegone:white_sand |
| Stone, sand & terrain blocks | `biomeswevegone:white_sandstone` | recipe crafting_shaped×1 [biomeswevegone:white_sandstone]; mined biomeswevegone:white_sandstone |
| Woodsets, boats & foliage | `biomeswevegone:white_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:white_sandstone_slab (+1)]; mined biomeswevegone:white_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:white_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:white_sandstone_stairs (+1)]; mined biomeswevegone:white_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:white_sandstone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:white_sandstone_wall (+1)]; mined biomeswevegone:white_sandstone_wall |
| Woodsets, boats & foliage | `biomeswevegone:willow_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/willow (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:willow_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:willow_bookshelf]; mined biomeswevegone:willow_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:willow_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:willow_button (+1)]; mined biomeswevegone:willow_button |
| Woodsets, boats & foliage | `biomeswevegone:willow_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:willow_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:willow_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:willow_crafting_table]; mined biomeswevegone:willow_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:willow_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_door (+1)]; mined biomeswevegone:willow_door |
| Woodsets, boats & foliage | `biomeswevegone:willow_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_fence (+1)]; mined biomeswevegone:willow_fence |
| Woodsets, boats & foliage | `biomeswevegone:willow_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_fence_gate (+1)]; mined biomeswevegone:willow_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:willow_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:willow_hanging_sign]; mined biomeswevegone:willow_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:willow_leaves` | mined biomeswevegone:willow_leaves; loot botanytrees:tree_drops/biomeswevegone/willow |
| Woodsets, boats & foliage | `biomeswevegone:willow_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/willow]; mined biomeswevegone:willow_log; loot botanytrees:tree_drops/biomeswevegone/willow |
| Woodsets, boats & foliage | `biomeswevegone:willow_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/willow (+20)]; mined biomeswevegone:willow_planks |
| Woodsets, boats & foliage | `biomeswevegone:willow_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_pressure_plate (+1)]; mined biomeswevegone:willow_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:willow_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/willow]; mined biomeswevegone:potted_willow_sapling, biomeswevegone:willow_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/willow |
| Woodsets, boats & foliage | `biomeswevegone:willow_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_sign (+1)]; mined biomeswevegone:willow_sign |
| Woodsets, boats & foliage | `biomeswevegone:willow_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_slab (+1)]; mined biomeswevegone:willow_slab |
| Woodsets, boats & foliage | `biomeswevegone:willow_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_stairs (+1)]; mined biomeswevegone:willow_stairs |
| Woodsets, boats & foliage | `biomeswevegone:willow_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:willow_trapdoor (+1)]; mined biomeswevegone:willow_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:willow_wood` | recipe crafting_shaped×1 [biomeswevegone:willow_wood]; mined biomeswevegone:willow_wood |
| Stone, sand & terrain blocks | `biomeswevegone:windswept_sand` | recipe create:milling×1, mekanism:crushing×1 [create:milling/compat/biomeswevegone/windswept_sandstone (+1)]; mined biomeswevegone:windswept_sand |
| Stone, sand & terrain blocks | `biomeswevegone:windswept_sandstone` | recipe crafting_shaped×1 [biomeswevegone:windswept_sandstone]; mined biomeswevegone:windswept_sandstone |
| Stone, sand & terrain blocks | `biomeswevegone:windswept_sandstone_pillar` | recipe crafting_shaped×1 [biomeswevegone:windswept_sandstone_pillar]; mined biomeswevegone:windswept_sandstone_pillar |
| Woodsets, boats & foliage | `biomeswevegone:windswept_sandstone_slab` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:windswept_sandstone_slab (+1)]; mined biomeswevegone:windswept_sandstone_slab |
| Woodsets, boats & foliage | `biomeswevegone:windswept_sandstone_stairs` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:windswept_sandstone_stairs (+1)]; mined biomeswevegone:windswept_sandstone_stairs |
| Stone, sand & terrain blocks | `biomeswevegone:windswept_sandstone_wall` | recipe crafting_shaped×1, stonecutting×1 [biomeswevegone:windswept_sandstone_wall (+1)]; mined biomeswevegone:windswept_sandstone_wall |
| Flora, decor & misc | `biomeswevegone:winter_cyclamen` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/winter_cyclamen (+1)]; mined biomeswevegone:potted_winter_cyclamen, biomeswevegone:winter_cyclamen |
| Flora, decor & misc | `biomeswevegone:winter_rose` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/winter_rose (+1)]; mined biomeswevegone:potted_winter_rose, biomeswevegone:winter_rose |
| Flora, decor & misc | `biomeswevegone:winter_rosy_wreath` | recipe crafting_shaped×1 [biomeswevegone:winter_rosy_wreath] |
| Flora, decor & misc | `biomeswevegone:winter_scilla` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/winter_scilla (+1)]; mined biomeswevegone:potted_winter_scilla, biomeswevegone:winter_scilla |
| Flora, decor & misc | `biomeswevegone:winter_succulent` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/winter_succulent]; mined biomeswevegone:potted_winter_succulent, biomeswevegone:winter_succulent |
| Flora, decor & misc | `biomeswevegone:witch_hazel_blossom` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/witch_hazel_blossom]; mined biomeswevegone:witch_hazel_blossom; loot biomeswevegone:chests/village/salem/house |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/witch_hazel (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:witch_hazel_bookshelf]; mined biomeswevegone:witch_hazel_bookshelf |
| Flora, decor & misc | `biomeswevegone:witch_hazel_branch` | mined biomeswevegone:witch_hazel_branch |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:witch_hazel_button (+1)]; mined biomeswevegone:witch_hazel_button |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:witch_hazel_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:witch_hazel_crafting_table]; mined biomeswevegone:witch_hazel_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_door (+1)]; mined biomeswevegone:witch_hazel_door |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_fence (+1)]; mined biomeswevegone:witch_hazel_fence |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_fence_gate (+1)]; mined biomeswevegone:witch_hazel_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:witch_hazel_hanging_sign]; mined biomeswevegone:witch_hazel_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_leaves` | mined biomeswevegone:witch_hazel_leaves; loot botanytrees:tree_drops/biomeswevegone/witch_hazel |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/witch_hazel]; mined biomeswevegone:witch_hazel_log; loot botanytrees:tree_drops/biomeswevegone/witch_hazel |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/witch_hazel (+20)]; mined biomeswevegone:witch_hazel_planks |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_pressure_plate (+1)]; mined biomeswevegone:witch_hazel_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/witch_hazel]; mined biomeswevegone:blooming_witch_hazel_leaves, biomeswevegone:potted_witch_hazel_sapling (+2); loot biomeswevegone:chests/village/salem/house, botanytrees:tree_drops/biomeswevegone/witch_hazel |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_sign (+1)]; mined biomeswevegone:witch_hazel_sign |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_slab (+1)]; mined biomeswevegone:witch_hazel_slab |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_stairs (+1)]; mined biomeswevegone:witch_hazel_stairs |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:witch_hazel_trapdoor (+1)]; mined biomeswevegone:witch_hazel_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:witch_hazel_wood` | recipe crafting_shaped×1 [biomeswevegone:witch_hazel_wood]; mined biomeswevegone:witch_hazel_wood |
| Flora, decor & misc | `biomeswevegone:wood_blewit` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/wood_blewit]; mined biomeswevegone:wood_blewit, biomeswevegone:wood_blewit_mushroom_block; loot biomeswevegone:chests/village/salem/forager, biomeswevegone:chests/village/swamp/forager, spectrum:chests/city_below/seed_vault_treasure |
| Flora, decor & misc | `biomeswevegone:wood_blewit_mushroom_block` | mined biomeswevegone:wood_blewit_mushroom_block |
| Flora, decor & misc | `biomeswevegone:wreath` | recipe crafting_shaped×1 [biomeswevegone:wreath] |
| Woodsets, boats & foliage | `biomeswevegone:yellow_birch_leaves` | mined biomeswevegone:yellow_birch_leaves; loot botanytrees:tree_drops/biomeswevegone/yellow_birch |
| Woodsets, boats & foliage | `biomeswevegone:yellow_birch_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/yellow_birch]; mined biomeswevegone:potted_yellow_birch_sapling, biomeswevegone:yellow_birch_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/yellow_birch |
| Flora, decor & misc | `biomeswevegone:yellow_daffodil` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/yellow_daffodil (+1)]; mined biomeswevegone:potted_yellow_daffodil, biomeswevegone:yellow_daffodil |
| Flora, decor & misc | `biomeswevegone:yellow_glow_bottle` | recipe crafting_shapeless×1 [biomeswevegone:yellow_glow_bottle]; mined biomeswevegone:yellow_glow_bottle |
| Flora, decor & misc | `biomeswevegone:yellow_glowcane_powder` | recipe crafting_shapeless×1, create:milling×1 [biomeswevegone:yellow_glowcane_powder (+1)] |
| Flora, decor & misc | `biomeswevegone:yellow_glowcane_shoot` | recipe agritechevolved:crop×1 [agritechevolved:planter/crop/biomeswevegone/yellow_glowcane_shoot]; mined biomeswevegone:yellow_glowcane; loot biomeswevegone:chests/village/swamp/forager |
| Woodsets, boats & foliage | `biomeswevegone:yellow_sakura_leaves` | mined biomeswevegone:yellow_sakura_leaves; loot botanytrees:tree_drops/biomeswevegone/yellow_sakura |
| Flora, decor & misc | `biomeswevegone:yellow_sakura_petals` | recipe botanypots:crop×1 [botanypots:biomeswevegone/crop/yellow_sakura_petals]; mined biomeswevegone:yellow_sakura_petals |
| Woodsets, boats & foliage | `biomeswevegone:yellow_sakura_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/yellow_sakura]; mined biomeswevegone:potted_yellow_sakura_sapling, biomeswevegone:yellow_sakura_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/yellow_sakura |
| Woodsets, boats & foliage | `biomeswevegone:yellow_spruce_leaves` | mined biomeswevegone:yellow_spruce_leaves; loot botanytrees:tree_drops/biomeswevegone/yellow_spruce |
| Woodsets, boats & foliage | `biomeswevegone:yellow_spruce_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/yellow_spruce]; mined biomeswevegone:potted_yellow_spruce_sapling, biomeswevegone:yellow_spruce_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/yellow_spruce |
| Flora, decor & misc | `biomeswevegone:yellow_tulip` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/biomeswevegone/yellow_tulip (+1)]; mined biomeswevegone:potted_yellow_tulip, biomeswevegone:yellow_tulip |
| Food & crops | `biomeswevegone:yucca_fruit` | nutrition 2, saturation 1.4; recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/yucca]; mined biomeswevegone:ripe_yucca_leaves, biomeswevegone:yucca_fruit; loot botanytrees:tree_drops/biomeswevegone/yucca |
| Woodsets, boats & foliage | `biomeswevegone:yucca_leaves` | mined biomeswevegone:yucca_leaves; loot botanytrees:tree_drops/biomeswevegone/yucca |
| Woodsets, boats & foliage | `biomeswevegone:yucca_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/yucca]; mined biomeswevegone:flowering_yucca_leaves, biomeswevegone:potted_yucca_sapling (+3); loot botanytrees:tree_drops/biomeswevegone/yucca |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_boat` | recipe ars_unification:cut×1, crafting_shaped×1, mekanism:sawing×1 [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/chest_boat/zelkova (+2)] |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_bookshelf` | recipe crafting_shaped×1 [biomeswevegone:zelkova_bookshelf]; mined biomeswevegone:zelkova_bookshelf |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_button` | recipe crafting_shapeless×1, create:cutting×1 [biomeswevegone:zelkova_button (+1)]; mined biomeswevegone:zelkova_button |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_chest_boat` | recipe crafting_shapeless×1 [biomeswevegone:zelkova_chest_boat] |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_crafting_table` | recipe crafting_shaped×1 [biomeswevegone:zelkova_crafting_table]; mined biomeswevegone:zelkova_crafting_table |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_door` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_door (+1)]; mined biomeswevegone:zelkova_door |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_fence` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_fence (+1)]; mined biomeswevegone:zelkova_fence |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_fence_gate (+1)]; mined biomeswevegone:zelkova_fence_gate |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_hanging_sign` | recipe crafting_shaped×1 [biomeswevegone:zelkova_hanging_sign]; mined biomeswevegone:zelkova_hanging_sign |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_leaves` | mined biomeswevegone:zelkova_leaves; loot botanytrees:tree_drops/biomeswevegone/zelkova |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_log` | recipe agritechevolved:tree×2 [agritechevolved:planter/tree/biomeswevegone/brown_zelkova (+1)]; mined biomeswevegone:zelkova_log; loot botanytrees:tree_drops/biomeswevegone/brown_zelkova, botanytrees:tree_drops/biomeswevegone/zelkova |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_planks` | recipe ars_unification:cut×7, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 (+1) [ars_unification:cut/mekanism/compat/biomeswevegone/sawing/boat/zelkova (+20)]; mined biomeswevegone:zelkova_planks |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_pressure_plate (+1)]; mined biomeswevegone:zelkova_pressure_plate |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/biomeswevegone/zelkova]; mined biomeswevegone:potted_zelkova_sapling, biomeswevegone:zelkova_leaves (+1); loot botanytrees:tree_drops/biomeswevegone/zelkova |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_sign` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_sign (+1)]; mined biomeswevegone:zelkova_sign |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_slab` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_slab (+1)]; mined biomeswevegone:zelkova_slab |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_stairs` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_stairs (+1)]; mined biomeswevegone:zelkova_stairs |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [biomeswevegone:zelkova_trapdoor (+1)]; mined biomeswevegone:zelkova_trapdoor |
| Woodsets, boats & foliage | `biomeswevegone:zelkova_wood` | recipe crafting_shaped×1 [biomeswevegone:zelkova_wood]; mined biomeswevegone:zelkova_wood |

## Integrations

- **Required dependencies:** [terrablender-neoforge](terrablender-neoforge.md), [corgilib](corgilib.md), [oh-the-trees-youll-grow](oh-the-trees-youll-grow.md), [geckolib](geckolib.md).
- **Order-cycle fix:** [feature-recycler](feature-recycler.md) prevents feature-order cycles with [terralith](terralith.md).
- **Compat datapack:** `lead-leylines-compat-recipes/data/fcbwg/` (165 Farmer's Cutting recipes).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Oh-The-Biomes-Weve-Gone-NeoForge-2.6.4.jar` (`META-INF/neoforge.mods.toml`, `biomeswevegone-common.mixins.json`).
- Config defaults: `.cache/mod-reference/server-config/biomeswevegone/{world_generation,trades,mob_spawn,misc}.json`.
- Pack datapacks: `pack/global_packs/required_data/lead-leylines-compat-recipes/data/fcbwg/`, `pack/global_packs/required_data/lead-leylines-load-fixes/`.
- Runtime data: `docs/mods/reference/data/oh-the-biomes-weve-gone.tsv` (1,183 rows).
