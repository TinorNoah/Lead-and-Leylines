+++
path = "mods/fusion-connected-textures.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Fusion (Connected Textures)

Fusion (`fusion`, `fusion-1.3.18-neoforge-mc1.21.1.jar`, `client` side, `All rights reserved`, author `SuperMartijn642`) enables resource packs to define connected textures, custom model types, and item/block rendering extensions (`0` TSV rows, `0` data files, `5` asset files, `303` decompiled Java files).

## In this pack

- **Build:** `fusion-1.3.18-neoforge-mc1.21.1.jar` (`sha1:ffe20b476d65a70361e31f7a7972c395f9adfd3c`, CurseForge `854949` / file `10397252`, `side = "client"`, `pack/mods/fusion-connected-textures.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "fusion"`, `version = "1.3.18"`, `displayName = "Fusion"`, `94`-line access transformer.
- **Dependencies:** Requires `neoforge` `[21.0.78-beta,)` and `minecraft` `[1.21,1.21.2)`.
- **Mixins (`fusion.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.supermartijn642.fusion.mixin.FusionMixinPlugin`):** `33` client mixins (`0` common, `0` server).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Extends Minecraft's client model baking and texture pipeline to read `fusion` metadata and custom model/texture definitions from enabled resource packs.
- `docs/audit/jfr-reload-profile.md:58` measures `FusionBlockModelData.containsFusionModelsOrTextures` at `~1.2%` (`~1.6 s`) of model-bake reload samples.

## Integrations

- **Required by:** [Fusion 3D Items](fusion-3d-items.md) and [Fusion Connected Glass](fusion-connected-glass.md) (both declare `fusion.min_version = "1.2.11"`).

## Evidence

- `pack/mods/fusion-connected-textures.pw.toml` (`fusion-1.3.18-neoforge-mc1.21.1.jar`, sha1 `ffe20b476d65a70361e31f7a7972c395f9adfd3c`, CurseForge `854949` / `10397252`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `fusion.mixins.json`, and `docs/audit/jfr-reload-profile.md:58`.
