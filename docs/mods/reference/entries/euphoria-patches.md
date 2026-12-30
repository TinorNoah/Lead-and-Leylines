+++
path = "mods/euphoria-patches.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Euphoria Patches

Euphoria Patches (`euphoria_patcher`, `EuphoriaPatcher-1.11.8-r5.10.1-neoforge.jar`, `client` side, `MPL-2.0`, author `SpacEagle17`) automatically applies the Euphoria Patches add-on to Complementary shader packs (`0` TSV rows, `1242` jar files, `0` data, `10` assets, `683` decompiled Java files).

## In this pack

- **Build:** `EuphoriaPatcher-1.11.8-r5.10.1-neoforge.jar` (`sha1:7e555724a00d47d7ded9e0dc2a20ef25b0e644e1`, CurseForge `915902` / file `10505930`, `side = "client"`, `pack/mods/euphoria-patches.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "euphoria_patcher"`, `version = "1.11.8-r5.10.1-neoforge"`, `displayName = "Euphoria Patcher"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack_format = 15`.
- **Dependencies:** Requires `neoforge` `[21.0,)`.
- **Mixins (`euphoria_patcher.mixins.json`, `required: false`, plugin `com.euphoriapatches.euphoria_patcher.neoforge.mixin.EuphoriaMixinPlugin`):** `9` common + `19` client = `28` mixins (`0` server).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Applies Euphoria Patches directly to installed Complementary shader packs and exposes its settings inside the Iris shader-pack settings menu.

## Integrations

- **Iris Shaders:** Patches Complementary shader packs loaded by [Iris Shaders](irisshaders.md).
- **Colorwheel Patcher:** [Colorwheel Patcher](colorwheel-patcher.md) declares optional `AFTER` ordering on `euphoria_patcher`.

## Evidence

- `pack/mods/euphoria-patches.pw.toml` (`EuphoriaPatcher-1.11.8-r5.10.1-neoforge.jar`, sha1 `7e555724a00d47d7ded9e0dc2a20ef25b0e644e1`, CurseForge `915902` / `10505930`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `euphoria_patcher.mixins.json`.
