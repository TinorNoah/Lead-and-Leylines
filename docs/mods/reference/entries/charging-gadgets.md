+++
path = "mods/charging-gadgets.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Charging Gadgets

Charging Gadgets (`charginggadgets`, `charginggadgets-1.14.1.jar`, `both` sides, MIT, authors `Direwolf20, ErrorMikey`) adds a single coal/fuel-burning FE Charging Station block for recharging tools and gadgets. It registers **1** runtime item (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.0,)`, `minecraft` `[1.21,1.22)`. Bundled JarJar libraries: none.

## In this pack

- **Quest (`pack/config/ftbquests/quests/chapters/useful_mods.snbt:907`):** Requests `charginggadgets:charging_station`.
- **Pack overrides:** None under `pack/` (no KubeJS or config overrides).
- **Server config (`.cache/mod-reference/server-config/charginggadgets-server.toml`, default):** `general.chargerMaxEnergy = 1000000` FE.

## Technical behaviour

- **No mixins.**
- **Charging Station (`ChargingStationTile.java`):**
  - Converts furnace fuel (`RecipeType.SMELTING` burn time) into **`625` FE/tick** over `floor(burnTime / 50)` ticks (e.g., coal = `32` ticks → `20,000` FE).
  - Charges any slotted item exposing `Capabilities.EnergyStorage.ITEM` at up to **`2,500` FE/tick**.
  - Preserves crafting remaining items (e.g., lava buckets leave empty buckets).
- **Tags:** `data/minecraft/tags/block/mineable/pickaxe.json`.
- **Lang:** 5 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Charger block | `charginggadgets:charging_station` | Quest item (`useful_mods.snbt:907`). Shaped: `4× #c:ingots/iron`, `2× #c:dusts/redstone`, `2× #c:gems/lapis`, `#c:storage_blocks/coal` (`["iri","drd","ili"]`). |

## Integrations

- **Related:** [mining-gadgets](mining-gadgets.md) (same authors; charges Mining Gadgets cleanly).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `charginggadgets-1.14.1.jar` (`META-INF/neoforge.mods.toml`, `data/charginggadgets/recipe/charging_station.json`).
- Decompiled source: `.cache/mod-reference/src/charging-gadgets/main/com/direwolf20/charginggadgets/blocks/chargingstation/ChargingStationTile.java`.
- Pack files: `pack/config/ftbquests/quests/chapters/useful_mods.snbt:907`.
- Config: `.cache/mod-reference/server-config/charginggadgets-server.toml`.
- Runtime data: `docs/mods/reference/data/charging-gadgets.tsv` (1 row).
