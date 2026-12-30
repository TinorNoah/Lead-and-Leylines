+++
path = "mods/ftb-filter-system.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# FTB Filter System

FTB Filter System (`ftbfiltersystem`, `ftb-filter-system-neoforge-21.1.5.jar`, `both` sides, All Rights Reserved, author `FTB Team`) adds a configurable item filtering system and GUI (`1` TSV row, `68` lang keys, `0` configs, `0` mixins).

## In this pack

- **Build:** `ftb-filter-system-neoforge-21.1.5.jar` (`sha1:77181915b5850f6e6685f4a3145b0dce84e01f73`, CurseForge `943925` / file `9698388`, `side = "both"`, `pack/mods/ftb-filter-system.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.11,)`, `AFTER`), and [FTB Library](ftb-library-forge.md) (`ftblibrary` `[2101.1.40,)`, `AFTER`). Optional: `jei` (`[19.5.0.40,)`, `AFTER`), `ftbxmodcompat` (`[21.1.7,)`).
- **Mixins:** `ftbfiltersystem-common.mixins.json` is empty (`0` mixins).
- **Pack overrides / configs:** None.

## Resources, machines and logistics

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Smart Filter | `ftbfiltersystem:smart_filter` | `crafting_shaped` ×1 (`ftbfiltersystem:smart_filter`) |

## Technical behaviour

- **Commands (`FilterSystemCommands.java`):** `/ftbfiltersystem {parse, get_filter [pretty], set_filter, try_match, dump_components [all], cache clear}`.
- **Metadata & doc drift:** `pack.mcmeta` ships template `"Example Mod"` (`pack_format = 15`). `docs/mods/utility.md:83` still lists `21.1.4`; the pack installs `21.1.5`.

## Integrations

- **Required:** `architectury`, [FTB Library](ftb-library-forge.md).
- **Optional:** `jei`, `ftbxmodcompat`.

## Evidence

- `pack/mods/ftb-filter-system.pw.toml` (`ftb-filter-system-neoforge-21.1.5.jar`, sha1 `77181915b5850f6e6685f4a3145b0dce84e01f73`, CurseForge `943925` / `9698388`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `FilterSystemCommands.java`.
- Runtime inventory: `docs/mods/reference/data/ftb-filter-system.tsv` (`1` item).
