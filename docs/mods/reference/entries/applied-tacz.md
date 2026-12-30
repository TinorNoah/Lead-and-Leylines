+++
path = "mods/applied-tacz.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# AppliedTaCZ

AppliedTaCZ (`appliedtacz`, `AppliedTaCZ-1.21.1-19.1.0.jar`, `both` sides, `GNU GPL 3.0`, author(s) `NJoyShadow`) bridges Applied Energistics 2 ME storage with TaCZ ammo boxes and gun crafting (`12` TSV rows, `216` jar entries, `18` data, `39` assets).

## In this pack

- **Build:** `AppliedTaCZ-1.21.1-19.1.0.jar` (`sha1:041a2a77e4a15f9255b205f9bd01695078b71484`, CurseForge `1511859` / file `9606124`, `side = "both"`, `pack/mods/applied-tacz.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "appliedtacz"`, `version = "19.1.0"`, `displayName = "AppliedTaCZ"`.
- **Declared non-loader dependencies:** `ae2` (required, `[0,)`), `tacz` (required, `[1.2.0,)`).
- **Mixins:** `appliedtacz.mixins.json` (`1` common / `4` client / `0` server).
- **Runtime config:** `config/appliedtacz-server.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| ME Ammo Workbench | `appliedtacz:ammo_workbench` | Obtain: recipe crafting_shapeless×1 [appliedtacz:workbench_upgrade/ammo_workbench/tacz/ammo_workbench]; mined appliedtacz:ammo_workbench |
| ME Attachment Workbench | `appliedtacz:attachment_workbench` | Obtain: recipe crafting_shapeless×4 [appliedtacz:workbench_upgrade/attachment_workbench/ccrp/cdrsimon_sculpture (+3)]; mined appliedtacz:attachment_workbench |
| Extended Ammo Assembly Assembler | `appliedtacz:extended_tacz_assembler_ammo` | Obtain: recipe crafting_shaped×1 [appliedtacz:extended_tacz_assembler_ammo] |
| Extended Attachment Assembler | `appliedtacz:extended_tacz_assembler_attachment` | Obtain: recipe crafting_shaped×1 [appliedtacz:extended_tacz_assembler_attachment] |
| Extended Gun Smith Assembler | `appliedtacz:extended_tacz_assembler_gun` | Obtain: recipe crafting_shaped×1 [appliedtacz:extended_tacz_assembler_gun] |
| ME Gun Smith Table | `appliedtacz:gun_smith_table` | Obtain: recipe crafting_shapeless×6 [appliedtacz:workbench_upgrade/gun_smith_table/ccrp/workbench (+5)]; mined appliedtacz:gun_smith_table |
| TaCZ Molecular Assembler | `appliedtacz:molecular_assembler` | Registered in pack data. |
| Ammo Assembly Assembler | `appliedtacz:tacz_assembler_ammo` | Obtain: recipe crafting_shapeless×1 [appliedtacz:assembler_upgrade/tacz_assembler_ammo/tacz/ammo_workbench]; Used in: 1: appliedtacz:extended_tacz_assembler_ammo |
| Attachment Assembler | `appliedtacz:tacz_assembler_attachment` | Obtain: recipe crafting_shapeless×4 [appliedtacz:assembler_upgrade/tacz_assembler_attachment/ccrp/cdrsimon_sculpture (+3)]; Used in: 1: appliedtacz:extended_tacz_assembler_attachment |
| Gun Smith Assembler | `appliedtacz:tacz_assembler_gun` | Obtain: recipe crafting_shapeless×6 [appliedtacz:assembler_upgrade/tacz_assembler_gun/ccrp/workbench (+5)]; Used in: 1: appliedtacz:extended_tacz_assembler_gun |
| Universal Assembler | `appliedtacz:tacz_assembler_universal` | Registered in pack data. |
| ME TaCZ Pattern Encoding Terminal | `appliedtacz:tacz_pattern_encoding_terminal` | Obtain: recipe crafting_shapeless×1 [appliedtacz:tacz_pattern_encoding_terminal] |

## Integrations

- **Requires:** Applied Energistics 2 and TaCZ (`[1.2.0,)`).

## Evidence

- `pack/mods/applied-tacz.pw.toml` (`AppliedTaCZ-1.21.1-19.1.0.jar`, sha1 `041a2a77e4a15f9255b205f9bd01695078b71484`, CurseForge `1511859` / file `9606124`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/applied-tacz.tsv` (`12` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/appliedtacz-server.toml`.
