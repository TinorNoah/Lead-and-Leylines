+++
path = "mods/mekanism-elements.pw.toml"
kind = "content"
status = "verified"
evidence = ["source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# mekanism-elements

Mekanism Elements (`mekanismelements`, `MekanismElements-1.21.1-3.0.30-NeoForge.jar`, `both` sides) expands Mekanism with chemical elements, new machines (radiation irradiator, etc.), medical/chemical consumables, 2 status effects (`radiation_resistance`, `sensory_paralysis`), 29 chemicals, 24 fluid/special blocks, and 143 items.

Required dependencies: `mekanism`, `mekanismgenerators`, `patchouli` (`24` guide files).

## In this pack

- **No pack overrides or scripts:** `mekanismelements` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **No generated config file:** No TOML/JSON config in `.cache/mod-reference/server-config/`.
- **Broken asset warnings noted:** Listed in `docs/mods/configs.md:61` for missing model/texture warnings during client reloads.

### Problems found

- **Overrides Mekanism's `structural_glass` recipe:** Ships `data/mekanism/recipe/structural_glass.json` directly in Mekanism's namespace.
- **`MixinClientTickHandler` listed in common `mixins`:** `mekanismelements.mixins.json` places all 9 mixins (including `MixinClientTickHandler`) in `"mixins"` with `"client": []`.
- **24 empty-obtain fluid buckets in TSV:** Chemical/fluid buckets filled from machines/tanks rather than crafting recipes.

## Technical behaviour

- **9 mixins (`mekanismelements.mixins.json`):** `MixinTileEntityChemicalInfuser`, `MixinTileEntityGasGenerator`, `MixinClientTickHandler`, `MixinCommonPlayerTickHandler`, `MixinComponentBackedChemicalTank`, `MixinItemChemicalArmor`, `MixinItemJetpack`, `MixinItemMekaSuitArmor`, `MixinModuleJetpackUnit`.
- **Mekanism chemical data maps:** Extends `chemical_attribute_{cooled_coolant,fuel,heated_coolant,radioactivity}.json` under `data/mekanism/data_maps/mekanism/chemical/`.
- **ChemLib recipes:** Ships 16 `chemlib/recipe/` JSONs alongside 269 `mekanismelements/recipe/` files.

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effects | `mekanismelements:{radiation_resistance,sensory_paralysis}` | 2 effects (radiation mitigation and chemical toxicity). |
| Chemicals | `mekanismelements:{americium,ammonia,ammonium_nitrate,ammonium_nitrate_solution,aqua_regia,beryllium,bromine,californium,compressed_air,curium,dissolved_spent_nuclear_waste,helium,hydrogen_cyanide,iodine,methane,netherite_acid,nitric_acid,nitric_oxide,nitrogen,nitrogen_dioxide,potassium_chloride,potassium_cyanide,potassium_hydroxide,potassium_iodide,seawater,strontium,superheated_helium,xenon,yttrium}` | 29 registered Mekanism chemicals (helium, nitrogen, ammonia, iodine, xenon, yttrium, etc.). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Fluid / special blocks | `mekanismelements:{ammonia,ammonium_nitrate,ammonium_nitrate_solution,antimatter_fluid,beryllium,bromine,compressed_air,helium,hydrogen_cyanide,iodine,methane,nitric_acid,nitric_oxide,nitrogen,nitrogen_dioxide,potassium_chloride,potassium_cyanide,potassium_hydroxide,potassium_iodide,seawater,strontium,superheated_helium,xenon,yttrium}` | 24 `block` entries. |
| Items (1) | `mekanismelements:{adsorption_separator,air_compressor,ammonia_bucket,ammonium_nitrate_bucket,ammonium_nitrate_solution_bucket,antimatter_fluid_bucket,aqua_high_quality_concrete,aqua_high_quality_concrete_slab,aqua_high_quality_concrete_stairs,beryllium_bucket,black_high_quality_concrete,black_high_quality_concrete_slab,black_high_quality_concrete_stairs,blue_high_quality_concrete,blue_high_quality_concrete_slab,blue_high_quality_concrete_stairs,bromine_bucket,brown_high_quality_concrete,brown_high_quality_concrete_slab,brown_high_quality_concrete_stairs,chemical_demolition_machine,clump_high_quality_concrete,clump_high_quality_concrete_aqua,clump_high_quality_concrete_black,clump_high_quality_concrete_blue,clump_high_quality_concrete_brown,clump_high_quality_concrete_cyan,clump_high_quality_concrete_dark_red,clump_high_quality_concrete_gray,clump_high_quality_concrete_green,clump_high_quality_concrete_light_blue,clump_high_quality_concrete_light_gray,clump_high_quality_concrete_lime,clump_high_quality_concrete_magenta,clump_high_quality_concrete_orange,clump_high_quality_concrete_pink,clump_high_quality_concrete_purple,clump_high_quality_concrete_red,clump_high_quality_concrete_white,clump_high_quality_concrete_yellow,compressed_air_bucket,cyan_high_quality_concrete,cyan_high_quality_concrete_slab,cyan_high_quality_concrete_stairs,dark_red_high_quality_concrete,dark_red_high_quality_concrete_slab,dark_red_high_quality_concrete_stairs,dust_beryllium}` | Part of 143 items/blocks/buckets/pills/syringes/machines; full stats in `mekanism-elements.tsv`. |
| Items (2) | `mekanismelements:{dust_calcium_oxide,gray_high_quality_concrete,gray_high_quality_concrete_slab,gray_high_quality_concrete_stairs,green_high_quality_concrete,green_high_quality_concrete_slab,green_high_quality_concrete_stairs,helium_bucket,high_performance_adsorbent,high_performance_adsorbent_beryllium,high_performance_adsorbent_copper,high_performance_adsorbent_gold,high_performance_adsorbent_iron,high_performance_adsorbent_lead,high_performance_adsorbent_osmium,high_performance_adsorbent_tin,high_performance_adsorbent_uranium,high_quality_concrete,high_quality_concrete_slab,high_quality_concrete_stairs,hydrogen_cyanide_bucket,infinity_ore_reprocessing,ingot_beryllium,iodine_bucket,light_blue_high_quality_concrete,light_blue_high_quality_concrete_slab,light_blue_high_quality_concrete_stairs,light_gray_high_quality_concrete,light_gray_high_quality_concrete_slab,light_gray_high_quality_concrete_stairs,lime_high_quality_concrete,lime_high_quality_concrete_slab,lime_high_quality_concrete_stairs,magenta_high_quality_concrete,magenta_high_quality_concrete_slab,magenta_high_quality_concrete_stairs,methane_bucket,nitric_acid_bucket,nitric_oxide_bucket,nitrogen_bucket,nitrogen_dioxide_bucket,orange_high_quality_concrete,orange_high_quality_concrete_slab,orange_high_quality_concrete_stairs,pellet_neutron_source,pink_high_quality_concrete,pink_high_quality_concrete_slab,pink_high_quality_concrete_stairs}` | Part of 143 items/blocks/buckets/pills/syringes/machines; full stats in `mekanism-elements.tsv`. |
| Items (3) | `mekanismelements:{potassium_chloride_bucket,potassium_cyanide_bucket,potassium_hydroxide_bucket,potassium_iodide_bucket,powder_high_quality_concrete,powder_high_quality_concrete_aqua,powder_high_quality_concrete_black,powder_high_quality_concrete_blue,powder_high_quality_concrete_brown,powder_high_quality_concrete_cyan,powder_high_quality_concrete_dark_red,powder_high_quality_concrete_gray,powder_high_quality_concrete_green,powder_high_quality_concrete_light_blue,powder_high_quality_concrete_light_gray,powder_high_quality_concrete_lime,powder_high_quality_concrete_magenta,powder_high_quality_concrete_orange,powder_high_quality_concrete_pink,powder_high_quality_concrete_purple,powder_high_quality_concrete_red,powder_high_quality_concrete_white,powder_high_quality_concrete_yellow,purple_high_quality_concrete,purple_high_quality_concrete_slab,purple_high_quality_concrete_stairs,radiation_irradiator,red_high_quality_concrete,red_high_quality_concrete_slab,red_high_quality_concrete_stairs,seawater_bucket,seawater_pump,strontium_bucket,superheated_helium_bucket,syringe,syringe_anesthetic,syringe_flame_retardant,syringe_levitation,tablet_iodine,white_high_quality_concrete,white_high_quality_concrete_slab,white_high_quality_concrete_stairs,xenon_bucket,yellow_high_quality_concrete,yellow_high_quality_concrete_slab,yellow_high_quality_concrete_stairs,yttrium_bucket}` | Part of 143 items/blocks/buckets/pills/syringes/machines; full stats in `mekanism-elements.tsv`. |

## Integrations

- **Dependencies:** [mekanism](mekanism.md), [mekanism-generators](mekanism-generators.md), Patchouli (`docs/mods/utility.md:38`).
- **Mekanism overrides/data:** `data/mekanism/recipe/structural_glass.json`, `data/mekanism/data_maps/mekanism/chemical/*`.

## Needs a runtime test

- Confirm `MixinClientTickHandler` in common `mixins` does not fail on dedicated servers after updates, and check whether `data/mekanism/recipe/structural_glass.json` matches expected Mekanism progression.

## Evidence

- Jar metadata & data: `MekanismElements-1.21.1-3.0.30-NeoForge.jar` (`mekanismelements.mixins.json`, `data/mekanism/recipe/structural_glass.json`, `data/mekanism/data_maps/mekanism/chemical/*.json`).
- Runtime data: `docs/mods/reference/data/mekanism-elements.tsv`.
