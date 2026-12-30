+++
path = "mods/applied-industrialization.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Industrialization

Applied Industrialization (`aeind`, `Applied-Industrialization-1.4.4.jar`, `both` sides, All Rights Reserved) bridges [applied-energistics-2](applied-energistics-2.md) and [modern-industrialization](modern-industrialization.md). It registers **5** runtime items (`0` empty-obtain rows in TSV, though `thread_warehouse` has no crafting recipe): isolated AE2 pattern input hatches, a pattern output hatch, a Thread Warehouse hatch, and a Cross-Thread Parallel Warehouse hatch for MI multiblocks.

Required dependencies: `neoforge` `[21.1,21.2)`, `minecraft` `[1.21.1]`, `ae2`, `modern_industrialization`. Optional: `productivebees` (absent), `extendedae` (present), `miparallelhatch` (absent). Note `META-INF/neoforge.mods.toml` retains unedited template metadata (`description = "Example mod description."`, commented `example.invalid` URLs, no author field).

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Pack patch ([leylines-patches](leylines-patches.md)):** `AppliedIndustrializationJadeCanceller` (MixinSquared) cancels `aeind.mixin.MachineComponentFluidsProviderMixin` specifically for `aeind` version **`1.4.4`**. Updating `aeind` will silently disable that canceller check unless `leylines-patches` is updated in tandem.
- **Unobtainable block (`aeind:thread_warehouse`):** Has a block loot table (`mined aeind:thread_warehouse`) but **no crafting recipe** in the jar or runtime data.
- **Inactive Productive Bees compat:** All bundled Productive Bees assets (`4` bee definitions in `data/productivebees/productivebees/`, `4` MI spawn-egg recipes for `annealed_copper`, `kanthal`, `rubber_sheet`, and `stainless_steel`, `9` bee conversion/produce/centrifuge recipes, and `data/aeind/tags/block/kanthal_bee_flowers.json`) are gated by `aeind:productive_bee_exists` / `neoforge:mod_loaded` (`productivebees`) and do not load because `productivebees` is not installed.

## Technical behaviour

- **Mixins (`aeind.mixins.json`):** **`19` common + `1` client = `20` mixins**, gated by `AeindMixinConfigPlugin`:
  - **Always active (13 common + 1 client):** `ConfigurableItemStackMixin`, `ConfigurableFluidStackMixin`, `MultiblockInventoryComponentMixin`, `CrafterComponentMixin`, `MIParallelCrafterStatusMixin`, `CrafterComponentAccessor`, `AbstractCraftingMultiblockBlockEntityMixin`, `CraftingMultiblockProgressGuiMixin`, `HatchBlockEntityMixin`, `MachineBlockEntityMixin`, `OverdriveComponentMixin`, `SlotPanelMixin`, and client `MultiblockMachineBERMixin`.
  - **Gated on `jade` (installed, cancelled by `leylines-patches`):** `MachineComponentFluidsProviderMixin` — cancelled at load time by `AppliedIndustrializationJadeCanceller` for `aeind 1.4.4`.
  - **Gated on `tesseract_api` (installed via `tesseract-api-neoforge`):** `MultipliedCrafterComponentAccessor`, `AbstractModularCrafterComponentAccessor`, `TesseractMultipliedCraftingMultiblockBlockEntityMixin`, `TesseractPowerlessMultiblockMachineBlockEntityMixin`, `TesseractProgressGuiMixin`.
  - **Gated on `mi_tweaks` (not installed, skipped):** `MITweaksTieredCraftingMultiblockBlockEntityMixin`.
- **Thread isolation & cross-thread parallel system:** `ThreadIsolationRoom` / `IsolatedInputProvider` / `CatalystStorageHost` isolate inputs per pattern slot while sharing non-consumed catalysts; `CrossThreadRecipeManager` / `TesseractCrossThreadRecipeManager` / `VirtualOutputSink` run multiple parallel crafting threads on MI multiblocks with virtualized output routing directly to the ME network.
- **Conditional registration (`ModBlocks.java`):** `aeind:advanced_extended_pattern_input_hatch` is registered only when `extendedae` is loaded (active in this pack).
- **Jade plugin (`JadePlugin.java`):** Adds tooltips for thread isolation, catalysts, and cross-thread parallel counts (`jade.aeind.cross_thread_parallel`).
- **Lang:** 36 keys (`6` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Pattern hatches | `aeind:me_output_hatch` | Pattern Output Hatch (`ae2:interface` + `modern_industrialization:electronic_circuit`); converts shapelessly with `advanced_pattern_input_hatch`. |
| Pattern hatches | `aeind:advanced_pattern_input_hatch` | Isolated pattern input hatch with shared catalyst panel (`ae2:pattern_provider` + `modern_industrialization:electronic_circuit`). |
| Pattern hatches | `aeind:advanced_extended_pattern_input_hatch` | ExtendedAE crystal assembler upgrade of `advanced_pattern_input_hatch` (requires `capacity_card×3`, `electric_packer`, `concurrent_processor`, `glass_cable×6`). |
| Multiblock hatches | `aeind:cross_thread_parallel_warehouse` | MI Assembler (`64` EU/t, `1200` ticks: `8× ae2:crafting_accelerator`, `4× electronic_circuit`, `clean_stainless_steel_machine_casing`, `1000` mB `polyethylene`). Enables cross-thread parallel processing. |
| Multiblock hatches | `aeind:thread_warehouse` | **No crafting recipe** (loot table only — unobtainable in survival). Tooltip: provides complete hatch isolation on a multiblock. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [modern-industrialization](modern-industrialization.md).
- **Pack patch:** [leylines-patches](leylines-patches.md) (`AppliedIndustrializationJadeCanceller`).
- **Optional integrations active in pack:** [ex-pattern-provider](ex-pattern-provider.md) (registers & crafts `advanced_extended_pattern_input_hatch`), [tesseract-api-neoforge](tesseract-api-neoforge.md) (5 Tesseract mixins/accessors active), [jade](jade.md) (`JadePlugin`).

## Needs a runtime test

- Confirm whether `aeind:thread_warehouse` is intentionally unobtainable or simply missing a recipe upstream.
- Re-check `MachineComponentFluidsProviderMixin` and `AppliedIndustrializationJadeCanceller` before any `aeind` version bump.

## Evidence

- Jar metadata & data: `Applied-Industrialization-1.4.4.jar` (`META-INF/neoforge.mods.toml`, `aeind.mixins.json`, `data/aeind/recipe/`, `data/productivebees/productivebees/`).
- Decompiled source: `.cache/mod-reference/src/applied-industrialization/main/aeind/` (`block/ModBlocks.java`, `blockentity/ThreadWarehouseBlockEntity.java`, `compat/JadePlugin.java`, `mixin/AeindMixinConfigPlugin.java`, `mixin/MachineComponentFluidsProviderMixin.java`) and `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/AppliedIndustrializationJadeCanceller.java`.
- Runtime data: `docs/mods/reference/data/applied-industrialization.tsv` (5 rows).
