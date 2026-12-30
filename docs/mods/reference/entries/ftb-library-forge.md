+++
path = "mods/ftb-library-forge.pw.toml"
kind = "library"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# FTB Library (NeoForge)

FTB Library (`ftblibrary`, `ftb-library-neoforge-2101.1.41.jar`, `both` sides, All Rights Reserved, author `FTB Team`) is the shared UI, config, and math library required by the FTB mod suite (`1` TSV row, `114` lang keys).

## In this pack

- **Build:** `ftb-library-neoforge-2101.1.41.jar` (`sha1:74f01c5288fa370996e18260597b46ec58bc4c55`, CurseForge `404465` / file `10116940`, `side = "both"`, `pack/mods/ftb-library-forge.pw.toml`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `META-INF/jars/webp-0.2.0.jar` (`org.glavo:webp` `0.2.0`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), and `architectury` (`[13.0.11,)`, `AFTER`). Optional: `ftbxmodcompat` (`[21.1.14,)`, `BEFORE`).
- **Mixins (`ftblibrary-common.mixins.json`, `4` common, `5` client, `0` server):**
  - Common: `CompoundContainerMixin`, `ItemMixin`, `ResourceLocationMixin`, `TextColorMixin`.
  - Client: `MultilineTextFieldAccess`, `SpriteSourceListAccess`, `TextureAtlasAccess`, `TextureAtlasMixin`, `TextureManagerAccess`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`ftblibrary-client.snbt`):** `sidebar.enabled = true`, `position = "top_left"`, `13` sidebar buttons enabled (`ftbchunks`, `ftbessentials`, `ftbteams`, `ftbquests`, `ftbultimine`, `createultimine`, and `ftblibrary` toggles/config). Tooltips show mod name for entity/fluid/image (`true`) and omit it for item (`false`).

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| FTB Icon | `ftblibrary:icon_item` | Internal UI icon item; no recipe, loot, or trade |

## Technical behaviour

- **Commands (`FTBLibraryCommands.java`):** `/ftblibrary {gamemode, rain, day, night, nbtedit {block, entity, player, item}, clientconfig, serverconfig, test_screen, test_layout_screen}`.
- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 8`.

## Integrations

- **Required:** `architectury`. Optional: `ftbxmodcompat`.
- **Consumers:** [FTB Chunks](ftb-chunks-forge.md), [FTB Essentials](ftb-essentials.md), [FTB Filter System](ftb-filter-system.md), [FTB Quests](ftb-quests-forge.md), [FTB Ranks](ftb-ranks-forge.md), and [FTB Teams](ftb-teams-forge.md).
- **Pack patch ([Leylines Patches](leylines-patches.md)):** `FtbChunksClaimChecker.java` imports `dev.ftb.mods.ftblibrary.math.ChunkDimPos`.

## Evidence

- `pack/mods/ftb-library-forge.pw.toml` (`ftb-library-neoforge-2101.1.41.jar`, sha1 `74f01c5288fa370996e18260597b46ec58bc4c55`, CurseForge `404465` / `10116940`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and decompiled `FTBLibraryCommands.java`.
- Runtime config: `ftblibrary-client.snbt`.
- Runtime inventory: `docs/mods/reference/data/ftb-library-forge.tsv` (`1` item).
