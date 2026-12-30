+++
path = "mods/cerbons-api.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# CERBON's API [Forge | Fabric | NeoForge]

CERBON's API (`cerbons_api`, `CerbonsAPI-NeoForge-1.21-1.3.0.jar`, `both` sides, GNU LGPL 3.0, author `CerbonXD`) is a shared library required by [bosses-of-mass-destruction-forge](bosses-of-mass-destruction-forge.md), providing multipart-entity hitbox/collision/rendering utilities and common helpers. It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.0,)`, `minecraft` `[1.21,1.22)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`cerbons_api-common.mixins.json`, 6 common + 2 client; `cerbons_api.mixins.json` is empty):**
  - Multipart entity collision & projectiles: `multipart_entities.AABBMixin` (`AABB`), `EntityMixin` (`Entity`), `InvokerArrayVoxelShape` (`ArrayVoxelShape`), `ProjectileMixin` (`Projectile`), `ShapesMixin` (`Shapes`), `VoxelShapeMixin` (`VoxelShape`).
  - Client: `multipart_entities.client.EntityRenderDispatcherMixin` (`EntityRenderDispatcher`), `multipart_entities.client.MultiplayerGameModeMixin` (`MultiPlayerGameMode`).
- **Lang:** 0 keys.

## Integrations

- **Downstream consumer:** [bosses-of-mass-destruction-forge](bosses-of-mass-destruction-forge.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `CerbonsAPI-NeoForge-1.21-1.3.0.jar` (`META-INF/neoforge.mods.toml`, `cerbons_api-common.mixins.json`, `cerbons_api.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/cerbons-api/main/com/cerbon/cerbons_api/mixin/` (all 8 mixin target classes verified).
