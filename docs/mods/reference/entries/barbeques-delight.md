+++
path = "mods/barbeques-delight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Barbeque's Delight [Forge/NeoForge]

Barbeque's Delight (`barbequesdelight`, `barbequesdelight-1.3.0.jar`, `both` sides, LGPL-2.1, author `lcy0x1`) adds grills, skewers, seasoning sauces/powders, and kebabs for [Farmer's Delight](farmers-delight.md) (`33` `item` TSV rows / `7` empty-obtain; `61` lang keys, `0` configs).

## In this pack

- **Build:** `barbequesdelight-1.3.0.jar` (`sha1:b69ee6fdd97d0d01eb0a6e9996912457226da909`, CurseForge `1007788` / file `8004721`, `side = "both"`, `pack/mods/barbeques-delight.pw.toml`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `Registrate-MC1.21-1.3.0+67.jar`, `l2core-3.0.8+1.jar`, `l2modularblocks-3.0.0+4.jar`, `l2serial-3.0.9+5.jar`.
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.61,)`), `minecraft` (`[1.21.1,1.22)`), and [Farmer's Delight](farmers-delight.md) (`farmersdelight` `[1.2.4,)`, `AFTER`, `mandatory=true`).
- **Mixins (`barbequesdelight.mixins.json`, `1` common, `0` client, `0` server):** `CuttingBoardBlockMixin` (allows `SeasoningItem` to sprinkle seasoning onto items on Farmer's Delight's Cutting Board).
- **Pack overrides / configs:** None.

## Food and farming

Of the `7` empty-obtain items, `6` seasonings (`barbeque_sauce`, `buffalo_sauce`, `chili_powder`, `cumin_powder`, `honey_mustard_sauce`, `pepper_powder`) are sold by level-1 Butcher villagers (`12` emeralds, max `4` uses, `BBQGeneralEventHandlers.java`), and `barbequesdelight:burnt_skewer` results from overcooking on the Grill.

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Barbeque Sauce | `barbequesdelight:barbeque_sauce` | durability 16 |
| Ingredients Basin | `barbequesdelight:basin` | recipe stonecutting×1 [barbequesdelight:basin_from_logs_stonecutting]; mined barbequesdelight:basin |
| Bibimbap | `barbequesdelight:bibimbap` | nutrition 16, saturation 22.4; recipe barbequesdelight:combine×1 [barbequesdelight:bibimbap] |
| Buffalo Sauce | `barbequesdelight:buffalo_sauce` | durability 16 |
| Burnt Skewer | `barbequesdelight:burnt_skewer` | nutrition 4, saturation 1.6 |
| Chili Powder | `barbequesdelight:chili_powder` | durability 64 |
| Cumin Powder | `barbequesdelight:cumin_powder` | durability 64 |
| Grill | `barbequesdelight:grill` | recipe crafting_shaped×1 [barbequesdelight:grill]; mined barbequesdelight:grill |
| Grilled Beef Skewer | `barbequesdelight:grilled_beef_skewer` | nutrition 8, saturation 11.2; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_beef_skewer] |
| Grilled Chicken Skewer | `barbequesdelight:grilled_chicken_skewer` | nutrition 7, saturation 9.8; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_chicken_skewer] |
| Grilled Cod Skewer | `barbequesdelight:grilled_cod_skewer` | nutrition 7, saturation 14; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_cod_skewer] |
| Grilled Lamb Skewer | `barbequesdelight:grilled_lamb_skewer` | nutrition 12, saturation 19.2; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_lamb_skewer] |
| Grilled Mushroom Skewer | `barbequesdelight:grilled_mushroom_skewer` | nutrition 6, saturation 4.8; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_mushroom_skewer] |
| Grilled Pork Sausage Skewer | `barbequesdelight:grilled_pork_sausage_skewer` | nutrition 8, saturation 11.2; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_pork_sausage_skewer] |
| Grilled Potato Skewer | `barbequesdelight:grilled_potato_skewer` | nutrition 6, saturation 7.2; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_potato_skewer] |
| Grilled Rabbit Skewer | `barbequesdelight:grilled_rabbit_skewer` | nutrition 10, saturation 16; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_rabbit_skewer] |
| Grilled Salmon Skewer | `barbequesdelight:grilled_salmon_skewer` | nutrition 7, saturation 14; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_salmon_skewer] |
| Grilled Vegetable Skewer | `barbequesdelight:grilled_vegetable_skewer` | nutrition 5, saturation 5; recipe barbequesdelight:grilling×1 [barbequesdelight:recipes/grilling/grilled_vegetable_skewer] |
| Honey Mustard Sauce | `barbequesdelight:honey_mustard_sauce` | durability 16 |
| Kebab Sandwich | `barbequesdelight:kebab_sandwich` | nutrition 14, saturation 19.6; recipe barbequesdelight:combine×1 [barbequesdelight:kebab_sandwich] |
| Kebab Wrap | `barbequesdelight:kebab_wrap` | nutrition 8, saturation 11.2; recipe barbequesdelight:combine×1 [barbequesdelight:kebab_wrap] |
| Pepper Powder | `barbequesdelight:pepper_powder` | durability 64 |
| Raw Beef Skewer | `barbequesdelight:raw_beef_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_beef_skewer] |
| Raw Chicken Skewer | `barbequesdelight:raw_chicken_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_chicken_skewer] |
| Raw Cod Skewer | `barbequesdelight:raw_cod_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_cod_skewer] |
| Raw Lamb Skewer | `barbequesdelight:raw_lamb_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_lamb_skewer] |
| Raw Mushroom Skewer | `barbequesdelight:raw_mushroom_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_mushroom_skewer] |
| Raw Pork Sausage Skewer | `barbequesdelight:raw_pork_sausage_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_pork_sausage_skewer] |
| Raw Potato Skewer | `barbequesdelight:raw_potato_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_potato_skewer] |
| Raw Rabbit Skewer | `barbequesdelight:raw_rabbit_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_rabbit_skewer] |
| Raw Salmon Skewer | `barbequesdelight:raw_salmon_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_salmon_skewer] |
| Raw Vegetable Skewer | `barbequesdelight:raw_vegetable_skewer` | recipe barbequesdelight:skewering×1 [barbequesdelight:recipes/skewering/raw_vegetable_skewer] |
| Tray | `barbequesdelight:tray` | recipe stonecutting×1 [barbequesdelight:tray_from_logs_stonecutting]; mined barbequesdelight:tray |

## Technical behaviour

- **Data:** `31` advancements, `30` recipes, `5` loot tables, `3` `neoforge:data_maps`, `3` item tags, `4` block tags, and `carryon` block tags.
- **Doc alignment:** Matches `docs/mods/content.md:52`.

## Integrations

- **Required:** [Farmer's Delight](farmers-delight.md).
- **Bundled:** `l2core`, `l2modularblocks`, `l2serial`, `Registrate`.
- **Tag compat:** `carryon`.

## Evidence

- `pack/mods/barbeques-delight.pw.toml` (`barbequesdelight-1.3.0.jar`, sha1 `b69ee6fdd97d0d01eb0a6e9996912457226da909`, CurseForge `1007788` / `8004721`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and decompiled `BBQGeneralEventHandlers.java` + `CuttingBoardBlockMixin.java`.
- Runtime inventory: `docs/mods/reference/data/barbeques-delight.tsv` (`33` items, `7` empty-obtain).
