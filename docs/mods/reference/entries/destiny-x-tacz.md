+++
path = "mods/destiny-x-tacz.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Destiny X TACZ NeoForged

Destiny X TACZ NeoForged (`dap`, `Destiny-X-TACZ-1.1.0-1.21.1-neoforge.jar`, `both` sides, `All Rights Reserved`, author(s) `Vasily_97`) adds NeoForge gameplay/effect hooks supporting the Destiny TaCZ gun pack (`1` TSV rows, `111` jar entries, `0` data, `11` assets).

## In this pack

- **Build:** `Destiny-X-TACZ-1.1.0-1.21.1-neoforge.jar` (`sha1:4372f0dde94846d0aec222bd8e4043051e994aac`, CurseForge `1586382` / file `9240603`, `side = "both"`, `pack/mods/destiny-x-tacz.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "dap"`, `version = "1.1.0-1.21.1-neoforge"`, `displayName = "Destiny X TACZ NeoForged"`.
- **Declared non-loader dependencies:** `tacz` (required, `[1.1.8,)`), `gunsmithlib` (required, `[6.1.0,)`).
- **Mixins:** `dap.mixins.json` (`0` common / `2` client / `0` server).

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Corruption | `dap:corruption` | Registered in pack data. |

## Integrations

- **Requires:** TaCZ (`[1.1.8,)`) and [GunsmithLib](gunsmith-lib.md) (`[6.1.0,)`).

## Evidence

- `pack/mods/destiny-x-tacz.pw.toml` (`Destiny-X-TACZ-1.1.0-1.21.1-neoforge.jar`, sha1 `4372f0dde94846d0aec222bd8e4043051e994aac`, CurseForge `1586382` / file `9240603`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/destiny-x-tacz.tsv` (`1` rows).
