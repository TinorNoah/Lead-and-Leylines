+++
path = "mods/lithostitched.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Lithostitched

Lithostitched (`lithostitched`, `lithostitched-1.8.1-neoforge-21.1.jar`, `both` sides, MIT, author `Apollo`) is a worldgen configurability and compatibility library required by [terralith](terralith.md), [regions-unexplored](regions-unexplored.md), and [infernal-expansion-redux](infernal-expansion-redux.md). It registers **0** items, blocks, entities, or biomes.

Required dependencies: `minecraft` `[1.21, 1.21.1]`, `apollib` `[1.2.0,)`. Bundled JarJar library: `apollib` (`1.2.0-neoforge-21.1`).

## In this pack

- **Pack overrides:** None under `pack/` for Lithostitched's own config, but see the **critical RU override datapack**: `pack/global_packs/required_data/lead-leylines-ru-in-structure/` strips `lithostitched:in_structure` `block_predicate_filter` steps from **8** [regions-unexplored](regions-unexplored.md) placed features (`patch/ash_vents_inferno`, `patch/cave_bioshrooms`, `patch/dropleaf`, `patch/prismarite_cluster`, `patch/redstone_bud`, `patch/redstone_bulb`, `special/lava_fall`, `special/overworld_lava_delta`) to prevent dedicated-server deadlocks in `ChunkMap` (`docs/mods/worldgen.md:73`, `docs/mods/configs.md:29`).
- **Default config (`.cache/mod-reference/server-config/lithostitched.json`, no pack override):** `breaks_seed_parity = true`, `enable_debug_suite = false`, `log_debug_messages = false`.
- **Stale doc note:** `docs/mods/worldgen.md:11` still lists `1.8.0` while the installed jar is `1.8.1`.

## Technical behaviour

- **Mixins (`lithostitched.mixins.json`, 61 common + 1 client + 1 server):** Broad worldgen, chunk-generator, structure-processor, template-pool, surface-rule, density-function, `MultiNoiseBiomeSource`, and NeoForge server-lifecycle mixins, including TerraBlender compat (`common.compat.terrablender.NoiseBasedChunkGeneratorMixin`), client `IntegratedServerMixin`, and server `DedicatedServerMixin`.
- **Data footprint:** Ships `47` `lithostitched` data entries, `26` processor lists, `22` `minecraft` structure overrides/additions, `20` worldgen tags, `7` density functions, `4` template pools, `3` noise definitions, `3` block tags, plus `test/` fixtures.
- **Lang:** 0 keys.

## Integrations

- **Bundled library:** `apollib` (`1.2.0-neoforge-21.1`).
- **Downstream consumers:** [terralith](terralith.md), [regions-unexplored](regions-unexplored.md), and [infernal-expansion-redux](infernal-expansion-redux.md).
- **Order-cycle fix:** [feature-recycler](feature-recycler.md) resolves feature-order cycles encountered when Lithostitched biome injectors combine [terralith](terralith.md) and [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md).

## Needs a runtime test

- Keep `lead-leylines-ru-in-structure/` active whenever both Lithostitched and [regions-unexplored](regions-unexplored.md) are installed.

## Evidence

- Jar metadata & data: `lithostitched-1.8.1-neoforge-21.1.jar` (`META-INF/neoforge.mods.toml`, `lithostitched.mixins.json`).
- Config defaults: `.cache/mod-reference/server-config/lithostitched.json`.
- Pack datapack: `pack/global_packs/required_data/lead-leylines-ru-in-structure/`.
