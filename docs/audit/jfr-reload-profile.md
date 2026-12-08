# JFR Profile: Post-Shader Reload-Listener Phase (`v0.3.7`, `8192 MiB`, With vs Without `MoreCulling`)

Captured locally via `-XX:StartFlightRecording=name=boot,settings=profile,dumponexit=true` (local Prism `instance.cfg` only — never committed to `pack/`), dumped with `jcmd <pid> JFR.dump` at the title screen, and analyzed at `--stack-depth 64` across all `644` installed mod jars ([`bench-jfr-boot.json`](bench-jfr-boot.json) with MoreCulling; [`bench-jfr-no-moreculling.json`](bench-jfr-no-moreculling.json) without MoreCulling).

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

## 4. Resolving the `MoreCulling` Contradiction: Side-by-Side JFR Comparison (`With` vs `Without MoreCulling`)

Running an identical `--stack-depth 64` JFR + `jcmd GC.run` capture on the clean machine (`Zen`/`Equibop` closed) **without** `moreculling-neoforge-1.21.1-1.0.11.jar` ([`bench-jfr-no-moreculling.json`](bench-jfr-no-moreculling.json)) resolves why removing `MoreCulling` did not eliminate the full `~95 s` post-shader window:

| Metric | With `MoreCulling` (Clean 3-Run / JFR Run) | Without `MoreCulling` (Clean JFR Run) | Delta (`No MC - With MC`) |
|---|---|---|---|
| `ModernFix Game took` | `246.21 s` clean mean *(JFR run `349.03 s`)* | **`221.46 s`** *(even w/ JFR active)* | **`-24.75 s`** vs clean mean |
| `ModLauncher → Title` | `240.42 s` clean mean *(JFR run `330.49 s`)* | **`213.05 s`** | **`-27.37 s`** vs clean mean |
| `shaders_end_at → Title` | `95.05 s` clean mean *(JFR run `125.75 s`)* | **`66.52 s`** | **`-28.53 s`** (`~30%` shorter, **NOT `-90 s`**) |
| Live heap after `GC.run` (Title) | `6,539.8 MiB` clean mean *(Run 1 `6,526.7 MiB`)* | **`5,801.6 MiB`** | **`-738.2 MiB`** (`-0.72 GiB`) |
| `BlockStateModelLoader` warnings | `2,074` | **`0`** | `-2,074` warnings |
| Peak macOS swap (`min free %`) | `8,490.9–9,214.8 MiB` (`6–7%`) | `8,442.9 MiB` (`7%`) | Similar `T+152 s` atlas cliff |

### Side-by-Side JFR Listener Attribution (`main` Thread, `--stack-depth 64`)

| Reload Listener (`mod:Class.method`) | With `MoreCulling` (`5,716` / `125.75 s`) | Without `MoreCulling` (`2,651` / `66.52 s`) | What Happened When `MoreCulling` Was Removed |
|---|---:|---:|---|
| **`moreculling:initShapeCache`** | **5,110 (`89.4%`, `~112.4 s`)** | **0 (`0.0%`, `0.0 s`)** | Eager shape-cache & `BlockStateModelLoader` scan vanished |
| **`punchy:NeoForgeClientPlatform.onResourceManagerReload`** | 239 (`4.2%`, `~5.3 s`) | **1,138 (`42.9%`, `~28.6 s`)** | Took the brute force of cold `644`-mod `UnionFileSystem` + `Gson` parsing during the `T+152–183 s` swap cliff |
| **`tacz:LazyJsonDataManager.apply`** *(+ `Display`/`Script`)* | 73 (`1.3%`, `~1.6 s`) | **352 (`13.3%`, `~8.8 s`)** | Same cold reload + swap slowdown (`mc_rss = 515.6 MiB`) |
| **`sophisticatedbackpacks:ClientEventHandler` + `Loader`** | 8 (`0.1%`, `~0.2 s`) | **170 (`6.4%`, `~4.3 s`)** | Cold resource & dynamic model reload at `+5..+15 s` |
| **`jupiter:ConfigManager.onResourceManagerReload`** | 3 (`0.1%`, `~0.1 s`) | **142 (`5.4%`, `~3.6 s`)** | Config reload at `+0..+5 s` right after `shaders_end_at` |
| **`epicfight:AnimationManager` + `ItemSkinsReloadListener`** | 10 (`0.2%`, `~0.2 s`) | **115 (`4.3%`, `~2.9 s`)** | Animation & item-skin JSON loading at `+15..+25 s` |
| **`celestech:CelesTechClient.onResourceManagerReload`** | 45 (`0.8%`, `~1.0 s`) | **68 (`2.6%`, `~1.7 s`)** | Custom mesh/asset reload (`+60..+65 s`) |
| **`resourcefullib:HighlightHandler.apply`** | 44 (`0.8%`, `~1.0 s`) | **56 (`2.1%`, `~1.4 s`)** | `StateVariant` JSON parsing (`+45..+50 s`) |
| **`mekanism:RenderFreeRunners` + `RenderJetpack`** | 0 | **45 (`1.7%`, `~1.1 s`)** | Ran at `+15..+20 s` |
| **`mod_menu` / `fragmentum` / `xaero_lib` / `playeranimator`** | 2 (`0.0%`) | **131 (`4.9%`, `~3.3 s`)** | Distributed across `+5..+25 s` |
| **Deepest hotspot: `elysium_api` (`ConditionalAssetsHelper`)** | 362 (`6.3%`, `~8.0 s`) | **555 (`20.9%`, `~13.9 s`)** | Intercepts `FallbackResourceManager` / `UnionFileSystem.getFileAttributes` & `newDirStream` on every asset lookup inside `Punchy`, `TaCZ`, etc. |

### Verdict on the Contradiction
1. **Why removing `MoreCulling` did NOT save `~90 s`:** In the `With MoreCulling` baseline, `MoreCulling` burned through the `T+152–210 s` atlas swap cliff and warmed `UnionFileSystem`/directory caches before `Punchy` (`SUB3`) ran at `T+230 s`, making `Punchy` + `TaCZ` + `Jupiter` appear as only `11.4–14.8 s`. Once `MoreCulling` was removed, `shaders_end_at` (`T+146.5 s`) handed straight into `Jupiter`, `SophisticatedBackpacks`, `Punchy`, and `TaCZ` **directly inside the `T+152–183 s` `8.44 GiB` swap cliff** (`mc_rss = 515.6 MiB`) with cold `644`-mod `UnionFileSystem` + `Elysium API` directory walks — taking **`66.52 s`**.
2. **Real value of fixing/removing `MoreCulling`:** Saves **`~25–29 s`** of boot time (`246.21 s → 221.46 s`) **and frees `~738.2 MiB` (`0.72 GiB`) of live title-screen heap** (`2.47M` `BakedQuad`s, `1.10M` `SubShape`s, `1.10M` `SliceShape`s, `1.24M` `VoxelShape[]`s, `676k` `BlockStateBase$Cache`s) — **NOT** `70–110 s` of boot time.

---

## 5. Ranked Candidate Fixes by Estimated Impact *(Research Only — No Pack Changes)*

| Rank | Target | Est. Savings | Mechanism & Notes |
|---:|---|---:|---|
| 1 | **Shrink `blocks.png-atlas` (`16384×16384` → `16384×8192` via `celestech` decision)** | **`-0.67 GiB` (shaders OFF) / `-1.33 GiB` (Iris `_s` ON)**; **`~20–50 s`** swap relief on 16 GB Macs | Directly softens the `T+152 s` swap cliff (`8.4–9.2 GiB` swap) that stalls `Punchy`, `TaCZ`, and `MoreCulling`. |
| 2 | **Make `moreculling$initShapeCache` lazy (`leylines_patches` Mixin) or evaluate removing `MoreCulling`** | **`-0.72 GiB` (`738.2 MiB`) live heap**; **`~25–29 s`** boot (`246 s → 221 s`) | Eliminates eager baking of `2.47M` extra `BakedQuad`s + `2.21M` `SubShape`/`SliceShape` objects at the title screen (not a `-90 s` silver bullet, primarily a **heap win**). |
| 3 | **Profile / reduce `punchy` + `elysium_api` reload overhead** | Up to **`~20–42 s`** inside the `66.5 s` post-shader phase | `punchy` (`ResourcePackGeoRegistry.loadGeoModels` + `ModelPartsSystem`, `~28.6 s` without MC) + `elysium_api` (`ConditionalAssetsHelper` wrapping every `FallbackResourceManager` / `UnionFileSystem` lookup, `~13.9 s` deepest without MC). |
| 4 | **`tacz` (`LazyJsonDataManager.apply`), `sophisticatedbackpacks`, `jupiter`** | **`~8.8 s` / `~4.3 s` / `~3.6 s`** | Remaining post-shader `Render thread` reload listeners visible once `MoreCulling` is out of the way. |
