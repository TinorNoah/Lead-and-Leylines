+++
path = "mods/colorwheel-patcher.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Colorwheel Patcher

Colorwheel Patcher (`colorwheel_patcher`, `colorwheel_patcher-neoforge-1.0.5+mc1.21.1.jar`, `client` side, `ARR`, author `djefrey`) automatically patches supported shader packs for compatibility with Colorwheel (`0` TSV rows, `21` jar files, `0` data, `0` assets, `8` decompiled Java files).

## In this pack

- **Build:** `colorwheel_patcher-neoforge-1.0.5+mc1.21.1.jar` (`sha1:0e63780e5b8af294bf58609ac866b9866ab9537b`, CurseForge `1285475` / file `7924942`, `side = "client"`, `pack/mods/colorwheel-patcher.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "colorwheel_patcher"`, `version = "1.0.5+mc1.21.1"`, `displayName = "Colorwheel Patcher"`.
- **Dependencies:** Requires `neoforge` `[21.1,)` and `minecraft` `[1.21.1,)`; optional `AFTER` dependency on `euphoria_patcher` `[0,)`.
- **Mixins (`colorwheel_patcher.mixins.json`):** Empty (`0` common, `0` client, `0` server).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Runs pure-Java shader patching (`ClrwlPatcherNeoForge`, `ClrwlPatcher`, `ClrwlConfig`, `ProcessedConfig`, `ZipUtils`, `FileUtils`, `Version`) rather than injecting mixins.

## Integrations

- **Colorwheel:** Companion shader autopatcher for [Colorwheel](colorwheel.md), ordered `AFTER` Euphoria Patches (`euphoria_patcher`).

## Evidence

- `pack/mods/colorwheel-patcher.pw.toml` (`colorwheel_patcher-neoforge-1.0.5+mc1.21.1.jar`, sha1 `0e63780e5b8af294bf58609ac866b9866ab9537b`, CurseForge `1285475` / `7924942`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `colorwheel_patcher.mixins.json`, and decompiled class listing under `.cache/mod-reference/src/colorwheel-patcher/main/`.
