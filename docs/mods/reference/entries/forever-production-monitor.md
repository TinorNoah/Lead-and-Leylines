+++
path = "mods/forever-production-monitor.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Forever Production Monitor

Forever Production Monitor (`forever_production_monitor`, `ForeverProductionMonitor-1.21.1-NeoForge-5.0.1.jar`, `both` sides, MIT, author `Timo`) is an [applied-energistics-2](applied-energistics-2.md) diagnostics and telemetry addon. It registers **2** runtime items (`0` empty-obtain rows): the ME Production Monitor block and a Curios-equippable Production Tablet providing production/storage/fluid/energy statistics, alarm rules, a compact Mini HUD, crafting diagnostics, missing-channel device location, and an interactive 3D Network Map.

Required dependencies: `neoforge` `[21.1.249,)`, `minecraft` `[1.21.1]`, `ae2` `[19.2.17,20)`, `curios` `[9.5.1,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no server config file shipped, no KubeJS or quest references).
- **Client config (`forever_production_monitor-client.toml`):** Client-only HUD customization (`enabled = true`, `anchor = "TOP_LEFT"`, `mode = "ACTIVITY"` across `ACTIVITY`/`STORED`/`INCOMING`/`OUTGOING`/`FLUIDS`/`ENERGY`/`PINNED`, `theme = "FOREVER"` with 19 themes including `AE2`, `ORITECH`, `MEKANISM`, `CUSTOM`, etc., `scale = 1.0`, `opacity = 0.78`, `layout = "FULL"`, `animations = true`).
- **Curios slot:** Registers a dedicated player slot `production_tablet` (`size: 1`, `order: 250`, validator `curios:tag`) via `data/forever_production_monitor/curios/` and tags `forever_production_monitor:production_tablet` in `data/curios/tags/item/production_tablet.json`.
- **Tags:** `production_monitor` is tagged in `data/minecraft/tags/block/mineable/pickaxe.json` and `needs_iron_tool.json`.

## Technical behaviour

- **No mixins:** Pure NeoForge + AE2 API addon communicating via `MonitorNetwork` and `CraftingDiagnosticsNetwork` payloads.
- **Core subsystems:**
  - `ProductionMonitorBlockEntity` — aggregates ME network production, storage, incoming/outgoing rates, fluids, energy, and alarm rules.
  - `CraftingDiagnostics` / `CraftingDiagnosticsScreen` / `MonitorCraftAmountScreen` — live autocrafting diagnostics and direct craft requests.
  - `DeviceLocator` & `NetworkMapView` / `NetworkMapPathResolver` / `NetworkMapPerformanceCache` — interactive 3D network topology map and missing-channel highlighting.
  - `ProductionHud` / `TabletCurios` — renders the compact HUD while a linked `production_tablet` is equipped in the Curios slot.
- **Lang:** 477 keys (`22` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Monitoring block | `forever_production_monitor:production_monitor` | Shaped from `4× ae2:quartz_glass`, `2× ae2:fluix_glass_cable`, `2× ae2:fluix_crystal`, `ae2:calculation_processor` (`["GCG","FRF","GCG"]`). Needs iron pickaxe. |
| Wearable tool | `forever_production_monitor:production_tablet` | Shaped from `production_monitor`, `2× ae2:wireless_terminal`, `4× ae2:quartz_glass`, `ae2:calculation_processor`, `ae2:fluix_crystal`. Equips in the `production_tablet` Curios slot. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [curios](curios.md).

## Needs a runtime test

- Confirm `NetworkMapView` 3D rendering and polling rate stay light on large late-game ME networks.

## Evidence

- Jar metadata & data: `ForeverProductionMonitor-1.21.1-NeoForge-5.0.1.jar` (`META-INF/neoforge.mods.toml`, `data/forever_production_monitor/recipe/`, `data/forever_production_monitor/curios/`, `data/curios/tags/item/production_tablet.json`, `data/minecraft/tags/block/`).
- Decompiled source: `.cache/mod-reference/src/forever-production-monitor/main/de/timo/foreverproductionmonitor/` (35 files).
- Client config: Prism instance `config/forever_production_monitor-client.toml`.
- Runtime data: `docs/mods/reference/data/forever-production-monitor.tsv` (2 rows).
