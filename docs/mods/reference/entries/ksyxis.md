+++
path = "mods/ksyxis.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Ksyxis

Ksyxis (`ksyxis`, `Ksyxis-1.4.6.jar`, `both` sides, `MIT`, author `VidTu`, credits `Fhilips613, baturax`) speeds up world loading by skipping unnecessary spawn-chunk preparation and unloading unused spawn chunks (`0` TSV rows, `0` data files, `10` asset files, `13` decompiled Java files).

## In this pack

- **Build:** `Ksyxis-1.4.6.jar` (`sha1:6de6271329e0c83e3ccc0512a0d3cfcc3e790d3f`, CurseForge `537533` / file `9102078`, `side = "both"`, `pack/mods/ksyxis.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, `pack.mcmeta`):** `modId = "ksyxis"`, `version = "1.4.6"`, `displayName = "Ksyxis"`, `pack_format = 1`. Ships both NeoForge and legacy Forge manifests (`displayTest = "IGNORE_ALL_VERSION"` in `mods.toml`).
- **Mixins (`ksyxis.mixins.json`, plugin `ru.vidtu.ksyxis.platform.KPlugin`):** `6` common (`EntityMixin`, `LevelMixin`, `MinecraftServerMixin`, `PrepareSpawnTaskPreparingMixin`, `PrepareSpawnTaskReadyMixin`, `ServerLevelMixin`) + `1` client (`MinecraftMixin`) = `7` mixins (`0` server).
- **Pack overrides / runtime config:** None shipped under `pack/` and no runtime config file generated.

## Technical behaviour

- Hooks server startup and spawn-preparation tasks (`MinecraftServerMixin`, `PrepareSpawnTaskPreparingMixin`, `PrepareSpawnTaskReadyMixin`, `ServerLevelMixin`) to avoid forcing unused spawn chunks to load during world entry (`docs/mods/performance.md:51`).

## Evidence

- `pack/mods/ksyxis.pw.toml` (`Ksyxis-1.4.6.jar`, sha1 `6de6271329e0c83e3ccc0512a0d3cfcc3e790d3f`, CurseForge `537533` / `9102078`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, `pack.mcmeta`, and `ksyxis.mixins.json`.
- Pack note in `docs/mods/performance.md:51`.
