+++
path = "mods/ae2-import-export-card.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE2 Import Export Card

AE2 Import Export Card (`ae2importexportcard`, `ae2importexportcard-1.21.1-1.9.1.jar`, `both` sides) adds three wireless-terminal upgrade cards (`import_card`, `export_card`, `block_picker_card`) that automatically push/pull items or middle-click-pick blocks directly from an AE2 network. It registers 3 TSV items (`0` empty-obtain items).

Required dependency: `ae2`. Bundled JarJar library: `GrandPower-3.0.2`. Ships 3 AE2 guide files (`assets/ae2/ae2guide/`).

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Server config (`.cache/mod-reference/server-config/ae2importexportcard-server.toml`):** `allowEnergyExport = true` (allows Applied Flux energy exports / terminal charging), `blockedItems = []`, `blockedFluids = []`.

## Technical behaviour

- **Mixins (`ae2importexportcard.mixins.json`):** `4` common (`MEStorageMenuMixin`, `WirelessTerminalItemMixin`, `SlotAccessor`, `AbstractContainerScreenAccessor`) and `2` client (`MEStorageScreenMixin`, `MinecraftMixin`).
- **Cards (from `assets/ae2/ae2guide/ae2importexportcard-index.md`):**
  - `import_card` — exports checked player inventory slots into the ME network; accepts AE2 Fuzzy and Inverter cards.
  - `export_card` — keeps checked player inventory slots stocked from the ME network; accepts Fuzzy, Speed (1 → full stack), and Crafting cards.
  - `block_picker_card` — extracts the aimed block from the ME network when pressing Pick Block.
- **Data footprint:** 4 recipes, 3 Curios compat files.
- **Lang:** 8 keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Terminal upgrade cards (3) | `ae2importexportcard:{block_picker_card,export_card,import_card}` | All craftable via `crafting_shaped`. |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Optional bridges:** [applied-flux](applied-flux.md) (terminal charging via `allowEnergyExport = true`), [curios](curios.md).

## Needs a runtime test

- Confirm `export_card` with `allowEnergyExport = true` safely charges wireless terminals and does not bypass Armageddon locks on pulled gear.

## Evidence

- Jar metadata & guide: `ae2importexportcard-1.21.1-1.9.1.jar` (`ae2importexportcard.mixins.json`, `assets/ae2/ae2guide/ae2importexportcard-index.md`, `META-INF/jarjar/`).
- Configs: `.cache/mod-reference/server-config/ae2importexportcard-server.toml`.
- Runtime data: `docs/mods/reference/data/ae2-import-export-card.tsv` (3 rows).
