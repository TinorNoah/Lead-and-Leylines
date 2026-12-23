# Multi-Pack Performance & Architecture Research (`1.21.1` NeoForge)

> **Scope & Verification Rule:** Every comparison pack below was inspected directly via its public GitHub repository, `api.modpacks.ch` manifest/config distribution, or Modrinth `.mrpack` archive on **Minecraft `1.21.1` / NeoForge**. Any unconfirmed item is explicitly labeled **Unverified**.

---

## 1. Comparison Packs Surveyed

| Pack | MC / Loader | Version / Size | Primary Source |
|---|---|---|---|
| **All The Mods 10 (ATM10)** | `1.21.1` / NeoForge | `v8.6` (~500 mods; repo has configs/scripts/issues, no manifest) | [`AllTheMods/ATM-10`](https://github.com/AllTheMods/ATM-10) + [`alltheguides`](https://github.com/AllTheMods/alltheguides/tree/master/docs) |
| **Craftoria** | `1.21.1` / NeoForge `21.1.249` | `v1.37.0` (530 mods, packwiz) | [`TeamAOF/Craftoria`](https://github.com/TeamAOF/Craftoria) ([`pack.toml`](https://github.com/TeamAOF/Craftoria/blob/main/pack.toml)) |
| **FTB Evolution** | `1.21.1` / NeoForge `21.1.74` | `v1.3.0` (382 mods) | [`api.modpacks.ch/public/modpack/125`](https://api.modpacks.ch/public/modpack/125) / [`feed-the-beast.com`](https://feed-the-beast.com/modpacks/116-ftb-evolution) |
| **All The Mods 10: To The Sky (ATM10-Sky)** | `1.21.1` / NeoForge | Skyblock sibling (`config/`, `defaultconfigs/`, `kubejs/`) | [`AllTheMods/All-the-mods-10-Sky`](https://github.com/AllTheMods/All-the-mods-10-Sky) |
| **Industrial Logistics** | `1.21.1` / NeoForge `21.1.143` | `v1.5a` (MI-focused tech pack) | [`modrinth.com/modpack/industrial-logistics`](https://modrinth.com/modpack/industrial-logistics) |

> **GregTech / Monifactory / StaTech version note:** Checked primary repos — [`Omicron-Industries/Monifactory`](https://github.com/Omicron-Industries/Monifactory) targets **Minecraft `1.20.1` Forge** (no `1.21.1` NeoForge port), and [`truepurpledino/StaTech-Industry-1.21.1-Unofficial`](https://github.com/truepurpledino/StaTech-Industry-1.21.1-Unofficial/blob/main/pack.toml) `main` still specifies `minecraft = "1.19.2"` / `fabric = "0.16.10"`. Consequently, **Industrial Logistics (`1.21.1` NeoForge, Modern Industrialization)** and **FTB Evolution (`1.21.1` NeoForge, Extended MI)** were used for direct `1.21.1` NeoForge MI/industrial pack comparison instead of extrapolating `1.20.1` Forge findings.

---

## 2. Blocks Texture Atlas & `GL_MAX_TEXTURE_SIZE` Analysis (Top Risk)

### 2.1 Hardware Texture-Size Limits
- **Apple Silicon (M1–M4) macOS OpenGL 4.1:** Reports `GL_MAX_TEXTURE_SIZE = 16384` (**`16384 × 16384` pixels**).
- **Intel UHD / Iris Xe & older DX11-class GPUs:** Typically capped at `16384 × 16384` (some older mobile GPUs cap at `8192`).
- **Modern discrete desktop GPUs (AMD/NVIDIA on Windows/Linux):** Support `16384`–`32768`.
- **Lead and Leylines (`v0.3.6`) status:** Prism `latest.log` (`15:12:19.740`) already stitches `minecraft:textures/atlas/blocks.png-atlas` at **`16384x16384x4`**, right against Apple Silicon's hard OpenGL ceiling. Total stitched block/item PNG footprint across mods alone is `160,131,044 px` (`celestech` `35.16%` with `2560×2560` / `1792×1792` / `1536×1536` textures; `superb-warfare` `14.20%` with `2048×2048` `bocek.png`), plus `8` mods appending directory sources in `assets/minecraft/atlases/blocks.json`.

### 2.2 How Large `1.21.1` Packs Control Atlas Size & Mipmap Overhead
1. **No mega-pixel (`1024+`) block/item sprites in `blocks.png-atlas`:** ATM10, Craftoria, and FTB Evolution avoid mods shipping un-animated `1344×1344`–`2560×2560` block/item PNGs or `blocks.json` bare `"source": "entity"` directory scans (already banned in [`docs/mods/rules.md`](../mods/rules.md#L44)).
2. **ModernFix `dynamic_resources` + `faster_texture_stitching`:** Enabled in ATM10 (`dynamic_resources=true`), Craftoria (`dynamic_resources=true`), ATM10-Sky (`dynamic_resources=true`), and Lead and Leylines (`dynamic_resources=true`). Keeps sprite loading off the legacy slow stitcher, though it **cannot shrink** `GL_MAX_TEXTURE_SIZE` when sprites themselves total `>16K` bin-packed area.
3. **Sodium `animate_only_visible_textures = true`:** Explicitly pinned in [`Craftoria/config/sodium-options.json`](https://github.com/TeamAOF/Craftoria/blob/main/config/sodium-options.json) so animated atlas tiles outside the camera frustum aren't re-uploaded every frame.
4. **Mipmap Level Controls (`mipmapLevels`):** ATM10-Sky (`options.txt`) and Industrial Logistics (`options.txt`) default `mipmapLevels:4`, while ATM10/community troubleshooting drops `mipmapLevels` (`0` or `2`) on constrained VRAM/OpenGL setups when mipmap padding (`4` extra mip levels) pushes a border-line atlas from `8192×16384` into `16384×16384` or triggers `dropping miplevel` stalls.
5. **Pack-level Resourcepack Downscaling:** For packs that deliberately keep high-res content mods (`celestech`, `superbwarfare`), overriding oversized `>=1024px` PNGs at `256×256` or `512×512` inside a force-enabled `required_resources` pack cuts atlas area by >90% per downscaled texture with zero mod removals.

---

## 3. Per-Pack Findings Across All 7 Areas

### 3.1 All The Mods 10 (`AllTheMods/ATM-10`, `v8.6`)
- **Recipe viewer:** Ships **JEI** (`jei-client.ini`, `blacklist.json`, `FTB JEI Extras`, `JEI Stuff`, `AE2 JEI Integration`, `Smithing Template Viewer`). Unifies via **AlmostUnified** (`materials.json`, `duplicates.json`, `tags.json` — e.g. `uranium`→`yellorium` substitution) **plus** [`kubejs/client_scripts/RecipeViewer.js`](https://github.com/AllTheMods/ATM-10/blob/main/kubejs/client_scripts/RecipeViewer.js) using `RecipeViewerEvents.removeEntriesCompletely('item', ...)` to strip disabled/removed/creative-bloat variants (`runicYEET`, multi-tier disabled items).
- **Load time & memory:** `modernfix-mixins.properties` enables `mixin.perf.dynamic_resources=true` **and** `stability_level=BETA`. `alltheleaks.json` sets `ingredientDedupe: true` and `skipTickingUnloadedFluxNetworks: true`. Ships **FerriteCore**.
- **Rendering:** **Sodium** + **Sodium Extra** + **Iris Shaders** + **ImmediatelyFast** + **FlickerFix**.
- **Server & tick perf:** **ServerCore** (`Wesley1808/ServerCore`), **FastWorkbench**, **FastFurnace**, **FastSuite**, **Clumps**, **Let Me Despawn**, **Connectivity**, **I'm Fast** (`im-fast`), **Pylons**, **No Villager Death Messages**. *(Does **not** ship C2ME in `MOD_ISSUES.md`.)*
- **Worldgen & spawn caps:** `defaultconfigs/incontrol/spawn.json` caps per-mob counts (`bat: 5`, `skeleton/creeper/spider/enderman/necromancer: 15`). Pregen docs in `alltheguides` cover Chunky.
- **Defaults & JVM:** [`alltheguides/docs/help/java.md`](https://github.com/AllTheMods/alltheguides/blob/master/docs/help/java.md) recommends Java 21 G1GC (`-XX:+UnlockExperimentalVMOptions -XX:+UseG1GC -XX:G1NewSizePercent=20 -XX:G1ReservePercent=20 -XX:MaxGCPauseMillis=50 -XX:G1HeapRegionSize=32M`) or Generational ZGC for 12GB+ systems (`-XX:+UseZGC -XX:+ZGenerational -XX:SoftMaxHeapSize=10g -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:+PerfDisableSharedMem -XX:+UseDynamicNumberOfGCThreads`). `fml.toml` sets `versionCheck = false`.
- **Other:** Ships **Crash Assistant** (custom Discord link), **Crash Utilities** (item clear helper), **Spark**, and **Observable** (`lag.md` documents `/spark` and `/observable`).

### 3.2 Craftoria (`TeamAOF/Craftoria`, `v1.37.0`, 530 mods)
- **Recipe viewer:** Chooses **EMI** (`emi.pw.toml` + `emi-loot`, `emi-ores`, `emi-enchanting`, `emi-professions-emip`, `emi-create-schematics`, `emiffect`, `notenoughrecipebook`) with `config/emi.css` (`index-source: creative`, `search-tooltip-by-default: false`). Uses **AlmostUnified** + **Collapsible Groups** (`kubejs/client_scripts/EMIThings/Group.js` calling `RecipeViewerEvents.groupEntries` for Xtones/multi-variant bloat).
- **Load time & memory:** `modernfix-mixins.properties` enables `mixin.perf.dynamic_resources=true` while keeping `stability_level` at default (`GA`); `modernfix-common.toml` blacklists `jepb:jei_plugin` from async JEI. `alltheleaks.json` keeps **`ingredientDedupe: false`** (same safe choice as Lead and Leylines). Ships **FerriteCore** + **AsyncLogger**.
- **Rendering:** Pins `config/sodium-options.json` (`animate_only_visible_textures: true`, `use_entity_culling: true`, `use_fog_occlusion: true`, `use_block_face_culling: true`, `use_no_error_g_l_context: true`, `quad_splitting_mode: "SAFE"`, `cpu_render_ahead_limit: 3`), `config/immediatelyfast.json` (`hud_batching: false` for mod compat, keeping `font_atlas_resizing`, `map_atlas_generation`, `fast_text_lookup`, `fast_buffer_upload: true`), and `config/entityculling.json` (with Create contraptions & BetterEnd `eternal_pedestal` whitelisted!).
- **Server & tick perf:** **C2ME** (`c2me.toml` all `"default"`), **FastWorkbench** + **FastFurnace** + **FastSuite**, **Clumps**, **I'm Fast**, **Clean Swing Through Grass**, **Fast Paintings**, **TF Thread Safety Addon**. *(Does **not** ship ServerCore alongside C2ME.)*
- **Worldgen & server:** `server_files/server-setup-config.yaml` sets `minRam: 3G`, `maxRam: 5G` (with `-XX:+UseG1GC` and optional `tmpfs` ramdisk support in `startserver.sh`) and strips 25+ client-only mods via `ignoreProject`.
- **Other:** Ships **Crash Assistant**, **Crash Utilities**, **Spark**, **Observable**, and `defaultconfigs/` for FTB/MI/Xaero defaults.

### 3.3 FTB Evolution (`api.modpacks.ch/public/modpack/125`, `v1.3.0`, 382 mods)
- **Recipe viewer:** **JEI** (`jei-19.21.0.247`, `FTB JEI Extras`, `AE2 JEI Integration`) + **AlmostUnified** (`almostunified-1.2.2` with `ftbmaterials` priority). *(Older pack build `21.1.74` predates Just Enough Threads.)*
- **Load time & memory:** **ModernFix** + **FerriteCore** (`modernfix-mixins.properties` disables `mixin.bugfix.fix_config_crashes=false`).
- **Rendering:** **Sodium** + **Iris** + **ImmediatelyFast** (`1.3.2`).
- **Server & tick perf:** **ServerCore** (`1.5.5+1.21.1`) with tuned `config.yml` (`prevent-moving-into-unloaded-chunks: true`, `lobotomize-villagers.enabled: true`, `dynamic.enabled: TRUE`, `xp-merge-fraction: 40`) and `optimizations.yml` (`reduce-sync-loads`, `cache-ticking-chunks`, `optimize-command-blocks`, `fast-biome-lookups`, `cancel-duplicate-fluid-ticks` all `true`) — paired with **Clumps**, **FastWorkbench**, **FastFurnace**, **Let Me Despawn**, **Chunk Sending**, **Recipe Essentials**, **I'm Fast** (`imfast-1.0.1`). *(Does **not** ship C2ME.)*
- **Other:** **Spark** (`1.10.109-neoforge`) + **Crash Utilities** (`9.0.3`).

### 3.4 ATM10: To The Sky (`AllTheMods/All-the-mods-10-Sky`)
- **Recipe viewer:** **JEI** (`giveMode = INVENTORY`) + **AlmostUnified** (`c:tiny_dusts/{material}` added to tag list + `priority_overrides`).
- **Load time & defaults:** `modernfix-mixins.properties` sets `mixin.perf.dynamic_resources=true` + `stability_level=BETA`.
- **Curated Video Defaults (`config/defaultoptions/options.txt`):** `renderDistance:12`, `simulationDistance:12`, `maxFps:120`, `mipmapLevels:4`, `entityShadows:true`, `entityDistanceScaling:1.0`, `enableVsync:true`, `darkMojangStudiosBackground:false`.
- **Other:** **Crash Assistant**, **Observable** (`allPlayersAllowed: true`).

### 3.5 Industrial Logistics (`modrinth.com/modpack/industrial-logistics`, `v1.5a`, NeoForge `21.1.143`)
- **Recipe viewer:** Ships **JEI + EMI** (`jei-19.21.0.247` + `emi-1.1.22`) together so JEI plugins work inside EMI.
- **Load time & rendering:** **ModernFix**, **FerriteCore**, **EntityCulling**, **Sodium** (`0.6.13` + `sodiumleafculling`, `sodiumextras`, `sodiumdynamiclights`), **Iris**.
- **Server & network:** **Lithium** (`0.15.0`), **Fast IP Ping** (`1.0.5`), **TooFast**, **Chunk Loaders**.
- **Curated defaults:** `defaultoptions/options.txt` (`renderDistance:12`, `simulationDistance:12`, `maxFps:120`, `mipmapLevels:4`).

---

## 4. `1.21.1` NeoForge Optimization Mod Compatibility Matrix

Checked live on Modrinth API (`game_versions=["1.21.1"]`, `loaders=["neoforge"]`) and against [`docs/mods/rules.md`](../mods/rules.md):

| Candidate Mod | Latest `1.21.1` NeoForge (Verified) | Compat w/ Lead & Leylines Stack | Notes |
|---|---|---|---|
| **ServerCore** (`servercore`) | `1.5.19+1.21.1` (2026-06-24) | **Caution w/ C2ME & Lithium** | ATM10 & FTB Evolution run ServerCore *without* C2ME; Craftoria runs C2ME *without* ServerCore. Overlapping chunk mixins (`reduce-sync-loads`, `cache-ticking-chunks`, `fast-biome-lookups`) risk C2ME conflicts unless disabled. |
| **I'm Fast** (`im-fast`) | `1.0.3` (2026-08-27) | **Compatible** (redundant w/ `Too Fast`?) | Pack already ships `too-fast.pw.toml` (`toofast`); check overlap before adding `im-fast`! |
| **Fast IP Ping** (`fast-ip-ping`) | `v1.0.12-mc1.21.1-neoforge` (2026-09-17) | **Compatible** (`client`) | Fixes slow reverse-DNS lookups on literal IP server entries; zero gameplay/render hooks. |
| **Spark** (`spark`) | `1.10.124-neoforge` (2025-02-23) | **Verified Compatible** | Already tested in `.cache/dev-tools/` via `smoke_test.py --profile`; note Spark's async sampler thread triggers AllTheLeaks stuck-thread warning on server shutdown (`16:56:04` smoke log). |
| **Observable** (`observable`) | `5.4.4+neoforge` (2025-06-26) | **Already Installed** (`5.4.4`, `both`) | `pack/mods/observable.pw.toml` is already shipped; in-game TPS profiler for entities/block-entities that pairs cleanly with Spark. Optionally configure `allPlayersAllowed` like ATM10-Sky. |
| **BadOptimizations** | `3.0.1` (installed) | **Installed** | `enable_sky_color_caching: false` required for Epic Fight `FakeLevel`. |
| **EntityCulling** | `1.12.2` (latest; pack on `1.11.3`) | **Installed** | Should pin `entityculling.json` (whitelist Create contraptions & BetterEnd pedestals like Craftoria). |
| **MoreCulling** | `1.0.11` (installed) | **Installed** | Must keep `leavesCullingMode = "DEFAULT"` for Ecliptic Seasons winter leaves. |
| **Flerovium** | `1.2.1` (installed) | **Installed** | Pinned to `Sodium 0.8.14-beta.2` (`[0.8.14-beta.2,0.9)`). |

---

## 5. Master Comparison Table

| Technique | Used by Which Packs | In My Pack? | Expected Impact | Risk / Compat Notes | Primary Source Link |
|---|---|---|---|---|---|
| **ModernFix `dynamic_resources=true`** | ATM10, Craftoria, ATM10-Sky | **Yes** (`pack/config/modernfix-mixins.properties`) | High (cuts baked-model startup & RAM) | Verified active on client (`debug.log`). Keep `stability_level=GA` (ATM10's `BETA` adds blast radius). | [`ATM-10/modernfix-mixins.properties`](https://github.com/AllTheMods/ATM-10/blob/main/config/modernfix-mixins.properties) |
| **AlmostUnified tag/recipe unification + hiding** | ATM10, Craftoria, FTB Evo, ATM10-Sky | **Yes** (`pack/config/almostunified/unification/materials.json`) | Medium-High (652 items hidden across 185 tags) | Missing `c:tiny_dusts/{material}` & `tags.json` substitutions; `forbidden_arcanus:stella_arcanum` logs stone-tag error. | [`Craftoria/materials.json`](https://github.com/TeamAOF/Craftoria/blob/main/config/almostunified/unification/materials.json) |
| **KubeJS `RecipeViewerEvents.removeEntriesCompletely`** | ATM10, Craftoria (grouping) | **No** (no client KubeJS script) | Medium (cuts creative/JEI bloat, non-tag variants, faster search) | Safe client-only KubeJS script; write original rules (never copy ATM10's ARR script). | [`ATM-10/RecipeViewer.js`](https://github.com/AllTheMods/ATM-10/blob/main/kubejs/client_scripts/RecipeViewer.js) |
| **EMI / Collapsible Groups** | Craftoria (EMI), Ind. Logistics (JEI+EMI) | **No** (`rules.md` mandates JEI) | Medium-High (instant search, collapsible item stacks) | Banned by [`docs/mods/rules.md`](../mods/rules.md#L13) (Polymorph/Sophisticated/JET stack uses JEI). | [`Craftoria/Group.js`](https://github.com/TeamAOF/Craftoria/blob/main/kubejs/client_scripts/EMIThings/Group.js) |
| **Pinned `jei-client.ini` + `nerb`** | ATM10, ATM10-Sky, FTB Evo, Craftoria (`nerb`) | **Partial** (`nerb` in; JEI client defaults unpinned) | Low-Medium (predictable JEI search/tooltip behavior) | Zero compat risk; in JEI `19.76` + `MezzConfig 0.7.1`, file lives at `config/jei/client/default/jei-client.ini` (ship via `config/defaultoptions/extra/`). | [`ATM-10/jei-client.ini`](https://github.com/AllTheMods/ATM-10/blob/main/config/jei/jei-client.ini) |
| **Blocks Atlas Hygiene (`<16384` px)** | ATM10, Craftoria, FTB Evo (all avoid 2K block PNGs) | **No** (at `16384x16384` ceiling; `celestech` 35.16%) | **Critical** (prevents Apple Silicon / Intel GPU crash or atlas overflow) | Downscaling oversized PNGs (`>=1024px`) via `global_packs/required_resources/` is zero-code & reversible. | [`docs/audit/audit.md`](audit.md) |
| **Pinned `sodium-options.json` (`animate_only_visible_textures`)** | Craftoria | **No** (unpinned defaults) | Medium (reduces animated texture uploads & shader/GL overhead) | Pin verified `Sodium 0.8.14-beta.2` keys (`animate_only_visible_textures: true`, `quad_splitting_mode: "SAFE"`, `chunk_builder_threads: 0`) under `config/defaultoptions/extra/`; **drop** `use_no_error_g_l_context`. | [`Craftoria/sodium-options.json`](https://github.com/TeamAOF/Craftoria/blob/main/config/sodium-options.json) |
| **Pinned `immediatelyfast.json` (`hud_batching: false`)** | Craftoria | **No** (unpinned defaults) | Low-Medium (avoids HUD batching glitches while keeping font/map atlas wins) | Pin verified `ImmediatelyFast 1.6.15` keys under `config/defaultoptions/extra/`; verify `hud_batching` vs Tooltip Overhaul / Colourful Everywhere. | [`Craftoria/immediatelyfast.json`](https://github.com/TeamAOF/Craftoria/blob/main/config/immediatelyfast.json) |
| **Pinned `entityculling.json` w/ contraption whitelist** | Craftoria, Ind. Logistics | **No** (unpinned defaults) | Low-Medium (prevents Create contraption / pedestal culling glitches) | `EntityCulling 1.11.3` (`configVersion: 9`, `safeMode: true`) already ships Create & BetterEnd whitelists in its generated defaults; pin under `config/defaultoptions/extra/` so user edits persist. | [`Craftoria/entityculling.json`](https://github.com/TeamAOF/Craftoria/blob/main/config/entityculling.json) |
| **Bundled `Spark` (+ `Observable`)** | ATM10, Craftoria, FTB Evo, ATM10-Sky | **Partial** (`Observable 5.4.4` installed; `Spark` dev-only via `smoke_test.py --profile`) | High (enables client/server user profiling & TPS/heap diagnostics) | `spark` `1.10.124-neoforge` already verified in `smoke_test.py`; note Spark thread warning on server stop. Only `Spark` needs adding. | [`alltheguides/lag.md`](https://github.com/AllTheMods/alltheguides/blob/master/docs/help/lag.md) |
| **Java 21 G1GC (`MaxGCPauseMillis=50`, `32M`) / GenZGC option** | ATM10 (`alltheguides`) | **Partial** (uses ATM10's older Java 17 `200ms`/`8M` G1GC set) | Medium (smoother client frame pacing, fewer long GC pauses) | Keep G1GC default (`server/run.sh` OOM lesson vs ZGC on tight boxes); document GenZGC only for 12GB+ clients. | [`alltheguides/java.md`](https://github.com/AllTheMods/alltheguides/blob/master/docs/help/java.md) |
| **Curated `defaultoptions/options.txt`** | ATM10-Sky, Ind. Logistics | **No** (only `keybindings.txt` shipped) | Medium (prevents 16–32 chunk OOM on fresh client installs; pins `mipmapLevels`) | Safe; Default Options applies only to fresh `options.txt`. | [`ATM10-Sky/options.txt`](https://github.com/AllTheMods/All-the-mods-10-Sky/blob/main/config/defaultoptions/options.txt) |
| **ServerCore (villager lobotomize / dynamic perf)** | ATM10, FTB Evolution | **No** | Medium (cuts idle villager/entity TPS on servers) | Must disable chunk/biome mixins that overlap C2ME & Lithium; test thoroughly before keeping. | [`Wesley1808/ServerCore`](https://github.com/Wesley1808/ServerCore/tree/ver/1.21.1) |
| **`Fast IP Ping`** | Ind. Logistics | **No** | Low (faster multiplayer server-list ping on literal IPs) | Pure client network fix; zero server/world impact. | [`Modrinth: fast-ip-ping`](https://modrinth.com/mod/fast-ip-ping) |
| **`AllTheLeaks` `ingredientDedupe: false`** | Craftoria (`false`), ATM10 (`true`) | **Yes** (`false` in `pack/config/alltheleaks.json`) | Stability (prevents 2,425 Replication recipe errors) | Verified required while `replication` is installed. | [`Craftoria/alltheleaks.json`](https://github.com/TeamAOF/Craftoria/blob/main/config/alltheleaks.json) |
| **`Crash Assistant`** | ATM10, Craftoria, ATM10-Sky | **Yes** (`crash-assistant.pw.toml`) | High (support/triage) | Already installed (`1.11.12`, `client`); optionally customize `help_link` in `config.toml`. | [`Craftoria/crash_assistant`](https://github.com/TeamAOF/Craftoria/blob/main/config/crash_assistant/config.toml) |
| **`fml.toml` `versionCheck = false`** | ATM10 | **No** (`versionCheck = true`) | Low (skips 100+ background HTTP update checks on launch) | Pure UX/noise reduction. | [`ATM-10/fml.toml`](https://github.com/AllTheMods/ATM-10/blob/main/config/fml.toml) |
