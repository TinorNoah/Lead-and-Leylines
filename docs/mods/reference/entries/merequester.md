+++
path = "mods/merequester.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# ME Requester

ME Requester (`merequester`, `merequester-neoforge-1.21.1-1.5.1.jar`, `both` sides, LGPL-3.0, author `Almost Reliable`) keeps configured items and fluids automatically stocked in an [applied-energistics-2](applied-energistics-2.md) network by triggering autocrafting jobs when levels drop below target thresholds. It registers **3** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.169,)`, `minecraft` `[1.21.1,)`, `ae2` `[19.2.13,)`. Optional: `ae2wtlib` `[19.2.5,)` (present). Bundled JarJar libraries: none.

## In this pack

- **Quest (`pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:514`):** Requests `merequester:requester`.
- **Pack overrides:** None under `pack/` (no KubeJS or config overrides).
- **Stale doc note:** `docs/mods/content.md:91` still lists `merequester-neoforge-1.21.1-1.5.0.jar` instead of `1.5.1`.
- **Common config (`.cache/mod-reference/server-config/merequester-common.toml`, all defaults):**
  - `requester.requests = 5` (requests per ME Requester block, range `1`–`64`).
  - `requester.idle_energy = 5.0` AE/t.
  - `requester.require_channel = true`.
- **In-game guide:** Ships 1 AE2 GuideME page (`assets/merequester/ae2guide/merequester.md`).

## Technical behaviour

- **Mixins (`merequester.mixins.json`):** `0` common, `3` client accessor mixins, `0` server:
  - `accessors.EditBoxMixin`, `accessors.SlotMixin`, `accessors.WidgetContainerMixin`.
- **Tags:** `data/ae2/tags/data_component_type/exported_settings.json` registers `merequester:exported_requests` (so memory cards copy requester settings); `data/minecraft/tags/block/mineable/pickaxe.json` tags `merequester:requester`.
- **AE2WTLib integration:** All 5 recipes under `data/merequester/recipe/wireless/` are gated on `neoforge:mod_loaded` `ae2wtlib` (active in this pack), allowing `wireless_requester_terminal` to combine/upgrade into `ae2wtlib:wireless_universal_terminal`.
- **Lang:** 27 keys (`20` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Auto-stocking block | `merequester:requester` | Quest item (`tech_applied_energistics.snbt:514`). Shaped from `2× #c:ingots/iron`, `#ae2:interface`, `2× ae2:crafting_accelerator`, `ae2:engineering_processor`, `2× #c:ingots/copper`, `minecraft:amethyst_shard`. Holds `5` requests (`5.0` AE/t, requires channel). |
| Terminal part | `merequester:requester_terminal` | Shapeless: `#ae2:illuminated_panel` + `ae2:logic_processor` + `merequester:requester`. |
| Wireless terminal | `merequester:wireless_requester_terminal` | Shaped (`ae2:wireless_receiver` + `merequester:requester_terminal` + `ae2:dense_energy_cell`; requires `ae2wtlib`). Combinable into `ae2wtlib:wireless_universal_terminal`. |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Optional (active):** [applied-energistics-2-wireless-terminals](applied-energistics-2-wireless-terminals.md) (`wireless/combine_*`, `upgrade_requester`).

## Needs a runtime test

- Update stale jar filename `1.5.0` → `1.5.1` in `docs/mods/content.md:91`.

## Evidence

- Jar metadata & data: `merequester-neoforge-1.21.1-1.5.1.jar` (`META-INF/neoforge.mods.toml`, `merequester.mixins.json`, `data/merequester/recipe/`, `data/ae2/tags/data_component_type/exported_settings.json`).
- Pack files: `pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:514`.
- Config: `.cache/mod-reference/server-config/merequester-common.toml`.
- Runtime data: `docs/mods/reference/data/merequester.tsv` (3 rows).
