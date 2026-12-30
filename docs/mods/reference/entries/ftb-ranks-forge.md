+++
path = "mods/ftb-ranks-forge.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# FTB Ranks (NeoForge)

FTB Ranks (`ftbranks`, `ftb-ranks-neoforge-2101.1.5.jar`, `both` sides, All Rights Reserved, author `FTB Team`) manages player ranks and permission nodes (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `ftb-ranks-neoforge-2101.1.5.jar` (`sha1:04fc76654d3818e658e35b597a056265b09920c2`, CurseForge `314905` / file `8878560`, `side = "both"`, `displayTest = "IGNORE_SERVER_VERSION"`, `pack/mods/ftb-ranks-forge.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.6,)`, `AFTER`), and [FTB Library](ftb-library-forge.md) (`ftblibrary` `[2101.1.12,)`, `AFTER`, declared `side = "CLIENT"` in TOML).
- **Mixins (`ftbranks-common.mixins.json`, `1` common, `0` client, `0` server):** `CommandsMixin`.
- **Pack overrides:** None. Per-world runtime files are generated under `serverconfig/ftbranks/` (`ranks.snbt`, `players.snbt`, `README.txt`).

## Technical behaviour

- **Commands (`FTBRanksCommands.java`):** `/ftbranks {refresh_readme, list_all_ranks, create, delete, add, remove, list_ranks_of, list_players_with, node {add, remove, list}, condition, show_rank}`.
- **Metadata note:** `pack.mcmeta` declares `pack_format = 15`.

## Integrations

- **Required:** `architectury` and [FTB Library](ftb-library-forge.md).
- **Consumers:** Optional permission provider for [FTB Essentials](ftb-essentials.md).

## Evidence

- `pack/mods/ftb-ranks-forge.pw.toml` (`ftb-ranks-neoforge-2101.1.5.jar`, sha1 `04fc76654d3818e658e35b597a056265b09920c2`, CurseForge `314905` / `8878560`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `FTBRanksCommands.java`.
