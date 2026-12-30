+++
path = "mods/alltheleaks.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# AllTheLeaks (Memory Leak Fix)

AllTheLeaks (`alltheleaks`, `alltheleaks-1.1.16-1.21.1-neoforge.jar`, `both` sides, `MIT`, author `Uncandango`) patches known Minecraft and modded memory leaks and monitors post-GC heap usage (`0` TSV rows, `334` outer jar files, `0` data, `0` assets, `306` main decompiled Java files).

## In this pack

- **Build:** `alltheleaks-1.1.16-1.21.1-neoforge.jar` (`sha1:216772b6278e0d99208517a9207721318903f1e5`, CurseForge `1091339` / file `9498307`, `side = "both"`, `pack/mods/alltheleaks.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "alltheleaks"`, `version = "1.1.16+1.21.1-neoforge"`, `displayName = "All The Leaks"`, `1`-line access transformer. Bundles `mixinsquared-neoforge 0.3.3` (`3` decompiled files).
- **Dependencies:** Requires `neoforge` `[21.1.195,)` and `minecraft` `[1.21.1,1.21.2)`; marks `irons_spellbooks (,1.21-3.4.4]` and `railcraft` incompatible.
- **Mixins (`alltheleaks.mixins.json`, `required: false`, `defaultRequire = 0`, plugin `dev.uncandango.alltheleaks.mixin.core.plugin.ATLMixinPlugin`):** `65` common + `62` client = `127` mixins (`0` server).
- **Pack override (`pack/config/alltheleaks.json`, `version: 1`):**
  - `ingredientDedupe: false` — deliberately off because Replication writes `minecraft:damage` onto tool ingredients to price them, triggering `ATLUnsupportedOperation` across `2,425` recipes (`alltheores:copper_ore_hammer` and others; `4,372` exceptions per index) (`docs/mods/configs.md:9`, `docs/mods/performance.md:34`).
  - `skipTickingUnloadedFluxNetworks: true` — stops unloaded Flux Networks from ticking.
  - Explicit defaults: `disableSearchTree: false`, `disableEternalStarlightProgress: false`, `memoryUsageWarningPercentage: 90`, `showSummaryOnDebugScreen: true`, `logIntervalInMinutes: 10`, `debugItemStackModifications: false`, `debugNativeImage: false`, `debugChunkLoading: false`, `debugThreadsStuck: false`.
- **Doc drift:** The header comment in `pack/config/alltheleaks.json` still says `AllTheLeaks 1.1.13+1.21.1-neoforge`, whereas the installed jar is `1.1.16+1.21.1-neoforge`.

## Integrations

- **Serene Seasons API Stub:** Logs a harmless `Failed to instantiate constructor` error for `sereneseasons.UntrackedIssue001` because [Serene Seasons API Stub (Ecliptic Seasons Bridge)](serene-seasons-api-stub-ecliptic-seasons-bridge.md) registers the `sereneseasons` mod ID without full mod classes (`docs/audit/audit.md:141`).
- **Replication / Flux Networks / Applied Flux:** `ingredientDedupe: false` protects Replication pricing; `skipTickingUnloadedFluxNetworks: true` optimizes Flux Networks.

## Evidence

- `pack/mods/alltheleaks.pw.toml` (`alltheleaks-1.1.16-1.21.1-neoforge.jar`, sha1 `216772b6278e0d99208517a9207721318903f1e5`, CurseForge `1091339` / `9498307`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `alltheleaks.mixins.json`, and `pack/config/alltheleaks.json`.
