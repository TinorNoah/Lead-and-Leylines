+++
path = "mods/entity-model-features.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Entity Model Features (EMF)

Entity Model Features (`entity_model_features`, `entity_model_features-3.3.17-1.21-neoforge.jar`, `client` side, `LGPL-3.0`, author `Traben`) adds OptiFine-format Custom Entity Model (CEM) support for resource packs (`0` TSV rows, `311` jar files, `0` data, `15` assets, `166` decompiled Java files).

## In this pack

- **Build:** `entity_model_features-3.3.17-1.21-neoforge.jar` (`sha1:bbca9976182ba16331d49017c81d98465b229c41`, CurseForge `844662` / file `10460880`, `side = "client"`, `pack/mods/entity-model-features.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "entity_model_features"`, `version = "3.3.17"`, `displayName = "Entity Model Features"`, `pack_format = 9`, `21`-line access transformer.
- **Dependencies:** Requires `neoforge` `[1,)`, `minecraft` `[1,)`, and `entity_texture_features` `[7.2.0,)` (`side = "CLIENT"`).
- **Mixins (`entity_model_features.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `traben.entity_model_features.mixin.Plugin`):** `70` client mixins (`0` common, `0` server).
- **Pack override (`pack/config/entity_model_features.json`):** Disables `38` entity models via `modelsNamesDisabled` (skeleton, zombie, spider, creeper, enderman, evoker, hoglin, husk, iron golem, piglins, pillager, ravager, stray, vex, vindicator, witch, wither, wither skeleton, zoglin, dragon, drowned, cave spider, plus baby and outer-layer variants) so CEM packs do not break Epic Fight's custom bone rigs (`docs/mods/configs.md:30`). Also keeps `allowedCEM: "ALL"`, `renderModeChoice: "NORMAL"`, `animationLODDistance: 20`, `animationFrameSkipDuringIrisShadowPass: true`, and `doubleChestAnimFix: true`.

## Technical behaviour

- Loads OptiFine-style `.jem`/`.jpm` custom entity models and animations from enabled resource packs and skips overridden model IDs listed in `modelsNamesDisabled`.
- Skips animation frame updates during Iris shadow passes (`animationFrameSkipDuringIrisShadowPass: true`) and scales animation updates beyond `20` blocks (`animationLODDistance: 20`).

## Integrations

- **Entity Texture Features:** Required dependency ([Entity Texture Features](entity-texture-features-fabric.md)).
- **EMF Compat: Core:** Required by [EMF Compat: Core](emf-compat-core.md) (`>= 3.3.2`).
- **Epic Fight:** `38` Epic Fight–animated mobs are listed in `modelsNamesDisabled` (`docs/mods/configs.md:30`).
- **Resource packs driven by EMF:** [Fresh Animations](fresh-animations.md), [Fresh Animations: Extensions](fresh-animations-extensions.md), [Darkest Ages Mobs](darkest-ages-mobs.md), [Darkest Ages Mobs + Fresh Animations](darkest-ages-mobs-fresh-animations.md), and [Boss Refreshed](boss-refreshed.md).

## Evidence

- `pack/mods/entity-model-features.pw.toml` (`entity_model_features-3.3.17-1.21-neoforge.jar`, sha1 `bbca9976182ba16331d49017c81d98465b229c41`, CurseForge `844662` / `10460880`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `entity_model_features.mixins.json`, and `pack/config/entity_model_features.json`.
- `docs/mods/configs.md:30`.
