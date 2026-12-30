+++
path = "mods/glodium.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Glodium

Glodium (`glodium`, `Glodium-1.21-2.2-neoforge.jar`, `both` sides, MIT, author `GlodBlock`) is a shared utility library required by GlodBlock's AE2 addons ([ex-pattern-provider](ex-pattern-provider.md), [applied-flux](applied-flux.md)). It adds no gameplay items, blocks, entities, configs, mixins, or lang entries.

Required dependencies: `neoforge` `[21.1.1,)`, `minecraft` `[1.21.1,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Runtime content:** `0` items/blocks, `0` mixins, `0` configs, `0` lang keys.

## Technical behaviour

- **Access Transformer (`META-INF/accesstransformer.cfg`):** Widens `net.minecraft.world.item.crafting.RecipeManager.byType(RecipeType)` to `public`.
- **Utility packages (`22` Java files):**
  - `registry.RegistryHandler` — registration helper for blocks, items, components, menus, etc.
  - `network` — `NetworkHandler`, `IMessage`, generic sync packets (`CGenericPacket`, `SGenericPacket`), and action dispatch (`ActionMap`, `IActionHolder`, `ParaSerializer`, `Paras`).
  - `recipe` — `CommonRecipeContext`, `RecipeSearchContext`, and `IngredientStack`.
  - `reflect` — `ReflectKit` and `Moon`.
  - `client.render` — `ColorData` and world block highlighting (`HighlightHandler`, `HighlightRender`).
  - `util` — `GlodUtil`, `GlodClientUtil`, `GlodCodecs`, `HashUtil`.

## Integrations

- **Required by:** [ex-pattern-provider](ex-pattern-provider.md), [applied-flux](applied-flux.md).

## Needs a runtime test

- None (pure library).

## Evidence

- Jar metadata: `Glodium-1.21-2.2-neoforge.jar` (`META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`).
- Decompiled source: `.cache/mod-reference/src/glodium/main/com/glodblock/github/glodium/` (22 files).
