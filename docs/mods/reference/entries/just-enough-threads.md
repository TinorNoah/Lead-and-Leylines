+++
path = "mods/just-enough-threads.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Just Enough Threads [JEI Startup Optimize]

Just Enough Threads (`justenoughthreads`, `justenoughthreads-0.15.0-1.21.1.jar`, `client` only, All Rights Reserved, author `Tonywww`) accelerates JEI startup using off-thread startup work, budgeted incremental ingredient indexing, and targeted recipe compaction/caching (`0` TSV rows, `4` lang keys).

## In this pack

- **Build:** `justenoughthreads-0.15.0-1.21.1.jar` (`sha1:dbda669c7a9f0fdbc9eea7d0d226419a4418f925`, CurseForge `1605658` / file `10265129`, `side = "client"`, `pack/mods/just-enough-threads.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `version = "0.15.0"`, `pack_format = 15` (`"Just Enough Threads resources"`).
- **Dependencies:** Requires `neoforge` (`[21.1,)`, `BOTH`), `minecraft` (`[1.21.1,1.21.2)`, `BOTH`), and `jei` (`[19.27.0.340,)`, `AFTER`, `CLIENT`).
- **Mixins (`justenoughthreads.mixins.json`):** Uses `com.tonywww.jeioptimize.JeiOptMixinPlugin` with `defaultRequire = 0`; lists `63` entries in `mixins` (`2` wrapped in Stonecutter `//? if forge {` comments: `RecipeGuiLogicLegacyMixin` and `compat.MineColoniesAttributeModifiersMixin`, leaving `61` outside Forge guards), `24` in `client`, and `0` in `server`.
- **Pack override (`pack/config/justenoughthreads-client.toml`):**
  - `[general]`: `enabled = true` (escape hatch: set `false` to disable all mixin behavior).
  - `[async]`: `asyncStartup = true`, `asyncIngredientFilter = true`, `deferredIngredientFilter = true`, `ingredientFilterBudgetMs = 10`, `ingredientFilterChunkSize = 500`, `parallelVanillaRecipes = true`, `parallelThreshold = 250`, `workerThreads = 0`, `tooltipSearchIndex = false`.
  - `[syncOptimizations]`: `cacheScope = true`, `tooltipStringCache = true`, `batchIngredientFilterInit = true`, `sortKeyCache = true`, `delayCompact = true`, `lazyRecipeLayouts = true`, `lazyRecipeLayoutThreshold = 200`.
  - `[diagnostics]`: `stallWatchdog = true`, `stallThresholdSeconds = 10`, `pluginTiming = false`, `registrationCounts = false`, `tooltipSearchMetrics = false`, `memoryDiagnostics = false`.
  - `[jeiContent]`: Keeps anvil/grindstone representative caps (`3` per enchantment, `16` repair examples), `compactFuelRecipes = true`, `indexedBrewingLookup = true`, `skipRedundantMenuUpdates = true`, and lossy `aggressive*` / `prefilterTinkersIngredients` flags `false`; `skipCreativeTabs = ""`.
  - `mainThreadPlugins` is trimmed to installed plugins only:

```toml
mainThreadPlugins = ["alltheores:alltheores", "ars_nouveau:main", "createcasing:jei", "hephaestus:jei_plugin"]
```

## Technical behaviour

- **Unparsed mixin JSON:** `justenoughthreads.mixins.json` retains raw Stonecutter `//? if forge {` / `//?}` comment lines, which causes strict JSON parsers (including the reference dossier extractor) to mark it unparsed.
- **Client-only stall surface (`docs/mods/configs.md:10`, `docs/mods/rules.md:14,61`):** Because it is `side = "client"`, `scripts/smoke_test.py` never loads it. `docs/mods/configs.md:10` and `docs/mods/performance.md:72` record the `0.15.0` update and trimmed `mainThreadPlugins` list (5 absent IDs removed).
- **Doc drift (`docs/mods/utility.md:25`):** Still lists `justenoughthreads-0.14.9-1.21.1.jar`; the pack installs `0.15.0`.

## Integrations

- **Required:** [Just Enough Items (JEI)](jei.md).
- **Compatibility mixins (`justenoughthreads.mixins.json`):** Targets optional integrations including `alltheores`, `ars_nouveau`, `createcasing`, `hephaestus` / Tinkers' Construct, `embers`, `gtceu`, `ironfurnaces`, `irons_spellbooks`, `mekanism`, `minecolonies`, `productivetrees`, `sfm`, `sophisticatedstorage`, `thermal`, `jeed`, and Ultimate Car / Celestial Forge / Generator Galore / Storage in Motion / ALI.
- **Superseded / held alternatives (`docs/mods/rules.md:14`, `docs/mods/deferred.md:104`):** Replaces `JEIOptimizer`; `JEI Rewired` is held due to JEI version pinning.

## Needs a runtime test

- Client-only mod; server smoke tests do not exercise `justenoughthreads.mixins.json`, async startup, or `parallelVanillaRecipes = true`. Verify JEI startup completion, stall watchdog logs, and plugin compatibility in a client session.

## Evidence

- `pack/mods/just-enough-threads.pw.toml` (`justenoughthreads-0.15.0-1.21.1.jar`, sha1 `dbda669c7a9f0fdbc9eea7d0d226419a4418f925`, CurseForge `1605658` / `10265129`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `justenoughthreads.mixins.json` inside the jar.
- `pack/config/justenoughthreads-client.toml`.
