+++
path = "mods/netherite-tweaks.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Netherite Tweaks & Fixes

Netherite Tweaks & Fixes (`netherite_tweaks_luna`, `netherite_tweaks_luna-1.2.3-neoforge-1.21.1.jar`, `both` sides, `CC BY-SA 4.0`, author `lunakibby`) fixes Nether ore generation so ancient debris spawns correctly across modded Nether biomes (`0` TSV rows, `62` jar files, `24` data, `2` assets, `27` decompiled Java files).

## In this pack

- **Build:** `netherite_tweaks_luna-1.2.3-neoforge-1.21.1.jar` (`sha1:9fe65ea45874153be43c8c63b583cec12a8e9b62`, CurseForge `1239001` / file `9286842`, `side = "both"`, `pack/mods/netherite-tweaks.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "netherite_tweaks_luna"`, `version = "1.2.3"`, `displayName = "Netherite Tweaks"`, `pack_format = 48`, `2`-line access transformer, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.1.232,)` (`AFTER`) and `minecraft` `[1.21.1]` (`AFTER`).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Applies `24` bundled data files and lightweight Java hooks to repair Nether ore/ancient-debris placement in modded Nether biomes.

## Evidence

- `pack/mods/netherite-tweaks.pw.toml` (`netherite_tweaks_luna-1.2.3-neoforge-1.21.1.jar`, sha1 `9fe65ea45874153be43c8c63b583cec12a8e9b62`, CurseForge `1239001` / `9286842`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `pack.mcmeta`.
