+++
path = "mods/regions-unexplored.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Regions Unexplored

Regions Unexplored (`regions_unexplored`, `regions-unexplored-0.6.3-neoforge-21.1.jar`, `both` sides, MIT, author `Apollo`) adds **78** Overworld and Nether biomes, **1** mob (+ **2** misc entities), **140** non-item blocks, and **726** items (`2` empty-obtain rows: `tall_red_sandy_grass`, `tall_sandy_grass`). Total: **947** runtime rows.

Required dependencies: `minecraft` `[1.21, 1.21.1]`, `lithostitched` `[1.8.0,)`, `apollib` `[1.2.0,)`. Bundled JarJar library: `apollib` (`1.2.0-neoforge-21.1`).

## In this pack

- **Critical Lithostitched override (`pack/global_packs/required_data/lead-leylines-ru-in-structure/`):** Drops `lithostitched:in_structure` `block_predicate_filter` steps from **8** placed features (`patch/ash_vents_inferno`, `patch/cave_bioshrooms`, `patch/dropleaf`, `patch/prismarite_cluster`, `patch/redstone_bud`, `patch/redstone_bulb`, `special/lava_fall`, `special/overworld_lava_delta`) to prevent dedicated-server deadlocks (`docs/mods/worldgen.md:73`, `docs/mods/configs.md:29`).
- **Pack `load-fixes` biome overrides (`pack/global_packs/required_data/lead-leylines-load-fixes/data/regions_unexplored/worldgen/biome/`):** Semantic diff against the jar confirms all 4 overrides (`eucalyptus_forest`, `rainforest`, `sparse_rainforest`, `tropics`) move `minecraft:ocelot` (`weight: 2`, `minCount: 1`, `maxCount: 1`) from the `"monster"` pool to `"creature"`.
- **Compat recipes (`pack/global_packs/required_data/lead-leylines-compat-recipes/`):** `data/fcru/` (**195** Farmer's Cutting recipes) and `data/create_ru_compat/` (**30** Create crushing recipes).
- **Default config (`.cache/mod-reference/server-config/regions_unexplored/common.json`, no pack override):** `weight_multiplier = 1.0`, `branch_mode = "place_branches"`, `custom_dirts = true`, `painted_planks = false`, `small_oak_trees = false`; all vanilla biome feature additions enabled.
- **Stale doc note:** `docs/mods/worldgen.md:17` still lists `0.6.2` while the installed jar is `0.6.3`.

## Technical behaviour

- **Mixins (`regions_unexplored.mixins.json`, 9 common; `regions_unexplored.neoforge.mixins.json` is empty):** `removals.BiomeListMixin`, `removals.HolderLookupMixin`, `BiomeMixin`, `CropPlacerMixin`, `EatBlockGoalMixin`, `NetherrackBlockMixin`, `TrunkPlacerDirtMixin`, `VillagerProfessionAccessor`, `WorldCarverMixin`. Note `regions_unexplored.fabric.mixins.json` (`BeaconBlockEntityMixin`, `client.TerrainParticleMixin`) is **not** registered in `META-INF/neoforge.mods.toml`.
- **Data footprint:** `788` loot tables, `644` advancements, `638` recipes, `407` configured features, `305` placed features, `108` `lithostitched` entries, `79` biome entries/dir, `10` wolf variants, `3` damage types, `933` lang keys (`929` tooltip/description/message/advancement keys).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Biome | `regions_unexplored:alpha_grove` | temperature 0.6 in excessive_utilities:quantum_quarry, minecraft:overworld 110 spawn rows |
| Biome | `regions_unexplored:ancient_delta` | temperature 1.125 in excessive_utilities:quantum_quarry, minecraft:overworld 81 spawn rows |
| Biome | `regions_unexplored:arid_mountains` | temperature 2 in excessive_utilities:quantum_quarry 87 spawn rows |
| Biome | `regions_unexplored:ashen_woodland` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 66 spawn rows |
| Biome | `regions_unexplored:autumnal_maple_forest` | temperature 0.25 in excessive_utilities:quantum_quarry, minecraft:overworld 112 spawn rows |
| Biome | `regions_unexplored:bamboo_forest` | temperature 0.875 in excessive_utilities:quantum_quarry, minecraft:overworld 111 spawn rows |
| Biome | `regions_unexplored:baobab_savanna` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `regions_unexplored:barley_fields` | temperature 0.75 in excessive_utilities:quantum_quarry 95 spawn rows |
| Biome | `regions_unexplored:bayou` | temperature 1 in excessive_utilities:quantum_quarry, minecraft:overworld 101 spawn rows |
| Biome | `regions_unexplored:bioshroom_caves` | temperature 1.25 in excessive_utilities:quantum_quarry, minecraft:overworld 81 spawn rows |
| Biome | `regions_unexplored:blackstone_basin` | temperature 2 in excessive_utilities:quantum_quarry_nether, minecraft:the_nether 54 spawn rows |
| Biome | `regions_unexplored:blackwood_taiga` | temperature 0.825 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `regions_unexplored:boreal_taiga` | temperature 0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 97 spawn rows |
| Biome | `regions_unexplored:chalk_cliffs` | temperature 0.775 in excessive_utilities:quantum_quarry, minecraft:overworld 79 spawn rows |
| Biome | `regions_unexplored:clover_plains` | temperature 1 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `regions_unexplored:cold_boreal_taiga` | temperature 0 in excessive_utilities:quantum_quarry, minecraft:overworld 94 spawn rows |
| Biome | `regions_unexplored:cold_deciduous_forest` | temperature -1.5 in excessive_utilities:quantum_quarry 94 spawn rows |
| Biome | `regions_unexplored:cold_river` | temperature 0.4 in excessive_utilities:quantum_quarry, minecraft:overworld 85 spawn rows |
| Biome | `regions_unexplored:deciduous_forest` | temperature 0.8 in excessive_utilities:quantum_quarry 111 spawn rows |
| Biome | `regions_unexplored:dry_bushland` | temperature 1.5 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `regions_unexplored:eucalyptus_forest` | temperature 1.3 in excessive_utilities:quantum_quarry, minecraft:overworld 103 spawn rows |
| Biome | `regions_unexplored:fen` | temperature 0.85 in excessive_utilities:quantum_quarry, minecraft:overworld 101 spawn rows |
| Biome | `regions_unexplored:flower_fields` | temperature 0.975 in excessive_utilities:quantum_quarry, minecraft:overworld 99 spawn rows |
| Biome | `regions_unexplored:frozen_pine_taiga` | temperature -0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `regions_unexplored:frozen_tundra` | temperature -0.3 in excessive_utilities:quantum_quarry 95 spawn rows |
| Biome | `regions_unexplored:fungal_fen` | temperature 1.15 in excessive_utilities:quantum_quarry, minecraft:overworld 103 spawn rows |
| Biome | `regions_unexplored:glistering_meadow` | temperature 2 in excessive_utilities:quantum_quarry_nether, minecraft:the_nether 53 spawn rows |
| Biome | `regions_unexplored:golden_boreal_taiga` | temperature 0.45 in excessive_utilities:quantum_quarry 97 spawn rows |
| Biome | `regions_unexplored:grassland` | temperature 0.85 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `regions_unexplored:grassy_beach` | temperature 0.85 in excessive_utilities:quantum_quarry, minecraft:overworld 82 spawn rows |
| Biome | `regions_unexplored:gravel_beach` | temperature 0.6 in excessive_utilities:quantum_quarry, minecraft:overworld 81 spawn rows |
| Biome | `regions_unexplored:highland_fields` | temperature 0.65 in excessive_utilities:quantum_quarry, minecraft:overworld 92 spawn rows |
| Biome | `regions_unexplored:hyacinth_deeps` | temperature 0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 87 spawn rows |
| Biome | `regions_unexplored:icy_heights` | temperature -1 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `regions_unexplored:infernal_holt` | temperature 2 in excessive_utilities:quantum_quarry_nether, minecraft:the_nether 53 spawn rows |
| Biome | `regions_unexplored:inferno` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 80 spawn rows |
| Biome | `regions_unexplored:joshua_desert` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `regions_unexplored:magnolia_woodland` | temperature 0.95 in excessive_utilities:quantum_quarry, minecraft:overworld 111 spawn rows |
| Biome | `regions_unexplored:maple_forest` | temperature 0.6 in excessive_utilities:quantum_quarry, minecraft:overworld 112 spawn rows |
| Biome | `regions_unexplored:marsh` | temperature 1 in excessive_utilities:quantum_quarry, minecraft:overworld 101 spawn rows |
| Biome | `regions_unexplored:mauve_hills` | temperature 1.1 in excessive_utilities:quantum_quarry 113 spawn rows |
| Biome | `regions_unexplored:mountains` | temperature 0.25 in excessive_utilities:quantum_quarry 87 spawn rows |
| Biome | `regions_unexplored:muddy_river` | temperature 0.6 in excessive_utilities:quantum_quarry, minecraft:overworld 85 spawn rows |
| Biome | `regions_unexplored:mycotoxic_undergrowth` | temperature 2 in excessive_utilities:quantum_quarry_nether, minecraft:the_nether 50 spawn rows |
| Biome | `regions_unexplored:old_growth_bayou` | temperature 1.2 in excessive_utilities:quantum_quarry, minecraft:overworld 100 spawn rows |
| Biome | `regions_unexplored:old_growth_boreal_taiga` | temperature 0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 97 spawn rows |
| Biome | `regions_unexplored:old_growth_forest` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 111 spawn rows |
| Biome | `regions_unexplored:old_growth_golden_boreal_taiga` | temperature 0.45 in excessive_utilities:quantum_quarry, minecraft:overworld 97 spawn rows |
| Biome | `regions_unexplored:orchard` | temperature 0.7 in excessive_utilities:quantum_quarry, minecraft:overworld 111 spawn rows |
| Biome | `regions_unexplored:outback` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 102 spawn rows |
| Biome | `regions_unexplored:pine_slopes` | temperature 0.4 in excessive_utilities:quantum_quarry, minecraft:overworld 86 spawn rows |
| Biome | `regions_unexplored:pine_taiga` | temperature 0.6 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `regions_unexplored:poppy_fields` | temperature 0.7 in excessive_utilities:quantum_quarry, minecraft:overworld 101 spawn rows |
| Biome | `regions_unexplored:prairie` | temperature 0.75 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `regions_unexplored:prismachasm` | temperature 0.925 in excessive_utilities:quantum_quarry, minecraft:overworld 79 spawn rows |
| Biome | `regions_unexplored:pumpkin_fields` | temperature 0.25 in excessive_utilities:quantum_quarry 95 spawn rows |
| Biome | `regions_unexplored:rainforest` | temperature 0.95 in excessive_utilities:quantum_quarry, minecraft:overworld 102 spawn rows |
| Biome | `regions_unexplored:redstone_abyss` | temperature 2 in excessive_utilities:quantum_quarry_nether 49 spawn rows |
| Biome | `regions_unexplored:redstone_caves` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 79 spawn rows |
| Biome | `regions_unexplored:redwoods` | temperature 1 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `regions_unexplored:rocky_meadow` | temperature 1.1 in excessive_utilities:quantum_quarry 94 spawn rows |
| Biome | `regions_unexplored:rocky_reef` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 86 spawn rows |
| Biome | `regions_unexplored:saguaro_desert` | temperature 2 in excessive_utilities:quantum_quarry, minecraft:overworld 94 spawn rows |
| Biome | `regions_unexplored:scorching_caves` | temperature 2 in excessive_utilities:quantum_quarry 80 spawn rows |
| Biome | `regions_unexplored:shrubland` | temperature 0.575 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `regions_unexplored:silver_birch_forest` | temperature 0.5 in excessive_utilities:quantum_quarry, minecraft:overworld 114 spawn rows |
| Biome | `regions_unexplored:sparse_rainforest` | temperature 0.95 in excessive_utilities:quantum_quarry, minecraft:overworld 103 spawn rows |
| Biome | `regions_unexplored:sparse_redwoods` | temperature 1 in excessive_utilities:quantum_quarry, minecraft:overworld 96 spawn rows |
| Biome | `regions_unexplored:spires` | temperature -2 in excessive_utilities:quantum_quarry, minecraft:overworld 95 spawn rows |
| Biome | `regions_unexplored:steppe` | temperature 1.5 in excessive_utilities:quantum_quarry 95 spawn rows |
| Biome | `regions_unexplored:temperate_grove` | temperature 0.725 in excessive_utilities:quantum_quarry 112 spawn rows |
| Biome | `regions_unexplored:towering_cliffs` | temperature 0.75 in excessive_utilities:quantum_quarry, minecraft:overworld 92 spawn rows |
| Biome | `regions_unexplored:tropical_river` | temperature 0.8 in excessive_utilities:quantum_quarry, minecraft:overworld 87 spawn rows |
| Biome | `regions_unexplored:tropics` | temperature 1.05 in excessive_utilities:quantum_quarry, minecraft:overworld 86 spawn rows |
| Biome | `regions_unexplored:tundra` | temperature -0.3 in excessive_utilities:quantum_quarry, minecraft:overworld 82 spawn rows |
| Biome | `regions_unexplored:willow_forest` | temperature 0.6 in excessive_utilities:quantum_quarry, minecraft:overworld 112 spawn rows |
| Biome | `regions_unexplored:windswept_maple_forest` | temperature 0.725 in excessive_utilities:quantum_quarry, minecraft:overworld 114 spawn rows |
| Biome | `regions_unexplored:wisteria_grove` | temperature 1.1 in excessive_utilities:quantum_quarry, minecraft:overworld 118 spawn rows |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entity | `regions_unexplored:ashen` | monster, health 20, damage 3, armor 2; spawns in 3 biomes: regions_unexplored:ashen_woodland, regions_unexplored:inferno, regions_unexplored:scorching_caves; placed in regions_unexplored:trial_chambers/ashen |
| Misc entity | `regions_unexplored:boat` | misc |
| Misc entity | `regions_unexplored:chest_boat` | misc |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Block (non-item) | `regions_unexplored:baobab_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:baobab_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:blackwood_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:blackwood_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:blue_bioshroom_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:blue_bioshroom_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:brimwood_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:brimwood_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:cobalt_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:cobalt_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:cypress_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:cypress_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:dead_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:dead_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:dropleaf_plant` | hardness 0 |
| Block (non-item) | `regions_unexplored:duskmelon` | hardness 0; recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/duskmelon_slice] |
| Block (non-item) | `regions_unexplored:eucalyptus_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:eucalyptus_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:giant_lily_pad` | hardness 0 |
| Block (non-item) | `regions_unexplored:glistering_ivy_plant` | hardness 0 |
| Block (non-item) | `regions_unexplored:green_bioshroom_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:green_bioshroom_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:hanging_earlight` | hardness 0 |
| Block (non-item) | `regions_unexplored:hanging_earlight_plant` | hardness 0 |
| Block (non-item) | `regions_unexplored:joshua_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:joshua_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:kapok_vines_plant` | hardness 0 |
| Block (non-item) | `regions_unexplored:kapok_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:kapok_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:larch_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:larch_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:magnolia_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:magnolia_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:maple_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:maple_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:palm_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:palm_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:pine_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:pine_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:pink_bioshroom_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:pink_bioshroom_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:potted_alpha_dandelion` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_alpha_rose` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_alpha_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_apple_oak_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_ashen_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_aster` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_bamboo_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_baobab_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_barrel_cactus` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_black_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_blackwood_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_bleeding_heart` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_blue_bioshroom` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_blue_lupine` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_blue_magnolia_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_blue_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_brimwood_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_brown_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_cave_hyssop` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_cobalt_earlight` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_cobalt_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_corpse_flower` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_cyan_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_cypress_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_daisy` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_day_lily` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_dead_pine_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_dead_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_dorcel` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_dusktrap` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_eucalyptus_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_felicia_daisy` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_fireweed` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_flowering_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_glistering_bloom` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_golden_larch_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_gray_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_green_bioshroom` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_green_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_hibiscus` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_hyssop` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_joshua_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_kapok_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_larch_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_lavender_wisteria_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_light_blue_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_light_gray_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_lime_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_magenta_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_magnolia_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_mallow` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_maple_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_meadow_sage` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_mycotoxic_daisy` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_orange_maple_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_orange_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_palm_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_pine_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_pink_bioshroom` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_pink_lupine` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_pink_magnolia_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_pink_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_poppy_bush` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_purple_lupine` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_purple_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_red_lupine` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_red_maple_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_red_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_redwood_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_saguaro_cactus_flower` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_salmon_poppy` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_salmon_poppy_bush` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_salmon_wisteria_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_silver_birch_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_sky_wisteria_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_small_oak_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_socotra_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_tsubaki` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_waratah` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_white_magnolia_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_white_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_white_trillium` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_willow_sapling` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_wilting_trillium` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_yellow_bioshroom` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_yellow_lupine` | hardness 0 |
| Block (non-item) | `regions_unexplored:potted_yellow_snowbelle` | hardness 0 |
| Block (non-item) | `regions_unexplored:redwood_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:redwood_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:salmonberry_bush` | hardness 0; recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/salmonberry] |
| Block (non-item) | `regions_unexplored:socotra_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:socotra_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:spanish_moss_plant` | hardness 0 |
| Block (non-item) | `regions_unexplored:willow_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:willow_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:wisteria_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:wisteria_wall_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:yellow_bioshroom_wall_hanging_sign` | hardness 1 |
| Block (non-item) | `regions_unexplored:yellow_bioshroom_wall_sign` | hardness 1 |
| Woodsets, branches, boats & foliage | `regions_unexplored:acacia_branch` | recipe crafting_shaped×1 [regions_unexplored:acacia_branch_from_acacia_log]; mined regions_unexplored:acacia_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:acacia_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/acacia_shrub (+1)]; mined regions_unexplored:acacia_shrub |
| Decor & misc | `regions_unexplored:alpha_dandelion` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/alpha_dandelion (+1)]; mined regions_unexplored:alpha_dandelion, regions_unexplored:potted_alpha_dandelion |
| Flora & food | `regions_unexplored:alpha_grass_block` | mined regions_unexplored:alpha_grass_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:alpha_leaves` | mined regions_unexplored:alpha_leaves; loot botanytrees:tree_drops/regions_unexplored/alpha |
| Woodsets, branches, boats & foliage | `regions_unexplored:alpha_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/alpha]; mined regions_unexplored:alpha_log; loot botanytrees:tree_drops/regions_unexplored/alpha |
| Woodsets, branches, boats & foliage | `regions_unexplored:alpha_planks` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/create/tag_runtime_generated/compat/regions_unexplored/alpha_to_alpha_planks (+1)]; mined regions_unexplored:alpha_planks |
| Flora & food | `regions_unexplored:alpha_rose` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/alpha_rose (+1)]; mined regions_unexplored:alpha_rose, regions_unexplored:potted_alpha_rose |
| Woodsets, branches, boats & foliage | `regions_unexplored:alpha_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/alpha]; mined regions_unexplored:alpha_leaves, regions_unexplored:alpha_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/alpha |
| Woodsets, branches, boats & foliage | `regions_unexplored:alpha_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/alpha_planks_to_alpha_slab (+1)]; mined regions_unexplored:alpha_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:alpha_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/alpha_planks_to_alpha_stairs (+1)]; mined regions_unexplored:alpha_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:apple_oak_leaves` | mined regions_unexplored:apple_oak_leaves; loot botanytrees:tree_drops/regions_unexplored/apple_oak |
| Woodsets, branches, boats & foliage | `regions_unexplored:apple_oak_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/apple_oak]; mined regions_unexplored:apple_oak_leaves, regions_unexplored:apple_oak_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/apple_oak |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:argillite` | mined regions_unexplored:argillite, regions_unexplored:argillite_grass_block |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:argillite_grass_block` | mined regions_unexplored:argillite_grass_block |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:ash` | recipe crafting_shaped×1 [regions_unexplored:ash]; mined regions_unexplored:ash |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:ash_vent` | mined regions_unexplored:ash_vent |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:ashen_dirt` | recipe crafting_shaped×3 [regions_unexplored:ashen_dirt_from_dirt (+2)]; mined regions_unexplored:ashen_dirt |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:ashen_grass` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/ashen_grass]; mined regions_unexplored:ashen_grass |
| Woodsets, branches, boats & foliage | `regions_unexplored:ashen_leaves` | mined regions_unexplored:ashen_leaves; loot botanytrees:tree_drops/regions_unexplored/ashen |
| Woodsets, branches, boats & foliage | `regions_unexplored:ashen_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/ashen]; mined regions_unexplored:ashen_log; loot botanytrees:tree_drops/regions_unexplored/ashen |
| Woodsets, branches, boats & foliage | `regions_unexplored:ashen_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/ashen (+1)]; mined regions_unexplored:ashen_leaves, regions_unexplored:ashen_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/ashen |
| Woodsets, branches, boats & foliage | `regions_unexplored:ashen_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/ashen_shrub (+1)]; mined regions_unexplored:ashen_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:ashen_wood` | recipe crafting_shaped×1 [regions_unexplored:ashen_wood]; mined regions_unexplored:ashen_wood |
| Decor & misc | `regions_unexplored:aster` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/aster (+1)]; mined regions_unexplored:aster, regions_unexplored:potted_aster |
| Woodsets, branches, boats & foliage | `regions_unexplored:bamboo_leaves` | mined regions_unexplored:bamboo_leaves; loot botanytrees:tree_drops/regions_unexplored/bamboo |
| Woodsets, branches, boats & foliage | `regions_unexplored:bamboo_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/bamboo]; mined regions_unexplored:bamboo_log; loot botanytrees:tree_drops/regions_unexplored/bamboo |
| Woodsets, branches, boats & foliage | `regions_unexplored:bamboo_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/bamboo]; mined regions_unexplored:bamboo_leaves, regions_unexplored:bamboo_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/bamboo |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_boat` | recipe crafting_shaped×1 [regions_unexplored:baobab_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_branch` | recipe crafting_shaped×1 [regions_unexplored:baobab_branch_from_baobab_log]; mined regions_unexplored:baobab_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_button (+1)]; mined regions_unexplored:baobab_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:baobab_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_door (+1)]; mined regions_unexplored:baobab_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_fence (+1)]; mined regions_unexplored:baobab_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_fence_gate (+1)]; mined regions_unexplored:baobab_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:baobab_hanging_sign]; mined regions_unexplored:baobab_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_leaves` | mined regions_unexplored:baobab_leaves; loot botanytrees:tree_drops/regions_unexplored/baobab |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/baobab]; mined regions_unexplored:baobab_log; loot botanytrees:tree_drops/regions_unexplored/baobab |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/baobab_door (+9)]; mined regions_unexplored:baobab_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_pressure_plate (+1)]; mined regions_unexplored:baobab_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/baobab (+1)]; mined regions_unexplored:baobab_leaves, regions_unexplored:baobab_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/baobab |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/baobab_shrub (+1)]; mined regions_unexplored:baobab_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_sign (+1)]; mined regions_unexplored:baobab_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_slab (+1)]; mined regions_unexplored:baobab_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_stairs (+1)]; mined regions_unexplored:baobab_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/baobab_planks_to_baobab_trapdoor (+1)]; mined regions_unexplored:baobab_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:baobab_wood` | recipe crafting_shaped×1 [regions_unexplored:baobab_wood]; mined regions_unexplored:baobab_wood |
| Decor & misc | `regions_unexplored:barley` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/barley]; mined regions_unexplored:barley |
| Flora & food | `regions_unexplored:barrel_cactus` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/barrel_cactus]; mined regions_unexplored:barrel_cactus, regions_unexplored:potted_barrel_cactus |
| Woodsets, branches, boats & foliage | `regions_unexplored:birch_branch` | recipe crafting_shaped×1 [regions_unexplored:birch_branch_from_birch_log]; mined regions_unexplored:birch_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:birch_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/birch_shrub (+1)]; mined regions_unexplored:birch_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:black_painted_planks` | mined regions_unexplored:black_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:black_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:black_painted_slab]; mined regions_unexplored:black_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:black_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:black_painted_stairs]; mined regions_unexplored:black_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:black_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/black_snowbelle (+2)]; mined regions_unexplored:black_snowbelle, regions_unexplored:potted_black_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_boat` | recipe crafting_shaped×1 [regions_unexplored:blackwood_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_branch` | recipe crafting_shaped×1 [regions_unexplored:blackwood_branch_from_blackwood_log]; mined regions_unexplored:blackwood_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_button (+1)]; mined regions_unexplored:blackwood_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:blackwood_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_door (+1)]; mined regions_unexplored:blackwood_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_fence (+1)]; mined regions_unexplored:blackwood_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_fence_gate (+1)]; mined regions_unexplored:blackwood_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:blackwood_hanging_sign]; mined regions_unexplored:blackwood_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_leaves` | mined regions_unexplored:blackwood_leaves; loot botanytrees:tree_drops/regions_unexplored/blackwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/blackwood]; mined regions_unexplored:blackwood_log; loot botanytrees:tree_drops/regions_unexplored/blackwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/blackwood_door (+9)]; mined regions_unexplored:blackwood_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_pressure_plate (+1)]; mined regions_unexplored:blackwood_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/blackwood (+1)]; mined regions_unexplored:blackwood_leaves, regions_unexplored:blackwood_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/blackwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/blackwood_shrub (+1)]; mined regions_unexplored:blackwood_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_sign (+1)]; mined regions_unexplored:blackwood_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_slab (+1)]; mined regions_unexplored:blackwood_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_stairs (+1)]; mined regions_unexplored:blackwood_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blackwood_planks_to_blackwood_trapdoor (+1)]; mined regions_unexplored:blackwood_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:blackwood_wood` | recipe crafting_shaped×1 [regions_unexplored:blackwood_wood]; mined regions_unexplored:blackwood_wood |
| Flora & food | `regions_unexplored:bladed_grass` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/bladed_grass]; mined regions_unexplored:bladed_grass, regions_unexplored:bladed_tall_grass; loot botanypots:botanypots/regions_unexplored/crop/bladed_tall_grass |
| Flora & food | `regions_unexplored:bladed_tall_grass` | loot botanypots:botanypots/regions_unexplored/crop/bladed_tall_grass |
| Decor & misc | `regions_unexplored:bleeding_heart` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/bleeding_heart (+1)]; mined regions_unexplored:bleeding_heart, regions_unexplored:potted_bleeding_heart |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom` | recipe crafting_shapeless×1 [regions_unexplored:blue_bioshroom_from_tall_blue_bioshroom]; mined regions_unexplored:blue_bioshroom, regions_unexplored:blue_bioshroom_block (+2); loot spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:blue_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:blue_bioshroom_block]; mined regions_unexplored:blue_bioshroom_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_button (+1)]; mined regions_unexplored:blue_bioshroom_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_door (+1)]; mined regions_unexplored:blue_bioshroom_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_fence (+1)]; mined regions_unexplored:blue_bioshroom_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_fence_gate (+1)]; mined regions_unexplored:blue_bioshroom_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:blue_bioshroom_hanging_sign]; mined regions_unexplored:blue_bioshroom_hanging_sign |
| Decor & misc | `regions_unexplored:blue_bioshroom_hyphae` | recipe crafting_shaped×1 [regions_unexplored:blue_bioshroom_hyphae]; mined regions_unexplored:blue_bioshroom_hyphae |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/blue_bioshroom_door (+9)]; mined regions_unexplored:blue_bioshroom_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_pressure_plate (+1)]; mined regions_unexplored:blue_bioshroom_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_sign (+1)]; mined regions_unexplored:blue_bioshroom_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_slab (+1)]; mined regions_unexplored:blue_bioshroom_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_stairs (+1)]; mined regions_unexplored:blue_bioshroom_stairs |
| Decor & misc | `regions_unexplored:blue_bioshroom_stem` | mined regions_unexplored:blue_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_bioshroom_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/blue_bioshroom_planks_to_blue_bioshroom_trapdoor (+1)]; mined regions_unexplored:blue_bioshroom_trapdoor |
| Decor & misc | `regions_unexplored:blue_lupine` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/blue_lupine (+1)]; mined regions_unexplored:blue_lupine, regions_unexplored:potted_blue_lupine |
| Flora & food | `regions_unexplored:blue_magnolia_flowers` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/blue_magnolia_flowers (+1)]; mined regions_unexplored:blue_magnolia_flowers |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_magnolia_leaves` | mined regions_unexplored:blue_magnolia_leaves; loot botanytrees:tree_drops/regions_unexplored/blue_magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_magnolia_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/blue_magnolia (+1)]; mined regions_unexplored:blue_magnolia_leaves, regions_unexplored:blue_magnolia_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/blue_magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_magnolia_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/blue_magnolia_shrub (+1)]; mined regions_unexplored:blue_magnolia_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_painted_planks` | mined regions_unexplored:blue_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:blue_painted_slab]; mined regions_unexplored:blue_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:blue_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:blue_painted_stairs]; mined regions_unexplored:blue_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:blue_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/blue_snowbelle (+2)]; mined regions_unexplored:blue_snowbelle, regions_unexplored:potted_blue_snowbelle |
| Decor & misc | `regions_unexplored:brimsprout` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/brimsprout]; mined regions_unexplored:brimsprout |
| Decor & misc | `regions_unexplored:brimsprout_nylium` | mined regions_unexplored:brimsprout_nylium |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_button (+1)]; mined regions_unexplored:brimwood_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_door (+1)]; mined regions_unexplored:brimwood_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_fence (+1)]; mined regions_unexplored:brimwood_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_fence_gate (+1)]; mined regions_unexplored:brimwood_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:brimwood_hanging_sign]; mined regions_unexplored:brimwood_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_leaves` | mined regions_unexplored:brimwood_leaves; loot botanytrees:tree_drops/regions_unexplored/brimwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/brimwood]; mined regions_unexplored:brimwood_log, regions_unexplored:brimwood_log_magma; loot botanytrees:tree_drops/regions_unexplored/brimwood |
| Decor & misc | `regions_unexplored:brimwood_log_magma` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/brimwood]; mined regions_unexplored:brimwood_log_magma; loot botanytrees:tree_drops/regions_unexplored/brimwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×3, farmersdelight:cutting×4 [ars_unification:cut/fcru/brimwood_door (+10)]; mined regions_unexplored:brimwood_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_pressure_plate (+1)]; mined regions_unexplored:brimwood_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/brimwood (+1)]; mined regions_unexplored:brimwood_leaves, regions_unexplored:brimwood_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/brimwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/brimwood_shrub (+1)]; mined regions_unexplored:brimwood_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_sign (+1)]; mined regions_unexplored:brimwood_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_slab (+1)]; mined regions_unexplored:brimwood_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_stairs (+1)]; mined regions_unexplored:brimwood_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/brimwood_planks_to_brimwood_trapdoor (+1)]; mined regions_unexplored:brimwood_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:brimwood_wood` | recipe crafting_shaped×2 [regions_unexplored:brimwood_wood (+1)]; mined regions_unexplored:brimwood_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:brown_painted_planks` | mined regions_unexplored:brown_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:brown_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:brown_painted_slab]; mined regions_unexplored:brown_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:brown_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:brown_painted_stairs]; mined regions_unexplored:brown_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:brown_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/brown_snowbelle (+2)]; mined regions_unexplored:brown_snowbelle, regions_unexplored:potted_brown_snowbelle |
| Flora & food | `regions_unexplored:cattail` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/cattail]; mined regions_unexplored:cattail |
| Decor & misc | `regions_unexplored:cave_hyssop` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/cave_hyssop]; mined regions_unexplored:cave_hyssop, regions_unexplored:potted_cave_hyssop |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:chalk` | mined regions_unexplored:chalk, regions_unexplored:chalk_grass_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:chalk_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [regions_unexplored:chalk_brick_slab (+1)]; mined regions_unexplored:chalk_brick_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:chalk_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [regions_unexplored:chalk_brick_stairs (+1)]; mined regions_unexplored:chalk_brick_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:chalk_bricks` | recipe crafting_shaped×1, stonecutting×4 [regions_unexplored:chalk_bricks (+4)]; mined regions_unexplored:chalk_bricks |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:chalk_grass_block` | recipe crafting_shaped×1 [regions_unexplored:chalk_grass_block]; mined regions_unexplored:chalk_grass_block |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:chalk_pillar` | recipe crafting_shaped×1, stonecutting×4 [regions_unexplored:chalk_pillar (+4)]; mined regions_unexplored:chalk_pillar |
| Woodsets, branches, boats & foliage | `regions_unexplored:chalk_slab` | recipe crafting_shaped×1, stonecutting×1 [regions_unexplored:chalk_slab (+1)]; mined regions_unexplored:chalk_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:chalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [regions_unexplored:chalk_stairs (+1)]; mined regions_unexplored:chalk_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:cherry_branch` | recipe crafting_shaped×1 [regions_unexplored:cherry_branch_from_cherry_log]; mined regions_unexplored:cherry_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:cherry_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/cherry_shrub (+1)]; mined regions_unexplored:cherry_shrub |
| Decor & misc | `regions_unexplored:clover` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/clover]; mined regions_unexplored:clover |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_button (+1)]; mined regions_unexplored:cobalt_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_door (+1)]; mined regions_unexplored:cobalt_door |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:cobalt_earlight` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/cobalt_earlight]; mined regions_unexplored:cobalt_earlight, regions_unexplored:potted_cobalt_earlight |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_fence (+1)]; mined regions_unexplored:cobalt_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_fence_gate (+1)]; mined regions_unexplored:cobalt_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:cobalt_hanging_sign]; mined regions_unexplored:cobalt_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/cobalt]; mined regions_unexplored:cobalt_log; loot botanytrees:tree_drops/regions_unexplored/cobalt |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:cobalt_nylium` | mined regions_unexplored:cobalt_nylium |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:cobalt_obsidian` | mined regions_unexplored:cobalt_obsidian |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/cobalt_door (+9)]; mined regions_unexplored:cobalt_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_pressure_plate (+1)]; mined regions_unexplored:cobalt_pressure_plate |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:cobalt_roots` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/cobalt_roots]; mined regions_unexplored:cobalt_roots |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_sapling` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/cobalt]; mined regions_unexplored:cobalt_sapling, regions_unexplored:cobalt_webbing (+1); loot botanytrees:tree_drops/regions_unexplored/cobalt |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_sign (+1)]; mined regions_unexplored:cobalt_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_slab (+1)]; mined regions_unexplored:cobalt_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_stairs (+1)]; mined regions_unexplored:cobalt_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cobalt_planks_to_cobalt_trapdoor (+1)]; mined regions_unexplored:cobalt_trapdoor |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:cobalt_webbing` | mined regions_unexplored:cobalt_webbing; loot botanytrees:tree_drops/regions_unexplored/cobalt |
| Woodsets, branches, boats & foliage | `regions_unexplored:cobalt_wood` | recipe crafting_shaped×1 [regions_unexplored:cobalt_wood]; mined regions_unexplored:cobalt_wood |
| Flora & food | `regions_unexplored:corpse_flower` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/corpse_flower]; mined regions_unexplored:corpse_flower, regions_unexplored:potted_corpse_flower |
| Woodsets, branches, boats & foliage | `regions_unexplored:cyan_painted_planks` | mined regions_unexplored:cyan_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:cyan_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:cyan_painted_slab]; mined regions_unexplored:cyan_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:cyan_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:cyan_painted_stairs]; mined regions_unexplored:cyan_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:cyan_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/cyan_snowbelle (+2)]; mined regions_unexplored:cyan_snowbelle, regions_unexplored:potted_cyan_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_boat` | recipe crafting_shaped×1 [regions_unexplored:cypress_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_branch` | recipe crafting_shaped×1 [regions_unexplored:cypress_branch_from_cypress_log]; mined regions_unexplored:cypress_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_button (+1)]; mined regions_unexplored:cypress_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:cypress_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_door (+1)]; mined regions_unexplored:cypress_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_fence (+1)]; mined regions_unexplored:cypress_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_fence_gate (+1)]; mined regions_unexplored:cypress_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:cypress_hanging_sign]; mined regions_unexplored:cypress_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_leaves` | mined regions_unexplored:cypress_leaves; loot botanytrees:tree_drops/regions_unexplored/cypress |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/cypress]; mined regions_unexplored:cypress_log; loot botanytrees:tree_drops/regions_unexplored/cypress |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/cypress_door (+9)]; mined regions_unexplored:cypress_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_pressure_plate (+1)]; mined regions_unexplored:cypress_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/cypress (+1)]; mined regions_unexplored:cypress_leaves, regions_unexplored:cypress_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/cypress |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/cypress_shrub (+1)]; mined regions_unexplored:cypress_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_sign (+1)]; mined regions_unexplored:cypress_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_slab (+1)]; mined regions_unexplored:cypress_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_stairs (+1)]; mined regions_unexplored:cypress_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/cypress_planks_to_cypress_trapdoor (+1)]; mined regions_unexplored:cypress_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:cypress_wood` | recipe crafting_shaped×1 [regions_unexplored:cypress_wood]; mined regions_unexplored:cypress_wood |
| Flora & food | `regions_unexplored:daisy` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/daisy (+1)]; mined regions_unexplored:daisy, regions_unexplored:potted_daisy |
| Woodsets, branches, boats & foliage | `regions_unexplored:dark_oak_branch` | recipe crafting_shaped×1 [regions_unexplored:dark_oak_branch_from_dark_oak_log]; mined regions_unexplored:dark_oak_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:dark_oak_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/dark_oak_shrub (+1)]; mined regions_unexplored:dark_oak_shrub |
| Flora & food | `regions_unexplored:day_lily` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/day_lily (+1)]; mined regions_unexplored:day_lily, regions_unexplored:potted_day_lily |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_boat` | recipe crafting_shaped×1 [regions_unexplored:dead_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_branch` | recipe crafting_shaped×1 [regions_unexplored:dead_branch_from_dead_log]; mined regions_unexplored:dead_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_button (+1)]; mined regions_unexplored:dead_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:dead_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_door (+1)]; mined regions_unexplored:dead_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_fence (+1)]; mined regions_unexplored:dead_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_fence_gate (+1)]; mined regions_unexplored:dead_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:dead_hanging_sign]; mined regions_unexplored:dead_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_leaves` | mined regions_unexplored:dead_leaves; loot botanytrees:tree_drops/regions_unexplored/dead |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/dead]; mined regions_unexplored:dead_log; loot botanytrees:tree_drops/regions_unexplored/dead |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_pine_leaves` | mined regions_unexplored:dead_pine_leaves; loot botanytrees:tree_drops/regions_unexplored/dead_pine |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_pine_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/dead_pine (+1)]; mined regions_unexplored:dead_pine_leaves, regions_unexplored:dead_pine_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/dead_pine |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_pine_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/dead_pine_shrub (+1)]; mined regions_unexplored:dead_pine_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/dead_door (+9)]; mined regions_unexplored:dead_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_pressure_plate (+1)]; mined regions_unexplored:dead_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/dead (+1)]; mined regions_unexplored:dead_leaves, regions_unexplored:dead_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/dead |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/dead_shrub (+1)]; mined regions_unexplored:dead_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_sign (+1)]; mined regions_unexplored:dead_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_slab (+1)]; mined regions_unexplored:dead_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_stairs (+1)]; mined regions_unexplored:dead_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/dead_planks_to_dead_trapdoor (+1)]; mined regions_unexplored:dead_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:dead_wood` | recipe crafting_shaped×1 [regions_unexplored:dead_wood]; mined regions_unexplored:dead_wood |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:deepslate_grass_block` | recipe crafting_shaped×1 [regions_unexplored:deepslate_grass_block]; mined regions_unexplored:deepslate_grass_block |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:deepslate_prismoss` | recipe crafting_shaped×1 [regions_unexplored:deepslate_prismoss]; mined regions_unexplored:deepslate_prismoss |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:deepslate_viridescent_nylium` | recipe crafting_shaped×1 [regions_unexplored:deepslate_viridescent_nylium]; mined regions_unexplored:deepslate_viridescent_nylium |
| Decor & misc | `regions_unexplored:dorcel` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/dorcel (+1)]; mined regions_unexplored:dorcel, regions_unexplored:potted_dorcel |
| Decor & misc | `regions_unexplored:dropleaf` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/dropleaf]; mined regions_unexplored:dropleaf |
| Flora & food | `regions_unexplored:duckweed` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/duckweed]; mined regions_unexplored:duckweed |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:duskmelon_slice` | nutrition 5, saturation 11; mined regions_unexplored:duskmelon |
| Decor & misc | `regions_unexplored:dusktrap` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/dusktrap]; mined regions_unexplored:dusktrap, regions_unexplored:potted_dusktrap |
| Decor & misc | `regions_unexplored:elephant_ear` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/elephant_ear]; mined regions_unexplored:elephant_ear |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_boat` | recipe crafting_shaped×1 [regions_unexplored:eucalyptus_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_branch` | recipe crafting_shaped×1 [regions_unexplored:eucalyptus_branch_from_eucalyptus_log]; mined regions_unexplored:eucalyptus_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_button (+1)]; mined regions_unexplored:eucalyptus_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:eucalyptus_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_door (+1)]; mined regions_unexplored:eucalyptus_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_fence (+1)]; mined regions_unexplored:eucalyptus_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_fence_gate (+1)]; mined regions_unexplored:eucalyptus_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:eucalyptus_hanging_sign]; mined regions_unexplored:eucalyptus_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_leaves` | mined regions_unexplored:eucalyptus_leaves; loot botanytrees:tree_drops/regions_unexplored/eucalyptus |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/eucalyptus]; mined regions_unexplored:eucalyptus_log; loot botanytrees:tree_drops/regions_unexplored/eucalyptus |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/eucalyptus_door (+9)]; mined regions_unexplored:eucalyptus_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_pressure_plate (+1)]; mined regions_unexplored:eucalyptus_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/eucalyptus (+1)]; mined regions_unexplored:eucalyptus_leaves, regions_unexplored:eucalyptus_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/eucalyptus |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/eucalyptus_shrub (+1)]; mined regions_unexplored:eucalyptus_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_sign (+1)]; mined regions_unexplored:eucalyptus_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_slab (+1)]; mined regions_unexplored:eucalyptus_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_stairs (+1)]; mined regions_unexplored:eucalyptus_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/eucalyptus_planks_to_eucalyptus_trapdoor (+1)]; mined regions_unexplored:eucalyptus_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:eucalyptus_wood` | recipe crafting_shaped×1 [regions_unexplored:eucalyptus_wood]; mined regions_unexplored:eucalyptus_wood |
| Flora & food | `regions_unexplored:felicia_daisy` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/felicia_daisy (+1)]; mined regions_unexplored:felicia_daisy, regions_unexplored:potted_felicia_daisy |
| Decor & misc | `regions_unexplored:fireweed` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/fireweed (+1)]; mined regions_unexplored:fireweed, regions_unexplored:potted_fireweed |
| Woodsets, branches, boats & foliage | `regions_unexplored:flowering_leaves` | mined regions_unexplored:flowering_leaves; loot botanytrees:tree_drops/regions_unexplored/flowering |
| Flora & food | `regions_unexplored:flowering_lily_pad` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/flowering_lily_pad]; mined regions_unexplored:flowering_lily_pad, regions_unexplored:giant_lily_pad |
| Woodsets, branches, boats & foliage | `regions_unexplored:flowering_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/flowering (+1)]; mined regions_unexplored:flowering_leaves, regions_unexplored:flowering_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/flowering |
| Woodsets, branches, boats & foliage | `regions_unexplored:flowering_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/flowering_shrub (+1)]; mined regions_unexplored:flowering_shrub |
| Flora & food | `regions_unexplored:frozen_grass` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/frozen_grass]; mined regions_unexplored:frozen_grass |
| Decor & misc | `regions_unexplored:glister_bulb` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/glister_bulb]; mined regions_unexplored:glister_bulb |
| Decor & misc | `regions_unexplored:glister_spire` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/glister_spire]; mined regions_unexplored:glister_spire |
| Decor & misc | `regions_unexplored:glistering_bloom` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/glistering_bloom (+1)]; mined regions_unexplored:glistering_bloom, regions_unexplored:potted_glistering_bloom |
| Flora & food | `regions_unexplored:glistering_fern` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/glistering_fern]; mined regions_unexplored:glistering_fern |
| Decor & misc | `regions_unexplored:glistering_ivy` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/glistering_ivy]; mined regions_unexplored:glistering_ivy |
| Decor & misc | `regions_unexplored:glistering_nylium` | mined regions_unexplored:glistering_nylium |
| Decor & misc | `regions_unexplored:glistering_sprout` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/glistering_sprout]; mined regions_unexplored:glistering_sprout |
| Decor & misc | `regions_unexplored:glistering_wart` | mined regions_unexplored:glistering_wart |
| Decor & misc | `regions_unexplored:glowing_blue_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:glowing_blue_bioshroom_block]; mined regions_unexplored:glowing_blue_bioshroom_block |
| Decor & misc | `regions_unexplored:glowing_green_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:glowing_green_bioshroom_block]; mined regions_unexplored:glowing_green_bioshroom_block |
| Decor & misc | `regions_unexplored:glowing_pink_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:glowing_pink_bioshroom_block]; mined regions_unexplored:glowing_pink_bioshroom_block |
| Decor & misc | `regions_unexplored:glowing_yellow_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:glowing_yellow_bioshroom_block]; mined regions_unexplored:glowing_yellow_bioshroom_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:golden_larch_leaves` | mined regions_unexplored:golden_larch_leaves; loot botanytrees:tree_drops/regions_unexplored/golden_larch |
| Woodsets, branches, boats & foliage | `regions_unexplored:golden_larch_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/golden_larch (+1)]; mined regions_unexplored:golden_larch_leaves, regions_unexplored:golden_larch_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/golden_larch |
| Woodsets, branches, boats & foliage | `regions_unexplored:golden_larch_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/golden_larch_shrub (+1)]; mined regions_unexplored:golden_larch_shrub |
| Flora & food | `regions_unexplored:grass_sprouts` | mined regions_unexplored:grass_sprouts |
| Woodsets, branches, boats & foliage | `regions_unexplored:gray_painted_planks` | mined regions_unexplored:gray_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:gray_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:gray_painted_slab]; mined regions_unexplored:gray_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:gray_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:gray_painted_stairs]; mined regions_unexplored:gray_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:gray_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/gray_snowbelle (+2)]; mined regions_unexplored:gray_snowbelle, regions_unexplored:potted_gray_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/cypress (+1)]; mined regions_unexplored:glowing_green_bioshroom_block, regions_unexplored:green_bioshroom (+2); loot botanytrees:tree_drops/regions_unexplored/green_bioshroom, spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:green_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:green_bioshroom_block]; mined regions_unexplored:green_bioshroom_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_button (+1)]; mined regions_unexplored:green_bioshroom_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_door (+1)]; mined regions_unexplored:green_bioshroom_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_fence (+1)]; mined regions_unexplored:green_bioshroom_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_fence_gate (+1)]; mined regions_unexplored:green_bioshroom_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:green_bioshroom_hanging_sign]; mined regions_unexplored:green_bioshroom_hanging_sign |
| Decor & misc | `regions_unexplored:green_bioshroom_hyphae` | recipe crafting_shaped×1 [regions_unexplored:green_bioshroom_hyphae]; mined regions_unexplored:green_bioshroom_hyphae |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/green_bioshroom_door (+9)]; mined regions_unexplored:green_bioshroom_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_pressure_plate (+1)]; mined regions_unexplored:green_bioshroom_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_sign (+1)]; mined regions_unexplored:green_bioshroom_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_slab (+1)]; mined regions_unexplored:green_bioshroom_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_stairs (+1)]; mined regions_unexplored:green_bioshroom_stairs |
| Decor & misc | `regions_unexplored:green_bioshroom_stem` | mined regions_unexplored:green_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_bioshroom_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/green_bioshroom_planks_to_green_bioshroom_trapdoor (+1)]; mined regions_unexplored:green_bioshroom_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_painted_planks` | mined regions_unexplored:green_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:green_painted_slab]; mined regions_unexplored:green_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:green_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:green_painted_stairs]; mined regions_unexplored:green_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:green_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/green_snowbelle (+2)]; mined regions_unexplored:green_snowbelle, regions_unexplored:potted_green_snowbelle |
| Decor & misc | `regions_unexplored:hanging_earlight_fruit` | nutrition 6, saturation 4.8; mined regions_unexplored:hanging_earlight |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:hanging_prismarite` | recipe crafting_shaped×1 [regions_unexplored:hanging_prismarite]; mined regions_unexplored:hanging_prismarite |
| Flora & food | `regions_unexplored:hibiscus` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/hibiscus (+1)]; mined regions_unexplored:hibiscus, regions_unexplored:potted_hibiscus |
| Decor & misc | `regions_unexplored:hyacinth_bloom` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/hyacinth_bloom]; mined regions_unexplored:hyacinth_bloom |
| Flora & food | `regions_unexplored:hyacinth_flowers` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/hyacinth_flowers]; mined regions_unexplored:hyacinth_flowers |
| Decor & misc | `regions_unexplored:hyacinth_lamp` | recipe crafting_shaped×1 [regions_unexplored:hyacinth_lamp]; mined regions_unexplored:hyacinth_lamp |
| Decor & misc | `regions_unexplored:hyssop` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/hyssop (+1)]; mined regions_unexplored:hyssop, regions_unexplored:potted_hyssop |
| Decor & misc | `regions_unexplored:icicle` | mined regions_unexplored:icicle |
| Decor & misc | `regions_unexplored:iridescent_ring` | recipe crafting_shaped×1 [regions_unexplored:iridescent_ring] |
| Decor & misc | `regions_unexplored:joshua_beard` | recipe crafting_shaped×1 [regions_unexplored:joshua_beard_from_joshua_log]; mined regions_unexplored:joshua_beard |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_boat` | recipe crafting_shaped×1 [regions_unexplored:joshua_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_button (+1)]; mined regions_unexplored:joshua_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:joshua_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_door (+1)]; mined regions_unexplored:joshua_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_fence (+1)]; mined regions_unexplored:joshua_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_fence_gate (+1)]; mined regions_unexplored:joshua_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:joshua_hanging_sign]; mined regions_unexplored:joshua_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_leaves` | mined regions_unexplored:joshua_leaves; loot botanytrees:tree_drops/regions_unexplored/joshua |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/joshua]; mined regions_unexplored:joshua_log; loot botanytrees:tree_drops/regions_unexplored/joshua |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/joshua_door (+9)]; mined regions_unexplored:joshua_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_pressure_plate (+1)]; mined regions_unexplored:joshua_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/joshua (+1)]; mined regions_unexplored:joshua_leaves, regions_unexplored:joshua_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/joshua |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/joshua_shrub (+1)]; mined regions_unexplored:joshua_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_sign (+1)]; mined regions_unexplored:joshua_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_slab (+1)]; mined regions_unexplored:joshua_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_stairs (+1)]; mined regions_unexplored:joshua_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/joshua_planks_to_joshua_trapdoor (+1)]; mined regions_unexplored:joshua_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:joshua_wood` | recipe crafting_shaped×1 [regions_unexplored:joshua_wood]; mined regions_unexplored:joshua_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:jungle_branch` | recipe crafting_shaped×1 [regions_unexplored:jungle_branch_from_jungle_log]; mined regions_unexplored:jungle_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:jungle_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/jungle_shrub (+1)]; mined regions_unexplored:jungle_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_boat` | recipe crafting_shaped×1 [regions_unexplored:kapok_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_branch` | recipe crafting_shaped×1 [regions_unexplored:kapok_branch_from_kapok_log]; mined regions_unexplored:kapok_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_button (+1)]; mined regions_unexplored:kapok_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:kapok_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_door (+1)]; mined regions_unexplored:kapok_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_fence (+1)]; mined regions_unexplored:kapok_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_fence_gate (+1)]; mined regions_unexplored:kapok_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:kapok_hanging_sign]; mined regions_unexplored:kapok_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_leaves` | mined regions_unexplored:kapok_leaves; loot botanytrees:tree_drops/regions_unexplored/kapok |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/kapok]; mined regions_unexplored:kapok_log; loot botanytrees:tree_drops/regions_unexplored/kapok |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/kapok_door (+9)]; mined regions_unexplored:kapok_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_pressure_plate (+1)]; mined regions_unexplored:kapok_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/kapok (+1)]; mined regions_unexplored:kapok_leaves, regions_unexplored:kapok_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/kapok |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/kapok_shrub (+1)]; mined regions_unexplored:kapok_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_sign (+1)]; mined regions_unexplored:kapok_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_slab (+1)]; mined regions_unexplored:kapok_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_stairs (+1)]; mined regions_unexplored:kapok_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/kapok_planks_to_kapok_trapdoor (+1)]; mined regions_unexplored:kapok_trapdoor |
| Flora & food | `regions_unexplored:kapok_vines` | recipe agritechevolved:tree×1, botanypots:crop×1 [agritechevolved:planter/tree/regions_unexplored/kapok (+1)]; mined regions_unexplored:kapok_vines |
| Woodsets, branches, boats & foliage | `regions_unexplored:kapok_wood` | recipe crafting_shaped×1 [regions_unexplored:kapok_wood]; mined regions_unexplored:kapok_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_boat` | recipe crafting_shaped×1 [regions_unexplored:larch_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_branch` | recipe crafting_shaped×1 [regions_unexplored:larch_branch_from_larch_log]; mined regions_unexplored:larch_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_button (+1)]; mined regions_unexplored:larch_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:larch_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_door (+1)]; mined regions_unexplored:larch_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_fence (+1)]; mined regions_unexplored:larch_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_fence_gate (+1)]; mined regions_unexplored:larch_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:larch_hanging_sign]; mined regions_unexplored:larch_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_leaves` | mined regions_unexplored:larch_leaves; loot botanytrees:tree_drops/regions_unexplored/larch |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_log` | recipe agritechevolved:tree×2 [agritechevolved:planter/tree/regions_unexplored/golden_larch (+1)]; mined regions_unexplored:larch_log; loot botanytrees:tree_drops/regions_unexplored/golden_larch, botanytrees:tree_drops/regions_unexplored/larch |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/larch_door (+9)]; mined regions_unexplored:larch_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_pressure_plate (+1)]; mined regions_unexplored:larch_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/larch (+1)]; mined regions_unexplored:larch_leaves, regions_unexplored:larch_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/larch |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/larch_shrub (+1)]; mined regions_unexplored:larch_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_sign (+1)]; mined regions_unexplored:larch_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_slab (+1)]; mined regions_unexplored:larch_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_stairs (+1)]; mined regions_unexplored:larch_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/larch_planks_to_larch_trapdoor (+1)]; mined regions_unexplored:larch_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:larch_wood` | recipe crafting_shaped×1 [regions_unexplored:larch_wood]; mined regions_unexplored:larch_wood |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:large_prismarite_cluster` | recipe crafting_shaped×1 [regions_unexplored:large_prismarite_cluster]; mined regions_unexplored:large_prismarite_cluster |
| Woodsets, branches, boats & foliage | `regions_unexplored:lavender_wisteria_leaves` | mined regions_unexplored:lavender_wisteria_leaves; loot botanytrees:tree_drops/regions_unexplored/lavender_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:lavender_wisteria_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/lavender_wisteria (+1)]; mined regions_unexplored:lavender_wisteria_leaves, regions_unexplored:lavender_wisteria_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/lavender_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:lavender_wisteria_shrub` | recipe crafting_shaped×1 [regions_unexplored:lavender_wisteria_shrub]; mined regions_unexplored:lavender_wisteria_shrub |
| Flora & food | `regions_unexplored:lavender_wisteria_vines` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/lavender_wisteria]; mined regions_unexplored:lavender_wisteria_vines |
| Woodsets, branches, boats & foliage | `regions_unexplored:light_blue_painted_planks` | mined regions_unexplored:light_blue_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:light_blue_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:light_blue_painted_slab]; mined regions_unexplored:light_blue_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:light_blue_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:light_blue_painted_stairs]; mined regions_unexplored:light_blue_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:light_blue_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/light_blue_snowbelle (+2)]; mined regions_unexplored:light_blue_snowbelle, regions_unexplored:potted_light_blue_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:light_gray_painted_planks` | mined regions_unexplored:light_gray_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:light_gray_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:light_gray_painted_slab]; mined regions_unexplored:light_gray_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:light_gray_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:light_gray_painted_stairs]; mined regions_unexplored:light_gray_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:light_gray_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/light_gray_snowbelle (+2)]; mined regions_unexplored:light_gray_snowbelle, regions_unexplored:potted_light_gray_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:lime_painted_planks` | mined regions_unexplored:lime_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:lime_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:lime_painted_slab]; mined regions_unexplored:lime_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:lime_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:lime_painted_stairs]; mined regions_unexplored:lime_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:lime_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/lime_snowbelle (+2)]; mined regions_unexplored:lime_snowbelle, regions_unexplored:potted_lime_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:magenta_painted_planks` | mined regions_unexplored:magenta_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:magenta_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:magenta_painted_slab]; mined regions_unexplored:magenta_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:magenta_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:magenta_painted_stairs]; mined regions_unexplored:magenta_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:magenta_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/magenta_snowbelle (+2)]; mined regions_unexplored:magenta_snowbelle, regions_unexplored:potted_magenta_snowbelle |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_boat` | recipe crafting_shaped×1 [regions_unexplored:magnolia_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_branch` | recipe crafting_shaped×1 [regions_unexplored:magnolia_branch_from_magnolia_log]; mined regions_unexplored:magnolia_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_button (+1)]; mined regions_unexplored:magnolia_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:magnolia_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_door (+1)]; mined regions_unexplored:magnolia_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_fence (+1)]; mined regions_unexplored:magnolia_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_fence_gate (+1)]; mined regions_unexplored:magnolia_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:magnolia_hanging_sign]; mined regions_unexplored:magnolia_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_leaves` | mined regions_unexplored:magnolia_leaves; loot botanytrees:tree_drops/regions_unexplored/magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_log` | recipe agritechevolved:tree×4 [agritechevolved:planter/tree/regions_unexplored/blue_magnolia (+3)]; mined regions_unexplored:magnolia_log; loot botanytrees:tree_drops/regions_unexplored/blue_magnolia, botanytrees:tree_drops/regions_unexplored/magnolia, botanytrees:tree_drops/regions_unexplored/pink_magnolia (+1) |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/magnolia_door (+9)]; mined regions_unexplored:magnolia_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_pressure_plate (+1)]; mined regions_unexplored:magnolia_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/magnolia (+1)]; mined regions_unexplored:magnolia_leaves, regions_unexplored:magnolia_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/magnolia_shrub (+1)]; mined regions_unexplored:magnolia_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_sign (+1)]; mined regions_unexplored:magnolia_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_slab (+1)]; mined regions_unexplored:magnolia_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_stairs (+1)]; mined regions_unexplored:magnolia_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/magnolia_planks_to_magnolia_trapdoor (+1)]; mined regions_unexplored:magnolia_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:magnolia_wood` | recipe crafting_shaped×1 [regions_unexplored:magnolia_wood]; mined regions_unexplored:magnolia_wood |
| Decor & misc | `regions_unexplored:mallow` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/mallow (+1)]; mined regions_unexplored:mallow, regions_unexplored:potted_mallow |
| Woodsets, branches, boats & foliage | `regions_unexplored:mangrove_branch` | recipe crafting_shaped×1 [regions_unexplored:mangrove_branch_from_mangrove_log]; mined regions_unexplored:mangrove_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:mangrove_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/mangrove_shrub (+1)]; mined regions_unexplored:mangrove_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_boat` | recipe crafting_shaped×1 [regions_unexplored:maple_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_branch` | recipe crafting_shaped×1 [regions_unexplored:maple_branch_from_maple_log]; mined regions_unexplored:maple_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_button (+1)]; mined regions_unexplored:maple_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:maple_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_door (+1)]; mined regions_unexplored:maple_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_fence (+1)]; mined regions_unexplored:maple_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_fence_gate (+1)]; mined regions_unexplored:maple_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:maple_hanging_sign]; mined regions_unexplored:maple_hanging_sign |
| Decor & misc | `regions_unexplored:maple_leaf_litter` | mined regions_unexplored:maple_leaf_litter |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_leaves` | mined regions_unexplored:maple_leaves; loot botanytrees:tree_drops/regions_unexplored/maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_log` | recipe agritechevolved:tree×3 [agritechevolved:planter/tree/regions_unexplored/maple (+2)]; mined regions_unexplored:maple_log; loot botanytrees:tree_drops/regions_unexplored/maple, botanytrees:tree_drops/regions_unexplored/orange_maple, botanytrees:tree_drops/regions_unexplored/red_maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/maple_door (+9)]; mined regions_unexplored:maple_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_pressure_plate (+1)]; mined regions_unexplored:maple_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/maple (+1)]; mined regions_unexplored:maple_leaves, regions_unexplored:maple_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/maple_shrub (+1)]; mined regions_unexplored:maple_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_sign (+1)]; mined regions_unexplored:maple_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_slab (+1)]; mined regions_unexplored:maple_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_stairs (+1)]; mined regions_unexplored:maple_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/maple_planks_to_maple_trapdoor (+1)]; mined regions_unexplored:maple_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:maple_wood` | recipe crafting_shaped×1 [regions_unexplored:maple_wood]; mined regions_unexplored:maple_wood |
| Flora & food | `regions_unexplored:meadow_sage` | nutrition 2, saturation 0.6; recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/meadow_sage (+1)]; mined regions_unexplored:meadow_sage, regions_unexplored:potted_meadow_sage |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:mossy_stone` | recipe blasting×1, crafting_shapeless×1, smelting×1 [regions_unexplored:mossy_stone (+2)]; mined regions_unexplored:mossy_stone |
| Flora & food | `regions_unexplored:mycotoxic_daisy` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/mycotoxic_daisy]; mined regions_unexplored:mycotoxic_daisy, regions_unexplored:potted_mycotoxic_daisy |
| Flora & food | `regions_unexplored:mycotoxic_grass` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/mycotoxic_grass]; mined regions_unexplored:mycotoxic_grass |
| Decor & misc | `regions_unexplored:mycotoxic_mushrooms` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/mycotoxic_mushrooms]; mined regions_unexplored:mycotoxic_mushrooms; loot spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:mycotoxic_nylium` | mined regions_unexplored:mycotoxic_nylium |
| Woodsets, branches, boats & foliage | `regions_unexplored:oak_branch` | recipe crafting_shaped×1 [regions_unexplored:oak_branch_from_oak_log]; mined regions_unexplored:oak_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:oak_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/oak_shrub (+1)]; mined regions_unexplored:oak_shrub |
| Flora & food | `regions_unexplored:orange_coneflower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/orange_coneflower (+1)]; mined regions_unexplored:orange_coneflower |
| Decor & misc | `regions_unexplored:orange_maple_leaf_litter` | mined regions_unexplored:orange_maple_leaf_litter |
| Woodsets, branches, boats & foliage | `regions_unexplored:orange_maple_leaves` | mined regions_unexplored:orange_maple_leaves; loot botanytrees:tree_drops/regions_unexplored/orange_maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:orange_maple_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/orange_maple (+1)]; mined regions_unexplored:orange_maple_leaves, regions_unexplored:orange_maple_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/orange_maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:orange_maple_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/orange_maple_shrub (+1)]; mined regions_unexplored:orange_maple_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:orange_painted_planks` | mined regions_unexplored:orange_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:orange_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:orange_painted_slab]; mined regions_unexplored:orange_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:orange_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:orange_painted_stairs]; mined regions_unexplored:orange_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:orange_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/orange_snowbelle (+2)]; mined regions_unexplored:orange_snowbelle, regions_unexplored:potted_orange_snowbelle |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:overgrown_bone_block` | recipe crafting_shapeless×1 [regions_unexplored:overgrown_bone_block]; mined regions_unexplored:overgrown_bone_block |
| Decor & misc | `regions_unexplored:palm_beard` | recipe crafting_shaped×1 [regions_unexplored:palm_beard_from_palm_log]; mined regions_unexplored:palm_beard |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_boat` | recipe crafting_shaped×1 [regions_unexplored:palm_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_button (+1)]; mined regions_unexplored:palm_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:palm_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_door (+1)]; mined regions_unexplored:palm_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_fence (+1)]; mined regions_unexplored:palm_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_fence_gate (+1)]; mined regions_unexplored:palm_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:palm_hanging_sign]; mined regions_unexplored:palm_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_leaves` | mined regions_unexplored:palm_leaves; loot botanytrees:tree_drops/regions_unexplored/palm |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/palm]; mined regions_unexplored:palm_log; loot botanytrees:tree_drops/regions_unexplored/palm |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/palm_door (+9)]; mined regions_unexplored:palm_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_pressure_plate (+1)]; mined regions_unexplored:palm_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/palm (+1)]; mined regions_unexplored:palm_leaves, regions_unexplored:palm_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/palm |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/palm_shrub (+1)]; mined regions_unexplored:palm_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_sign (+1)]; mined regions_unexplored:palm_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_slab (+1)]; mined regions_unexplored:palm_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_stairs (+1)]; mined regions_unexplored:palm_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/palm_planks_to_palm_trapdoor (+1)]; mined regions_unexplored:palm_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:palm_wood` | recipe crafting_shaped×1 [regions_unexplored:palm_wood]; mined regions_unexplored:palm_wood |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_coarse_dirt` | recipe crafting_shaped×1 [regions_unexplored:peat_coarse_dirt]; mined regions_unexplored:peat_coarse_dirt |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_dirt` | mined regions_unexplored:peat_dirt, regions_unexplored:peat_dirt_path (+2) |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_dirt_path` | recipe create:pressing×2 [create:pressing/peat_dirt_path (+1)]; mined regions_unexplored:peat_dirt_path |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_farmland` | mined regions_unexplored:peat_farmland |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_grass_block` | recipe create:filling×1 [create:filling/compat/regions_unexplored/peat_grass_block]; mined regions_unexplored:peat_grass_block |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_mud` | recipe create:mixing×1 [create:mixing/compat/regions_unexplored/peat_mud]; mined regions_unexplored:peat_mud |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:peat_podzol` | mined regions_unexplored:peat_podzol |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_boat` | recipe crafting_shaped×1 [regions_unexplored:pine_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_branch` | recipe crafting_shaped×1 [regions_unexplored:pine_branch_from_pine_log]; mined regions_unexplored:pine_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_button (+1)]; mined regions_unexplored:pine_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:pine_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_door (+1)]; mined regions_unexplored:pine_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_fence (+1)]; mined regions_unexplored:pine_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_fence_gate (+1)]; mined regions_unexplored:pine_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:pine_hanging_sign]; mined regions_unexplored:pine_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_leaves` | mined regions_unexplored:pine_leaves; loot botanytrees:tree_drops/regions_unexplored/pine |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_log` | recipe agritechevolved:tree×2 [agritechevolved:planter/tree/regions_unexplored/dead_pine (+1)]; mined regions_unexplored:pine_log; loot botanytrees:tree_drops/regions_unexplored/dead_pine, botanytrees:tree_drops/regions_unexplored/pine |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/pine_door (+9)]; mined regions_unexplored:pine_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_pressure_plate (+1)]; mined regions_unexplored:pine_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/pine (+1)]; mined regions_unexplored:pine_leaves, regions_unexplored:pine_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/pine |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/pine_shrub (+1)]; mined regions_unexplored:pine_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_sign (+1)]; mined regions_unexplored:pine_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_slab (+1)]; mined regions_unexplored:pine_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_stairs (+1)]; mined regions_unexplored:pine_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pine_planks_to_pine_trapdoor (+1)]; mined regions_unexplored:pine_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:pine_wood` | recipe crafting_shaped×1 [regions_unexplored:pine_wood]; mined regions_unexplored:pine_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom` | recipe crafting_shapeless×1 [regions_unexplored:pink_bioshroom_from_tall_pink_bioshroom]; mined regions_unexplored:glowing_pink_bioshroom_block, regions_unexplored:pink_bioshroom (+2); loot botanytrees:tree_drops/regions_unexplored/pink_bioshroom, spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:pink_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:pink_bioshroom_block]; mined regions_unexplored:pink_bioshroom_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_button (+1)]; mined regions_unexplored:pink_bioshroom_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_door (+1)]; mined regions_unexplored:pink_bioshroom_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_fence (+1)]; mined regions_unexplored:pink_bioshroom_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_fence_gate (+1)]; mined regions_unexplored:pink_bioshroom_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:pink_bioshroom_hanging_sign]; mined regions_unexplored:pink_bioshroom_hanging_sign |
| Decor & misc | `regions_unexplored:pink_bioshroom_hyphae` | recipe crafting_shaped×1 [regions_unexplored:pink_bioshroom_hyphae]; mined regions_unexplored:pink_bioshroom_hyphae |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/pink_bioshroom_door (+9)]; mined regions_unexplored:pink_bioshroom_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_pressure_plate (+1)]; mined regions_unexplored:pink_bioshroom_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_sign (+1)]; mined regions_unexplored:pink_bioshroom_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_slab (+1)]; mined regions_unexplored:pink_bioshroom_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_stairs (+1)]; mined regions_unexplored:pink_bioshroom_stairs |
| Decor & misc | `regions_unexplored:pink_bioshroom_stem` | mined regions_unexplored:pink_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_bioshroom_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/pink_bioshroom_planks_to_pink_bioshroom_trapdoor (+1)]; mined regions_unexplored:pink_bioshroom_trapdoor |
| Decor & misc | `regions_unexplored:pink_lupine` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/pink_lupine (+1)]; mined regions_unexplored:pink_lupine, regions_unexplored:potted_pink_lupine |
| Flora & food | `regions_unexplored:pink_magnolia_flowers` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/pink_magnolia_flowers (+1)]; mined regions_unexplored:pink_magnolia_flowers |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_magnolia_leaves` | mined regions_unexplored:pink_magnolia_leaves; loot botanytrees:tree_drops/regions_unexplored/pink_magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_magnolia_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/pink_magnolia (+1)]; mined regions_unexplored:pink_magnolia_leaves, regions_unexplored:pink_magnolia_sapling (+1); loot botanytrees:tree_drops/regions_unexplored/pink_magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_magnolia_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/pink_magnolia_shrub (+1)]; mined regions_unexplored:pink_magnolia_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_painted_planks` | mined regions_unexplored:pink_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:pink_painted_slab]; mined regions_unexplored:pink_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:pink_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:pink_painted_stairs]; mined regions_unexplored:pink_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:pink_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/pink_snowbelle (+2)]; mined regions_unexplored:pink_snowbelle, regions_unexplored:potted_pink_snowbelle |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:polished_chalk` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×4 [create_dragons_plus:sandpaper_polishing/regions_unexplored/chalk (+5)]; mined regions_unexplored:polished_chalk |
| Woodsets, branches, boats & foliage | `regions_unexplored:polished_chalk_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/regions_unexplored/chalk_slab (+2)]; mined regions_unexplored:polished_chalk_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:polished_chalk_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/regions_unexplored/chalk_stairs (+2)]; mined regions_unexplored:polished_chalk_stairs |
| Decor & misc | `regions_unexplored:poppy_bush` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/poppy_bush (+1)]; mined regions_unexplored:poppy_bush, regions_unexplored:potted_poppy_bush |
| Decor & misc | `regions_unexplored:prismaglass` | recipe crafting_shaped×1 [regions_unexplored:prismaglass]; mined regions_unexplored:prismaglass |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:prismarite_cluster` | mined regions_unexplored:prismarite_cluster |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:prismoss` | recipe crafting_shaped×1 [regions_unexplored:prismoss]; mined regions_unexplored:prismoss |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:prismoss_sprout` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/prismoss_sprout]; mined regions_unexplored:prismoss_sprout |
| Flora & food | `regions_unexplored:purple_coneflower` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/purple_coneflower (+1)]; mined regions_unexplored:purple_coneflower |
| Decor & misc | `regions_unexplored:purple_lupine` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/purple_lupine (+1)]; mined regions_unexplored:potted_purple_lupine, regions_unexplored:purple_lupine |
| Woodsets, branches, boats & foliage | `regions_unexplored:purple_painted_planks` | mined regions_unexplored:purple_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:purple_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:purple_painted_slab]; mined regions_unexplored:purple_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:purple_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:purple_painted_stairs]; mined regions_unexplored:purple_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:purple_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/purple_snowbelle (+2)]; mined regions_unexplored:potted_purple_snowbelle, regions_unexplored:purple_snowbelle |
| Decor & misc | `regions_unexplored:raw_redstone_block` | recipe crafting_shaped×1 [regions_unexplored:raw_redstone_block]; mined regions_unexplored:raw_redstone_block |
| Decor & misc | `regions_unexplored:red_lupine` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/red_lupine (+1)]; mined regions_unexplored:potted_red_lupine, regions_unexplored:red_lupine |
| Decor & misc | `regions_unexplored:red_maple_leaf_litter` | mined regions_unexplored:red_maple_leaf_litter |
| Woodsets, branches, boats & foliage | `regions_unexplored:red_maple_leaves` | mined regions_unexplored:red_maple_leaves; loot botanytrees:tree_drops/regions_unexplored/red_maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:red_maple_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/red_maple (+1)]; mined regions_unexplored:potted_red_maple_sapling, regions_unexplored:red_maple_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/red_maple |
| Woodsets, branches, boats & foliage | `regions_unexplored:red_maple_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/red_maple_shrub (+1)]; mined regions_unexplored:red_maple_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:red_painted_planks` | mined regions_unexplored:red_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:red_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:red_painted_slab]; mined regions_unexplored:red_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:red_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:red_painted_stairs]; mined regions_unexplored:red_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:red_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/red_snowbelle (+2)]; mined regions_unexplored:potted_red_snowbelle, regions_unexplored:red_snowbelle |
| Decor & misc | `regions_unexplored:redstone_bud` | recipe crafting_shaped×1 [regions_unexplored:redstone_bud]; mined regions_unexplored:redstone_bud |
| Decor & misc | `regions_unexplored:redstone_bulb` | mined regions_unexplored:redstone_bulb |
| Decor & misc | `regions_unexplored:redstone_spike` | mined regions_unexplored:redstone_spike |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_boat` | recipe crafting_shaped×1 [regions_unexplored:redwood_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_branch` | recipe crafting_shaped×1 [regions_unexplored:redwood_branch_from_redwood_log]; mined regions_unexplored:redwood_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_button (+1)]; mined regions_unexplored:redwood_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:redwood_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_door (+1)]; mined regions_unexplored:redwood_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_fence (+1)]; mined regions_unexplored:redwood_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_fence_gate (+1)]; mined regions_unexplored:redwood_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:redwood_hanging_sign]; mined regions_unexplored:redwood_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_leaves` | mined regions_unexplored:redwood_leaves; loot botanytrees:tree_drops/regions_unexplored/redwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/redwood]; mined regions_unexplored:redwood_log; loot botanytrees:tree_drops/regions_unexplored/redwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/redwood_door (+9)]; mined regions_unexplored:redwood_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_pressure_plate (+1)]; mined regions_unexplored:redwood_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/redwood (+1)]; mined regions_unexplored:potted_redwood_sapling, regions_unexplored:redwood_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/redwood |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/redwood_shrub (+1)]; mined regions_unexplored:redwood_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_sign (+1)]; mined regions_unexplored:redwood_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_slab (+1)]; mined regions_unexplored:redwood_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_stairs (+1)]; mined regions_unexplored:redwood_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/redwood_planks_to_redwood_trapdoor (+1)]; mined regions_unexplored:redwood_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:redwood_wood` | recipe crafting_shaped×1 [regions_unexplored:redwood_wood]; mined regions_unexplored:redwood_wood |
| Flora & food | `regions_unexplored:saguaro_cactus` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/saguaro_cactus]; mined regions_unexplored:saguaro_cactus |
| Flora & food | `regions_unexplored:saguaro_cactus_flower` | mined regions_unexplored:potted_saguaro_cactus_flower, regions_unexplored:saguaro_cactus_flower |
| Decor & misc | `regions_unexplored:salmon_poppy` | recipe agritechevolved:crop×1 [agritechevolved:planter/crop/regions_unexplored/salmon_poppy]; mined regions_unexplored:potted_salmon_poppy, regions_unexplored:salmon_poppy |
| Decor & misc | `regions_unexplored:salmon_poppy_bush` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/salmon_poppy_bush (+1)]; mined regions_unexplored:potted_salmon_poppy_bush, regions_unexplored:salmon_poppy_bush |
| Woodsets, branches, boats & foliage | `regions_unexplored:salmon_wisteria_leaves` | mined regions_unexplored:salmon_wisteria_leaves; loot botanytrees:tree_drops/regions_unexplored/salmon_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:salmon_wisteria_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/salmon_wisteria (+1)]; mined regions_unexplored:potted_salmon_wisteria_sapling, regions_unexplored:salmon_wisteria_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/salmon_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:salmon_wisteria_shrub` | recipe crafting_shaped×1 [regions_unexplored:salmon_wisteria_shrub]; mined regions_unexplored:salmon_wisteria_shrub |
| Flora & food | `regions_unexplored:salmon_wisteria_vines` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/salmon_wisteria]; mined regions_unexplored:salmon_wisteria_vines |
| Flora & food | `regions_unexplored:salmonberry` | nutrition 3, saturation 1.8; mined regions_unexplored:salmonberry_bush |
| Flora & food | `regions_unexplored:short_dead_grass` | mined regions_unexplored:short_dead_grass |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:short_red_sandy_grass` | mined regions_unexplored:short_red_sandy_grass, regions_unexplored:tall_red_sandy_grass |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:short_sandy_grass` | mined regions_unexplored:short_sandy_grass, regions_unexplored:tall_sandy_grass |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_coarse_dirt` | recipe crafting_shaped×1 [regions_unexplored:silt_coarse_dirt]; mined regions_unexplored:silt_coarse_dirt |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_dirt` | mined regions_unexplored:silt_dirt, regions_unexplored:silt_dirt_path (+2) |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_dirt_path` | recipe create:pressing×2 [create:pressing/silt_dirt_path (+1)]; mined regions_unexplored:silt_dirt_path |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_farmland` | mined regions_unexplored:silt_farmland |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_grass_block` | recipe create:filling×1 [create:filling/compat/regions_unexplored/silt_grass_block]; mined regions_unexplored:silt_grass_block |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_mud` | recipe create:mixing×1 [create:mixing/compat/regions_unexplored/silt_mud]; mined regions_unexplored:silt_mud |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:silt_podzol` | mined regions_unexplored:silt_podzol |
| Woodsets, branches, boats & foliage | `regions_unexplored:silver_birch_branch` | recipe crafting_shaped×1 [regions_unexplored:silver_birch_branch_from_silver_birch_log]; mined regions_unexplored:silver_birch_branch |
| Decor & misc | `regions_unexplored:silver_birch_leaf_litter` | mined regions_unexplored:silver_birch_leaf_litter |
| Woodsets, branches, boats & foliage | `regions_unexplored:silver_birch_leaves` | mined regions_unexplored:silver_birch_leaves; loot botanytrees:tree_drops/regions_unexplored/silver_birch |
| Woodsets, branches, boats & foliage | `regions_unexplored:silver_birch_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/silver_birch]; mined regions_unexplored:silver_birch_log; loot botanytrees:tree_drops/regions_unexplored/silver_birch |
| Woodsets, branches, boats & foliage | `regions_unexplored:silver_birch_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/silver_birch (+1)]; mined regions_unexplored:potted_silver_birch_sapling, regions_unexplored:silver_birch_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/silver_birch |
| Woodsets, branches, boats & foliage | `regions_unexplored:silver_birch_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/silver_birch_shrub (+1)]; mined regions_unexplored:silver_birch_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:silver_birch_wood` | recipe crafting_shaped×1 [regions_unexplored:silver_birch_wood]; mined regions_unexplored:silver_birch_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:sky_wisteria_leaves` | mined regions_unexplored:sky_wisteria_leaves; loot botanytrees:tree_drops/regions_unexplored/sky_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:sky_wisteria_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/sky_wisteria (+1)]; mined regions_unexplored:potted_sky_wisteria_sapling, regions_unexplored:sky_wisteria_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/sky_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:sky_wisteria_shrub` | recipe crafting_shaped×1 [regions_unexplored:sky_wisteria_shrub]; mined regions_unexplored:sky_wisteria_shrub |
| Flora & food | `regions_unexplored:sky_wisteria_vines` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/sky_wisteria]; mined regions_unexplored:sky_wisteria_vines |
| Woodsets, branches, boats & foliage | `regions_unexplored:small_oak_log` | mined regions_unexplored:small_oak_log; loot botanytrees:tree_drops/regions_unexplored/small_oak |
| Woodsets, branches, boats & foliage | `regions_unexplored:small_oak_sapling` | mined regions_unexplored:potted_small_oak_sapling, regions_unexplored:small_oak_sapling; loot botanytrees:tree_drops/regions_unexplored/small_oak |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_boat` | recipe crafting_shaped×1 [regions_unexplored:socotra_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_branch` | recipe crafting_shaped×1 [regions_unexplored:socotra_branch_from_socotra_log]; mined regions_unexplored:socotra_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_button (+1)]; mined regions_unexplored:socotra_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:socotra_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_door (+1)]; mined regions_unexplored:socotra_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_fence (+1)]; mined regions_unexplored:socotra_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_fence_gate (+1)]; mined regions_unexplored:socotra_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:socotra_hanging_sign]; mined regions_unexplored:socotra_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_leaves` | mined regions_unexplored:socotra_leaves; loot botanytrees:tree_drops/regions_unexplored/socotra |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/socotra]; mined regions_unexplored:socotra_log; loot botanytrees:tree_drops/regions_unexplored/socotra |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/socotra_door (+9)]; mined regions_unexplored:socotra_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_pressure_plate (+1)]; mined regions_unexplored:socotra_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/socotra (+1)]; mined regions_unexplored:potted_socotra_sapling, regions_unexplored:socotra_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/socotra |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/socotra_shrub (+1)]; mined regions_unexplored:socotra_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_sign (+1)]; mined regions_unexplored:socotra_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_slab (+1)]; mined regions_unexplored:socotra_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_stairs (+1)]; mined regions_unexplored:socotra_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/socotra_planks_to_socotra_trapdoor (+1)]; mined regions_unexplored:socotra_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:socotra_wood` | recipe crafting_shaped×1 [regions_unexplored:socotra_wood]; mined regions_unexplored:socotra_wood |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:spanish_moss` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/spanish_moss]; mined regions_unexplored:spanish_moss |
| Woodsets, branches, boats & foliage | `regions_unexplored:spruce_branch` | recipe crafting_shaped×1 [regions_unexplored:spruce_branch_from_spruce_log]; mined regions_unexplored:spruce_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:spruce_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/spruce_shrub (+1)]; mined regions_unexplored:spruce_shrub |
| Flora & food | `regions_unexplored:stone_grass_block` | recipe crafting_shaped×1 [regions_unexplored:stone_grass_block]; mined regions_unexplored:stone_grass_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_bamboo_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/bamboo_log (+2)]; mined regions_unexplored:stripped_bamboo_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_baobab_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/baobab_log (+2)]; mined regions_unexplored:stripped_baobab_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_baobab_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/baobab_wood (+3)]; mined regions_unexplored:stripped_baobab_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_blackwood_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/blackwood_log (+2)]; mined regions_unexplored:stripped_blackwood_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_blackwood_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/blackwood_wood (+3)]; mined regions_unexplored:stripped_blackwood_wood |
| Decor & misc | `regions_unexplored:stripped_blue_bioshroom_hyphae` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/blue_bioshroom_hyphae (+3)]; mined regions_unexplored:stripped_blue_bioshroom_hyphae |
| Decor & misc | `regions_unexplored:stripped_blue_bioshroom_stem` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/blue_bioshroom_stem (+2)]; mined regions_unexplored:stripped_blue_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_brimwood_log` | recipe ars_unification:cut×2, create:cutting×2, farmersdelight:cutting×2 [ars_unification:cut/fcru/brimwood_log (+5)]; mined regions_unexplored:stripped_brimwood_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_brimwood_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/brimwood_wood (+3)]; mined regions_unexplored:stripped_brimwood_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_cobalt_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/cobalt_log (+2)]; mined regions_unexplored:stripped_cobalt_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_cobalt_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/cobalt_wood (+3)]; mined regions_unexplored:stripped_cobalt_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_cypress_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/cypress_log (+2)]; mined regions_unexplored:stripped_cypress_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_cypress_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/cypress_wood (+3)]; mined regions_unexplored:stripped_cypress_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_dead_log` | recipe ars_unification:cut×2, create:cutting×2, farmersdelight:cutting×2 [ars_unification:cut/fcru/ashen_log (+5)]; mined regions_unexplored:stripped_dead_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_dead_wood` | recipe ars_unification:cut×2, crafting_shaped×1, create:cutting×2, farmersdelight:cutting×2 [ars_unification:cut/fcru/ashen_wood (+6)]; mined regions_unexplored:stripped_dead_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_eucalyptus_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/eucalyptus_log (+2)]; mined regions_unexplored:stripped_eucalyptus_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_eucalyptus_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/eucalyptus_wood (+3)]; mined regions_unexplored:stripped_eucalyptus_wood |
| Decor & misc | `regions_unexplored:stripped_green_bioshroom_hyphae` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/green_bioshroom_hyphae (+3)]; mined regions_unexplored:stripped_green_bioshroom_hyphae |
| Decor & misc | `regions_unexplored:stripped_green_bioshroom_stem` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/green_bioshroom_stem (+2)]; mined regions_unexplored:stripped_green_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_joshua_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/joshua_log (+2)]; mined regions_unexplored:stripped_joshua_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_joshua_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/joshua_wood (+3)]; mined regions_unexplored:stripped_joshua_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_kapok_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/kapok_log (+2)]; mined regions_unexplored:stripped_kapok_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_kapok_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/kapok_wood (+3)]; mined regions_unexplored:stripped_kapok_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_larch_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/larch_log (+2)]; mined regions_unexplored:stripped_larch_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_larch_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/larch_wood (+3)]; mined regions_unexplored:stripped_larch_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_magnolia_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/magnolia_log (+2)]; mined regions_unexplored:stripped_magnolia_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_magnolia_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/magnolia_wood (+3)]; mined regions_unexplored:stripped_magnolia_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_maple_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/maple_log (+2)]; mined regions_unexplored:stripped_maple_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_maple_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/maple_wood (+3)]; mined regions_unexplored:stripped_maple_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_palm_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/palm_log (+2)]; mined regions_unexplored:stripped_palm_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_palm_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/palm_wood (+3)]; mined regions_unexplored:stripped_palm_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_pine_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/pine_log (+2)]; mined regions_unexplored:stripped_pine_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_pine_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/pine_wood (+3)]; mined regions_unexplored:stripped_pine_wood |
| Decor & misc | `regions_unexplored:stripped_pink_bioshroom_hyphae` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/pink_bioshroom_hyphae (+3)]; mined regions_unexplored:stripped_pink_bioshroom_hyphae |
| Decor & misc | `regions_unexplored:stripped_pink_bioshroom_stem` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/pink_bioshroom_stem (+2)]; mined regions_unexplored:stripped_pink_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_redwood_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/redwood_log (+2)]; mined regions_unexplored:stripped_redwood_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_redwood_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/redwood_wood (+3)]; mined regions_unexplored:stripped_redwood_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_small_oak_log` | recipe create:cutting×1, farmersdelight:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/small_oak_log_to_stripped_small_oak_log (+1)]; mined regions_unexplored:stripped_small_oak_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_socotra_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/socotra_log (+2)]; mined regions_unexplored:stripped_socotra_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_socotra_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/socotra_wood (+3)]; mined regions_unexplored:stripped_socotra_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_willow_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/willow_log (+2)]; mined regions_unexplored:stripped_willow_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_willow_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/willow_wood (+3)]; mined regions_unexplored:stripped_willow_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_wisteria_log` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/mauve_log (+2)]; mined regions_unexplored:stripped_wisteria_log |
| Woodsets, branches, boats & foliage | `regions_unexplored:stripped_wisteria_wood` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/mauve_wood (+3)]; mined regions_unexplored:stripped_wisteria_wood |
| Decor & misc | `regions_unexplored:stripped_yellow_bioshroom_hyphae` | recipe ars_unification:cut×1, crafting_shaped×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/yellow_bioshroom_hyphae (+3)]; mined regions_unexplored:stripped_yellow_bioshroom_hyphae |
| Decor & misc | `regions_unexplored:stripped_yellow_bioshroom_stem` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/fcru/yellow_bioshroom_stem (+2)]; mined regions_unexplored:stripped_yellow_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:tall_blue_bioshroom` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/tall_blue_bioshroom (+1)]; mined regions_unexplored:tall_blue_bioshroom; loot spectrum:chests/city_below/seed_vault_treasure |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:tall_cobalt_earlight` | recipe botanypots:crop×1 [botanypots:regions_unexplored/crop/tall_cobalt_earlight]; mined regions_unexplored:tall_cobalt_earlight |
| Flora & food | `regions_unexplored:tall_dead_grass` | mined regions_unexplored:tall_dead_grass |
| Woodsets, branches, boats & foliage | `regions_unexplored:tall_green_bioshroom` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/tall_green_bioshroom (+1)]; mined regions_unexplored:tall_green_bioshroom; loot spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:tall_hyacinth_stock` | mined regions_unexplored:tall_hyacinth_stock |
| Woodsets, branches, boats & foliage | `regions_unexplored:tall_pink_bioshroom` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/tall_pink_bioshroom (+1)]; mined regions_unexplored:tall_pink_bioshroom; loot spectrum:chests/city_below/seed_vault_treasure |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:tall_red_sandy_grass` | Tall worldgen plant with no direct recipe/loot in runtime data. |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:tall_sandy_grass` | Tall worldgen plant with no direct recipe/loot in runtime data. |
| Woodsets, branches, boats & foliage | `regions_unexplored:tall_yellow_bioshroom` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/tall_yellow_bioshroom (+1)]; mined regions_unexplored:tall_yellow_bioshroom; loot spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:tassel` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/tassel (+1)]; mined regions_unexplored:tassel |
| Decor & misc | `regions_unexplored:tsubaki` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/tsubaki (+1)]; mined regions_unexplored:potted_tsubaki, regions_unexplored:tsubaki |
| Decor & misc | `regions_unexplored:viridescent_nylium` | recipe crafting_shaped×1 [regions_unexplored:viridescent_nylium]; mined regions_unexplored:viridescent_nylium |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:volcanic_ash` | mined regions_unexplored:volcanic_ash |
| Decor & misc | `regions_unexplored:waratah` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/waratah (+1)]; mined regions_unexplored:potted_waratah, regions_unexplored:waratah |
| Flora & food | `regions_unexplored:white_magnolia_flowers` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/white_magnolia_flowers (+1)]; mined regions_unexplored:white_magnolia_flowers |
| Woodsets, branches, boats & foliage | `regions_unexplored:white_magnolia_leaves` | mined regions_unexplored:white_magnolia_leaves; loot botanytrees:tree_drops/regions_unexplored/white_magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:white_magnolia_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/white_magnolia (+1)]; mined regions_unexplored:potted_white_magnolia_sapling, regions_unexplored:white_magnolia_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/white_magnolia |
| Woodsets, branches, boats & foliage | `regions_unexplored:white_magnolia_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/white_magnolia_shrub (+1)]; mined regions_unexplored:white_magnolia_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:white_painted_planks` | mined regions_unexplored:white_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:white_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:white_painted_slab]; mined regions_unexplored:white_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:white_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:white_painted_stairs]; mined regions_unexplored:white_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:white_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/white_snowbelle (+2)]; mined regions_unexplored:potted_white_snowbelle, regions_unexplored:white_snowbelle |
| Decor & misc | `regions_unexplored:white_trillium` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/white_trillium (+1)]; mined regions_unexplored:potted_white_trillium, regions_unexplored:white_trillium |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_boat` | recipe crafting_shaped×1 [regions_unexplored:willow_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_branch` | recipe crafting_shaped×1 [regions_unexplored:willow_branch_from_willow_log]; mined regions_unexplored:willow_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_button (+1)]; mined regions_unexplored:willow_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:willow_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_door (+1)]; mined regions_unexplored:willow_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_fence (+1)]; mined regions_unexplored:willow_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_fence_gate (+1)]; mined regions_unexplored:willow_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:willow_hanging_sign]; mined regions_unexplored:willow_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_leaves` | mined regions_unexplored:willow_leaves; loot botanytrees:tree_drops/regions_unexplored/willow |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_log` | recipe agritechevolved:tree×1 [agritechevolved:planter/tree/regions_unexplored/willow]; mined regions_unexplored:willow_log; loot botanytrees:tree_drops/regions_unexplored/willow |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/willow_door (+9)]; mined regions_unexplored:willow_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_pressure_plate (+1)]; mined regions_unexplored:willow_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_sapling` | recipe agritechevolved:tree×1, crafting_shapeless×1 [agritechevolved:planter/tree/regions_unexplored/willow (+1)]; mined regions_unexplored:potted_willow_sapling, regions_unexplored:willow_leaves (+1); loot botanytrees:tree_drops/regions_unexplored/willow |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_shrub` | recipe botanypots:crop×1, crafting_shaped×1 [botanypots:regions_unexplored/crop/willow_shrub (+1)]; mined regions_unexplored:willow_shrub |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_sign (+1)]; mined regions_unexplored:willow_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_slab (+1)]; mined regions_unexplored:willow_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_stairs (+1)]; mined regions_unexplored:willow_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/willow_planks_to_willow_trapdoor (+1)]; mined regions_unexplored:willow_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:willow_wood` | recipe crafting_shaped×1 [regions_unexplored:willow_wood]; mined regions_unexplored:willow_wood |
| Decor & misc | `regions_unexplored:wilting_trillium` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/wilting_trillium (+1)]; mined regions_unexplored:potted_wilting_trillium, regions_unexplored:wilting_trillium |
| Flora & food | `regions_unexplored:windswept_grass` | mined regions_unexplored:windswept_grass; loot botanypots:botanypots/regions_unexplored/crop/windswept_grass |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_boat` | recipe crafting_shaped×1 [regions_unexplored:wisteria_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_branch` | recipe crafting_shaped×1 [regions_unexplored:wisteria_branch_from_wisteria_log]; mined regions_unexplored:wisteria_branch |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_button (+1)]; mined regions_unexplored:wisteria_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_chest_boat` | recipe crafting_shapeless×1 [regions_unexplored:wisteria_chest_boat] |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_door (+1)]; mined regions_unexplored:wisteria_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_fence (+1)]; mined regions_unexplored:wisteria_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_fence_gate (+1)]; mined regions_unexplored:wisteria_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:wisteria_hanging_sign]; mined regions_unexplored:wisteria_hanging_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_log` | recipe agritechevolved:tree×3 [agritechevolved:planter/tree/regions_unexplored/lavender_wisteria (+2)]; mined regions_unexplored:wisteria_log; loot botanytrees:tree_drops/regions_unexplored/lavender_wisteria, botanytrees:tree_drops/regions_unexplored/salmon_wisteria, botanytrees:tree_drops/regions_unexplored/sky_wisteria |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/mauve_door (+9)]; mined regions_unexplored:wisteria_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_pressure_plate (+1)]; mined regions_unexplored:wisteria_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_sign (+1)]; mined regions_unexplored:wisteria_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_slab (+1)]; mined regions_unexplored:wisteria_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_stairs (+1)]; mined regions_unexplored:wisteria_stairs |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/wisteria_planks_to_wisteria_trapdoor (+1)]; mined regions_unexplored:wisteria_trapdoor |
| Woodsets, branches, boats & foliage | `regions_unexplored:wisteria_wood` | recipe crafting_shaped×1 [regions_unexplored:wisteria_wood]; mined regions_unexplored:wisteria_wood |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom` | recipe crafting_shapeless×1 [regions_unexplored:yellow_bioshroom_from_tall_yellow_bioshroom]; mined regions_unexplored:glowing_yellow_bioshroom_block, regions_unexplored:potted_yellow_bioshroom (+2); loot botanytrees:tree_drops/regions_unexplored/yellow_bioshroom, spectrum:chests/city_below/seed_vault_treasure |
| Decor & misc | `regions_unexplored:yellow_bioshroom_block` | recipe crafting_shaped×1 [regions_unexplored:yellow_bioshroom_block]; mined regions_unexplored:yellow_bioshroom_block |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_button (+1)]; mined regions_unexplored:yellow_bioshroom_button |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_door (+1)]; mined regions_unexplored:yellow_bioshroom_door |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_fence (+1)]; mined regions_unexplored:yellow_bioshroom_fence |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_fence_gate (+1)]; mined regions_unexplored:yellow_bioshroom_fence_gate |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_hanging_sign` | recipe crafting_shaped×1 [regions_unexplored:yellow_bioshroom_hanging_sign]; mined regions_unexplored:yellow_bioshroom_hanging_sign |
| Decor & misc | `regions_unexplored:yellow_bioshroom_hyphae` | recipe crafting_shaped×1 [regions_unexplored:yellow_bioshroom_hyphae]; mined regions_unexplored:yellow_bioshroom_hyphae |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_planks` | recipe ars_unification:cut×3, crafting_shapeless×1, create:cutting×2, farmersdelight:cutting×4 [ars_unification:cut/fcru/yellow_bioshroom_door (+9)]; mined regions_unexplored:yellow_bioshroom_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_pressure_plate (+1)]; mined regions_unexplored:yellow_bioshroom_pressure_plate |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_sign (+1)]; mined regions_unexplored:yellow_bioshroom_sign |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_slab (+1)]; mined regions_unexplored:yellow_bioshroom_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_stairs (+1)]; mined regions_unexplored:yellow_bioshroom_stairs |
| Decor & misc | `regions_unexplored:yellow_bioshroom_stem` | mined regions_unexplored:yellow_bioshroom_stem |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_bioshroom_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/regions_unexplored/yellow_bioshroom_planks_to_yellow_bioshroom_trapdoor (+1)]; mined regions_unexplored:yellow_bioshroom_trapdoor |
| Decor & misc | `regions_unexplored:yellow_lupine` | recipe agritechevolved:crop×1, botanypots:crop×1 [agritechevolved:planter/crop/regions_unexplored/yellow_lupine (+1)]; mined regions_unexplored:potted_yellow_lupine, regions_unexplored:yellow_lupine |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_painted_planks` | mined regions_unexplored:yellow_painted_planks |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_painted_slab` | recipe crafting_shaped×1 [regions_unexplored:yellow_painted_slab]; mined regions_unexplored:yellow_painted_slab |
| Woodsets, branches, boats & foliage | `regions_unexplored:yellow_painted_stairs` | recipe crafting_shaped×1 [regions_unexplored:yellow_painted_stairs]; mined regions_unexplored:yellow_painted_stairs |
| Stone, soil, crystal & terrain blocks | `regions_unexplored:yellow_snowbelle` | recipe agritechevolved:crop×1, botanypots:crop×1, crafting_shapeless×1 [agritechevolved:planter/crop/regions_unexplored/yellow_snowbelle (+2)]; mined regions_unexplored:potted_yellow_snowbelle, regions_unexplored:yellow_snowbelle |

## Integrations

- **Required dependency:** [lithostitched](lithostitched.md) (bundled `apollib` `1.2.0-neoforge-21.1`).
- **Compat datapack:** `lead-leylines-compat-recipes/data/{fcru,create_ru_compat}/` (`195` + `30` recipes).

## Needs a runtime test

- Keep `lead-leylines-ru-in-structure/` active whenever Regions Unexplored and [lithostitched](lithostitched.md) are both installed.

## Evidence

- Jar metadata: `regions-unexplored-0.6.3-neoforge-21.1.jar` (`META-INF/neoforge.mods.toml`, `regions_unexplored.mixins.json`, `regions_unexplored.neoforge.mixins.json`).
- Config defaults: `.cache/mod-reference/server-config/regions_unexplored/common.json`.
- Pack datapacks: `pack/global_packs/required_data/lead-leylines-ru-in-structure/`, `lead-leylines-load-fixes/data/regions_unexplored/`, `lead-leylines-compat-recipes/data/{fcru,create_ru_compat}/`.
- Runtime data: `docs/mods/reference/data/regions-unexplored.tsv` (947 rows).
