+++
path = "mods/jadens-nether-expansion-delight.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "runtime-data", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Jaden's Nether Expansion Delight

Jaden's Nether Expansion Delight (`jadensnetherexpansiondelight`, `jadensnetherexpansiondelight-1.21.1-1.0.4a-neoforge.jar`, `both` sides, MIT License, author `Chaolux`) adds [Farmer's Delight](farmers-delight.md) foods, feast blocks, and knives for [Jaden's Nether Expansion](jadens-nether-expansion.md) (`43` `item` TSV rows / `3` empty-obtain; `58` lang keys, `0` mixins, `0` configs).

## In this pack

- **Build:** `jadensnetherexpansiondelight-1.21.1-1.0.4a-neoforge.jar` (`sha1:31bc2714fb5c3f19e1201c551755979eff1bf6ed`, CurseForge `1190275` / file `8232964`, `side = "both"`, `pack/mods/jadens-nether-expansion-delight.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Declares only `neoforge` (`[21,)`) and `minecraft` (`[1.21.1,1.22)`) — omits both [Farmer's Delight](farmers-delight.md) and [Jaden's Nether Expansion](jadens-nether-expansion.md).
- **Mixins / configs:** None.
- **Pack overrides:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/jadensnetherexpansiondelight/recipe/` disables `2` recipes (`blue_scale_fungus_roll.json`, `red_scale_fungus_roll.json`) with `neoforge:false`.

## Food and farming

Of the `3` empty-obtain items, `blue_scale_fungus_roll` and `red_scale_fungus_roll` have their recipes disabled by `lead-leylines-load-fixes`, and `honey_glazed_hogham` is served from placed `honey_glazed_hogham_block`.

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Banshee Cookie | `jadensnetherexpansiondelight:banshee_cookie` | nutrition 2, saturation 0.4; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:banshee_cookie] |
| Banshee Powder Ice Cream | `jadensnetherexpansiondelight:banshee_powder_ice_cream` | nutrition 7, saturation 5.6; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:banshee_powder_ice_cream] |
| Blue Scale Fungus Roll | `jadensnetherexpansiondelight:blue_scale_fungus_roll` | nutrition 6, saturation 4.8 |
| Cerebrage Rolls | `jadensnetherexpansiondelight:cerebrage_rolls` | nutrition 7, saturation 9.8; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:cerebrage_rolls] |
| Cooked Hogham Slice | `jadensnetherexpansiondelight:cooked_hogham_slice` | nutrition 4, saturation 5.6; recipe ars_unification:cut×1, campfire_cooking×1, farmersdelight:cutting×1, smelting×1 (+1) [ars_u... |
| Cooked Wraithing Flesh | `jadensnetherexpansiondelight:cooked_wraithing_flesh` | nutrition 5, saturation 1; recipe campfire_cooking×1, smelting×1, smoking×1 [jadensnetherexpansiondelight:cook/cooked_wraithing... |
| Cooked Wraithing Flesh Slice | `jadensnetherexpansiondelight:cooked_wraithing_flesh_slice` | nutrition 2, saturation 0.4; recipe ars_unification:cut×1, campfire_cooking×1, farmersdelight:cutting×1, smelting×1 (+1) [ars_u... |
| Ecto Ingot | `jadensnetherexpansiondelight:ecto_ingot` | recipe crafting_shapeless×1 [jadensnetherexpansiondelight:ecto_ingot] |
| Ecto Knife | `jadensnetherexpansiondelight:ecto_knife` | durability 2031, attack_damage +4.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epicfight_po... |
| Glowcheese Roll | `jadensnetherexpansiondelight:glowcheese_roll` | nutrition 6, saturation 7.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:glowcheese_roll] |
| Glowcheese Sandwich | `jadensnetherexpansiondelight:glowcheese_sandwich` | nutrition 9, saturation 16.2; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:glowcheese_sandwich] |
| Glowcheese Slice | `jadensnetherexpansiondelight:glowcheese_slice` | nutrition 3, saturation 0.6; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/jadensnetherexpansiond... |
| Hogham Slice | `jadensnetherexpansiondelight:hogham_slice` | nutrition 2, saturation 0.4; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/jadensnetherexpansiond... |
| Hogham Stew | `jadensnetherexpansiondelight:hogham_stew` | nutrition 10, saturation 18; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:hogham_stew] |
| Honey Glazed Hogham | `jadensnetherexpansiondelight:honey_glazed_hogham` | nutrition 14, saturation 33.6 |
| Honey Glazed Hogham Block | `jadensnetherexpansiondelight:honey_glazed_hogham_block` | recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:honey_glazed_hogham_block] |
| Lightspores Cheesecake | `jadensnetherexpansiondelight:lightspores_cheesecake` | recipe crafting_shaped×1, farmersdelight:cooking×1 [jadensnetherexpansiondelight:lightspores_cheesecake (+1)] |
| Lightspores Cheesecake Slice | `jadensnetherexpansiondelight:lightspores_cheesecake_slice` | nutrition 4, saturation 3.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/jadensnetherexpansiond... |
| Lightspores Juice | `jadensnetherexpansiondelight:lightspores_juice` | nutrition 7, saturation 11.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:lightspores_juice] |
| Lightspores Popsicle | `jadensnetherexpansiondelight:lightspores_popsicle` | nutrition 7, saturation 5.6; recipe crafting_shaped×1 [jadensnetherexpansiondelight:lightspores_popsicle] |
| Nether Dog Food | `jadensnetherexpansiondelight:nether_dog_food` | nutrition 8, saturation 11.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:nether_dog_food] |
| Nether Hamburger | `jadensnetherexpansiondelight:nether_hamburger` | nutrition 9, saturation 16.2; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:nether_hamburger] |
| Nightspores Cheesecake | `jadensnetherexpansiondelight:nightspores_cheesecake` | recipe crafting_shaped×1, farmersdelight:cooking×1 [jadensnetherexpansiondelight:nightspores_cheesecake (+1)] |
| Nightspores Cheesecake Slice | `jadensnetherexpansiondelight:nightspores_cheesecake_slice` | nutrition 4, saturation 3.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/jadensnetherexpansiond... |
| Nightspores Juice | `jadensnetherexpansiondelight:nightspores_juice` | nutrition 7, saturation 11.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:nightspores_juice] |
| Nightspores Popsicle | `jadensnetherexpansiondelight:nightspores_popsicle` | nutrition 7, saturation 5.6; recipe crafting_shaped×1 [jadensnetherexpansiondelight:nightspores_popsicle] |
| Ochre Cookie | `jadensnetherexpansiondelight:ochre_cookie` | nutrition 4, saturation 0.8; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:ochre_cookie] |
| Ochre Sauce | `jadensnetherexpansiondelight:ochre_sauce` | nutrition 6, saturation 7.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:ochre_sauce] |
| Pasta with Cooked Hogham | `jadensnetherexpansiondelight:pasta_with_cooked_hogham` | nutrition 9, saturation 19.8; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:pasta_with_cooked_hogham] |
| Pearlescent Cookie | `jadensnetherexpansiondelight:pearlescent_cookie` | nutrition 3, saturation 0.6; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:pearlescent_cookie] |
| Pearlescent Sauce | `jadensnetherexpansiondelight:pearlescent_sauce` | nutrition 6, saturation 7.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:pearlescent_sauce] |
| Red Scale Fungus Roll | `jadensnetherexpansiondelight:red_scale_fungus_roll` | nutrition 6, saturation 4.8 |
| Smelt Glowcheese | `jadensnetherexpansiondelight:smelt_glowcheese` | nutrition 6, saturation 8.4; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:smelt_glowcheese] |
| Spores Salad | `jadensnetherexpansiondelight:spores_salad` | nutrition 8, saturation 12.8; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:spores_salad] |
| Verdant Cookie | `jadensnetherexpansiondelight:verdant_cookie` | nutrition 2, saturation 1.2; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:verdant_cookie] |
| Verdant Sauce | `jadensnetherexpansiondelight:verdant_sauce` | nutrition 7, saturation 8.4; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:verdant_sauce] |
| Wisp Custard | `jadensnetherexpansiondelight:wisp_custard` | nutrition 7, saturation 9.8; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:wisp_custard] |
| Wisp Dumplings | `jadensnetherexpansiondelight:wisp_dumplings` | nutrition 8, saturation 17.6; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:wisp_dumplings] |
| Wisp Pie | `jadensnetherexpansiondelight:wisp_pie` | recipe crafting_shaped×1, farmersdelight:cooking×1 [jadensnetherexpansiondelight:wisp_pie (+1)] |
| Wisp Pie Slice | `jadensnetherexpansiondelight:wisp_pie_slice` | nutrition 4, saturation 3.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/jadensnetherexpansiond... |
| Wraithing Flesh Slice | `jadensnetherexpansiondelight:wraithing_flesh_slice` | nutrition 1, saturation 0.2; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/jadensnetherexpansiond... |
| Wraithing Flesh Stew | `jadensnetherexpansiondelight:wraithing_flesh_stew` | nutrition 7, saturation 11.2; recipe farmersdelight:cooking×1 [jadensnetherexpansiondelight:wraithing_flesh_stew] |
| Wrapped Wither Rose | `jadensnetherexpansiondelight:wrapped_wither_rose` | nutrition 7, saturation 4.2; recipe crafting_shapeless×1 [jadensnetherexpansiondelight:wrapped_wither_rose] |

## Technical behaviour

- **Data:** `57` recipes under `data/jadensnetherexpansiondelight/recipe/`, `9` `c/tags/item`, `3` `farmersdelight/tags/item`, `2` `farmersdelight/tags/block`, and `2` `origins/tags/item`.
- **Missing declared dependencies:** `META-INF/neoforge.mods.toml` fails to declare its runtime dependencies on `farmersdelight` and `netherexp`.
- **Doc alignment:** Matches `docs/mods/nether.md:16`.

## Integrations

- **Target mods (undeclared in TOML):** [Farmer's Delight](farmers-delight.md) and [Jaden's Nether Expansion](jadens-nether-expansion.md).
- **Tag compat:** `origins`.

## Evidence

- `pack/mods/jadens-nether-expansion-delight.pw.toml` (`jadensnetherexpansiondelight-1.21.1-1.0.4a-neoforge.jar`, sha1 `31bc2714fb5c3f19e1201c551755979eff1bf6ed`, CurseForge `1190275` / `8232964`, `side = "both"`).
- `META-INF/neoforge.mods.toml`.
- Pack overrides: `pack/global_packs/required_data/lead-leylines-load-fixes/data/jadensnetherexpansiondelight/recipe/`.
- Runtime inventory: `docs/mods/reference/data/jadens-nether-expansion-delight.tsv` (`43` items, `3` empty-obtain).
