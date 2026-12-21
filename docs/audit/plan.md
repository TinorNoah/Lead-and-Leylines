# Performance Baseline, Recommendations & Rollout Plan (`v0.3.6`)

> **STATUS UPDATE (Dec 8, 2026):** Goal shifted to **in-game runtime performance** (FPS, 1% lows, stutter, TPS/MSPT, in-game swap) — all boot-time-only work (`Punchy`, `Elysium API`, reload-phase optimizations) is parked. See **Section 7** for the in-game re-ranking (`appliedsticks` sync chunk stall, `QW-1` atlas swap cliff, `MED-5` G1GC A/B, `MoreCulling` FPS A/B, post-join JEI stalls) and [`docs/audit/ingame-benchmark.md`](ingame-benchmark.md) for the standalone harness + manual route. Phases 1–5 historical logs and executed **Batches 1–5** remain preserved in Sections 1–6.

---

## 1. Phase 3 Performance Baseline

### 1.1 Dedicated-Server Baseline (`v0.3.6`, 3 Runs)
Measured locally via [`scripts/smoke_test.py`](../../scripts/smoke_test.py) (`8192 MiB` container, `-Xms128M -Xmx6144M` computed by [`server/run.sh`](../../server/run.sh), Java `21.0.12.1`, `552` `side = "both"` mods):

| Run | Mode | Spark Injected? | ModLoader → `Done` (`world-init`) | Pregen (289 chunks, r=8) | Mid-gen TPS / MSPT | Post-gen TPS / MSPT (P50 / P95 / P99) | Source |
|---|---|---|---|---|---|---|---|
| **Run 1** | `--profile` (full bench) | Yes (`.cache/dev-tools/spark-1.10.124-neoforge.jar`) | **135.3 s** (`37.780 s` `Done`) | **24.7 s** (**11.705 CPS**) | `5.8 TPS` / `171.7 ms` | **20.0 TPS / 5.8 ms** (`3.1 / 9.2 / 103.3 ms`) | [`docs/smoke-runs/2026-12-07T112614Z.md`](../smoke-runs/2026-12-07T112614Z.md) |
| **Run 2** | `--skip-bench` (warm boot #1) | No | **~104.2 s** (`25.900 s` `Done`) | — | — | — | `smoke_test.py --skip-bench` (`16:57:09.7` → `16:58:54`) |
| **Run 3** | `--skip-bench` (warm boot #2) | No | **~106.3 s** (`29.395 s` `Done`) | — | — | — | `smoke_test.py --skip-bench` (`17:00:02.6` → `17:01:49`) |

**Key server-side startup events observed in Run 1:**
- `Loaded 64637 recipes` (`RecipeManager`), `AlmostUnified` hid **`652` items across `185` tag groups** (`almostunified` `[AutoHiding]`), `FTB Quests` loaded `10` chapter groups / `20` chapters / `175` quests, and `Replication Calculator` resolved `11,715` values across `49,722` items in **`44.88 s`** (`44877ms`, background thread).
- **Spark cleanup verification:** After Run 1 (`--profile`), `dist/_smoke-test/mods/spark-*.jar` was explicitly deleted. Verified `dist/_smoke-test/mods/` contains **`552` jars (`0` Spark)** matching the shipped server-side mod list, Prism `.minecraft/mods/` contains **`643` jars (`0` Spark)**, and `git status --short pack/` is completely clean.

### 1.2 Client Runtime, Automated 3-Run Boot Baseline & Dec 6 Log Breakdown
- **Prism Java Runtime (`instance.cfg` + `file` check):**
  - `JavaPath`: `/Users/ronitlohan/Library/Application Support/PrismLauncher/java/java-runtime-delta/bin/java`
  - `JavaVendor` / `JavaVersion`: **Microsoft OpenJDK `21.0.7+6-LTS`**
  - `JavaRealArchitecture` / `file`: **`aarch64`** / **`Mach-O 64-bit executable arm64`** — **native Apple Silicon `arm64`**, NOT x86 under Rosetta.
- **Automated 3-Run Client Boot Baseline ([`scripts/client_boot_bench.py`](../../scripts/client_boot_bench.py) → [`docs/audit/client-boot-baseline.json`](client-boot-baseline.json)):**
  Launches `"/Applications/Prism Launcher.app/Contents/MacOS/prismlauncher" -l "Lead and Leylines"`, slices each run cleanly by `"ModLauncher running:"` (so back-to-back appended `latest.log` runs are isolated cleanly), parses phase timings + `blocks.png-atlas` size, and terminates Minecraft + CrashAssistant cleanly between runs (`0` changes to `pack/`):

| Run | Mode | `ModernFix Game took` (s) | `ModLauncher → Title` (s) | `ModifyBakingResult` (`reinhardtshbm`) | Render-Thread Model Stall (s) | `blocks.png-atlas` | `dynamic_resources` | Notes |
|---|---|---:|---:|---:|---:|---|---|---|
| **Run 1** (`20:06`) | Cold session | **317.97 s** | **303.84 s** | `21.95 s` (`13.93 s`) | **94.37 s** | `16384x16384x4` | `true` | `wall_launch_to_title_s = 327.62 s` |
| **Run 2** (`20:15`) | Warm #1 | **296.17 s** | **283.39 s** | `20.83 s` (`13.44 s`) | **102.38 s** | `16384x16384x4` | `true` | `wall = 486.37 s` (Prism `EnsureAvailableMemory` waited `~180 s` pre-launch on `16.0 GiB` Mac) |
| **Run 3** (`20:21`) | Warm #2 | **307.46 s** | **294.15 s** | `20.35 s` (`11.91 s`) | **127.86 s** | `16384x16384x4` | `true` | `wall_launch_to_title_s = 318.17 s` |
| **Mean / Median** | — | **307.20 / 307.46 s** | **293.79 / 294.15 s** | **`21.04 s` (`13.09 s`)** | **108.20 / 102.38 s** | `16384x16384x4` | `true` | Reproducible across all 3 boots (`2,074` blockstate warnings each) |
- **Full Dec 6 Client Boot Phase Breakdown (`debug.log`, `T+0.00 s` `ModLauncher running` → `T+277.46 s` `CheckEngine: title button`, `ModernFix` `281.08 s`):**
  1. `T+0.00 → 11.22 s` (**`11.2 s`**): ModLauncher init, JiJ extraction, Mixin setup.
  2. `T+11.22 → 46.40 s` (**`35.2 s`**): FML mod construction, event wiring, KubeJS startup, common/client setup (643 mods).
  3. `T+46.40 → 62.47 s` (**`16.1 s`**): TaCZ `GunPackFinder` + `GunsmithLib` gunpack scanning/upgrading.
  4. `T+62.47 → 113.30 s` (**`50.8 s`**): Resource reload Phase 1 — `Worker-ResourceReload` parallel loading, `StitcherMixin`, ModernFix initial dynamic bake (`4,680` permanent models), and `ModelEvent.ModifyBakingResult` (**`19.44 s`**: `reinhardtshbm` `12.57 s` [64.7%], `modernfix` `2.03 s`, `visualworkbench` `1.53 s`, `singulo` `466 ms`, `ryzergen` `414 ms`, `create` `372 ms`, `mekanism` `297 ms`, `industrialforegoing` `258 ms`).
  5. `T+113.30 → 121.14 s` (**`7.8 s`**): Sound engine init + GPU upload of `16384×16384x4` `blocks.png-atlas` (`15:12:19.740`).
  6. `T+121.14 → 147.15 s` (**`26.0 s`**): Uploading 16 remaining atlases (`particles 8192×4096`, `armor_trims 4096×4096`, `gui 4096×2048`, etc.) + Subtle Effects sprite sets.
  7. `T+147.15 → 161.19 s` (**`14.0 s`**): Custom `ShaderInstance` program loading (`fdbosses`, `fdlib`, `netherexp`, `ars_nouveau`, `forbidden_arcanus`, `colourfuleverywhere`).
  8. `T+161.19 → 254.52 s` (**`93.3 s` — `33.6%` of total boot**): **`MoreCulling 1.0.11` defeating `ModernFix dynamic_resources` on the `Render thread`!** Verified in `ca.fxco.moreculling.mixin.Minecraft_managersMixin` + `BlockStateBase_cullShapeMixin`: MoreCulling runs `Block.BLOCK_STATE_REGISTRY.forEach(s -> s.moreculling$initShapeCache())` with no config bypass, calling `blockRenderManager.getBlockModel(state)` on every non-occluding `BlockState` and forcing synchronous single-threaded model loading/baking (`2,074` `BlockStateModelLoader` warnings).
  9. `T+254.52 → 277.46 s` (**`22.9 s`**): Post-model reload listeners (`AnimationLoader`, `Jupiter`, `FDLib`, `XaeroLib`, `EternalStarlight`, `EpicFight`, `PlayerAnimationRegistry`, remaining entity atlases, `Simple Menu`, title screen).
- *(In-world FPS, post-load Spark heap, and JEI search metrics still require an interactive world join — Sections 1.3 and 1.4.)*

---

### 1.3 Dedicated Measurement SOP: The 12+ JEI-Family Mods

Bytecode scanning found **193** jars implementing/referencing `mezz/jei/api/IModPlugin` / `@JeiPlugin`, anchored by **17 JEI-ecosystem `.pw.toml` entries** (`15` dedicated JEI core/addon/UI mods + `mezzconfig` + `more-overlays-updated`, plus JiJ `fractaljei` & `jeidrawables` inside `spectrumjei`). Because `smoke_test.py` runs headless without client JEI indexing, measure each mod individually as follows:

1. **Temporarily copy Spark into Prism (test only — remove immediately after!):**
   - Copy `.cache/dev-tools/spark-1.10.124-neoforge.jar` into Prism `.minecraft/mods/`.
2. **Enable JET diagnostics in Prism's local config ONLY** (`~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/config/justenoughthreads-client.toml` — never `pack/config/`):
   ```toml
   [diagnostics]
       pluginTiming = true
       registrationCounts = true
       memoryDiagnostics = true
   ```
3. **Launch Prism → create/join the standardized test world** and wait until JEI finishes indexing (do not press `F3+T` during indexing).
4. **Extract per-mod indexing time & registration counts** from Prism `.minecraft/logs/latest.log` (`justenoughthreads` & `mezz.jei.library.load.PluginCallerTimerRunnable` lines), plus `jeistuff` first-join server sync (`6.22 s` logged across `2,335` loot tables).
5. **Measure memory impact per JEI package** in-game:
   Run `/spark heapsummary --run-gc-before` and inspect retained bytes per package (`mezz.jei`, `justenoughthreads`, `jeistuff`, `jeiquickcraft`, `jeresources`, `ftbjeiextras`, `ae2jeiintegration`, `createjeicompat`, `jei_mekanism_multiblocks`, `mekagenjei`, `smithingtemplateviewer`, `justenoughprofessions`, `sophisticated_jei_index`, `spectrumjei`, `fractaljei`, `jeidrawables`, `nerb`, `moreoverlays`). For any addon exceeding `5,000 ms` or `100 MiB`, run a single A/B boot with that `.jar` temporarily moved aside to confirm delta.
6. **Clean up immediately after baseline:** Reset `pluginTiming = false`, `registrationCounts = false`, `memoryDiagnostics = false` in Prism's `justenoughthreads-client.toml` and **delete `spark-1.10.124-neoforge.jar` from Prism `.minecraft/mods/`**.

#### Per-Mod JEI-Family Baseline Table (Fillable)

| `#` | `.pw.toml` | `modId` / Version | `side` | Indexing Time (ms) | Recipes / Ingredients Registered | Retained Heap (MiB) | Notes |
|---:|---|---|---|---|---|---|---|
| 1 | `jei.pw.toml` | `jei` `19.76.1.484` | `both` | | | | Core viewer + recipe transfer channel |
| 2 | `mezzconfig.pw.toml` | `mezzconfig` `0.7.1` | `both` | — | — | | JEI config library |
| 3 | `just-enough-threads.pw.toml` | `justenoughthreads` `0.14.10` | `client` | | | | Off-thread JEI startup + budgeted filter |
| 4 | `notenoughrecipebook.pw.toml` | `nerb` `0.6.2+1.21.1` | `both` | | | | Disables vanilla recipe book |
| 5 | `jei-stuff.pw.toml` | `jeistuff` `1.21.1-1.4.0` | `both` | | | | Server sync measured: `6.22 s` on 1st join |
| 6 | `jei-quickcraft.pw.toml` | `jeiquickcraft` `2.1.0` (⚠ filename: `1.1`) | `both` | | | | Quick-craft overlay + server handler |
| 7 | `just-enough-resources-jer.pw.toml` | `jeresources` `1.6.0.66` | `client` | | | | Mob drops, dungeon loot, worldgen tabs |
| 8 | `just-enough-professions-jep.pw.toml` | `justenoughprofessions` `4.0.5` | `client` | | | | Villager profession tabs |
| 9 | `smithing-template-viewer.pw.toml` | `smithingtemplateviewer` `1.0.4` | `client` | | | | Armor trim preview recipes |
| 10 | `ftb-jei-extras.pw.toml` | `ftbjeiextras` `21.1.7` | `client` | | | | Quest integration |
| 11 | `ae2-jei-integration.pw.toml` | `ae2jeiintegration` `1.2.1` | `client` | | | | AE2 extra JEI pages |
| 12 | `createjeicompat.pw.toml` | `createjeicompat` `1.0.3` | `client` | | | | Paginated sequenced assembly |
| 13 | `just-enough-mekanism-multiblocks.pw.toml` | `jei_mekanism_multiblocks` `7.23` | `client` | | | | Mekanism multiblock previews |
| 14 | `mekagenjei-mekanism-generator-addon.pw.toml` | `mekagenjei` `1.2` | `client` | | | | Mekanism generator tabs |
| 15 | `sophisticated-jei-index.pw.toml` | `sophisticated_jei_index` `1.2.5` | `client` | | | | Backpack JEI index |
| 16 | `spectrumjei.pw.toml` | `spectrumjei` `21.1.12.1+neoforge` (+ JiJ `fractaljei`/`jeidrawables`) | `client` | | | | Spectrum JEI pages |
| 17 | `more-overlays-updated.pw.toml` | `moreoverlays` `1.24.2` | `client` | | | | Double-click JEI item highlight overlay |

---

### 1.4 Standardized 3-Run Cold & Warm Client Baseline Protocol

To avoid basing conclusions on a single `277 s` boot log, capture **at least 3 runs** (`Run 1: Cold` after fresh login / no recent Java process, `Run 2: Warm`, `Run 3: Warm`) under identical settings:

- **Test World Profile:**
  - Seed: `123456789` (or a dedicated fixed test save backed up before each batch), Game Mode: Creative, Coordinates: `/tp @s 0 <surface_y> 0` (plus a standardized 60-second straight flight path along `+X` from `0, 120, 0` to `1500, 120, 0` after chunks load).
  - Video settings: `Render Distance = 12`, `Simulation Distance = 8`, `Mipmap Levels = 4`, `VSync = OFF` (or `Max FPS = Unlimited` during FPS sampling), **Pass A:** Shaders `OFF`; **Pass B:** `ComplementaryReimagined_r5.9.3.zip` `ON`.
  - Prism Memory: `4096 MiB` min / `9216 MiB` max (`pack/user_jvm_args.txt`).
- **Step-by-Step Measurements:**
  1. **Time to Main Menu:** From `ModLauncher running` timestamp in `latest.log` to `ModernFix` `Game took X seconds to start` / `CheckEngine: title button`. Repeat 3× (`1` cold + `2` warm).
  2. **Time to Join World:** Click **Singleplayer → Load Test World** and record wall time from `Starting integrated server` to player spawn rendered (`Time elapsed` / first world frame). Repeat 3×.
  3. **Memory After Load:** Wait 30 s after world join + JEI finish, run `/spark heapsummary --run-gc-before` and `/spark health --memory`, and record F3 top-left retained heap + AllTheLeaks summary.
  4. **Recipe Viewer Startup, Size & Search Lag:** Record total JEI indexing wall time, total ingredient count (from `registrationCounts = true`), and perceived/frame-time stall when typing `@create`, `#c:ingots`, and `$enchant` (tooltip query) into JEI's search bar.
  5. **In-World FPS & TPS (Stationary + Flight):**
     - **Stationary (60 s):** Record F3/Sodium average FPS and 1% low FPS; run `/spark profiler --timeout 30` and `/spark tps` (note **5s / 10s / 1m / 5m TPS** and **MSPT**).
     - **Flight (60 s):** Fly at constant speed along `+X` for 60 s and record FPS, 1% low, and `/spark tickmonitor` max tick spike.
     - **Warning:** Never use `/neoforge tps` — it reports a static `20.000` on this pack.

#### Fillable Client Baseline Template

| Metric | Run 1 (Cold) | Run 2 (Warm) | Run 3 (Warm) | Mean / Median | Notes |
|---|---|---|---|---|---|
| **Time to Main Menu (s)** | `317.97 s` (`303.84 s` ML→Title) | `296.17 s` (`283.39 s` ML→Title) | `307.46 s` (`294.15 s` ML→Title) | **307.20 / 307.46 s** | Automated via [`scripts/client_boot_bench.py`](../../scripts/client_boot_bench.py) |
| **Time to Load Test World (s)** | | | | | Integrated server start → player control |
| **JEI Total Indexing Time (s)** | | | | | From JET log |
| **JEI Total Ingredients / Recipes** | | | | | From `registrationCounts = true` |
| **JEI Search Lag (`@create` / `#c:ingots` / tooltip)** | | | | | Frame hitch ms or subjective rating |
| **Post-Load Retained Heap (MiB)** | | | | | `/spark heapsummary --run-gc-before` |
| **Blocks Atlas Size (`latest.log`)** | `16384x16384x4` | `16384x16384x4` | `16384x16384x4` | `16384x16384x4` | Check `blocks.png-atlas` line |
| **Stationary FPS / 1% Low (Shaders OFF)** | | | | | 60 s at `(0, surface, 0)` |
| **Stationary FPS / 1% Low (Complementary ON)** | | | | | 60 s at `(0, surface, 0)` |
| **Flight FPS / 1% Low (Shaders OFF)** | | | | | 60 s flight `+X` |
| **Integrated Server TPS & MSPT (`/spark tps`)** | | | | | Never use `/neoforge tps` |

---

## 2. What Is Currently Hurting Performance / Top Risks

1. **`16384×16384` Blocks Atlas at Apple Silicon / OpenGL 4.1 Ceiling (CRITICAL):**
   `blocks.png-atlas` is already `16384×16384`, matching Apple Silicon's `GL_MAX_TEXTURE_SIZE = 16384`. Two mods drive nearly half of all block/item PNG pixel area (`159.1M px` padded across `/textures/{block,item}/`): **`celestech` (`All Rights Reserved`, `53.10M px` in `>=512px` textures, up to `2560×2560`)** and **`superb-warfare` (`GPLv3`, `19.40M px` in `>=512px` textures, `2048×2048` `bocek.png`)**.
2. **`93.3 s` Synchronous Model/Blockstate Phase Driven by `MoreCulling` × `ModernFix` (`33.6%` of Menu Boot):**
   Even with `ModernFix` `mixin.perf.dynamic_resources=true` active, `MoreCulling 1.0.11` (`Minecraft_managersMixin` / `BlockStateBase_cullShapeMixin`) eagerly iterates `Block.BLOCK_STATE_REGISTRY` on `Render thread` during resource reload and calls `blockRenderManager.getBlockModel(state)`, forcing synchronous loading/baking across all mods (`93.3 s` + `2,074` warnings). Meanwhile `reinhardtshbm` takes **`12.57 s`** (`64.7%` of `19.44 s`) inside `ModelEvent.ModifyBakingResult`.
3. **Unpruned JEI Surface (`193` Plugin Jars, `64,637` Recipes, No KubeJS Hiding, Unpinned JEI Client Config):**
   AlmostUnified hides `652` tag-matched items, but there is no `kubejs/client_scripts` `RecipeViewerEvents.removeEntriesCompletely` pass, no `c:tiny_dusts/{material}` unification, and `config/jei/client/default/jei-client.ini` is unpinned.
4. **Unpinned Client Rendering & Culling Defaults (`Default Options` `extra/` Unused):**
   `sodium-options.json`, `immediatelyfast.json`, `entityculling.json`, `moreculling.toml`, and `options.txt` are not shipped under `pack/config/defaultoptions/extra/`.
5. **Older Java 17 G1GC Tuning (`pack/user_jvm_args.txt`):**
   Uses ATM10's older Java 17 flags (`MaxGCPauseMillis=200`, `G1HeapRegionSize=8M`) rather than ATM10's Java 21 G1GC (`MaxGCPauseMillis=50`, `G1HeapRegionSize=32M`).
6. **Non-Blocking Log/Runtime Errors:**
   `AllTheLeaks` (`sereneseasons.UntrackedIssue001` constructor failure) and `AlmostUnified` (`forbidden_arcanus:stella_arcanum` bound to both `stone` and `deepslate` tags) log errors every boot.

---

## 3. Prioritized Recommendations

### 3.1 Quick Wins (Low Risk, High Impact)

| # | Item | Exact Change | Why / Phase 4 Evidence | `1.21.1` NeoForge Compat | Verification & Rollback |
|---|---|---|---|---|---|
| **QW-1** | **Drop `blocks.png-atlas` below `16384×16384` (Decision Required Before Implementing)** | **Three options to choose from** (see Section 3.1a license & Stitcher projection tables below): **Option A (Recommended):** Remove or replace `celestech` (`All Rights Reserved`) **+** downscale open-licensed `>=512px` textures (`superb-warfare` `GPLv3`, `oritech` `CC0`, `mekanism-more-machine` `MIT`, `reinhardtshbm` `GPLv3/LGPLv3`, `chemlib` `LGPLv2.1`, `smartstock` `MIT`) to `256px`/`512px` in a GPLv3-compatible resourcepack → **`16384×8192`** (`-50%` VRAM). **Option B:** Keep `celestech` and obtain author permission (or ship an optional local-only downscale script, never committed ARR PNGs). **Option C:** Accept `16384×16384` / lower `mipmapLevels`. | Baseline padded PNG area is `159.1M px` (+~`23M px` `blocks.json` dirs = `16384×16384`). Simulation proves keeping `celestech` while downscaling open mods still lands at `16384×16384`, whereas Option A drops a full power-of-two step to **`16384×8192` (`57.5%–63.9%` occ)** with zero ARR redistribution. | Zero code changes; resourcepack overrides + optional `celestech` removal cleanly reversible. *(Note: GPLv3 copyleft applies to modified `superb-warfare` PNGs.)* | **Test:** Verify `blocks.png-atlas` drops to `16384x8192` in `latest.log` + visual check. **Rollback:** Revert pack folder / `.pw.toml`. |
| **QW-2** | **Ship verified client render/culling defaults under `config/defaultoptions/extra/config/`** | Place curated configs inside `pack/config/defaultoptions/extra/config/` (`Default Options 21.1.8` `ExtraDefaultOptionsHandler`, first-launch only, never overwrites player edits!): `sodium-options.json` (`Sodium 0.8.14-beta.2`: `chunk_builder_threads: 0`, `chunk_build_defer_mode: "ALWAYS"`, `animate_only_visible_textures: true`, `use_entity_culling: true`, `use_fog_occlusion: true`, `use_block_face_culling: true`, `quad_splitting_mode: "SAFE"` — **`use_no_error_g_l_context` DROPPED**), `immediatelyfast.json` (`ImmediatelyFast 1.6.15`: `hud_batching: false` or `true`, `font_atlas_resizing: true`, `map_atlas_generation: true`, `fast_text_lookup: true`, `fast_buffer_upload: true`), `entityculling.json` (`EntityCulling 1.11.3`: `configVersion: 9`, `safeMode: true` w/ built-in Create/BetterEnd whitelists), and `moreculling.toml` (`MoreCulling 1.0.11`, if kept: `version = 1`, `leavesCullingMode = "DEFAULT"`, `useBlockStateCulling = true`, `useCustomItemFrameRenderer = true`). **Verify Mixin-plugin timing:** check on a clean config dir whether `Sodium` / `ImmediatelyFast` write files before `GameConfig.<init>()` (`EARLY_LOAD`). | Proven in [`Craftoria`](https://github.com/TeamAOF/Craftoria/tree/main/config) while fixing two flaws: exact keys verified against installed jars (`Sodium 0.8.14-beta.2`, `EntityCulling 1.11.3` `configVersion: 9`, `MoreCulling 1.0.11`), and `defaultoptions/extra/` protects existing player settings across pack updates. | Exact schemas read from Prism's generated `v0.3.6` configs (`docs/audit/audit.md`). | **Test:** Boot a fresh empty-config test instance and check `DefaultOptions` logs (`Populated ...`) + stationary/flight FPS. **Rollback:** Delete files under `config/defaultoptions/extra/config/`. |
| **QW-3a** | **Pin JEI client search defaults (`config/defaultoptions/extra/config/jei/client/default/jei-client.ini`)** | Note real JEI `19.76.1.484` + `MezzConfig 0.7.1` path: `config/jei/client/default/jei-client.ini` (NOT `config/jei/jei-client.ini`). Ship via `defaultoptions/extra/` setting `tooltipSearchMode = REQUIRE_PREFIX` (instead of default `ENABLED`) alongside `modNameSearchMode = REQUIRE_PREFIX`, `tagSearchMode = REQUIRE_PREFIX`, `colorSearchMode = DISABLED`, `resourceLocationSearchMode = DISABLED`, `creativeTabSearchMode = DISABLED`. | Avoids full tooltip scans on every plain keystroke in JEI while allowing `$` prefix searches and preserving player customization. | Exact INI section `[search]` and key names verified from Prism's generated `config/jei/client/default/jei-client.ini`. | **Test:** Verify fresh profile copies `jei-client.ini` and `$tooltips` requires prefix / keystroke latency drops. **Rollback:** Delete file from `defaultoptions/extra/`. |
| **QW-3b** | **Fix AlmostUnified `stella_arcanum` error + add `c:tiny_dusts/{material}` unification** | In `pack/config/almostunified/unification/materials.json` and `duplicates.json` / tag config, exclude/override `forbidden_arcanus:stella_arcanum` (`stoneVariants` vs `deepslate`) and add `c:tiny_dusts/{material}` (matching ATM10-Sky). | Clears recurring boot error on every server/client start (`stella_arcanum`) and unifies tiny-dust duplicates. | Native `AlmostUnified 1.4.2` (`1.21.1` NeoForge). | **Test:** `smoke_test.py` (`0` AlmostUnified errors) + verify hidden item count delta. **Rollback:** `git checkout pack/config/almostunified/`. |
| **QW-3c** | **Add KubeJS `RecipeViewerEvents.removeEntriesCompletely` script** | Create `pack/kubejs/client_scripts/hide_jei_entries.js` using `RecipeViewerEvents.removeEntriesCompletely('item', ...)` to hide unobtainable/broken/disabled items (such as the 4 unregistered `industrialforegoingextra` entries stripped in `server_scripts/tag_fixes.js` and any disabled creative/admin clutter). | Matches [`ATM-10/RecipeViewer.js`](https://github.com/AllTheMods/ATM-10/blob/main/kubejs/client_scripts/RecipeViewer.js); trims dead JEI entries and shrinks search index. | Native `KubeJS` `1.21.1` NeoForge client event. | **Test:** Measure JEI registered ingredient count and search speed. **Rollback:** Delete `pack/kubejs/client_scripts/hide_jei_entries.js`. |
| **QW-4** | **Ship `Spark` (`1.10.124-neoforge`, `both`) for player/dev profiling** | `packwiz curseforge install spark` (`side = "both"`, matching `.cache/dev-tools/spark-1.10.124-neoforge.jar`). *(`Observable 5.4.4` is **already installed** via `pack/mods/observable.pw.toml`.)* | Shipped alongside Observable in ATM10, Craftoria, FTB Evolution, and ATM10-Sky; gives testers `/spark heapsummary` and `/spark profiler` without dev jar injection. | Verified `1.10.124-neoforge` already passes `smoke_test.py --profile` (`docs/smoke-runs/2026-12-07T112614Z.md`). | **Test:** `smoke_test.py` + `/spark tps` & `/spark heapsummary` in Prism. **Rollback:** `packwiz remove spark`. |

#### 3.1a `QW-1` Prerequisite Data: Texture Licenses & Stitcher Atlas Projections (`>=512px` PNGs)
Measured across all `643` jars (`assets/*/textures/{block,item}/*.png`, `mipmap=4` 16px-aligned Stitcher heuristic):

**Mod licenses for every mod contributing `>=512px` block/item sprites (verified in `META-INF/neoforge.mods.toml`):**

| Mod (`.pw.toml`) | `>=512px` Count (`>=1024px`) | Padded `>=512px` Area | Jar `neoforge.mods.toml` License | Redistributable Modified PNGs in MIT Repo? |
|---|---:|---:|---|---|
| `celestech.pw.toml` | `45` (`15`) | **`53.10M px`** | **`All Rights Reserved`** | **No** (ARR — requires explicit permission or removing/replacing mod) |
| `superb-warfare.pw.toml` | `23` (`13`) | **`19.40M px`** | **`GNU General Public License v3.0`** | **GPLv3 copyleft** (must ship modified sprites under GPLv3 + notice, not MIT) |
| `voltex.pw.toml` | `25` (`2`) | `4.46M px` | **`All Rights Reserved`** | **No** (ARR) |
| `oritech.pw.toml` | `9` (`0`) | `2.36M px` | **`CC0-1.0`** | **Yes** (Public domain / CC0) |
| `mekanism-more-machine.pw.toml` | `2` (`2`) | `2.10M px` | **`MIT`** | **Yes** |
| `reinhardts-hbm-neoforgeport.pw.toml` | `18` (`1`) | `1.56M px` | **`GPL-3.0-or-later, LGPL-3.0-or-later`** | **GPLv3/LGPLv3 copyleft** (not MIT) |
| `chemlib.pw.toml` | `1` (`1`) | `1.29M px` | **`LGPLv2.1`** | **LGPLv2.1 copyleft** |
| `tacz-refit.pw.toml` | `1` (`1`) | `1.18M px` | **`All Rights Reserved`** | **No** (ARR) |
| `smartstock.pw.toml` | `1` (`1`) | `1.05M px` | **`MIT`** | **Yes** |
| `vics-point-blank.pw.toml` | `2` (`0`) | `1.01M px` | **`All Rights Reserved`** | **No** (ARR) |
| *(Remaining 8 open/ARR mods)* | `12` (`1` `simplyswords`) | `<0.55M px` each | Mixed (`MIT`, `Polyform Shield`, `CC BY-NC-ND 4.0`, ARR, `Timefall`) | Skip non-open mods |

**Stitcher power-of-two projection table (PNG area below excludes ~`23M px` extra `blocks.json` directory sources; target `<80%` PNG occupancy before `blocks.json` so total runtime atlas drops below `16384×16384`):**

| Scenario | Padded PNG Area | Projected Atlas Dimensions | PNG Occupancy | Drops Power-of-Two Step? | License Compliance |
|---|---:|---|---|---|---|
| **Baseline (`v0.3.6`)** | `159.1M px` | **`16384 × 16384`** | `59.3%` (`182.9M px` w/ dirs) | — | Clean |
| Keep `celestech` + downscale open `>=512px` → `256px` | `133.4M px` | **`16384 × 16384`** | `49.7%` | **No** (still `16384×16384`) | Clean (GPLv3/LGPL/MIT/CC0 only) |
| Remove `celestech` only | `102.8M px` | `16384 × 8192` *(PNG-only)* | `76.6%` *(tight w/ `blocks.json` dirs!)* | Borderline w/ `blocks.json` | Clean (no modified ARR textures) |
| **Option A1: Remove/replace `celestech` + downscale open `>=512px` → `512px`** | **`85.8M px`** | **`16384 × 8192`** | **`63.9%`** | **Yes (-50% max height / VRAM)** | Clean (open-licensed only; GPLv3/LGPL segregated) |
| **Option A2: Remove/replace `celestech` + downscale open `>=512px` → `256px`** | **`77.1M px`** | **`16384 × 8192`** | **`57.5%`** | **Yes (-50% max height / VRAM, safest headroom)** | Clean (open-licensed only; GPLv3/LGPL segregated) |
| Downscale ALL `>=256px` → `128px` *(for reference)* | `54.5M px` | `16384 × 8192` | `40.6%` | Yes | **Blocked** (modifies ARR textures without permission) |

#### 3.1b Apple Silicon Unified Memory Cost & Iris PBR Verification (`celestech` / `QW-1` Decision Aid)
On Apple Silicon, OpenGL/Metal texture allocations live in the same `16 GiB` unified physical memory pool as the OS, JVM heap, and Metaspace. With `RGBA8` (`4 Bpp`) and `mipmapLevels = 4` (5 mip levels: $1 + \frac{1}{4} + \frac{1}{16} + \frac{1}{64} + \frac{1}{256} = \frac{341}{256} \approx 1.3320\times$ base area):

- **Iris PBR bytecode & archive check (`iris-neoforge-1.8.14-beta.1+mc1.21.1.jar`):**
  - `net.irisshaders.iris.pbr.loader.AtlasPBRLoader.load(...)` keeps `normalAtlas` and `specularAtlas` as `null` and **skips `tryUpload()` completely** when zero sprites match (`_n.png` / `_s.png` matching a stitched base `.png`).
  - Scanning all `644` mod jars, `resourcepacks/`, and `global_packs/required_resources/` found `_n`/`_s` files in `10` archives (`9` mod jars + `1` optional resource pack `Mob Grinding Utils Vanillafied.zip`):
    - **`_n.png` (`NORMAL`) matched in `blocks.png-atlas`:** **`0`** (`tacz` 24 & `EliteX` 1 live under `custom/` gunpacks; `mob_grinding_utils`, `Vanillafied`, and `supplementaries` have no matching base `.png`) → **`normalAtlas` is skipped (`0 MiB`)!**
    - **`_s.png` (`SPECULAR`) matched in `blocks.png-atlas`:** **`220` sprites across `4` mod jars** (`BetterEnd` `216`, `ars_elemental` `2`, `Voltex` `1`, `reinhardtshbm` `1`); **`0` from optional resource packs**.
    - Therefore **Iris PBR shaders ON allocates `2` full-size atlases (diffuse + `_s`)**, and dropping optional resource packs saves **`0 MiB`**.

| Atlas Configuration | Level-0 Size | Shaders OFF (`1` atlas w/ mips) | Upload Staging Peak (`~2×`) | Iris PBR Shaders ON (`2` atlases: diffuse + `_s`; `_n` skipped) |
|---|---:|---:|---:|---|
| **`16384 × 16384`** *(current)* | `1,024.0 MiB` (`1.00 GiB`) | **`1,364.0 MiB` (`1.33 GiB`)** | **`~2.66 GiB`** | **`2,728.0 MiB` (`2.66 GiB`)** continuous (`4.00 GiB` if any mod/pack ever adds a matched `_n.png`) |
| **`16384 × 8192`** *(`QW-1` Option A1/A2)* | `512.0 MiB` (`0.50 GiB`) | **`682.0 MiB` (`0.67 GiB`)** | **`~1.33 GiB`** | **`1,364.0 MiB` (`1.33 GiB`)** continuous (**saves `0.67 GiB` OFF / `1.33 GiB` ON**) |

### 3.2 Medium Items

| # | Item | Exact Change | Why / Phase 4 Evidence | `1.21.1` NeoForge Compat | Verification & Rollback |
|---|---|---|---|---|---|
| **MED-0** | **Restore `ModernFix dynamic_resources` laziness against `MoreCulling` (`-70 s to -90 s` estimated boot win)** | Targets the verified **`93.3 s` (`33.6%`)** `Render thread` `BlockStateModelLoader` stall (`audit.md` §3.4.2): **Option A (Preferred, `leylines_patches`):** Add a client Mixin making `MoreCulling`'s `moreculling$initShapeCache()` compute lazily on first culling query instead of iterating `Block.BLOCK_STATE_REGISTRY` eagerly at resource reload. **Option B (Zero-code alternative):** Remove `moreculling.pw.toml` (`client`-only; `Sodium 0.8.14-beta.2` + `EntityCulling 1.11.3` still perform block-face, fog, and async BE culling, losing item-frame/painting/sign-text culling). Also profile/investigate `reinhardtshbm`'s `12.57 s` `ModelEvent.ModifyBakingResult` (`64.7%` of dynamic bake). | Bytecode in `Minecraft_managersMixin` + `BlockStateBase_cullShapeMixin` proves MoreCulling triggers full-registry `getBlockModel(state)` calls with no config toggle, defeating `ModernFix dynamic_resources`. Estimated **-70 s to -90 s** menu boot + lower client heap. | Option A is a targeted `leylines_patches` client Mixin; Option B is `packwiz remove moreculling`. | **Test:** Re-run 3× `scripts/client_boot_bench.py` + inspect `blocks` rendering (leaves, item frames, Create, Ecliptic Seasons). **Rollback:** Revert patch / re-add `moreculling`. |
| **MED-1** | **Ship curated `pack/config/defaultoptions/options.txt`** | Commit `options.txt` pinning `renderDistance:12`, `simulationDistance:8`, `mipmapLevels:4`, `maxFps:120`, `enableVsync:true`, `entityDistanceScaling:1.0`. | Used by [`ATM10-Sky`](https://github.com/AllTheMods/All-the-mods-10-Sky/blob/main/config/defaultoptions/options.txt) and Industrial Logistics; prevents first-time players from launching at excessive render/sim distance or `Uncapped` menus. | `Default Options 21.1.8` already installed; applies only when client has no existing `options.txt`. | **Test:** Launch fresh Prism profile copy and inspect Video Settings. **Rollback:** Delete `pack/config/defaultoptions/options.txt`. |
| **MED-2** | **Audit & prune high-cost JEI-family addons + `mainThreadPlugins` cleanup** | After filling the Phase 3 per-mod JEI table (Section 1.3), remove/disable any non-essential JEI addon costing `>5 s` or `>100 MiB` (e.g. `smithing-template-viewer`, `mekagenjei`, or `just-enough-resources` if redundant with `jei-stuff`), and trim **only the 5 absent mod IDs** (`alexscaves:alexscaves`, `experienceobelisk:jei_plugin`, `collectorsreap:jei_plugin`, `theurgy:jei_plugin`, `productivetrees:productivetrees`) from `justenoughthreads-client.toml` `mainThreadPlugins`. **KEEP `hephaestus:jei_plugin`** (`hephaestus-forge.pw.toml` IS installed!). | Cuts JEI startup & memory directly based on measured per-plugin numbers rather than guessing ([`justenoughthreads-client.toml`](../../pack/config/justenoughthreads-client.toml)). | Pure config/mod-removal on client JEI addons; preserves `hephaestus:jei_plugin` main-thread guard. | **Test:** Compare JEI indexing time & retained heap before/after. **Rollback:** Re-add removed `.pw.toml` or restore `mainThreadPlugins`. |
| **MED-3** | **Add `Fast IP Ping` (`client`)** | `packwiz modrinth install --project-id 9s6osm5g --version-id ...` (`fast-ip-ping`, `v1.0.12-mc1.21.1-neoforge`, `side = "client"`). | Used by Industrial Logistics (`1.21.1` NeoForge); skips blocking reverse-DNS lookups on numeric server IPs. *(Note: do **not** add `I'm Fast` — pack already ships `Too Fast` `0.4.3.6`.)* | Verified `v1.0.12-mc1.21.1-neoforge` on [Modrinth](https://modrinth.com/mod/fast-ip-ping). | **Test:** Open Multiplayer screen with a numeric IP server entry. **Rollback:** `packwiz remove fast-ip-ping`. |
| **MED-4** | **Write server/singleplayer pregeneration & crash-triage guide (`docs/PREGEN.md`)** | Document `/neoforge generate`, `Bye?Pregen!`, recommended pregen radii, RAM headroom, and `/spark` + Crash Assistant reporting steps. | Closes the operational gap identified in Phase 1 ([`audit.md`](audit.md#L161)) and mirrors [`alltheguides/lag.md`](https://github.com/AllTheMods/alltheguides/blob/master/docs/help/lag.md). | Docs only. | **Test:** Review accuracy against `server/README.md` & `rules.md`. **Rollback:** Delete doc. |
| **MED-5** | **Tune `pack/user_jvm_args.txt` G1GC flags to Java 21 + document optional GenZGC** | *(Moved from Quick Wins — requires before/after FPS/MSPT measurement.)* Update `pack/user_jvm_args.txt` to Java 21 G1GC (`-XX:+UnlockExperimentalVMOptions -XX:+UseG1GC -XX:G1NewSizePercent=20 -XX:G1ReservePercent=20 -XX:MaxGCPauseMillis=50 -XX:G1HeapRegionSize=32M` + keep `-XX:+ParallelRefProcEnabled -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -Dfml.loginTimeout=150 -Dfml.readTimeout=150`), and document ATM10's optional Generational ZGC flags in `README.md` for `12 GB+` client systems. | Replaces ATM10's older Java 17 `200 ms / 8M` flags with ATM10's current [`Java 21`](https://github.com/AllTheMods/alltheguides/blob/master/docs/help/java.md) `50 ms / 32M` G1GC profile; GC tuning can regress throughput or pause tails under 643 mods if unmeasured. | Standard Java 21 HotSpot flags (macOS `arm64` & Linux `x86_64`). | **Test:** Run `update_prism.py`, measure 60 s flight 1% low FPS + `smoke_test.py` P99 MSPT before vs after. **Rollback:** `git checkout pack/user_jvm_args.txt`. |

### 3.3 Experimental Items (Measure Carefully)

| # | Item | Exact Change | Why / Phase 4 Evidence | `1.21.1` NeoForge Compat | Verification & Rollback |
|---|---|---|---|---|---|
| **EXP-1** | **Test `ServerCore` (`1.5.19+1.21.1`) alongside `C2ME` + `Lithium` (chunk options OFF)** | Install `servercore` (`side = "both"`) with `optimizations.yml` overlapping flags **disabled** (`reduce-sync-loads: false`, `cache-ticking-chunks: false`, `fast-biome-lookups: false`), testing only `lobotomize-villagers.enabled: true` and `dynamic.enabled: true` (as in FTB Evolution). | Used by ATM10 and FTB Evolution for server tick/villager scaling; **neither runs C2ME**, so C2ME + ServerCore interaction is **unproven** here ([`research.md`](research.md#L107)). | `1.5.19+1.21.1` on [Modrinth](https://modrinth.com/mod/servercore); high risk of `ServerChunkCache` mixin overlap if chunk options are left on. | **Test:** Dedicated `smoke_test.py` + `save_bench.py` + villager-hall TPS test. **Rollback:** `packwiz remove servercore` + delete `pack/config/servercore/`. |
| **EXP-2** | **Test ModernFix `deduplicate_location` / `dynamic_entity_renderers`** | Trial `mixin.perf.deduplicate_location=true` and `mixin.perf.dynamic_entity_renderers=true` in `pack/config/modernfix-mixins.properties` one at a time (keep `stability_level=GA`). | Targets remaining model/resource memory & entity bake time once `MED-0` unblocks `dynamic_resources`; disabled by default in ModernFix because some mods hash `ResourceLocation` or render entities unusually. | Built into installed `ModernFix 5.28.0`. | **Test:** 3-run `client_boot_bench.py` + `/spark heapsummary` + visual test of Epic Fight / EMF / TaCZ / GeckoLib entities. **Rollback:** Remove lines from `modernfix-mixins.properties`. |
| **EXP-3** | **Test JET `parallelVanillaRecipes = true`** | Flip `parallelVanillaRecipes = true` in `pack/config/justenoughthreads-client.toml`. | Pre-resolves recipe ingredient tags on worker threads during JEI startup. Marked experimental by JET because lazy ingredient caches can race. | Built into installed `JET 0.14.10`. | **Test:** 3-run client world-join JEI indexing + compare total registered recipe count. **Rollback:** Flip back to `false`. |

### 3.4 Low-Priority Cleanup / Housekeeping (Non-Performance)

These surfaced in Phase 1 and do **not** materially affect runtime performance; batch them separately at low priority:
1. **`pack/config/fml.toml` (`versionCheck = false`):** Eliminates 100+ background HTTP mod-update checks and `VersionChecker` log noise on launch (`ATM-10/fml.toml`; downgraded from Medium).
2. **`pack/mods/client-tweaks.pw.toml` (`side = "both"` → `"client"`):** Avoids shipping a pure client GUI/input mod to dedicated servers.
3. **`sophisticated-jei-index` optional-mixin log warnings (12 lines):** Harmless probes for absent EMI/RS/Tom's/Beyond Dimensions classes; no action needed unless upstream adds a config toggle.
4. **`server/run.sh` line 34 log typo:** Change `echo "heap ${heap}M (container ${memory}M, ZGC headroom reserved)"` to `G1GC headroom reserved`.
5. **CI enforcement for `docs/mods/manifest.md` (with jarless-CI limitation addressed):**
   - **Limitation:** GitHub Actions runners have no local Prism `.minecraft/mods/` cache (`0/643 jars` locally), so `python3 scripts/mod_inventory.py --check` in jarless CI currently verifies `.pw.toml` sync (`filename`, `source`, `side`, `category`), missing/extra rows, and duplicates, **skipping** jar `modId` and jar TOML `version` drift checks (`if r["jar_found"]:`).
   - **Proposed solution:** Add a small committed snapshot file (e.g. `docs/mods/jar-metadata.json`) mapping each `<pw_file>` → `{sha_hash, filename, mod_id, display_name, toml_version, display_version}`, updated automatically by `scripts/mod_inventory.py --write` whenever jars are present. In jarless CI, `--check` loads `jar-metadata.json` when `sha_hash` matches the `.pw.toml` `download.hash` (failing if `--write` wasn't re-run with jars on a mod bump, and catching `modId`/`version` drift even with zero jars in CI). *(Alternative: download/cache jars in CI via CurseForge/Modrinth hashes, which requires secrets and heavier runner traffic.)*
6. **Resolve `defaultconfigs/` policy (`docs/TODO.md` R2):** Decide whether server-balance configs belong in `pack/defaultconfigs/` or stay in `pack/config/`.

---

## 4. Proposed Post-Approval Execution Batches

Before starting **Batch 1**, confirm your decision on **`QW-1` (Option A1/A2 removing/replacing `celestech` vs Option B vs Option C)** and **`MED-0` (`MoreCulling` Option A `leylines_patches` Mixin vs Option B remove `moreculling`)**:

---

## 5. Post-Approval Execution Log & Updated Findings (Dec 7, 2026)

### 5.1 Memory-Pressure Telemetry & `8192 MiB` 3-Run Re-Baseline (`16.0 GiB` Mac)
Changing Prism `instance.cfg` `MaxMemAlloc` from `9216` to **`8192 MiB`** (`4096 MiB` min) and sampling macOS `vm.swapusage` / `memory_pressure -Q` / `vm_stat` via `scripts/client_boot_bench.py --sample-memory` ([`docs/audit/client-boot-baseline-8192.json`](client-boot-baseline-8192.json), [`docs/audit/bench-8192-run1.json`](bench-8192-run1.json), [`docs/audit/bench-8192-warm.json`](bench-8192-warm.json)):
- **Eliminated Prism `EnsureAvailableMemory` stalls:** `9216 MiB` paused `180 s` and `359 s` pre-launch on a `16.0 GiB` host; `8192 MiB` launched with `0 s` pre-launch delay across all 3 runs.
- **`8192 MiB` 3-Run Baseline (643 mods, before batches):**
  - Run 1: `ModernFix` **`264.68 s`** (`ModLauncher→Title` `252.89 s`, swap peak `10,161.3 MiB`, `min_free_pct` `11%`)
  - Run 2: `ModernFix` **`296.44 s`** (`ModLauncher→Title` `282.70 s`, swap peak `11,053.6 MiB`, `min_free_pct` `8%`)
  - Run 3: `ModernFix` **`298.10 s`** (`ModLauncher→Title` `286.19 s`, swap peak `11,684.8 MiB`, `min_free_pct` `7%`)
  - **Mean / Median (`8192 MiB`):** **`286.41 s` / `296.44 s`** (`ModLauncher→Title` **`273.93 s` / `282.70 s`**) vs `307.20 s` / `307.46 s` at `9216 MiB` (**`-20.79 s` mean improvement**).

### 5.2 `MED-0` (`MoreCulling`) Local A/B & Revised Attribution
Testing `moreculling-neoforge-1.21.1-1.0.11.jar` temporarily moved out of Prism `.minecraft/mods/` (`8192 MiB`, 3 runs → [`docs/audit/bench-no-moreculling.json`](bench-no-moreculling.json); jar restored afterwards, `0` changes to `pack/`):
- **Without `MoreCulling`:** `ModernFix` **`298.49 s`**, **`336.98 s`**, **`299.36 s`** (mean **`311.61 s`**, median **`299.36 s`**) — **slower overall** by `+25.2 s` mean / `+2.9 s` median than the `8192 MiB` baseline (`286.41 s` mean), with `0` `BlockStateModelLoader` warnings (vs `2,074` with MoreCulling).
- **Post-shader → Title delta:** Mean fell only **`-6.43 s`** (`107.56 s` → `101.13 s`), disproving the earlier `-70 s to -90 s` estimate; the remaining ~`101 s` comes from other post-shader reload listeners (`AnimationLoader`, `Jupiter`, `EpicFight` item skins, `RL FIX`, `twilightforest:magic_paintings`, `Patchouli`, `GuideME`, `ParCool`, `CelesTech`, `CheckEngine`).
- **Outcome:** **`MoreCulling` kept.** Unposted upstream report drafted in [`docs/audit/moreculling-upstream-issue.md`](moreculling-upstream-issue.md). Stationary + flight FPS A/B (shaders OFF) on `MoreCulling` remains an interactive in-world check (`New World (1)` per Section 1.4).

### 5.3 Executed Batches & Hold Gates

| Batch / Item | Status | Observed Verification & Notes |
|---|---|---|
| **`QW-1` Hold (`rules.md` + `--audit`)** | **Guardrail landed; pack untouched** | Added `>=1024px` blocks-atlas projection rule to [`docs/mods/rules.md`](../mods/rules.md#L45) and automated atlas projection (`16384×16384`, `59.3%` POT area, `159.1M px` across `65,132` PNGs) in `python3 scripts/mod_inventory.py --audit`. `celestech` / resourcepack decision remains held. |
| **Batch 1 (`QW-2` via `defaultoptions/extra/config/`)** | **Landed (sans `immediatelyfast.json`)** | Bytecode verified `Sodium` loads `sodium-options.json` after `defaultoptions`, whereas `ImmediatelyFastMixinPlugin.onLoad()` writes `immediatelyfast.json` in `EARLY_LOAD` (`13 s` before `defaultoptions`). Landed `sodium-options.json` (no `use_no_error_g_l_context`, `chunk_builder_threads: 0`), `entityculling.json`, `moreculling.toml`. Clean-config functional boot ([`docs/audit/bench-batch1-qw2.json`](bench-batch1-qw2.json)): `290.72 s` ModernFix; `debug.log` confirmed `defaultoptions` populated all 3 files *(boot timing unreliable due to macOS swap)*. |
| **Batch 2 (`QW-3a` + `QW-3b`)** | **Landed & verified** | Added `pack/config/defaultoptions/extra/config/jei/client/default/jei-client.ini` (`tooltipSearchMode = REQUIRE_PREFIX`); functional client boot ([`docs/audit/bench-batch2-qw3.json`](bench-batch2-qw3.json): `341.20 s` ModernFix, *unreliable for timing due to swap*) verified `defaultoptions` copied `jei-client.ini` 4 s before `MezzConfig` read it. Added `c:tiny_dusts/{material}` to `almostunified/unification/materials.json` (server AutoHiding increased `185 → 186` groups, `652 → 653` items, unifying `#c:tiny_dusts/steel`); kept `ignored_items = []` after bytecode (`StoneVariantsImpl.class`) proved `stella_arcanum` logs occur before `ignored_items` is checked (intentional dual stone/deepslate worldgen). |
| **Batch 3 (`QW-4` Spark)** | **Landed & verified** | Verified `1.10.124-neoforge` is latest for `1.21.1` NeoForge; installed `pack/mods/spark.pw.toml` (`side = "both"`, `644` total mods), synced catalog (`667` mods), passed `smoke_test.py --skip-bench` (`98.2 s`, `Done 30.248 s`, `553` jars before `client-tweaks` move) and functional client boot ([`docs/audit/bench-batch3-qw4.json`](bench-batch3-qw4.json): `408.34 s` ModernFix, *unreliable for timing due to `6%` free RAM / `10.3 GiB` swap*). |
| **Batch 4 (`MED-1` `options.txt` + `README.md`)** | **Landed & verified** | Added `pack/config/defaultoptions/options.txt` (`renderDistance:12`, `simulationDistance:8`, `mipmapLevels:4`, `maxFps:120`, `enableVsync:true`, `entityDistanceScaling:1.0`, `darkMojangStudiosBackground:false`) and updated [`README.md`](../../README.md#L56) `### Memory` to `8 GB (8192 MB)` on `16 GB` hosts. Functional client boot ([`docs/audit/bench-batch4-med1.json`](bench-batch4-med1.json)): `394.88 s` ModernFix (*unreliable for timing due to `5%` free RAM / `9.8 GiB` swap*). |
| **Batch 5 (Housekeeping & Jar Snapshot CI)** | **Landed & verified** | Set `client-tweaks.pw.toml` `side = "client"`, `pack/config/fml.toml` `versionCheck = false`, `server/run.sh` `"G1GC headroom reserved"`, added [`docs/mods/jar-metadata.json`](../mods/jar-metadata.json) + `mod_inventory.py --check` to [`.github/workflows/installed-catalog.yml`](../../.github/workflows/installed-catalog.yml), updated [`CHANGELOG.md`](../../CHANGELOG.md), [`docs/mods/configs.md`](../mods/configs.md), and [`docs/mods/performance.md`](../mods/performance.md). Passed `smoke_test.py --skip-bench` (`552` server jars, `Done 27.447s`, `0` VersionCheck HTTP calls) and functional client boot [`bench-batch5-final.json`](bench-batch5-final.json) (`308.68 s` ModernFix, *unreliable for timing due to `7%` free / `10.0 GiB` swap*). |
| **Settled Decisions & Remaining Holds** | **Updated** | **Decided:** **`immediatelyfast.json`** (keep jar defaults, do not commit); **`QW-3c`** (dropped). **Still deciding:** `QW-1` (`celestech` / atlas pack). **Not approved:** interactive `MoreCulling` FPS A/B, `MED-2`, `MED-4`, `MED-5`, `EXP-1..3`. |

> **Per-Batch Boot Timing Reliability Note:** All earlier single-run per-batch timings (`bench-batch1-qw2.json` through `bench-batch5-final.json`, `290.72–408.34 s`) ran under active macOS memory pressure (`5–11%` free, `8.3–10.3 GiB` swap) with user desktop apps open and are **unreliable for per-batch timing comparisons** (they serve as functional boot/config verification only). Always compare performance against a clean-desktop 3-run baseline at `8192 MiB`.

### 5.4 Real Memory Picture, `8192/7168/6144 MB` Heap Sweep & Item 1 Finding
- **Item 1 (Silent exit at `~278 s` on Dec 7 `23:19:49` — PID `59409`):** `/usr/bin/log show` proved macOS jetsam / `memorystatus` did **not** kill the game (`runningboardd[175]`: `[anon<java>(501):59409] Ignoring jetsam update because this process is not memory-managed`; last `JetsamEvent` in `/Library/Logs/DiagnosticReports/` is `Nov 30`). Actual cause was a Dock force quit (`Dock[485]`: `Calling force quit asn=(0x0 0x1104103)` at `23:19:47.569` → `pid:59409 terminated` at `23:19:49.505`).
- **Competing App RSS & `T+183 s` Unified-RAM Swap Cliff:** Sampling `ps -axo rss=,pid=,comm=` + `jcmd` (`GC.heap_info` / `GC.run`) during client boots revealed that competing apps (`Zen` up to `4,248.9 MiB`, `equibop` `1,102–1,202 MiB`, `Antigravity` `817–1,034 MiB`, `zoom.us` `332.5 MiB`, `opencode` `103–126 MiB`) left too little physical RAM inside `16.0 GiB` unified memory once `16384×16384` `blocks.png-atlas` + 16 remaining atlases uploaded to GPU at `T+150–183 s` (dropping `mc_rss` from `3,157–3,383 MiB` down to `215–246 MiB` and pushing `8.3–9.4 GiB` into macOS swap).
- **Heap Sweep (`8192`, `7168`, `6144 MiB`, `MinMemAlloc=4096`, local `-Xlog:gc*`):**

| Heap (`MaxMemAlloc`) | Boot Outcome (`ModernFix`) | Live Heap After `GC.run` (Title) | Metaspace Used | Natural Full GCs (`G1 Compaction Pause`) | Total GC Pause (`% of boot`) | Peak MC RSS | Max Swap (`min free %`, `delta pageouts`) | Assessment |
|---|---|---|---|---:|---:|---:|---:|---|
| **`8192 MiB`** ([`bench-mem-8192.json`](bench-mem-8192.json)) | Pass (`305.17 s`, `ML→Title` `293.09 s`) | **`6,235.6 MiB`** (`1,956 MiB` headroom) | `995.6 MiB` | **`0`** *(1 was `jcmd GC.run`)* | `33.21 s` (`28.96 s` natural, `11.33%`) | `3,157.4 MiB` | `9,260.2 MiB` (`6%`, `5,775`) | **Chosen minimum safe heap** (`>= 1.5 GiB` headroom, `0` natural Full GCs) |
| **`7168 MiB`** ([`bench-mem-7168.json`](bench-mem-7168.json)) | Pass (`315.16 s`, `ML→Title` `308.30 s`) | **`6,223.7 MiB`** (**`944 MiB` headroom**) | `993.6 MiB` | **`2`** (`6.94 s`, `5.33 s`) *(+1 `jcmd`)* | `36.94 s` (`11.98%`) | `3,969.7 MiB` | `8,299.0 MiB` (`7%`, `2,247`) | Unsafe headroom (`< 1,000 MiB` left before world join/JEI/meshing) |
| **`6144 MiB`** (`gc-6144.log`) | **Timeout at `600 s`** | Thrashing around `5,739 MiB` old+humongous | `983.7 MiB` | **`89`** (`49.52 s` max pause) | **`385.64 s` (`64.27%`)** | `5,393.7 MiB` | `8,865.4 MiB` (`6%`) | Unbootable — live retained set exceeds usable `6 GiB` young+old heap |

### 5.5 Clean `8192 MiB` 3-Run Baseline, Heap Histogram & Resolved `MoreCulling` JFR A/B (`v0.3.7`)
- **Clean 3-Run `8192 MiB` Baseline ([`client-boot-baseline-clean.json`](client-boot-baseline-clean.json)):** `Zen` and `Equibop` closed (`Brave` `2.87 GiB` before Run 1 / `0.56–0.60 GiB` before Runs 2–3; `Antigravity` `0.53–1.04 GiB`):
  - **Run 1:** `ModernFix` **`250.91 s`** (`ML→Title` `244.55 s`, wall `260.52 s`, post-shader `89.52 s`, live heap **`6,526.7 MiB`**, Metaspace `995.6 MiB`, max swap **`9,214.8 MiB`**, `min_free_pct` `6%`, peak MC RSS `4,298.6 MiB`).
  - **Run 2:** `ModernFix` **`237.66 s`** (`ML→Title` `232.54 s`, wall `248.08 s`, post-shader `100.36 s`, live heap **`6,534.0 MiB`**, Metaspace `995.8 MiB`, max swap **`8,490.9 MiB`**, `min_free_pct` `7%`, peak MC RSS `5,085.9 MiB`).
  - **Run 3:** `ModernFix` **`250.07 s`** (`ML→Title` `244.16 s`, wall `259.31 s`, post-shader `95.26 s`, live heap **`6,558.8 MiB`**, Metaspace `995.6 MiB`, max swap **`8,745.9 MiB`**, `min_free_pct` `6%`, peak MC RSS `5,063.9 MiB`).
  - **Mean / Median:** **`246.21 s` / `250.07 s`** `ModernFix` (`240.42 s` / `244.16 s` `ML→Title`, **`95.05 s`** post-shader, **`6,539.8 MiB`** live heap after `GC.run`). *(Note: swap still hits `8.49–9.21 GiB` at `T+152 s` because `Brave` + `Antigravity` + JVM + atlas exceed `16 GiB` physical RAM.)*
- **Title-Screen Live Heap Histogram ([`heap-histogram.md`](heap-histogram.md)):**
  - `5,859.1 MiB` shallow objects (`6,526.7 MiB` live heap) driven by `byte[]` (`889.9 MiB`), `int[]` (`821.0 MiB` — mostly `BakedQuad` vertex data), `BakedQuad` (`7.30M` = `334.2 MiB`), `GeckoLib` (`267.4 MiB` + vectors/floats) + `AzureLib` (`257.6 MiB` + vectors/floats), `BlockState` (`1.23M` = `169.5 MiB`), `SubShape`/`SliceShape`/`VoxelShape[]`/`BlockStateBase$Cache` (`160.8 MiB`). Recipes = `0.28 MiB` at the title screen.
- **Resolved `MoreCulling` Contradiction ([`jfr-reload-profile.md`](jfr-reload-profile.md), [`bench-jfr-no-moreculling.json`](bench-jfr-no-moreculling.json)):**
  - Clean JFR boot **without** `MoreCulling`: `ModernFix` **`221.46 s`** (`-24.75 s`), `shaders_end → title` **`66.52 s`** (`-28.53 s`), live heap **`5,801.6 MiB`** (**`-738.2 MiB`** / `-2.47M` `BakedQuad`s / `-2.21M` `SubShape`+`SliceShape` / `-1.24M` `VoxelShape[]`s).
  - The remaining `66.52 s` shifted into **`punchy`** (`28.6 s`), **`tacz`** (`8.8 s`), **`sophisticatedbackpacks`** (`4.3 s`), and **`jupiter`** (`3.6 s`) via **`elysium_api` `UnionFileSystem` / `ConditionalAssetsHelper`** (`20.9%` deepest) right inside the `T+152–183 s` `8.44 GiB` swap cliff. Therefore a `MoreCulling` lazy-init Mixin is primarily a **`-0.72 GiB` heap win + `~25–29 s` boot win**, not a `-90 s` silver bullet.

---

## 6. One-Page 16 GB Mac Memory Budget & Ranked Options (`v0.3.7`)

### 6.1 Component Memory Budget on a `16.0 GiB` Apple Silicon Mac (`15.2–16.0 GiB` physical unified RAM)

| Component | Shaders OFF (`8192 MiB` Heap) | Iris Shaders ON (`_s` PBR Active) | Notes & Source |
|---|---:|---:|---|
| **Java Heap (committed / live at title)** | `8.00 GiB` (`6.39 GiB` live + `1.61 GiB` headroom) | `8.00 GiB` | Title-screen `jcmd GC.run` (`6,539.8 MiB` mean); world join needs the `~1.6 GiB` headroom |
| **JVM Metaspace (`644` mods, `188k` classes)** | `0.99 GiB` | `0.99 GiB` | Measured `995.6–1,012.9 MiB` committed |
| **JVM Native / CodeCache / Direct / LWJGL** | `~0.60–0.90 GiB` | `~0.80–1.10 GiB` | Thread stacks, Zlib/Deflater, OpenAL, GLFW/Metal |
| **`blocks.png-atlas` (`16384×16384`, 5 mips)** | **`1.33 GiB`** *(upload peak `~2.66 GiB`)* | **`2.66 GiB`** *(2 atlases: diffuse + `_s`)* | `AtlasPBRLoader` skips `normalAtlas` (`0` matched `_n`); `220` `_s` in 4 mod jars |
| **16 remaining texture atlases (`particles`, `gui`, etc.)** | `~0.40 GiB` | `~0.40 GiB` | `particles 8192×4096`, `armor_trims 4096×4096`, `gui 4096×2048`, entities |
| **macOS Kernel / `WindowServer` / Spotlight / OS** | `~2.20–2.80 GiB` | `~2.20–2.80 GiB` | Minimum non-compressible OS working set (`WindowServer`, daemons) |
| **Subtotal (Game + OS alone, browsers closed)** | **`~13.5–14.4 GiB`** *(Fits, tight during `~2.66 GiB` upload peak)* | **`~15.1–15.9 GiB`** *(Spills at atlas peak & world join)* | Fits on `16 GiB` **only** with browsers/Discord closed (shaders OFF) |
| **Open user apps (measured: `Brave` `2.86` + `Antigravity` `0.98`)** | `+3.84 GiB` → **`~17.4–18.3 GiB`** | **`~18.9–19.8 GiB`** | Guarantees `~8.5–9.2 GiB` macOS swap/compression spike at `T+152 s` |

- **What fits on `16 GiB`:** Dedicated gameplay at `8192 MiB` heap with **shaders OFF** and browsers/Discord closed fits in physical unified RAM after boot (brief `~1–2 GiB` transient compression during `blocks.png-atlas` upload).
- **What does NOT fit without swapping:** Running `Brave`/`Discord`/`Equibop` (`+3–4 GiB`) alongside the client, **or** enabling Iris PBR shaders with `16384×16384` `blocks.png-atlas` (`+1.33 GiB` extra continuous `_s` atlas + shader framebuffers) before shrinking the atlas or freeing title-screen heap.

### 6.2 Ranked Next Options (GB & Seconds Saved)

| Rank | Option | Est. Memory Saved | Est. Boot Time Saved | Trade-Off / Approval Status |
|---:|---|---:|---:|---|
| 1 | **Shrink `blocks.png-atlas` (`16384×16384` → `16384×8192`, `QW-1` Option A1/A2)** | **`0.67 GiB` OFF / `1.33 GiB` Iris ON** (`~1.33 GiB` upload peak) | **`~20–50 s` swap relief** on 16 GB Macs | Requires **`celestech`** removal/replacement + open-licensed `>=512px` downscale pack (**still deciding**) |
| 2 | **Make `MoreCulling` shape cache lazy (`leylines_patches`) or evaluate removal** | **`0.72 GiB` (`738.2 MiB`) live heap** | **`~25–29 s`** (`246 s → 221 s`) | Drops title-screen `7,168 MB` pressure too; verify in-world FPS A/B first (**unapproved**) |
| 3 | **Strip `_s.png` PBR from `BetterEnd` (`216`), `Ars Elemental` (`2`), `Voltex` (`1`), `Reinhardt's HBM` (`1`)** *(resourcepack / Mixin)* | **`1.33 GiB` (shaders ON)** (`0 GiB` OFF) | Slight GPU upload win (shaders ON) | Optional resource packs have **`0`** `_s` sprites, so only mod-jar `_s` overrides would reduce shaders-ON atlas count (**unapproved**) |
| 4 | **Profile `punchy` (`ResourcePackGeoRegistry`) + `elysium_api` (`ConditionalAssetsHelper`)** | Minor | **Up to `~20–42 s`** post-shader reload | `Punchy` (`28.6 s`) + `Elysium API` (`13.9 s` deepest) dominate the `66.5 s` no-MC phase (**unapproved**) |
| 5 | **Investigate `GeckoLib` (`267 MiB`) + `AzureLib` (`258 MiB`) + remaining `4.83M` `BakedQuad`s (`~926 MiB` w/ `int[]`)** | **`~150–400 MiB` live heap potential** | Small load win | Histogram shows `Keyframe`/`AzKeyframe`/`GeoVertex` + `4.83M` permanent quads drive `>1.4 GiB` of live title heap (**research**) |

---

## 7. In-Game Performance Re-Ranking (`v0.3.7`, Dec 8, 2026)

Re-prioritized strictly by **in-game runtime impact** (FPS, 1% lows, frame-time stutter, TPS/MSPT, and 16 GB unified-RAM swap during active play & shaders) following local [`ingame_bench.py`](../../scripts/ingame_bench.py) harness runs (`task-1247`, `task-1294`) and [`ingame-benchmark.md`](ingame-benchmark.md):

| Rank | Item | Primary In-Game Bottleneck & Verified Evidence | Expected In-Game Win | Next Gate / Action |
|---:|---|---|---|---|
| **1** | **`IN-GAME-1`: Fix `appliedsticks-1.21.1.jar` sync `player.pick()` tick stall** | **Landed (`leylines_patches` `0.2.8`).** Verified in `appliedsticks-1.21.1.jar` bytecode (`com.benbenlaw.appliedsticks.event.ServerEvents.updateStickJob`, `ServerEvents.java:39`, offsets `22..34`) + 4 `IntegratedWatchdog` dumps: ran synchronous `player.pick(blockInteractionRange, 0.0F, false)` → `ServerLevel.getChunk()` → `c2me_base$instrumentAwaitChunk` on every `PlayerTick` on `Server thread` before checking held item (`Running 315571ms or 6311 ticks behind` under fast exploration). | Eliminates sudden `Server thread` chunk-boundary freezes during Elytra/Creative flight & teleporting; cuts spurious `getChunk` sync waits every tick. | Bytecode-verified `@WrapOperation` in `leylines_patches` `0.2.8` (checks `constructionstick:construction_sticks` + `ae2:wireless_link_target` before `player.pick()`, preserving `lastSentPositions.remove(player)`). Manual client check of linked construction-stick preview remains open. |
| **2** | **`QW-1` (`celestech` + open-licensed `>=512px` downscale): Shrink `blocks.png-atlas` `16384×16384` → `16384×8192`** | Singleplayer runtime (`8.0 GiB` heap + `~1.0 GiB` Metaspace + `1.33 GiB` blocks atlas [`2.66 GiB` shaders ON] + `~0.4 GiB` other atlases + C2ME + JEI) hits `16 GB` host swap as soon as anything else is open (`4.82 GiB` swap / `5.03 GiB` compressed / `56 MiB` free observed during play). | **`-0.67 GiB` unified RAM (Shaders OFF) / `-1.33 GiB` (Shaders ON)**; eliminates Apple Silicon `GL_MAX_TEXTURE_SIZE = 16384` ceiling risk and in-game shader swap drops. | **Decide on `celestech` removal/replacement** (`All Rights Reserved`). |
| **3** | **`MED-5`: Java 21 G1GC Tuning (`MaxGCPauseMillis=50`, `G1HeapRegionSize=32M`, `G1NewSizePercent=20`, `G1ReservePercent=20`)** | Current `user_jvm_args.txt` still uses `MaxGCPauseMillis=200` and `G1HeapRegionSize=8M`; large `~6.5 GiB` live heap causes young/mixed stop-the-world pauses directly impacting 1% low FPS. | Lower p95 / max GC frame-time spikes & smoother 1% lows (verify heap headroom doesn't regress). | Run standalone `ingame_bench.py --mode ab_base_explore --world-source base --jvm-preset java21_g1gc` (**bare Terminal, Brave/IDE closed**). |
| **4** | **`MoreCulling` In-Game Trade-Off (`-738 MiB` Heap vs Culling FPS)** | Removing `MoreCulling` freed **`738.2 MiB` live heap** (`-2.47M` `BakedQuad`s, `-2.21M` `SubShape`/`SliceShape`, `-1.24M` `VoxelShape[]`s in [`heap-histogram.md`](heap-histogram.md)), trading off blockstate/item-frame/painting/sign-text culling in dense bases. | Potentially fewer 16 GB swap pauses & `-0.72 GiB` heap pressure vs unknown FPS loss in dense bases/leaves (`Ecliptic Seasons`). | Run standalone `ingame_bench.py --mode ab_base_explore --world-source base --skip-moreculling` (**bare Terminal**). |
| **5** | **`MED-2` + Post-Join JEI Stalls** | Verified in `latest.log` (`justenoughthreads-start`): `Registering recipes took 2.652 min` (`farmersdelight:jei_plugin` `106.5 s+` via `ItemAbilityIngredient` / `NeoCrescentSpearItem` / Titanium `RangeAddonItem`, `twilightforest:jei_plugin` `88.2 s`, `jei:internal` `31.2 s`, `create` `8.1 s`) + `Configuring JEI: alltheores:alltheores` (`19.1 s` clean → `6.375 min` under swap). | Cuts post-join CPU contention, thread allocation churn, and early-play micro-stutter; shrinks JEI search memory. | Measure `E0` retained JEI heap + prune non-essential/slow JEI addons & dead `mainThreadPlugins`. |
| **6** | **Shaders-ON PBR `_s.png` Stripping (`BetterEnd` 216, `Ars Elemental` 2, `Voltex` 1, `Reinhardt's HBM` 1)** | Verified in Iris bytecode (`AtlasPBRLoader`): any `_s.png` texture forces an entire `16384×16384` `specularAtlas` (`+1.33 GiB` VRAM/unified RAM) whenever Iris shaders are ON. | **`-1.33 GiB` GPU/unified RAM when Shaders are ON** (zero impact OFF). | Decide after measuring Scenario D (`ComplementaryReimagined_r5.10.1.zip`). |
| **7** | **`EXP-1`: `ServerCore` (`1.5.19+1.21.1`, chunk options OFF, `lobotomize-villagers` + `dynamic` ON)** | Unproven alongside installed `C2ME` + `Lithium`; beneficial only if Combat/Base Spark `Server thread` profiles show entity/villager AI dominating MSPT. | Conditional TPS/MSPT improvement in dense entity/villager setups; high `ServerChunkCache` mixin conflict risk if chunk opts aren't off. | Gate strictly on standalone `suite_main` `C_combat` & `B_base` Spark `Server thread` MSPT data. |
| **Parked** | **`MED-0` reload phase, `Punchy` (`ResourcePackGeoRegistry`), `Elysium API` (`ConditionalAssetsHelper`), `MED-3` (`Fast IP Ping`)** | Boot-only / title-screen reload or multiplayer-ping UI items (`~25–66 s` title boot). | **0** sustained in-game FPS/MSPT impact. | **Parked** per Dec 8 goal change (revisit only if boot time becomes a priority again). |

---

## 8. Executed `leylines_patches` `0.2.14` & Config Tuning (`673` mods, Dec 21, 2026)

| Item | Change | Verified Result |
|---|---|---|
| **`MoreCulling` lazy shape cache** | `ClientMoreCullingLazyShapeCacheMixin` (`0.2.14`) | `BlockStateModelLoader` warnings **`2,131 → 0`**; title-screen boot **`230.391 s → 202.278 s`** (`-28.1 s`). |
| **`Patako's Bosses` config rewrite loop** | `PatakosBossesConfigPathMixin` (`0.2.14`) | `patakos_bosses.toml is not correct` FileWatcher warnings **`87 → 0`** on client & dedicated server (`[botin]` → `fijo`). |
| **`TaCZ Tactical Breaching` guards** | `ClientTacticalBreachingHeatGuardMixin` + `TacticalBreachingGunshotLogMixin` (`0.2.14`) | Guards unloaded `ENABLE_WEAPON_HEAT.get()` on tick and gates `handleGunEvent` `LOGGER.info` spam behind `debugEnabled()`. |
| **`Iris` blocks specular PBR skip** | `ClientIrisSkipBlocksSpecularMixin` (`0.2.14`) | Skips `PBRType.SPECULAR` for `blocks.png-atlas` (`~682 MiB` VRAM savings with shaders ON; `-Dleylines.skipBlocksSpecularAtlas=false` restores). Shaders-ON visual check open. |
| **`MED-5` Java 21 G1GC** | `pack/user_jvm_args.txt` | `MaxGCPauseMillis=50`, `G1HeapRegionSize=32M`, `G1NewSizePercent=20`, `G1ReservePercent=20`. Dedicated server `Done (13.096s)!`. |
| **`MED-2` + `EXP-3` (`JET 0.15.0`)** | `pack/config/justenoughthreads-client.toml` | Trimmed 5 absent `mainThreadPlugins`; enabled `parallelVanillaRecipes = true`; synced JET `0.15.0` comments. `twilightforest:jei_plugin` `88.2 s → 37.34 s`; `farmersdelight:jei_plugin` `106.5 s → 14.22 s`. *(Note: unrelated `kryzenth:jei_plugin` NPE on `SpawnEggItem.getType(null)` observed.)* |
| **`EXP-2` (`ModernFix 5.28.0`)** | `pack/config/modernfix-mixins.properties` | Enabled `mixin.perf.deduplicate_location=true` and `mixin.perf.dynamic_entity_renderers=true` (GA stability). Loaded cleanly in-world with 0 errors. |
| **Client memory floor** | `README.md` | Singleplayer (`673` mods) measured at **`8,772 MB`** after world load (`~6.33 GiB` title live heap). Both `8M` and `32M` G1GC thrash Full GC at `8192 MiB` (`55–61` Full GCs); `10240 MiB` (`10 GB`) drops that to `4` Full GCs. |
