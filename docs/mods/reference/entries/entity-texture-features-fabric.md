+++
path = "mods/entity-texture-features-fabric.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Entity Texture Features (ETF)

Entity Texture Features (`entity_texture_features`, `entity_texture_features-7.2.11-1.21-neoforge.jar`, `client` side, `LGPL-3.0`, author `Traben`) adds OptiFine-compatible random, custom, emissive, and blinking entity texture support (`0` TSV rows, `302` jar files, `0` data, `30` assets, `199` decompiled Java files).

## In this pack

- **Build:** `entity_texture_features-7.2.11-1.21-neoforge.jar` (`sha1:15d53d4f525d06661f62f1070c7b7d9d0b14b63c`, CurseForge `568563` / file `10460477`, `side = "client"`, `pack/mods/entity-texture-features-fabric.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "entity_texture_features"`, `version = "7.2.11"`, `displayName = "Entity Texture Features"`, `pack_format = 9`, `21`-line access transformer.
- **Dependencies:** Requires `minecraft` `[1,)` (`side = "CLIENT"`).
- **Mixins (`entity_texture_features.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `traben.entity_texture_features.mixin.Plugin`):** `63` client mixins (`0` common, `0` server).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Reads resource-pack entity texture rules (random/custom properties, emissive overlays, blinking frames, and player-skin extensions) without requiring OptiFine.

## Integrations

- **Required by:** [Entity Model Features](entity-model-features.md) (`>= 7.2.0`), powering the pack's Fresh Animations, Darkest Ages Mobs, and Boss Refreshed resource packs.

## Evidence

- `pack/mods/entity-texture-features-fabric.pw.toml` (`entity_texture_features-7.2.11-1.21-neoforge.jar`, sha1 `15d53d4f525d06661f62f1070c7b7d9d0b14b63c`, CurseForge `568563` / `10460477`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `entity_texture_features.mixins.json`.
