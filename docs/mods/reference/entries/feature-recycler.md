+++
path = "mods/feature-recycler.pw.toml"
kind = "fix"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Feature Recycler

Feature Recycler (`featurerecycler`, `Feature-Recycler-neoforge-2.0.0.jar`, `both` sides, All Rights Reserved, author `Corgi Taco`, credits `Joseph T. McQuigg`) replaces vanilla's `FeatureSorter.buildFeaturesPerStep` to resolve `IllegalStateException: Feature order cycle found` crashes caused by conflicting placed-feature orders across biome mods — specifically [terralith](terralith.md) and [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md) in this pack. It is **not** a general worldgen performance cache. It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.1,)`, `minecraft` `[1.21.1,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Role (`docs/mods/worldgen.md:56,75`, `docs/mods/configs.md:34,47`):** Required while [terralith](terralith.md) and [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md) are both installed.
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixin (`featurerecycler-common.mixins.json`, 1 common, 0 client):**
  - `FeatureSorterMixin` (`priority = 1`) injects at `@At("HEAD")` of `FeatureSorter.buildFeaturesPerStep(List, Function, boolean)` and unconditionally replaces its return value with `FeatureRecycler.recycle(...)`.
- **Sorting algorithm (`FeatureRecycler.java`):** Collects every biome's `PlacedFeature` list per `GenerationStep.Decoration` stage into a `Reference2ObjectLinkedOpenHashMap` and resorts conflicting pairs to respect earlier ordering rules rather than crashing.
- **Lang:** 0 keys.

## Integrations

- **Fixes cycle between:** [terralith](terralith.md) and [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Feature-Recycler-neoforge-2.0.0.jar` (`META-INF/neoforge.mods.toml`, `featurerecycler-common.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/feature-recycler/main/dev/corgitaco/featurerecycler/` (`FeatureRecycler.java`, `mixin/FeatureSorterMixin.java`, `neoforge/FeatureRecyclerNeoForge.java`).
