+++
path = "mods/enderman-overhaul.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Enderman Overhaul

Enderman Overhaul (`endermanoverhaul`, `endermanoverhaul-neoforge-1.21.1-2.0.3.jar`, `both` sides, ARR, authors `Alex Nijjar, Joosh`) adds over 20 biome-specific enderman variants along with custom ender pearls, hoods, and spirits (`59` unique data IDs across `67` TSV rows, `68` data files, `235` asset files, `135` lang keys, `96` decompiled source files).

## In this pack

- **Build:** `endermanoverhaul-neoforge-1.21.1-2.0.3.jar` (`sha1:f71aa503738f2e23a8d939b7ea9f96f2fe203f11`, CurseForge `574409` / file `7661859`, `side = "both"`, `pack/mods/enderman-overhaul.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "endermanoverhaul"`, `version = "2.0.3"`.
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`), `minecraft` (`[1.21.1,)`, `BOTH`), `resourcefullib` (`[3.0.11,)`, `BOTH`), `resourcefulconfig`, and `geckolib`.
- **Mixins (`endermanoverhaul.mixins.json`, `defaultRequire = 1`):** `3` common (`common.EnderManMixin`, `common.IronGolemMixin`, `common.LivingEntityMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/endermanoverhaul.jsonc`):** `allowPickingUpBlocks = true`, `friendlyEndermanTeleport = true`, `friendlyEndermanDespawn = true`, `allowSpawning = true`, all per-variant `spawn*Enderman` flags `true`, and `endEndermanTeleportChance = 0.5`.

## Creatures and NPCs

### Enderman variants, projectiles, and companion entities (32)

| Name | ID | Notes |
|---|---|---|
| Axolotl Pet Enderman | `endermanoverhaul:axolotl_pet_enderman` | creature, health 30, damage 8 |
| Badlands Enderman | `endermanoverhaul:badlands_enderman` | monster, health 40, damage 8; Obtain: spawns in 14 biomes: biomeswevegone:red_rock_peaks, biomeswevegone:red_rock_valley, biomeswevegone:rugged_badlands (+11); Used in: loot endermanoverhaul:entities/badlands_enderman |
| Cave Enderman | `endermanoverhaul:cave_enderman` | monster, health 40, damage 6; Obtain: spawns in 111 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+108); Used in: loot endermanoverhaul:entities/cave_enderman |
| Coral Enderman | `endermanoverhaul:coral_enderman` | monster, health 30, damage 6; Obtain: spawns in 1 biomes: minecraft:warm_ocean; Used in: loot endermanoverhaul:entities/coral_enderman |
| Crimson Forest Enderman | `endermanoverhaul:crimson_forest_enderman` | monster, health 30, damage 8; Obtain: spawns in 5 biomes: betternether:crimson_glowing_woods, betternether:crimson_pinewood, betternether:nether_swampland (+2); Used in: loot endermanoverhaul:entities/crimson_forest_enderman |
| Dark Oak Enderman | `endermanoverhaul:dark_oak_enderman` | monster, health 50, damage 8; Obtain: spawns in 17 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+14); Used in: loot endermanoverhaul:entities/dark_oak_enderman |
| Desert Enderman | `endermanoverhaul:desert_enderman` | monster, health 40, damage 6; Obtain: spawns in 8 biomes: minecraft:desert, regions_unexplored:joshua_desert, regions_unexplored:outback (+5); Used in: loot endermanoverhaul:entities/desert_enderman |
| End Enderman | `endermanoverhaul:end_enderman` | monster, health 40, damage 10; Obtain: spawns in 38 biomes: betterend:amber_land, betterend:blossoming_spires, betterend:chorus_forest (+35); Used in: loot endermanoverhaul:entities/end_enderman |
| End Islands Enderman | `endermanoverhaul:end_islands_enderman` | monster, health 80, damage 10; Obtain: spawns in 17 biomes: betterend:amber_land, betterend:chorus_forest, betterend:dry_shrubland (+14); Used in: loot endermanoverhaul:entities/end_islands_enderman |
| Flower Fields Enderman | `endermanoverhaul:flower_fields_enderman` | creature, health 20, damage 1; Obtain: spawns in 18 biomes: minecraft:cherry_grove, minecraft:flower_forest, minecraft:meadow (+15); Used in: loot endermanoverhaul:entities/flower_fields_enderman |
| Hammerhead Pet Enderman | `endermanoverhaul:hammerhead_pet_enderman` | creature, health 50, damage 6 |
| Ice Spikes Enderman | `endermanoverhaul:ice_spikes_enderman` | monster, health 60, damage 8; Obtain: spawns in 1 biomes: minecraft:ice_spikes; Used in: loot endermanoverhaul:entities/ice_spikes_enderman |
| Mushroom Fields Enderman | `endermanoverhaul:mushroom_fields_enderman` | creature, health 40, damage 1; Used in: loot endermanoverhaul:entities/mushroom_fields_enderman |
| Nether Wastes Enderman | `endermanoverhaul:nether_wastes_enderman` | monster, health 40, damage 7; Obtain: spawns in 1 biomes: minecraft:nether_wastes; Used in: loot endermanoverhaul:entities/nether_wastes_enderman |
| Pet Enderman | `endermanoverhaul:pet_enderman` | creature, health 40, damage 7 |
| Savanna Enderman | `endermanoverhaul:savanna_enderman` | monster, health 40, damage 7; Obtain: spawns in 17 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:baobab_savanna, biomeswevegone:ironwood_gour (+14); Used in: loot endermanoverhaul:entities/savanna_enderman |
| Scarab | `endermanoverhaul:scarab` | monster, health 4, damage 2 |
| Snowy Enderman | `endermanoverhaul:snowy_enderman` | monster, health 35, damage 6; Obtain: spawns in 16 biomes: minecraft:snowy_plains, regions_unexplored:cold_boreal_taiga, regions_unexplored:frozen_tundra (+13); Used in: loot endermanoverhaul:entities/snowy_enderman |
| Soulsand Valley Enderman | `endermanoverhaul:soulsand_valley_enderman` | monster, health 30, damage 10; Obtain: spawns in 6 biomes: betternether:nether_grasslands, betternether:poor_nether_grasslands, betternether:soul_plain (+3); Used in: loot endermanoverhaul:entities/soulsand_valley_enderman |
| Spirit | `endermanoverhaul:spirit` | monster, health 2, damage 2 |
| Swamp Enderman | `endermanoverhaul:swamp_enderman` | monster, health 50, damage 7; Obtain: spawns in 12 biomes: ars_elemental:cascading_forest, biomeswevegone:bayou, biomeswevegone:cypress_swamplands (+9); Used in: loot endermanoverhaul:entities/swamp_enderman |
| Warped Forest Enderman | `endermanoverhaul:warped_forest_enderman` | monster, health 50, damage 6; Obtain: spawns in 6 biomes: betternether:bone_reef, betternether:nether_jungle, betternether:old_warped_woods (+3); Used in: loot endermanoverhaul:entities/warped_forest_enderman |
| Windswept Hills Enderman | `endermanoverhaul:windswept_hills_enderman` | monster, health 50, damage 8; Obtain: spawns in 1 biomes: minecraft:windswept_hills; Used in: loot endermanoverhaul:entities/windswept_hills_enderman |
| Ancient Pearl | `endermanoverhaul:ancient_pearl` | misc |
| Bubble Pearl | `endermanoverhaul:bubble_pearl` | misc |
| Corrupted Pearl | `endermanoverhaul:corrupted_pearl` | misc |
| Crimson Pearl | `endermanoverhaul:crimson_pearl` | misc |
| Ender Bullet | `endermanoverhaul:ender_bullet` | misc |
| Icy Pearl | `endermanoverhaul:icy_pearl` | misc |
| Soul Pearl | `endermanoverhaul:soul_pearl` | misc |
| Summoner Pearl | `endermanoverhaul:summoner_pearl` | misc |
| Warped Pearl | `endermanoverhaul:warped_pearl` | misc |

## Items and gear

### Hoods, special ender pearls, and spawn eggs (35)

| Name | ID | Notes |
|---|---|---|
| Ancient Pearl | `endermanoverhaul:ancient_pearl` | Obtain: loot endermanoverhaul:entities/end_islands_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Badlands Enderman Spawn Egg | `endermanoverhaul:badlands_enderman_spawn_egg` | Registered in pack data. |
| Badlands Hood | `endermanoverhaul:badlands_hood` | durability 165, armor +5 chest, armor_toughness +0 chest, epicfight_poise:poise +20 chest; Obtain: loot endermanoverhaul:entities/badlands_enderman |
| Bubble Pearl | `endermanoverhaul:bubble_pearl` | Obtain: loot endermanoverhaul:entities/coral_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Cave Enderman Spawn Egg | `endermanoverhaul:cave_enderman_spawn_egg` | Registered in pack data. |
| Coral Enderman Spawn Egg | `endermanoverhaul:coral_enderman_spawn_egg` | Registered in pack data. |
| Corrupted Blade | `endermanoverhaul:corrupted_blade` | durability 250, attack_damage +5 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; Obtain: recipe crafting_shaped×1 [endermanoverhaul:corrupted_blade] |
| Corrupted Pearl | `endermanoverhaul:corrupted_pearl` | Obtain: loot endermanoverhaul:entities/end_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Corrupted Shield | `endermanoverhaul:corrupted_shield` | durability 672, epicfight:stamina -4 mainhand, epicfight:stamina -4 offhand, epicfight_poise:poise +30 mainhand, epicfight_poise:poise +30 offhand; Obtain: recipe crafting_shaped×1 [endermanoverhaul:corrupted_shield] |
| Crimson Forest Enderman Spawn Egg | `endermanoverhaul:crimson_forest_enderman_spawn_egg` | Registered in pack data. |
| Crimson Pearl | `endermanoverhaul:crimson_pearl` | Obtain: loot endermanoverhaul:entities/crimson_forest_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Dark Oak Enderman Spawn Egg | `endermanoverhaul:dark_oak_enderman_spawn_egg` | Registered in pack data. |
| Desert Enderman Spawn Egg | `endermanoverhaul:desert_enderman_spawn_egg` | Registered in pack data. |
| End Enderman Spawn Egg | `endermanoverhaul:end_enderman_spawn_egg` | Registered in pack data. |
| End Islands Enderman Spawn Egg | `endermanoverhaul:end_islands_enderman_spawn_egg` | Registered in pack data. |
| Enderman Tooth | `endermanoverhaul:enderman_tooth` | Obtain: loot endermanoverhaul:entities/end_enderman; Used in: 2: endermanoverhaul:corrupted_blade, endermanoverhaul:corrupted_shield |
| Flower Fields Enderman Spawn Egg | `endermanoverhaul:flower_fields_enderman_spawn_egg` | Registered in pack data. |
| Ice Spikes Enderman Spawn Egg | `endermanoverhaul:ice_spikes_enderman_spawn_egg` | Registered in pack data. |
| Icy Pearl | `endermanoverhaul:icy_pearl` | Obtain: loot endermanoverhaul:entities/ice_spikes_enderman, endermanoverhaul:entities/snowy_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Mushroom Fields Enderman Spawn Egg | `endermanoverhaul:mushroom_fields_enderman_spawn_egg` | Registered in pack data. |
| Nether Wastes Enderman Spawn Egg | `endermanoverhaul:nether_wastes_enderman_spawn_egg` | Registered in pack data. |
| Savanna Enderman Spawn Egg | `endermanoverhaul:savanna_enderman_spawn_egg` | Registered in pack data. |
| Savanna Hood | `endermanoverhaul:savanna_hood` | durability 165, armor +5 chest, armor_toughness +0 chest, epicfight_poise:poise +20 chest; Obtain: loot endermanoverhaul:entities/savanna_enderman |
| Scarab Spawn Egg | `endermanoverhaul:scarab_spawn_egg` | Registered in pack data. |
| Snowy Enderman Spawn Egg | `endermanoverhaul:snowy_enderman_spawn_egg` | Registered in pack data. |
| Snowy Hood | `endermanoverhaul:snowy_hood` | durability 165, armor +5 chest, armor_toughness +0 chest, epicfight_poise:poise +20 chest; Obtain: loot endermanoverhaul:entities/snowy_enderman |
| Soul Pearl | `endermanoverhaul:soul_pearl` | Obtain: loot endermanoverhaul:entities/soulsand_valley_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Soulsand Valley Enderman Spawn Egg | `endermanoverhaul:soulsand_valley_enderman_spawn_egg` | Registered in pack data. |
| Spirit Spawn Egg | `endermanoverhaul:spirit_spawn_egg` | Registered in pack data. |
| Summoner Pearl | `endermanoverhaul:summoner_pearl` | Obtain: loot endermanoverhaul:entities/swamp_enderman, endermanoverhaul:entities/windswept_hills_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Swamp Enderman Spawn Egg | `endermanoverhaul:swamp_enderman_spawn_egg` | Registered in pack data. |
| Tiny Skull | `endermanoverhaul:tiny_skull` | Obtain: loot endermanoverhaul:entities/badlands_enderman |
| Warped Forest Enderman Spawn Egg | `endermanoverhaul:warped_forest_enderman_spawn_egg` | Registered in pack data. |
| Warped Pearl | `endermanoverhaul:warped_pearl` | Obtain: loot endermanoverhaul:entities/warped_forest_enderman; Used in: 158: ae2:misc/fluixpearl, ae2:transform/entangled_singularity_from_pearl (+156) |
| Windswept Hills Enderman Spawn Egg | `endermanoverhaul:windswept_hills_enderman_spawn_egg` | Registered in pack data. |

## Technical behaviour

- Uses GeckoLib models/animations for biome-specific endermen and adds specialized throwable pearl variants plus wearable hoods.
- `endEndermanTeleportChance = 0.5` gives End Endermen a 50% chance to teleport targets on hit.

## Integrations

- **Required:** [GeckoLib](geckolib.md), [Resourceful Config](resourceful-config.md), [Resourceful Lib](resourceful-lib.md).

## Evidence

- `pack/mods/enderman-overhaul.pw.toml` (`endermanoverhaul-neoforge-1.21.1-2.0.3.jar`, sha1 `f71aa503738f2e23a8d939b7ea9f96f2fe203f11`, CurseForge `574409` / `7661859`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `endermanoverhaul.mixins.json`, and runtime `.cache/mod-reference/server-config/endermanoverhaul.jsonc`.
- `docs/mods/reference/data/enderman-overhaul.tsv` (`67` rows covering `59` data IDs).
