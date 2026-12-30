+++
path = "mods/create-tfmg-x-sbw.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# TFMG Aircraft Fuel

TFMG Aircraft Fuel (`tfmg_aircraft_fuel`, `tfmg_aircraft_fuel-1.0.0.jar`, `both` sides, `MIT`) bridges The Factory Must Grow fuels to Superb Warfare aircraft/vehicle energy storage and HUD overlays (`1` TSV rows, `62` jar entries, `4` data, `11` assets).

## In this pack

- **Build:** `tfmg_aircraft_fuel-1.0.0.jar` (`sha1:284efd0ffe9e0e32c4a06fc9d4824bb91718c4f4`, CurseForge `1761733` / file `9300384`, `side = "both"`, `pack/mods/create-tfmg-x-sbw.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "tfmg_aircraft_fuel"`, `version = "1.0.0"`, `displayName = "TFMG Aircraft Fuel"`.
- **Declared non-loader dependencies:** `tfmg` (required, `[1.2.0,)`), `superbwarfare` (required, `[0.8.9,)`).
- **Mixins:** `tfmg_aircraft_fuel.mixins.json` (`2` common / `1` client / `0` server).

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| Fuel Dispenser | `tfmg_aircraft_fuel:fuel_dispenser` | Obtain: recipe crafting_shaped×1 [tfmg_aircraft_fuel:fuel_dispenser]; mined tfmg_aircraft_fuel:fuel_dispenser |

## Integrations

- **Requires:** Create: The Factory Must Grow (`tfmg`) and Superb Warfare (`superbwarfare`).

## Evidence

- `pack/mods/create-tfmg-x-sbw.pw.toml` (`tfmg_aircraft_fuel-1.0.0.jar`, sha1 `284efd0ffe9e0e32c4a06fc9d4824bb91718c4f4`, CurseForge `1761733` / file `9300384`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/create-tfmg-x-sbw.tsv` (`1` rows).
