+++
path = "mods/corn-delight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Corn Delight[Forge]

Corn Delight (`corn_delight`, `corn_delight-1.2.10-1.21.1.jar`, `both` sides, MIT License, author `MCMOD Modding Group`) adds corn crops, wild corn worldgen, village corn farms, and corn-based foods for [Farmer's Delight](farmers-delight.md) (`28` TSV rows: `1` block + `27` items / `1` empty-obtain; `56` lang keys, `0` mixins).

## In this pack

- **Build:** `corn_delight-1.2.10-1.21.1.jar` (`sha1:644fa3a8a9ea1be375c1aefff5cf919e36a7835f`, CurseForge `577805` / file `8021963`, `side = "both"`, `pack/mods/corn-delight.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1, 1.22)`), [Farmer's Delight](farmers-delight.md) (`farmersdelight` `[1.2.4a,)`, `AFTER`, `mandatory=true`), and `mysterious_mountain_lib` (`[1.1.6-1.21.1,)`, `AFTER`, `mandatory=true`).
- **Mixins:** None.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`corn_delight-common.toml`):**
  - `[general].genCornFarm = true` — adds corn farms to plains and taiga villages.
  - `[general].villagersTradeCorn = true` — Novice and Apprentice Farmers trade Corn Delight crops.

## Food and farming

The single empty-obtain item (`corn_delight:nachos_bowl`) is served in-world from placed `corn_delight:nachos_block`.

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Corn Crop | `corn_delight:corn_crop` | block, hardness `0` |
| Boiled Corn | `corn_delight:boiled_corn` | nut `6`, sat `0.2`; `farmersdelight:cooking` ×1 (`cooking/boiled_corn`) |
| Caramel Popcorn | `corn_delight:caramel_popcorn` | nut `5`, sat `0.6`; `crafting_shapeless` ×1, `farmersdelight:cooking` ×1 |
| Classic Corn Dog | `corn_delight:classic_corn_dog` | nut `10`, sat `0.9`; `crafting_shapeless` ×1, `farmersdelight:cooking` ×1 |
| Cob Pipe | `corn_delight:cob_pipe` | `crafting_shapeless` ×1 (`cob_pipe`) |
| Maize | `corn_delight:corn` | nut `2`, sat `0.2`; `crafting_shapeless` ×1, mined `corn_crop`, loot `shipwreck_supply`, `village_house` |
| Corn Crate | `corn_delight:corn_crate` | `crafting_shaped` ×1; mined `corn_crate` |
| Corn Dog | `corn_delight:corn_dog` | nut `8`, sat `0.9`; `farmersdelight:cooking` ×1 (`cooking/corn_dog`) |
| Bag of Corn Kernel | `corn_delight:corn_kernel_bag` | `crafting_shaped` ×1; mined `corn_kernel_bag` |
| Corn Popsicle | `corn_delight:corn_popsicle` | nut `4`, sat `0.2`; `crafting_shaped` ×1 (`corn_popsicle`) |
| Corn Kernel | `corn_delight:corn_seeds` | nut `1`, sat `0.2`; cutting/crafting; mined `corn_crop`, `wild_corn`; loot `shipwreck_supply`, `village_house` |
| Corn Soup | `corn_delight:corn_soup` | nut `10`, sat `0.9`; `farmersdelight:cooking` ×1 (`cooking/corn_soup`) |
| Cornbread | `corn_delight:cornbread` | nut `4`, sat `0.5`; campfire/smelting/smoking (`cornbread` +2) |
| Cornbread Batter | `corn_delight:cornbread_batter` | nut `1`, sat `0.2`; `crafting_shapeless` ×1 (`cornbread_batter`) |
| Cornbread Stuffing | `corn_delight:cornbread_stuffing` | nut `12`, sat `1`; `farmersdelight:cooking` ×1 (`cooking/cornbread_stuffing`) |
| Corncob | `corn_delight:corncob` | `ars_unification:cut` ×1, `farmersdelight:cutting` ×1 (`cutting/corn` +1) |
| Creamed Corn | `corn_delight:creamed_corn` | nut `7`, sat `0.5`; `farmersdelight:cooking` ×1 (`cooking/creamed_corn`) |
| Creamy Corn Drink | `corn_delight:creamy_corn_drink` | nut `2`, sat `0.6`; `farmersdelight:cooking` ×1 (`cooking/creamy_corn_drink`) |
| Grilled Corn | `corn_delight:grilled_corn` | nut `6`, sat `0.2`; campfire/smelting/smoking (`grilled_corn` +2) |
| Nachos (feast) | `corn_delight:nachos_block` | `farmersdelight:cooking` ×1 (`cooking/nachos_block`); mined `nachos_block` |
| Nachos | `corn_delight:nachos_bowl` | nut `12`, sat `1` — served from placed `corn_delight:nachos_block` |
| Popcorn | `corn_delight:popcorn` | nut `3`, sat `0.5`; campfire/smelting/smoking (`popcorn` +2) |
| Popcorn Bucket | `corn_delight:popcorn_box` | `crafting_shapeless` ×1 (`popcorn_box`) |
| Taco | `corn_delight:taco` | nut `12`, sat `0.8`; `crafting_shapeless` ×1 (`taco`) |
| Tortilla | `corn_delight:tortilla` | nut `3`, sat `0.4`; campfire/smelting/smoking (`tortilla` +2) |
| Tortilla Chip | `corn_delight:tortilla_chip` | nut `1`, sat `0.1`; `ars_unification:cut` ×1, `farmersdelight:cutting` ×1 |
| Raw Tortilla | `corn_delight:tortilla_raw` | nut `1`, sat `0.2`; `crafting_shaped` ×1 (`tortilla_raw`) |
| Wild Corn | `corn_delight:wild_corn` | mined `corn_delight:wild_corn` |

## Technical behaviour

- **Data:** `58` recipes, `39` advancements, `9` loot tables, `7` structure NBTs, `2` biome modifiers, `2` configured/placed features, `2` loot modifiers (`shipwreck_supply`, `village_house`), `sereneseasons` crop tags, and `4` `neoforge:data_maps`.
- **Known client asset issue (`docs/mods/known-client-asset-issues.md:48`):** `4` missing texture references to `farmersdelight:block/tray_top` on the nachos block model.
- **Metadata note:** `pack.mcmeta` ships template `"examplemod resources"` with legacy `pack_format = 8`.

## Integrations

- **Required:** [Farmer's Delight](farmers-delight.md) and `mysterious_mountain_lib`.
- **Optional tag compat:** `sereneseasons`.

## Evidence

- `pack/mods/corn-delight.pw.toml` (`corn_delight-1.2.10-1.21.1.jar`, sha1 `644fa3a8a9ea1be375c1aefff5cf919e36a7835f`, CurseForge `577805` / `8021963`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and jar data folders.
- Runtime config: `corn_delight-common.toml`.
- Runtime inventory: `docs/mods/reference/data/corn-delight.tsv` (`1` block, `27` items, `1` empty-obtain).
