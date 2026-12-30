+++
path = "mods/ae2-utility.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE2 Utility

AE2 Utility (`ae2utility`, `ae2utility-1.8.1.jar`, `both` sides) adds enhanced JEI ↔ AE2 integration (pulling items from ME networks directly into machine GUIs, one-click / bulk pattern encoding, direct provider uploads), plus an ME Quick Transfer Tool, NBT Tear Card, Redstone Signal Card, and Recipe Finder. It registers 4 TSV items.

Required dependencies: `ae2`, `jei`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Server config (`.cache/mod-reference/server-config/ae2utility-server.toml`):**
  - **JEI encoding:** `requireOpenPatternEncodingMenuForJei = false` (allows wireless-from-inventory JEI encoding), `blockJeiFullCategoryBatchEncode = false`, `jeiBulkEncodeMaxPatternsPerSession = 1024`.
  - **NBT Tear Card safety:** `enableNbtTearProductiveBeesSpawnEggBlacklist = true`, `enableNbtTearDraconicEvolutionFusionInjectorBlacklist = true`, `nbtTearCardItemBlacklist = []`.
  - **ME Quick Transfer energy:** `meQuickTransferGroupEnergy = 100.0`, `meQuickTransferAllEnergy = 1000.0`.
- **Empty `obtain` items (1 in TSV):** `ae2utility:recipe_finder` has no recipe, loot, or trade in the jar despite creative-tab registration (`ModSetup.java:14`) and full menu/JEI indexer code (`RecipeFinderItem`, `RecipeFinderMenu`, `RecipeFinderJeiIndexer`).

### Problems found

- **Unobtainable `ae2utility:recipe_finder`:** Registered in `ModItems` and creative tab with working GUI/packets, but no survival recipe exists in `data/ae2utility/recipe/` (only 3 recipes: `me_quick_transfer`, `redstone_signal_card`, `nbt_tear_card`).
- **Heavy mixin surface (`30` common + `12` client):** Extensively patches AE2 crafting calculation, pattern providers, AdvancedAE/ExtendedAE/Overloaded pattern providers, and JEI recipe layouts.
- **Doc drift:** `docs/mods/storage.md:54` still cites `ae2utility-1.8.0.jar`, whereas `1.8.1` is installed.

## Technical behaviour

- **Mixins (`ae2utility.mixins.json`):** `30` common (`MixinAEBaseMenu`, `AppEngSlotMenuAccessor`, `AEBaseMenuInvoker`, `PatternProviderLogicInvoker`, `CraftingServiceAccessor`, `CraftingTreeProcessAccessor`, `CraftingTreeNodeAccessor`, `ScreenRenderableAccessor`, `MixinAdvPatternProviderLogic`, `MixinCraftingCpuLogicGroup`, `MixinAeStylePatternProviderBlock`, `MixinAdvStylePatternProviderBlock`, `MixinCraftingStylePatternInput`, `MixinProcessingStylePatternInput`, `MixinProcessingStylePatternPushInputs`, `MixinMeteoritePatternProviderLogic`, `MixinResonatingPatternProviderLogic`, `MixinCraftingCalculation`, `MixinCraftingCalculationMissing`, `MixinCraftingCpuHelper`, `MixinCraftingTreeNode`, `MixinCraftingTreeProcess`, `MixinCtrlQPendingUploadUtil`, `MixinNetworkCraftingProviders`, `MixinPatternProviderLogic`, `MixinOverloadedPatternProviderLogic`, `OverloadedPatternProviderLogicAccessor`, `MixinOverloadedPatternProviderBlockEntity`, `MixinPatternProviderMenu`, `MixinRestrictedInputSlot`) and `12` client (`AEBaseScreenStyleAccessor`, `AEBaseScreenInvoker`, `MixinAEBaseScreen`, `MixinPatternEncodingTermScreenUpload`, `MixinProviderSelectScreen`, `ProviderSelectScreenInvoker`, `MixinRecipeLayout`, `MixinRecipeSlotEncodeShiftPin`, `RecipeGuiLayoutsAccessor`, `RecipeGuiLogicAccessor`, `RecipesGuiAccessor`, `MixinRecipeOptionButtons`).
- **Code footprint:** 230 Java files; 199 lang keys (`106` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| AE2 utility tools & cards (4) | `ae2utility:{me_quick_transfer,nbt_tear_card,recipe_finder,redstone_signal_card}` | First 3 craftable; `recipe_finder` has no survival recipe in jar. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [jei](jei.md).
- **Patched addon target:** [advancedae](advancedae.md) (`MixinAdvPatternProviderLogic`).

## Needs a runtime test

- Confirm `ae2utility`'s `30` common + `12` client mixins coexist cleanly with [advancedae](advancedae.md), [omnisequence-transfinite](omnisequence-transfinite.md), and [ufo-future](ufo-future.md) pattern provider / CPU mixins.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/ae2-utility/main/com/lhy/ae2utility/`: `init/{ModItems,ModMenus,ModSetup}.java`, `item/RecipeFinderItem.java`, `menu/RecipeFinderMenu.java`, `client/recipe_finder/RecipeFinderJeiIndexer.java`.
- Jar metadata & data: `ae2utility-1.8.1.jar` (`ae2utility.mixins.json`, 3 `data/ae2utility/recipe/*.json`).
- Configs: `.cache/mod-reference/server-config/ae2utility-server.toml`.
- Runtime data: `docs/mods/reference/data/ae2-utility.tsv` (4 rows).
