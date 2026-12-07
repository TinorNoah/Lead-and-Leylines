# JFR Profile: Post-Shader Reload-Listener Phase (`v0.3.6`, `8192 MiB`)

Captured locally via `-XX:StartFlightRecording=name=boot,settings=profile,dumponexit=true` (local Prism `instance.cfg` only — never committed to `pack/`), dumped with `jcmd <pid> JFR.dump` at the title screen, and analyzed at `--stack-depth 64` across all `644` installed mod jars ([`docs/audit/bench-jfr-boot.json`](bench-jfr-boot.json)).

---

## 1. Window & Methodology

- **Wall-clock window (`latest.log`, `+05:30`):**
  - **Start (`shaders_end_at`):** `00:28:42.498` (`T+204.74 s` from `ModLauncher running`)
  - **End (`Check Engine: title button`):** `00:30:48.248` (`T+330.49 s` from `ModLauncher running`)
  - **Total reload-listener phase duration:** **`125.75 s`** (`render_thread_model_stall = 107.58 s` + `post_model_to_title = 18.17 s`; full `ModernFix Game took` = `349.029 s`, `blocks.png-atlas` = `16384x16384x4`).
- **Thread & event scope:** On OpenJDK 21 macOS `arm64`, JFR records Minecraft's `Render thread` under `sampledThread.javaName = "main"`. Across `[00:28:42.498, 00:30:48.248]`, JFR recorded **`5,716`** `main`-thread CPU/native samples (`5,657` `jdk.ExecutionSample` + `59` `jdk.NativeMethodSample`).
- **Class attribution:** Built a `155,944`-class → `620`-mod index directly from `META-INF/neoforge.mods.toml` + `.class` entries across all `644` jars, plus mixin-tag matching (`moreculling$`, `modernfix$`, `elysium_api$`, `fusion$`, `rechiseled$`, etc.).

---

## 2. Top 15 Time Consumers by Mod (Root-to-Leaf Reload Listener Attribution)

Walking each 64-frame stack root-to-leaf to credit the reload listener responsible for initiating the work on `main`:

| Rank | Mod (`modId`) | `main` Samples | Share of Window | Est. Seconds | Dominant Reload Listener / Root Frame |
|---:|---|---:|---:|---:|---|
| 1 | **`moreculling`** | **5,110** | **89.4%** | **~112.4 s** | `BlockBehaviour$BlockStateBase.moreculling$initShapeCache` via `Minecraft.onResourceManagerReload` (`+0 s..+108 s`, forcing `2,074` `BlockStateModelLoader` warnings & synchronous `ModernFix` dynamic bakes) |
| 2 | **`punchy`** | **239** | **4.2%** | **~5.3 s** | `PunchyClient.onResourceReload` (`ModelPartsSystem.onResourceReload` `178` samples, `+105 s..+115 s`) |
| 3 | **`tacz`** | **73** | **1.3%** | **~1.6 s** | `LazyJsonDataManager.apply` (`67`), `DisplayManager.apply` (`3`), `ScriptManager.apply` (`3`) (`+115 s..+120 s`) |
| 4 | **`modernfix`** *(outside MoreCulling)* | **59** | **1.0%** | **~1.3 s** | `DynamicOverridableMap.get` (`37`), `mfix$lockWhenGettingModel` (`11`), `DynamicMap.get` (`11`) (`+105 s..+125 s`) |
| 5 | **`celestech`** | **45** | **0.8%** | **~1.0 s** | `CelesTechClient.onResourceManagerReload` (`+120 s..+125 s`, mesh/asset parse) |
| 6 | **`resourcefullib`** | **44** | **0.8%** | **~1.0 s** | `HighlightHandler.apply` (`StateVariant` JSON parsing, `+115 s..+120 s`) |
| 7 | **`twilightmortisbows`** | **15** | **0.3%** | **~0.3 s** | `PolearmClient.onResourceManagerReload` (`+120 s..+125 s`) |
| 8 | **`epicfight`** | **10** | **0.2%** | **~0.2 s** | `AnimationManager.apply` (`5`), `ItemSkinsReloadListener.apply` (`5`) |
| 9 | **`minecraft`** *(core reload loop)* | **8** | **0.1%** | **~0.2 s** | `SimpleReloadInstance.run` (listener dispatch outside mod wrappers) |
| 10 | **`sophisticatedbackpacks`** | **8** | **0.1%** | **~0.2 s** | `BackpackDynamicModel$Loader.read` (`5`), `ClientEventHandler.onResourceManagerReload` (`3`) |
| 11 | **`asynclogger`** | **7** | **0.1%** | **~0.2 s** | `RingBuffer.tryPublishEvent` (Disruptor ring-buffer waits on log bursts) |
| 12 | **`athena`** *(standalone)* | **7** | **0.1%** | **~0.2 s** | `AthenaUnbakedModelLoader.loadModel` *(additional `184` samples run inside MoreCulling below)* |
| 13 | **`lithium`** *(standalone)* | **7** | **0.1%** | **~0.2 s** | `ConfigManager.registerConfigsLate` *(additional `1,041` samples run inside MoreCulling below)* |
| 14 | **`rechiseled`** | **6** | **0.1%** | **~0.1 s** | `ChiselingRecipeManagerImpl.finalizePlugins` |
| 15 | **`moonlight` / `jupiter` / `fdlib` / `superbwarfare` / `flywheel`** | **3 each** | **0.1% each** | **~0.1 s each** | `CustomModelLoader.read`, `ConfigManager.onResourceManagerReload`, `FDPostShadersReloadableResourceListener.apply`, `VehicleModelReloadListener.apply`, `onEndInitialResourceReload` |

*(Plus `2` samples each for `create`, `kubejs`, `fragmentum`, and `xaerolib`.)*

---

## 3. Inside `MoreCulling`'s `112.4 s` (`5,110` Samples): Deepest Stack Breakdown

When `moreculling$initShapeCache` iterates `Block.BLOCK_STATE_REGISTRY` on `main`, CPU execution inside that call chain breaks down as follows (deepest non-infrastructure mod frame on stack across all `5,716` samples):

| Deepest Consumer Mod | `main` Samples | % of Phase | Est. Seconds | What It Is Doing Under `moreculling$initShapeCache` |
|---|---:|---:|---:|---|
| **`modernfix`** | **2,166** | **37.9%** | **~47.7 s** | Synchronous `DynamicOverridableMap.get` → `ModelBakery.loadBakedModelDynamic` / `FaceBakery.bakeQuad` forced per unbaked blockstate |
| **`lithium`** | **1,041** | **18.2%** | **~22.9 s** | `LithiumDoublePairList.forMergedIndexes` / `merge` inside `Shapes.joinIsNotEmpty` / `BitSetDiscreteVoxelShape` (`+80 s..+105 s` voxel shape comparisons) |
| **`ferritecore`** | **770** | **13.5%** | **~16.9 s** | `LambdaBasedHash.equals` → `Deduplicator.test` (`ArraysSupport.mismatch`) deduplicating every baked quad & blockstate cache |
| **`elysium_api`** | **362** | **6.3%** | **~8.0 s** | `FallbackResourceManager$wrapGetResourceForStack` → `ConditionalAssetsHelper.isAssetHidden` intercepting every resource pack lookup (`+0 s..+25 s`) |
| **`athena`** | **184** | **3.2%** | **~4.0 s** | `AthenaResourceLoader.convertModelIdToBlockStatePath` connected-texture model loading |
| **`ponder`** *(Create)* | **96** | **1.7%** | **~2.1 s** | `VoxelShaper.consume` / `VoxelShape` callbacks triggered while building blockstate shapes (`+55 s..+65 s`) |
| **`singulo`** | **96** | **1.7%** | **~2.1 s** | Complex custom block `VoxelShape` construction during `Shapes.joinIsNotEmpty` (`+80 s..+85 s`) |
| **`moreculling`** *(self)* | **92** | **1.6%** | **~2.0 s** | `initShapeCache` loop, shape face lookups, culling registry checks |
| **`fusion`** | **71** | **1.2%** | **~1.6 s** | `FusionBlockModelData.containsFusionModelsOrTextures` during `ModelBakerImpl.bake` |
| **`grimstorage`** | **52** | **0.9%** | **~1.1 s** | `CableBlock.getShape` / `BusBlock.apply` `VoxelShape.optimize` (`+85 s..+95 s`) |

---

## 4. Reconciling JFR (`89.4%` MoreCulling) vs Earlier `MED-0` A/B (`-6.43 s` Post-Shader)

- **Why the earlier A/B only showed `-6.43 s`:** During the JFR boot (`bench-jfr-boot.json`), macOS swap jumped from `4.24 GiB` at `T+152 s` (`remaining_atlases_end_at`) to **`9.40 GiB` swap (`5%` free RAM)** at `T+183 s`, compressing `mc_rss` down from **`3,383.4 MiB` → `230.5 MiB`** immediately after the `16384×16384` blocks atlas + 16 remaining atlases uploaded to Apple Silicon unified GPU memory.
- In the earlier `bench-no-moreculling.json` A/B runs, all 3 boots launched with **`6.04–6.57 GiB` already in swap** and hit **`9.30–11.50 GiB` peak swap (`5–7%` free)** during that same atlas-upload / reload cliff — masking the CPU difference under heavy page-fault stalling.
- JFR proves unequivocally that on the CPU side, `moreculling$initShapeCache` accounts for **`89.4%`** (`~112.4 s` at swap-throttled clock rate) of the entire `125.75 s` post-shader reload-listener window.

---

## 5. Ranked Candidate Fixes by Estimated Seconds Saved *(Research Only — No Pack Changes)*

| Rank | Candidate Fix | Est. Seconds Saved | Mechanism & Trade-Offs |
|---:|---|---:|---|
| 1 | **Lazy `moreculling$initShapeCache` via `leylines_patches` Mixin** *(replaces eager full-registry sweep)* | **Up to ~70–110 s** *(clean-memory ceiling; verify with no-swap 3-run A/B first)* | Avoids iterating `Block.BLOCK_STATE_REGISTRY` eagerly at reload; computes each `BlockState`'s `cullingShapesByFace` lazily on first culling query while eliminating all `2,074` `BlockStateModelLoader` startup warnings and keeping all MoreCulling features intact. |
| 2 | **Shrink `blocks.png-atlas` from `16384×16384` → `16384×8192` (`QW-1` Option A1/A2)** | **~20–60 s wall time on 16 GB Macs** *(indirectly removes the `T+183 s` swap cliff)* | Frees **`682 MiB`** continuous unified RAM (shaders OFF), **`~1.33 GiB`** transient upload staging, and **`2,046 MiB`** with Iris PBR shaders ON — keeping Minecraft RSS out of the `9.4 GiB` macOS swap cliff at `T+183 s`. |
| 3 | **Audit `elysium_api` `ConditionalAssetsHelper` (`FallbackResourceManager` mixin)** | **~2–8 s** *(when MoreCulling runs; smaller if #1 lands)* | `elysium_api` (`~8.0 s` inclusive + `~2.8 s` in `SUB3`) wraps every `FallbackResourceManager` asset check via `ConditionalAssetsHelper.isAssetHidden`. Check if upstream offers a faster cache or if conditional asset hiding is needed at reload time. |
| 4 | **Optimize / defer `Punchy` (`ModelPartsSystem.onResourceReload`)** | **~3–5 s** | Runs synchronously on `Render thread` at `+105 s..+115 s` (`4.2%` of window). Could only change via upstream/mod decision (`Punchy`). |
| 5 | **`TaCZ`, `CelesTech`, and `ResourcefulLib` reload listeners** | **~1–3.6 s combined** | `tacz:LazyJsonDataManager` (`~1.6 s`), `celestech:CelesTechClient` (`~1.0 s`), `resourcefullib:HighlightHandler` (`~1.0 s`) — minor relative to #1 and #2. |
