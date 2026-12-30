+++
path = "mods/dimstorage.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# DimStorage

DimStorage (`dimstorage`, `DimStorage-1.21.1-9.1.1.jar`, `both` sides, `GNU AGPLv3`, author `Edivad99`) adds frequency-linked dimensional chests, tanks, and tablets with owner and lock controls (`6` TSV rows, `149` jar files, `20` data, `31` assets, `87` decompiled Java files).

## In this pack

- **Build:** `DimStorage-1.21.1-9.1.1.jar` (`sha1:b2b89b7ce8f44c957935e26399cbdafc186b6b9b`, CurseForge `353882` / file `7333077`, `side = "both"`, `pack/mods/dimstorage.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "dimstorage"`, `version = "9.1.1"`, `displayName = "DimStorage"`, `1`-line access transformer, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.1,)`, `minecraft` `[1.21.1,1.22)`, and [EdivadLib](edivadlib.md).
- **Pack overrides / runtime config:** None under `pack/`; runtime `config/dimstorage-server.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Dimensional Core | `dimstorage:dim_core` | Obtain: recipe crafting_shaped×1 [dimstorage:dim_core]; Used in: 1: dimstorage:solid_dim_core |
| Dimensional Wall | `dimstorage:dim_wall` | Obtain: recipe crafting_shaped×1 [dimstorage:dim_wall]; Used in: 2: dimstorage:dimensional_chest, dimstorage:dimensional_tank |
| Dimensional Chest | `dimstorage:dimensional_chest` | Obtain: recipe crafting_shaped×1 [dimstorage:dimensional_chest]; mined dimstorage:dimensional_chest |
| Dimensional Tablet | `dimstorage:dimensional_tablet` | Obtain: recipe crafting_shaped×1 [dimstorage:dimensional_tablet] |
| Dimensional Tank | `dimstorage:dimensional_tank` | Obtain: recipe crafting_shaped×1 [dimstorage:dimensional_tank]; mined dimstorage:dimensional_tank |
| Solid Dimensional Core | `dimstorage:solid_dim_core` | Obtain: recipe crafting_shaped×1 [dimstorage:solid_dim_core]; Used in: 3: dimstorage:dimensional_chest, dimstorage:dimensional_tablet (+1) |

## Integrations

- **Required library:** [EdivadLib](edivadlib.md).

## Evidence

- `pack/mods/dimstorage.pw.toml` (`DimStorage-1.21.1-9.1.1.jar`, sha1 `b2b89b7ce8f44c957935e26399cbdafc186b6b9b`, CurseForge `353882` / file `7333077`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `docs/mods/reference/data/dimstorage.tsv` (`6` rows).
