+++
path = "mods/mekanistic-routers.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Mekanistic Routers

Mekanistic Routers (`mekanisticrouters`, `mekanisticrouters-1.2.0.jar`, `both` sides, `MIT`, author(s) `Matyrobbrt`) adds Mekanism chemical modules and upgrades for Modular Routers (`4` TSV rows, `73` jar entries, `10` data, `9` assets).

## In this pack

- **Build:** `mekanisticrouters-1.2.0.jar` (`sha1:a3506c0c37f92a390f021affa752cf55cc0a0b12`, CurseForge `1148201` / file `7511369`, `side = "both"`, `pack/mods/mekanistic-routers.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "mekanisticrouters"`, `version = "1.2.0"`, `displayName = "Mekanistic Routers"`.
- **Declared non-loader dependencies:** `modularrouters` (required, `[13.2.4,)`).
- **Mixins:** `mekanisticrouters.mixins.json` (`1` common / `0` client / `0` server).
- **Runtime config:** `config/mekanisticrouters-server.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Chemical Module Mk1 | `mekanisticrouters:chemical_module_mk1` | Obtain: recipe crafting_shaped×1 [mekanisticrouters:chemical_module_mk1]; Used in: 2: mekanisticrouters:chemical_module_mk2, mekanisticrouters:chemical_module_mk2_x4 |
| Chemical Module Mk2 | `mekanisticrouters:chemical_module_mk2` | Obtain: recipe crafting_shapeless×2 [mekanisticrouters:chemical_module_mk2 (+1)]; Used in: 1: mekanisticrouters:chemical_refill_module |
| Chemical Refill Module | `mekanisticrouters:chemical_refill_module` | Obtain: recipe crafting_shaped×1 [mekanisticrouters:chemical_refill_module] |
| Chemical Transfer Upgrade | `mekanisticrouters:chemical_upgrade` | Obtain: recipe crafting_shaped×1 [mekanisticrouters:chemical_upgrade] |

## Integrations

- **Requires:** [Modular Routers](modular-routers.md).

## Evidence

- `pack/mods/mekanistic-routers.pw.toml` (`mekanisticrouters-1.2.0.jar`, sha1 `a3506c0c37f92a390f021affa752cf55cc0a0b12`, CurseForge `1148201` / file `7511369`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/mekanistic-routers.tsv` (`4` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/mekanisticrouters-server.toml`.
