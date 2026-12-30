+++
path = "mods/farmers-delight.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Farmer's Delight

Farmer's Delight (`farmersdelight`, `FarmersDelight-1.21.1-1.3.4.jar`, `both` sides) is the pack's primary farming and cooking framework, adding crops, Rich Soil, the Cooking Pot, Skillet, Cutting Board, knives, meals, feasts, and village compost heaps/farm crops. It registers 240 TSV IDs: 41 blocks, 2 mob effects (`comfort`, `nourishment`), 1 enchantment (`backstabbing`), 1 `entity-other`, 188 items, and 7 `potato-projectile` entries.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **Compat recipes (`pack/global_packs/required_data/lead-leylines-compat-recipes/`):** Replaces removed Farmer's Cutting mods with **537** `farmersdelight:cutting` recipes (pack format 48) across Create, Regions Unexplored, BetterEnd, BetterNether, Biomes We've Gone, and Twilight Forest.
- **Load-fix tags (`pack/global_packs/required_data/lead-leylines-load-fixes/data/farmersdelight/tags/`):** Overrides `{item,block}/pies.json`.
- **Common config (`.cache/mod-reference/server-config/farmersdelight-common.toml`):**
  - **Trades & utilities:** `enableFarmerFDTrades = true`, `enableWanderingTraderFDTrades = true`, `enableRopeReeling = true`, `enableCookingPotRecipeBook = true`, `enableVanillaCropCrates = true`, `cuttingBoardFortuneBonus = 0.1`.
  - **Farming & worldgen:** `richSoilBoostChance = 0.2`, `enableTomatoVineClimbingTaggedRopes = true`, `enableTomatoRopePermanence = true`, `generateFDChestLoot = true`, `generateVillageCompostHeaps = true`, `generateFDCropsOnVillageFarms = true`.
  - **Vanilla overrides:** `enableVanillaSoupExtraEffects = true`, `enableRabbitStewBuff = true`, `enableStackableSoupItems = true` (stacks `mushroom_stew`, `beetroot_soup`, `rabbit_stew` to 16), `enablePumpkinPieSneakToPlace = false`, `enableCuttingBoardDispenserBehavior = true`.
- **Empty `obtain` items (7 in TSV):**
  - `farmersdelight:debug_pumpkin_pie` — debug item.
  - `farmersdelight:rich_soil_farmland` — obtained in-world by tilling `rich_soil` with a hoe.
  - `farmersdelight:{gleaming_salad,honey_glazed_ham,roast_chicken,shepherds_pie,stuffed_pumpkin}` — plated feast servings scooped with bowls from their craftable `*_block` feast blocks.

### Problems found

- **Empty legacy directories:** Ships empty `data/farmersdelight/recipes/cutting/` and `data/farmersdelight/forge/biome_modifier/` directories alongside active singular `recipe/` and `neoforge/biome_modifier/`.
- **Tomato rope permanence side effect:** `enableTomatoRopePermanence = true` can cause creative/command `setblock` calls on rope vines to fail on the first attempt (noted in config comment).

## Technical behaviour

- **Mixins (`farmersdelight.mixins.json`):** `12` common (`ItemStackComponentizationFixMixin`, `V1460Mixin`, `V3818_3Mixin`, `CampfireBaleMixin`, `CuttingBoardDispenserMixin`, `KeepRichSoilGiantTreeMixin`, `KeepRichSoilTreeMixin`, `KeepRichSoilUntrampledMixin`, `NourishmentAlwaysEatMixin`, `PlacePumpkinPieMixin`, `RopeFenceConnectionMixin`, `VillagersTargetRichSoilMixin`) and `2` client (`CanvasSignEditScreenMixin`, `HideBlockBreakProgressMixin`).
- **Global Loot Modifiers (37):** Registered in `data/neoforge/loot_modifiers/global_loot_modifiers.json` (`data/farmersdelight/loot_modifiers/` ×37 JSONs) adding FD crops/tools/ropes to vanilla chest tables.
- **Data footprint:** 353 recipes, 229 advancements, 115 loot tables, 10 biome modifiers, 8 structures (village compost heaps).
- **Lang:** 479 keys (`98` tooltip/description/message/advancement keys).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & misc (`entity-other`) | `farmersdelight:{rotten_tomato}` | 1 `entity-other` entry; see `farmers-delight.tsv`. |
| Create potato cannon entries (`potato-projectile`) | `farmersdelight:{cabbage,fd_pie,fd_pie_slice,onion,pumpkin_slice,rotten_tomato,tomato}` | 7 FD crops/items usable as Create Potato Cannon ammo. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `farmersdelight:{comfort,nourishment}` | 2 food effects (`comfort`, `nourishment`). |
| Enchantment | `farmersdelight:{backstabbing}` | 1 knife enchantment (`backstabbing`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Blocks | `farmersdelight:{black_canvas_wall_sign,black_wall_hanging_canvas_sign,blue_canvas_wall_sign,blue_wall_hanging_canvas_sign,brown_canvas_wall_sign,brown_wall_hanging_canvas_sign,budding_tomatoes,cabbages,canvas_wall_sign,cyan_canvas_wall_sign,cyan_wall_hanging_canvas_sign,gray_canvas_wall_sign,gray_wall_hanging_canvas_sign,green_canvas_wall_sign,green_wall_hanging_canvas_sign,light_blue_canvas_wall_sign,light_blue_wall_hanging_canvas_sign,light_gray_canvas_wall_sign,light_gray_wall_hanging_canvas_sign,lime_canvas_wall_sign,lime_wall_hanging_canvas_sign,magenta_canvas_wall_sign,magenta_wall_hanging_canvas_sign,onions,orange_canvas_wall_sign,orange_wall_hanging_canvas_sign,pink_canvas_wall_sign,pink_wall_hanging_canvas_sign,pumpkin_pie,purple_canvas_wall_sign,purple_wall_hanging_canvas_sign,red_canvas_wall_sign,red_wall_hanging_canvas_sign,rice_panicles,tomatoes,tomatoes_on_rope,wall_hanging_canvas_sign,white_canvas_wall_sign,white_wall_hanging_canvas_sign,yellow_canvas_wall_sign,yellow_wall_hanging_canvas_sign}` | 41 blocks; full stats in `farmers-delight.tsv`. |
| Items (1) | `farmersdelight:{acacia_cabinet,apple_cider,apple_pie,apple_pie_slice,bacon,bacon_and_eggs,bacon_sandwich,baked_cod_stew,bamboo_basket,bamboo_cabinet,barbecue_stick,beef_patty,beef_stew,beetroot_crate,birch_cabinet,black_canvas_sign,black_hanging_canvas_sign,blue_canvas_sign,blue_hanging_canvas_sign,bone_broth,brown_canvas_sign,brown_hanging_canvas_sign,brown_mushroom_colony,cabbage,cabbage_crate,cabbage_leaf,cabbage_rolls,cabbage_seeds,cake_slice,canvas,canvas_rug,canvas_sign,carrot_crate,cherry_cabinet,chicken_cuts,chicken_sandwich,chicken_soup,chocolate_pie,chocolate_pie_slice,cod_roll,cod_slice,cooked_bacon,cooked_chicken_cuts,cooked_cod_slice,cooked_mutton_chops}` | 188 items; full stats in `farmers-delight.tsv`. |
| Items (2) | `farmersdelight:{cooked_rice,cooked_salmon_slice,cooking_pot,crimson_cabinet,cutting_board,cyan_canvas_sign,cyan_hanging_canvas_sign,dark_oak_cabinet,debug_pumpkin_pie,diamond_knife,dog_food,dumplings,egg_sandwich,fish_stew,flint_knife,fried_egg,fried_rice,fruit_salad,full_tatami_mat,gleaming_salad,gleaming_salad_block,glow_berry_custard,golden_knife,gray_canvas_sign,gray_hanging_canvas_sign,green_canvas_sign,green_hanging_canvas_sign,grilled_salmon,half_tatami_mat,ham,hamburger,hanging_canvas_sign,honey_cookie,honey_glazed_ham,honey_glazed_ham_block,horse_feed,hot_cocoa,iron_knife,jungle_cabinet,kelp_roll,kelp_roll_slice,light_blue_canvas_sign,light_blue_hanging_canvas_sign,light_gray_canvas_sign,light_gray_hanging_canvas_sign}` | 188 items; full stats in `farmers-delight.tsv`. |
| Items (3) | `farmersdelight:{lime_canvas_sign,lime_hanging_canvas_sign,magenta_canvas_sign,magenta_hanging_canvas_sign,mangrove_cabinet,melon_juice,melon_popsicle,milk_bottle,minced_beef,mixed_salad,mushroom_rice,mutton_chops,mutton_wrap,nether_salad,netherite_knife,noodle_soup,oak_cabinet,onion,onion_crate,onion_soup,orange_canvas_sign,orange_hanging_canvas_sign,organic_compost,pasta_with_meatballs,pasta_with_mutton_chop,pie_crust,pink_canvas_sign,pink_hanging_canvas_sign,potato_crate,pumpkin_pie_slice,pumpkin_slice,pumpkin_soup,purple_canvas_sign,purple_hanging_canvas_sign,ratatouille,raw_pasta,red_canvas_sign,red_hanging_canvas_sign,red_mushroom_colony,rice,rice_bag,rice_bale,rice_panicle,rice_roll_medley_block,rich_soil}` | 188 items; full stats in `farmers-delight.tsv`. |
| Items (4) | `farmersdelight:{rich_soil_farmland,roast_chicken,roast_chicken_block,roasted_mutton_chops,rootwood_cabinet,rope,rope_fence,rope_fence_gate,rotten_tomato,safety_net,salmon_roll,salmon_slice,sandy_shrub,shepherds_pie,shepherds_pie_block,skillet,smoked_ham,spruce_cabinet,squid_ink_pasta,steak_and_potatoes,stove,straw,straw_bale,stuffed_potato,stuffed_pumpkin,stuffed_pumpkin_block,sweet_berry_cheesecake,sweet_berry_cheesecake_slice,sweet_berry_cookie,tatami,tomato,tomato_crate,tomato_sauce,tomato_seeds,tree_bark,vegetable_noodles,vegetable_soup,virid_cabinet,warped_cabinet,wheat_dough,white_canvas_sign,white_hanging_canvas_sign,wild_beetroots,wild_cabbages,wild_carrots}` | 188 items; full stats in `farmers-delight.tsv`. |
| Items (5) | `farmersdelight:{wild_onions,wild_potatoes,wild_rice,wild_tomatoes,wolfram_knife,wooden_basket,yellow_canvas_sign,yellow_hanging_canvas_sign}` | 188 items; full stats in `farmers-delight.tsv`. |

## Integrations

- **Installed FD addons & food stack:** [ars-nouveaus-flavors-delight](ars-nouveaus-flavors-delight.md), [autochefs-delight](autochefs-delight.md), [barbeques-delight](barbeques-delight.md), [corn-delight](corn-delight.md), [create-central-kitchen](create-central-kitchen.md), [jadens-nether-expansion-delight](jadens-nether-expansion-delight.md), [my-nethers-delight](my-nethers-delight.md), [spice-of-life-carrot-edition](spice-of-life-carrot-edition.md), [twilights-flavors-delight](twilights-flavors-delight.md).
- **Cross-mod bridges:** [botany-pots](botany-pots.md) (`rich_soil_farmland` soil compat), [create](create.md) (potato projectile ammo).

## Needs a runtime test

- Confirm `generateVillageCompostHeaps = true` and `generateFDCropsOnVillageFarms = true` still place cleanly inside Epic Structures: Villages' replaced village templates.

## Evidence

- Jar metadata & data: `FarmersDelight-1.21.1-1.3.4.jar` (`farmersdelight.mixins.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`, 37 `loot_modifiers/`, empty legacy `recipes/` and `forge/` dirs).
- Pack files: `pack/global_packs/required_data/lead-leylines-compat-recipes/` (537 `farmersdelight:cutting` recipes), `pack/global_packs/required_data/lead-leylines-load-fixes/data/farmersdelight/tags/{item,block}/pies.json`.
- Configs: `.cache/mod-reference/server-config/farmersdelight-common.toml`.
- Runtime data: `docs/mods/reference/data/farmers-delight.tsv` (240 rows).
