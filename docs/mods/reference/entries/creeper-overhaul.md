+++
path = "mods/creeper-overhaul.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Creeper Overhaul

Creeper Overhaul (`creeperoverhaul`, `CreeperOverhaul-neoforge-1.21.1-4.0.6.jar`, `both` sides, All rights reserved, authors `Joosh` / `ThatGravyBoat`) adds 16 biome-specific creeper variants with custom models, animations, and behaviors (`34` TSV rows, `42` data files, `185` asset files, `62` lang keys, `72` main decompiled source files).

## In this pack

- **Build:** `CreeperOverhaul-neoforge-1.21.1-4.0.6.jar` (`sha1:5a07cc032df790e7d110ad3dedb7a76253ffd565`, CurseForge `561625` / file `6051279`, `side = "both"`, `pack/mods/creeper-overhaul.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "creeperoverhaul"`, `version = "4.0.6"`.
- **Dependencies:** Requires `geckolib` (`[4.5.5,)`, `AFTER`, `BOTH`), `resourcefulconfig` (`[3.0.0,)`, `AFTER`, `BOTH`), `neoforge` (`[21.0,)`, `BOTH`), and `minecraft` (`[1.21,)`, `BOTH`).
- **Bundled library:** `nested-resourceful-cosmetics-4j-1.0.3` (`10` decompiled files).
- **Mixins (`creeperoverhaul-common.mixins.json`, `defaultRequire = 1`):** `2` common (`IronGolemMixin`, `PlayerListMixin`), `2` client (`ClientPacketListenerMixin`, `LivingEntityRendererInvoker`), `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/creeperoverhaul.jsonc`):** `destroyBlocks = true`, `spawning.allowSpawning = true`, and all 16 per-variant spawn toggles (`allow*CreeperSpawning`) set to `true`.

## Creatures and NPCs

### Biome creepers (16)

| Name | ID | Notes |
|---|---|---|
| Badlands Creeper | `creeperoverhaul:badlands_creeper` | monster, health 30, damage 2; Obtain: spawns in 14 biomes: biomeswevegone:red_rock_peaks, biomeswevegone:red_rock_valley, biomeswevegone:rugged_badlands (+11); Used in: loot creeperoverhaul:entities/badlands_creeper |
| Bamboo Creeper | `creeperoverhaul:bamboo_creeper` | monster, health 20, damage 2; Obtain: spawns in 16 biomes: ars_elemental:flourishing_forest, biomeswevegone:crag_gardens, biomeswevegone:fragment_jungle (+13); Used in: loot creeperoverhaul:entities/bamboo_creeper |
| Beach Creeper | `creeperoverhaul:beach_creeper` | monster, health 15, damage 2; Obtain: spawns in 10 biomes: ars_elemental:cascading_forest, biomeswevegone:basalt_barrera, biomeswevegone:dacite_shore (+7); Used in: loot creeperoverhaul:entities/beach_creeper |
| Birch Creeper | `creeperoverhaul:birch_creeper` | monster, health 20, damage 2; Obtain: spawns in 4 biomes: minecraft:birch_forest, minecraft:old_growth_birch_forest, regions_unexplored:silver_birch_forest (+1); Used in: loot creeperoverhaul:entities/birch_creeper |
| Cave Creeper | `creeperoverhaul:cave_creeper` | monster, health 25, damage 2; Obtain: spawns in 186 biomes: ars_elemental:cascading_forest, ars_elemental:flashing_forest, ars_elemental:flourishing_forest (+183); Used in: loot creeperoverhaul:entities/cave_creeper |
| Dark Oak Creeper | `creeperoverhaul:dark_oak_creeper` | monster, health 20, damage 2; Obtain: spawns in 1 biomes: minecraft:dark_forest; Used in: loot creeperoverhaul:entities/dark_oak_creeper |
| Desert Creeper | `creeperoverhaul:desert_creeper` | monster, health 20, damage 2; Obtain: spawns in 14 biomes: biomeswevegone:atacama_outback, biomeswevegone:mojave_desert, biomeswevegone:windswept_desert (+11); Used in: loot creeperoverhaul:entities/desert_creeper |
| Dripstone Creeper | `creeperoverhaul:dripstone_creeper` | monster, health 12, damage 2; Obtain: spawns in 28 biomes: ars_elemental:vexing_caves, minecraft:dripstone_caves, minecraft:lush_caves (+25); Used in: loot creeperoverhaul:entities/dripstone_creeper |
| Hills Creeper | `creeperoverhaul:hills_creeper` | monster, health 30, damage 2; Obtain: spawns in 8 biomes: minecraft:windswept_forest, minecraft:windswept_gravelly_hills, minecraft:windswept_hills (+5); Used in: loot creeperoverhaul:entities/hills_creeper |
| Jungle Creeper | `creeperoverhaul:jungle_creeper` | monster, health 20, damage 2; Obtain: spawns in 16 biomes: ars_elemental:flourishing_forest, biomeswevegone:crag_gardens, biomeswevegone:fragment_jungle (+13); Used in: loot creeperoverhaul:entities/jungle_creeper |
| Mushroom Creeper | `creeperoverhaul:mushroom_creeper` | creature, health 20, damage 2; Obtain: spawns in 6 biomes: minecraft:mushroom_fields, regions_unexplored:bioshroom_caves, regions_unexplored:blackwood_taiga (+3); Used in: loot creeperoverhaul:entities/mushroom_creeper |
| Ocean Creeper | `creeperoverhaul:ocean_creeper` | monster, health 16, damage 2; Obtain: spawns in 3 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_ocean; Used in: loot creeperoverhaul:entities/ocean_creeper |
| Savannah Creeper | `creeperoverhaul:savannah_creeper` | monster, health 25, damage 3; Obtain: spawns in 14 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:baobab_savanna, biomeswevegone:ironwood_gour (+11); Used in: loot creeperoverhaul:entities/savannah_creeper |
| Snowy Creeper | `creeperoverhaul:snowy_creeper` | monster, health 20, damage 4; Obtain: spawns in 34 biomes: biomeswevegone:eroded_borealis, biomeswevegone:howling_peaks, minecraft:frozen_peaks (+31); Used in: loot creeperoverhaul:entities/snowy_creeper |
| Spruce Creeper | `creeperoverhaul:spruce_creeper` | monster, health 20, damage 2; Obtain: spawns in 24 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:old_growth_pine_taiga (+21); Used in: loot creeperoverhaul:entities/spruce_creeper |
| Swamp Creeper | `creeperoverhaul:swamp_creeper` | monster, health 20, damage 2; Obtain: spawns in 15 biomes: ars_elemental:cascading_forest, biomeswevegone:bayou, biomeswevegone:cypress_swamplands (+12); Used in: loot creeperoverhaul:entities/swamp_creeper |

## Items and gear

### Blocks and spawn eggs (18)

| Name | ID | Notes |
|---|---|---|
| Potted Tiny Cactus | `creeperoverhaul:potted_tiny_cactus` | hardness 0 |
| Badlands Creeper Spawn Egg | `creeperoverhaul:badlands_creeper_spawn_egg` | Registered in pack data. |
| Bamboo Creeper Spawn Egg | `creeperoverhaul:bamboo_creeper_spawn_egg` | Registered in pack data. |
| Beach Creeper Spawn Egg | `creeperoverhaul:beach_creeper_spawn_egg` | Registered in pack data. |
| Birch Creeper Spawn Egg | `creeperoverhaul:birch_creeper_spawn_egg` | Registered in pack data. |
| Cave Creeper Spawn Egg | `creeperoverhaul:cave_creeper_spawn_egg` | Registered in pack data. |
| Dark Oak Creeper Spawn Egg | `creeperoverhaul:dark_oak_creeper_spawn_egg` | Registered in pack data. |
| Desert Creeper Spawn Egg | `creeperoverhaul:desert_creeper_spawn_egg` | Registered in pack data. |
| Dripstone Creeper Spawn Egg | `creeperoverhaul:dripstone_creeper_spawn_egg` | Registered in pack data. |
| Hills Creeper Spawn Egg | `creeperoverhaul:hills_creeper_spawn_egg` | Registered in pack data. |
| Jungle Creeper Spawn Egg | `creeperoverhaul:jungle_creeper_spawn_egg` | Registered in pack data. |
| Mushroom Creeper Spawn Egg | `creeperoverhaul:mushroom_creeper_spawn_egg` | Registered in pack data. |
| Ocean Creeper Spawn Egg | `creeperoverhaul:ocean_creeper_spawn_egg` | Registered in pack data. |
| Savannah Creeper Spawn Egg | `creeperoverhaul:savannah_creeper_spawn_egg` | Registered in pack data. |
| Snowy Creeper Spawn Egg | `creeperoverhaul:snowy_creeper_spawn_egg` | Registered in pack data. |
| Spruce Creeper Spawn Egg | `creeperoverhaul:spruce_creeper_spawn_egg` | Registered in pack data. |
| Swamp Creeper Spawn Egg | `creeperoverhaul:swamp_creeper_spawn_egg` | Registered in pack data. |
| Tiny Cactus | `creeperoverhaul:tiny_cactus` | Obtain: recipe botanypots:crop×1 [botanypots:creeperoverhaul/crop/tiny_cactus]; mined creeperoverhaul:potted_tiny_cactus, creeperoverhaul:tiny_cactus; Used in: 1: botanypots:creeperoverhaul/crop/tiny_cactus |

## Technical behaviour

- Replaces standard creeper encounters across biomes with 16 specialized GeckoLib-animated variants while preserving block destruction (`destroyBlocks = true`).

## Integrations

- **Required:** [GeckoLib](geckolib.md), [Resourceful Config](resourceful-config.md).

## Evidence

- `pack/mods/creeper-overhaul.pw.toml` (`CreeperOverhaul-neoforge-1.21.1-4.0.6.jar`, sha1 `5a07cc032df790e7d110ad3dedb7a76253ffd565`, CurseForge `561625` / `6051279`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `creeperoverhaul-common.mixins.json`, and runtime `.cache/mod-reference/server-config/creeperoverhaul.jsonc`.
- `docs/mods/reference/data/creeper-overhaul.tsv` (`34` rows).
