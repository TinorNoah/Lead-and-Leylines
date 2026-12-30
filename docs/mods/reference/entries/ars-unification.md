+++
path = "mods/ars-unification.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Unification

Converts single-item recipes from installed tech and cooking mods into Ars Nouveau `Crush` recipes plus custom `ars_unification:cut` and `ars_unification:press` recipes castable with the `Cut` and `Flatten` glyphs when augmented with `Sensitive`.

## In this pack

- Shipped as `ars_unification-1.2.23.jar` (`side = "both"`, no overrides or scripts under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`).
- No items, blocks, entities, fluids, or advancements are registered. It registers two recipe types/serializers: `ars_unification:cut` and `ars_unification:press`, plus 11 lang keys (`en_us`, `pt_br`, `zh_cn`).
- Runtime recipe dump (`.cache/mod-reference/runtime/recipes.json`) contains **1,572** generated recipes:
  - **`ars_nouveau:crush` (`ars_unification:crush/*`) — 601 recipes**: `modern_industrialization` (239), `mekanism` (171), `oritech` (87), `deeperdarker` (48), `alltheores` (26), `mekanism_utilities` (14), `createmetalwork` (6), `mekanism_extras` (2), `extended_industrialization` (2), `replicatemekanism` (1), `advanced_ae` (1), `mekanism_tfmg_compat` (1), `mekmm` (1), `mekanismelements` (1), `appliedcreate` (1).
  - **`ars_unification:cut` (`ars_unification:cut/*`) — 880 recipes**: `mekanism` (333), `fcru` (169), `fcbe` (76), `farmersdelight` (63), `fcbn` (51), `fctf` (42), `twilightdelight` (34), `arsdelight` (20), `mynethersdelight` (18), `fcbwg` (15), `spawn` (13), `deeperdarker` (12), `spectrum` (9), `jadensnetherexpansiondelight` (8), `farmers_spell` (6), `supplementaries` (6), `corn_delight` (4), `create_enchantment_industry` (1).
  - **`ars_unification:press` (`ars_unification:press/*`) — 91 recipes**: `modern_industrialization` (86), `extended_industrialization` (1), `advanced_ae` (1), `megacells` (1), `extendedae` (1), `appflux` (1).
- Server config (`ars_unification-server.toml`, identical in `.cache/mod-reference/server-config/` and the local Prism instance, not committed under `pack/config/`) leaves `exceptions = []` and keeps all four `compat.ars_technica.transmutation_focus` doubling toggles `true`. Active processor priorities (descending, `-1` disables):
  - **Press** (enabled because [not-enough-glyphs](not-enough-glyphs.md) is installed): `press.ae2.inscriber.circuit_printing` = `200`, `press.modern_industrialization.compressor` = `100` (clamped; see below).
  - **Crush**: `crush.oritech.pulverizer` = `105`, `crush.mekanism.crusher` = `100`, `crush.modern_industrialization.macerator` = `90`, `crush.ae2.inscriber` = `20`; `crush.oritech.fragment_forge` = `-1` (disabled).
  - **Cut**: `cut.mekanism.sawmill` = `100`, `cut.farmersdelight.cutting_board` = `60`; `cut.modern_industrialization.cutting_machine` = `-1` (disabled).
  - Inactive config entries (target mods not installed): `crush.integrateddynamics.squeezer` (`120`, `mechanical = true`), `crush.occultism.crusher` (`115`, `tier = 1`), `crush.enderio.sag_mill` (`110`), `crush.immersiveengineering.crusher` (`85`), `crush.actuallyadditions.crusher` (`80`), `cut.immersiveengineering.sawmill` (`80`).

### Problems found

- **`press.modern_industrialization.compressor.priority` cannot be disabled (`Config.java:111-112`)**: the config spec defines `defaultValue = -1` with `min = 100` (`defineInRange("modern_industrialization.compressor.priority", -1, 100, Integer.MAX_VALUE)`). NeoForge clamps the generated server config to `priority = 100` and rejects `-1`. In this pack, this unexpectedly enables 87 `ars_unification:press` recipes from MI/EI Compressor recipes (`modern_industrialization` 86, `extended_industrialization` 1), allowing `Flatten` + `Sensitive` to press plates, curved plates, rings, and cardboard—including `c:gems/diamond` → `alltheores:diamond_plate`, `c:ingots/gold` → `alltheores:gold_plate`, and `c:ingots/silicon` → `modern_industrialization:silicon_plate`—without a Compressor.
- **Universal Inscriber Press recipes are skipped by `AE2CircuitPrintingProcesser`**: the default `press.ae2.inscriber.circuit_printing.presses` list only contains the eight vanilla/addon presses (`ae2:calculation_processor_press`, `ae2:engineering_processor_press`, `ae2:logic_processor_press`, `ae2:silicon_press`, `megacells:accumulation_processor_press`, `extendedae:concurrent_processor_press`, `advanced_ae:quantum_processor_press`, `appflux:energy_processor_press`) and omits `ae_universal_press:universal_inscriber_press`. Because base `ae2:*` print recipes are absent from this pack's `recipes.json`, no base AE2 printed-circuit recipes are generated for `Flatten` (only `advanced_ae`, `appflux`, `extendedae`, and `megacells` generate one each).
- **Copy-paste fallback text in `EffectFlattenMixin.java:49-50`**: `editAugmentDescriptions` sets `"Increases the number of items Cut will process."` and `"Cut will try to process items nearby."` instead of `"Flatten"`. Masked in English by `assets/ars_unification/lang/en_us.json`, which supplies the corrected `ars_nouveau.augment_desc.glyph_flatten_glyph_*` keys.

## Technical behaviour

- **Spell mixins (`ars_unification.mixins.json`, common only)**:
  - `RecipeManagerAccessor`: exposes `RecipeManager.byName`.
  - `ars_nouveau.AbstractSpellPartMixin` and `ars_nouveau.AbstractEffectMixin`: hooks `augmentSetOf`, `addAugmentDescriptions`, and `onResolve`.
  - `ars_nouveau.EffectCutMixin`: adds `AugmentSensitive`, `AugmentAOE`, and `AugmentPierce` to Ars Nouveau's `Cut` glyph. When cast with `Sensitive` on a `ServerLevel`, searches `ItemEntity` stacks inside an `AABB` around the hit position inflated by `aoeBuff + 1.0`, processes up to `(int)(4.0 + 4.0 * aoeBuff + 4 * pierceBuff)` items via `GenericRecipeCache.CUT_CACHE`, and skips the normal block-cutting effect.
  - `neg.EffectFlattenMixin`: applies the same augments, search box, and item limit formula to Not Enough Glyphs' `Flatten` glyph via `GenericRecipeCache.PRESS_CACHE`.
- **Ars Technica Transmutation Focus**: when `ars_technica` is loaded and `SpellResolverHelpers.shouldDoubleOutputs(resolver)` returns `true`, `cut_double_processing_amount` / `press_double_processing_amount` double the per-cast item limit, and `cut_double_chance_outputs` / `press_double_chance_outputs` double the output stack count of rolls with `chance < 1.0`.
- **Recipe schema (`CutRecipe`, `PressRecipe`)**: both serialize `input` (`Ingredient`), `output` (list of `{stack, chance, maxRange}`), and optional `skip_block_place` (`boolean`, default `false`). `ItemUtil.processItems` batches deterministic recipes (`chance >= 1.0` and `maxRange <= 1`) by multiplying stack counts, rolls non-deterministic recipes individually, replaces emptied item entities in place with reset pickup delay (`0`) and `+6000` lifespan ticks, and spawns additional `ItemEntity` stacks for overflow outputs.
- **Caching (`GenericRecipeCache`)**: maintains a per-type `ArrayDeque` (initial capacity `8`, dynamically doubles toward powers of two after 16 ticks where additions exceed capacity) caching matched `RecipeHolder`s and negative `ars_unification:empty` entries (matched by `ItemStack.isSameItemSameComponents`). Cleared on `OnDatapackSyncEvent` when `event.getPlayer() == null`.
- **Generation lifecycle (`ArsUnification`, `Processor`)**:
  - Registers a `LOWEST`-priority `AddReloadListenerEvent` listener that runs `processRecipes` on the next `ServerTickEvent.Pre` before `processorsRegistered` is set, plus a `LOWEST`-priority `OnDatapackSyncEvent` listener that runs on server reloads (`event.getPlayer() == null`).
  - Processors execute in descending priority order. Each collects existing inputs for its target type (`ars_nouveau:crush`, `ars_unification:cut`, or `ars_unification:press`), sorts source recipes by ID string, filters out regex matches in `exceptions`, ignores multi-item or count != 1 inputs (note: `OritechProcessor` checks `inputs.size() == 1`, relying on `Processor` for the `count == 1` filter), ignores recipes with fluid outputs or non-ignored fluid inputs (`MIProcessor` for Cutting Machine ignores `MIFluids.LUBRICANT`; `OritechProcessor` passes no ignored fluids), splits tag ingredients if some members already exist, writes IDs as `ars_unification:<crush|cut|press>/<source_ns>/<source_path>`, and calls `recipeManager().replaceRecipes(...)`.
  - `Config.onLoad` compiles `exceptions` on `ModConfigEvent.Loading` only (no `Reloading` listener is registered).
- **AE2 processors**: `AE2InscriberProcesser` (`crush`) only accepts `ae2:inscriber` recipes with empty top and bottom slots. `AE2CircuitPrintingProcesser` (`press`) only accepts `InscriberProcessType.INSCRIBE` recipes with an empty bottom slot, a single-item top ingredient matching the `presses` config list, a non-empty middle input, and an output distinct from the press item.

## Integrations

- [ars-nouveau](ars-nouveau.md) (`[5.12.1,)`, required): augments `Cut`, reads/generates `ars_nouveau:crush` recipes.
- [not-enough-glyphs](not-enough-glyphs.md) (`[4.3.0,)`, optional, installed): enables `ars_unification:press` processors, `EffectFlattenMixin`, and JEI/EMI press recipe categories.
- [ars-technica](ars-technica.md) (`[2.7.6,)`, optional, installed): doubles item limits and chance-output stacks when casting with a Focus of Transmutation.
- [jei](jei.md) (`[19.27.0,)`, optional, installed): `JeiArsUnificationPlugin` registers `Cut Glyph` (`ars_unification.cut_recipe`) and `Flatten Glyph` (`ars_unification.press_recipe`) categories and attaches `Cut`/`Flatten` glyphs with the gold `"Augment this glyph with Sensitive to use these recipes."` lore line as catalysts. (`EMI` support is compiled in but `emi` is not installed.)
- Recipe sources installed in this pack: [modern-industrialization](modern-industrialization.md) (Macerator, Compressor; Cutting Machine disabled), [mekanism](mekanism.md) (Crusher, Sawmill), [oritech](oritech.md) (Pulverizer; Fragment Forge disabled), [farmers-delight](farmers-delight.md) (Cutting Board), [applied-energistics-2](applied-energistics-2.md) (Inscriber crush & circuit printing; default press list covers [mega-cells](mega-cells.md), [ex-pattern-provider](ex-pattern-provider.md), [advancedae](advancedae.md), and [applied-flux](applied-flux.md)).
- Supported in code but not installed in this pack: `enderio_machines`, `immersiveengineering`, `integrateddynamics`, `actuallyadditions`, `occultism`, `emi`.

## Needs a runtime test

- Confirm in-game that casting `Flatten` + `Sensitive` produces MI/EI plates (e.g., diamond/gold/silicon plates) due to the clamped `press.modern_industrialization.compressor.priority = 100` config bug, and decide whether to keep that behaviour or handle it via `exceptions` / a patch.

## Evidence

- `pack/mods/ars-unification.pw.toml`: `ars_unification-1.2.23.jar`, `side = "both"`, `sha1:494102634cbf2ba8738075e21334232bc7202b0d`, CurseForge project `1165429` / file `9342217`.
- Jar metadata (`.cache/mod-files/494102634cbf2ba8738075e21334232bc7202b0d`): `META-INF/neoforge.mods.toml` (`modId = "ars_unification"`, `version = "1.2.23"`, `license = "GNU LGPL 3.0"`, author `Qther`, repo `https://github.com/Vonr/Ars-Unification`), `ars_unification.mixins.json`, and `assets/ars_unification/lang/{en_us,pt_br,zh_cn}.json`.
- Decompiled source (`.cache/mod-reference/src/ars-unification/main/`, 45 files): `ArsUnification.java`, `Config.java`, `AURecipeRegistry.java`, `AUArsTechnicaCompat.java`, all 5 mixin classes, `Processor.java`, `MIProcessor.java`, `OritechProcessor.java`, active crush/cut/press processors (`ModernIndustrializationMaceratorProcessor`, `ModernIndustrializationCuttingMachineProcessor`, `ModernIndustrializationCompressorProcessor`, `OritechPulverizerProcessor`, `OritechFragmentForgeProcessor`, `MekanismCrusherProcessor`, `MekanismSawmillProcessor`, `FarmersDelightCuttingBoardProcessor`, `AE2InscriberProcesser`, `AE2CircuitPrintingProcesser`), `CutRecipe.java`, `PressRecipe.java`, `IRandomOutputRecipe.java`, `RecipeWrapper.java`, `GenericRecipeCache.java`, `ItemCollection.java`, `ItemUtil.java`, and JEI/EMI plugin classes.
- Configs: `.cache/mod-reference/server-config/ars_unification-server.toml` and `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/config/ars_unification-server.toml` (identical).
- Runtime dumps: `.cache/mod-reference/runtime/all_registries.json` and `recipes.json` (1,572 generated `ars_unification:*` recipes, 32 `ae2:inscriber` recipes, zero `ars_unification:cut`/`press` recipes from other namespaces).
- Pack search: `rg` across `pack/kubejs`, `pack/global_packs`, and `pack/config` returned no matches.
