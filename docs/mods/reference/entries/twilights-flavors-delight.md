+++
path = "mods/twilights-flavors-delight.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "runtime-data", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Twilight's Flavors & Delight

Twilight's Flavors & Delight (`twilightdelight`, `twilightdelight-3.2.10.jar`, `both` sides, LGPL-2.1, author `lcy0x1`) bridges [The Twilight Forest](the-twilight-forest.md) and [Farmer's Delight](farmers-delight.md) with boss/biome dishes, Twilight Rich Soil, themed candle cakes, status effects, and a Patchouli guide (`261` TSV rows: `69` blocks, `8` effects, `1` entity-other, `183` items / `16` empty-obtain; `310` lang keys).

## In this pack

- **Build:** `twilightdelight-3.2.10.jar` (`sha1:f10fcbf38d1bd18786d866da8598ff0dfbcfca61`, CurseForge `871735` / file `9728535`, `side = "both"`, `pack/mods/twilights-flavors-delight.pw.toml`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `Registrate-MC1.21-1.3.0+67.jar`, `l2core-3.0.8+16.jar`, `l2modularblocks-3.0.0.jar`, `l2serial-3.0.9.jar`.
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.62,)`), `minecraft` (`[1.21,1.22)`), [Farmer's Delight](farmers-delight.md) (`farmersdelight` `[1.3,)`, `AFTER`, `mandatory=true`), and [The Twilight Forest](the-twilight-forest.md) (`twilightforest` `[4.7.3032,)`, `AFTER`, `mandatory=true`).
- **Mixins (`twilightdelight.mixins.json`, `15` common, `1` client, `0` server):** Common `AbstractCookingRecipeMixin`, `AbstractStoveBlockEntityAccessor`, `AddItemModifierAccessor`, `CookingPotBlockEntityMixin`, `CookingPotMenuMixin`, `CuttingBoardBlockEntityMixin`, `EntityMixin`, `ItemAccessor`, `ItemEntityMixin`, `KeepRichSoilGiantTreeMixin`, `KeepRichSoilTreeMixin`, `LootTableProviderMixin`, `RichSoilBlockMixin`, `SkilletBlockEntityMixin`, `TDLootTableAccessor`; client `CuttingBoardRendererMixin`.
- **Pack override:** `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/twilightdelight/patchouli_books/twilight_guide/en_us/entries/tricks/twilight_rich_soil.json` updates the Twilight Rich Soil Patchouli guide entry.
- **Runtime configs:**
  - `twilightdelight-server.toml`: `effectRange = 6`, `auroraRange = 24`, `richSoilTrials = 5`.
  - `twilightdelight-client.toml`: `auroraPeriod = 30`.

## Food and farming

### Status effects and projectile entities (`9` rows)

| Name | ID | Notes |
| --- | --- | --- |
| Aurora Glowing | `twilightdelight:aurora_glowing` | — |
| Fire Range | `twilightdelight:fire_range` | — |
| Fragile Snowflake | `twilightdelight:fragile_snowflake` | misc |
| Frozen Range | `twilightdelight:frozen_range` | — |
| Lich Charge | `twilightdelight:lich_charge` | — |
| Phantom Blessing | `twilightdelight:phantom_blessing` | — |
| Poison Range | `twilightdelight:poison_range` | — |
| Temporal Sadness | `twilightdelight:temporal_sadness` | — |
| Twilight Aura | `twilightdelight:twilight_aura` | — |

### Blocks (`69` `block` rows, mostly candle cake variants)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Aurora Candle Cake | `twilightdelight:aurora_candle_cake` | hardness 0.5 |
| Black Aurora Candle Cake | `twilightdelight:black_aurora_candle_cake` | hardness 0.5 |
| Black Glacier Candle Cake | `twilightdelight:black_glacier_candle_cake` | hardness 0.5 |
| Black Phytochemical Candle Cake | `twilightdelight:black_phytochemical_candle_cake` | hardness 0.5 |
| Black Torchberry Candle Cake | `twilightdelight:black_torchberry_candle_cake` | hardness 0.5 |
| Blue Aurora Candle Cake | `twilightdelight:blue_aurora_candle_cake` | hardness 0.5 |
| Blue Glacier Candle Cake | `twilightdelight:blue_glacier_candle_cake` | hardness 0.5 |
| Blue Phytochemical Candle Cake | `twilightdelight:blue_phytochemical_candle_cake` | hardness 0.5 |
| Blue Torchberry Candle Cake | `twilightdelight:blue_torchberry_candle_cake` | hardness 0.5 |
| Brown Aurora Candle Cake | `twilightdelight:brown_aurora_candle_cake` | hardness 0.5 |
| Brown Glacier Candle Cake | `twilightdelight:brown_glacier_candle_cake` | hardness 0.5 |
| Brown Phytochemical Candle Cake | `twilightdelight:brown_phytochemical_candle_cake` | hardness 0.5 |
| Brown Torchberry Candle Cake | `twilightdelight:brown_torchberry_candle_cake` | hardness 0.5 |
| Cyan Aurora Candle Cake | `twilightdelight:cyan_aurora_candle_cake` | hardness 0.5 |
| Cyan Glacier Candle Cake | `twilightdelight:cyan_glacier_candle_cake` | hardness 0.5 |
| Cyan Phytochemical Candle Cake | `twilightdelight:cyan_phytochemical_candle_cake` | hardness 0.5 |
| Cyan Torchberry Candle Cake | `twilightdelight:cyan_torchberry_candle_cake` | hardness 0.5 |
| Fiddlehead Clump Upper | `twilightdelight:fiddlehead_clump_upper` | hardness 0 |
| Glacier Candle Cake | `twilightdelight:glacier_candle_cake` | hardness 0.5 |
| Gray Aurora Candle Cake | `twilightdelight:gray_aurora_candle_cake` | hardness 0.5 |
| Gray Glacier Candle Cake | `twilightdelight:gray_glacier_candle_cake` | hardness 0.5 |
| Gray Phytochemical Candle Cake | `twilightdelight:gray_phytochemical_candle_cake` | hardness 0.5 |
| Gray Torchberry Candle Cake | `twilightdelight:gray_torchberry_candle_cake` | hardness 0.5 |
| Green Aurora Candle Cake | `twilightdelight:green_aurora_candle_cake` | hardness 0.5 |
| Green Glacier Candle Cake | `twilightdelight:green_glacier_candle_cake` | hardness 0.5 |
| Green Phytochemical Candle Cake | `twilightdelight:green_phytochemical_candle_cake` | hardness 0.5 |
| Green Torchberry Candle Cake | `twilightdelight:green_torchberry_candle_cake` | hardness 0.5 |
| Light Blue Aurora Candle Cake | `twilightdelight:light_blue_aurora_candle_cake` | hardness 0.5 |
| Light Blue Glacier Candle Cake | `twilightdelight:light_blue_glacier_candle_cake` | hardness 0.5 |
| Light Blue Phytochemical Candle Cake | `twilightdelight:light_blue_phytochemical_candle_cake` | hardness 0.5 |
| Light Blue Torchberry Candle Cake | `twilightdelight:light_blue_torchberry_candle_cake` | hardness 0.5 |
| Light Gray Aurora Candle Cake | `twilightdelight:light_gray_aurora_candle_cake` | hardness 0.5 |
| Light Gray Glacier Candle Cake | `twilightdelight:light_gray_glacier_candle_cake` | hardness 0.5 |
| Light Gray Phytochemical Candle Cake | `twilightdelight:light_gray_phytochemical_candle_cake` | hardness 0.5 |
| Light Gray Torchberry Candle Cake | `twilightdelight:light_gray_torchberry_candle_cake` | hardness 0.5 |
| Lime Aurora Candle Cake | `twilightdelight:lime_aurora_candle_cake` | hardness 0.5 |
| Lime Glacier Candle Cake | `twilightdelight:lime_glacier_candle_cake` | hardness 0.5 |
| Lime Phytochemical Candle Cake | `twilightdelight:lime_phytochemical_candle_cake` | hardness 0.5 |
| Lime Torchberry Candle Cake | `twilightdelight:lime_torchberry_candle_cake` | hardness 0.5 |
| Magenta Aurora Candle Cake | `twilightdelight:magenta_aurora_candle_cake` | hardness 0.5 |
| Magenta Glacier Candle Cake | `twilightdelight:magenta_glacier_candle_cake` | hardness 0.5 |
| Magenta Phytochemical Candle Cake | `twilightdelight:magenta_phytochemical_candle_cake` | hardness 0.5 |
| Magenta Torchberry Candle Cake | `twilightdelight:magenta_torchberry_candle_cake` | hardness 0.5 |
| Orange Aurora Candle Cake | `twilightdelight:orange_aurora_candle_cake` | hardness 0.5 |
| Orange Glacier Candle Cake | `twilightdelight:orange_glacier_candle_cake` | hardness 0.5 |
| Orange Phytochemical Candle Cake | `twilightdelight:orange_phytochemical_candle_cake` | hardness 0.5 |
| Orange Torchberry Candle Cake | `twilightdelight:orange_torchberry_candle_cake` | hardness 0.5 |
| Phytochemical Candle Cake | `twilightdelight:phytochemical_candle_cake` | hardness 0.5 |
| Pink Aurora Candle Cake | `twilightdelight:pink_aurora_candle_cake` | hardness 0.5 |
| Pink Glacier Candle Cake | `twilightdelight:pink_glacier_candle_cake` | hardness 0.5 |
| Pink Phytochemical Candle Cake | `twilightdelight:pink_phytochemical_candle_cake` | hardness 0.5 |
| Pink Torchberry Candle Cake | `twilightdelight:pink_torchberry_candle_cake` | hardness 0.5 |
| Purple Aurora Candle Cake | `twilightdelight:purple_aurora_candle_cake` | hardness 0.5 |
| Purple Glacier Candle Cake | `twilightdelight:purple_glacier_candle_cake` | hardness 0.5 |
| Purple Phytochemical Candle Cake | `twilightdelight:purple_phytochemical_candle_cake` | hardness 0.5 |
| Purple Torchberry Candle Cake | `twilightdelight:purple_torchberry_candle_cake` | hardness 0.5 |
| Red Aurora Candle Cake | `twilightdelight:red_aurora_candle_cake` | hardness 0.5 |
| Red Glacier Candle Cake | `twilightdelight:red_glacier_candle_cake` | hardness 0.5 |
| Red Phytochemical Candle Cake | `twilightdelight:red_phytochemical_candle_cake` | hardness 0.5 |
| Red Torchberry Candle Cake | `twilightdelight:red_torchberry_candle_cake` | hardness 0.5 |
| Torchberry Candle Cake | `twilightdelight:torchberry_candle_cake` | hardness 0.5 |
| White Aurora Candle Cake | `twilightdelight:white_aurora_candle_cake` | hardness 0.5 |
| White Glacier Candle Cake | `twilightdelight:white_glacier_candle_cake` | hardness 0.5 |
| White Phytochemical Candle Cake | `twilightdelight:white_phytochemical_candle_cake` | hardness 0.5 |
| White Torchberry Candle Cake | `twilightdelight:white_torchberry_candle_cake` | hardness 0.5 |
| Yellow Aurora Candle Cake | `twilightdelight:yellow_aurora_candle_cake` | hardness 0.5 |
| Yellow Glacier Candle Cake | `twilightdelight:yellow_glacier_candle_cake` | hardness 0.5 |
| Yellow Phytochemical Candle Cake | `twilightdelight:yellow_phytochemical_candle_cake` | hardness 0.5 |
| Yellow Torchberry Candle Cake | `twilightdelight:yellow_torchberry_candle_cake` | hardness 0.5 |

### Items, foods, and utensils (`183` `item` rows)

The `16` empty-obtain items (`twilightdelight:antler`, `twilightdelight:bowl_of_chaos_stew`, `twilightdelight:bowl_of_ghastling_mousse_cake`, `twilightdelight:bowl_of_yeti_borscht`, `twilightdelight:helmet_crab_claw`, `twilightdelight:omazeo`, `twilightdelight:plate_of_delicious_in_maze`, `twilightdelight:plate_of_fiery_snakes`, `twilightdelight:plate_of_lily_chicken`, `twilightdelight:plate_of_meef_wellington`, `twilightdelight:plate_of_saucy_grilled_naga`, `twilightdelight:raw_tomahawk_smeak`, `twilightdelight:raw_tomahawk_smeaxe`, `twilightdelight:raw_yeti_meat`, `twilightdelight:redcanp`, `twilightdelight:twilight_rich_soil_farmland`) come from feast servings, global-loot-modifier mob drops (`data/twilightdelight/loot_modifiers/`), tilled `twilight_rich_soil_farmland`, and special items.

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Antler | `twilightdelight:antler` | — |
| Antler Bow | `twilightdelight:antler_bow` | durability 1384; recipe crafting_shaped×1 [twilightdelight:antler_bow] |
| Antler Wine | `twilightdelight:antler_wine` | nutrition 4, saturation 2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/antler_wine] |
| Aurora Cake | `twilightdelight:aurora_cake` | recipe crafting_shaped×1, crafting_shapeless×1 [twilightdelight:neapolitan/aurora_cake (+1)] |
| Aurora Cake Slice | `twilightdelight:aurora_cake_slice` | nutrition 1, saturation 0.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Aurora Ice Cream | `twilightdelight:aurora_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/aurora_ice_cream] |
| Aurora Milkshake | `twilightdelight:aurora_milkshake` | nutrition 3, saturation 3.6; recipe crafting_shapeless×2 [twilightdelight:neapolitan/aurora_milkshake (+1)] |
| Aurora Pie | `twilightdelight:aurora_pie` | recipe crafting_shaped×2 [twilightdelight:aurora_pie (+1)] |
| Aurora Pie Slice | `twilightdelight:aurora_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Aurora Snowflake Cheese Sandwich | `twilightdelight:aurora_snowflake_cheese_sandwich` | nutrition 9, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:aurora_snowflake_cheese_sandwich] |
| Aurora Snowflake Crystal Dumplings | `twilightdelight:aurora_snowflake_crystal_dumplings` | nutrition 8, saturation 12.8; recipe crafting_shapeless×1 [twilightdelight:aurora_snowflake_crystal_dumplings] |
| Aurora Snowflake Ricecake | `twilightdelight:aurora_snowflake_ricecake` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:aurora_snowflake_ricecake] |
| Aurora Snowflake Yogurt | `twilightdelight:aurora_snowflake_yogurt` | nutrition 4, saturation 2; recipe crafting_shapeless×1 [twilightdelight:aurora_snowflake_yogurt] |
| Berry Stick | `twilightdelight:berry_stick` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [twilightdelight:berry_stick] |
| Blackberry Jelly | `twilightdelight:blackberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/blackberry_jelly] |
| Blightberry Jelly | `twilightdelight:blightberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/blightberry_jelly] |
| Blueberry Jelly | `twilightdelight:blueberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/blueberry_jelly] |
| Borer Tear Soup | `twilightdelight:borer_tear_soup` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:borer_tear_soup] |
| Bowl of Chaos Stew | `twilightdelight:bowl_of_chaos_stew` | nutrition 14, saturation 28 |
| Bowl of Ghastling Mousse Cake | `twilightdelight:bowl_of_ghastling_mousse_cake` | nutrition 10, saturation 16 |
| Bowl of Yeti Borscht | `twilightdelight:bowl_of_yeti_borscht` | nutrition 16, saturation 28.8 |
| Canopy Cabinet | `twilightdelight:canopy_cabinet` | recipe crafting_shaped×1 [twilightdelight:canopy_cabinet]; mined twilightdelight:canopy_cabinet |
| Chaos Ink Drink | `twilightdelight:chaos_ink_drink` | nutrition 2, saturation 1.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/chaos_ink_drink] |
| Chaos Stew Block | `twilightdelight:chaos_stew_block` | recipe farmersdelight:cooking×1 [twilightdelight:cooking/chaos_stew_block]; mined twilightdelight:chaos_stew_block |
| Chocolate 113 | `twilightdelight:chocolate_113` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:chocolate_113] |
| Chocolate Wafer | `twilightdelight:chocolate_wafer` | nutrition 9, saturation 10.8; recipe crafting_shaped×1 [twilightdelight:chocolate_wafer] |
| Cooked Helmet Crab Claw | `twilightdelight:cooked_helmet_crab_claw` | nutrition 4, saturation 6.4; recipe campfire_cooking×1, smelting×1, smoking×1 [twilightdelight:cooked_helmet_crab_cla... |
| Cooked Insect | `twilightdelight:cooked_insect` | nutrition 6, saturation 7.2; recipe campfire_cooking×1, smelting×1, smoking×1 [twilightdelight:cooked_insect_from_raw... |
| Cooked Meef Slice | `twilightdelight:cooked_meef_slice` | nutrition 3, saturation 4.8; recipe ars_unification:cut×2, campfire_cooking×1, farmersdelight:cutting×2, smelting×1 (... |
| Cooked Naga Meat | `twilightdelight:cooked_naga_meat` | nutrition 8, saturation 12.8; recipe campfire_cooking×1, smelting×1, smoking×1 [twilightdelight:cooked_naga_meat_from... |
| Cooked Naga Piece | `twilightdelight:cooked_naga_piece` | nutrition 4, saturation 6.4; recipe ars_unification:cut×1, campfire_cooking×1, farmersdelight:cutting×1, smelting×1 (... |
| Cooked Tomahawk Smeak | `twilightdelight:cooked_tomahawk_smeak` | nutrition 12, saturation 19.2; recipe campfire_cooking×1, smelting×1, smoking×1 [twilightdelight:cooked_tomahawk_smea... |
| Cooked Tomahawk Smeaxe | `twilightdelight:cooked_tomahawk_smeaxe` | durability 250, nutrition 12, saturation 19.2, attack_damage +10 mainhand, attack_speed -3 mainhand, epicfight:stamin... |
| Cooked Venison Rib | `twilightdelight:cooked_venison_rib` | nutrition 4, saturation 6.4; recipe ars_unification:cut×1, campfire_cooking×1, farmersdelight:cutting×1, smelting×1 (... |
| Cooked Yeti Meat | `twilightdelight:cooked_yeti_meat` | nutrition 8, saturation 12.8; recipe campfire_cooking×1, smelting×1, smoking×1 [twilightdelight:cooked_yeti_meat_from... |
| Cooked Yeti Meat Slice | `twilightdelight:cooked_yeti_meat_slice` | nutrition 3, saturation 4.8; recipe ars_unification:cut×1, campfire_cooking×1, farmersdelight:cutting×1, smelting×1 (... |
| Copper Berry Jelly | `twilightdelight:copper_berry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/copper_berry_jelly] |
| Crab Claw Pasta | `twilightdelight:crab_claw_pasta` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/crab_claw_pasta] |
| Dark Cabinet | `twilightdelight:dark_cabinet` | recipe crafting_shaped×1 [twilightdelight:dark_cabinet]; mined twilightdelight:dark_cabinet |
| Deadbug Stick | `twilightdelight:deadbug_stick` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [twilightdelight:deadbug_stick] |
| Delicious In Maze | `twilightdelight:delicious_in_maze` | recipe farmersdelight:cooking×1 [twilightdelight:cooking/delicious_in_maze]; mined twilightdelight:delicious_in_maze |
| Duskberry Jelly | `twilightdelight:duskberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/duskberry_jelly] |
| Essence Berry Jelly | `twilightdelight:essence_berry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/essence_berry_jelly] |
| Experiment 110 | `twilightdelight:experiment_110` | nutrition 12, saturation 7.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdel... |
| Experiment 113 | `twilightdelight:experiment_113` | nutrition 6, saturation 14.4; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdel... |
| Fiddlehead Clump | `twilightdelight:fiddlehead_clump` | mined twilightdelight:fiddlehead_clump |
| Fiery Blood Curd | `twilightdelight:fiery_blood_curd` | nutrition 14, saturation 22.4; recipe farmersdelight:cooking×1 [twilightdelight:cooking/fiery_blood_curd] |
| Fiery Cooking Pot | `twilightdelight:fiery_cooking_pot` | recipe crafting_shaped×1 [twilightdelight:fiery_cooking_pot]; mined twilightdelight:fiery_cooking_pot |
| Fiery Knife | `twilightdelight:fiery_knife` | durability 1024, attack_damage +4.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, ep... |
| Fiery Snakes Block | `twilightdelight:fiery_snakes_block` | recipe farmersdelight:cooking×1 [twilightdelight:cooking/fiery_snakes_block]; mined twilightdelight:fiery_snakes_block |
| Fragile Snowflake | `twilightdelight:fragile_snowflake` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdelight/cutting/snow_queen_trophy... |
| Fried Hydra Chop | `twilightdelight:fried_hydra_chop` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/fried_hydra_chop] |
| Fried Insect | `twilightdelight:fried_insect` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [twilightdelight:cooking/fried_insect] |
| Ghast Brain Salad | `twilightdelight:ghast_brain_salad` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:ghast_brain_salad] |
| Ghast Burger | `twilightdelight:ghast_burger` | nutrition 11, saturation 17.6; recipe crafting_shapeless×1 [twilightdelight:ghast_burger] |
| Ghast Tentacle Salad | `twilightdelight:ghast_tentacle_salad` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:ghast_tentacle_salad] |
| Ghastling Mousse Cake | `twilightdelight:ghastling_mousse_cake` | recipe crafting_shapeless×1 [twilightdelight:ghastling_mousse_cake]; mined twilightdelight:ghastling_mousse_cake |
| Glacier Apple | `twilightdelight:glacier_apple` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:glacier_apple] |
| Glacier Cake | `twilightdelight:glacier_cake` | recipe crafting_shaped×1, crafting_shapeless×1 [twilightdelight:neapolitan/glacier_cake (+1)] |
| Glacier Cake Slice | `twilightdelight:glacier_cake_slice` | nutrition 1, saturation 0.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Glacier Ice Cream | `twilightdelight:glacier_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/glacier_ice_cream] |
| Glacier Ice Tea | `twilightdelight:glacier_ice_tea` | nutrition 4, saturation 2; recipe crafting_shapeless×1 [twilightdelight:glacier_ice_tea] |
| Glacier Milkshake | `twilightdelight:glacier_milkshake` | nutrition 3, saturation 3.6; recipe crafting_shapeless×2 [twilightdelight:neapolitan/glacier_milkshake (+1)] |
| Glacier Popsicle | `twilightdelight:glacier_popsicle` | nutrition 4, saturation 2.4; recipe crafting_shaped×1 [twilightdelight:glacier_popsicle] |
| Glow 113 | `twilightdelight:glow_113` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:glow_113] |
| Glow Venison Rib with Pasta | `twilightdelight:glow_venison_rib_with_pasta` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/glow_venison_rib_with_pasta] |
| Glowing Curry Rice | `twilightdelight:glowing_curry_rice` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/glowing_curry_rice] |
| Glowstew | `twilightdelight:glowstew` | nutrition 7, saturation 9.8; recipe farmersdelight:cooking×1 [twilightdelight:cooking/glowstew] |
| Gold Berry Jelly | `twilightdelight:gold_berry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/gold_berry_jelly] |
| Grilled Ghast | `twilightdelight:grilled_ghast` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [twilightdelight:cooking/grilled_ghast] |
| Grilled Tomahawk Smeak | `twilightdelight:grilled_tomahawk_smeak` | nutrition 14, saturation 22.4; recipe farmersdelight:cooking×1 [twilightdelight:cooking/grilled_tomahawk_smeak] |
| Helmet Crab Claw | `twilightdelight:helmet_crab_claw` | durability 250, attack_damage +2.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epi... |
| Honey 113 | `twilightdelight:honey_113` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:honey_113] |
| Hydra Burger | `twilightdelight:hydra_burger` | nutrition 18, saturation 28.8; recipe crafting_shapeless×1 [twilightdelight:hydra_burger] |
| Hydra Piece | `twilightdelight:hydra_piece` | nutrition 9, saturation 36; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdelig... |
| Hydra Skewer | `twilightdelight:hydra_skewer` | nutrition 8, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:hydra_skewer] |
| Hydra Stew | `twilightdelight:hydra_stew` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/hydra_stew] |
| Hydra Stuffed Potato | `twilightdelight:hydra_stuffed_potato` | nutrition 8, saturation 9.6; recipe crafting_shapeless×1 [twilightdelight:hydra_stuffed_potato] |
| Ice Knife | `twilightdelight:ice_knife` | durability 1561, attack_damage +3.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, ep... |
| Insect Roll | `twilightdelight:insect_roll` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:insect_roll] |
| Iron Berry Jelly | `twilightdelight:iron_berry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/iron_berry_jelly] |
| Ironwood Knife | `twilightdelight:ironwood_knife` | durability 512, attack_damage +2.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epi... |
| Ironwood Leaves | `twilightdelight:ironwood_leaves` | mined twilightdelight:ironwood_leaves |
| Ironwood Log | `twilightdelight:ironwood_log` | mined twilightdelight:ironwood_log |
| Ironwood Sapling | `twilightdelight:ironwood_sapling` | mined twilightdelight:ironwood_leaves, twilightdelight:ironwood_sapling |
| Jack Phantom | `twilightdelight:jack_phantom` | nutrition 4, saturation 2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/jack_phantom] |
| Knightly Knife | `twilightdelight:knightmetal_knife` | durability 512, attack_damage +3.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epi... |
| Lily Chicken Block | `twilightdelight:lily_chicken_block` | recipe farmersdelight:cooking×1 [twilightdelight:cooking/lily_chicken_block]; mined twilightdelight:lily_chicken_block |
| Liveroot Pork Fried Rice | `twilightdelight:liveroot_pork_fried_rice` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/liveroot_pork_fried_rice] |
| Liveroot Venison Noodle Soup | `twilightdelight:liveroot_venison_noodle_soup` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [twilightdelight:cooking/liveroot_venison_noodle_soup] |
| Magic Cake Scroll | `twilightdelight:magic_cake_scroll` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [twilightdelight:magic_cake_scroll] |
| Maloberry Jelly | `twilightdelight:maloberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/maloberry_jelly] |
| Mangrove Cabinet | `twilightdelight:mangrove_cabinet` | recipe crafting_shaped×1 [twilightdelight:mangrove_cabinet]; mined twilightdelight:mangrove_cabinet |
| Maze Slime Wafer | `twilightdelight:maze_slime_wafer` | nutrition 9, saturation 10.8; recipe crafting_shaped×1 [twilightdelight:maze_slime_wafer] |
| Maze Stove | `twilightdelight:maze_stove` | recipe crafting_shaped×1 [twilightdelight:maze_stove]; mined twilightdelight:maze_stove |
| Meef Wellington Block | `twilightdelight:meef_wellington_block` | recipe crafting_shaped×1 [twilightdelight:meef_wellington_block]; mined twilightdelight:meef_wellington_block |
| Meef Wrap | `twilightdelight:meef_wrap` | nutrition 10, saturation 16; recipe crafting_shapeless×1 [twilightdelight:meef_wrap] |
| Milky 113 | `twilightdelight:milky_113` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:milky_113] |
| Mining Cabinet | `twilightdelight:mining_cabinet` | recipe crafting_shaped×1 [twilightdelight:mining_cabinet]; mined twilightdelight:mining_cabinet |
| Mushgloom Colony | `twilightdelight:mushgloom_colony` | mined twilightdelight:mushgloom_colony |
| Mushgloom Meef Pasta | `twilightdelight:mushgloom_meef_pasta` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/mushgloom_meef_pasta] |
| Mushgloom Sauce | `twilightdelight:mushgloom_sauce` | nutrition 5, saturation 4; recipe farmersdelight:cooking×1 [twilightdelight:cooking/mushgloom_sauce] |
| Naga Chip | `twilightdelight:naga_chip` | nutrition 2, saturation 3.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Naga Meatball Congee | `twilightdelight:naga_meatball_congee` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/naga_meatball_congee] |
| Naga Skewers | `twilightdelight:naga_skewers` | nutrition 8, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:naga_skewers] |
| Naga Stew | `twilightdelight:naga_stew` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/naga_stew] |
| Nether Berry Ice Cream | `twilightdelight:nether_berry_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/nether_berry_ice_cream] |
| Omazeo | `twilightdelight:omazeo` | nutrition 2, saturation 0.8 |
| Overworld Berry Ice Cream | `twilightdelight:overworld_berry_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/overworld_berry_ice_cream] |
| Phantom Bone | `twilightdelight:phantom_bone` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdelight/cutting/knight_phantom_tr... |
| Phantom Bone Broth | `twilightdelight:phantom_bone_broth` | nutrition 8, saturation 12.8; recipe farmersdelight:cooking×1 [twilightdelight:cooking/phantom_bone_broth] |
| Phantom Energy Bar | `twilightdelight:phantom_energy_bar` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:phantom_energy_bar] |
| Phytochemical Cake | `twilightdelight:phytochemical_cake` | recipe crafting_shaped×1, crafting_shapeless×1 [twilightdelight:neapolitan/phytochemical_cake (+1)] |
| Phytochemical Cake Slice | `twilightdelight:phytochemical_cake_slice` | nutrition 1, saturation 0.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Phytochemical Ice Cream | `twilightdelight:phytochemical_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/phytochemical_ice_cream] |
| Phytochemical Juice | `twilightdelight:phytochemical_juice` | nutrition 4, saturation 2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/phytochemical_juice] |
| Phytochemical Milkshake | `twilightdelight:phytochemical_milkshake` | nutrition 3, saturation 3.6; recipe crafting_shapeless×2 [twilightdelight:neapolitan/phytochemical_milkshake (+1)] |
| Plate of Delicious In Maze | `twilightdelight:plate_of_delicious_in_maze` | nutrition 16, saturation 28.8 |
| Plate of Fiery Snakes | `twilightdelight:plate_of_fiery_snakes` | nutrition 20, saturation 76 |
| Plate of Lily Chicken | `twilightdelight:plate_of_lily_chicken` | nutrition 16, saturation 28.8 |
| Plate of Meef Wellington | `twilightdelight:plate_of_meef_wellington` | nutrition 14, saturation 22.4 |
| Plate of Saucy Grilled Naga | `twilightdelight:plate_of_saucy_grilled_naga` | nutrition 16, saturation 28.8 |
| Rainbow Ice Cream | `twilightdelight:rainbow_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:rainbow_ice_cream] |
| Raspberry Jelly | `twilightdelight:raspberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/raspberry_jelly] |
| Raw Insect | `twilightdelight:raw_insect` | nutrition 2, saturation 0.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Raw Meef Slice | `twilightdelight:raw_meef_slice` | nutrition 1, saturation 1.4; recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/twilightdeli... |
| Raw Metal Ice Cream | `twilightdelight:raw_metal_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/raw_metal_ice_cream] |
| Raw Naga Meat | `twilightdelight:raw_naga_meat` | nutrition 4, saturation 4.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Raw Naga Piece | `twilightdelight:raw_naga_piece` | nutrition 2, saturation 2.4; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Raw Tomahawk Smeak | `twilightdelight:raw_tomahawk_smeak` | nutrition 6, saturation 8.4 |
| Raw Tomahawk Smeaxe | `twilightdelight:raw_tomahawk_smeaxe` | durability 250, nutrition 6, saturation 8.4, attack_damage +10 mainhand, attack_speed -3 mainhand, epicfight:stamina ... |
| Raw Venison Rib | `twilightdelight:raw_venison_rib` | nutrition 2, saturation 2.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Raw Yeti Meat | `twilightdelight:raw_yeti_meat` | nutrition 4, saturation 4 |
| Raw Yeti Meat Slice | `twilightdelight:raw_yeti_meat_slice` | nutrition 1, saturation 1; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeligh... |
| Red Thread Pasta | `twilightdelight:red_thread_pasta` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/red_thread_pasta] |
| Redcanp | `twilightdelight:redcanp` | nutrition 6, saturation 7.2 |
| Refreshing Ice Cream | `twilightdelight:refreshing_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:refreshing_ice_cream] |
| Regret Soup | `twilightdelight:regret_soup` | nutrition 8, saturation 11.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/regret_soup] |
| Saucy Grilled Naga Block | `twilightdelight:saucy_grilled_naga_block` | recipe crafting_shaped×1 [twilightdelight:saucy_grilled_naga_block]; mined twilightdelight:saucy_grilled_naga_block |
| Skyberry Jelly | `twilightdelight:skyberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/skyberry_jelly] |
| Slime Wafer | `twilightdelight:slime_wafer` | nutrition 9, saturation 10.8; recipe crafting_shaped×1 [twilightdelight:slime_wafer] |
| Sorting Cabinet | `twilightdelight:sorting_cabinet` | recipe crafting_shaped×1 [twilightdelight:sorting_cabinet]; mined twilightdelight:sorting_cabinet |
| Steeleaf Knife | `twilightdelight:steeleaf_knife` | durability 131, attack_damage +3.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epi... |
| Stingberry Jelly | `twilightdelight:stingberry_jelly` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/stingberry_jelly] |
| Stuffed Crab Claw | `twilightdelight:stuffed_crab_claw` | nutrition 8, saturation 9.6; recipe farmersdelight:cooking×1 [twilightdelight:cooking/stuffed_crab_claw] |
| Tear Drink | `twilightdelight:tear_drink` | nutrition 1, saturation 0; recipe farmersdelight:cooking×1 [twilightdelight:cooking/tear_drink] |
| Teardrop Sword | `twilightdelight:teardrop_sword` | durability 1536, attack_damage +8 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, e... |
| Thickcut Ghast Fries | `twilightdelight:thickcut_ghast_fries` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [twilightdelight:cooking/thickcut_ghast_fries] |
| Thorn Rose Tea | `twilightdelight:thorn_rose_tea` | nutrition 4, saturation 2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/thorn_rose_tea] |
| Thousand Plant Stew | `twilightdelight:thousand_plant_stew` | nutrition 10, saturation 12; recipe farmersdelight:cooking×1 [twilightdelight:cooking/thousand_plant_stew] |
| Time Cabinet | `twilightdelight:time_cabinet` | recipe crafting_shaped×1 [twilightdelight:time_cabinet]; mined twilightdelight:time_cabinet |
| Tomato Sauce 113 | `twilightdelight:tomato_sauce_113` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [twilightdelight:tomato_sauce_113] |
| Tomb of the Phantom | `twilightdelight:tomb_of_the_phantom` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [twilightdelight:cooking/tomb_of_the_phantom] |
| Torchberries Crate | `twilightdelight:torchberries_crate` | recipe crafting_shaped×1 [twilightdelight:torchberries_crate]; mined twilightdelight:torchberries_crate |
| Torchberry Cake | `twilightdelight:torchberry_cake` | recipe crafting_shaped×1, crafting_shapeless×1 [twilightdelight:neapolitan/torchberry_cake (+1)] |
| Torchberry Cake Slice | `twilightdelight:torchberry_cake_slice` | nutrition 1, saturation 0.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Torchberry Cookie | `twilightdelight:torchberry_cookie` | nutrition 2, saturation 0.8; recipe crafting_shaped×1 [twilightdelight:torchberry_cookie] |
| Torchberry Ice Cream | `twilightdelight:torchberry_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:neapolitan/torchberry_ice_cream] |
| Torchberry Juice | `twilightdelight:torchberry_juice` | nutrition 4, saturation 2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/torchberry_juice] |
| Torchberry Milkshake | `twilightdelight:torchberry_milkshake` | nutrition 3, saturation 3.6; recipe crafting_shapeless×2 [twilightdelight:neapolitan/torchberry_milkshake (+1)] |
| Torchberry Pie | `twilightdelight:torchberry_pie` | recipe crafting_shaped×2 [twilightdelight:torchberry_pie (+1)] |
| Torchberry Pie Slice | `twilightdelight:torchberry_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Torchberry Venison Sandwich | `twilightdelight:torchberry_venison_sandwich` | nutrition 10, saturation 16; recipe crafting_shapeless×1 [twilightdelight:torchberry_venison_sandwich] |
| Transformation Cabinet | `twilightdelight:transformation_cabinet` | recipe crafting_shaped×1 [twilightdelight:transformation_cabinet]; mined twilightdelight:transformation_cabinet |
| Twilight Cake | `twilightdelight:twilight_cake` | recipe crafting_shaped×1, crafting_shapeless×1 [twilightdelight:twilight_cake (+1)] |
| Twilight Cake Slice | `twilightdelight:twilight_cake_slice` | nutrition 2, saturation 1.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Twilight Ice Cream | `twilightdelight:twilight_ice_cream` | nutrition 6, saturation 4.8; recipe crafting_shapeless×1 [twilightdelight:twilight_ice_cream] |
| Twilight Oak Cabinet | `twilightdelight:twilight_oak_cabinet` | recipe crafting_shaped×1 [twilightdelight:twilight_oak_cabinet]; mined twilightdelight:twilight_oak_cabinet |
| Twilight Rich Soil | `twilightdelight:twilight_rich_soil` | mined twilightdelight:twilight_rich_soil, twilightdelight:twilight_rich_soil_farmland |
| Twilight Rich Soil Farmland | `twilightdelight:twilight_rich_soil_farmland` | — |
| Twilight Salad | `twilightdelight:twilight_salad` | nutrition 8, saturation 9.6; recipe crafting_shapeless×1 [twilightdelight:twilight_salad] |
| Twilight Spring | `twilightdelight:twilight_spring` | nutrition 0, saturation 0; recipe crafting_shapeless×1 [twilightdelight:twilight_spring] |
| Velvet Antler Slice | `twilightdelight:velvet_antler_slice` | nutrition 2, saturation 1.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdeli... |
| Velvet Antler Stewed Chicken Soup | `twilightdelight:velvet_antler_stewed_chicken_soup` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [twilightdelight:cooking/velvet_antler_stewed_chicken_soup] |
| Witchcraft Bone | `twilightdelight:witchcraft_bone` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/twilightdelight/cutting/lich_trophy (+1)] |
| Witchcraft Bone Broth | `twilightdelight:witchcraft_bone_broth` | nutrition 8, saturation 11.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/witchcraft_bone_broth] |
| Witchcraft Bone Meal | `twilightdelight:witchcraft_bone_meal` | recipe crafting_shapeless×1 [twilightdelight:witchcraft_bone_meal] |
| Wrought Iron Sword | `twilightdelight:wrought_iron_sword` | durability 250, attack_damage +7 mainhand, attack_speed -2.4 mainhand, entity_interaction_range +1 mainhand, epicfigh... |
| Yeti Borscht | `twilightdelight:yeti_borscht` | recipe farmersdelight:cooking×1 [twilightdelight:cooking/yeti_borscht]; mined twilightdelight:yeti_borscht |
| Yeti Meat Stew | `twilightdelight:yeti_meat_stew` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/yeti_meat_stew] |
| Yeti Pemmican | `twilightdelight:yeti_pemmican` | nutrition 4, saturation 6.4; recipe farmersdelight:cooking×1 [twilightdelight:cooking/yeti_pemmican] |
| Yeti Shredded Meat Hand Pulled Rice | `twilightdelight:yeti_shredded_meat_hand_pulled_rice` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [twilightdelight:cooking/yeti_shredded_meat_hand_pulle... |
| Yeti Wrap | `twilightdelight:yeti_wrap` | nutrition 10, saturation 16; recipe crafting_shapeless×1 [twilightdelight:yeti_wrap] |

## Technical behaviour

- **Guide & data:** Ships `64` Patchouli guide files (`assets/twilightdelight/patchouli_books/twilight_guide/`), `247` recipes, `199` advancements, `105` loot tables, `32` loot modifiers, `3` `data_maps`, and optional compat data for `cuisinedelight` and `diet`.
- **Neapolitan bridge (`docs/mods/load-fixes-inventory.md:122,231`):** Installing [Neapolitan](neapolitan.md) `6.0.1` registers the `4` flavored cake slices (`aurora`, `glacier`, `phytochemical`, `torchberry`) and `3` ice creams (`rainbow`, `refreshing`, `twilight`), activating all `7` bridge recipes and `4` cake block loot tables.
- **Legacy metadata:** `pack.mcmeta` ships template `"examplemod resources"` with `pack_format = 9`.

## Integrations

- **Required:** [Farmer's Delight](farmers-delight.md) and [The Twilight Forest](the-twilight-forest.md).
- **Optional content bridge:** [Neapolitan](neapolitan.md) (`6.0.1`, installed).
- **Bundled:** `l2core`, `l2modularblocks`, `l2serial`, `Registrate`.
- **Optional data compat:** `cuisinedelight`, `diet`.

## Evidence

- `pack/mods/twilights-flavors-delight.pw.toml` (`twilightdelight-3.2.10.jar`, sha1 `f10fcbf38d1bd18786d866da8598ff0dfbcfca61`, CurseForge `871735` / `9728535`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and dossier metadata.
- Pack override: `lead-leylines-guidebook-fixes/assets/twilightdelight/patchouli_books/twilight_guide/en_us/entries/tricks/twilight_rich_soil.json`.
- Runtime configs: `twilightdelight-{server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/twilights-flavors-delight.tsv` (`69` blocks, `8` effects, `1` entity-other, `183` items).
