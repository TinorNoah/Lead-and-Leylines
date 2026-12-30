+++
path = "mods/tesseract-api-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Tesseract API (NeoForge)

Tesseract API (`tesseract_api`, `tesseract-api-neoforge-1.12.24-1.21.1.jar`, `both` sides, MIT, author `Swedz`) is the shared framework library behind Swedz's mods ([little-big-redstone](little-big-redstone.md), [extended-industrialization](extended-industrialization.md), [industrialization-overdrive](industrialization-overdrive.md)). It registers no gameplay items, blocks, or configs, and bundles `META-INF/jarjar/tesseract-api-1.0.2.jar`.

Required dependency: `neoforge` `[21.1.238,)`. Optional: `modern_industrialization` `[2.5.14-, 2.6-)` (present), `guideme` `[21.1.13, 21.2)` (present).

## In this pack

- **Pack overrides:** None under `pack/`.
- **Runtime content:** `0` items/blocks, `0` configs, `6` lang keys (`1` tooltip/description/message/advancement key).
- **MI compatibility active:** Because [modern-industrialization](modern-industrialization.md) is installed, `MIMixinPlugin` enables `tesseract_api_mi.mixins.json`.

## Technical behaviour

- **Core mixins (`tesseract_api.mixins.json`):** `10` common mixins (`0` client, `0` server):
  - `DataComponentTooltipProviderMixin`, `DynamicDyedItemDyeColorMixin`.
  - Events: `FarmlandLoseMoistureEventMixin`, `ItemHurtEventMixin`, `PlayerInventoryChangeEventMixin`, `treegrowth.{LevelTrackBlockChangesExtensionMixin,TreeGrowthEventMixin,TreeGrowthFeatureTestCacheMixin}`.
  - Visibility: `EntityVisibilityMixin`, `EntityVisibilitySoundsMixin`.
- **MI mixins (`tesseract_api_mi.mixins.json`, gated by `MIMixinPlugin`):** `19` common + `1` client (`0` server):
  - `ActiveRecipeHolderMixin`, `FixSteelUpgradeItemMixin`.
  - Accessors (9): `CasingComponentAccessor`, `ConfigurableStackAccessor`, `CrafterComponentAccessor`, `MachineCasingAccessor`, `MIMachineRecipeTypesAccessor`, `OverdriveComponentAccessor`, `RedstoneControlComponentAccessor`, `SteamCraftingMultiblockBlockEntityAccessor`, `UpgradeComponentAccessor`.
  - Efficiency hooks (4): `CrafterComponentBehaviorEfficiencyHookMixin`, `CrafterComponentEfficiencyHookMixin`, `EBFEfficiencyHookMixin`, `RecipeEfficiencyBarEfficiencyHookMixin`.
  - Listeners & client (5): `BeforeAfterInitHookMixin`, `BlastFurnaceTierHookMixin`, `TooltipsHookMixin`, `ViewerSetupHookMixin`, and client `GuiComponentsClientHookMixin`.
- **Access Transformer:** Ships `tesseract_api.accesstransformer.cfg` (widens `ClientPackSource.VANILLA_PACK_INFO` and `BlockLootSubProvider` helpers).
- **Bundled JarJar:** `META-INF/jarjar/tesseract-api-1.0.2.jar` (`28` source files alongside `347` main files).

## Integrations

- **Used by:** [little-big-redstone](little-big-redstone.md), [extended-industrialization](extended-industrialization.md), [industrialization-overdrive](industrialization-overdrive.md).
- **Optional dependencies (active):** [modern-industrialization](modern-industrialization.md), [guideme](guideme.md).
- **Targeted by:** [applied-industrialization](applied-industrialization.md) (5 Tesseract mixins/accessors active).

## Needs a runtime test

- None (library mod; downstream mods tested individually).

## Evidence

- Jar metadata: `tesseract-api-neoforge-1.12.24-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `tesseract_api.mixins.json`, `tesseract_api_mi.mixins.json`, `tesseract_api.accesstransformer.cfg`).
- Decompiled source: `.cache/mod-reference/src/tesseract-api-neoforge/` (`347` main + `28` nested files).
