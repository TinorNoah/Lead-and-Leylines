# Performance mods — considered, chosen, dropped

Target is whatever Minecraft + NeoForge are in [`pack/pack.toml`](../../pack/pack.toml). Re-check store pages before a file bump.

**Status:** Verified against `v0.3.6` (`pack/pack.toml`: Minecraft `1.21.1`, NeoForge `21.1.267`). Full audit, baseline, multi-pack research, and optimization roadmap live in [`docs/audit/`](../audit/audit.md).

## Side (packwiz)

| `side` | Meaning |
|---|---|
| `client` | Prism / player instance only. Dedicated server must not require it. |
| `server` | Dedicated server (and not needed on a pure client). Rare for this list. |
| `both` | Must run in singleplayer’s integrated server **and** on the dedicated server. Use this for every “server optimizer” we actually ship, or singleplayer will not get the benefit. |

## Chosen

| Mod | Pinned file | `side` | Why |
|---|---|---|---|
| Sodium | `sodium-neoforge-0.8.14-beta.2-mc1.21.1.jar` | client | Official CaffeineMC renderer on NeoForge (pinned before `0.8.14-beta.3` `iceberg`/`simplebedrockmodel` incompat blocks). Replaces Embeddium. |
| Iris Shaders | `iris-neoforge-1.8.14-beta.1+mc1.21.1.jar` | client | Official shaders for Sodium 0.8.x. Oculus has no 1.21.1 NeoForge file. |
| Lithium | `lithium-neoforge-0.15.4+mc1.21.1.jar` | both | Official server/gameplay optimizer. Replaces Radium. |
| FerriteCore | `ferritecore-7.0.3-neoforge.jar` | both | Memory (`ferritecore-mixin.toml`). |
| ModernFix | `modernfix-neoforge-5.28.0-mc1.21.1.jar` | both | Launch and mixin fixes (`mixin.perf.dynamic_resources=true`). |
| ImmediatelyFast | `ImmediatelyFast-NeoForge-1.6.15+1.21.1.jar` | client | Immediate-mode / HUD rendering. |
| FastWorkbench | `FastWorkbench-1.21.1-9.1.3.jar` | both | Crafting screen / recipe lookup. Requires Placebo. Visual Workbench is also in. |
| FastFurnace | `FastFurnace-1.21.1-9.0.1.jar` | both | Furnace tick. Requires Placebo. |
| FastSuite | `FastSuite-1.21.1-6.0.7.jar` | both | Recipe manager. Requires Placebo. |
| Placebo | `Placebo-1.21.1-9.9.4.jar` | both | Library for the Fast* mods and Apotheosis. |
| Let Me Despawn | `letmedespawn-neoforge-1.21.1-1.26.11.1.jar` | both | Persistent pickup-mobs despawn. Requires Almanac. Server logic, so `both` for singleplayer. |
| Almanac | `almanac-neoforge-1.21.1-1.26.11.1.jar` | both | Required by Let Me Despawn. |
| Neruina | `neruina-3.3.5+1.21.1-neoforge.jar` | both | Isolates ticking entity crashes. Requires Configurable. |
| Configurable | `configurable-3.5.3+1.21.1-neoforge.jar` | both | Required by Neruina. |
| Clumps | `Clumps-neoforge-1.21.1-19.0.0.1.jar` | both | XP orb merge. |
| AllTheLeaks | `alltheleaks-1.1.16-1.21.1-neoforge.jar` | both | Known leak patches. `ingredientDedupe` is switched off in `config/alltheleaks.json` due to Replication (`ATLUnsupportedOperation`). |
| Cupboard | `cupboard-1.21.1-4.2.jar` | both | Required by Connectivity, Fast Async World Save, Chunk Sending, Leaky, Loot Integrations, Login Protection, Clickable Advancements. |
| BadOptimizations | `BadOptimizations-3.0.1-1.20.6-1.21.8.jar` | client | Client-side lightmap, block-entity renderer, and empty-overlay skip work (`enable_sky_color_caching: false` in `pack/config/badoptimizations.txt` so Epic Fight `FakeLevel` does not NPE). |
| Dynamic FPS | `dynamic-fps-3.11.4+minecraft-1.21.0-neoforge.jar` | client | Lowers FPS when unfocused. |
| Crash Assistant | `CrashAssistant-neoforge-1.20.6-1.21.4-1.11.12.jar` | client | Crash dump helper (`client`-only). |
| Entity Culling | `entityculling-neoforge-1.11.3-mc1.21.1.jar` | client | Occlusion culling. |
| Sodium Extra | `sodium-extra-neoforge-0.9.6-beta.1-mc1.21.1.jar` | client | Official Extra for Sodium `0.8.14-beta.2` (fog, particles, FPS overlay). Not Chloride. |
| Animal Pens | `animal_pen-neoforge-1.21-2.5.2.jar` | both | Penned animals stop ticking while staying interactive. Required dep Architectury is already in. |
| Flerovium | `flerovium-neoforge-1.21.1-1.2.1-all.jar` | client | Item/entity/particle draw. Not Better Block Entities. |
| AsyncParticles | `AsyncParticles-21.1.4.14-1.21.1.jar` | client | Particle thread. Not Particle Core. Coexists with AAA Particles (Effekseer). |
| Particle Rain | `particlerain-4.0.4-1.21.1-neoforge.jar` | client | Weather particles. |
| Subtle Effects | `SubtleEffects-neoforge-1.21.1-1.15.1.jar` | client | Ambient particles and sounds. Fzzy Config. |
| More Culling | `moreculling-neoforge-1.21.1-1.0.11.jar` | client | Extra block/entity culling next to Entity Culling. Cloth Config required. See [configs.md](configs.md) for leaf overlap. |
| Cloth Config | `cloth-config-15.0.140-neoforge.jar` | both | More Culling (and optional AsyncParticles) GUI. |
| Fzzy Config | `fzzy_config-0.7.7+1.21+neoforge.jar` | both | Required by Subtle Effects. |
| Structure Layout Optimizer | `structure_layout_optimizer-neoforge-1.0.13.jar` | both | Jigsaw/NBT structure gen. Resourceful Config required. |
| Resourceful Config | `resourcefulconfig-neoforge-1.21-3.0.11.jar` | both | SLO dependency. |
| Ksyxis | `Ksyxis-1.4.6.jar` | both | Unloads unused spawn chunks. |
| Connectivity | `connectivity-1.21.1-7.7.jar` | both | Network packet/login-timeout fix. |
| quick pack | `quick-pack-neoforge-1.5.2-1.21.1.jar` | both | Faster zip datapack/resourcepack parse. Complements ModernFix. |
| CrashExploitFixer | `crashexploitfixer-neoforge-2.0.0+1.21.4.jar` | both | Crash-exploit filter; file tags 1.21.1–1.21.4. |
| Async Logger | `asynclogger-2.2.3+1.21.1-neoforge.jar` | client | Async log writes. |
| ResourcePackCached | `rpc-1.3.0+1.21-1.21.11-neoforge.jar` | client | Keeps server resource packs across rejoins. |
| Create Better FPS | `createbetterfps-1.21.1-1.1.5.jar` | client | Create FPS with shader packs. Compatible with Colorwheel. |
| Create: Threaded Trains | `createthreadedtrains-neoforge-1.21.1-1.0.0.jar` | both | Train network off the server thread. See [configs.md](configs.md). |
| FTB Quests Optimizer | `FTBQuestsOptimizer-neoforge-3.2.0-1.21.1.jar` | both | Quest tick cost (`consume.aggregate: false` in `ftbqopt.snbt`). |
| Bye?Pregen! | `byepregen-1.21.1-1.1.2.5.jar` | both | Chunk-gen MSPT / placement. Replaces Noisium (incompatible). Not operator pregen; use `/neoforge generate` for that. |
| Cerulean | — | — | **Removed 2026-10-25.** Advancement `InventoryChangeTrigger` optimisation, but its TxniLib dependency JarJar-bundles Forgified Fabric API, and the Fabric data-attachment handshake (`fabric:accepted_attachments_v1`) cannot be encoded on NeoForge — starting or creating a world killed the connection with `EncoderException: Failed to encode packet clientbound/minecraft:custom_payload`. Not worth a Fabric compatibility layer. |
| TxniLib | — | — | **Removed 2026-10-25** with Cerulean. It was the pack's only source of Forgified Fabric API. |
| GeckolibBetterFPS | `gbf-1.21.1-1.0.2.jar` | client | Faster GeckoLib entity rendering. Alpha 1.0.2. Sodium and ImmediatelyFast already in. |
| FastBoot | — | — | **Removed 2026-11-14.** `neoforge.mods.toml` used invalid `mixinConfigs = [...]` syntax so 0 mixins loaded, and all 3 mixins in the jar only called `LOGGER.info` (`NoOpDataFixer` was unreferenced dead code). ModernFix `DFUBlaster` already handles DFU. |
| Fluidium | — | — | **Absorbed into `leylines_patches` `0.2.15`+ (2026-12-22).** Distant fluid tick delay (`HORIZONTAL_CHUNK_RADIUS = 2`, `VERTICAL_BLOCK_RANGE = 16`, `DELAY_CHANCE = 0.50F`) with event-based player anchor tracking and FTB Chunks claim check. |
| Duplicationless | — | — | **Removed 2026-12-22** with Fluidium absorption (sole dependent; eliminated 11 global mixins). |
| MemGuard | — | — | **Removed 2026-11-14.** Single 50-line `ServerTickEvent` logger with zero memory fixes; superseded by AllTheLeaks's post-GC memory monitor. |
| Invasive Optimizations | `invasiveopts-1.0.27.jar` | both | Verified active mixins fixing hot-path bugs in AE2, Botany Pots, Create, Oritech, and Placebo. |
| Leaky | `leaky-1.21-3.8.jar` | both | Item cluster alerts, `/leaky` OP diagnostics, and item-physics throttling; `pack/config/leaky.json` sets auto-delete thresholds to `1000000` so player/Create drops are never deleted. |
| fix GPU memory leak | `gpumemleakfix-1.21-1.8.jar` | client | `RenderTargetMixin.finalize()` cleans up GC'd OpenGL FBOs/textures that skipped `destroyBuffers()`. |
| C2ME | `c2me-neoforge-mc1.21.1-0.4.0-alpha.0.124.jar` | both | Threaded chunk gen/IO. Alpha. OpenCL module not shipped. |
| Just Enough Threads | `justenoughthreads-0.15.0-1.21.1.jar` | client | Off-thread JEI startup & budgeted ingredient search (`justenoughthreads-client.toml`; `parallelVanillaRecipes = true`, 5 absent `mainThreadPlugins` trimmed). |
| Observable | `observable-5.4.4.jar` | both | In-game TPS/block-entity lag profiler. |
| spark | `spark-1.10.124-neoforge.jar` | both | CPU, tick, and heap profiler for client and server. |
| Client Tweaks | `clienttweaks-neoforge-1.21.1-21.1.16.jar` | client | Client-only GUI/input tweaks (`side = "client"` fixed from `"both"`). |
Optimizer configs are committed under `pack/config/` and pinned to their own mod defaults so a mod update cannot silently change them: `modernfix-mixins.properties`, `fml.toml`, `alltheleaks.json`, `c2me.toml`, `chunksending.json`, `ferritecore-mixin.toml`. `mixin.perf.dynamic_resources=true` is verified active on the Prism client (`logs/debug.log`). Leaf overlap and Threaded Trains notes: [configs.md](configs.md).

**Save path, measured.** `scripts/save_bench.py` times `save-all flush` and shutdown against one pre-generated world, 3 trials per configuration. On 1089 chunks at 8 GiB: no save mods 6609 ms flush / 296 ms P99; C2ME alone 3409 ms / 290 ms P99; Fast Async World Save alone 7646 ms / **90 ms** P99; Smooth Chunk Save alone 7339 ms / 292 ms P99. Every configuration wrote a byte-identical world with zero save errors, so reliability did not separate them. Consequences: **Smooth Chunk Save removed** (slower flush than nothing and no spike benefit). **Fast Async World Save kept** — the only save-path mod that cuts the worst tick spike, and it does so with C2ME off *and* on. **C2ME kept**, but note it is not a save-path mod: it is the whole chunk system (threaded chunkgen, async chunk IO, density-function compiler), and its flush win is a side effect of rewriting chunk IO. Do not re-add Smooth Chunk Save.

Note that `scripts/smoke_test.py` cannot confirm this removal. Its CPS and boot numbers are dominated by machine load on this pack: on 2026-10-05, runs with the mod absent measured 129.0s / 13.5 CPS and 122.3s / 14.1 CPS, while a run with the mod present measured 121.3s / 10.9 CPS, so the mod is not what moved those numbers. `save_bench.py` is the tool for save-path questions because its trials run back-to-back against one fixed world.

**Reading the RSS column.** `smoke_test.py` samples the server JVM with `ps`, which counts file-backed pages too: the roughly 2 GB of mapped mod jars becomes resident as the OS cache warms. Across six runs on 2026-10-25, RSS climbed 1786 → 5672 MiB while post-gen MSPT *fell* 3.4 → 2.8 and CPS rose, so that column tracks cache warmth and GC timing, not heap growth. Compare MSPT, CPS and stall length between runs; never compare RSS.

## Considered / held / dropped

Full named-list skip reasons and the remaining 1.20.1 Forge mods: [deferred.md](deferred.md).

| Mod | Status | Why |
|---|---|---|
| Embeddium / Oculus / Radium | Dropped | No 1.21.1 NeoForge ports we will ship. Official Sodium / Iris / Lithium instead. |
| Chloride | Dropped | Overlaps Extra. ARR. Extra is the license we want. |
| Sodium Dynamic Lights / Options API | Held | 1.21.1 files exist but are 2025-era, before Sodium 0.8. Extra 0.9.4 does not need Options API. |
| Particle Core | Dropped | Incompatible with AsyncParticles (installed). Pulls Kotlin + Fzzy Config. |
| Better Block Entities | Dropped | Same draw-cost space as Flerovium. |
| Vanillin (`flw-vanillin`) | Dropped | Shader-incompatible; Iris is in. |
| Shader packs (BSL, Complementary, …) | Chosen | Complementary r5.9.3 + BSL v10.1.1 + Euphoria + Colorwheel. |
| Colorwheel / Colorwheel Patcher | Chosen | Shader companion; in with Euphoria. Replaces Iris Flywheel Compat for Create + Iris. |
| Iris Flywheel Compat | Dropped | Mixin conflict with Colorwheel (`irisflw` any); Colorwheel author will not fix it. |
| Iris config | `pack/config/iris.properties` | Seven legacy keys pinned to Iris 1.8.14-beta.1's own generated values, so an Iris update cannot silently change shader state. The pack does **not** force `enableShaders=true` and leaves `shaderPack` empty so players pick their own from the four shipped packs. Do not copy ATM-10 here: it sets `enableShaders=true` and `allowUnknownShaders=true`, which are pack policy, not correctness. Iris 1.8.14 moved shadow distance and colour space into Sodium's config, so those are not in this file. |
| Voxy, Voxy Server Side, Forgified Fabric API | Dropped | Distant LOD removed on request. Forgified Fabric API was only required by the local Voxy renderer. Do not re-add. |
| Roxy | Dropped | Translation layer for Fabric Voxy `0.2.16-beta` (Minecraft 1.21.11 jar). Voxy is out. Do not add. |
| voxy-forged (GitHub) | Dropped | Unofficial NeoForge Voxy. ARR; no release jars; cannot go in packwiz. Do not build it into Prism. |
| Ecliptic Seasons : Voxy Compact | Dropped | Mixins fail hard without Voxy. Voxy is out. |
| Voxy - Make it compatible | Dropped | Voxy client companion. Voxy is out. |
| Rubidium Extra | Dropped | Embeddium-era. |
| Noisium | Dropped | Bye?Pregen! lists Noisium as incompatible. |
| Achievements Optimizer | Dropped | Overlaps Cerulean. |
| FastNoise | Dropped | Exclusive radius-8 smoke with Tectonic: 7.62 CPS vs 7.73 baseline (`121328Z` vs `120913Z`). No CPS gain. Do not stack with RTF. |
| C2ME OpenCL | Dropped | 1.21.1 file exists but is compiled for Java 25 (`UnsupportedClassVersionError` 69.0 on Java 21). Author: Java 25 even on pre-26.1. Also lists TerraBlender as biome-placement fail; Apple OpenCL unsupported. Do not bump the pack JVM. |
| ScalableLux | Dropped | Exclusive Tectonic smoke 4.89 CPS vs 7.73 baseline (`121800Z`); combo with Fast Noise 6.33 (`122255Z`). Logged BlockState lighting analysis errors. Not a CPS pick. |
