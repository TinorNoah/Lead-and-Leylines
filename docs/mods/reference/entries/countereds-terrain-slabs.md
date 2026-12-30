+++
path = "mods/countereds-terrain-slabs.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Countered's Terrain Slabs

Countered's Terrain Slabs (`terrain_slabs`, `terrain_slabs-neoforge-3.1.2.jar`, `both` sides, MIT, author `Countered!`) smooths world terrain slopes using **50** custom slab blocks across Overworld, Nether, and End biomes, supporting vegetation and snow placed directly on top of slabs. It registers **50** runtime items (`10` empty-obtain rows: `terrain_*_slab` blocks whose loot tables drop vanilla slabs or stone rather than themselves).

Required dependencies: `neoforge` `[21.1,)`, `minecraft` `[1.21.1,)`, `architectury` `[13.0.8,)`. Bundled JarJar library: `midnightlib` (`1.9.2+1.21.1-neoforge`).

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Companion pack setting (`pack/config/terralith.json`, `docs/mods/configs.md:34`):** [terralith](terralith.md) sets `modules.terrain_slabs = false` so Countered's Terrain Slabs is the sole terrain slab layer.
- **Default config (`.cache/mod-reference/server-config/terrain_slabs.json`, no pack override):**
  - `enableSlabGeneration = true`, `enableVegetationOnSlabs = true`, `enableSnowOnSlabs = true`.
  - `enableExperimentalFeatures = false`, `enableCornerSlabs = false`, `slabRunLength = 1`, `adjustSlabAo = 0.5`.
- **Nested biome modifier path:** Ships its 3 biome modifiers at `data/terrain_slabs/neoforge/biome_modifier/biome_modifier/add_slab_feature_{overworld,nether,end}.json` (an extra nested `biome_modifier/` directory; all target `step: "underground_structures"` and reference `terrain_slabs:slab_feature_placed`).

## Technical behaviour

- **Common mixins (`terrain_slabs.mixins.json`, 10 common):**
  - Worldgen: `feature.MixinDiskFeature`, `feature.MixinOreFeature`, `feature.WorldGenRegionMixin`.
  - On-top placement & targeting: `ontop.place.MixinBushBlock`, `ontop.place.MixinSeagrassBlock`, `ontop.place.MixinSnowLayer`, `ontop.render.MixinBlockStateBase`, `ontop.render.target.MixinRaytrace`.
  - Shovels: `shovel.MixinShovelItem`, `shovel.ShovelItemAccessor`.
- **NeoForge mixins (`terrain_slabs.neoforge.mixins.json`, 2 conditional + 2 client):**
  - `MixinPlugin` gates `compat.MixinEmbeddiumBlockRenderer` on `embeddium` and `compat.MixinSodiumBlockRenderer` on `sodium`.
  - Client: `MixinAmbientOcclusionFace`, `MixinModelBlockRenderer`.
- **Loot behaviour:** The 10 empty-obtain `terrain_*_slab` entries exist for generated terrain matching vanilla stone/sandstone/tuff/cobble; e.g., `terrain_stone_slab.json` drops `minecraft:stone_slab` (or `minecraft:cobblestone` when `generated = true` without Silk Touch).
- **Data footprint:** `52` loot tables, `41` advancements, `39` recipes, `29` `minecraft` block tags, `4` `terrain_slabs` block tags, `78` lang keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Nether & End slabs (9) | `terrain_slabs:basalt_slab` | recipe crafting_shaped×1 [terrain_slabs:basalt_slab]; mined terrain_slabs:basalt_slab |
| Terracotta slabs (9) | `terrain_slabs:black_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:black_terracotta_slab]; mined terrain_slabs:black_terracotta_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:blue_ice_slab` | recipe crafting_shaped×1 [terrain_slabs:blue_ice_slab]; mined terrain_slabs:blue_ice_slab |
| Terracotta slabs (9) | `terrain_slabs:brown_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:brown_terracotta_slab]; mined terrain_slabs:brown_terracotta_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:calcite_slab` | recipe crafting_shaped×1 [terrain_slabs:calcite_slab]; mined terrain_slabs:calcite_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:clay_slab` | recipe crafting_shaped×1 [terrain_slabs:clay_slab]; mined terrain_slabs:clay_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:coarse_slab` | recipe crafting_shaped×1 [terrain_slabs:coarse_slab]; mined terrain_slabs:coarse_slab |
| Nether & End slabs (9) | `terrain_slabs:crimson_nylium_slab` | recipe crafting_shaped×1 [terrain_slabs:crimson_nylium_slab]; mined terrain_slabs:crimson_nylium_slab |
| Terracotta slabs (9) | `terrain_slabs:cyan_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:cyan_terracotta_slab]; mined terrain_slabs:cyan_terracotta_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:deepslate_slab` | recipe crafting_shaped×1 [terrain_slabs:deepslate_slab]; mined terrain_slabs:deepslate_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:dirt_slab` | recipe crafting_shaped×1 [terrain_slabs:dirt_slab]; mined terrain_slabs:dirt_slab |
| Nether & End slabs (9) | `terrain_slabs:endstone_slab` | recipe crafting_shaped×1 [terrain_slabs:endstone_slab]; mined terrain_slabs:endstone_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:grass_slab` | recipe crafting_shaped×1 [terrain_slabs:grass_slab]; mined terrain_slabs:grass_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:gravel_slab` | recipe crafting_shaped×1 [terrain_slabs:gravel_slab]; mined terrain_slabs:gravel_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:ice_slab` | recipe crafting_shaped×1 [terrain_slabs:ice_slab]; mined terrain_slabs:ice_slab |
| Terracotta slabs (9) | `terrain_slabs:light_blue_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:light_blue_terracotta_slab]; mined terrain_slabs:light_blue_terracotta_slab |
| Terracotta slabs (9) | `terrain_slabs:light_gray_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:light_gray_terracotta_slab]; mined terrain_slabs:light_gray_terracotta_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:moss_slab` | recipe crafting_shaped×1 [terrain_slabs:moss_slab]; mined terrain_slabs:moss_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:mud_slab` | recipe crafting_shaped×1 [terrain_slabs:mud_slab]; mined terrain_slabs:mud_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:mycelium_slab` | recipe crafting_shaped×1 [terrain_slabs:mycelium_slab]; mined terrain_slabs:mycelium_slab |
| Nether & End slabs (9) | `terrain_slabs:netherrack_slab` | recipe crafting_shaped×1 [terrain_slabs:netherrack_slab]; mined terrain_slabs:netherrack_slab |
| Terracotta slabs (9) | `terrain_slabs:orange_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:orange_terracotta_slab]; mined terrain_slabs:orange_terracotta_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:packed_ice_slab` | recipe crafting_shaped×1 [terrain_slabs:packed_ice_slab]; mined terrain_slabs:packed_ice_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:packed_mud_slab` | recipe crafting_shaped×1 [terrain_slabs:packed_mud_slab]; mined terrain_slabs:packed_mud_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:path_slab` | recipe crafting_shaped×1 [terrain_slabs:path_slab]; mined terrain_slabs:path_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:podzol_slab` | recipe crafting_shaped×1 [terrain_slabs:podzol_slab]; mined terrain_slabs:podzol_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:red_sand_slab` | recipe crafting_shaped×1 [terrain_slabs:red_sand_slab]; mined terrain_slabs:red_sand_slab |
| Terracotta slabs (9) | `terrain_slabs:red_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:red_terracotta_slab]; mined terrain_slabs:red_terracotta_slab |
| Soil, grass & mud slabs (12) | `terrain_slabs:rooted_dirt_slab` | recipe crafting_shaped×1 [terrain_slabs:rooted_dirt_slab]; mined terrain_slabs:rooted_dirt_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:sand_slab` | recipe crafting_shaped×1 [terrain_slabs:sand_slab]; mined terrain_slabs:sand_slab |
| Nether & End slabs (9) | `terrain_slabs:smooth_basalt_slab` | recipe crafting_shaped×1 [terrain_slabs:smooth_basalt_slab]; mined terrain_slabs:smooth_basalt_slab |
| Sand, ice & stone slabs (8) | `terrain_slabs:snow_slab` | recipe crafting_shaped×1 [terrain_slabs:snow_slab]; mined terrain_slabs:snow_slab |
| Nether & End slabs (9) | `terrain_slabs:soul_sand_slab` | recipe crafting_shaped×1 [terrain_slabs:soul_sand_slab]; mined terrain_slabs:soul_sand_slab |
| Nether & End slabs (9) | `terrain_slabs:soul_soil_slab` | recipe crafting_shaped×1 [terrain_slabs:soul_soil_slab]; mined terrain_slabs:soul_soil_slab |
| Terracotta slabs (9) | `terrain_slabs:terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:terracotta_slab]; mined terrain_slabs:terracotta_slab |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_andesite_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_blackstone_slab` | Worldgen terrain slab (mined terrain_slabs:terrain_blackstone_slab). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_cobbled_deepslate_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_cobblestone_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_diorite_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_granite_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_mossy_cobblestone_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_prismarine_slab` | Worldgen terrain slab (mined terrain_slabs:terrain_prismarine_slab). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_red_sandstone_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_sandstone_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_stone_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Vanilla-slab terrain variants (12) | `terrain_slabs:terrain_tuff_slab` | Worldgen terrain slab; drops corresponding vanilla slab/stone block (no self-drop/recipe). |
| Nether & End slabs (9) | `terrain_slabs:warped_nylium_slab` | recipe crafting_shaped×1 [terrain_slabs:warped_nylium_slab]; mined terrain_slabs:warped_nylium_slab |
| Terracotta slabs (9) | `terrain_slabs:white_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:white_terracotta_slab]; mined terrain_slabs:white_terracotta_slab |
| Terracotta slabs (9) | `terrain_slabs:yellow_terracotta_slab` | recipe crafting_shaped×1 [terrain_slabs:yellow_terracotta_slab]; mined terrain_slabs:yellow_terracotta_slab |

## Integrations

- **Required dependency:** [architectury-api](architectury-api.md).
- **Bundled library:** `midnightlib` (`1.9.2+1.21.1-neoforge`).
- **Pack pairing:** [terralith](terralith.md) disables `modules.terrain_slabs` in favor of this mod (`docs/mods/configs.md:34`).

## Needs a runtime test

- Verify the nested `biome_modifier/biome_modifier/add_slab_feature_*.json` path actually registers in-world slabs across Overworld, Nether, and End, and confirm `MixinSodiumBlockRenderer` / `MixinAmbientOcclusionFace` render slab lighting cleanly with the pack's renderer.

## Evidence

- Jar metadata & data: `terrain_slabs-neoforge-3.1.2.jar` (`META-INF/neoforge.mods.toml`, `terrain_slabs.mixins.json`, `terrain_slabs.neoforge.mixins.json`, `data/terrain_slabs/neoforge/biome_modifier/biome_modifier/`, `data/terrain_slabs/loot_table/blocks/terrain_stone_slab.json`).
- Decompiled source: `.cache/mod-reference/src/countereds-terrain-slabs/main/net/countered/terrainslabs/neoforge/mixin/compat/MixinPlugin.java`.
- Config defaults: `.cache/mod-reference/server-config/terrain_slabs.json`.
- Runtime data: `docs/mods/reference/data/countereds-terrain-slabs.tsv` (50 rows).
