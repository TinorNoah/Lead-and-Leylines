+++
path = "mods/ars-nouveaus-flavors-delight.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "runtime-data", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Ars Nouveau's Flavors & Delight

Ars Nouveau's Flavors & Delight (`arsdelight`, `arsdelight-2.2.6.jar`, `both` sides, LGPL-2.1, author `lcy0x1`) bridges [Ars Nouveau](ars-nouveau.md) and [Farmer's Delight](farmers-delight.md) with sourceberry/archwood/wilden foods, status effects, and Patchouli entries (`85` TSV rows: `6` effects + `79` items / `6` empty-obtain; `186` lang keys).

## In this pack

- **Build:** `arsdelight-2.2.6.jar` (`sha1:54b61d970b9c93ebce05feb464956b4d0532147d`, CurseForge `1131668` / file `10158009`, `side = "both"`, `pack/mods/ars-nouveaus-flavors-delight.pw.toml`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `Registrate-MC1.21-1.3.0+67.jar`, `l2core-3.0.8+16.jar`, `l2modularblocks-3.0.0+4.jar`, `l2serial-3.0.9+5.jar`.
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.61,)`), `minecraft` (`[1.21,1.22)`), [Farmer's Delight](farmers-delight.md) (`farmersdelight` `[1.3,)`, `AFTER`, `mandatory=true`), and [Ars Nouveau](ars-nouveau.md) (`ars_nouveau` `[5.13.1,)`, `AFTER`, `mandatory=true`).
- **Mixins (`arsdelight.mixins.json`, `5` common, `0` client, `0` server):** `AddItemModifierAccessor`, `DrygmyTileMixin`, `EffectInfuseMixin`, `LootTableAccessor`, `LootTableProviderMixin`.
- **Pack overrides:**
  - `pack/global_packs/required_data/lead-leylines-orphan-loot/data/arsdelight/loot_table/blocks/` stubs `6` empty loot tables (`dawnberry_crate`, `dawnberry_jelly`, `dawnberry_pie`, `lightchee_crate`, `lightchee_jelly`, `lightchee_pie`).
  - `pack/global_packs/required_data/lead-leylines-load-fixes/data/farmersdelight/tags/{block,item}/pies.json` references `arsdelight` pies.
- **Runtime configs:**
  - `arsdelight-server.toml`: `maxShieldingAbsorption = 8.0`, `wildenSpellDamageBonus = 0.2`, `wildenMaxManaBonus = 0.2`, `wildenManaRegenBonus = 0.2`, `drygmyFarmingToolPlainCopy = false`, `drygmyFarmingDamageTool = 2`.
  - `arsdelight-common.toml`: `enableThirstCompat = true`.

## Food and farming

### Status effects (`6` `effect` rows)

| Name | ID | Notes |
| --- | --- | --- |
| Blast Resistance | `arsdelight:blast_resistance` | — |
| Flourishing | `arsdelight:flourishing` | — |
| Freezing Spell | `arsdelight:freezing_spell` | — |
| Lightning Curse | `arsdelight:lightning_curse` | — |
| Synchronized Shield | `arsdelight:synchronized_shield` | — |
| Wilden | `arsdelight:wilden` | — |

### Foods, ingredients, and blocks (`79` `item` rows)

The `6` empty-obtain items (`arsdelight:bowl_of_honey_glazed_chimera`, `arsdelight:bowl_of_wilden_salad`, `arsdelight:chimera_horn`, `arsdelight:chimera_meat`, `arsdelight:horn_roll`, `arsdelight:wilden_meat`) come from feast servings or global loot modifiers (`data/arsdelight/loot_modifiers/`).

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Activated Bastion Jam | `arsdelight:activated_bastion_jam` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/activated_bastion_jam] |
| Activated Mendosteen Jam | `arsdelight:activated_mendosteen_jam` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/activated_mendosteen_jam] |
| Arch Sauce | `arsdelight:arch_sauce` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [arsdelight:cooking/arch_sauce] |
| Arch Soup | `arsdelight:arch_soup` | nutrition 4, saturation 3.2; recipe farmersdelight:cooking×1 [arsdelight:cooking/arch_soup] |
| Archwood Cabinet | `arsdelight:archwood_cabinet` | recipe crafting_shaped×1 [arsdelight:archwood_cabinet]; mined arsdelight:archwood_cabinet |
| Bastion Crate | `arsdelight:bastion_crate` | recipe crafting_shaped×1 [arsdelight:bastion_crate]; mined arsdelight:bastion_crate |
| Bastion Hornbeer | `arsdelight:bastion_hornbeer` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/bastion_hornbeer] |
| Bastion Jelly | `arsdelight:bastion_jelly` | nutrition 4, saturation 4.8; recipe farmersdelight:cooking×1 [arsdelight:cooking/bastion_jelly]; mined arsdelight:bastion_jelly |
| Bastion Pie | `arsdelight:bastion_pie` | recipe crafting_shaped×2 [arsdelight:bastion_pie (+1)] |
| Bastion Pie Slice | `arsdelight:bastion_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/bas... |
| Bastion Pork | `arsdelight:bastion_pork` | nutrition 14, saturation 22.4; recipe farmersdelight:cooking×1 [arsdelight:cooking/bastion_pork] |
| Bastion Tea | `arsdelight:bastion_tea` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/bastion_tea] |
| Blazing Bark | `arsdelight:blazing_bark` | recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/arsdelight/cutting/red_archwood_log (+3)] |
| Bombegranate Crate | `arsdelight:bombegrante_crate` | recipe crafting_shaped×1 [arsdelight:bombegrante_crate]; mined arsdelight:bombegrante_crate |
| Bombegranate Hornbeer | `arsdelight:bombegrante_hornbeer` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/bombegrante_hornbeer] |
| Bombegranate Jelly | `arsdelight:bombegrante_jelly` | nutrition 4, saturation 4.8; recipe farmersdelight:cooking×1 [arsdelight:cooking/bombegrante_jelly]; mined arsdelight:bombegran... |
| Bombegranate Pie | `arsdelight:bombegrante_pie` | recipe crafting_shaped×2 [arsdelight:bombegrante_pie (+1)] |
| Bombegranate Pie Slice | `arsdelight:bombegrante_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/bom... |
| Bombegranate Steak | `arsdelight:bombegrante_steak` | nutrition 16, saturation 25.6; recipe farmersdelight:cooking×1 [arsdelight:cooking/bombegrante_steak] |
| Bombegranate Tea | `arsdelight:bombegrante_tea` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/bombegrante_tea] |
| Bowl of Honey Glazed Chimera | `arsdelight:bowl_of_honey_glazed_chimera` | nutrition 18, saturation 28.8 |
| Bowl of Wilden Salad | `arsdelight:bowl_of_wilden_salad` | nutrition 12, saturation 19.2 |
| Cascading Bark | `arsdelight:cascading_bark` | recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/arsdelight/cutting/blue_archwood_log (+3)] |
| Chimera Horn | `arsdelight:chimera_horn` | — |
| Chimera Meat | `arsdelight:chimera_meat` | nutrition 12, saturation 9.6 |
| Chimera Meat Slice | `arsdelight:chimera_meat_slice` | nutrition 6, saturation 4.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/chi... |
| Chimera Skewer | `arsdelight:chimera_skewer` | nutrition 7, saturation 5.6; recipe crafting_shapeless×1 [arsdelight:chimera_skewer] |
| Enchanter's Knife | `arsdelight:enchanters_knife` | durability 2031, attack_damage +5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epicfight_pois... |
| Flashing Bark | `arsdelight:flashing_bark` | recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/arsdelight/cutting/yellow_archwood (+3)] |
| Flashpine Crate | `arsdelight:flashpine_crate` | recipe crafting_shaped×1 [arsdelight:flashpine_crate]; mined arsdelight:flashpine_crate |
| Flashpine Hornbeer | `arsdelight:flashpine_hornbeer` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/flashpine_hornbeer] |
| Flashpine Jelly | `arsdelight:flashpine_jelly` | nutrition 4, saturation 4.8; recipe farmersdelight:cooking×1 [arsdelight:cooking/flashpine_jelly]; mined arsdelight:flashpine_j... |
| Flashpine Pie | `arsdelight:flashpine_pie` | recipe crafting_shaped×2 [arsdelight:flashpine_pie (+1)] |
| Flashpine Pie Slice | `arsdelight:flashpine_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/fla... |
| Flashpine Tea | `arsdelight:flashpine_tea` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/flashpine_tea] |
| Flourishing Bark | `arsdelight:flourishing_bark` | recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/arsdelight/cutting/green_archwood_log (+3)] |
| Frostaya Crate | `arsdelight:frostaya_crate` | recipe crafting_shaped×1 [arsdelight:frostaya_crate]; mined arsdelight:frostaya_crate |
| Frostaya Hornbeer | `arsdelight:frostaya_hornbeer` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/frostaya_hornbeer] |
| Frostaya Jelly | `arsdelight:frostaya_jelly` | nutrition 4, saturation 4.8; recipe farmersdelight:cooking×1 [arsdelight:cooking/frostaya_jelly]; mined arsdelight:frostaya_jelly |
| Frostaya Mutton | `arsdelight:frostaya_mutton` | nutrition 16, saturation 25.6; recipe farmersdelight:cooking×1 [arsdelight:cooking/frostaya_mutton] |
| Frostaya Pie | `arsdelight:frostaya_pie` | recipe crafting_shaped×2 [arsdelight:frostaya_pie (+1)] |
| Frostaya Pie Slice | `arsdelight:frostaya_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/fro... |
| Frostaya Tea | `arsdelight:frostaya_tea` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/frostaya_tea] |
| Grilled Chimera Meat | `arsdelight:grilled_chimera_meat` | nutrition 18, saturation 25.2; recipe campfire_cooking×1, smoking×1 [arsdelight:grilled_chimera_meat_from_chimera_meat_campfire... |
| Grilled Chimera Meat Slice | `arsdelight:grilled_chimera_meat_slice` | nutrition 9, saturation 12.6; recipe campfire_cooking×1, smoking×1 [arsdelight:grilled_chimera_meat_slice_from_chimera_meat_sli... |
| Grilled Chimera Skewer | `arsdelight:grilled_chimera_skewer` | nutrition 12, saturation 16.8; recipe campfire_cooking×1, smoking×1 [arsdelight:grilled_chimera_skewer_from_chimera_skewer_camp... |
| Grilled Wilden Meat | `arsdelight:grilled_wilden_meat` | nutrition 10, saturation 14; recipe campfire_cooking×1, smoking×1 [arsdelight:grilled_wilden_meat_from_wilden_meat_campfire (+1)] |
| Grilled Wilden Meat Slice | `arsdelight:grilled_wilden_meat_slice` | nutrition 5, saturation 7; recipe campfire_cooking×1, smoking×1 [arsdelight:grilled_wilden_meat_slice_from_wilden_meat_slice_ca... |
| Grilled Wilden Skewer | `arsdelight:grilled_wilden_skewer` | nutrition 8, saturation 11.2; recipe campfire_cooking×1, smoking×1 [arsdelight:grilled_wilden_skewer_from_wilden_skewer_campfir... |
| Honey Glazed Chimera | `arsdelight:honey_glazed_chimera` | recipe farmersdelight:cooking×1 [arsdelight:cooking/honey_glazed_chimera]; mined arsdelight:honey_glazed_chimera |
| Horn Roll | `arsdelight:horn_roll` | nutrition 12, saturation 19.2 |
| Mendosteen Chicken | `arsdelight:mendosteen_chicken` | nutrition 10, saturation 16; recipe farmersdelight:cooking×1 [arsdelight:cooking/mendosteen_chicken] |
| Mendosteen Crate | `arsdelight:mendosteen_crate` | recipe crafting_shaped×1 [arsdelight:mendosteen_crate]; mined arsdelight:mendosteen_crate |
| Mendosteen Hornbeer | `arsdelight:mendosteen_hornbeer` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/mendosteen_hornbeer] |
| Mendosteen Jelly | `arsdelight:mendosteen_jelly` | nutrition 4, saturation 4.8; recipe farmersdelight:cooking×1 [arsdelight:cooking/mendosteen_jelly]; mined arsdelight:mendosteen... |
| Mendosteen Pie | `arsdelight:mendosteen_pie` | recipe crafting_shaped×2 [arsdelight:mendosteen_pie (+1)] |
| Mendosteen Pie Slice | `arsdelight:mendosteen_pie_slice` | nutrition 3, saturation 1.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/men... |
| Mendosteen Tea | `arsdelight:mendosteen_tea` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/mendosteen_tea] |
| Neutralized Bombegranate Jam | `arsdelight:neutralized_bombegrante_jam` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/neutralized_bombegrante_jam] |
| Neutralized Flashpine Jam | `arsdelight:neutralized_flashpine_jam` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/neutralized_flashpine_jam] |
| Neutralized Frostaya Jam | `arsdelight:neutralized_frostaya_jam` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/neutralized_frostaya_jam] |
| Source Berry Cookie | `arsdelight:source_berry_cookie` | nutrition 2, saturation 3.2; recipe crafting_shaped×1 [arsdelight:source_berry_cookie] |
| Source Berry Crate | `arsdelight:source_berry_crate` | recipe crafting_shaped×1 [arsdelight:source_berry_crate]; mined arsdelight:source_berry_crate |
| Source Berry Cupcake | `arsdelight:source_berry_cupcake` | nutrition 6, saturation 9.6; recipe farmersdelight:cooking×1 [arsdelight:cooking/source_berry_cupcake] |
| Source Berry Hornbeer | `arsdelight:source_berry_hornbeer` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/source_berry_hornbeer] |
| Source Berry Jam | `arsdelight:source_berry_jam` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/source_berry_jam] |
| Source Berry Jelly | `arsdelight:source_berry_jelly` | nutrition 4, saturation 4.8; recipe farmersdelight:cooking×1 [arsdelight:cooking/source_berry_jelly]; mined arsdelight:source_b... |
| Source Berry Pie Slice | `arsdelight:source_berry_pie_slice` | nutrition 3, saturation 4.8; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/sou... |
| Source Berry Tea | `arsdelight:source_berry_tea` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/source_berry_tea] |
| Unstable Cocktail | `arsdelight:unstable_cocktail` | nutrition 0, saturation 0; recipe farmersdelight:cooking×1 [arsdelight:cooking/unstable_cocktail] |
| Vexing Bark | `arsdelight:vexing_bark` | recipe ars_unification:cut×2, farmersdelight:cutting×2 [ars_unification:cut/arsdelight/cutting/purple_archwood_log (+3)] |
| Wilden Horn Powder | `arsdelight:wilden_horn_powder` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/wilden_horn (+1)] |
| Wilden Meat | `arsdelight:wilden_meat` | nutrition 6, saturation 4.8 |
| Wilden Meat Slice | `arsdelight:wilden_meat_slice` | nutrition 3, saturation 2.4; recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/wil... |
| Wilden Salad | `arsdelight:wilden_salad` | recipe crafting_shaped×1 [arsdelight:wilden_salad]; mined arsdelight:wilden_salad |
| Wilden Sauce | `arsdelight:wilden_sauce` | nutrition 6, saturation 9.6; recipe farmersdelight:cooking×1 [arsdelight:cooking/wilden_sauce] |
| Wilden Skewer | `arsdelight:wilden_skewer` | nutrition 4, saturation 3.2; recipe crafting_shapeless×1 [arsdelight:wilden_skewer] |
| Wilden Spike Powder | `arsdelight:wilden_spike_powder` | recipe ars_unification:cut×1, farmersdelight:cutting×1 [ars_unification:cut/arsdelight/cutting/wilden_spike (+1)] |
| Wilden Stew | `arsdelight:wilden_stew` | nutrition 12, saturation 19.2; recipe farmersdelight:cooking×1 [arsdelight:cooking/wilden_stew] |

## Technical behaviour

- **In-game guide & data:** Ships `7` Worn Notebook Patchouli entries (`assets/ars_nouveau/patchouli_books/worn_notebook/en_us/`), `126` recipes, `101` advancements, `28` loot tables, `4` loot modifiers, `4` `neoforge:data_maps`, plus optional compat data for `delightful`, `cuisinedelight`, and `diet`.
- **Upstream copy-paste metadata:** `neoforge.mods.toml` description erroneously says *"Crossover contents between Twilight Forest and Farmer's Delight"*; `pack.mcmeta` ships template `"examplemod resources"` with `pack_format = 9`.
- **Doc drift:** `docs/mods/load-fixes-inventory.md:26` and `docs/mods/phase2-followups.md:59` still mention `arsdelight-2.2.2.jar`; the pack installs `2.2.6`.

## Integrations

- **Required:** [Ars Nouveau](ars-nouveau.md) and [Farmer's Delight](farmers-delight.md).
- **Bundled:** `l2core`, `l2modularblocks`, `l2serial`, `Registrate`.
- **Optional data compat:** `delightful`, `cuisinedelight`, `diet`.

## Evidence

- `pack/mods/ars-nouveaus-flavors-delight.pw.toml` (`arsdelight-2.2.6.jar`, sha1 `54b61d970b9c93ebce05feb464956b4d0532147d`, CurseForge `1131668` / `10158009`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and dossier metadata.
- Pack overrides: `lead-leylines-orphan-loot/data/arsdelight/` and `lead-leylines-load-fixes/data/farmersdelight/tags/`.
- Runtime configs: `arsdelight-{server,common}.toml`.
- Runtime inventory: `docs/mods/reference/data/ars-nouveaus-flavors-delight.tsv` (`6` effects, `79` items, `6` empty-obtain).
