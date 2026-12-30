+++
path = "mods/applied-enhancements.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Enhancements

Applied Enhancements (`appliedenhancements`, `appliedenhancements-1.2.4.jar`, `both` sides, MIT, author `HibikiShino`) is a universal AE2 enhancement and library mod required by [omnisequence-transfinite](omnisequence-transfinite.md). It provides the AELIS `BigInteger` crafting planner and cycle solver, pattern caching, bus slot routing/indexing, addon compatibility patches, enhanced ME devices (`Long.MAX_VALUE` capacities), and a configurable Giant TNT clearing block. It registers **5** runtime entries (`1` block-only filler + `4` items; `0` empty-obtain items).

Required dependencies: `neoforge` `[21.1.220,)`, `minecraft` `[1.21.1]`, `ae2` `[19.2.17,)`. Optional: `extendedae`, `ae2wtlib`, `jei`.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS, quest, or config overrides).
- **Dynamic AELIS activation:** Although `crafting.aelis.enable_automatic_planner = false` by default, [omnisequence-transfinite](omnisequence-transfinite.md) (`MolecularManipulator.java:140`) calls `AelisPlannerControlApi.registerGridProvider(grid -> OmniComputationCoreBlockEntity.findPlanningController(grid) != null)`, enabling AELIS dynamically on ME grids with an Omni Computation Core planning controller.
- **Common config (`.cache/mod-reference/server-config/appliedenhancements-common.toml`, all defaults):**
  - Enabled by default: `performance.pattern_cache.enabled = true` (`max_entries_per_pattern = 32`), `performance.storage_bus.enable_slot_index = true`, `performance.io_bus.enable_slot_routing = true`, `crafting.aelis.enable_plan_screen = true`, `crafting.aelis.enable_big_integer_planning = true` (`max_nodes = 100000`, `compile_budget_ms = 2000`, `tree_focus_auto_threshold = 512`, `max_compatibility_steps = 0`), cycle solver (`max_scc_nodes = 256`, `max_search_states = 1000000`, `budget_ms = 1000`, `seed_policy = "PRESERVE_MINIMUM"`).
  - Disabled by default: `max_crafting_order_amount = "DISABLED"`, `enable_progress_display = false`, `enable_enhanced_material_calculation = false`, `crafting.aelis.enable_automatic_planner = false`, `crafting.aelis.enable_diagnostics = false`, `storage.infinite.enable_listing_limit_bypass = false`.
  - Standalone enhanced ME limits: `enhanced_me.interface_slot_limit`, `enhanced_me.import_bus_transfer_limit`, and `enhanced_me.export_bus_transfer_limit` all default to `9223372036854775807` (`Long.MAX_VALUE`).
- **Balance note (`appliedenhancements:giant_tnt`):** Cheap recipe (`5× minecraft:tnt` + `4× ae2:tiny_tnt`) clears an arbitrary cuboid of **`16`–`80`** per axis (up to `80×80×80` = `512,000` blocks) with **no item or XP drops**; keep in mind for chunk/base clearing.
- **Tags:** `data/appliedenhancements/tags/item/infinite_storage_cells.json` marks `ae2:creative_storage_cell`, `extendedae:infinity_water_cell`, and `extendedae:infinity_cobblestone_cell` (only used when `enable_listing_limit_bypass = true`). `data/minecraft/tags/block/mineable/pickaxe.json` tags `appliedenhancements:enhanced_interface`.

## Technical behaviour

- **Mixins (`appliedenhancements.mixins.json`):** **`55` common + `28` client = `83` mixins** (`0` server):
  - **AELIS planner & cycle solver (common):** `AelisGridOrdersMixin`, `AelisManagedCpuClusterMixin`, `AelisCraftingCalculationMixin`, `AelisCraftingTreeNodeAccessor`, `AelisNativeMissingMixin`, `AelisCraftingTreeProcessAccessor`, `AelisChildSimulationStateAccessor`, `CraftingCPUClusterCycleAwareMixin`, `CraftingServiceCycleSafetyMixin`, `CraftingSimulationStateCyclicCraftingMixin`, `ExecutingCraftingJobCycleAccessor`, `PlanningStorageServiceMixin`, `GridPlanningMenuMixin`.
  - **Exact `BigInteger` / `Long` safety & batching (common):** `CraftingStatusEntryExactMixin`, `CraftingStatusExactMixin`, `ExecutingCraftingJobLongSafetyMixin`, `ExecutingCraftingTaskProgressAccessor`, `ElapsedTimeTrackerAccessor`, `CraftingPlanMixin`, `CraftingPlanSummaryMixin`, `CraftingPlanSummaryAccessor`, `CraftingSimulationStateBytesMixin`, `CraftingSimulationStateLongSafetyAccessor`, `CraftAmountMenuMixin`, `CraftConfirmMenuMixin`, `CraftingCpuLogicBatchMixin`, `CraftingCpuTickDispatchMixin`, `ProcessingPatternPushMixin`, `AECraftingPatternInputMixin`, `UselessSmartDoublingPlanMixin`.
  - **Performance & storage caches (common):** `EnhancedDeviceTickTrackerMixin`, `NetworkCraftingPatternCacheMixin`, `CraftingProviderStateAccessor`, `ExternalStorageFacadeItemHandlerMixin`, `ItemHandlerStrategyMixin`, `MEStorageMenuContextMixin`, `NetworkStorageMixin`, `InfiniteCraftingSimulationMixin`, `DelegatingMEInventoryAccessor`, `NetworkCraftingSimulationStateInventoryLockMixin`, `PatternAccessTermMenuBatchMoveMixin`, `PatternContainerTrackerAccessor`, `StackImportFacadeMixin`, `StorageImportStrategyMixin`, `StorageCellsMixin`.
  - **Addon compatibility (common):** `Ae2CraftingTreeHelperMixin`, `Ae2CraftingTreeRecipeMixin`, `AdvancedAeCycleAwareCpuMixin`, `AdvancedAeCraftingCycleMixin`, `AdvancedAeTickDispatchMixin`, `AdvancedAeOrderCompletionMixin`, `EcoExternalCpuFastPathMixin`, `EcoExternalCpuDispatchMixin`, `AE2WTLibCraftingTerminalHandlerMixin`, `Ae2UtilityFuzzyLookupMixin`.
  - **Client UI, tooltips, Configured & addon screens (`28` client):** `CraftingCPUScreenExactMixin`, `CraftingStatusTableRendererExactMixin`, `Ae2CraftingTreeWidgetMixin`, `AEKeyAmountMixin`, `AbstractTableRendererAccessor`, `AbstractContainerScreenPatternSourceTooltipMixin`, `AbstractContainerScreenQuickMoveMixin`, `CPUSelectionListMixin`, `CPUSelectionListFinalAmountsMixin`, `ConfiguredNeoForgeConfigMixin`, `ConfiguredEnumEntryMixin`, `ConfiguredValueTooltipMixin`, `CraftAmountScreenMixin`, `NumberEntryWidgetAccessor`, `CraftConfirmScreenMixin`, `CraftConfirmTableRendererMixin`, `ExtendedAePlusInterfaceScaleButtonsMixin`, `ExtendedPatternAccessGroupHeaderMixin`, `ExtendedPatternAccessSlotsRowMixin`, `ItemStackStorageCellTooltipMixin`, `MEStorageScreenContextMenuMixin`, `PatternAccessGroupHeaderMixin`, `PatternAccessSlotsRowMixin`, `PatternAccessTermScreenDuplicateMixin`, `ScreenWidgetAccessor`, `SlotPositionAccessor`, `WidgetContainerAccessor`, `WirelessExtendedPatternAccessDuplicateMixin`.
- **Giant TNT blast logic (`GiantTntBlast.java`):** Respects `onExplosionStart`, `onExplosionDetonate`, `BreakEvent`, `GameMasterBlock`, world border, and `getDestroySpeed >= 0.0F`. Scans `32,768` positions and runs up to `4,096` permission checks per tick. Removes blocks via `setBlock(..., AIR, 35)` inside a `ThreadLocal` `CLEARING` guard whose `EntityJoinLevelEvent` listener cancels all `ItemEntity` and `ExperienceOrb` spawns.
- **Lang:** 333 keys (`61` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Enhanced ME devices | `appliedenhancements:enhanced_interface` | Shaped from `4× ae2:fluix_crystal` + `2× ae2:capacity_card` + `2× ae2:engineering_processor` + `ae2:interface`. Slot limit defaults to `Long.MAX_VALUE`. |
| Enhanced ME devices | `appliedenhancements:enhanced_import_bus` | Shaped from `4× ae2:fluix_crystal` + `2× ae2:speed_card` + `2× ae2:engineering_processor` + `ae2:import_bus`. Transfer limit defaults to `Long.MAX_VALUE`. |
| Enhanced ME devices | `appliedenhancements:enhanced_export_bus` | Shaped from `4× ae2:fluix_crystal` + `2× ae2:speed_card` + `2× ae2:engineering_processor` + `ae2:export_bus`. Transfer limit defaults to `Long.MAX_VALUE`. |
| Demolition multiblock | `appliedenhancements:giant_tnt` | Shaped from `5× minecraft:tnt` + `4× ae2:tiny_tnt`. Places a 3×2×3 multiblock; GUI sets X/Y/Z bounds `16`–`80` with live wireframe preview; voids blocks with no drops. |
| Demolition multiblock (block-only) | `appliedenhancements:giant_tnt_part` | 17 filler blocks forming the 3×2×3 `giant_tnt` footprint (`hardness 0`, `noLootTable`). |

## Integrations

- **Required by:** [omnisequence-transfinite](omnisequence-transfinite.md) (dynamically registers an AELIS grid provider).
- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Targeted optional/compat mixins:** [advancedae](advancedae.md), [ex-pattern-provider](ex-pattern-provider.md), [applied-energistics-2-wireless-terminals](applied-energistics-2-wireless-terminals.md), [ae2-crafting-tree](ae2-crafting-tree.md), [ae2-utility](ae2-utility.md).

## Needs a runtime test

- Verify `appliedenhancements:giant_tnt` permission checks and TPS impact on a dedicated server when clearing maximum `80×80×80` bounds (and decide whether its cheap recipe should be gated or disabled).
- Confirm no mixin conflicts between its `83` mixins and `leylines-patches` / AE2 addons during large autocrafting jobs.

## Evidence

- Jar metadata & data: `appliedenhancements-1.2.4.jar` (`META-INF/neoforge.mods.toml`, `appliedenhancements.mixins.json`, `data/appliedenhancements/recipe/`, `data/appliedenhancements/tags/item/infinite_storage_cells.json`, `data/minecraft/tags/block/mineable/pickaxe.json`).
- Decompiled source: `.cache/mod-reference/src/applied-enhancements/main/com/appliedenhancements/tnt/` (`GiantTnt.java`, `GiantTntBlast.java`, `GiantTntPartBlock.java`, `GiantTntScreen.java`, `GiantTntRenderer.java`) and `.cache/mod-reference/src/omnisequence-transfinite/main/com/atir/molecularmanipulator/MolecularManipulator.java:140`.
- Config: `.cache/mod-reference/server-config/appliedenhancements-common.toml`.
- Runtime data: `docs/mods/reference/data/applied-enhancements.tsv` (5 rows).
