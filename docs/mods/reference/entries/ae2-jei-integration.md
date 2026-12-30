+++
path = "mods/ae2-jei-integration.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data"]
checked = 2026-12-29
gaps = []
+++

# AE2 JEI Integration

AE2 JEI Integration (`ae2jeiintegration`, `ae2jeiintegration-1.2.1.jar`, `client` side only) adds JEI recipe categories, recipe transfers, ghost-ingredient dragging, and facade lookup for Applied Energistics 2. It registers no items, blocks, entities, configs, mixins, or lang keys (`0` TSV rows).

Required dependencies: `ae2`, `jei`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or configs:** Client-only JEI bridge.

## Technical behaviour

- **Mixins:** None.
- **JEI categories (`integration/modules/jei/categories/`):** `AttunementCategory`, `CertusGrowthCategory`, `ChargerCategory`, `CondenserCategory`, `EntropyManipulatorCategory`, `InscriberRecipeCategory`, and `TransformCategory`.
- **Handlers & transfers:** `EncodePatternTransferHandler`, `UseCraftingRecipeTransfer`, `GhostIngredientHandler`, `FacadeRegistryPlugin`, `FacadeSubtypeInterpreter`, `AEGuiContainerHandler`, and item/fluid `IngredientConverter` implementations.

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [jei](jei.md).

## Needs a runtime test

- None beyond verifying AE2 categories appear cleanly in JEI (standard client integration).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/ae2-jei-integration/main/tamaized/ae2jeiintegration/`: `JEIPlugin.java`, `categories/`, `transfer/`, `converters/`, `FacadeRegistryPlugin.java`.
