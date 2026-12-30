+++
path = "mods/mekanism-robit-workforce.pw.toml"
kind = "content"
status = "verified"
evidence = ["source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# mekanism-robit-workforce

Mekanism Robit Workforce (`mekrobits`, `mekrobits-NEOFORGE-1.0.0-1.21.1.jar`, `both` sides) adds 2 job cards (`courier_card`, `farmer_card`) and 4 upgrade modules (`battery_module`, `magnet_module`, `range_module`, `servo_module`) so Mekanism's Robit can autonomously haul items between containers or farm crops and return to its Chargepad to recharge.

Required dependencies: `mekanism`. No mixins, no villager trades, and no worldgen.

## In this pack

- **No pack overrides or scripts:** `mekrobits` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Config (`config/mekrobitsconfig.properties`, generated at runtime):** None committed or captured in `.cache/mod-reference/server-config/`. Code defaults in `ModConfigs.java`:
  - Range & area: `WORK_RADIUS = 32`, `RANGE_MODULE_BONUS = 16`/module, `AREA_MAX_HORIZONTAL = 33`, `AREA_MAX_VERTICAL = 9`, `MAX_STATIONS = 8`, `CARGO_STACKS = 9`.
  - Timing & pathing: `ACTION_TICKS = 8`, `STUCK_TICKS = 200`, `UNREACHABLE_TICKS = 6000`, `SCAN_BLOCKS_PER_TICK = 256`, `IDLE_RESCAN_TICKS = 60`, `PATH_FOLLOW_RANGE = 48`.
  - Energy (Joules): `MOVE_COST = 10`/block, `COURIER_STACK_COST = 250`, `FARMER_HARVEST_COST = 500`, `FARMER_PLANT_COST = 100`, `FARMER_TILL_COST = 200`, `FARMER_BONEMEAL_COST = 100`, `RETURN_THRESHOLD = 0.2`, `RESUME_THRESHOLD = 0.95`.
  - Modules: `SERVO_SPEED_BONUS = 0.15`, `BATTERY_CAPACITY = 100000` J, `MAGNET_RADIUS = 8`.
  - Chunk loading: `CHUNK_LOADING = "upgrade"`, `ANCHOR_MAX_CHUNKS_PER_ROBIT = 25`, `ANCHOR_MAX_ROBITS_PER_OWNER = 8`, `ANCHOR_COST = 0`, `ANCHOR_STALE_TICKS = 12000`.

### Problems found

- **No technical issues found:** Clean NeoForge `TicketController` (`mekrobits:robit_anchor`), zero mixins, respects `MekanismConfig.general.allowChunkloading`.
- **Custom `.properties` config:** Uses `config/mekrobitsconfig.properties` (`RobitWorkforceConfig.java`) instead of NeoForge TOML specs.

## Technical behaviour

- **Chunk loading (`RobitAnchors.java`):** Registers `TicketController` `mekrobits:robit_anchor`. With `CHUNK_LOADING = "upgrade"` (default), only activates when Mekanism's `allowChunkloading` is enabled AND the Robit has Mekanism's Anchor Upgrade installed, a valid unpaused job, and is not following. Holds its home chunk, job area chunks, linked station chunks, and a 3×3 around itself. If required chunks exceed `25` or owner holds `>= 8` chunk-loading Robits, it holds none (`anchorLimited = true`). Stale entries are swept after `12000` ticks.
- **Sable / Ponder / JEI compat:** Ships optional compat hooks for JEI (`WorkforceJeiPlugin`), Ponder (`RobitPonderPlugin`), Remastered (`RemasteredCompat`), and Sable sub-levels (`SableSubLevels`).
- **Extensible tags:** Jar ships empty `data/mekrobits/tags/block/farmer_harvestable.json` and `data/mekrobits/tags/item/farmer_plantable.json` for custom crop/seed additions.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Job cards | `mekrobits:{courier_card,farmer_card}` | Crafted with `mekanism:alloy_infused` + `mekanism:basic_control_circuit` + hoppers (`courier`) or seeds + iron hoe (`farmer`). Link areas/stations and sneak-right-click a Robit to install. |
| Upgrade modules | `mekrobits:{battery_module,magnet_module,range_module,servo_module}` | Crafted with glass + `mekanism:basic_control_circuit` + redstone block (`+100k J`), iron ingot (`8`-block item pickup), ender pearl (`+16` work radius), or sugar (`+15%` speed). |

## Integrations

- **Dependencies:** `mekanism` (reads `MekanismConfig.general.allowChunkloading` and Anchor Upgrade).
- **Optional compat:** JEI, Ponder, Sable sub-levels.

## Needs a runtime test

- Confirm Farmer/Courier Robits behave cleanly with modded crops (via `farmer_harvestable` / `farmer_plantable` tags if needed) and verify `ANCHOR_MAX_CHUNKS_PER_ROBIT` / `ANCHOR_MAX_ROBITS_PER_OWNER` caps match server chunk-loading policy.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/mekanism-robit-workforce/main/com/thanatoros/mekrobits/`: `config/{ModConfigs,RobitWorkforceConfig}.java`, `common/anchor/RobitAnchors.java`, `common/item/ModuleType.java`.
- Jar data: `mekrobits-NEOFORGE-1.0.0-1.21.1.jar` (`data/mekrobits/recipe/*.json`, `data/mekrobits/tags/{block,item}/*.json`).
- Runtime data: `docs/mods/reference/data/mekanism-robit-workforce.tsv`.
