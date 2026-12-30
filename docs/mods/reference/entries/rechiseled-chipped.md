+++
path = "mods/rechiseled-chipped.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Rechiseled: Chipped

Rechiseled: Chipped (`rechiseled_chipped`, `rechiseled_chipped-2.0-1.21.1.jar`, `both` sides, All Rights Reserved, author `iwolfking`) registers [chipped](chipped.md)'s block palettes into [rechiseled](rechiseled.md)'s chiseling menu and ships **276** `chiseling_recipes` entries. It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.0,1.22)`, `chipped` `[4.0.2,)` (legacy `mandatory = true`), `rechiseled` `[1.1.6+a,)` (legacy `mandatory = true`). Note `META-INF/neoforge.mods.toml` reports `version = "1.3"` inside the `2.0` jar, and retains commented `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Malformed trailing comma in mixin config:** `rechiseled_chipped.mixins.json` contains a trailing comma after `"MixinChippedModBlocks",` and specifies `compatibilityLevel: "JAVA_8"` (accepted leniently by Gson/Mixin).
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`rechiseled_chipped.mixins.json`, 2 common, 0 client):**
  - `MixinChippedModBlocks`: hooks `ModBlocks.createRegistry` and `createTorchRegistry` (`@At("TAIL")`) to record every Chipped palette in `ChippedData`.
  - `MixinChipped`: hooks `Chipped.init` (`@At("TAIL")`) to populate Rechiseled chiseling entries via `Recipes.init()` and call `REGISTRATION.registerDataProviders()`.
- **Data footprint:** `276` `rechiseled_chipped/chiseling_recipes` entries; `0` lang keys.

## Integrations

- **Required dependencies:** [chipped](chipped.md) and [rechiseled](rechiseled.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `rechiseled_chipped-2.0-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `rechiseled_chipped.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/rechiseled-chipped/main/xyz/iwolfking/rechiseled_chipped/` (`Rechiseled_chipped.java`, `data/ChippedData.java`, `data/Recipes.java`, `mixin/MixinChipped.java`, `mixin/MixinChippedModBlocks.java`).
