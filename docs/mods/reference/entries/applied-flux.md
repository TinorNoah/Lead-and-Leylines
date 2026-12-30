+++
path = "mods/applied-flux.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Flux

Applied Flux (`appflux`, `AppliedFlux-1.21-2.2.1-neoforge.jar`, `both` sides, LGPL-3.0, author `GlodBlock`) adds Forge Energy (FE) and [modern-industrialization](modern-industrialization.md) EU storage to [applied-energistics-2](applied-energistics-2.md) networks via a custom `appflux:flux` key type, `1k`–`256M` FE storage cells and portable cells, Flux Accessors, and the Induction Card (for powering adjacent machines straight from AE2 Pattern Providers and Interfaces). It registers **44** runtime items (`2` empty-obtain items due to AlmostUnified).

Required dependencies: `neoforge` `[21.1.113,)`, `minecraft` `1.21.1`, `ae2` `[19.2.2-beta,)`, `guideme`, `glodium` `[1.21-2.0-neoforge,)`. Optional: `mekanism` `[10.6.6,)`, `modern_industrialization` `[2.3.2,)`. Note `neoforge.mods.toml` points `displayURL` and `issueTrackerURL` to `GlodBlock/ExtendedAE`.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS, quest, or config overrides). Per `docs/mods/rules.md`, Flux Networks sits beside Applied Flux.
- **Common config (`.cache/mod-reference/server-config/appflux-common.toml`, all defaults):**
  - `flux_cell.amount = 1048576` FE stored per byte (`FluxKeyType.getAmountPerByte()`).
  - `flux_accessor.io_limit = 0` (unlimited I/O per tick).
  - `flux_accessor.enable = false` (Flux Accessor cannot power the ME network itself).
  - `misc.enable = false` (ME Import Bus cannot import energy like items/fluids).
  - `third_party_support.enable_mi = true` (MI EU capability bridge active via `MIEnergyCap`).
- **Empty TSV obtain rows (2 — AlmostUnified):**
  - `appflux:diamond_dust` — `appflux:inscriber/crush_diamond` is unified in `runtime/recipes.json` to output `alltheores:diamond_dust`.
  - `appflux:emerald_dust` — `appflux:inscriber/crush_emerald` is unified in `runtime/recipes.json` to output `modern_industrialization:emerald_dust`.
- **In-game guide:** Ships 36 GuideME pages under `assets/appflux/ae2guide/`.

## Technical behaviour

- **Mixins (`mixins.appflux.json`):** `6` common + `2` client (`0` server), gated via `MixinConfig`:
  - `MixinChargerBlockEntity` (common) — redirects WirelessChargers' `ChargerBlockEntity.update` `getBlockEntity` lookup through `ChargerBlacklist` (conditional on WirelessChargers).
  - `MixinCreativeEnergyCellBlockEntity` (common) — `@Overwrite` on `injectAEPower` returning `amt` so excess energy injection succeeds cleanly.
  - `MixinInterfaceLogic` (common) — adds `EnergyTicker` / upgrade slot support to AE2 ME Interfaces for `appflux:induction_card`.
  - `MixinPatternProviderLogic`, `MixinPatternProviderLogicHost`, `MixinPatternProviderMenu` (common) — adds upgrade inventory, toolbox integration, NBT persistence, drop handling, and `EnergyTicker` to AE2 Pattern Providers.
  - `MixinPatternProviderScreen`, `MixinScreenStyle` (client) — renders the upgrade card slot and toolbox UI on AE2 Pattern Provider screens.
- **Modern Industrialization EU bridge (`MIEnergyCap.java`):** Implements `MIEnergyStorage` (`EnergyApi.SIDED`), converting between MI EU and ME-stored FE using MI's configured EU/FE ratio (`MIServerConfig`), honoring `flux_accessor.io_limit`.
- **Tags:** Adds `c:` tags for `dusts/diamond`, `dusts/emerald`, `gems/charged_redstone`, `gems/redstone`, `ingots/insulating_resin`, and `storage_blocks/charged_redstone`, plus `minecraft:mineable/pickaxe`.
- **Lang:** 59 keys (`3` tooltip/description/message/advancement keys).

## Items and gear

### Devices, cards, and housings

| Name | ID | Notes |
| --- | --- | --- |
| Flux Accessor | `appflux:flux_accessor` | Block exposing ME FE/EU storage directly to adjacent energy pipes/machines (`io_limit = 0` unlimited). Converts shapelessly with `part_flux_accessor`. |
| Flux Accessor | `appflux:part_flux_accessor` | Cable-part form of `appflux:flux_accessor`; converts shapelessly back and forth. |
| Induction Card | `appflux:induction_card` | Upgrade card for AE2 Pattern Providers and ME Interfaces (via mixins) that pushes/pulls stored ME energy directly into adjacent machines. Crafted from `flux_accessor` + `ae2:basic_card`. |
| ME FE Cell Housing | `appflux:fe_cell_housing` | Housing for `1k`–`256M` ME FE storage cells. |

### Processors and materials

| Name | ID | Notes |
| --- | --- | --- |
| Redstone Crystal | `appflux:redstone_crystal` | Base crystal crafted via AE2 transform, AdvancedAE reaction chamber, ExtendedAE crystal assembler, or Mekanism Utilities reaction chamber. |
| Charged Redstone Crystal | `appflux:charged_redstone` | Charged variant of `redstone_crystal` (AE2 Charger, AdvancedAE reaction, shapeless, or UFO stellar simulation). |
| Charged Redstone Crystal Block | `appflux:charged_redstone_block` | Compact storage block of `charged_redstone` (also used with ExtendedAE circuit cutter). |
| Insulating Resin | `appflux:insulating_resin` | Crafting intermediate smelted/blasted into `harden_insulating_resin`. |
| Harden Insulating Resin | `appflux:harden_insulating_resin` | Hardened resin used across FE cores and AdvancedAE upgrade recipes. |
| Inscriber Energy Press | `appflux:energy_processor_press` | Inscriber press for `printed_energy_processor`. |
| Printed Energy Circuit | `appflux:printed_energy_processor` | Inscribed/cut/stamped from `charged_redstone` / `charged_redstone_block`. |
| Energy Processor | `appflux:energy_processor` | Main Applied Flux processor used in energy storage components. |
| Diamond Dust | `appflux:diamond_dust` | **Empty TSV obtain:** jar recipe `appflux:inscriber/crush_diamond` is unified by AlmostUnified in `runtime/recipes.json` to output `alltheores:diamond_dust` instead. |
| Emerald Dust | `appflux:emerald_dust` | **Empty TSV obtain:** jar recipe `appflux:inscriber/crush_emerald` is unified by AlmostUnified in `runtime/recipes.json` to output `modern_industrialization:emerald_dust` instead. |

### Energy storage components

| Name | ID | Notes |
| --- | --- | --- |
| 1k ME Energy Storage Component | `appflux:core_1k` | Storage component for `1` KiB FE cell (and upgrade chain). |
| 4k ME Energy Storage Component | `appflux:core_4k` | Storage component for `4` KiB FE cell (and upgrade chain). |
| 16k ME Energy Storage Component | `appflux:core_16k` | Storage component for `16` KiB FE cell (and upgrade chain). |
| 64k ME Energy Storage Component | `appflux:core_64k` | Storage component for `64` KiB FE cell (and upgrade chain). |
| 256k ME Energy Storage Component | `appflux:core_256k` | Storage component for `256` KiB FE cell (and upgrade chain). |
| 1M ME Energy Storage Component | `appflux:core_1m` | Storage component for `1024` KiB FE cell (and upgrade chain). |
| 4M ME Energy Storage Component | `appflux:core_4m` | Storage component for `4096` KiB FE cell (and upgrade chain). |
| 16M ME Energy Storage Component | `appflux:core_16m` | Storage component for `16384` KiB FE cell (and upgrade chain). |
| 64M ME Energy Storage Component | `appflux:core_64m` | Storage component for `65536` KiB FE cell (and upgrade chain). |
| 256M ME Energy Storage Component | `appflux:core_256m` | Storage component for `262144` KiB FE cell (and upgrade chain). |

### ME FE storage cells

| Name | ID | Notes |
| --- | --- | --- |
| 1k ME FE Storage Cell | `appflux:fe_1k_cell` | `1` KiB ME FE cell (`0.5` AE/t idle drain; `1,073,741,824` FE at default `amount`). |
| 4k ME FE Storage Cell | `appflux:fe_4k_cell` | `4` KiB ME FE cell (`1.0` AE/t idle drain; `4,294,967,296` FE at default `amount`). |
| 16k ME FE Storage Cell | `appflux:fe_16k_cell` | `16` KiB ME FE cell (`1.5` AE/t idle drain; `17,179,869,184` FE at default `amount`). |
| 64k ME FE Storage Cell | `appflux:fe_64k_cell` | `64` KiB ME FE cell (`2.0` AE/t idle drain; `68,719,476,736` FE at default `amount`). |
| 256k ME FE Storage Cell | `appflux:fe_256k_cell` | `256` KiB ME FE cell (`2.5` AE/t idle drain; `274,877,906,944` FE at default `amount`). |
| 1M ME FE Storage Cell | `appflux:fe_1m_cell` | `1024` KiB ME FE cell (`3.0` AE/t idle drain; `1,099,511,627,776` FE at default `amount`). |
| 4M ME FE Storage Cell | `appflux:fe_4m_cell` | `4096` KiB ME FE cell (`4.0` AE/t idle drain; `4,398,046,511,104` FE at default `amount`). |
| 16M ME FE Storage Cell | `appflux:fe_16m_cell` | `16384` KiB ME FE cell (`5.0` AE/t idle drain; `17,592,186,044,416` FE at default `amount`). |
| 64M ME FE Storage Cell | `appflux:fe_64m_cell` | `65536` KiB ME FE cell (`6.0` AE/t idle drain; `70,368,744,177,664` FE at default `amount`). |
| 256M ME FE Storage Cell | `appflux:fe_256m_cell` | `262144` KiB ME FE cell (`7.0` AE/t idle drain; `281,474,976,710,656` FE at default `amount`). |

### Portable FE storage cells

| Name | ID | Notes |
| --- | --- | --- |
| 1k Portable FE Cell | `appflux:fe_1k_portable_cell` | `1` KiB portable FE cell (`0.5` AE/t idle drain). |
| 4k Portable FE Cell | `appflux:fe_4k_portable_cell` | `4` KiB portable FE cell (`1.0` AE/t idle drain). |
| 16k Portable FE Cell | `appflux:fe_16k_portable_cell` | `16` KiB portable FE cell (`1.5` AE/t idle drain). |
| 64k Portable FE Cell | `appflux:fe_64k_portable_cell` | `64` KiB portable FE cell (`2.0` AE/t idle drain). |
| 256k Portable FE Cell | `appflux:fe_256k_portable_cell` | `256` KiB portable FE cell (`2.5` AE/t idle drain). |
| 1M ME Portable Cell | `appflux:fe_1m_portable_cell` | `1024` KiB portable FE cell (`3.0` AE/t idle drain). |
| 4M ME Portable Cell | `appflux:fe_4m_portable_cell` | `4096` KiB portable FE cell (`3.5` AE/t idle drain). |
| 16M ME Portable Cell | `appflux:fe_16m_portable_cell` | `16384` KiB portable FE cell (`4.0` AE/t idle drain). |
| 64M ME Portable Cell | `appflux:fe_64m_portable_cell` | `65536` KiB portable FE cell (`4.5` AE/t idle drain). |
| 256M ME Portable Cell | `appflux:fe_256m_portable_cell` | `262144` KiB portable FE cell (`5.0` AE/t idle drain). |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [guideme](guideme.md), [glodium](glodium.md).
- **Optional integrations active in pack:** [modern-industrialization](modern-industrialization.md) (EU/FE bridge, `enable_mi = true`), [mekanism](mekanism.md), [almostunified](almostunified.md) (unifies `diamond_dust` and `emerald_dust` outputs), [ex-pattern-provider](ex-pattern-provider.md), [advancedae](advancedae.md).

## Needs a runtime test

- Verify `MIEnergyCap` EU↔FE ratio and `flux_accessor.io_limit = 0` behavior with MI cables and multiblocks under heavy load.

## Evidence

- Jar metadata & data: `AppliedFlux-1.21-2.2.1-neoforge.jar` (`META-INF/neoforge.mods.toml`, `mixins.appflux.json`, `data/appflux/recipe/`, `data/c/tags/`).
- Decompiled source: `.cache/mod-reference/src/applied-flux/main/com/glodblock/github/appflux/` (`AFSingletons.java`, `FluxKeyType.java`, `MIEnergyCap.java`, all 8 mixins).
- Config: `.cache/mod-reference/server-config/appflux-common.toml`, `pack/config/almostunified/unification/materials.json`.
- Runtime data: `docs/mods/reference/data/applied-flux.tsv` (44 rows), `.cache/mod-reference/runtime/recipes.json`.
