# In-Game Performance Benchmark Harness, Findings & Manual Route (`v0.3.7`)

> **Goal (Dec 8, 2026):** Shift optimization work strictly to **in-game runtime performance** (FPS, 1% lows, frame-time stutter, integrated-server MSPT/TPS, in-game GC pauses, and active macOS swap). All boot-time work (`MED-0` reload listeners, `Punchy`, `Elysium API`) is parked.

---

## 1. Fixed Test Configuration & Reliability Threshold

| Parameter | Value | Notes |
|---|---|---|
| **Test World** | `BenchWorld` (cloned from `New World (1)`, seed `1750907356475129965`) | Never modifies `New World (1)` or `pack/` |
| **Clean World Source** | [`BenchWorld.clean`](file:///Users/ronitlohan/.gemini/antigravity/brain/5df065c5-e331-44dd-ae2d-774103c869f7/scratch/BenchWorld.clean) | Base-saved world written to `BenchWorld.with_base` on `--save-base-to` |
| **Java / Heap** | Microsoft OpenJDK `21.0.7` (`arm64`), `4096 MiB` min / `8192 MiB` max | Same as Prism `Lead and Leylines` default |
| **Video Settings** | `renderDistance:12`, `simulationDistance:8`, `mipmapLevels:4`, `1280×720` windowed | `enableVsync:false`, `maxFps:260`, `pauseOnLostFocus:false` |
| **Shaders** | OFF (baseline & A/Bs); `ComplementaryReimagined_r5.10.1.zip` ON (Scenario D) | Applied temporarily via Prism `.minecraft/config/iris.properties` |
| **Swap Reliability Gate** | **Unreliable (swapping)** if `delta_pageouts > 200` OR `delta_swap_mb > 100.0 MiB` | Checked per scenario window `[SCENARIO_START, SCENARIO_END]` |

---

## 2. Verified In-Game Findings Captured During Harness Runs (Dec 8, 2026)

During local smoke verification of [`scripts/ingame_bench.py`](../../scripts/ingame_bench.py) (`task-1247` and `task-1294`), live logs, `ModernFix IntegratedWatchdog` dumps, `javap -c`, and `vm_stat` exposed three concrete in-game bottlenecks without modifying `pack/`:

1. **Confirmed `appliedsticks-1.21.1.jar` Synchronous `Server thread` Chunk-Gen Freeze (CRITICAL — Fixed in `leylines_patches` `0.2.8`):**
   - **Evidence (`javap -c` + 4 `IntegratedWatchdog` dumps):** `com.benbenlaw.appliedsticks.event.ServerEvents.updateStickJob` (`ServerEvents.java:39`, bytecode offsets `22..34`) called `player.pick(player.blockInteractionRange(), 0.0F, false)` on **every `PlayerTick` on `Server thread` BEFORE checking `player.getMainHandItem().has(AEComponents.WIRELESS_LINK_TARGET)`**.
   - **In-game impact:** Whenever a player flew fast (Creative/Elytra) or teleported near an ungenerated chunk boundary, `player.pick()` called `ServerLevel.getChunk()` → `c2me_base$instrumentAwaitChunk` → `BlockableEventLoop.waitForTasks` and blocked the entire `Server thread` (`Can't keep up! ... Running 315571ms or 6311 ticks behind`).
   - **Status:** Fixed in `leylines_patches` `0.2.8` (`AppliedSticksPlayerPickMixin` `@WrapOperation` checks `constructionstick:construction_sticks` and `ae2:wireless_link_target` before `player.pick()`, returning `null` otherwise so `lastSentPositions.remove(player)` still runs). Bytecode verified via `-Dmixin.debug.export=true` + `javap -p -c`; manual client check of an AE2-linked Construction Stick preview remains open.

2. **Post-Join JEI Indexing / Recipe Registration Stalls on Early Play:**
   - **Evidence (`latest.log`, `justenoughthreads-start`):** Even after world join completes, JEI continues heavy plugin work in the background for several minutes alongside chunk meshing:
     - `Registering recipes took 2.652 minutes` total (`task-1182`): `farmersdelight:jei_plugin` (`106.5 s+` watchdog stack sampling in `CuttingRecipeCategory` → `ItemAbilityIngredient` → `NeoCrescentSpearItem.canPerformAction` / `Titanium RangeAddonItem.verifyComponentsAfterLoad`), `twilightforest:jei_plugin` (`88.2 s`), `jei:internal` (`31.17 s`), `create:jei_plugin` (`8.136 s`), `reinhardtshbm:jei` (`6.407 s`).
     - `Configuring JEI: alltheores:alltheores` took `19.12 s` under moderate memory (`task-1151`), inflating to `6.375 minutes` (`7.153 minutes` total `Configuring JEI`) once host swap thrashed (`task-1294`).

3. **16 GB Unified-RAM Singleplayer Swap Cliff (Why Automated IDE+Browser Runs Cannot Measure True FPS):**
   - Running singleplayer (`8192 MiB` heap + `~1 GiB` Metaspace + `1.33 GiB` `16384×16384` blocks atlas + `~0.4 GiB` other atlases + C2ME + JEI) simultaneously with `Antigravity` (`408–941 MiB`) and `Brave Browser` (`402–612 MiB`) pushed the 16 GB host to **`4,818.4 MiB` swap used**, **`5,031.7 MiB` compressed RAM**, and **`56.0 MiB` free RAM** (`pageouts = 3,923,801 → 3,930,548`, `mc_rss` compressed down to `2.82–3.15 GiB`), stretching launch → `WORLD_READY` to `~20 min`.
   - **Requirement for clean FPS/1% low numbers:** Close `Brave`, `Antigravity`, `Discord`/`Equibop`, and other heavy desktop apps before running Method A (bare Terminal) or Method B (manual route).

---

## 3. Method A — Standalone Automated Harness (Bare Terminal, Browsers/IDE Closed)

[`scripts/ingame_bench.py`](../../scripts/ingame_bench.py) + [`scripts/SparkProfileDump.java`](../../scripts/SparkProfileDump.java) automate `--quickPlaySingleplayer BenchWorld`, fixed graphics options (`try/finally` restored), wall-clock scenario durations, per-frame `RenderFrameEvent$Post` + `GLFW.glfwGetTime()` FPS / 1% / 0.1% lows, `server.getTickTimesNanos()` MSPT, `-Xlog:gc*` pause windows, `jcmd` post-JEI (`E0`) & end heap snapshots, macOS `vm_stat`/`ps` swap checks, and Spark `.sparkprofile` decoding.

> **Safety guarantee:** Every run restores Prism `instance.cfg`, `options.txt`, `config/iris.properties`, any `--skip-moreculling` moved jar, and deletes temporary `_local_ingame_bench.js` scripts + `saves/BenchWorld` inside `try/finally`. Neither `pack/` nor `New World (1)` is modified.

Close `Antigravity`, `Brave`, and any other heavy apps first, open **Terminal**, `cd` to the repo root, and run in order:

```bash
# 1. Quick 12s stationary smoke check (~6-8 min on clean desktop)
python3 scripts/ingame_bench.py --mode smoke \
  --out /Users/ronitlohan/.gemini/antigravity/brain/5df065c5-e331-44dd-ae2d-774103c869f7/scratch/smoke-out.json

# 2. Main Baseline Suite (A_explore 120s, B_base 60s, C_combat 60s, E_play_tail 310s >=10m total) + save reusable Base world
python3 scripts/ingame_bench.py --mode suite_main \
  --save-base-to /Users/ronitlohan/.gemini/antigravity/brain/5df065c5-e331-44dd-ae2d-774103c869f7/scratch/BenchWorld.with_base \
  --out docs/audit/ingame-baseline.json

# 3. Scenario D: Complementary Shaders ON at the exact saved Base
python3 scripts/ingame_bench.py --mode shaders_on --world-source base \
  --out docs/audit/ingame-shaders-on.json

# 4. Local A/B #1: MoreCulling removed in-game FPS & 1% lows (jar auto-restored on exit)
python3 scripts/ingame_bench.py --mode ab_base_explore --world-source base --skip-moreculling \
  --out docs/audit/ingame-ab-no-moreculling.json

# 5. Local A/B #2: MED-5 Java 21 G1GC flags (MaxGCPauseMillis=50, G1HeapRegionSize=32M, G1NewSizePercent=20)
python3 scripts/ingame_bench.py --mode ab_base_explore --world-source base --jvm-preset java21_g1gc \
  --out docs/audit/ingame-ab-med5-g1gc.json
```

Each run prints a Markdown summary table (FPS, 1% lows, MSPT, GC pauses, swap/pageouts, reliability flag, and Top-10 Spark mods on `Render thread` + `Server thread`) directly to stdout and writes the full JSON to `--out`.

---

## 4. Method B — Short Reproducible Manual Route & Results Template

If you prefer running manually in Prism Launcher (or want to cross-check automated numbers interactively):

### Setup (Before Joining)
1. Close browsers/Discord/IDE. Ensure Prism `Lead and Leylines` uses `4096 MiB` min / `8192 MiB` max heap (`instance.cfg`).
2. Copy `New World (1)` → `BenchTestManual` in Singleplayer (`seed = 1750907356475129965`).
3. Set Video Settings: `Render Distance = 12`, `Simulation Distance = 8`, `Mipmap Levels = 4`, `VSync = OFF`, `Max Framerate = Unlimited`, Window `1280×720`, Shaders `OFF`.
4. After joining, wait until JEI finishes indexing (`latest.log` prints `Starting JEI took ...`), then run once:
   ```text
   /gamemode creative
   /time set day
   /weather clear
   /gamerule doDaylightCycle false
   /gamerule doWeatherCycle false
   ```
5. Check baseline host swap in Terminal before Scenario A:
   ```bash
   sysctl vm.swapusage && vm_stat | grep -E "Pages free|occupied by compressor|Pageouts"
   ```

### Exact Route & Commands

| Scenario | Route & Commands | Duration | Capture Actions |
|---|---|---:|---|
| **E0 (Post-JEI Heap)** | Stand at spawn after JEI finishes | — | `/spark heapsummary --run-gc-before` + note F3 memory & `vm_stat` |
| **A (Exploration)** | `/tp @s 120 175 0 -90 28`, double-tap Space to hover-fly, cruise East (`+X`) at normal Creative flight speed across ungenerated chunks *(do NOT dash-teleport every tick due to the `appliedsticks` tick stall)* | **120 s** | `/spark profiler start --thread *` + `/spark tickmonitor` before flight; after 120 s run `/spark profiler stop --save-to-file`, `/spark tps`, record Sodium F3 FPS / 1% low, check `Pageouts` delta |
| **B (Base Load — Shaders OFF)** | Load `BenchWorld.with_base` (or build/teleport to Base at `0 160 0`), stand on `( -18.5, 169.5, -18.5 )`: `/tp @s -18.5 169.5 -18.5 -45 20` | **60 s** | Wait 5 s settle → `/spark profiler start --thread *` → wait 60 s → `/spark profiler stop --save-to-file`, `/spark tps`, Sodium FPS / 1% low, `Pageouts` delta |
| **C (Mob-Heavy Combat)** | Build walled stone-brick arena (`32×32` at `0 160 1200`), summon mixed Epic Fight vanilla + GeckoLib (`born_in_chaos_v1`, `cataclysm`) + AzureLib (`hyrule_terrors`) + gun mobs (`tacz_bandits:bandit`, `superbwarfare:senpai`) (~47 mobs), hover at `/tp @s -16.5 169.0 1183.5 -45 24` | **60 s** | `/spark profiler start --thread *` → 60 s → `/spark profiler stop --save-to-file`, `/spark tps`, FPS / 1% low, then `/execute positioned 0 161 1200 run kill @e[type=!player,distance=..60]` |
| **D (Shaders ON vs OFF)** | At exact same Base view (`/tp @s -18.5 169.5 -18.5 -45 20`), enable `ComplementaryReimagined_r5.10.1.zip` in Iris Shader Packs | **60 s** | Wait 10 s shader recompile → `/spark profiler start --thread *` → 60 s → `/spark profiler stop --save-to-file`, record FPS / 1% low, swap & `Pageouts` delta |
| **E (10-Min Endurance)** | Continue flying/playing uninterrupted for 10 min total since `E0` | **10 min total** | At `T=10 min`: `/spark heapsummary --run-gc-before`, `/spark health --memory`, inspect `-Xlog:gc*` pause count/p95/max, check total `delta_swap_mb` & `delta_pageouts` |

> **Reminder:** **Never use `/neoforge tps`** on this pack — it prints a static `20.000`. Always read `/spark tps`, `/spark tickmonitor`, or Spark `.sparkprofile` `WindowStatistics`.

### Results Template (Fill After Clean Run)

#### Scenario Summary Table

| Scenario | Avg FPS | 1% Low FPS | Avg / P99 MSPT (`/spark tps`) | GC Pauses (Count / p95 / Max ms) | `delta_swap_mb` / `delta_pageouts` | Reliable (`<=200` pageouts)? |
|---|---:|---:|---|---|---:|---|
| **A — Exploration (2 min)** | | | | | | |
| **B — Base Load (Shaders OFF, 60 s)** | | | | | | |
| **C — Combat (~47 Mobs, 60 s)** | | | | | | |
| **D — Base Load (Complementary ON, 60 s)** | | | | | | |
| **E — 10-Min Memory & GC Session** | — | — | — | | | |

- **`E0` Post-Join + Post-JEI Live Heap (`/spark heapsummary --run-gc-before`):** `_____ MiB` used / `_____ MiB` committed (`swap = _____ MiB`)
- **`E_end` (T+10 min) Live Heap (`/spark heapsummary --run-gc-before`):** `_____ MiB` used / `_____ MiB` committed (`swap = _____ MiB`)

#### Spark Top Costs & A/B Deltas

- **Render thread Top Mods (`Scenario B` / `C` / `D`):** `1. ___ (___%)`, `2. ___`, `3. ___`, `4. ___`, `5. ___`
- **Server thread Top Mods (`Scenario A` / `B` / `C`):** `1. ___ (___%)`, `2. ___`, `3. ___`, `4. ___`, `5. ___`

| Local A/B Test | Base Avg FPS / 1% Low | Explore Avg FPS / 1% Low | Base Avg / P99 MSPT | Session GC p95 / Max (ms) | Notes / Swap Delta |
|---|---:|---:|---|---|---|
| **Baseline (Current `v0.3.7`)** | | | | | |
| **A/B #1: Without `MoreCulling`** | | | | | Keep vs Lazy Mixin vs Remove? |
| **A/B #2: `MED-5` Java 21 G1GC (`50 ms / 32M`)** | | | | | Keep current vs switch? |
