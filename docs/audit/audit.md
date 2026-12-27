# Pack Audit — Lead and Leylines (`v0.3.6`)

> **Audit basis:** Read-only ground-truth inspection of `pack/` (`v0.3.6`, Minecraft `1.21.1`, NeoForge `21.1.267`) and **all 643 / 643** `.jar` files cached in the local Prism instance (`~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/mods`), executed via [`scripts/mod_inventory.py`](../../scripts/mod_inventory.py). Existing documentation was never treated as proof.

---

## 1. Executive Summary & Count Reconciliation (`643` vs `666` vs `669`)

| Asset Tree | Count | Indexed in `catalog.toml`? | Notes |
|---|---:|---|---|
| `pack/mods/*.pw.toml` | **643** | Yes (643) | Actual mod `.jar` files (`both`: 552, `client`: 91, `server`: 0) |
| `pack/resourcepacks/*.pw.toml` | **16** | Yes (16) | Client resource packs (`side = "client"`), force-enabled in `pack/config/global_packs.toml` |
| `pack/tacz/*.pw.toml` | **3** | Yes (3) | TaCZ gun packs (`tacz-cs`, `tacz-mcs2-gunpack`, `tacz-addons-daffas-arsenal`) |
| `pack/pointblank/*.pw.toml` | **4** | Yes (4) | Vic's Point Blank gun packs |
| `pack/shaderpacks/*.pw.toml` | **3** | No (0) | Complementary Reimagined, Complementary Unbound, BSL Shaders |
| **Total packwiz entries** | **669** | **666** | `scripts/installed_catalog.py --check` reports `ok: 666 mods, 29 categories` |

**Why `installed_catalog.py --check` says `666 mods` while `pack/mods/` has `643`:**
[`scripts/installed_catalog.py`](../../scripts/installed_catalog.py#L26-L31) sets `FOLDER_KIND = {"mods": "mod", "resourcepacks": "resourcepack", "tacz": "tacz-pack", "pointblank": "pointblank-pack"}` and prints `f"ok: {total} mods, ..."` as shorthand for **all 666 catalogued packwiz entries** (`643 + 16 + 3 + 4 = 666`). There is **zero catalog drift** in `docs/installed/catalog.toml`; `pack/shaderpacks/` (3 entries) is intentionally excluded from `FOLDER_KIND`.

---

## 2. Full Mod Inventory Summary (from Jar Metadata)

The full 643-row ground-truth table (with `pw.toml`, `modId`, `displayName`, resolved `version`, `filename`, source/IDs, `side`, category, and purpose) is maintained in [`docs/mods/manifest.md`](../mods/manifest.md) and enforced against drift by `python3 scripts/mod_inventory.py --check`.

- **Jar metadata coverage:** `643 / 643` jars inspected locally (`0` missing).
  - `641` carry `META-INF/neoforge.mods.toml` (`0` parse errors; `${file.jarVersion}` placeholders resolved from `META-INF/MANIFEST.MF` `Implementation-Version`, with `2` unresolved `unknown` TOML versions lacking `Implementation-Version` and `10` TOML-vs-filename version disagreements flagged in `manifest.md`).
  - `2` are non-TOML NeoForge library/game-library jars with `META-INF/MANIFEST.MF` + `META-INF/jarjar/metadata.json`: `kotlinforforge-5.13.0-all.jar` (`FMLModType: LIBRARY`) and `mezz_config-1.21.1-neoforge-0.7.1-standalone.jar` (`FMLModType: GAMELIBRARY`).
  - `91` jars carry `META-INF/jarjar/metadata.json` bundling nested libraries/sub-mods (including `sodium` bundling Fabric API modules, `spectrumjei` bundling `fractaljei` + `jeidrawables`, and `jadens-nether-expansion` bundling `biolith`).
- **Loaders declared in `neoforge.mods.toml`:** `javafml`, `kotlinforforge`, `lowcodefml`.
- **Category breakdown (`docs/installed/catalog.toml`, 666 entries across 29 categories):**
  - Content/Progression: `magic` (61), `structures` (45), `weapons` (44), `applied-energistics` (40), `automation` (30), `create` (30), `storage` (29), `mobs` (28), `combat` (22), `mekanism` (21), `building` (21), `gameplay` (20), `bosses` (18), `transport` (18), `food` (16), `biomes` (15), `ftb` (11), `exploration` (10), `nether` (10), `resources` (9), `end` (5), `seasons` (5), `farming` (4).
  - Tech/Platform/UX: `libraries` (31), `info` (31), `client` (30), `rendering` (27), `performance` (21), `stability` (14).

---

## 3. Jar-Level Anomalies, Side Audit & Conflict Findings

### 3.1 Side Split Verification (`552 both`, `91 client`, `0 server`)
- **`0 server` is intentional and expected:** Per [`AGENTS.md`](../../AGENTS.md), Lead and Leylines ships one unified pack where all server-side gameplay/performance/worldgen logic uses `side = "both"` so singleplayer's integrated server matches dedicated servers.
- **Mislabeled `side = "both"` mod (1 — low-priority cleanup, non-performance):**
  - [`pack/mods/client-tweaks.pw.toml`](../../pack/mods/client-tweaks.pw.toml) (`clienttweaks` `21.1.16`, `client-tweaks-neoforge-1.21.1-21.1.16.jar`) is marked `side = "both"`, yet every mixin in `clienttweaks.mixins.json` is under `"client"` (`"mixins": []`), `neoforge.mods.toml` sets `displayTest="NONE"`, `data/` is absent, and all features are client GUI/input tweaks (`ClearRecipeBookSearch`, `CreativeModeInventoryScreenMixin`, `RecipeBookComponentMixin`, `NoOffhandTorchWithBlock`). It is being unnecessarily shipped to dedicated servers (though negligible impact on server runtime).
- **Verified intentional `side = "both"` mods that appear client-themed by name/category:**
  - `jei.pw.toml` (`server` registers recipe-transfer channel for Move Items), `mezzconfig.pw.toml` (JEI dependency on both sides), `jei-quickcraft.pw.toml` (server transfer handler), `jei-stuff.pw.toml` (server-side loot-table/datapack sync; `6.22 s` on first join), `loot-journal-neoforge.pw.toml` (`7.0.0` registers required Fragmentum payloads), `another-config-manager.pw.toml` (required on servers by `iska_lib` / `rep_ae2_bridge`), `no-chat-reports.pw.toml` (includes `MixinDedicatedServer` to strip signatures server-side), `notenoughrecipebook.pw.toml` (includes `ServerRecipeBookMixin` + `RecipeManagerMixin`).

### 3.2 Duplicate IDs, Jar-in-Jar Overlaps & Version Compatibility
- **Duplicate top-level `modId`s:** `0` (`641` unique top-level TOML `modId`s + `2` non-TOML libs).
- **NeoForge `21.1.267` dependency range mismatches:** `0`.
- **Minecraft `1.21.1` strict range flags (`2`):**
  - `additional-attributes.pw.toml` (`additional_attributes` `1.2.3`) declares `minecraft = "[1.21]"`.
  - `fallen-gems-affixes.pw.toml` (`fallen_gems_affixes` `1.0.0`) declares `minecraft = "[1.21]"`.
  - Both load on NeoForge `21.1.267` in local Prism logs (`~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/logs/latest.log`), because NeoForge treats `[1.21]` compatibly here, though they are strict `1.21.0` declarations.
- **Top-level vs Jar-in-Jar (JiJ) overlaps (`12` mod IDs) & Runtime Winners:**
  The following 12 mod IDs exist both as top-level `.pw.toml` jars and inside another mod's `META-INF/jarjar/` bundle. Runtime winners were verified from the Dec 6 Prism launch (`logs/modlist.txt`, `logs/debug.log`, `logs/latest.log`):

  | Mod ID | Top-Level `.pw.toml` Version | Embedded JiJ Version(s) & Parent Mod(s) | Runtime Winner |
  |---|---|---|---|
  | `ae2addonlib` | `1.0.3-1.21.1` (`ae2addonlib.pw.toml`) | `1.0.3-1.21.1` (`advancedae`) | `1.0.3-1.21.1` |
  | `architectury` | `13.0.12` (`architectury-api.pw.toml`) | `13.0.8` (`aaa-particles`) | `13.0.12` (top-level) |
  | `asynclogger` | `2.2.3+1.21.1-neoforge` (`asynclogger.pw.toml`) | `2.2.3+1.21.1-neoforge` (self-JiJ) | `2.2.3+1.21.1-neoforge` |
  | `betteradvancedtooltips` | `2101.1.0-build.5` (`better-advanced-tooltips.pw.toml`) | `2101.1.0-build.1` (`kubejs`) | `2101.1.0-build.5` (top-level) |
  | `cloth_config` | `15.0.140` (`cloth-config.pw.toml`) | `15.0.140` (`superb-warfare`) | `15.0.140` |
  | `curios` | `9.6.1+1.21.1` (`curios.pw.toml`) | `9.2.0+1.21.1` (`superb-warfare`) | `9.6.1+1.21.1` (top-level) |
  | `geckolib` | `4.9.6` (`geckolib.pw.toml`) | `4.7.5` (`superb-warfare`), `4.9.4` (`tacz-turrets`) | `4.9.6` (top-level) |
  | `gunsmithlib` | `7.2.0` (`gunsmith-lib.pw.toml`) | `7.0.1` (`apotheosis-modern-ragnarok`) | `7.2.0` (top-level) |
  | `kotlinforforge` | `5.13.0` (`kotlin-for-forge.pw.toml`) | `5.13.0` (self-JiJ `kfflang`/`kfflib`/`kffmod`) | `5.13.0` |
  | `ritchiesprojectilelib` | `2.1.2` (`ritchies-projectile-library.pw.toml`) | `2.1.2` (`gunsmith-lib`) | `2.1.2` |
  | `sodium` | `0.8.14-beta.2+mc1.21.1` (`sodium.pw.toml`) | `0.8.14-beta.2+mc1.21.1` (self-JiJ + Fabric API shims) | `0.8.14-beta.2+mc1.21.1` |
  | `yet_another_config_lib_v3` | `3.8.2+1.21.1-neoforge` (`yacl.pw.toml`) | `3.6.6+1.21.1-neoforge` (`fragmentum-neoforge`) | `3.8.2+1.21.1-neoforge` (top-level) |

### 3.2b Jar TOML vs Filename Version Discrepancies (`12` Flagged)
Inspected across all 643 jars by [`scripts/mod_inventory.py`](../../scripts/mod_inventory.py) (`--audit`) and flagged explicitly in [`docs/mods/manifest.md`](../mods/manifest.md#version-metadata-discrepancies) instead of trusting either field blindly:
- **Unresolved `unknown` TOML version (`2` — literal `${file.jarVersion}` with missing `MANIFEST.MF` `Implementation-Version`):**
  - `mekanism-sophisticated-backpacks-compat-chemical.pw.toml` (`mekanismsophisticatedbackpacks`, filename `1.0.1`)
  - `tacz-jade-compatibility-timeless-and-classics-zero.pw.toml` (`tacz_jade`, filename `1.0.0`)
- **TOML vs Filename disagreements (`10`):**
  - `ati-structures.pw.toml` (`mr_ati_structuresfabricforge`): TOML `1.4.5` vs filename `1.4.7` (`ATi Structures V1.4.7.jar`)
  - `celestech.pw.toml` (`celestech`): TOML `0.601.6` vs filename `0.1.13-alpha` (`celestech-0.1.13-alpha-1.21.1-neoforge.jar`)
  - `compatlink-epic-fight-weapons-compat.pw.toml` (`compatlink`): TOML `1.2.0` vs filename `1.3.0` (`compatlink-neoforge-1.3.0.jar`)
  - `create-spellworks-irons-spells-n-spellbooks.pw.toml` (`iss_create_additions`): TOML `2.19.6` vs filename `1.4` (`ISS-Create-Additions-1.4.jar`)
  - `epic-structures-jungle-temples.pw.toml` (`mr_epic_structuresjungletemples`): TOML `1.0.1` vs filename `1.0.2` (`Epic Jungle Temples v1.0.2.jar`)
  - `epic-structures-witch-huts.pw.toml` (`mr_epic_structureswitchhuts`): TOML `1.3.0` vs filename `1.3.1` (`Epic Witch Huts v1.3.1.jar`)
  - `jei-quickcraft.pw.toml` (`jeiquickcraft`): TOML `2.1.0` vs filename `1.1` (`jei-quickcraft-1.21.1-neoforge-1.1.jar`)
  - `rechiseled-chipped.pw.toml` (`rechiseled_chipped`): TOML `1.3` vs filename `2.0` (`rechiseled_chipped-2.0-1.21.1.jar`)
  - `solar-industrialization.pw.toml` (`solar_industrialization`): TOML `1.0.0` vs filename `1.0.8` (`solar_industrialization-1.0.8.jar`)
  - `tacz-runtime-compat.pw.toml` (`taczruntimecompat`): TOML `1.0.0` vs filename `1.0.1` (`taczruntimecompat-1.0.1.jar`)

### 3.3 Orphaned Libraries Check (`0` True Orphans)
Five library-tagged mods have **zero** explicit `[[dependencies]]` callers in `neoforge.mods.toml`, so a naive TOML-only graph flags them. Direct bytecode / class-reference inspection confirms **all five are actively used**:
1. `aces-spell-utils.pw.toml` (`aces_spell_utils`) — used by `hazen-n-stuff`, `mana-sub-zero`, `mana-unifier-ars-irons-spells`, `spellbooks-of-twilight-irons-spells-x-the-twilight`.
2. `epicfight-global-stun.pw.toml` (`epicfight_globalstun`) — used by `cataclysm-epicfight-stun-compat`.
3. `gunsmith-lib.pw.toml` (`gunsmithlib`) — used by `apotheosis-modern-ragnarok` (also bundles it via JiJ).
4. `mezzconfig.pw.toml` (`mezzconfig`) — used by `jei` and `just-enough-threads`.
5. `soul-fire-d.pw.toml` (`soul_fire_d`) — used by `amendments`, `punchy`, `supplementaries`.

### 3.4 Performance Overlaps, Recipe Bloat & Client Log Findings
1. **Blocks Texture Atlas at Hardware Ceiling (`16384x16384` — TOP RISK):**
   - Observed in Dec 6 `v0.3.6` client log (`latest.log` `15:12:19.740`): `Created: 16384x16384x4 minecraft:textures/atlas/blocks.png-atlas` (`particles.png-atlas` is `8192x4096`, `armor_trims` is `4096x4096`). `16384` px is the hard `GL_MAX_TEXTURE_SIZE` limit on Apple Silicon macOS OpenGL 4.1 and many integrated/mid-range GPUs — any further block/item sprite growth risks atlas stitching overflow or GPU crashes.
   - Across all 643 mod jars, `textures/block*` + `textures/item*` contain **67,140 PNGs** totaling `281,337,761` raw px (`160,131,044` post-`.mcmeta`-animation stitched px, equivalent to a `12,654 × 12,654` square before extra `blocks.json` directories, resource packs, mipmap padding, and bin-packing slack).
   - **Top stitched pixel-area contributors (not high-count 16×16 mods like Chipped):**
     - **`celestech.pw.toml` (`celestech`): `56,297,984 px` (`35.16%`)** — un-animated mega-textures (`2560x2560` ×2, `1792x1792` ×2, `1536x1536` ×4, `1344x1344` ×4).
     - **`superb-warfare.pw.toml` (`superbwarfare`): `22,732,288 px` (`14.20%`)** — includes `2048x2048` `item/lod/bocek.png` and high-res weapon/vehicle sprites.
     - **`oritech.pw.toml` (`oritech`): `9,497,856 px` (`5.93%`)**; **`vics-point-blank.pw.toml` (`pointblank`): `8,571,841 px` (`5.35%`)**; **`reinhardts-hbm-neoforgeport.pw.toml` (`reinhardtshbm`): `6,961,905 px` (`4.35%`, 5,573 sprites)** plus custom `neoforge:namespaced_directory` `models/` entries in `blocks.json`.
     - **`chipped.pw.toml` (`chipped`)** has the most files (`12,299` sprites, `18.3%` of count) but only **`3,265,024 px` (`2.04%`)** because nearly all are 16×16.
     - Additional `assets/minecraft/atlases/blocks.json` directory appends come from `ae2` (`part/`), `createbigcannons` (`fluid/`), `create-metalwork` (`fluid/`), `comforts` (`entity/hammock/`, `entity/sleeping_bag/`), `create-integrated-farming` (`entity/chicken/`), `sophisticated-chest-optimized` (`entity/chest/`), and `spawn-mod` (`block_entity/`).
2. **Full Client Boot Phase Breakdown (`277.5 s` / `281.1 s`) & Root-Cause Attribution:**
   - **Historical Prism boot scan** (`logs/*.log.gz` + `latest.log`, ModernFix `Game took X seconds to start`):
     - Nov 28–29 (earlier pack cuts): `215.32 s`, `223.42 s`, `227.88 s`, `228.20 s`, `228.76 s`, `284.38 s`, `284.63 s`, `364.84 s`.
     - Nov 30 – Dec 6 (`v0.3.5`–`v0.3.6`): `269.88 s` (`Nov 30`), `270.67 s` (`Dec 6-3`), `270.79 s` (`Dec 6-4`), `281.08 s` (`Dec 6 latest.log`, `277.46 s` from `ModLauncher` to `CheckEngine: title button`).
   - **ModernFix `mixin.perf.dynamic_resources=true` IS active on client (`debug.log`):**
     - `15:10:29.819`: `[ModernFix/]: Option 'mixin.perf.dynamic_resources' overriden (by user configuration) to 'true'`.
     - `15:10:30.232–268`: Applied all 11 core `perf.dynamic_resources.*` mixins (`ForgeHooksClientMixin`, `BlockStateModelLoaderMixin`, `ModelBakeryMixin`, `ModelManagerMixin`, `ItemRendererMixin`, etc.) plus `ctm.CTMModelBakeryAccessor`. Also `c2me` automatically overrode `release_protochunks`, `paper_chunk_patches`, and `chunk_deadlock` to `false`.
   - **Complete chronological phase breakdown of the Dec 6 `debug.log` boot (`T+0.00 s` `ModLauncher running` at `15:10:18.597` → `T+277.46 s` `CheckEngine: title button` at `15:14:56.059`):**
     1. `T+0.00 s → 11.22 s` (**`11.2 s`**): ModLauncher bootstrap, mod discovery, JiJ extraction, Mixin preparation (`ModernFix` config at `11.22 s`).
     2. `T+11.22 s → 46.40 s` (**`35.2 s`**): FML parallel mod construction, event registration, KubeJS startup, common/client setup across 643 mods.
     3. `T+46.40 s → 62.47 s` (**`16.1 s`**): TaCZ `GunPackFinder` + `GunsmithLib` gunpack scanning/upgrading (`elitex_quality_guns`, `MCS2`, etc.).
     4. `T+62.47 s → 113.30 s` (**`50.8 s`**): Resource reload Phase 1 — `Worker-ResourceReload` parallel loading, `StitcherMixin`, ModernFix initial dynamic bake (`4,680` permanent top-level models), and `ModelEvent.ModifyBakingResult` (**`19.44 s`**: `reinhardtshbm` `12.57 s` [64.7%], `modernfix` `2.03 s`, `visualworkbench` `1.53 s`, `singulo` `466 ms`, `ryzergen` `414 ms`, `create` `372 ms`, `mekanism` `297 ms`, `industrialforegoing` `258 ms`).
     5. `T+113.30 s → 121.14 s` (**`7.8 s`**): Sound engine startup + GPU upload of `16384×16384` `blocks.png-atlas`.
     6. `T+121.14 s → 147.15 s` (**`26.0 s`**): Uploading 16 remaining texture atlases (`particles 8192×4096`, `armor_trims 4096×4096`, `gui 4096×2048`, etc.) + Subtle Effects sprite sets.
     7. `T+147.15 s → 161.19 s` (**`14.0 s`**): Loading custom `ShaderInstance` programs (`lodestone`, `fdbosses`, `netherexp`, `ars_nouveau`, `forbidden_arcanus`, `colourfuleverywhere`).
     8. `T+161.19 s → 254.52 s` (**`93.3 s` — `33.6%` of total boot**): **`MoreCulling 1.0.11` defeating ModernFix `dynamic_resources` on the `Render thread`!** Bytecode inspection (`ca.fxco.moreculling.mixin.Minecraft_managersMixin` + `BlockStateBase_cullShapeMixin`) confirms MoreCulling registers a reload listener calling `Block.BLOCK_STATE_REGISTRY.forEach(s -> s.moreculling$initShapeCache())` with no config bypass, which calls `blockRenderManager.getBlockModel(state)` on every non-occluding `BlockState`. That forces ModernFix's lazy `DynamicOverridableMap` (`BlockModelShaperMixin`) to synchronously parse, load, and bake tens of thousands of blockstates single-threaded on `Render thread` (`2,074` `BlockStateModelLoader` missing-blockstate warnings across `fdbosses`, `industrialforegoing`, `hephaestus`, `reinhardtshbm`, etc.).
     9. `T+254.52 s → 277.46 s` (**`22.9 s`**): Post-model reload listeners (`AnimationLoader`, `Jupiter`, `FDLib`, `XaeroLib`, `EternalStarlight`, `EpicFight`, `PlayerAnimationRegistry`, remaining entity atlases, `Simple Menu`, `CheckEngine: title button`; `ModernFix` `Game took 281.08 s` including pre-ModLauncher JVM init).
   - **Fresh 3-Run Automated Client Boot Baseline ([`scripts/client_boot_bench.py`](../../scripts/client_boot_bench.py) → [`docs/audit/client-boot-baseline.json`](client-boot-baseline.json)):**
     - **Run 1 (`20:06`, Cold session):** `ModernFix` `317.97 s`, `ModLauncher→Title` `303.84 s` (`wall` `327.62 s`), `ModifyBakingResult` `21.95 s` (`reinhardtshbm` `13.93 s`), `Render-thread model stall` `94.37 s`, `blocks.png-atlas` `16384x16384x4`.
     - **Run 2 (`20:15`, Warm #1):** `ModernFix` `296.17 s`, `ModLauncher→Title` `283.39 s` (`wall` `486.37 s` incl. `~180 s` Prism `EnsureAvailableMemory` pre-launch check on `16.0 GiB` Mac), `ModifyBakingResult` `20.83 s` (`reinhardtshbm` `13.44 s`), `Render-thread model stall` `102.38 s`, `blocks.png-atlas` `16384x16384x4`.
     - **Run 3 (`20:21`, Warm #2):** `ModernFix` `307.46 s`, `ModLauncher→Title` `294.15 s` (`wall` `318.17 s`), `ModifyBakingResult` `20.35 s` (`reinhardtshbm` `11.91 s`), `Render-thread model stall` `127.86 s`, `blocks.png-atlas` `16384x16384x4`.
     - **Mean / Median across 3 runs (`9216 MiB`):** `ModernFix` **`307.20 s` / `307.46 s`**; `ModLauncher→Title` **`293.79 s` / `294.15 s`**; `Render-thread model stall` **`108.20 s` / `102.38 s`**. *(Confirms the Dec 6 `281.08 s` single log was slightly faster than typical cold/warm boots, and the `94–128 s` Render-thread model stall repeats on every boot.)*
   - **Follow-up `8192 MiB` Clean 3-Run Baseline, Heap Histogram, `MoreCulling` A/B & JFR Profiles ([`client-boot-baseline-clean.json`](client-boot-baseline-clean.json), [`heap-histogram.md`](heap-histogram.md), [`jfr-reload-profile.md`](jfr-reload-profile.md)):**
     - Dropping Prism `MaxMemAlloc` from `9216` to **`8192 MiB`** eliminated Prism `EnsureAvailableMemory` pre-launch hangs (`180–359 s`), and closing `Zen` + `Equibop` cut the 3-run clean baseline to **`246.21 s` mean / `250.07 s` median** (`ModLauncher→Title` `240.42 s` mean; [`client-boot-baseline-clean.json`](client-boot-baseline-clean.json)).
     - **Heap sweep & histogram (`8192` vs `7168` vs `6144 MiB`):** Title-screen `jcmd GC.run` + `GC.class_histogram` measured **`6,539.8 MiB`** clean live heap (`6,235.6–6,558.8 MiB`) + **`995.6 MiB`** Metaspace (`0` natural Full GCs at `8192 MiB`, `2` natural Full GCs and `<1 GiB` headroom at `7168 MiB`, `89` Full GCs / `600 s` timeout at `6144 MiB`), driven by `BakedQuad`/`int[]` (`334 MiB` + `821 MiB`), `GeckoLib`/`AzureLib` (`267 + 258 MiB`), `BlockState`/`VoxelShape` (`170 + 161 MiB`), and `byte[]` (`890 MiB`). *(Also verified via `/usr/bin/log` that the earlier `23:19:49` exit of PID `59409` was a `Dock` force quit, not macOS jetsam/memorystatus.)*
     - **Resolved `MoreCulling` A/B ([`bench-jfr-no-moreculling.json`](bench-jfr-no-moreculling.json)):** Removing `MoreCulling` cut boot time from **`246.21 s` → `221.46 s` (`-24.75 s`)** and freed **`-738.2 MiB`** live heap (`5,801.6 MiB`, removing `2.47M` `BakedQuad`s and `2.21M` `SubShape`/`SliceShape`s). The remaining `66.52 s` post-shader phase shifted into **`punchy`** (`28.6 s`), **`tacz`** (`8.8 s`), **`sophisticatedbackpacks`** (`4.3 s`), and **`jupiter`** (`3.6 s`) via **`elysium_api` `ConditionalAssetsHelper`** (`20.9%` deepest) right inside the `T+152 s` `8.44 GiB` swap cliff. **`MoreCulling` stays installed (`0` `pack/` changes)** pending user decision.
3. **193 JEI Plugin Jars + 17 JEI-Ecosystem Entries (plus Low-Priority Cleanup):**
   - Bytecode scan detects **193** jars implementing/referencing `mezz/jei/api/IModPlugin` / `@JeiPlugin`.
   - *(Low-priority cleanup, non-performance)*: `sophisticated-jei-index` (`1.2.5`, `client`) logs 12 `@Mixin target ... was not found` warnings on every boot (`latest.log` `15:10:31.313–15:10:31.318`) probing absent EMI, Refined Storage, Tom's Simple Storage, and Beyond Dimensions classes.
4. **AlmostUnified Configuration & Unpinned Optimization Defaults:**
   - `pack/config/almostunified/unification/materials.json` sets `recipe_viewer_hiding: true` and `loot_unification: true` across 12 `c:*` tag templates and 12 `mod_priorities`.
   - However, `pack/config/` commits **no** `jei-client.ini` (under `config/jei/client/default/`), **no** KubeJS recipe-viewer hiding script (`RecipeViewerEvents.removeEntries`), and **no** `moreculling.toml` / `entityculling.json` / `immediatelyfast.json` / `sodium-options.json` defaults.
5. **Minor Overlap & Log Spam:**
   - `fast-item-frames.pw.toml` (`FastItemFrames-v21.1.6-1.21.1-NeoForge.jar`) overlaps conceptually with `moreculling`'s `useCustomItemFrameRenderer = true` (explicitly kept per `docs/mods/configs.md`, though both run unpinned defaults).
   - `alltheleaks` (`1.1.16+1.21.1-neoforge`) logs `Failed to instantiate constructor` on `sereneseasons.UntrackedIssue001` (`latest.log` `15:12:13.574`) because `ecliptic-seasons` bundles the Serene Seasons API stub rather than full Serene Seasons, plus two `@Mixin target` warnings for `octolib`/`perception` (`15:10:30.550–555`).
   - `global_packs.toml` causes 16 cosmetic `FileAlreadyExistsException` log lines per launch because Global Packs calls `Files.createDirectories()` on zip file paths.

---

## 4. Scripting, Datapack & Resource Pack Inventory

### 4.1 KubeJS (`pack/kubejs/`, 8 scripts)

| Script | Purpose | Namespace / Reference Validation |
|---|---|---|
| `startup_scripts/deployable_airbase.js` | Registers `kubejs:deployable_airbase` (*Deployable Military Airbase*, using `f22raptor:item/portable_hangar` model) | Clean (`f22raptor` installed) |
| `startup_scripts/fractured_realities_items.js` | Registers custom Tri-Act progression items (Eye of Fracture, 6 Act I Keystones, Anchor Core/Fragment, 12 Fracture Seals, Sovereign's Crown, 4 Ark Subsystems, Reality Recompiler Core, Omniversal Core, 8 Lore items) | Clean (`minecraft`, `kubejs`) |
| `server_scripts/armageddon_gear_tags.js` | Adds `simplyswords`, `mekanismtools`, `twilightforest`, `aquamirae`, `marvel`, `iceandfire`, `betternether`, `deeperdarker`, `betterend`, `eternal_starlight`, `cataclysm`, `mekanism`, `modern_industrialization`, `advanced_ae` gear to `forge:*_tools` and `forge:*_armor` | Verified: Armageddon `3.3.0d` NeoForge port intentionally still reads `forge:iron_tools` etc. (`armageddon.pw.toml`, `armageddon-tooltips.pw.toml`) |
| `server_scripts/bastion_zero.js` | Builds Bastion Zero near the closest `#big_lost_city:spawn_landmarks` structure, sets Overworld spawn in its arrival hall (once per new save), and keeps hostile mobs out | Clean (`lead-leylines-big-lost-city` provides tag) |
| `server_scripts/deployable_airbase.js` | Right-click handler in Overworld running `/f22raptor airbase` via `CarrierConstruction` | Clean (`f22raptor` installed) |
| `server_scripts/dimension_locks_and_collisions.js` | Intercepts `EntityTravelToDimensionEvent` to gate 8 dimensions + 11 `reinhardtshbm` space dims (`orbit`, `mun`, `minmus`, `duna`, `ike`, `dres`, `eve`, `laythe`, `moho`, `tekto`, `thatmo`), syncs Apotheosis tiers + team gates, handles right-click lore items | All 19 dimension IDs verified inside `reinhardtshbm`, `spectrum`, `eternal_starlight`, `twilightforest`, `deeperdarker`, `neovitae` jars |
| `server_scripts/fractured_realities_recipes.js` | Anti-bypass recipe gates (removes Alchemistry gem/netherite/Armageddon synthesis, gates AE2 Controller, Marvel Suit Table, Point Blank Printer, SBW Vehicle Table, Tempad, Paradox Machine, MI/Replication Replicators) + Tri-Act recipes | All 42 referenced mod namespaces verified installed |
| `server_scripts/tag_fixes.js` | Strips 4 unregistered `industrialforegoingextra` blocks from `minecraft:needs_stone_tool` and `#c:crops` from `smartstock:farmer_harvestable` | Verified: `industrialforegoingextra` ships `data/minecraft/tags/block/needs_stone_tool.json` referencing unregistered blocks |

### 4.2 Global Packs (`pack/global_packs/`, 16 packs)
- **`required_data/` (13 packs):** `darkloot` (buffed vanilla mob drops/heads), `lead-leylines-big-lost-city` (Lost City landmark templates/tags), `lead-leylines-compat-recipes` (143 Create milling recipes ported from removed OTBWG/Sophisticated compat mods + Farmer's Cutting replacements), `lead-leylines-fractured-realities` (custom gateways, lore loot modifiers, Apotheosis tier advancements), `lead-leylines-large-climate` (4× biome scale noise overrides), `lead-leylines-load-fixes` (broken upstream recipe/tag/biome-modifier fixes across 27+ namespaces), `lead-leylines-nether-fire-dragons` & `lead-leylines-nether-pixies` (move I&F spawns to `#minecraft:is_nether`), `lead-leylines-no-vanilla-stone` (strips vanilla andesite/diorite/granite blobs in favor of Terralith), `lead-leylines-oritech-create-compat` (18 Create×Oritech recipes), `lead-leylines-orphan-loot` (empty stubs silencing missing soft-dep loot table errors across 10 namespaces), `lead-leylines-ru-in-structure` (overrides 8 Regions Unexplored `lithostitched:in_structure` features), `lead-leylines-starting-kit` (grants 1 iron backpack on first join).
- **`required_resources/` (3 packs):** `lead-leylines-armageddon-models` (4 comma-filename Armageddon geo/anim copies for TaCZ Runtime Compat), `lead-leylines-guidebook-fixes` (5 mod guidebook patches), `lead-leylines-item-atlas-fixes` (atlas fixes for `dummmmmmy`, `simplyswords`, `superbwarfare`).
- **Namespace scan:** Zero dead mod references found in `pack/global_packs/` JSONs (`modid` only appears inside placeholder/comment fields in `load-fixes`, `lead_leylines`/`leadleylines` are pack-internal namespaces).

### 4.3 `pack/config/incontrol/spawn.json` & `almostunified/`
- `incontrol/spawn.json` (`4` rules; verified against `mcjty/incontrol/rules/support/GenericRuleEvaluator.class`, where `maxspawndist` checks `distSqr` from `ServerLevel.getSharedSpawnPos()`):
  1. Denies hostile Overworld spawns within `96` blocks of world spawn (`getSharedSpawnPos`), keeping the starting area safe.
  2. Denies `iceandfire:ice_dragon` & `iceandfire:lightning_dragon` `onjoin` within `1500` blocks of spawn.
  3. Cuts `armedskeletons`, `born_in_chaos_v1`, `tacz_bandits` spawns by 50% (`random: 0.5`) within `800` blocks of spawn.
  4. Caps Nether hostiles at `45` per player (`maxcount`).
  - All referenced mod IDs (`iceandfire`, `armedskeletons`, `born_in_chaos_v1`, `tacz_bandits`) are verified installed.

---

## 5. Key Configs, JVM Args & Memory Allocation

### 5.1 Committed Performance & Gameplay Configs (`pack/config/`)
- **No `pack/defaultconfigs/` directory exists.** All shipped defaults live in `pack/config/` (34+ files/dirs). Zero orphaned config directories were found (`wover/` belongs to `BetterEnd`/`bclib`, `obscuria/` belongs to `aquamirae`, `serilum/` belongs to `simple-menu`).
- **Committed performance/stability configs:**
  - `modernfix-mixins.properties`: sets **only** `mixin.perf.dynamic_resources=true`; leaves `stability_level` at default (`NONE`, not `BETA`).
  - `ferritecore-mixin.toml`: pins all defaults (`useSmallThreadingDetector = false`, `compactFastMap = false`, `populateNeighborTable = false`, deduplication flags `true`).
  - `badoptimizations.txt`: pins defaults except `enable_sky_color_caching: false` (prevents Epic Fight `FakeLevel` NPE).
  - `c2me.toml`: leaves all keys `"default"` so C2ME auto-disables `optimizeStructureWeightSampler` and `suppressGhostMushrooms` for `twilightforest@4.8.3345`; `autoSave.mode` pairs with `FastAsyncWorldSave`.
  - `chunksending.json`: pins default lowered rates (`maxChunksPerTick: 15`, `maxChunksPerTickAll: 80`, `maxUnacknowledgedChunkBatches: 5`, `desiredChunksPerTickModifier: 0.8`).
  - `alltheleaks.json`: enables all leak fixes except `ingredientDedupe: false` (avoids `ATLUnsupportedOperation` with Replication) and `skipTickingUnloadedFluxNetworks: true`.
  - `leaky.json`: full 10-key schema with `autoremovethreshold = 1000000` (alerts/diagnostics only, no deletion).
  - `ftbqopt.snbt`: `consume.aggregate: false` (protects sequenced `consume_items` tasks); detection debounce/NBT-ignore enabled.
  - `justenoughthreads-client.toml`: `asyncStartup = true`, `asyncIngredientFilter = true`, `deferredIngredientFilter = true`, `tooltipSearchIndex = false`, `stallWatchdog = true` (`10s`), `pluginTiming = false`, `registrationCounts = false`, `memoryDiagnostics = false`, `mainThreadPlugins = ["alexscaves:alexscaves", "experienceobelisk:jei_plugin", "collectorsreap:jei_plugin", "theurgy:jei_plugin", "productivetrees:productivetrees", "alltheores:alltheores", "ars_nouveau:main", "createcasing:jei", "hephaestus:jei_plugin"]` (note: **5** of those 9 listed plugins—`alexscaves`, `experienceobelisk`, `collectorsreap`, `theurgy`, `productivetrees`—are JET upstream defaults for mods **not** installed here, while `alltheores`, `ars_nouveau`, `createcasing`, and **`hephaestus` [`hephaestus-forge.pw.toml`]** are installed).
  - `fml.toml`: sets `versionCheck = false` *(updated in Batch 5; NeoForge defaults kept for `disableOptimizedDFU = true`, `maxThreads = -1`)*.
- **Worldgen & mob caps:** `structurify.json` (`global_spacing_and_separation_modifier: 2.0`), `terrablender.toml` (`overworld_region_size = 6`, `nether_region_size = 6`, End sizes `6`), `terralith.json` (`terrain_slabs: false`, `vanilla_stone_gen: false`), `betterend/generator.json` (`use_new_generator: true`, `give_guide_book: false`), `iceandfire/iaf-common.json` (`dragon.generate.skeletons: false`), `f22raptor-server.toml` (`generateAirbase = false`), `incontrol/spawn.json` (4 spawn rules).
- **Client first-launch defaults (`pack/config/defaultoptions/`, added in Batches 1–4):**
  - `options.txt`: `renderDistance:12`, `simulationDistance:8`, `mipmapLevels:4`, `maxFps:120`, `enableVsync:true`, `entityDistanceScaling:1.0`, `darkMojangStudiosBackground:false`.
  - `extra/config/sodium-options.json`, `entityculling.json`, `moreculling.toml`, and `jei/client/default/jei-client.ini` (`tooltipSearchMode = REQUIRE_PREFIX`).
  - **Held intentionally:** `immediatelyfast.json` (`ImmediatelyFastMixinPlugin.onLoad()` writes defaults before `GameConfig.<init>()`, too early for `defaultoptions`; user decided to keep jar defaults).
- **Performance mods with NO committed config (running unpinned jar defaults):** `lithium`, `sodium-extra`, `immediatelyfast` *(held above)*, `flerovium`, `asyncparticles`, `fastworkbench`, `fastfurnace`, `fastsuite`, `letmedespawn`, `clumps`, `neruina`, `fluidium`, `fastasyncworldsave`, `byepregen`, `ksyxis`.

### 5.2 JVM Args, GC Choice & RAM Allocation
- **GC & Flags ([`pack/user_jvm_args.txt`](../../pack/user_jvm_args.txt)):** Java 21 **G1GC** (ATM10 8.2 server tuning set: `-XX:+UseG1GC -XX:+ParallelRefProcEnabled -XX:MaxGCPauseMillis=200 -XX:+UnlockExperimentalVMOptions -XX:+DisableExplicitGC -XX:+AlwaysPreTouch -XX:G1NewSizePercent=30 -XX:G1MaxNewSizePercent=40 -XX:G1HeapRegionSize=8M -XX:G1ReservePercent=20 -XX:G1HeapWastePercent=5 -XX:G1MixedGCCountTarget=4 -XX:InitiatingHeapOccupancyPercent=15 -XX:G1MixedGCLiveThresholdPercent=90 -XX:G1RSetUpdatingPauseTimePercent=5 -XX:SurvivorRatio=32 -XX:+PerfDisableSharedMem -XX:MaxTenuringThreshold=1`) + `-Dfml.loginTimeout=150 -Dfml.readTimeout=150`.
- **Dedicated server RAM ([`server/run.sh`](../../server/run.sh)):** Computes `heap = SERVER_MEMORY - 2048M` (default `SERVER_MEMORY=8192` → `-Xms128M -Xmx6144M`; updated `echo` to `"G1GC headroom reserved"` in Batch 5).
- **Local Prism Client & Java Architecture (`instance.cfg` via `scripts/update_prism.py`):**
  - **Memory:** `MinMemAlloc=4096`, `MaxMemAlloc=8192` (`4–8 GiB` after re-baselining from `9216 MiB`), same `user_jvm_args.txt` flags. `README.md` recommends `8 GB (8192 MB)` on `16 GB` machines and `10–12 GB` on `24–32+ GB` systems.
  - **Java Runtime:** `JavaPath=/Users/ronitlohan/Library/Application Support/PrismLauncher/java/java-runtime-delta/bin/java`, `JavaVendor=Microsoft`, `JavaVersion=21.0.7+6-LTS`, `JavaRealArchitecture=aarch64` (`file` output: **`Mach-O 64-bit executable arm64`** — native Apple Silicon `arm64`, not x86 under Rosetta).

---

## 6. What Changed vs the Old Docs

| Old Doc / File | What Was Wrong, Outdated, or Missing | Ground-Truth State (`v0.3.6`) |
|---|---|---|
| [`docs/mods/manifest.md`](../mods/manifest.md) | Frozen at **2026-10-02**; listed removed mods (`Refined Storage - JEI Integration`, `TxniLib`, `Cerulean`), stale versions (`sodium 0.8.13`, `jei 19.57.0.450`, `alltheleaks 1.1.13`, `c2me 0.4.0-alpha.0.124`, `moreculling 1.0.10`, `flerovium 1.2.0`), and lacked `modId`s. | Rebuilt cleanly from all **643** `.pw.toml` + `.jar` metadata (`sodium 0.8.14-beta.2`, `jei 19.76.1.484`, `alltheleaks 1.1.16`, `moreculling 1.0.11`, `flerovium 1.2.1`, etc.) with `scripts/mod_inventory.py --check`. |
| [`docs/mods/rules.md`](../mods/rules.md) | Line 45 claimed *"KubeJS addons and In Control: none installed"*; line 56 conflated `Create Nuclear & Mekanism: Radiation` wording while `createnuclear` 2.0.2 is installed; line 54/66 referenced older config notes. | `pack/mods/in-control.pw.toml` (`incontrol-1.21-10.3.1.jar`) and `pack/config/incontrol/spawn.json` **are** installed; `createnuclear` 2.0.2 is installed (distinct from *Create Nuclear & Mekanism: Radiation*). |
| [`docs/mods/configs.md`](../mods/configs.md) | Claimed `modernfix` `dynamic_resources=true` client boot was *"currently unverified"*; cited `alltheleaks 1.1.13`, `Sodium 0.8.13`, `Sodium Extra 0.9.5`, `Iris 1.8.14-beta.1`, and `JET 0.14.9`; omitted `incontrol/spawn.json`, `almostunified/`, `tacz_tactical_breaching-common.toml`, `ftbqopt.snbt` details, and `server/run.sh` echo mismatch. | Client boots have run cleanly on `dynamic_resources=true` (`latest.log` Dec 6); pack ships `alltheleaks 1.1.16`, `Sodium 0.8.14-beta.2`, `Sodium Extra 0.9.6-beta.1`, `Iris 1.8.14-beta.1+mc1.21.1` (`iris-neoforge-1.8.14-beta.1+mc1.21.1.jar`), `JET 0.14.10`. |
| [`docs/mods/performance.md`](../mods/performance.md) | Pinned table listed Sep–Oct 2026 versions (`Sodium 0.8.13`, `More Culling 1.0.10`, `AllTheLeaks 1.1.13`, etc.) and older `side` notes without mentioning `client-tweaks` mislabel or `docs/audit/`. | Updated to match `v0.3.6` stack and link to `docs/audit/`. |
| [`docs/TODO.md`](../TODO.md) | Listed *"Audits remaining: Phase 4, Phase 5"* as open and referenced banned Refined Storage (`RS energy 1000→50000`). | Reconciled against `v0.3.6` audit deliverables (`docs/audit/`) and removed stale RS tuning note. |
| [`docs/audit_atm-10_phase1.md`](../audit_atm-10_phase1.md)–`phase5.md` | Audited against **`v0.1.24`**, before ~300+ content/tech/magic mods and recent optimizer updates. | Marked as historical `v0.1.24` snapshots superseded by `docs/audit/`. |
| [`README.md`](../../README.md) | Listed a brief partial feature summary (`Create, Mekanism, MI, FTB Quests...`), omitted `docs/audit/`, `docs/installed/`, `site/`, and `scripts/mod_inventory.py`, and told ATLauncher testers to set `-XX:+UseG1GC` alone rather than the full `user_jvm_args.txt` set. | Updated to match `v0.3.6` scope, repo layout, and maintenance checks. |

---

## 7. Missing Operational Pieces & Gaps Found

1. **No CI check for `docs/mods/manifest.md` drift:** `.github/workflows/installed-catalog.yml` previously only ran `installed_catalog.py --check`. *(Resolved in Batch 5: [`docs/mods/jar-metadata.json`](../mods/jar-metadata.json) snapshot + `python3 scripts/mod_inventory.py --check` added to CI.)*
2. **No client-side performance baseline or repeatable benchmark SOP:** `scripts/smoke_test.py` and `scripts/save_bench.py` test dedicated-server chunkgen/flush only; there is no client FPS, world-load, JEI-startup, or Spark heap baseline procedure. *(Boot bench automated in [`scripts/client_boot_bench.py`](../../scripts/client_boot_bench.py); interactive FPS/JEI/heap steps remain in [`docs/audit/plan.md`](plan.md).)*
3. **No player-accessible Spark profiler in the pack:** `crash-assistant` (`1.11.12`, `client`) **is** installed for crash dumps, and `scripts/smoke_test.py --profile` injects Spark for dev server tests. *(Resolved in Batch 3: `spark 1.10.124` installed via `pack/mods/spark.pw.toml`, `side = "both"`, bringing `.pw.toml` count from `643` to `644`.)*
4. **No world-pregeneration / server-operator guide:** `server/README.md` covers deployment and Pelican eggs, and `rules.md` mentions `/neoforge generate`, but there is no player/admin pregen guide (`MED-4`, pending).
5. **Unresolved `defaultconfigs/` policy (`docs/TODO.md` R2):** Server-balance/operator configs (`modern_industrialization-server.toml`, `f22raptor-server.toml`, `ftbqopt.snbt`) live in `pack/config/` with no `defaultconfigs/`, meaning existing worlds won't automatically receive server-config defaults via NeoForge's `defaultconfigs` mechanism unless explicitly decided.
6. **Stale `server/run.sh` log string & client-side `side = "both"` leak:** *(Resolved in Batch 5: `server/run.sh` prints `"G1GC headroom reserved"` and `pack/mods/client-tweaks.pw.toml` uses `side = "client"`.)*
7. **Unpinned client video/JEI/culling defaults:** *(Resolved in Batches 1, 2, and 4 via `pack/config/defaultoptions/` for `options.txt`, `jei-client.ini`, `sodium-options.json`, `entityculling.json`, and `moreculling.toml`; `immediatelyfast.json` intentionally stays at jar defaults.)*
