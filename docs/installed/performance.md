# Performance

Tick, memory, and chunk-saving work that runs on the server and in singleplayer. Render-only mods are in [Rendering](rendering.md). Placebo, Cupboard, and Kotlin for Forge are in [Libraries](libraries.md).

Each mod is listed once. Decision notes stay in [`docs/mods/`](../mods/manifest.md).

## Tick and memory

| Mod | File | Side | Tags | What it adds |
|---|---|---|---|---|
| Leaky - Item Lag Fix | `leaky-1.21-3.8.jar` | both | `core`, `optimizer` | Cleans up item piles and broken farms. |
| Chunk Sending | `chunksending-1.21-4.1.jar` | both | `core`, `optimizer` | Faster chunk packet delivery. |
| Fast Async World Save[Forge/Neo/Fabric] | `fastasyncworldsave-1.21.1-2.7.jar` | both | `core`, `optimizer` | Saves the world without tick spikes. |
| Invasive Optimizations | `invasiveopts-1.0.27.jar` | both | `core`, `optimizer` | Deeper optimizations for other mods. |
| Lithium (Fabric/NeoForge) | `lithium-neoforge-0.15.4+mc1.21.1.jar` | both | `core`, `optimizer` | Gameplay and tick optimizer. |
| FerriteCore ((Neo)Forge) | `ferritecore-7.0.3-neoforge.jar` | both | `core`, `optimizer` | Lower memory use. |
| ModernFix | `modernfix-neoforge-5.28.0-mc1.21.1.jar` | both | `core`, `optimizer` | Launch and mixin fixes. |
| Concurrent Chunk Management Engine | `c2me-neoforge-mc1.21.1-0.4.0-alpha.0.124.jar` | both | `core`, `optimizer` | Threaded chunk generation. |
| Bye?Pregen! | `byepregen-1.21.1-1.2.0.0.jar` | both | `core`, `optimizer` | Faster chunk generation. Do not add Noisium beside it. |
| Ksyxis | `Ksyxis-1.4.6.jar` | both | `core`, `optimizer` | Faster world join. |
| Let Me Despawn | `letmedespawn-neoforge-1.21.1-1.26.11.1.jar` | both | `core`, `optimizer` | Lets persistent mobs despawn. |
| Almanac Lib | `almanac-neoforge-1.21.1-1.26.11.1.jar` | both | `library`, `optimizer` | Library Let Me Despawn needs. |
| Clumps | `Clumps-neoforge-1.21.1-19.0.0.1.jar` | both | `core`, `optimizer` | Merges XP orbs. |
| FastWorkbench | `FastWorkbench-1.21.1-9.1.3.jar` | both | `core`, `optimizer` | Faster crafting lookup. |
| FastFurnace | `FastFurnace-1.21.1-9.0.1.jar` | both | `core`, `optimizer` | Faster furnaces. |
| FastSuite | `FastSuite-1.21.1-6.0.7.jar` | both | `core`, `optimizer` | Faster recipe manager. |
| Fluidium | `fluidium-1.21.1-1.4.0.jar` | both | `core`, `optimizer` | Delays fluid ticks far from players. Claimed chunks stay full speed. |
| Duplicationless | `duplicationless-1.21.1-1.2.1.jar` | both | `library`, `optimizer` | Library Fluidium needs. Also blocks a few dupe paths. |
| Observable | `observable-5.4.4.jar` | both | `core`, `optimizer` | In-game lag profiler. |
| spark | `spark-1.10.124-neoforge.jar` | both | `core`, `optimizer` | CPU, tick, and heap profiler for client and server. |
| quick pack | `quick-pack-neoforge-1.5.2-1.21.1.jar` | both | `core`, `optimizer` | Speeds up datapack and resourcepack zip loading. |
| BadOptimizations | `BadOptimizations-3.0.1-1.20.6-1.21.8.jar` | client | `core`, `optimizer` | Client performance tweaks outside rendering (lightmap, sky, telemetry, HUD). |
