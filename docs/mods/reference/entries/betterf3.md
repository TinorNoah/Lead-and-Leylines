+++
path = "mods/betterf3.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# BetterF3

BetterF3 (`betterf3`, `BetterF3-11.0.3-NeoForge-1.21.1.jar`, `client` only, MIT License, authors `TreyRuffy and cominixo`) replaces the vanilla F3 debug overlay with a customizable, color-coded HUD (`0` TSV rows, `0` data files, `109` asset files, `231` lang keys including `37` tooltip/description/message/advancement keys, `46` decompiled source files).

## In this pack

- **Build:** `BetterF3-11.0.3-NeoForge-1.21.1.jar` (`sha1:8fa17df26d3650416bc124be7a264bc1566a3b26`, CurseForge `401648` / file `5873258`, `side = "client"`, `pack/mods/betterf3.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "betterf3"`, `version = "11.0.3"`, `pack_format = 15` (`"BetterF3 resources"`).
- **Dependencies:** Declares `minecraft` (`[1.21,)`, `BOTH`) and `cloth_config` (`[15.0.0,)`) using legacy Forge `mandatory = true` syntax.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `ClientChunkCache$Storage`, `DebugScreenOverlay` (`AllocationRateCalculator`, `renderFpsCharts`, `HEIGHTMAP_NAMES`, `renderProfilerChart`), and `LevelRenderer` (`renderedEntities`, `level`, `viewArea`, `lastViewDistance`).
- **Mixins (`0` common, `10` client, `0` server across `2` configs, `JAVA_17`):**
  - `betterf3.mixins.json`: `DebugMixin`, `KeyboardMixin`, `autof3.DebugOptionMixin`, `bossbar.BossbarMixin`, `chunk.ChunkBuilderMixin`, `chunk.ClientChunkManagerMixin`, `chunk.ClientChunkMapMixin`, `debugcrosshair.DebugCrosshairMixin`, `scoreboard.ScoreboardMixin`.
  - `betterf3.neoforge.mixins.json`: `NeoForgeDebugMixin`.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file present in the scanned instance.

## Technical behaviour

- Uses legacy Forge `mandatory = true` dependency entries in `META-INF/neoforge.mods.toml` rather than NeoForge `type = "required"`.

## Integrations

- **Required:** `cloth_config` (`[15.0.0,)`).

## Evidence

- `pack/mods/betterf3.pw.toml` (`BetterF3-11.0.3-NeoForge-1.21.1.jar`, sha1 `8fa17df26d3650416bc124be7a264bc1566a3b26`, CurseForge `401648` / `5873258`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/accesstransformer.cfg`, `betterf3.mixins.json`, and `betterf3.neoforge.mixins.json`.
