+++
path = "mods/terralith.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Terralith

Terralith (`terralith`, `Terralith_1.21.x_v2.6.2.jar`, `both` sides, MIT, authors `Starmute`, `catter1`, `Apollo`, `TheKingWhale`) is a datapack-as-mod Overworld overhaul adding **95** runtime biomes and **28** structures using only vanilla blocks. Total: **123** runtime rows (`0` items, blocks, or mobs).

Required dependencies: `lithostitched` `[1.7.7,)` (note `META-INF/neoforge.mods.toml` duplicates this `[[dependencies.terralith]]` block). `terralith.mixins.json` is empty (`0` mixins). Bundled JarJar libraries: none.

## In this pack

- **Pack config (`pack/config/terralith.json`, `docs/mods/configs.md:34`):**
  - `modules.terrain_slabs = false` (defers slab smoothing to [countereds-terrain-slabs](countereds-terrain-slabs.md)).
  - `modules.vanilla_stone_gen = false`.
  - `modules.recipe_changes = false`.
  - `modules.custom_structures = true`, `modules.skylands = true`, `modules.intro_message = true`.
- **Large climate datapack (`pack/global_packs/required_data/lead-leylines-large-climate/`):** Overrides `minecraft:temperature` (`firstOctave: -12`, `amplitudes: [1.3, 0.0, 1.0, 0.0, 0.45, 0.25]`) and `minecraft:vegetation` (`firstOctave: -11`, `amplitudes: [0.909, 1.0, 0.0, 0.45, 0.0, 0.25]`) to stretch biomes to Large Biomes scale inside TerraBlender regions.
- **Disabled vanilla stone blobs (`pack/global_packs/required_data/lead-leylines-no-vanilla-stone/`):** Removes `minecraft:ore_{andesite,diorite,granite}_{lower,upper}` from `#leadleylines:disabled_stone_hosts` (`#minecraft:is_overworld`, `#terralith:skylands`, `terralith:deep_warm_ocean`, and 5 `ars_elemental` biomes).
- **Feature-order cycle fix:** [feature-recycler](feature-recycler.md) resolves the `IllegalStateException: Feature order cycle found` crash between Terralith and [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md) (`docs/mods/worldgen.md:75`).

## Technical behaviour

- **Zero mixins:** `terralith.mixins.json` contains no mixin classes; all worldgen runs through datapack/Lithostitched data.
- **Data footprint:** `676` placed features, `613` configured features, `197` `.nbt` structures, `149` noise definitions, `97` biome entries/dir, `93` density functions, `65` loot tables, `61` template pools, `30` structures, `16` structure sets, `36` vanilla biome overrides, `144` lang keys.
- **Cristel Lib:** Generates `cristellib/terralith/structure_{toggle,placement}_config.json5` defaults.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Biome | `terralith:alpha_islands` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 75 spawn rows |
| Biome | `terralith:alpha_islands_winter` | temperature 0; in excessive_utilities:quantum_quarry, minecraft:overworld; 75 spawn rows |
| Biome | `terralith:alpine_grove` | temperature -0.2; in excessive_utilities:quantum_quarry, minecraft:overworld; 113 spawn rows |
| Biome | `terralith:alpine_highlands` | temperature 0.45; in excessive_utilities:quantum_quarry, minecraft:overworld; 97 spawn rows |
| Biome | `terralith:amethyst_canyon` | temperature 0.95; in excessive_utilities:quantum_quarry, minecraft:overworld; 104 spawn rows |
| Biome | `terralith:amethyst_rainforest` | temperature 0.95; in excessive_utilities:quantum_quarry, minecraft:overworld; 104 spawn rows |
| Biome | `terralith:ancient_sands` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 91 spawn rows |
| Biome | `terralith:arid_highlands` | temperature 1.6; in excessive_utilities:quantum_quarry, minecraft:overworld; 109 spawn rows |
| Biome | `terralith:ashen_savanna` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 106 spawn rows |
| Biome | `terralith:basalt_cliffs` | temperature 0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:birch_taiga` | temperature 0.22; in excessive_utilities:quantum_quarry, minecraft:overworld; 115 spawn rows |
| Biome | `terralith:blooming_plateau` | temperature 0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:blooming_valley` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 113 spawn rows |
| Biome | `terralith:brushland` | temperature 1.2; in excessive_utilities:quantum_quarry, minecraft:overworld; 95 spawn rows |
| Biome | `terralith:bryce_canyon` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 87 spawn rows |
| Biome | `terralith:caldera` | temperature 0.45; in excessive_utilities:quantum_quarry, minecraft:overworld; 92 spawn rows |
| Biome | `terralith:cave/andesite_caves` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/deep_caves` | temperature 0.6; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/diorite_caves` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/frostfire_caves` | temperature 0.8; in excessive_utilities:quantum_quarry, minecraft:overworld; 67 spawn rows |
| Biome | `terralith:cave/fungal_caves` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/granite_caves` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/infested_caves` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 71 spawn rows |
| Biome | `terralith:cave/mantle_caves` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/thermal_caves` | temperature 0.8; in excessive_utilities:quantum_quarry, minecraft:overworld; 79 spawn rows |
| Biome | `terralith:cave/tuff_caves` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:cave/underground_jungle` | temperature 0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 75 spawn rows |
| Biome | `terralith:cloud_forest` | temperature 0.25; in excessive_utilities:quantum_quarry, minecraft:overworld; 116 spawn rows |
| Biome | `terralith:cold_shrubland` | temperature 0.14; in excessive_utilities:quantum_quarry, minecraft:overworld; 98 spawn rows |
| Biome | `terralith:deep_warm_ocean` | temperature 0.5; in minecraft:overworld; 72 spawn rows |
| Biome | `terralith:desert_canyon` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 91 spawn rows |
| Biome | `terralith:desert_oasis` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 91 spawn rows |
| Biome | `terralith:desert_spires` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 91 spawn rows |
| Biome | `terralith:emerald_peaks` | temperature 0.1; in excessive_utilities:quantum_quarry, minecraft:overworld; 97 spawn rows |
| Biome | `terralith:forested_highlands` | temperature 0.36; in excessive_utilities:quantum_quarry, minecraft:overworld; 97 spawn rows |
| Biome | `terralith:fractured_savanna` | temperature 1.1; in excessive_utilities:quantum_quarry, minecraft:overworld; 101 spawn rows |
| Biome | `terralith:frozen_cliffs` | temperature 0; in excessive_utilities:quantum_quarry, minecraft:overworld; 95 spawn rows |
| Biome | `terralith:glacial_chasm` | temperature 0; in excessive_utilities:quantum_quarry, minecraft:overworld; 95 spawn rows |
| Biome | `terralith:granite_cliffs` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:gravel_beach` | temperature 0.8; in excessive_utilities:quantum_quarry, minecraft:overworld; 81 spawn rows |
| Biome | `terralith:gravel_desert` | temperature 0.14; in excessive_utilities:quantum_quarry, minecraft:overworld; 96 spawn rows |
| Biome | `terralith:haze_mountain` | temperature 0.3; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:highlands` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 95 spawn rows |
| Biome | `terralith:hot_shrubland` | temperature 0.8; in excessive_utilities:quantum_quarry, minecraft:overworld; 85 spawn rows |
| Biome | `terralith:ice_marsh` | temperature 0.14; in excessive_utilities:quantum_quarry, minecraft:overworld; 118 spawn rows |
| Biome | `terralith:jungle_mountains` | temperature 0.95; in excessive_utilities:quantum_quarry, minecraft:overworld; 104 spawn rows |
| Biome | `terralith:lavender_forest` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 114 spawn rows |
| Biome | `terralith:lavender_valley` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 114 spawn rows |
| Biome | `terralith:lush_desert` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 91 spawn rows |
| Biome | `terralith:lush_valley` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:mirage_isles` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 70 spawn rows |
| Biome | `terralith:moonlight_grove` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 114 spawn rows |
| Biome | `terralith:moonlight_valley` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 114 spawn rows |
| Biome | `terralith:orchid_swamp` | temperature 0.8; in excessive_utilities:quantum_quarry, minecraft:overworld; 105 spawn rows |
| Biome | `terralith:painted_mountains` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 95 spawn rows |
| Biome | `terralith:red_oasis` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 89 spawn rows |
| Biome | `terralith:rocky_jungle` | temperature 0.95; in excessive_utilities:quantum_quarry, minecraft:overworld; 104 spawn rows |
| Biome | `terralith:rocky_mountains` | temperature 0.3; in excessive_utilities:quantum_quarry, minecraft:overworld; 97 spawn rows |
| Biome | `terralith:rocky_shrubland` | temperature 0.14; in excessive_utilities:quantum_quarry, minecraft:overworld; 98 spawn rows |
| Biome | `terralith:sakura_grove` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 115 spawn rows |
| Biome | `terralith:sakura_valley` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 115 spawn rows |
| Biome | `terralith:sandstone_valley` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 91 spawn rows |
| Biome | `terralith:savanna_badlands` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 103 spawn rows |
| Biome | `terralith:savanna_slopes` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 106 spawn rows |
| Biome | `terralith:scarlet_mountains` | temperature 0.1; in excessive_utilities:quantum_quarry, minecraft:overworld; 97 spawn rows |
| Biome | `terralith:shield` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 97 spawn rows |
| Biome | `terralith:shield_clearing` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 85 spawn rows |
| Biome | `terralith:shrubland` | temperature 1.2; in excessive_utilities:quantum_quarry, minecraft:overworld; 84 spawn rows |
| Biome | `terralith:siberian_grove` | temperature 0.13; in excessive_utilities:quantum_quarry, minecraft:overworld; 113 spawn rows |
| Biome | `terralith:siberian_taiga` | temperature 0.13; in excessive_utilities:quantum_quarry, minecraft:overworld; 108 spawn rows |
| Biome | `terralith:skylands_autumn` | temperature 0.5; in minecraft:overworld; 70 spawn rows |
| Biome | `terralith:skylands_spring` | temperature 0.5; in minecraft:overworld; 69 spawn rows |
| Biome | `terralith:skylands_summer` | temperature 0.5; in minecraft:overworld; 71 spawn rows |
| Biome | `terralith:skylands_winter` | temperature 0.2; in minecraft:overworld; 68 spawn rows |
| Biome | `terralith:snowy_badlands` | temperature 0; in excessive_utilities:quantum_quarry, minecraft:overworld; 99 spawn rows |
| Biome | `terralith:snowy_cherry_grove` | temperature 0.1; in excessive_utilities:quantum_quarry, minecraft:overworld; 123 spawn rows |
| Biome | `terralith:snowy_maple_forest` | temperature 0.1; in excessive_utilities:quantum_quarry, minecraft:overworld; 113 spawn rows |
| Biome | `terralith:snowy_shield` | temperature 0.1; in excessive_utilities:quantum_quarry, minecraft:overworld; 113 spawn rows |
| Biome | `terralith:steppe` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 95 spawn rows |
| Biome | `terralith:stony_spires` | temperature 0.7; in excessive_utilities:quantum_quarry, minecraft:overworld; 84 spawn rows |
| Biome | `terralith:temperate_highlands` | temperature 0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 113 spawn rows |
| Biome | `terralith:tropical_jungle` | temperature 0.95; in excessive_utilities:quantum_quarry, minecraft:overworld; 111 spawn rows |
| Biome | `terralith:valley_clearing` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 84 spawn rows |
| Biome | `terralith:volcanic_crater` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 85 spawn rows |
| Biome | `terralith:volcanic_peaks` | temperature 1; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:warm_river` | temperature 0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 85 spawn rows |
| Biome | `terralith:warped_mesa` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 78 spawn rows |
| Biome | `terralith:white_cliffs` | temperature 0.4; in excessive_utilities:quantum_quarry, minecraft:overworld; 80 spawn rows |
| Biome | `terralith:white_mesa` | temperature 2; in excessive_utilities:quantum_quarry, minecraft:overworld; 87 spawn rows |
| Biome | `terralith:windswept_spires` | temperature 0.2; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:wintry_forest` | temperature -0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 108 spawn rows |
| Biome | `terralith:wintry_lowlands` | temperature -0.5; in excessive_utilities:quantum_quarry, minecraft:overworld; 108 spawn rows |
| Biome | `terralith:yellowstone` | temperature 0.24775; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:yosemite_cliffs` | temperature 0.375; in excessive_utilities:quantum_quarry, minecraft:overworld; 86 spawn rows |
| Biome | `terralith:yosemite_lowlands` | temperature 0.25; in excessive_utilities:quantum_quarry, minecraft:overworld; 114 spawn rows |
| Structure | `terralith:desert_outpost` | minecraft:jigsaw, surface_structures; terralith:regular spacing 54/30; 3 biomes: minecraft:desert, terralith:desert_oasis, terralith:lush_desert |
| Structure | `terralith:fortified_desert_village` | minecraft:jigsaw, surface_structures; terralith:rare_village spacing 92/36; 3 biomes: minecraft:desert, terralith:desert_oasis, terralith:lush_desert |
| Structure | `terralith:fortified_village` | minecraft:jigsaw, surface_structures; terralith:rare_village spacing 92/36; 7 biomes: minecraft:meadow, minecraft:plains, minecraft:sunflower_plains (+4) |
| Structure | `terralith:glacial_hut` | minecraft:jigsaw, surface_structures; terralith:regular spacing 54/30; 1 biomes: terralith:glacial_chasm |
| Structure | `terralith:igloo` | minecraft:jigsaw, surface_structures; terralith:regular spacing 54/30; 1 biomes: terralith:snowy_cherry_grove |
| Structure | `terralith:mage_complex` | minecraft:jigsaw, surface_structures; terralith:mage spacing 56/32; 3 biomes: terralith:amethyst_rainforest, terralith:lavender_forest, terralith:moonlight_grove |
| Structure | `terralith:mage_tower` | minecraft:jigsaw, surface_structures; terralith:mage spacing 56/32; 4 biomes: terralith:amethyst_canyon, terralith:lavender_valley, terralith:mirage_isles (+1) |
| Structure | `terralith:mage_tower_autumn` | minecraft:jigsaw, fluid_springs; terralith:mage spacing 56/32; 1 biomes: terralith:skylands_autumn |
| Structure | `terralith:mage_tower_spring` | minecraft:jigsaw, fluid_springs; terralith:mage spacing 56/32; 1 biomes: terralith:skylands_spring |
| Structure | `terralith:mage_tower_summer` | minecraft:jigsaw, fluid_springs; terralith:mage spacing 56/32; 1 biomes: terralith:skylands_summer |
| Structure | `terralith:mage_tower_winter` | minecraft:jigsaw, fluid_springs; terralith:mage spacing 56/32; 1 biomes: terralith:skylands_winter |
| Structure | `terralith:rubble_desert` | minecraft:jigsaw, surface_structures; terralith:rubble spacing 52/40; 4 biomes: minecraft:desert, terralith:ancient_sands, terralith:desert_oasis (+1) |
| Structure | `terralith:rubble_forest` | minecraft:jigsaw, surface_structures; terralith:rubble spacing 52/40; 15 biomes: minecraft:birch_forest, minecraft:dark_forest, minecraft:flower_forest (+12) |
| Structure | `terralith:rubble_jungle` | minecraft:jigsaw, surface_structures; terralith:rubble spacing 52/40; 8 biomes: minecraft:bamboo_jungle, minecraft:jungle, minecraft:sparse_jungle (+5) |
| Structure | `terralith:rubble_mesa` | minecraft:jigsaw, surface_structures; terralith:rubble spacing 52/40; 10 biomes: minecraft:badlands, minecraft:eroded_badlands, minecraft:wooded_badlands (+7) |
| Structure | `terralith:rubble_mountain` | minecraft:jigsaw, surface_structures; terralith:rubble spacing 52/40; 10 biomes: minecraft:frozen_peaks, minecraft:jagged_peaks, minecraft:stony_peaks (+7) |
| Structure | `terralith:rubble_taiga` | minecraft:jigsaw, surface_structures; terralith:rubble spacing 52/40; 15 biomes: minecraft:grove, minecraft:old_growth_pine_taiga, minecraft:old_growth_spruce_taiga (+12) |
| Structure | `terralith:spire` | minecraft:jigsaw, surface_structures; terralith:rare_dungeon spacing 72/56; 1 biomes: minecraft:frozen_river |
| Structure | `terralith:underground/frosted_dungeon` | minecraft:jigsaw, surface_structures; terralith:underground_dungeon spacing 18/12; 1 biomes: terralith:cave/frostfire_caves |
| Structure | `terralith:underground/giant_bee_hive` | minecraft:jigsaw, surface_structures; terralith:underground spacing 22/6; 2 biomes: minecraft:lush_caves, terralith:cave/underground_jungle |
| Structure | `terralith:underground/mining_outpost` | minecraft:jigsaw, surface_structures; terralith:underground spacing 22/6; 1 biomes: terralith:cave/deep_caves |
| Structure | `terralith:underground/oak_cabin` | minecraft:jigsaw, surface_structures; terralith:underground spacing 22/6; 1 biomes: minecraft:lush_caves |
| Structure | `terralith:underground/old_refinery` | minecraft:jigsaw, surface_structures; terralith:underground spacing 22/6; 3 biomes: terralith:cave/deep_caves, terralith:cave/fungal_caves, terralith:cave/infested_caves |
| Structure | `terralith:underground/sunken_tower` | minecraft:jigsaw, surface_structures; terralith:underground spacing 22/6; 2 biomes: minecraft:lush_caves, terralith:cave/underground_jungle |
| Structure | `terralith:underground/witch_hut` | minecraft:jigsaw, surface_structures; in no structure set; 0 biomes: |
| Structure | `terralith:underground_cabin` | minecraft:jigsaw, surface_structures; in no structure set; 1 biomes: minecraft:lush_caves |
| Structure | `terralith:valley_lodge` | minecraft:jigsaw, surface_structures; terralith:regular spacing 54/30; 2 biomes: terralith:shield_clearing, terralith:valley_clearing |
| Structure | `terralith:witch_hut` | minecraft:jigsaw, surface_structures; terralith:regular spacing 54/30; 3 biomes: minecraft:swamp, terralith:ice_marsh, terralith:orchid_swamp |

## Integrations

- **Required dependency:** [lithostitched](lithostitched.md).
- **Coexistence & fixes:** [feature-recycler](feature-recycler.md) (with [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md)), [countereds-terrain-slabs](countereds-terrain-slabs.md) (`terrain_slabs = false`), [terrablender-neoforge](terrablender-neoforge.md) (region size `6`), [regions-unexplored](regions-unexplored.md), and Stardust companion [nullscape](nullscape.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Terralith_1.21.x_v2.6.2.jar` (`META-INF/neoforge.mods.toml`, `terralith.mixins.json`).
- Pack config & datapacks: `pack/config/terralith.json`, `pack/global_packs/required_data/lead-leylines-large-climate/`, `pack/global_packs/required_data/lead-leylines-no-vanilla-stone/`.
- Runtime data: `docs/mods/reference/data/terralith.tsv` (123 rows).
