+++
path = "mods/modern-industrialization-ae2-pattern-provider.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Modern Industrialization AE2 Pattern Provider

MI AE2 Pattern Provider (`mi_ae2_pattern_provider`, `mi_ae2_pattern_provider-1.3.6-1.21.1.jar`, `both` sides, MIT, author `EasyRain`) adds AE2 pattern provider and interface hatches for [extended-industrialization](extended-industrialization.md)'s Processing Array (registered under `modern_industrialization:*`), plus overclock modules for [modern-industrialization](modern-industrialization.md) electric machines. Its own namespace holds **3** TSV items (`0` empty-obtain rows); the **5** hatches register under `modern_industrialization:*`.

Required dependencies: `neoforge` `[21.1.219,22-)`, `minecraft` `[1.21.1,1.21.2)`, `ae2` `[19.2.17,20)`, `extended_industrialization` `[1.16.2,1.17)`. Optional: `extendedae` `[1.21-2.2.21,1.22)` (present — registers extended/oversize hatches). Incompatible: `miefficiencyremover` (absent). Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Common config (`.cache/mod-reference/server-config/mi_ae2_pattern_provider-common.toml`, all defaults):**
  - `skip_eaep_doubling_for_recursive_patterns = true` — opts out of ExtendedAE-Plus smart doubling for recursive/cyclic patterns to prevent deadlocks.
  - `quantum_overclock.parallel_multiplier = 4` (range `2`–`16`) — multiplies Processing Array machine count (max `64 × 4 = 256` parallel crafts per batch).
- **In-game guide:** Ships 18 MI guidebook pages under `assets/mi_ae2_pattern_provider/mi_guidebook/` (opened with `mi_ae2_pattern_provider:guide`).
- **Cross-namespace hatches (5 blocks registered under `modern_industrialization:*`):** `me_pattern_provider_hatch`, `me_interface_hatch`, `me_extended_pattern_provider_hatch`, `me_extended_interface_hatch`, and `me_oversize_interface_hatch` (extended/oversize require `extendedae`, which is installed).

## Technical behaviour

- **Mixins (`mi_ae2_pattern_provider.mixins.json`):** `12` common + `1` client (`0` server), no mixin plugin:
  - Common: `HatchFlagsMixin`, `ConfigurableItemStackMixin`, `PatternProviderLogicInvoker`, `ShapeMatcherMixin`, `EaepExtendedHostMixin`, `AppfluxEnergyTargetMixin`, `OverdriveComponentMixin`, `OverdriveSlotTypeMixin`, `OverdriveSlotGateMixin`, `ProcessingArrayParallelMixin`, `MultiProcessingArrayParallelMixin`, `SlotPositionAccessor`.
  - Client: `AEBaseScreenMixin`.
- **Overclock modules:**
  - `advanced_overclock_module` slots into MI electric machine overdrive slots, running at max efficiency from tick 1 with immediate recipe release (no recipe locking).
  - `quantum_overclock_module` adds Processing Array parallel batching (`machines × parallel_multiplier`).
- **HUD plugins:** Ships `MeProviderJadePlugin` (Jade, installed) and `MeProviderTopPlugin` (The One Probe, not installed) displaying online/offline AE2 grid status.
- **Tags:** `data/mi_ae2_pattern_provider/tags/item/` defines `fluid_input_hatches`, `fluid_output_hatches`, `item_input_hatches`, and `item_output_hatches`; `minecraft:mineable/pickaxe` and `needs_stone_tool`.
- **Lang:** 36 keys (`10` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Overclock modules | `mi_ae2_pattern_provider:advanced_overclock_module` | Crafting table or MI Assembler. Max efficiency from tick 1, no recipe locking. |
| Overclock modules | `mi_ae2_pattern_provider:quantum_overclock_module` | Upgrades `advanced_overclock_module` (crafting table or MI Assembler). Adds `4×` Processing Array parallel multiplier. |
| Guide | `mi_ae2_pattern_provider:guide` | ME Pattern Provider Hatch Guide (shapeless craft; 18 guidebook pages). |
| Hatches (`modern_industrialization` namespace, 5) | `modern_industrialization:{me_pattern_provider_hatch,me_interface_hatch,me_extended_pattern_provider_hatch,me_extended_interface_hatch,me_oversize_interface_hatch}` | Registered via MI's machine API (extended/oversize gated on `extendedae`, active in this pack). |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [extended-industrialization](extended-industrialization.md).
- **Related / targeted:** [modern-industrialization](modern-industrialization.md), [ex-pattern-provider](ex-pattern-provider.md), [applied-flux](applied-flux.md) (`AppfluxEnergyTargetMixin`), [industrialization-overdrive](industrialization-overdrive.md) (shares MI overdrive slot), [jade](jade.md) (`MeProviderJadePlugin`).

## Needs a runtime test

- Confirm `OverdriveComponentMixin` / `OverdriveSlotTypeMixin` / `OverdriveSlotGateMixin` cooperate cleanly with [industrialization-overdrive](industrialization-overdrive.md) and [applied-industrialization](applied-industrialization.md)'s `OverdriveComponentMixin`.

## Evidence

- Jar metadata & data: `mi_ae2_pattern_provider-1.3.6-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `mi_ae2_pattern_provider.mixins.json`, `data/modern_industrialization/loot_table/blocks/`, `data/mi_ae2_pattern_provider/recipe/`).
- Decompiled source: `.cache/mod-reference/src/modern-industrialization-ae2-pattern-provider/main/com/miae2/compat/` (`MeProviderJadePlugin.java`, `MeProviderTopPlugin.java`).
- Config: `.cache/mod-reference/server-config/mi_ae2_pattern_provider-common.toml`.
- Runtime data: `docs/mods/reference/data/modern-industrialization-ae2-pattern-provider.tsv` (3 rows).
