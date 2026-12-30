+++
path = "mods/durability-tooltip.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Durability Tooltip

Durability Tooltip (`durabilitytooltip`, `durabilitytooltip-1.3.0-neoforge-mc1.21.jar`, `client` only, All rights reserved, author `SuperMartijn642`) adds item durability lines to tool and armor tooltips (`0` TSV rows, `0` data files, `11` asset files, `13` lang keys, `5` decompiled source files).

## In this pack

- **Build:** `durabilitytooltip-1.3.0-neoforge-mc1.21.jar` (`sha1:644af9d8680426737f7110c8335fa28bfc5a5f16`, CurseForge `511040` / file `10511156`, `side = "client"`, `pack/mods/durability-tooltip.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "durabilitytooltip"`, `version = "1.3.0"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.0.78-beta,)`, `BOTH`), `minecraft` (`[1.21,1.21.11)`, `BOTH`), and `supermartijn642configlib` (`[1.1.6,)`, `BOTH`).
- **Access transformer / mixins:** Both `META-INF/accesstransformer.cfg` and `durabilitytooltip.mixins.json` (`JAVA_17`, `defaultRequire = 1`) are declared in `neoforge.mods.toml` but empty (`0` entries).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/durabilitytooltip-common.toml`, `[Client]`):** `tooltipStyle = "NUMBERS"`, `showTooltipHint = true`, `addEmptyLine = false`, `tooltipColorStyle = "VARYING"`, `baseTooltipColor = "GRAY"`, `onlyVanillaTools = false`, `showWhenFull = true`, `showWhenBroken = true`, `replaceAdvancedTooltip = false`, `blackListedMods = "tconstruct,supplementaries"`.

## Technical behaviour

- **Doc drift (`docs/mods/utility.md:62`):** Still lists `durabilitytooltip-1.2.0-neoforge-mc1.21.jar`; the pack installs `1.3.0`.

## Integrations

- **Required:** `supermartijn642configlib` (`[1.1.6,)`).

## Evidence

- `pack/mods/durability-tooltip.pw.toml` (`durabilitytooltip-1.3.0-neoforge-mc1.21.jar`, sha1 `644af9d8680426737f7110c8335fa28bfc5a5f16`, CurseForge `511040` / `10511156`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, and `durabilitytooltip.mixins.json`.
- Runtime `config/durabilitytooltip-common.toml`.
