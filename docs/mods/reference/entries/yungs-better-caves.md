+++
path = "mods/yungs-better-caves.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# YUNG's Better Caves (Forge/NeoForge)

YUNG's Better Caves (`bettercaves`, `YUNGs-Better-Caves-NeoForge-1.21.1-3.1.7.jar`, `both` sides, LGPLv3, author `YUNGNICKYOUNG`) overhauls Overworld cave generation by replacing vanilla cave carvers with custom layered cave carvers and liquid-region aquifers. It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.1.264,)`, `minecraft` `[1.21.1,)`, `yungsapi` `[1.21.1-NeoForge-5.1.9,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default config (`.cache/mod-reference/server-config/bettercaves/neoforge-1_21_1/liquidregions.json`, no pack override):**
  - `minecraft:overworld`: `liquid_region_size = 0.001`, `water_region_spawn_chance = 40.0`, `liquid_altitude = -55`.
  - No `.toml` config file is generated; cave layer shapes are controlled via datapack JSON (`data/bettercaves/worldgen/configured_carver/`).
- **Carver replacement:** Removes vanilla `minecraft:cave` and `minecraft:cave_extra_underground` across `#minecraft:is_overworld` and adds `bettercaves:better_cave` and `bettercaves:surface_cave`.

## Technical behaviour

- **Biome modifiers (`data/bettercaves/neoforge/biome_modifier/`):**
  - `remove_carvers.json`: removes `minecraft:cave` and `minecraft:cave_extra_underground` from `#minecraft:is_overworld`.
  - `add_carvers.json`: adds `bettercaves:better_cave` and `bettercaves:surface_cave` at step `air`.
- **Configured carvers (`data/bettercaves/worldgen/configured_carver/`):**
  - `better_cave.json` (`type: "bettercaves:better_cave"`): layered custom cave carver starting at `bottom_y = -63`.
  - `surface_cave.json` (`type: "minecraft:cave"`): vanilla-type surface entrance carver.
- **Common mixins (`bettercaves.mixins.json`, 7 common, 0 client):**
  - `ChunkStatusTasksMixin`, `ServerLevelMixin`, `accessor.StructureManagerAccessor`.
  - Aquifer fix suite: `aquiferfix.AquiferMixin`, `aquiferfix.ChunkMapMixin`, `aquiferfix.NoiseChunkMixin`, `aquiferfix.RandomStateMixin`.
- **Lang:** 5 keys (`0` tooltip/description/message/advancement keys).

## Integrations

- **Required dependency:** [yungs-api-neoforge](yungs-api-neoforge.md).
- **Worldgen coexistence:** Shares `NoiseChunk` / `Aquifer` mixins with [yungs-cave-biomes](yungs-cave-biomes.md) (`NoiseChunkMixin`, `frosted_caves.AquiferMixin`, `marble_caves.AquiferMixin`, `marble_caves.NoiseChunkMixin`).

## Needs a runtime test

- Verify cave aquifer transitions where `bettercaves` `aquiferfix.*` mixins overlap with [yungs-cave-biomes](yungs-cave-biomes.md)'s `NoiseChunkMixin` and `AquiferMixin` hooks (only needed when auditing cave generation changes).

## Evidence

- Jar metadata & data: `YUNGs-Better-Caves-NeoForge-1.21.1-3.1.7.jar` (`META-INF/neoforge.mods.toml`, `bettercaves.mixins.json`, `data/bettercaves/neoforge/biome_modifier/`, `data/bettercaves/worldgen/configured_carver/`).
- Config defaults: `.cache/mod-reference/server-config/bettercaves/neoforge-1_21_1/liquidregions.json`.
