+++
path = "mods/deimos-fabric-forge-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Deimos Lib

Deimos Lib (`deimos`, `deimos-1.21.1-neoforge-2.9.jar`, `both` sides, MIT, author `Mars`) is a configuration and runtime recipe-generation library used in this pack by [laser-bridges-doors](laser-bridges-doors.md). It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[4,)`, `minecraft` `[1.21, 1.22)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixin (`deimos.mixins.json`, 1 common; `deimos.neoforge.mixins.json` is empty):**
  - `RecipeManagerMixin` (`priority = 1050`) injects at `@At("HEAD")` of `RecipeManager.apply*`, inserting any non-null JSON recipes from `DeimosRecipeGenerator.RECIPES` under `deimos:deimosgeneratedcrafting<index>`.
- **Lang:** 0 keys.

## Integrations

- **Downstream consumer:** [laser-bridges-doors](laser-bridges-doors.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `deimos-1.21.1-neoforge-2.9.jar` (`META-INF/neoforge.mods.toml`, `deimos.mixins.json`, `deimos.neoforge.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/deimos-fabric-forge-neoforge/main/com/mars/deimos/mixin/RecipeManagerMixin.java`.
