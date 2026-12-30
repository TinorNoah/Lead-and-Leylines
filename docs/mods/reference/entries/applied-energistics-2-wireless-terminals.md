+++
path = "mods/applied-energistics-2-wireless-terminals.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Energistics 2 Wireless Terminals

AE2WTLib (`ae2wtlib`, `ae2wtlib-19.6.1.jar`, `both` sides, MIT, authors `mari_023, Ridanisaurus`) adds wireless versions of AE2's Pattern Encoding and Pattern Access terminals, a combinable Wireless Universal Terminal, a Magnet Card, and a Quantum Bridge Card (for cross-dimensional wireless access linked to an AE2 Quantum Ring/Link). It registers **5** runtime items (`1` empty-obtain row: `wireless_universal_terminal`).

Required dependencies: `ae2wtlib_api` `[19.6.1]` (bundled via JarJar), `ae2` `[19.2.17,20.0.0)`. Optional: `curios`.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS, quest, or config overrides).
- **Server config (`.cache/mod-reference/server-config/ae2wtlib.toml`, default):** `magnet_card_range = 16.0`. (Client-only `ae2wtlib-client.toml` is generated on client.)
- **Progression / balance note:** Unlike [aeinfinitybooster](aeinfinitybooster.md) (whose `infinity_card` and `dimension_card` are gated in `pack/kubejs/server_scripts/fractured_realities_recipes.js`), `ae2wtlib:quantum_bridge_card` keeps its default recipe (`ae2:quantum_ring` + `ae2:quantum_link` + `ae2:advanced_card`) and requires linking to a Quantum Entangled Singularity in an active AE2 Quantum Bridge.
- **Empty TSV obtain row (`ae2wtlib:wireless_universal_terminal`):** Created by custom `ae2wtlib:combine` recipes merging any two wireless terminals (`ae2wtlib:wireless_universal_terminal/{ae,ca,ce}`), then expanded via `ae2wtlib:upgrade` recipes (`upgrade_crafting`, `upgrade_pattern_acces`, `upgrade_pattern_encoding`), plus compat combine/upgrade recipes from [advancedae](advancedae.md), [ex-pattern-provider](ex-pattern-provider.md), and [merequester](merequester.md).
- **Tags & Curios:**
  - `data/curios/tags/item/curio.json` allows equipping `ae2:wireless_crafting_terminal`, `ae2wtlib:wireless_pattern_encoding_terminal`, `ae2wtlib:wireless_pattern_access_terminal`, and `ae2wtlib:wireless_universal_terminal` in Curios slots.
  - `data/ae2wtlib/tags/item/no_restock.json` excludes `#powah:reactors` (`required: false`, not installed in pack) from auto-restock.
- **In-game guide:** Ships 8 AE2 GuideME pages (`assets/ae2/ae2guide/` and `assets/ae2wtlib/ae2guide/`).

## Technical behaviour

- **Bundled JarJar library:** `META-INF/jarjar/de.mari_023.ae2wtlib_api-19.6.1.jar` (`32` decompiled source files).
- **Mixins (`ae2wtlib.mixins.json`):** `3` common + `2` client (`0` server):
  - `AEItemsMixin` (common) — intercepts `AEItems.item` registration to replace `ae2:wireless_crafting_terminal` with AE2WTLib's `ItemWCT`.
  - `ServerPlayerGameModeMixin` (common) — calls `AE2wtlibEvents.restock` after `useItemOn` to auto-restock placed/used stacks from the ME network.
  - `ServerPlayerMixin` (common) — calls `AE2wtlibEvents.restock` after `drop(Z)` to restock dropped items from the ME network.
  - `GuiMixin` (client) — replaces hotbar/slot item count rendering (`renderSlot`) with formatted accessible ME stock counts when restock is enabled and the item is restockable.
  - `MinecraftMixin` (client) — hooks `pickBlock` when no matching inventory stack exists (`i == -1`) to request the item from the ME network via `AE2wtlibEvents.pickBlock`.
- **Lang:** 46 keys (`10` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wireless terminals | `ae2wtlib:wireless_pattern_encoding_terminal` | Shaped (`wireless_receiver` + `pattern_encoding_terminal` + `dense_energy_cell`) or shapeless upgrade from `ae2:wireless_crafting_terminal` + `ae2:engineering_processor`. |
| Wireless terminals | `ae2wtlib:wireless_pattern_access_terminal` | Shaped (`wireless_receiver` + `pattern_access_terminal` + `dense_energy_cell`). |
| Wireless terminals | `ae2wtlib:wireless_universal_terminal` | **Empty TSV obtain:** custom `ae2wtlib:combine` / `ae2wtlib:upgrade` recipes (also extended by `advanced_ae`, `extendedae`, and `merequester`). |
| Upgrade cards | `ae2wtlib:magnet_card` | Pulls items within `magnet_card_range` (`16.0` blocks) into the ME network; shaped from `redstone_block`, `annihilation_plane`, `lapis_block`, `iron_block`, `ae2:advanced_card`. |
| Upgrade cards | `ae2wtlib:quantum_bridge_card` | Cross-dimensional wireless link to a Quantum Bridge; shaped from `4× ae2:quantum_ring`, `ae2:quantum_link`, `ae2:advanced_card` (ungated by KubeJS). |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Optional / compat:** [curios](curios.md) (curio slot tag), [advancedae](advancedae.md) (`wt_combine_*` / `wt_upgrade_quantum_crafter_terminal`), [ex-pattern-provider](ex-pattern-provider.md) (`u_terminal/*`), [merequester](merequester.md) (`wireless/combine_*`, `upgrade_requester`).
- **Related:** [aeinfinitybooster](aeinfinitybooster.md), [applied-enhancements](applied-enhancements.md) (mixins `AE2WTLibCraftingTerminalHandlerMixin` and `WirelessExtendedPatternAccessDuplicateMixin`).

## Needs a runtime test

- Confirm whether leaving `ae2wtlib:quantum_bridge_card` ungated bypasses the intended progression gate placed on `aeinfinitybooster:dimension_card` (though AE2 Quantum Bridge still requires a Quantum Entangled Singularity and continuous chunk loading on the bridge side).

## Evidence

- Jar metadata & data: `ae2wtlib-19.6.1.jar` (`META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `ae2wtlib.mixins.json`, `data/ae2wtlib/recipe/`, `data/ae2wtlib/tags/item/no_restock.json`, `data/curios/tags/item/curio.json`).
- Decompiled source: `.cache/mod-reference/src/applied-energistics-2-wireless-terminals/main/de/mari_023/ae2wtlib/mixin/` (all 5 mixins).
- Config: `.cache/mod-reference/server-config/ae2wtlib.toml`.
- Runtime data: `docs/mods/reference/data/applied-energistics-2-wireless-terminals.tsv` (5 rows), `.cache/mod-reference/runtime/recipes.json`.
