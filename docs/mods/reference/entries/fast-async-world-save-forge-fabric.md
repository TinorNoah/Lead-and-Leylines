+++
path = "mods/fast-async-world-save-forge-fabric.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "code"]
checked = 2026-12-30
gaps = []
+++

# Fast Async World Save

Fast Async World Save (`fastasyncworldsave`, `fastasyncworldsave-1.21.1-2.7.jar`, `both` sides, `ARR`, author `Someaddon`) offloads world, dimension, and player data saves to a background daemon thread (`0` TSV rows, `0` data files, `0` asset files, `7` decompiled Java files).

## In this pack

- **Build:** `fastasyncworldsave-1.21.1-2.7.jar` (`sha1:efa81a09577139e181ce5ae8f645edd9dfeddf15`, CurseForge `951499` / file `10220664`, `side = "both"`, `pack/mods/fast-async-world-save-forge-fabric.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "fastasyncworldsave"`, `version = "2.7"`, `displayName = "fastasyncworldsave mod"`, `pack_format = 9`, `0` access transformer lines.
- **Dependencies:** Requires `minecraft` `[1.21,1.30)` and `cupboard` `[1.21-1.4,)`.
- **Mixins (`fastasyncworldsave.mixins.json`, `required: false`, `defaultRequire = 0`, no plugin):** `3` common (`DimensionDataStorageMixin`, `LevelStorageSourceMixin`, `PlayerDatStorageMixin`) + `1` client (`MinecraftMixin`) = `4` mixins (`0` server).
- **Pack overrides / runtime config:** None under `pack/` and no server config file generated.

## Technical behaviour

- `FastAsyncWorldSave` creates a daemon thread executor named `fastasyncworldsave` and registers `FastAsyncWorldSaveClient.onInitializeClient` on `FMLClientSetupEvent`.
- Intercepts `DimensionDataStorage`, `LevelStorageSource`, and `PlayerDataStorage` saves to move serialization/IO off the main server tick thread.

## Integrations

- **C2ME:** Deliberately paired with C2ME. Per `docs/mods/performance.md:78` (`scripts/save_bench.py`, 1089 chunks at 8 GiB, 3 trials), Fast Async World Save alone cuts the P99 tick spike during `save-all flush` from 296 ms to 90 ms (byte-identical world, zero save errors) while C2ME halves total flush latency.
- **Cupboard:** Required shared dependency (`docs/mods/performance.md:35`).

## Evidence

- `pack/mods/fast-async-world-save-forge-fabric.pw.toml` (`fastasyncworldsave-1.21.1-2.7.jar`, sha1 `efa81a09577139e181ce5ae8f645edd9dfeddf15`, CurseForge `951499` / `10220664`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `fastasyncworldsave.mixins.json`, and `FastAsyncWorldSave.java`.
- Benchmark notes in `docs/mods/performance.md:78`.
