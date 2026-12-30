+++
path = "mods/my-nethers-delight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# My Nether's Delight

My Nether's Delight (`mynethersdelight`, `MyNethersDelight-1.21.1-1.10.4.1.jar`, `both` sides, MIT License, author `SoyTutta`) expands [Farmer's Delight](farmers-delight.md) into the Nether with the Blazier, Nether Stove, Resurgent Soil, Powdery Cane, strider/hoglin/ghast feasts, and pungency status effects (`127` TSV rows: `15` blocks, `2` effects, `1` enchantment, `1` entity-other, `108` items / `8` empty-obtain; `187` lang keys).

## In this pack

- **Build:** `MyNethersDelight-1.21.1-1.10.4.1.jar` (`sha1:9c54439d65e77c7b4b711831138f81f3a849ff35`, CurseForge `1003673` / file `8854319`, `side = "both"`, `pack/mods/my-nethers-delight.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.4,)`), `minecraft` (`[1.21.1,1.22)`), and [Farmer's Delight](farmers-delight.md) (`farmersdelight` `[1.3.2,)`, `AFTER`). Optional (`AFTER`): `minersdelight` (`[1.4,)`), `brewinandchewin` (`[4.4.0,)`), `farmersrespite`.
- **Mixins (`mynethersdelight.mixins.json`, `8` common, `0` client, `0` server):** `FrogEntityMixin`, `StriderEntityDataMixin`, `StriderLogicMixin`, `StriderVisualMixin`, `KeepResurgentSoilGiantTreeMixin`, `KeepResurgentSoilTreeMixin`, `LivingEntityMixin`, `MobMixin`.
- **Pack overrides:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/mynethersdelight/loot_modifiers/` overrides `add_loot_bastion_treasure.json` and `add_loot_bastion_hoglin_stable.json` with `farmersdelight:add_loot_table` + `neoforge:loot_table_id` conditions.
- **Runtime config (`mynethersdelight-common.toml`):**
  - `[settings]`: `enablePiglinFoodTrades = true`, `piglinFoodTradeChance = 0.25`, `enableFrogMagmaCakeBehavior = true`.
  - `[farming]`: `enableResurgentSoilPropagation = true`, `resurgentSoilTickMultiplier = 1.0`, `resurgentSoilGrowthRange = 10`, `resurgentFarmlandHeatSearchRadius = 7`.
  - `[crafting]`: `enableBlazier = true`, `blazierCookingTimeMultiplier = 1.0`, `enableStoneCabinets = true`.
  - `[world]`: `generatePowderyCane = true`.

## Food and farming

### Status effects, enchantments, and projectile entities (`4` rows)

Note that `mynethersdelight:strider_rock` lacks an English lang entry (`entity.mynethersdelight.strider_rock`).

| Name | ID | Notes |
| --- | --- | --- |
| Caustic Pungency | `mynethersdelight:b_pungent` | — |
| Invigorating Pungency | `mynethersdelight:g_pungent` | — |
| Curse of Poaching | `mynethersdelight:poaching` | max level 1; on #minecraft:enchantable/weapon |
| entity.mynethersdelight.strider_rock | `mynethersdelight:strider_rock` | misc |

### Blocks (`15` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Blazier | `mynethersdelight:blazier_block` | hardness 0.75 |
| Bread Loaf | `mynethersdelight:bread_loaf_block` | hardness 0.5 |
| Cold Striderloaf | `mynethersdelight:cold_striderloaf_block` | hardness 0.5 |
| Ghasta With Cream | `mynethersdelight:ghasta_with_cream_block` | hardness 0.5 |
| Nether Stove | `mynethersdelight:nether_stove` | hardness 2 |
| Potted Bullet Pepper | `mynethersdelight:potted_bullet_pepper` | hardness 0 |
| Potted Powdery Cannon | `mynethersdelight:potted_powdery_cannon` | hardness 0 |
| Powdery Cane | `mynethersdelight:powdery_cane` | hardness 0 |
| Powdery Cannon | `mynethersdelight:powdery_cannon` | hardness 30 |
| Powdery Chubby Sapling | `mynethersdelight:powdery_chubby_sapling` | hardness 2 |
| Powdery Hanging Sign | `mynethersdelight:powdery_wall_hanging_sign` | hardness 1 |
| Powdery Sign | `mynethersdelight:powdery_wall_sign` | hardness 1 |
| Striderloaf | `mynethersdelight:striderloaf_block` | hardness 0.5 |
| Stuffed Hoglin | `mynethersdelight:stuffed_hoglin` | hardness 0.5 |
| Powdery Torch | `mynethersdelight:wall_powdery_torch` | hardness 0 |

### Items, foods, and ingredients (`108` `item` rows)

The `8` empty-obtain items (`mynethersdelight:plate_of_cold_striderloaf`, `mynethersdelight:plate_of_ghasta_with_cream`, `mynethersdelight:plate_of_striderloaf`, `mynethersdelight:plate_of_stuffed_hoglin_ham`, `mynethersdelight:plate_of_stuffed_hoglin_snout`, `mynethersdelight:resurgent_soil_farmland`, `mynethersdelight:roast_ear`, `mynethersdelight:strider_slice`) are feast servings plated in-world, `resurgent_soil_farmland` (tilled from resurgent soil), and global-loot-modifier drops (`roast_ear`, `strider_slice`).

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Bacon-wrapped Sausage on a Stick | `mynethersdelight:bacon-wrapped_sausage_on_a_stick` | nutrition 10, saturation 12; recipe crafting_shapeless×1 [mynethersdelight:crafting/bacon_wrapped_sausage_stick] |
| Blackstone Brick Cabinet | `mynethersdelight:blackstone_bricks_cabinet` | recipe stonecutting×1 [mynethersdelight:stonecutting/blackstone_bricks_cabinet]; mined mynethersdelight:blackstone_bricks_... |
| Blazier | `mynethersdelight:blazier` | recipe crafting_shaped×1 [mynethersdelight:crafting/blazefire]; mined mynethersdelight:blazier_block |
| Bleeding Tartar | `mynethersdelight:bleeding_tartar` | nutrition 6, saturation 9; recipe crafting_shapeless×1 [mynethersdelight:crafting/bleeding_tartar] |
| Blue Tenderloin Steak | `mynethersdelight:blue_tenderloin_steak` | nutrition 9, saturation 14.4; recipe crafting_shapeless×1 [mynethersdelight:crafting/blue_tenderloin_steak] |
| Boiled Egg | `mynethersdelight:boiled_egg` | nutrition 4, saturation 5.6; recipe campfire_cooking×1, farmersdelight:cooking×1, smelting×1, smoking×1 [mynethersdelight:... |
| Bread Loaf | `mynethersdelight:bread_loaf` | recipe smelting×1, smoking×1 [mynethersdelight:bread_loaf_from_smelting (+1)] |
| Breakfast Sampler | `mynethersdelight:breakfast_sampler` | nutrition 15, saturation 22.5; recipe crafting_shapeless×1 [mynethersdelight:crafting/breakfast_sampler] |
| Bullet Pepper | `mynethersdelight:bullet_pepper` | nutrition 2, saturation 2; recipe crafting_shapeless×1 [mynethersdelight:crafting/bullet_papper_crate_alt]; mined mynether... |
| Bullet Pepper Crate | `mynethersdelight:bullet_pepper_crate` | recipe crafting_shapeless×1 [mynethersdelight:crafting/bullet_papper_crate]; mined mynethersdelight:bullet_pepper_crate |
| Burnt Roll | `mynethersdelight:burnt_roll` | nutrition 10, saturation 12; recipe crafting_shapeless×1, farmersdelight:cooking×1 [mynethersdelight:cooking/burn_roll (+1)] |
| Chilidog | `mynethersdelight:chilidog` | nutrition 11, saturation 11; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/chilidog] |
| Cold Striderloaf | `mynethersdelight:cold_striderloaf` | mined mynethersdelight:cold_striderloaf_block |
| Cooked Loin | `mynethersdelight:cooked_loin` | nutrition 7, saturation 10.5; recipe campfire_cooking×1, smelting×1, smoking×1 [mynethersdelight:hoglin_loin_cooking (+2)]... |
| Crimson Fungus Colony | `mynethersdelight:crimson_fungus_colony` | mined mynethersdelight:crimson_fungus_colony |
| Crimson Stroganoff | `mynethersdelight:crimson_stroganoff` | nutrition 11, saturation 16.5; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/crimson_stroganoff] |
| Deviled Egg | `mynethersdelight:deviled_egg` | nutrition 5, saturation 7; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/deviled_egg] |
| Dried Ghast with Milk | `mynethersdelight:dried_ghast_with_milk` | nutrition 6, saturation 5.4; recipe crafting_shapeless×1 [mynethersdelight:crafting/dried_ghast_with_milk] |
| Egg Soup | `mynethersdelight:egg_soup` | nutrition 10, saturation 14; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/egg_soup] |
| Enchanted Golden Egg | `mynethersdelight:enchanted_golden_egg` | nutrition 4, saturation 8; loot mynethersdelight:chests/mnd_bastion_treasure |
| Fried Hoglin Chop | `mynethersdelight:fried_hoglin_chop` | nutrition 12, saturation 21.6; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/fried_hoglin_chop] |
| Fries Ghasta | `mynethersdelight:fries_ghasta` | nutrition 8, saturation 9.6; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/fries_ghasta] |
| Ghasmati | `mynethersdelight:ghasmati` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/cutting/ghasmati (+1)] |
| Ghast Dough | `mynethersdelight:ghast_dough` | nutrition 3, saturation 6; recipe ars_unification:cut×1, crafting_shapeless×1, farmersdelight:cutting×1 [ars_unification:c... |
| Ghast Salad | `mynethersdelight:ghast_salad` | nutrition 8, saturation 13.6; recipe crafting_shapeless×1 [mynethersdelight:crafting/ghast_salad] |
| Ghast Sourdough | `mynethersdelight:ghast_sourdough` | nutrition 3, saturation 6; recipe crafting_shapeless×1 [mynethersdelight:crafting/ghast_sourdough] |
| Ghasta | `mynethersdelight:ghasta` | nutrition 3, saturation 6; loot mynethersdelight:gameplay/mnd_piglin_bartering |
| Ghasta With Cream | `mynethersdelight:ghasta_with_cream` | recipe crafting_shaped×1 [mynethersdelight:crafting/ghasta_with_cream]; mined mynethersdelight:ghasta_with_cream_block |
| Giant Takoyaki | `mynethersdelight:giant_takoyaki` | nutrition 12, saturation 18; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/giant_tentacles] |
| Golden Egg | `mynethersdelight:golden_egg` | nutrition 4, saturation 8; recipe crafting_shaped×1 [mynethersdelight:crafting/golden_egg]; loot mynethersdelight:chests/m... |
| Golden Trophy | `mynethersdelight:golden_trophy` | recipe crafting_shaped×1 [mynethersdelight:crafting/golden_trophy]; mined mynethersdelight:golden_trophy; loot mynethersde... |
| Hoglin Hide | `mynethersdelight:hoglin_hide` | loot mynethersdelight:gameplay/mnd_piglin_bartering_without_food |
| Hoglin Loin | `mynethersdelight:hoglin_loin` | nutrition 4, saturation 2.8; loot mynethersdelight:chests/mnd_bastion_hoglin_stable, mynethersdelight:gameplay/mnd_piglin_... |
| Hoglin Sausage | `mynethersdelight:hoglin_sausage` | nutrition 2, saturation 1; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/cu... |
| Hoglin Trophy | `mynethersdelight:hoglin_trophy` | recipe ars_unification:cut×1, crafting_shaped×1, crafting_shapeless×2, farmersdelight:cutting×1 [ars_unification:cut/mynet... |
| Hot Cream | `mynethersdelight:hot_cream` | nutrition 1, saturation 16; recipe crafting_shapeless×1, farmersdelight:cooking×1 [mynethersdelight:cooking/hotcream (+1)] |
| Hot Cream Cone | `mynethersdelight:hot_cream_cone` | nutrition 4, saturation 8; recipe crafting_shapeless×1 [mynethersdelight:crafting/hotcream_cone] |
| Hot Wings | `mynethersdelight:hot_wings` | nutrition 6, saturation 5.4; recipe crafting_shapeless×1, farmersdelight:cooking×1 [mynethersdelight:cooking/hot_wings (+1)] |
| Hot Wings Bucket | `mynethersdelight:hot_wings_bucket` | nutrition 18, saturation 16.2; recipe crafting_shapeless×1 [mynethersdelight:crafting/hot_wings_bucket] |
| Hotdog | `mynethersdelight:hotdog` | nutrition 8, saturation 7.2; recipe crafting_shapeless×1 [mynethersdelight:crafting/hotdog] |
| Hotdog with Mixed Salad | `mynethersdelight:hotdog_with_mixed_salad` | nutrition 10, saturation 10; recipe crafting_shapeless×1 [mynethersdelight:crafting/hotdog_with_mixed_salad] |
| Hotdog with Nether Salad | `mynethersdelight:hotdog_with_nether_salad` | nutrition 10, saturation 10; recipe crafting_shapeless×1 [mynethersdelight:crafting/hotdog_with_nether_salad] |
| Leteos Compost | `mynethersdelight:letios_compost` | recipe crafting_shapeless×2 [mynethersdelight:crafting/letios_compost_from_bone_alt (+1)]; mined mynethersdelight:letios_c... |
| Magma Cake | `mynethersdelight:magma_cake_block` | recipe crafting_shaped×1, crafting_shapeless×1 [mynethersdelight:crafting/magma_cake (+1)] |
| Magma Cake Slice | `mynethersdelight:magma_cake_slice` | nutrition 2, saturation 4; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/cu... |
| Minced Strider | `mynethersdelight:minced_strider` | nutrition 2, saturation 3; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/cu... |
| Nether Brick Cabinet | `mynethersdelight:nether_bricks_cabinet` | recipe stonecutting×1 [mynethersdelight:stonecutting/nether_bricks_cabinet]; mined mynethersdelight:nether_bricks_cabinet |
| Nether Stove | `mynethersdelight:nether_bricks_soul_stove` | recipe crafting_shaped×1, crafting_shapeless×1 [mynethersdelight:crafting/soul_nethers_stove (+1)]; mined mynethersdelight... |
| Nether Stove | `mynethersdelight:nether_bricks_stove` | recipe crafting_shaped×1, crafting_shapeless×1 [mynethersdelight:crafting/nethers_stove (+1)]; mined mynethersdelight:neth... |
| Nether Burger | `mynethersdelight:nether_burger` | nutrition 12, saturation 18; recipe crafting_shapeless×1 [mynethersdelight:crafting/nether_burger] |
| Pepper Powder | `mynethersdelight:pepper_powder` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/cutting/bullet_pepper (+1)] |
| Plate of Cold Striderloaf | `mynethersdelight:plate_of_cold_striderloaf` | nutrition 9, saturation 4.5 |
| Plate of Ghasta with Cream | `mynethersdelight:plate_of_ghasta_with_cream` | nutrition 8, saturation 14.4 |
| Plate of Striderloaf | `mynethersdelight:plate_of_striderloaf` | nutrition 5, saturation 12.5 |
| Plate of Stuffed Hoglin | `mynethersdelight:plate_of_stuffed_hoglin` | nutrition 8, saturation 9.6; mined mynethersdelight:stuffed_hoglin |
| Plate of Stuffed Hoglin Ham | `mynethersdelight:plate_of_stuffed_hoglin_ham` | nutrition 12, saturation 18 |
| Plate of Stuffed Hoglin Snout | `mynethersdelight:plate_of_stuffed_hoglin_snout` | nutrition 14, saturation 25.2 |
| Powdery Cannon | `mynethersdelight:powder_cannon` | mined mynethersdelight:potted_powdery_cannon, mynethersdelight:powdery_cane (+2) |
| Block of Powdery Cannon | `mynethersdelight:powdery_block` | recipe crafting_shaped×1 [mynethersdelight:crafting/block_of_powdery_cannon]; mined mynethersdelight:powdery_block |
| Powdery Button | `mynethersdelight:powdery_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_... |
| Powdery Cabinet | `mynethersdelight:powdery_cabinet` | recipe crafting_shaped×1 [mynethersdelight:crafting/block_of_powdery_cabinet]; mined mynethersdelight:powdery_cabinet |
| Powdery Door | `mynethersdelight:powdery_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Fence | `mynethersdelight:powdery_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Fence Gate | `mynethersdelight:powdery_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Hanging Sign | `mynethersdelight:powdery_hanging_sign` | recipe crafting_shaped×1 [mynethersdelight:crafting/powdery_hanging_sign]; mined mynethersdelight:powdery_hanging_sign |
| Powdery Mosaic | `mynethersdelight:powdery_mosaic` | recipe crafting_shaped×1 [mynethersdelight:crafting/powdery_mosaic]; mined mynethersdelight:powdery_mosaic |
| Powdery Mosaic Slab | `mynethersdelight:powdery_mosaic_slab` | recipe crafting_shaped×1 [mynethersdelight:crafting/powdery_mosaic_slab]; mined mynethersdelight:powdery_mosaic_slab |
| Powdery Mosaic Stairs | `mynethersdelight:powdery_mosaic_stairs` | recipe crafting_shaped×1 [mynethersdelight:crafting/powdery_mosaic_stairs]; mined mynethersdelight:powdery_mosaic_stairs |
| Powdery Planks | `mynethersdelight:powdery_planks` | recipe ars_unification:cut×1, crafting_shapeless×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/myneth... |
| Powdery Pressure Plate | `mynethersdelight:powdery_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Sign | `mynethersdelight:powdery_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Slab | `mynethersdelight:powdery_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Stairs | `mynethersdelight:powdery_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Powdery Torch | `mynethersdelight:powdery_torch` | recipe crafting_shaped×1 [mynethersdelight:crafting/powdery_torch]; mined mynethersdelight:powdery_torch |
| Powdery Trapdoor | `mynethersdelight:powdery_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/mynethersdelight/powdery_planks_to_pow... |
| Raw Stuffed Hoglin | `mynethersdelight:raw_stuffed_hoglin` | recipe crafting_shaped×1 [mynethersdelight:crafting/raw_stuffed_hoglin] |
| Red Loin on a Stick | `mynethersdelight:red_loin_on_a_stick` | nutrition 10, saturation 14; recipe crafting_shapeless×1 [mynethersdelight:crafting/red_loin_on_a_stick] |
| Red Nether Brick Cabinet | `mynethersdelight:red_nether_bricks_cabinet` | recipe stonecutting×1 [mynethersdelight:stonecutting/red_nether_bricks_cabinet]; mined mynethersdelight:red_nether_bricks_... |
| Resurgent Soil | `mynethersdelight:resurgent_soil` | mined mynethersdelight:resurgent_soil, mynethersdelight:resurgent_soil_farmland; loot mynethersdelight:chests/mnd_bastion_... |
| Resurgent Soil Farmland | `mynethersdelight:resurgent_soil_farmland` | — |
| Roast Ear | `mynethersdelight:roast_ear` | nutrition 2, saturation 2 |
| Stuffed Hoglin | `mynethersdelight:roast_stuffed_hoglin` | recipe farmersdelight:cooking×1 [mynethersdelight:cooking/roast_stuffed_hoglin]; mined mynethersdelight:stuffed_hoglin |
| Roasted Sausage | `mynethersdelight:roasted_sausage` | nutrition 4, saturation 2.8; recipe campfire_cooking×1, smelting×1, smoking×1 [mynethersdelight:hoglin_sausage_cooking (+2)] |
| Rock Soup | `mynethersdelight:rock_soup` | nutrition 7, saturation 10.5; recipe crafting_shapeless×1, farmersdelight:cooking×1 [mynethersdelight:cooking/rock_soup (+1)] |
| Sausage and Potatoes | `mynethersdelight:sausage_and_potatoes` | nutrition 11, saturation 12.1; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/sausage_and_potatoes] |
| Scotch Eggs | `mynethersdelight:scotch_eggs` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/scotch_eggs] |
| Sizzling Pudding | `mynethersdelight:sizzling_pudding` | nutrition 9, saturation 11.7; recipe crafting_shapeless×1 [mynethersdelight:crafting/sizzling_pudding] |
| Skoglin Trophy | `mynethersdelight:skoglin_trophy` | recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/mynethersdelight/cutting/skoglin_trophy (+3)];... |
| Slices of Bread | `mynethersdelight:slices_of_bread` | nutrition 5, saturation 6; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/cu... |
| Spicy Cotton | `mynethersdelight:spicy_cotton` | nutrition 3, saturation 13.5; recipe crafting_shapeless×1 [mynethersdelight:crafting/spicy_cotton] |
| Spicy Curry | `mynethersdelight:spicy_curry` | nutrition 15, saturation 19.5; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/spicy_curry] |
| Spicy Hoglin Stew | `mynethersdelight:spicy_hoglin_stew` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/spicy_hoglin_stew] |
| Spicy Noodle Soup | `mynethersdelight:spicy_noodle_soup` | nutrition 16, saturation 20.8; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/spicy_noodle_soup] |
| Spicy Skewer | `mynethersdelight:spicy_skewer` | nutrition 7, saturation 12.6; recipe crafting_shapeless×1 [mynethersdelight:crafting/spicy_skewer] |
| Strider Egg | `mynethersdelight:strider_egg` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/mynethersdelight/... |
| Strider Rock | `mynethersdelight:strider_rock` | loot mynethersdelight:chests/mnd_bastion_hoglin_stable, mynethersdelight:gameplay/mnd_piglin_bartering |
| Strider Slice | `mynethersdelight:strider_slice` | nutrition 4, saturation 5.6 |
| Strider Stew | `mynethersdelight:strider_stew` | nutrition 8, saturation 9.6; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/strider_stew] |
| Strider with Grilled Fungus | `mynethersdelight:strider_with_grilled_fungus` | nutrition 10, saturation 18; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/strider_and_grilled_fungus] |
| Striderloaf | `mynethersdelight:striderloaf` | recipe crafting_shapeless×1 [mynethersdelight:crafting/striderloaf]; mined mynethersdelight:striderloaf_block |
| Block of Stripped Powdery Cannon | `mynethersdelight:stripped_powdery_block` | recipe ars_unification:cut×1, create:cutting×1, farmersdelight:cutting×1 [ars_unification:cut/farmersdelight/cutting/powde... |
| Stuffed Pepper | `mynethersdelight:stuffed_pepper` | nutrition 8, saturation 12.8; recipe crafting_shapeless×1 [mynethersdelight:crafting/stuffed_pepper] |
| Tear Popsicle | `mynethersdelight:tear_popsicle` | nutrition 3, saturation 1.2; recipe crafting_shaped×1 [mynethersdelight:crafting/tear_popsicle] |
| Toasts | `mynethersdelight:toasts` | nutrition 7, saturation 8.4; recipe campfire_cooking×1, smelting×1, smoking×1 [mynethersdelight:toast_cooking (+2)] |
| Twisted Ghasta | `mynethersdelight:twisted_ghasta` | nutrition 10, saturation 13; recipe farmersdelight:cooking×1 [mynethersdelight:cooking/twisted_ghasta] |
| Warped Fungus Colony | `mynethersdelight:warped_fungus_colony` | mined mynethersdelight:warped_fungus_colony |
| Waxed Hoglin Trophy | `mynethersdelight:waxed_hoglin_trophy` | recipe crafting_shapeless×1 [mynethersdelight:crafting/waxed_hoglin_trophy]; mined mynethersdelight:waxed_hoglin_trophy |
| Zoglin Trophy | `mynethersdelight:zoglin_trophy` | recipe crafting_shaped×1 [mynethersdelight:crafting/zoglin_trophy]; mined mynethersdelight:zoglin_trophy; loot mynethersde... |

## Technical behaviour

- **Data:** `134` recipes, `120` advancements, `52` loot tables, `20` loot modifiers, `4` `data_maps`, `2` biome modifiers, and `2` configured/placed features.
- **Legacy plural folders:** Also carries leftover plural folders (`advancements/`, `recipes/`, `tags/blocks/`, `tags/fluids/`, `forge/`) alongside active 1.21.1 singular folders.
- **Doc alignment:** Matches `docs/mods/content.md:52`.

## Integrations

- **Required:** [Farmer's Delight](farmers-delight.md).
- **Optional:** `minersdelight`, `brewinandchewin`, `farmersrespite`.

## Evidence

- `pack/mods/my-nethers-delight.pw.toml` (`MyNethersDelight-1.21.1-1.10.4.1.jar`, sha1 `9c54439d65e77c7b4b711831138f81f3a849ff35`, CurseForge `1003673` / `8854319`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and dossier metadata.
- Pack overrides: `pack/global_packs/required_data/lead-leylines-load-fixes/data/mynethersdelight/loot_modifiers/`.
- Runtime config: `mynethersdelight-common.toml`.
- Runtime inventory: `docs/mods/reference/data/my-nethers-delight.tsv` (`15` blocks, `2` effects, `1` enchantment, `1` entity-other, `108` items).
