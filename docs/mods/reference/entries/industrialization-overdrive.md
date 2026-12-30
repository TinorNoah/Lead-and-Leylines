+++
path = "mods/industrialization-overdrive.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# industrialization-overdrive

Industrialization Overdrive (`industrialization_overdrive`, `industrialization_overdrive-1.15.3-1.21.1.jar`, `both` sides) is a focused Modern Industrialization addon adding 11 items/blocks: 6 AE2 ME hatches (`item`/`fluid`/`mixed` input/output), `multi_processing_array`, `pyrolyse_oven`, `terminal` (Multiblock Builder), `upgrade_stacker`, and `vajra`.

Required dependencies: `modern_industrialization`, `tesseract_api`.

## In this pack

- **No pack overrides or scripts:** `industrialization_overdrive` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default startup config (`.cache/mod-reference/server-config/industrialization_overdrive-startup.toml`):** `machine_chainer_copy_depth = -1` (unlimited EI Machine Chainer depth), `allow_upgrades_in_multi_processing_array = true`, `me_hatches.transfer_interval_ticks = 40`, `smart_pull_hold_intervals = 3`, `batching_machines.multi_processing_array_eu = 1.0`.

### Problems found

- **16 common + 1 client mixins (`industrialization_overdrive.mixins.json`, plugin `IOMixinPlugin`):** Heavily hooks MI crafter output caps, recipe/player locking, stack capacity, upgrade panels, shape matchers, and ME hatch screens. Includes 5 accessors (`AbstractConfigurableStackAccessor`, `ConfigurableItemStackAccessor`, `SlotPanelAccessor`, `AbstractMultipliedCraftingMultiblockAccessor`, `CrafterRecipeEnergyAccessor`), 11 common mixins, and client `MachineScreenMEHatchMixin`.
- **Placeholder URLs in `neoforge.mods.toml`:** Leaves `example.invalid` issue/update/display URLs.
- **No Armageddon lock:** `industrialization_overdrive:vajra` is not gated in `armageddon_gear_tags.js`.

## Technical behaviour

- **Uncapped multiblock outputs & ME hatches:** Mixins uncap MI crafter outputs and integrate ME hatches directly into MI's `ConfigurableScreenHandler` and `MachineScreen` (`transfer_interval_ticks = 40`, configurable per hatch).
- **EI Machine Chainer compat:** `machine_chainer_copy_depth = -1` allows unlimited nesting when copying Extended Industrialization Machine Chainers.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| ME hatches | `industrialization_overdrive:{me_fluid_input_hatch,me_fluid_output_hatch,me_item_input_hatch,me_item_output_hatch,me_mixed_input_hatch,me_mixed_output_hatch}` | 6 AE2↔MI input/output hatches (mixed crafted from item + fluid). |
| Multiblocks & tools | `industrialization_overdrive:{multi_processing_array,pyrolyse_oven,terminal,upgrade_stacker,vajra}` | `multi_processing_array`, `pyrolyse_oven`, Multiblock Builder (`terminal`), `upgrade_stacker`, and `vajra`. |

## Integrations

- **Dependencies:** `modern_industrialization`, `tesseract_api`.
- **Optional compat:** [extended-industrialization](extended-industrialization.md) (Machine Chainer), [applied-energistics-2](applied-energistics-2.md) (ME hatches).

## Needs a runtime test

- Confirm `ConfigurableItemStackCapacityMixin` / `CrafterComponentUncappedOutputMixin` behave cleanly alongside the pinned `modern_industrialization` (`2.5.14`) and `extended_industrialization` (`1.16.5`) versions.

## Evidence

- Jar metadata: `industrialization_overdrive-1.15.3-1.21.1.jar` (`industrialization_overdrive.mixins.json`).
- Config: `.cache/mod-reference/server-config/industrialization_overdrive-startup.toml`.
- Runtime data: `docs/mods/reference/data/industrialization-overdrive.tsv`.
