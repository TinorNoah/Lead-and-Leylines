+++
path = "mods/applied-oritech.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Oritech

Applied Oritech (`applied_oritech`, `applied_oritech-1.0.9-1.21.1.jar`, `both` sides, MIT, author `Jiu_Qianqi`) bridges [oritech](oritech.md) machines directly into [applied-energistics-2](applied-energistics-2.md) ME networks via an **ME Dock**, machine addon modules, and machine cores (including [ex-pattern-provider](ex-pattern-provider.md) extended variants). It registers **9** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)`, `oritech` `[1.2.13,)`, `ae2` `[19.2.18,)`. Optional dependencies: `extendedae` `[1.21-2.2.36-neoforge,)`, `appmek` `[1.6.3,)`. Note `META-INF/neoforge.mods.toml` reports `version = "1.0.9+1.21.1"` and keeps commented-out `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Common config defaults** (`.cache/mod-reference/server-config/applied_oritech-common.toml`, no pack override):
  - `[power]`: `dockIdleDraw = 1.0` AE/t (per ME Dock), `upgradeIdleDraw = 2.0` AE/t (per installed upgrade module), `rfPerTransfer = 20` Oritech RF per stack moved in or out (`0` disables RF cost).
  - `[behaviour]`: `autoReturnOutputs = true` (default state for ME Pattern Provider upgrade output sweep; toggle individually by sneak-right-clicking with an empty hand).
- **Guidebook & Jade:** Ships 1 GuideME file (`assets/applied_oritech/guideme_guides/guide.json`) and Jade plugin config keys (`auto_return`, `grid_node_state`, `pattern_provider`).
- **Mixins (`applied_oritech.mixins.json`):** 8 common (`MachineAddonControllerMixin`, `ShrinkerBlockEntityMixin`, `ExtendedAERenamerMixin` `@Pseudo`, `AutoReturnMenuMixin`, `BlockEntityTypeFieldAccessor`, `PatternProviderLogicMixin`, `ManagedGridNodeMixin`, `TickManagerServiceMixin`) + 1 client (`AutoReturnScreenMixin`).

## Technical behaviour

- **ME Dock & Oritech integration (`MachineAddonControllerMixin`, `ShrinkerBlockEntityMixin`):** Attaches ME addon modules into Oritech's addon scan (`OritechAddonScan.withHeart`) so machines discover `applied_oritech:me_dock` and its attached ME addon upgrades.
- **AE2 grid & ticking (`ManagedGridNodeMixin`, `TickManagerServiceMixin`):** Wraps `ManagedGridNode.addService` to merge multiple `IGridTickable` services into a `CompositeGridTickable` and prevents `TickManagerService.sleepDevice` from sleeping composite devices.
- **Pattern pushing & auto-return (`PatternProviderLogicMixin`, `AutoReturnMenuMixin`, `AutoReturnScreenMixin`):** Hooks `PatternProviderLogic.findAdapter` for direct target hosts and injects an **Automatic Output Return** toggle into `AEBaseMenu` / `AEBaseScreen` so autocrafting results sweep back to the ME network from Oritech machines.
- **ExtendedAE rename compat (`ExtendedAERenamerMixin`):** `@Pseudo` mixin targeting `com.glodblock.github.extendedae.container.ContainerRenamer.setter` to support renaming `MEPatternProviderAddonBlockEntity`, `MEPatternCoreBlockEntity`, and `MEInterfaceCoreBlockEntity`.
- **Accessor (`BlockEntityTypeFieldAccessor`):** Exposes mutable `@Accessor("type")` on `BlockEntity`.
- **Tags:** `#minecraft:mineable/pickaxe` includes all 9 blocks (extended entries marked `required: false`).
- **Lang:** 29 keys (14 tooltip/description/message keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| ME Dock (1) | `applied_oritech:me_dock` | Connects an Oritech machine's ME addon modules to an ME network (`dockIdleDraw = 1.0` AE/t). Shaped + mined. |
| ME Addons (4) | `applied_oritech:me_interface_addon` | Oritech addon version of AE2 ME Interface (`upgradeIdleDraw = 2.0` AE/t). Shaped + mined. |
| ME Addons (4) | `applied_oritech:me_pattern_provider_addon` | Oritech addon version of AE2 Pattern Provider (`autoReturnOutputs = true`). Shaped + mined. |
| ME Addons (4) | `applied_oritech:me_extended_interface_addon` | ExtendedAE interface addon variant. Shaped (`extendedae:ex_interface`) + mined. |
| ME Addons (4) | `applied_oritech:me_extended_pattern_provider_addon` | ExtendedAE pattern provider addon variant. Shaped (`extendedae:ex_pattern_provider`) + mined. |
| ME Cores (4) | `applied_oritech:me_interface_core` | Oritech `machine_core_5` + `ae2:interface`. Shaped + mined. |
| ME Cores (4) | `applied_oritech:me_pattern_core` | Oritech `machine_core_5` + `ae2:pattern_provider`. Shaped + mined. |
| ME Cores (4) | `applied_oritech:me_extended_interface_core` | Oritech `machine_core_5` + `extendedae:ex_interface`. Shaped + mined. |
| ME Cores (4) | `applied_oritech:me_extended_pattern_core` | Oritech `machine_core_5` + `extendedae:ex_pattern_provider`. Shaped + mined. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md) and [oritech](oritech.md).
- **Optional dependencies (installed):** [ex-pattern-provider](ex-pattern-provider.md) (`extendedae`) and [applied-mekanistics](applied-mekanistics.md) (`appmek`).
- **Jade:** Config keys for `auto_return`, `grid_node_state`, and `pattern_provider`.
- **GuideME:** 1 guide descriptor under `assets/applied_oritech/guideme_guides/guide.json`.

## Needs a runtime test

- Confirm `TickManagerServiceMixin` keeps composite devices awake without competing with [crazyae](crazyae.md) or [not-enough-patterns](not-enough-patterns.md) tick/CPU mixins, and verify `autoReturnOutputs` sweeps results properly from Oritech machines in-game.

## Evidence

- Jar metadata & data: `applied_oritech-1.0.9-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `applied_oritech.mixins.json`, `data/minecraft/tags/block/mineable/pickaxe.json`).
- Decompiled source: `.cache/mod-reference/src/applied-oritech/main/com/java/beipuo/applied_oritech/mixin/` (all 9 mixin/accessor classes).
- Config defaults: `.cache/mod-reference/server-config/applied_oritech-common.toml`.
- Runtime data: `docs/mods/reference/data/applied-oritech.tsv` (9 rows), `.cache/mod-reference/runtime/recipes.json` (9 recipes).
