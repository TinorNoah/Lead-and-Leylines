+++
path = "mods/mek-energistics.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Mek Energistics

Mek Energistics (`mekenergistics`, `mekenergistics-4.0.0-beta1.jar`, `both` sides, MIT code / CC BY-NC-SA 3.0 textures) embeds [applied-energistics-2](applied-energistics-2.md) pattern providers, passive crafting, and supply interfaces directly inside [mekanism](mekanism.md) (and addon) machines as installable upgrade items. It registers **3** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.265,)`, `minecraft` `[1.21.1]`, `ae2` `[19.2.17,)`, `mekanism` `[10.7.19,)`, `appmek` `[1.6.3,)`. Optional: `mekanism_extras` (present), `mekmm` `[1.4.0,)` (present), `extendedae` (present), `jade` (present), `evolvedmekanism` (absent), `emextras` (absent), `data_energistics` (absent), `mekanism_magic` (absent).

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Server config (`.cache/mod-reference/server-config/mekenergistics-server.toml`, all defaults):**
  - `patternPages = 2` (`72` pattern slots per ME machine; `1`–`16`, requires world restart).
  - `preferAppliedFluxNetworkFe = false` (drains AE network energy before Applied Flux FE).
  - `preferNetworkEnergy = true` (drains AE / Applied Flux network energy before the machine's local FE buffer).
  - `passiveCraftingUsesEnergy = false` (ME Passive Crafting upgrade does not charge AE energy for inputs).
  - Also generates client-only `mekenergistics-client.toml`.
- **Global loot modifier:** Registers `mekenergistics:keep_me_state` (`data/neoforge/loot_modifiers/global_loot_modifiers.json`, empty conditions) to preserve ME upgrade state/NBT when breaking upgraded Mekanism machines.

## Technical behaviour

- **Mixins (`mekenergistics.mixins.json`):** **`99` common mixins** (`0` client, `0` server), dynamically filtered by `MekEnergisticsMixinPlugin` (`47` entries in `OPTIONAL_MIXINS` plus unconditional core Mekanism/AE2 mixins):
  - **Core AE2 & Mekanism:** `ae2.InternalPatternProviderMixin`, `ae2.PatternProviderWorkAccessor`, upgrade persistence/utils mixins, `TileEntityMekanismPatternSlotsMixin`, factory/machine accessors and ME upgrade lifecycle/energy mixins.
  - **Active optional gates in pack:** `mekmm` (`25` entries, minus `2` also requiring `evolvedmekanism`), `mekanism_extras` (`8` entries), `extendedae` (`1` entry: `extendedae.ContainerRenamerMixin`).
  - **Skipped optional gates (mods absent):** `evolvedmekanism` (`6` + `2` cross-mod entries), `emextras` (`4`), `data_energistics` (`2`), `mekanism_magic` (`1`).
- **Lang:** 100 keys (`34` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Machine upgrades | `mekenergistics:upgrade_me_pattern_provider` | Shaped from `7× ae2:capacity_card`, `ae2:pattern_provider`, `mekanism:alloy_reinforced`. Embeds an AE2 Pattern Provider (`patternPages × 36` = `72` slots default) inside a Mekanism machine. |
| Machine upgrades | `mekenergistics:upgrade_me_output_interface` | Shaped from `7× ae2:capacity_card`, `ae2:interface`, `mekanism:alloy_reinforced`. Embeds an ME Supply Interface inside a Mekanism machine. |
| Machine upgrades | `mekenergistics:upgrade_me_passive_crafting` | Shaped from `2× ae2:quartz_vibrant_glass`, `2× mekanism:alloy_infused`, `ae2:logic_processor`. Enables passive ME crafting (`passiveCraftingUsesEnergy = false`). |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [applied-mekanistics](applied-mekanistics.md), [mekanism](mekanism.md).
- **Active optional integrations:** [mekanism-extras](mekanism-extras.md), [mekanism-more-machine](mekanism-more-machine.md), [ex-pattern-provider](ex-pattern-provider.md), [jade](jade.md).
- **Energy bridge:** Supports [applied-flux](applied-flux.md) FE priority via `preferAppliedFluxNetworkFe`.

## Needs a runtime test

- Confirm `MekEnergisticsMixinPlugin` skips no unexpected `mekmm` / `mekanism_extras` targets due to version drift (check boot log for `"Mek Energistics integration ... disabled"`).
- Verify `mekenergistics:keep_me_state` loot modifier does not drop duplicate items or strip NBT alongside other Mekanism addons.

## Evidence

- Jar metadata & data: `mekenergistics-4.0.0-beta1.jar` (`META-INF/neoforge.mods.toml`, `mekenergistics.mixins.json`, `data/mekenergistics/recipe/`, `data/mekenergistics/loot_modifiers/keep_me_state.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`).
- Decompiled source: `.cache/mod-reference/src/mek-energistics/main/com/beipuo/mekenergistics/mixin/MekEnergisticsMixinPlugin.java`.
- Config: `.cache/mod-reference/server-config/mekenergistics-server.toml`.
- Runtime data: `docs/mods/reference/data/mek-energistics.tsv` (3 rows).
