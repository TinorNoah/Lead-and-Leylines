+++
path = "mods/neapolitan.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Neapolitan

Neapolitan (`neapolitan`, `neapolitan-1.21.1-6.0.1.jar`, `both` sides, Team Abnormals) adds six flavor families (adzuki, banana, chocolate, mint, strawberry, vanilla), ice creams, milkshakes, cakes, milkshake cauldrons, the Strawberry Fields biome, two mobs, and seven status effects (`226` TSV rows: `1` biome, `118` blocks, `7` effects, `2` entities, `2` entity-other, `96` items / `3` empty-obtain; `281` lang keys).

## In this pack

- **Build:** `neapolitan-1.21.1-6.0.1.jar` (`sha1:998d7e4251c51c841010ddac4c5311188e630a8d`, CurseForge `382016` / file `7119475`, `side = "both"`, `pack/mods/neapolitan.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `minecraft` (`[1.21.1]`), `neoforge` (`[21.1.160,)`), and `blueprint` (`[8.0.6,)`) — all `AFTER`.
- **Mixins (`neapolitan.mixins.json`, `7` common, `3` client, `0` server):** Common `CauldronBlockMixin`, `FoxEatBerriesGoalMixin`, `LivingEntityMixin`, `PointedDripstoneBlockMixin`, `ItemMixin`, `SheepMixin`, `SpreadingSnowyDirtBlockMixin`; client `client.CustomHeadLayerMixin`, `client.HumanoidArmorLayerMixin`, `client.SkullBlockRendererMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`neapolitan-common.toml`):**
  - `[items.milk_bottles]`: `"Milk Cauldron" = true`, `"Milk from Dripstone" = true`, `"Milking with Glass Bottles" = false`, `"Milkshake Cauldrons" = true`.
  - `[blocks.strawberry_bush]`: `"White Strawberry minimum height" = 256`, `"Strawberry Bushes give arthropods Invisibility" = true`.
  - `[mobs.plantain_spider]`: `"Plantain Spider spawn from Banana Bundles" = true`, `"Plantain Spiders give Slipping" = true`.
  - `[mobs.chimpanzee]`: `"Chimpanzee group chance" = 0.25`, `"Chimpanzee maximum group size" = 10`, `"Chimpanzee minimum spawn attempts" = 12`, `"Chimpanzee maximum spawn attempts" = 24`.
  - `[worldgen.suspicious_banana_plant]`: `"Suspicious Banana Plants" = true`, `"Suspicious Banana Plant chance" = 0.125`, `"Common Suspicious Gravel minimum" = 8`, `"Rare Suspicious Gravel minimum" = 2`.

## Dimensions, biomes and structures

| Name | ID | Notes |
| --- | --- | --- |
| Strawberry Fields | `neapolitan:strawberry_fields` | temperature 0.8; in excessive_utilities:quantum_quarry, minecraft:overworld |

## Creatures and NPCs

| Name | ID | Stats / loot |
| --- | --- | --- |
| Banana Peel | `neapolitan:banana_peel` | misc |
| Bananarrow | `neapolitan:bananarrow` | misc |
| Chimpanzee | `neapolitan:chimpanzee` | creature, health 10, damage 3 |
| Plantain Spider | `neapolitan:plantain_spider` | monster, health 8, damage 2 |

## Food and farming

### Status effects (`7` `effect` rows)

| Name | ID | Notes |
| --- | --- | --- |
| Agility | `neapolitan:agility` | — |
| Berserking | `neapolitan:berserking` | — |
| Harmony | `neapolitan:harmony` | — |
| Slipping | `neapolitan:slipping` | — |
| Sugar Crash | `neapolitan:sugar_crash` | — |
| Sugar Rush | `neapolitan:sugar_rush` | — |
| Vanilla Scent | `neapolitan:vanilla_scent` | — |

### Blocks (`118` `block` rows, including candle cakes and milkshake cauldrons)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Adzuki Cake with Candle | `neapolitan:adzuki_candle_cake` | hardness 0.5 |
| Adzuki Milkshake Cauldron | `neapolitan:adzuki_milkshake_cauldron` | hardness 2 |
| Adzuki Sprouts | `neapolitan:adzuki_sprouts` | hardness 0 |
| Banana Cake with Candle | `neapolitan:banana_candle_cake` | hardness 0.5 |
| Banana Milkshake Cauldron | `neapolitan:banana_milkshake_cauldron` | hardness 2 |
| Adzuki Cake with Black Candle | `neapolitan:black_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Black Candle | `neapolitan:black_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Black Candle | `neapolitan:black_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Black Candle | `neapolitan:black_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Black Candle | `neapolitan:black_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Black Candle | `neapolitan:black_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Blue Candle | `neapolitan:blue_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Blue Candle | `neapolitan:blue_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Blue Candle | `neapolitan:blue_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Blue Candle | `neapolitan:blue_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Blue Candle | `neapolitan:blue_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Blue Candle | `neapolitan:blue_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Brown Candle | `neapolitan:brown_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Brown Candle | `neapolitan:brown_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Brown Candle | `neapolitan:brown_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Brown Candle | `neapolitan:brown_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Brown Candle | `neapolitan:brown_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Brown Candle | `neapolitan:brown_vanilla_candle_cake` | hardness 0.5 |
| Chimpanzee Head | `neapolitan:chimpanzee_wall_head` | hardness 1 |
| Chocolate Cake with Candle | `neapolitan:chocolate_candle_cake` | hardness 0.5 |
| Chocolate Milkshake Cauldron | `neapolitan:chocolate_milkshake_cauldron` | hardness 2 |
| Adzuki Cake with Cyan Candle | `neapolitan:cyan_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Cyan Candle | `neapolitan:cyan_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Cyan Candle | `neapolitan:cyan_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Cyan Candle | `neapolitan:cyan_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Cyan Candle | `neapolitan:cyan_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Cyan Candle | `neapolitan:cyan_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Gray Candle | `neapolitan:gray_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Gray Candle | `neapolitan:gray_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Gray Candle | `neapolitan:gray_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Gray Candle | `neapolitan:gray_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Gray Candle | `neapolitan:gray_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Gray Candle | `neapolitan:gray_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Green Candle | `neapolitan:green_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Green Candle | `neapolitan:green_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Green Candle | `neapolitan:green_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Green Candle | `neapolitan:green_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Green Candle | `neapolitan:green_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Green Candle | `neapolitan:green_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Light Blue Candle | `neapolitan:light_blue_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Light Blue Candle | `neapolitan:light_blue_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Light Blue Candle | `neapolitan:light_blue_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Light Blue Candle | `neapolitan:light_blue_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Light Blue Candle | `neapolitan:light_blue_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Light Blue Candle | `neapolitan:light_blue_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Light Gray Candle | `neapolitan:light_gray_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Light Gray Candle | `neapolitan:light_gray_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Light Gray Candle | `neapolitan:light_gray_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Light Gray Candle | `neapolitan:light_gray_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Light Gray Candle | `neapolitan:light_gray_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Light Gray Candle | `neapolitan:light_gray_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Lime Candle | `neapolitan:lime_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Lime Candle | `neapolitan:lime_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Lime Candle | `neapolitan:lime_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Lime Candle | `neapolitan:lime_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Lime Candle | `neapolitan:lime_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Lime Candle | `neapolitan:lime_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Magenta Candle | `neapolitan:magenta_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Magenta Candle | `neapolitan:magenta_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Magenta Candle | `neapolitan:magenta_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Magenta Candle | `neapolitan:magenta_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Magenta Candle | `neapolitan:magenta_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Magenta Candle | `neapolitan:magenta_vanilla_candle_cake` | hardness 0.5 |
| Milk Cauldron | `neapolitan:milk_cauldron` | hardness 2 |
| Mint | `neapolitan:mint` | hardness 0 |
| Mint Cake with Candle | `neapolitan:mint_candle_cake` | hardness 0.5 |
| Mint Milkshake Cauldron | `neapolitan:mint_milkshake_cauldron` | hardness 2 |
| Adzuki Cake with Orange Candle | `neapolitan:orange_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Orange Candle | `neapolitan:orange_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Orange Candle | `neapolitan:orange_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Orange Candle | `neapolitan:orange_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Orange Candle | `neapolitan:orange_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Orange Candle | `neapolitan:orange_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Pink Candle | `neapolitan:pink_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Pink Candle | `neapolitan:pink_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Pink Candle | `neapolitan:pink_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Pink Candle | `neapolitan:pink_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Pink Candle | `neapolitan:pink_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Pink Candle | `neapolitan:pink_vanilla_candle_cake` | hardness 0.5 |
| Potted Banana Frond | `neapolitan:potted_banana_frond` | hardness 0 |
| Potted Mint | `neapolitan:potted_mint` | hardness 0 |
| Potted Vanilla Vine | `neapolitan:potted_vanilla_vine` | hardness 0 |
| Adzuki Cake with Purple Candle | `neapolitan:purple_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Purple Candle | `neapolitan:purple_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Purple Candle | `neapolitan:purple_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Purple Candle | `neapolitan:purple_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Purple Candle | `neapolitan:purple_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Purple Candle | `neapolitan:purple_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Red Candle | `neapolitan:red_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Red Candle | `neapolitan:red_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Red Candle | `neapolitan:red_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Red Candle | `neapolitan:red_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Red Candle | `neapolitan:red_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Red Candle | `neapolitan:red_vanilla_candle_cake` | hardness 0.5 |
| Strawberry Bush | `neapolitan:strawberry_bush` | hardness 0 |
| Strawberry Cake with Candle | `neapolitan:strawberry_candle_cake` | hardness 0.5 |
| Strawberry Milkshake Cauldron | `neapolitan:strawberry_milkshake_cauldron` | hardness 2 |
| Vanilla Cake with Candle | `neapolitan:vanilla_candle_cake` | hardness 0.5 |
| Vanilla Milkshake Cauldron | `neapolitan:vanilla_milkshake_cauldron` | hardness 2 |
| Vanilla Vine | `neapolitan:vanilla_vine` | hardness 0 |
| Vanilla Vine | `neapolitan:vanilla_vine_plant` | hardness 0 |
| Adzuki Cake with White Candle | `neapolitan:white_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with White Candle | `neapolitan:white_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with White Candle | `neapolitan:white_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with White Candle | `neapolitan:white_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with White Candle | `neapolitan:white_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with White Candle | `neapolitan:white_vanilla_candle_cake` | hardness 0.5 |
| Adzuki Cake with Yellow Candle | `neapolitan:yellow_adzuki_candle_cake` | hardness 0.5 |
| Banana Cake with Yellow Candle | `neapolitan:yellow_banana_candle_cake` | hardness 0.5 |
| Chocolate Cake with Yellow Candle | `neapolitan:yellow_chocolate_candle_cake` | hardness 0.5 |
| Mint Cake with Yellow Candle | `neapolitan:yellow_mint_candle_cake` | hardness 0.5 |
| Strawberry Cake with Yellow Candle | `neapolitan:yellow_strawberry_candle_cake` | hardness 0.5 |
| Vanilla Cake with Yellow Candle | `neapolitan:yellow_vanilla_candle_cake` | hardness 0.5 |

### Items (`96` `item` rows)

The `3` empty-obtain items are `neapolitan:adzuki_soil` plus the two spawn eggs (`chimpanzee_spawn_egg`, `plantain_spider_spawn_egg`).

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Adzuki Beans | `neapolitan:adzuki_beans` | recipe crafting_shapeless×1 [neapolitan:adzuki_beans_from_adzuki_crate]; mined neapolitan:adzuki_soil, neapolitan:adz... |
| Adzuki Bun | `neapolitan:adzuki_bun` | nutrition 5, saturation 3; recipe crafting_shapeless×1 [neapolitan:adzuki_bun] |
| Adzuki Cake | `neapolitan:adzuki_cake` | recipe crafting_shaped×1 [neapolitan:adzuki_cake] |
| Crate of Adzuki Beans | `neapolitan:adzuki_crate` | recipe crafting_shaped×1 [neapolitan:adzuki_crate]; mined neapolitan:adzuki_crate |
| Adzuki Curry | `neapolitan:adzuki_curry` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [neapolitan:adzuki_curry] |
| Adzuki Ice Cream | `neapolitan:adzuki_ice_cream` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:adzuki_ice_cream] |
| Adzuki Ice Cream Block | `neapolitan:adzuki_ice_cream_block` | recipe crafting_shaped×1 [neapolitan:adzuki_ice_cream_block]; mined neapolitan:adzuki_ice_cream_block |
| Adzuki Milkshake | `neapolitan:adzuki_milkshake` | nutrition 2, saturation 6; recipe crafting_shapeless×1 [neapolitan:adzuki_milkshake] |
| Adzuki Soil | `neapolitan:adzuki_soil` | — |
| Adzuki Stew | `neapolitan:adzuki_stew` | nutrition 8, saturation 9.6; recipe crafting_shapeless×1 [neapolitan:adzuki_stew] |
| Banana | `neapolitan:banana` | nutrition 2, saturation 1.2; recipe crafting_shapeless×1 [neapolitan:banana] |
| Banana Bread | `neapolitan:banana_bread` | nutrition 5, saturation 6; recipe crafting_shapeless×1 [neapolitan:banana_bread] |
| Banana Bunch | `neapolitan:banana_bunch` | mined neapolitan:banana_bundle |
| Banana Bundle | `neapolitan:banana_bundle` | recipe crafting_shapeless×1 [neapolitan:banana_bundle]; mined neapolitan:banana_bundle |
| Banana Cake | `neapolitan:banana_cake` | recipe crafting_shaped×1 [neapolitan:banana_cake] |
| Crate of Bananas | `neapolitan:banana_crate` | recipe crafting_shaped×1 [neapolitan:banana_crate]; mined neapolitan:banana_crate |
| Banana Frond | `neapolitan:banana_frond` | mined neapolitan:banana_frond, neapolitan:potted_banana_frond; loot neapolitan:archaeology/banana_plant_common |
| Banana Ice Cream | `neapolitan:banana_ice_cream` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:banana_ice_cream] |
| Banana Ice Cream Block | `neapolitan:banana_ice_cream_block` | recipe crafting_shaped×1 [neapolitan:banana_ice_cream_block]; mined neapolitan:banana_ice_cream_block |
| Banana Milkshake | `neapolitan:banana_milkshake` | nutrition 2, saturation 6; recipe crafting_shapeless×1 [neapolitan:banana_milkshake] |
| Banana Stalk | `neapolitan:banana_stalk` | recipe crafting_shapeless×1 [neapolitan:banana_stalk]; mined neapolitan:banana_stalk |
| Bananarrow | `neapolitan:bananarrow` | recipe crafting_shapeless×1 [neapolitan:bananarrow]; loot dungeons_arise:chests/abandoned_temple/abandoned_temple_map... |
| Beanstalk | `neapolitan:beanstalk` | mined neapolitan:beanstalk |
| Beanstalk Thorns | `neapolitan:beanstalk_thorns` | mined neapolitan:beanstalk_thorns |
| Carved Banana Stalk | `neapolitan:carved_banana_stalk` | recipe crafting_shaped×1 [neapolitan:carved_banana_stalk]; mined neapolitan:carved_banana_stalk |
| Banner Pattern | `neapolitan:chimpanzee_banner_pattern` | recipe crafting_shapeless×1 [neapolitan:chimpanzee_banner_pattern] |
| Chimpanzee Head | `neapolitan:chimpanzee_head` | mined neapolitan:chimpanzee_head; loot neapolitan:archaeology/banana_plant_rare |
| Chimpanzee Spawn Egg | `neapolitan:chimpanzee_spawn_egg` | — |
| Chiseled Chocolate Bricks | `neapolitan:chiseled_chocolate_bricks` | recipe crafting_shaped×1, stonecutting×1 [neapolitan:chiseled_chocolate_bricks (+1)]; mined neapolitan:chiseled_choco... |
| Chocolate Bar | `neapolitan:chocolate_bar` | nutrition 4, saturation 2.4; recipe crafting_shapeless×2 [neapolitan:chocolate_bar (+1)]; loot minecraft:chests/jungl... |
| Chocolate Block | `neapolitan:chocolate_block` | recipe crafting_shaped×1 [neapolitan:chocolate_block]; mined neapolitan:chocolate_block |
| Chocolate Brick Slab | `neapolitan:chocolate_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [neapolitan:chocolate_brick_slab (+1)]; mined neapolitan:chocolate_brick_slab |
| Chocolate Brick Stairs | `neapolitan:chocolate_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [neapolitan:chocolate_brick_stairs (+1)]; mined neapolitan:chocolate_brick_s... |
| Chocolate Brick Wall | `neapolitan:chocolate_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [neapolitan:chocolate_brick_wall (+1)]; mined neapolitan:chocolate_brick_wall |
| Chocolate Bricks | `neapolitan:chocolate_bricks` | recipe crafting_shaped×1 [neapolitan:chocolate_bricks]; mined neapolitan:chocolate_bricks |
| Chocolate Cake | `neapolitan:chocolate_cake` | recipe crafting_shaped×1 [neapolitan:chocolate_cake] |
| Chocolate Ice Cream | `neapolitan:chocolate_ice_cream` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:chocolate_ice_cream] |
| Chocolate Ice Cream Block | `neapolitan:chocolate_ice_cream_block` | recipe crafting_shaped×1 [neapolitan:chocolate_ice_cream_block]; mined neapolitan:chocolate_ice_cream_block |
| Chocolate Milkshake | `neapolitan:chocolate_milkshake` | nutrition 2, saturation 6; recipe crafting_shapeless×1 [neapolitan:chocolate_milkshake] |
| Chocolate Spider Eye | `neapolitan:chocolate_spider_eye` | nutrition 2, saturation 1.2; recipe crafting_shapeless×1 [neapolitan:chocolate_spider_eye]; loot minecraft:chests/jun... |
| Chocolate Strawberries | `neapolitan:chocolate_strawberries` | nutrition 4, saturation 0.8; recipe crafting_shapeless×1 [neapolitan:chocolate_strawberries] |
| Chocolate Tile Slab | `neapolitan:chocolate_tile_slab` | recipe crafting_shaped×1, stonecutting×2 [neapolitan:chocolate_tile_slab (+2)]; mined neapolitan:chocolate_tile_slab |
| Chocolate Tile Stairs | `neapolitan:chocolate_tile_stairs` | recipe crafting_shaped×1, stonecutting×2 [neapolitan:chocolate_tile_stairs (+2)]; mined neapolitan:chocolate_tile_stairs |
| Chocolate Tile Wall | `neapolitan:chocolate_tile_wall` | recipe crafting_shaped×1, stonecutting×2 [neapolitan:chocolate_tile_wall (+2)]; mined neapolitan:chocolate_tile_wall |
| Chocolate Tiles | `neapolitan:chocolate_tiles` | recipe crafting_shaped×1, stonecutting×1 [neapolitan:chocolate_tiles (+1)]; mined neapolitan:chocolate_tiles |
| Cooked Mint Chops | `neapolitan:cooked_mint_chops` | nutrition 7, saturation 16.8; recipe campfire_cooking×1, smelting×1, smoking×1 [neapolitan:cooked_mint_chops (+2)] |
| Dried Banana | `neapolitan:dried_banana` | nutrition 4, saturation 2.4; recipe campfire_cooking×1, smelting×1, smoking×1 [neapolitan:dried_banana (+2)]; loot ne... |
| Dried Vanilla Pod Block | `neapolitan:dried_vanilla_pod_block` | recipe crafting_shaped×1 [neapolitan:dried_vanilla_pod_block]; mined neapolitan:dried_vanilla_pod_block |
| Dried Vanilla Pods | `neapolitan:dried_vanilla_pods` | nutrition 1, saturation 0.2; recipe campfire_cooking×1, crafting_shapeless×1, smelting×1, smoking×1 [neapolitan:dried... |
| Frond Thatch | `neapolitan:frond_thatch` | recipe crafting_shaped×1 [neapolitan:frond_thatch]; mined neapolitan:frond_thatch |
| Frond Thatch Slab | `neapolitan:frond_thatch_slab` | recipe crafting_shaped×1 [neapolitan:frond_thatch_slab]; mined neapolitan:frond_thatch_slab |
| Frond Thatch Stairs | `neapolitan:frond_thatch_stairs` | recipe crafting_shaped×1 [neapolitan:frond_thatch_stairs]; mined neapolitan:frond_thatch_stairs |
| Ice Cubes | `neapolitan:ice_cubes` | nutrition 0, saturation 0; recipe create:crushing×1 [create:crushing/compat/neapolitan/ice]; mined minecraft:ice; loo... |
| Magic Beans | `neapolitan:magic_beans` | recipe crafting_shapeless×1 [neapolitan:magic_beans]; mined neapolitan:magic_beans |
| Milk Bottle | `neapolitan:milk_bottle` | recipe crafting_shapeless×1, create:filling×1 [create:filling/compat/neapolitan/milk_bottle (+1)] |
| Basket of Mint | `neapolitan:mint_basket` | recipe crafting_shaped×1 [neapolitan:mint_basket]; mined neapolitan:mint_basket |
| Mint Cake | `neapolitan:mint_cake` | recipe crafting_shaped×1 [neapolitan:mint_cake] |
| Mint Candies | `neapolitan:mint_candies` | nutrition 3, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:mint_candies] |
| Mint Chocolate | `neapolitan:mint_chocolate` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [neapolitan:mint_chocolate] |
| Raw Mint Chops | `neapolitan:mint_chops` | nutrition 3, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:mint_chops] |
| Mint Ice Cream | `neapolitan:mint_ice_cream` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:mint_ice_cream] |
| Mint Ice Cream Block | `neapolitan:mint_ice_cream_block` | recipe crafting_shaped×1 [neapolitan:mint_ice_cream_block]; mined neapolitan:mint_ice_cream_block |
| Mint Leaves | `neapolitan:mint_leaves` | nutrition 2, saturation 1.2; recipe crafting_shapeless×1 [neapolitan:mint_leaves]; mined neapolitan:mint |
| Mint Milkshake | `neapolitan:mint_milkshake` | nutrition 2, saturation 6; recipe crafting_shapeless×1 [neapolitan:mint_milkshake] |
| Mint Sprout | `neapolitan:mint_sprout` | recipe crafting_shapeless×1 [neapolitan:mint_sprout_from_mint_leaves]; mined neapolitan:mint, neapolitan:potted_mint |
| Music Disc | `neapolitan:music_disc_hullabaloo` | loot dungeons_arise:chests/mines_treasure_small, dungeons_arise:chests/mining_system/mining_system_barrels, dungeons_... |
| Neapolitan Ice Cream | `neapolitan:neapolitan_ice_cream` | nutrition 12, saturation 7.2; recipe crafting_shapeless×2 [neapolitan:neapolitan_ice_cream (+1)] |
| Plantain Spider Spawn Egg | `neapolitan:plantain_spider_spawn_egg` | — |
| Smithing Template | `neapolitan:primal_armor_trim_smithing_template` | recipe crafting_shaped×1 [neapolitan:primal_armor_trim_smithing_template]; loot neapolitan:archaeology/banana_plant_rare |
| Reflection Pottery Sherd | `neapolitan:reflection_pottery_sherd` | loot alshanex_familiars:chests/origin_island/sub_tables/brush, neapolitan:archaeology/banana_plant_rare |
| Roasted Adzuki Beans | `neapolitan:roasted_adzuki_beans` | nutrition 3, saturation 1.8; recipe campfire_cooking×1, crafting_shapeless×1, smelting×1, smoking×1 [neapolitan:roast... |
| Crate of Roasted Adzuki Beans | `neapolitan:roasted_adzuki_crate` | recipe crafting_shaped×1 [neapolitan:roasted_adzuki_crate]; mined neapolitan:roasted_adzuki_crate |
| Scream Pottery Sherd | `neapolitan:scream_pottery_sherd` | loot alshanex_familiars:chests/origin_island/sub_tables/brush, neapolitan:archaeology/banana_plant_rare |
| Snack Pottery Sherd | `neapolitan:snack_pottery_sherd` | loot alshanex_familiars:chests/origin_island/sub_tables/brush, neapolitan:archaeology/banana_plant_rare |
| Spider Pottery Sherd | `neapolitan:spider_pottery_sherd` | loot alshanex_familiars:chests/origin_island/sub_tables/brush, neapolitan:archaeology/banana_plant_rare |
| Strawberries | `neapolitan:strawberries` | nutrition 3, saturation 0.6; recipe crafting_shapeless×1 [neapolitan:strawberries]; mined neapolitan:strawberry_bush;... |
| Strawberry Banana Smoothie | `neapolitan:strawberry_banana_smoothie` | nutrition 3, saturation 0.6; recipe crafting_shapeless×1 [neapolitan:strawberry_banana_smoothie] |
| Basket of Strawberries | `neapolitan:strawberry_basket` | recipe crafting_shaped×1 [neapolitan:strawberry_basket]; mined neapolitan:strawberry_basket |
| Strawberry Bean Bonbons | `neapolitan:strawberry_bean_bonbons` | nutrition 4, saturation 0.8; recipe crafting_shapeless×1 [neapolitan:strawberry_bean_bonbons] |
| Strawberry Cake | `neapolitan:strawberry_cake` | recipe crafting_shaped×1 [neapolitan:strawberry_cake] |
| Strawberry Ice Cream | `neapolitan:strawberry_ice_cream` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:strawberry_ice_cream] |
| Strawberry Ice Cream Block | `neapolitan:strawberry_ice_cream_block` | recipe crafting_shaped×1 [neapolitan:strawberry_ice_cream_block]; mined neapolitan:strawberry_ice_cream_block |
| Strawberry Milkshake | `neapolitan:strawberry_milkshake` | nutrition 2, saturation 4.8; recipe crafting_shapeless×1 [neapolitan:strawberry_milkshake] |
| Strawberry Pips | `neapolitan:strawberry_pips` | recipe crafting_shapeless×2 [neapolitan:strawberry_pips_from_strawberries (+1)]; mined neapolitan:strawberry_bush |
| Strawberry Scones | `neapolitan:strawberry_scones` | nutrition 5, saturation 1; recipe crafting_shapeless×1 [neapolitan:strawberry_scones]; loot minecraft:chests/village/... |
| Vanilla Cake | `neapolitan:vanilla_cake` | recipe crafting_shaped×1 [neapolitan:vanilla_cake] |
| Vanilla Chocolate Fingers | `neapolitan:vanilla_chocolate_fingers` | nutrition 6, saturation 7.2; recipe crafting_shapeless×1 [neapolitan:vanilla_chocolate_fingers] |
| Vanilla Fudge | `neapolitan:vanilla_fudge` | nutrition 3, saturation 1.8; recipe crafting_shapeless×1 [neapolitan:vanilla_fudge]; loot minecraft:chests/village/vi... |
| Vanilla Ice Cream | `neapolitan:vanilla_ice_cream` | nutrition 6, saturation 3.6; recipe crafting_shapeless×1 [neapolitan:vanilla_ice_cream] |
| Vanilla Ice Cream Block | `neapolitan:vanilla_ice_cream_block` | recipe crafting_shaped×1 [neapolitan:vanilla_ice_cream_block]; mined neapolitan:vanilla_ice_cream_block |
| Vanilla Milkshake | `neapolitan:vanilla_milkshake` | nutrition 2, saturation 6; recipe crafting_shapeless×1 [neapolitan:vanilla_milkshake] |
| Vanilla Pod Block | `neapolitan:vanilla_pod_block` | recipe crafting_shaped×1 [neapolitan:vanilla_pod_block]; mined neapolitan:vanilla_pod_block |
| Vanilla Pods | `neapolitan:vanilla_pods` | recipe crafting_shapeless×1 [neapolitan:vanilla_pods_from_vanilla_pod_block]; mined neapolitan:potted_vanilla_vine, n... |
| Vanilla Pudding | `neapolitan:vanilla_pudding` | nutrition 6, saturation 14.4; recipe crafting_shapeless×1 [neapolitan:vanilla_pudding] |
| White Strawberries | `neapolitan:white_strawberries` | nutrition 5, saturation 1; recipe crafting_shapeless×1 [neapolitan:white_strawberries]; mined neapolitan:strawberry_bush |
| Basket of White Strawberries | `neapolitan:white_strawberry_basket` | recipe crafting_shaped×1 [neapolitan:white_strawberry_basket]; mined neapolitan:white_strawberry_basket |

## Technical behaviour

- **Pack role (`docs/mods/load-fixes-inventory.md:122,231`):** Added on `2026-10-04` so [Twilight's Flavors & Delight](twilights-flavors-delight.md) registers its `4` flavored cake slices and `3` ice creams (`7` recipes + `4` cake loot tables live).
- **Data:** `167` loot tables, `126` advancements, `112` recipes, `12` placed features, `10` biome modifiers, `9` configured features, `6` `neoforge:data_maps`, `5` painting variants, `2` banner patterns, `2` jukebox songs, `2` trim patterns.
- **Metadata note:** `pack.mcmeta` declares `pack_format = 9`. `docs/mods/load-fixes-inventory.md:281` notes `chimpanzee` and `plantain_spider` appear in the pack-wide `Entity ... has no attributes` startup noise.

## Integrations

- **Required:** `blueprint` (`[8.0.6,)`).
- **Downstream bridge:** Unlocks [Twilight's Flavors & Delight](twilights-flavors-delight.md)'s flavored desserts.
- **Tag compat:** `abnormals_delight`, `environmental`.

## Evidence

- `pack/mods/neapolitan.pw.toml` (`neapolitan-1.21.1-6.0.1.jar`, sha1 `998d7e4251c51c841010ddac4c5311188e630a8d`, CurseForge `382016` / `7119475`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and dossier metadata.
- Runtime config: `neapolitan-common.toml`.
- Runtime inventory: `docs/mods/reference/data/neapolitan.tsv` (`1` biome, `118` blocks, `7` effects, `2` entities, `2` entity-other, `96` items).
