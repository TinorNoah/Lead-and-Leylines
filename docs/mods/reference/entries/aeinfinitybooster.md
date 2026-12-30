+++
path = "mods/aeinfinitybooster.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AEInfinityBooster

AEInfinityBooster (`aeinfinitybooster`, `aeinfinitybooster-neoforge-2.1.2-mc1.21.1.jar`, `both` sides) adds two AE2 Wireless Access Point upgrade cards: `infinity_card` (infinite same-dimension range) and `dimension_card` (cross-dimensional access). It registers 2 TSV items (`0` empty-obtain items).

Required dependency: `ae2`. Bundled JarJar libraries: none.

## In this pack

- **Recipe gates (`pack/kubejs/server_scripts/fractured_realities_recipes.js:186-213`):**
  - `lead_leylines:gated_aeinfinity_card` (`infinity_card`, Tier 6–7): requires `ae2:wireless_booster`, `ae2:quantum_entangled_singularity`, `minecraft:nether_star`, `armageddon_mod:bloody_ingot`, and `modern_industrialization:digital_circuit`.
  - `lead_leylines:gated_aeinfinity_dimension_card` (`dimension_card`, Tier 7): requires `aeinfinitybooster:infinity_card`, `armageddon_mod:helionite_ingot`, `mekanism:pellet_antimatter`, `minecraft:nether_star`, and `modern_industrialization:quantum_circuit`.
- **Common config (`.cache/mod-reference/server-config/aeinfinitybooster-common.toml`):** `infinityCardDrain = 50` AE/t, `dimensionCardDrain = 100` AE/t, **`chunkLoadingEnabled = true`** (force-loads the Wireless Access Point's chunk whenever either card is inserted).

## Technical behaviour

- **Mixins (`aeinfinitybooster.mixins.json`):** `5` common (`MixinWirelessTerminalMenuHost`, `MixinWirelessBlockEntity`, `MixinRestrictedInputSlot`, `MixinWirelessMenu`, `MixinWirelessBlockEntityRemove`) and `1` client (`MixinWirelessAccessPointScreen`).
- **Lang:** 26 keys (`6` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wireless booster cards (2) | `aeinfinitybooster:{dimension_card,infinity_card}` | Gated by KubeJS recipes (`lead_leylines:gated_aeinfinity_*`). |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Progression gates:** [armageddon](armageddon.md) (`bloody_ingot`, `helionite_ingot`), [mekanism](mekanism.md) (`pellet_antimatter`), [modern-industrialization](modern-industrialization.md) (`digital_circuit`, `quantum_circuit`).

## Needs a runtime test

- Confirm `chunkLoadingEnabled = true` does not interfere with server chunk-loading limits or cause unintended remote access inside locked dimensions (note `dimension_locks_and_collisions.js` only locks travel, not remote AE2 access).

## Evidence

- Jar metadata: `aeinfinitybooster-neoforge-2.1.2-mc1.21.1.jar` (`aeinfinitybooster.mixins.json`).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:186-213`.
- Configs: `.cache/mod-reference/server-config/aeinfinitybooster-common.toml`.
- Runtime data: `docs/mods/reference/data/aeinfinitybooster.tsv` (2 rows).
