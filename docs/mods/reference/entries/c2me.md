+++
path = "mods/c2me.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Concurrent Chunk Management Engine (C2ME)

Concurrent Chunk Management Engine (`c2me`, `c2me-neoforge-mc1.21.1-0.4.0-alpha.0.124.jar`, `both` sides, `MIT`, authors `RelativityMC, ishland`) rewrites chunk scheduling, IO, lighting, and worldgen paths for multithreaded performance (`0` TSV rows, `0` data files, `1` asset file `assets/c2me/icon.png`).

## In this pack

- **Build:** `c2me-neoforge-mc1.21.1-0.4.0-alpha.0.124.jar` (`sha1:469497c209e77742a85020845a361851f14d99e2`, CurseForge `533097` / file `9344813`, `side = "both"`, `pack/mods/c2me.pw.toml`). Alpha build; OpenCL module is deliberately excluded (`docs/mods/rules.md:37`, `docs/mods/performance.md:109` — Java 25 bytecode vs Java 21 runtime).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "c2me"`, `version = "0.4.0-alpha.0.124+1.21.1"`, `displayName = "Concurrent Chunk Management Engine"`.
- **Dependencies:** Requires `minecraft` `[1.21.1,1.21.2)`; marks `dynview` and `betterchunkloading` as `discouraged`.
- **Bundled jar-in-jar (`26` jars):** `19` C2ME sub-modules (`c2me-base`, `c2me-client-uncapvd`, `c2me-fixes-chunkio-threading-issues`, `c2me-fixes-general-threading-issues`, `c2me-fixes-worldgen-threading-issues`, `c2me-fixes-worldgen-vanilla-bugs`, `c2me-notickvd`, `c2me-opts-allocs`, `c2me-opts-chunkio`, `c2me-opts-dfc`, `c2me-opts-math`, `c2me-opts-natives-math`, `c2me-opts-scheduling`, `c2me-opts-worldgen-general`, `c2me-opts-worldgen-vanilla`, `c2me-rewrites-chunk-system`, `c2me-rewrites-chunkio`, `c2me-server-utils`, `c2me-threading-lighting`, all `0.4.0-alpha.0.124`) plus `7` libraries (`mixinsquared-neoforge 0.3.7-beta.1`, `asyncutil 0.1.0`, `reactive-streams 1.0.4`, `exp4j 0.4.8`, `jctools-core 4.0.5`, `caffeine 3.2.1`, `rxjava 3.1.12`).
- **Mixins (across the `19` sub-module `.mixins.json` files):** `223` common + `3` client = `226` active mixins (`0` server), led by `c2me-base` (`71` common, `2` client), `c2me-fixes-worldgen-threading-issues` (`37`), `c2me-rewrites-chunk-system` (`21`), `c2me-opts-dfc` (`19`), `c2me-notickvd` (`15` common, `1` client), and `c2me-opts-scheduling` (`15`). Root `c2me.mixins.json` is empty (`0`/`0`/`0`).
- **Pack override (`pack/config/c2me.toml`, `version = 3`):** Deliberately leaves every key at `"default"` so C2ME evaluates its built-in compatibility rules at startup rather than hardcoding flags that would go stale after mod updates.
- **Doc drift:** `docs/mods/worldgen.md:59` and the header comment in `pack/config/c2me.toml:1` still say `0.4.0-alpha.0.122`, whereas the installed jar is `0.4.0-alpha.0.124`.

## Technical behaviour

- Replaces single-threaded chunk IO, lighting, scheduling, and density-function evaluation with parallelized executors, Caffeine caches, JCTools queues, and RxJava-backed pipelines.
- Leaving `pack/config/c2me.toml` at `"default"` lets C2ME automatically disable `optimizeStructureWeightSampler` and `suppressGhostMushrooms` for the installed `twilightforest@4.8.3345` build while keeping `useEndBiomeCache` active (Biolith is not installed).

## Integrations

- **Fast Async World Save:** Deliberately paired with Fast Async World Save — `docs/mods/performance.md:78` records `scripts/save_bench.py` measurements showing C2ME halves `save-all flush` latency (6609 ms → 3409 ms alone) while Fast Async World Save cuts the P99 tick spike (296 ms → 90 ms).
- **Twilight Forest:** C2ME auto-disables `optimizeStructureWeightSampler` and `suppressGhostMushrooms` for `twilightforest@4.8.3345` (`pack/config/c2me.toml` notes).
- **Bye?Pregen!:** `byepregen` declares optional dependency on `c2me` `[0.4.0-alpha.0.116,)`.

## Evidence

- `pack/mods/c2me.pw.toml` (`c2me-neoforge-mc1.21.1-0.4.0-alpha.0.124.jar`, sha1 `469497c209e77742a85020845a361851f14d99e2`, CurseForge `533097` / `9344813`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and all `20` `.mixins.json` files inside nested `META-INF/jars/c2me-*.jar`.
- `pack/config/c2me.toml` and `docs/mods/performance.md:71,78,109`.
