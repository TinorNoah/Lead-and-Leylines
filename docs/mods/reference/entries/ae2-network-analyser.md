+++
path = "mods/ae2-network-analyser.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE2 Network Analyser

AE2 Network Analyser (`ae2netanalyser`, `AE2NetworkAnalyzer-1.21-2.1.6-neoforge.jar`, `both` sides) adds two diagnostic tools for Applied Energistics 2 networks: the craftable `network_analyser` (topology/channel visualizer) and the operator-only `tick_analyser` (in-world μs/tick profiler). It registers 2 TSV items.

Required dependencies: none declared beyond AE2/NeoForge. Bundled JarJar libraries: none. Ships 2 AE2 guide files (`assets/ae2netanalyser/ae2guide/`).

## In this pack

- **No pack overrides or configs:** Uses defaults.
- **Empty `obtain` items (1 in TSV):** `ae2netanalyser:tick_analyser` is intentionally operator/creative-only (guide explicitly states OP permission is required in multiplayer).

## Technical behaviour

- **Mixins (`mixins.networkanalyser.json`):** `1` common (`MixinTickManagerService`), `0` client.
- **Lang:** 38 keys (`6` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Diagnostic tools (2) | `ae2netanalyser:{network_analyser,tick_analyser}` | `network_analyser` craftable (`ae2netanalyser:analyser`); `tick_analyser` OP/creative-only μs/tick profiler. |

## Integrations

- **Target mod:** [applied-energistics-2](applied-energistics-2.md).

## Needs a runtime test

- Confirm `tick_analyser` denies non-OP players on dedicated servers.

## Evidence

- Jar metadata & guide: `AE2NetworkAnalyzer-1.21-2.1.6-neoforge.jar` (`mixins.networkanalyser.json`, `assets/ae2netanalyser/ae2guide/ae2_tick_profiler.md`).
- Runtime data: `docs/mods/reference/data/ae2-network-analyser.tsv` (2 rows).
