+++
path = "mods/ametrin.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Ametrin API

Ametrin API (`ametrin`, `ametrin-1.21.1-1.2.3.jar`, `both` sides, MIT, author `Ametrin Studios (Barion)`) is a shared helper library required by [block-variants](block-variants.md) and [block-variants-bwg](block-variants-bwg.md). It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.1.265,)`, `minecraft` `[1.21.1,1.21.2)`. Uses access transformer `ametrin.base.cfg`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixin (`ametrin.mixins.json`, 1 common, 0 client):** `MixinBlockBehaviorProperties` implements `IMixinBlockBehaviorProperties` on `BlockBehaviour.Properties`, adding `.copy()` plus setters for `offsetFunction`, `requiredFeatures`, `drops`, and `lootTableSupplier`.
- **Lang:** 0 keys.

## Integrations

- **Downstream consumers:** [block-variants](block-variants.md) and [block-variants-bwg](block-variants-bwg.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `ametrin-1.21.1-1.2.3.jar` (`META-INF/neoforge.mods.toml`, `ametrin.mixins.json`, `ametrin.base.cfg`).
- Decompiled source: `.cache/mod-reference/src/ametrin/main/com/ametrinstudios/ametrin/mixin/MixinBlockBehaviorProperties.java`.
