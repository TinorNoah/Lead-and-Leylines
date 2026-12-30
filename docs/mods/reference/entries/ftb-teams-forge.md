+++
path = "mods/ftb-teams-forge.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# FTB Teams (NeoForge)

FTB Teams (`ftbteams`, `ftb-teams-neoforge-2101.1.12.jar`, `both` sides, All Rights Reserved, author `FTB Team`) adds player parties and teams used for shared quests and land claims (`0` TSV rows, `112` lang keys, `0` mixins).

## In this pack

- **Build:** `ftb-teams-neoforge-2101.1.12.jar` (`sha1:9c831fbbbccf2178827c3ccf278b2f2a0ce57306`, CurseForge `404468` / file `9434081`, `side = "both"`, `pack/mods/ftb-teams-forge.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.8,)`, `AFTER`), and [FTB Library](ftb-library-forge.md) (`ftblibrary` `[2101.1.37,)`, `AFTER`).
- **Mixins / overrides:** None.
- **Runtime config (`ftbteams-server.snbt`):** `limited_lives = 0` (disabled), `max_party_size = 0` (unlimited).

## Technical behaviour

- **Commands (`FTBTeamsCommands.java`):** `/ftbteams` including party subcommands (`create`, `join`, `decline`, and team management).
- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 6`.

## Integrations

- **Required:** `architectury` and [FTB Library](ftb-library-forge.md).
- **Consumers:** Required by [FTB Chunks](ftb-chunks-forge.md) and [FTB Quests](ftb-quests-forge.md).

## Evidence

- `pack/mods/ftb-teams-forge.pw.toml` (`ftb-teams-neoforge-2101.1.12.jar`, sha1 `9c831fbbbccf2178827c3ccf278b2f2a0ce57306`, CurseForge `404468` / `9434081`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `FTBTeamsCommands.java`.
- Runtime config: `ftbteams-server.snbt`.
