+++
path = "mods/measurements.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Measurements

Measurements (`measurements`, `Measurements-neoforge-1.21.1-3.0.3.jar`, `both` sides, MIT, author `Mrbysco`) adds a craftable **Tape Measure** for measuring distances between two block positions. It registers **1** runtime item (`0` empty-obtain rows).

Required dependencies: `minecraft` `[1.21,1.22)`, `neoforge` `[21.0.0-beta,)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default client config (`measurements-client.toml` in Prism instance config, no pack override):** `lineColor = "YELLOW"`, `textColor = "YELLOW"`, `textSize = 0.02`, `lineWidth = 2.0`, `lineWidthMax = 2`.

## Technical behaviour

- **Zero mixins:** Standard item + client line/text overlay renderer.
- **Data footprint:** `4` advancements, `2` recipes, `15` lang keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Utility tool (1) | `measurements:tape_measure` | Measures distances between positions (`crafting_shaped`). |

## Integrations

- None declared.

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Measurements-neoforge-1.21.1-3.0.3.jar` (`META-INF/neoforge.mods.toml`).
- Config defaults: `measurements-client.toml` (Prism instance config).
- Runtime data: `docs/mods/reference/data/measurements.tsv` (1 row).
