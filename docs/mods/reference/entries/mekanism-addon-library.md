+++
path = "mods/mekanism-addon-library.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "runtime-log"]
checked = 2026-12-30
gaps = []
+++

# Mekanism Addon Library

Mekanism Addon Library (`mek_addon_lib`, `mek_addon_lib-1.21.1-1.0.13.jar`, `both` sides) is a shared helper library for unofficial Mekanism addons, providing base machine/factory block entities, multi-page GUIs, recipe/lookup caches, JEI registration helpers, ejector-component hooks, and a `ServiceLoader`-based custom upgrade API. It registers no blocks, items, entities, recipes, or configs of its own (`0` TSV rows; `10` lang keys, all NeoForge MDK placeholder entries).

Declared required dependencies: `neoforge` (`[21.1.234,)`), `minecraft` (`[1.21.1]`). Bundled JarJar libraries: none.

## In this pack

- **Primary consumer:** Required (`[1.0.8,)`) by `mekanism-utilities` (`mekanism_utilities-1.21.1-1.4.10.jar`), whose classes reference 14 `com.takenokoshi.mekaddonlib.*` packages (`blockentity/base`, `blockentity/component`, `blockentity/interfaces`, `gui`, `gui/tab`, `inventory/container`, `inventory/slot`, `recipe/cached`, `recipe/inputcache`, `recipe/lookup`, `recipe/type`, `recipe_viewer/jei`, `recipe_viewer/type`, `registration`).
- **No pack overrides or configs:** No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `mek_addon_lib`, and no runtime config file is generated.
- **No active upgrade plugins:** No jar in the active pack populates `META-INF/services/com.takenokoshi.mekaddonlib.upgrade.IAdditiionalUpgradePlugin` (the library's own service file is empty), and `mekanism_utilities` does not call `AdditionalUpgradeUtils`.
- **Mixin targets present:** `MekALMixinPlugin` enables mixins for `mekanism`, `mekanismelements`, `mekanism_extras`, and `mekmm` (all installed). `emextras` is not installed, so its 2 mixins are skipped.

### Problems found

- **Broken `TileComponentEjectorMixin` target descriptor:** In `mek_addon_lib.mixins.json:mekanism.TileComponentEjectorMixin`, `mek_addon_lib$modifyEnergyCache` specifies `@WrapOperation` target `Lmekanism/common/integration/energy/BlockEnergyCapabilityCache;(Lnet/minecraft/server/level/ServerLevel;Lnet/minecraft/core/BlockPos;Lnet/minecraft/core/Direction;)Lmekanism/common/integration/energy/BlockEnergyCapabilityCache;`, omitting the method name `create` (confirmed in raw `.class` bytes; `Mekanism-1.21.1-10.7.20.86.jar` calls `BlockEnergyCapabilityCache.create(...)`). Because `mek_addon_lib.mixins.json` sets `"required": true` and `"defaultRequire": 1`, this risks an injection failure or crash once `TileComponentEjector` is classloaded in-world (it was only metadata-cached, not applied, during the Dec 25 title-screen boot log).
- **Removed Mekanism method call (`NoSuchMethodError` risk):** `TileComponentEjectorMixin.mek_addon_lib$setCanChemicalTankEject` calls `TileComponentEjector.setCanTankEject(Predicate)`, which does not exist in `Mekanism-1.21.1-10.7.20.86.jar` (replaced by `setCanChemicalTankEject(BiPredicate)` / `setCanFluidTankEject(BiPredicate)`). Six `mekanism_utilities` block entities call `EjectorComponentUtils.setCanChemicalTankEject` (`BEAbstractCompactBoiler`, `BEAbstractCompactFissionReactor`, `BEAbstractCompactFusionReactor`, `BEAbstractPyrolysisMachine`, `BEAbstractSmallDigitalReactionChamber`, `BEChemicalRatioSplitter`).
- **Dormant `ClassCastException` on `SeawaterPump`:** `TileEntityElementsResourceGeneratorMachinesMixin` targets both `TileEntityAirCompressor` and `TileEntitySeawaterPump` (`mekanismelements`), and casts `this` unconditionally to `TileEntityAirCompressor` when `AdditionalUpgradeUtils.isSpeedModifier(upgrade)` is true. Dormant in this pack because no speed-modifier upgrade plugin is registered.
- **Dormant modifier-chaining bug:** `AdditionalUpgradeUtils.{modifyUsage,modifyStorage,modifyTicks,modifyOperations,modifyPumpOutput}` pass `original` instead of `result` to each modifier in the priority-sorted loop, so multiple modifiers would overwrite each other rather than chain. Dormant with no active plugins.
- **Missing declared `mekanism` dependency and placeholder metadata:** `META-INF/neoforge.mods.toml` omits `mekanism` from `[[dependencies.mek_addon_lib]]` despite directly importing and mixing into `mekanism.*` classes, and retains template `example.invalid` URLs.

## Technical behaviour

- **Registration and assets:** `MekAL` registers an empty `ItemDeferredRegister` (`MekALItems.ITEMS`) and `MekALPacketHandler`. The jar ships one GUI texture (`assets/mekanism/gui/holder_top.png`) and `assets/mek_addon_lib/lang/en_us.json` containing only NeoForge MDK placeholder keys (`example_block`, `example_item`, `logDirtBlock`, `magicNumber`, `items`). `MekALLang` defines 8 unused upgrade lang entries under the misspelled prefix `"uppgrade"`.
- **Network packets (client-to-server):** `mek_addon_lib:factory_toggle_sort` (`PacketGuiMekALFactoryToggleSort`, toggles sorting on an `ISortableFactory` at a `BlockPos`) and `mek_addon_lib:multi_page_sync` (`PacketGuiMultiPageSync`, updates the active page on an open `MekALMultiPageContainer`).
- **Mixins (`mek_addon_lib.mixins.json`, 27 common, 0 client, 0 server, plugin `MekALMixinPlugin`):**
  - Core Mekanism (16): `UpgradeMixin` (appends `ServiceLoader`-loaded `IAdditiionalUpgradePlugin` entries to `Upgrade.$VALUES`, rebuilds `CODEC`/`BY_ID`/`STREAM_CODEC`, and persists custom upgrades under `mek_addon_lib_additional_upgrades` NBT — writing an empty `ListTag` on every `Upgrade.saveMap`), `UpgradeUtilsMixin`, `MekanismUtilsMixin`, `BlockTileBuilderMixin`, `BasicInventorySlotMixin`, `CachedRecipeMixin`, `OperationTrackerMixin`, `ReloadListenerMixin` (clears `MekALRecipeType` caches on reload), `TileComponentEjectorMixin` (adds fluid/chemical ejection predicates, target position/direction modifiers, and cache clearing; also returns `true` for chemical tanks when `mek_addon_lib$canChemicalTankEject` is null), and 7 tile mixins (`TileEntityMekanismMixin`, `TileEntityConfigurableMachineMixin`, `TileEntityProgressMachineMixin`, `TileEntityFactoryMixin`, `TileEntityDigitalMinerMixin`, `TileEntityElectricPumpMixin`, `TileEntityExpscaledSpeedMachinesMixin`).
  - Optional addon mixins (11, gated by `MekALMixinPlugin`): `mekanismelements` (2), `mekmm` (4), `mekanism_extras` (2), `mekanism_extras` + `mekmm` (1), `emextras` (1, skipped), `emextras` + `mekmm` (1, skipped).
- **Library API:** Abstract machine/factory base classes (progress, recipe, exp-scaled, multi-scaled, and extra-factory variants), `VariableUsageMachineEnergyContainer`, `GuiMekALMultiPageMachine` / `PageIndexedGui*` elements / `GuiMekALFactorySortingTab`, `MekALDynamicSizedContainer` / `MekALMultiPageContainer`, page-indexed and limit-changed inventory slots, `MekALRecipeType` / input caches / lookup monitors, `MekALRecipeRegistryHelper` (JEI), `MachineDeferredRegister` / `MekALRecipeTypeDeferredRegister`, and `AdditionalUpgradeUtils` / `IAdditiionalUpgradePlugin` (double-`i` spelling).
- **Observed boot log (`debug.log`, 2026-12-25):** 22 of the 25 active-target mixins applied cleanly (including `mekanism`, `mekanismelements`, `mekmm`, and `mekanism_extras` targets, plus `ReloadListenerMixin`). `TileComponentEjectorMixin`, `OperationTrackerMixin`, and `UpgradeUtilsMixin` were not yet applied during title-screen startup.

## Integrations

- **Implicit required dependency (undeclared in TOML):** [mekanism](mekanism.md) (`Mekanism-1.21.1-10.7.20.86.jar`).
- **Dependents:** `mekanism-utilities` (`mekanism_utilities-1.21.1-1.4.10.jar`).
- **Mixin-targeted addons (installed):** [mekanism-elements](mekanism-elements.md), [mekanism-extras](mekanism-extras.md), [mekanism-more-machine](mekanism-more-machine.md).
- **Mixin-targeted addon (not installed, skipped):** `emextras`.

## Needs a runtime test

- Load a world and place a Mekanism machine that triggers classloading of `TileComponentEjector` to confirm whether `TileComponentEjectorMixin.mek_addon_lib$modifyEnergyCache` (missing `create` in its `@WrapOperation` target) fails injection or crashes with `defaultRequire: 1`.
- Place and configure a `mekanism_utilities` machine that calls `EjectorComponentUtils.setCanChemicalTankEject` (e.g., Compact Boiler, Compact Fission Reactor, Compact Fusion Reactor, Pyrolysis Machine, Small Digital Reaction Chamber, or Chemical Ratio Splitter) to verify whether it throws `NoSuchMethodError` for `TileComponentEjector.setCanTankEject` against Mekanism `10.7.20.86`.

## Evidence

- Packwiz entry: `pack/mods/mekanism-addon-library.pw.toml` (`mek_addon_lib-1.21.1-1.0.13.jar`, `sha1:338f9457c8077cc90e253e1976a3ea221bcb7928`, side `both`, CurseForge project `1607060` / file `8744214`).
- Jar metadata & contents: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/services/com.takenokoshi.mekaddonlib.upgrade.IAdditiionalUpgradePlugin`, `mek_addon_lib.mixins.json`, `assets/mek_addon_lib/lang/en_us.json`, raw constant-pool check of `TileComponentEjectorMixin.class` (`.cache/mod-files/338f9457c8077cc90e253e1976a3ea221bcb7928`).
- Decompiled source: `.cache/mod-reference/src/mekanism-addon-library/main/` (115 Java files), specifically `core/{MekAL,MekALLang}.java`, `registries/MekALItems.java`, `network/MekALPacketHandler.java`, `network/to_server/*.java`, `blockentity/component/EjectorComponentUtils.java`, `recipe/type/MekALRecipeType.java`, `upgrade/*.java`, and all mixin classes under `mixin/`.
- Cross-jar checks: `Mekanism-1.21.1-10.7.20.86.jar` (`TileComponentEjector.class`, `BlockEnergyCapabilityCache.class`), `mekanism_utilities-1.21.1-1.4.10.jar` (`META-INF/neoforge.mods.toml` and class references to `com/takenokoshi/mekaddonlib/` and `EjectorComponentUtils`), and active-pack scan across all 680 `pack/mods/*.pw.toml` jars for `mek_addon_lib` and `IAdditiionalUpgradePlugin`.
- Runtime log: `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/logs/debug.log` (2026-12-25 client boot).
