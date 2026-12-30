+++
path = "mods/spark.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# spark

spark (`spark`, `spark-1.10.124-neoforge.jar`, `both` sides, `GPLv3`, author `Luck`) is the pack's CPU, tick, and heap profiler for both client and dedicated server (`0` TSV rows, `0` data files, `0` asset files, `0` mixins, `665` decompiled Java files).

## In this pack

- **Build:** `spark-1.10.124-neoforge.jar` (`sha1:9430cc2ab64ff89d698be593769fb9f9ee4efae6`, CurseForge `361579` / file `6225208`, `side = "both"`, `pack/mods/spark.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "spark"`, `version = "1.10.124"`, `displayName = "spark"`, `pack_format = 6`, `8`-line access transformer.
- **Dependencies:** Requires `neoforge` `[20,)`.
- **Mixins:** None (`0` mixin configs).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/spark/config.json`):** Uses default `"backgroundProfiler": true`.
- **Doc drift:** `docs/audit/audit.md:225` still holds a stale pre-install note ("No player-accessible Spark profiler in the pack"), whereas spark `1.10.124` is installed (`docs/mods/performance.md:74`) and used by `docs/audit/ingame-benchmark.md`.

## Technical behaviour

- Provides `/spark` profiling commands (including CPU sampling, JFR/async-profiler capture, and `/spark heapsummary --run-gc-before`) on client and server without mixin injection.
- Runs the background profiler by default (`backgroundProfiler: true`).

## Integrations

- **In-game benchmarking:** Used with `scripts/SparkProfileDump.java` and `scripts/ingame_bench.py` (`docs/audit/ingame-benchmark.md:42,100`).

## Evidence

- `pack/mods/spark.pw.toml` (`spark-1.10.124-neoforge.jar`, sha1 `9430cc2ab64ff89d698be593769fb9f9ee4efae6`, CurseForge `361579` / `6225208`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and runtime `.cache/mod-reference/server-config/spark/config.json`.
- Pack references in `docs/mods/performance.md:74` and `docs/audit/ingame-benchmark.md`.
