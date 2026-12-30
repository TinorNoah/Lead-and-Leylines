+++
path = "mods/cloth-config.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Cloth Config API (Fabric/Forge/NeoForge)

Cloth Config API (`cloth_config`, `cloth-config-15.0.166-neoforge.jar`, `both` sides, `GNU LGPLv3`, author `shedaniel`) provides an in-game configuration-screen API used by many mods (`0` TSV rows, `0` data files, `26` asset files, `51` lang keys, `332` decompiled source files).

## In this pack

- **Build:** `cloth-config-15.0.166-neoforge.jar` (`sha1:f884a24fd4ff2f6ad94bc6524e5a03611f4eeb28`, CurseForge `348521` / file `10271212`, `side = "both"`, `pack/mods/cloth-config.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "cloth_config"`, `version = "15.0.166"`, `pack_format = 4` (`"Mod resources"`), `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.0.110-beta,)`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `Font.renderText`, `Button.onPress`, and `KeyMapping.key`.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- **Doc drift (`docs/mods/performance.md:47`):** Still lists `cloth-config-15.0.140-neoforge.jar`; the pack installs `15.0.166`.

## Integrations

- **Used by:** [BetterF3](betterf3.md), `moreculling`, `asyncparticles`, and other mods providing Cloth Config screens.

## Evidence

- `pack/mods/cloth-config.pw.toml` (`cloth-config-15.0.166-neoforge.jar`, sha1 `f884a24fd4ff2f6ad94bc6524e5a03611f4eeb28`, CurseForge `348521` / `10271212`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `META-INF/accesstransformer.cfg`.
