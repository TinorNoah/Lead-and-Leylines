+++
path = "mods/compat-structure.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Compat Structure

Compat Structure (`compatstructures`, `compatstructures-1.0.3.jar`, `both` sides) adds cross-mod bridge structures loaded dynamically through `compatapi:compatstructure`. Of the 20 mod compat directories shipped under `data/compatstructures/compats/` (1,161 files), **10** match installed mods and register **59** active TSV structures; the other 10 stay dormant.

Required dependency: `compatapi`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides, KubeJS rules, or Cristel Lib configs:** Structures load dynamically through `compatapi`, so no `cristellib` toggle or placement JSON5 files are generated.
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles runtime spacings (e.g. `compats/twilightforest/portal`: `98/84` in jar → `196/168` in TSV).
- **Dormant compat directories (10, mods not installed):** `ad_astra`, `aether`, `alexscaves`, `alexsmobs`, `biomesoplenty`, `botania`, `immersiveengineering`, `naturalist`, `quark`, `tconstruct`.

### Problems found

- **Unedited MDK template metadata:** `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs and the catalog/store description reads `Example mod description.`.
- **No Cristel Lib controls:** Individual structures cannot be toggled or tuned via `cristellib` configs.
- **Potential Twilight Forest portal bypass:** `compatstructures:compats/twilightforest/portal` spawns in `108` biomes including `#minecraft:is_forest`, `#minecraft:is_taiga`, `plains`, `desert`, and `savanna` (`98/84` pre-Structurify, `196/168` runtime).

## Technical behaviour

- **Mixins:** None.
- **Code footprint (3 Java classes):** `compatstructures`, `compatstructuresClient`, and `Config`. All worldgen content lives in `data/compatstructures/compats/<modid>/` using structure type `compatapi:compatstructure`.
- **Lang:** 0 keys.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| `ae2` (1) | `compatstructures:compats/ae2/ae2_mini_system` | 1 structure (`48/20` runtime, 87 biomes). |
| `ars_nouveau` (8) | `compatstructures:compats/ars_nouveau/{ars_tower,forest_magic,ice_nest,magic_house,mutant_tree,ritual,tree_1,wild_nest}` | 8 structures (`134/100`–`204/190` runtime). |
| `artifacts` (6) | `compatstructures:compats/artifacts/{crimson_campfire,good_house,lost_campfire,meteor,start,warped_campfire}` | 6 structures across Overworld, Nether (`crimson_campfire`, `warped_campfire`), and End (`meteor`). |
| `biomeswevegone` (3) | `compatstructures:compats/biomeswevegone/{colorful_box,colorful_house,oddion_cage}` | 3 structures (`200/160`–`240/220` runtime). |
| `create` (13) | `compatstructures:compats/create/{carousel,dark_factory,depot_train,factory_andesite,factory_gold,factory_iron,factory_steam,life_monument,pink1,sawmill,the_well,tool_shelfs,tower_elevator}` | 13 structures incl. factories, depot train, sawmill, carousel (`108/96`–`404/384` runtime). |
| `epicfight` (1) | `compatstructures:compats/epicfight/lost_tower` | 1 structure (`lost_tower`, `216/180` runtime, 25 biomes). |
| `iceandfire` (13) | `compatstructures:compats/iceandfire/{hunter_fire_dragon,hunter_ice_dragon,hunter_light_dragon,hunter_myrmex,hunter_pixie,large_island,nest_amphithere,nest_fire_dragon,nest_ice_dragon,nest_light_dragon,nest_sea,nexus,part_1}` | 13 structures incl. dragon hunters/nests, amphithere nest, sea nest, nexus (`188/168`–`440/400` runtime). |
| `irons_spellbooks` (5) | `compatstructures:compats/irons_spellbooks/{bamboo_holy,bamboo_magic_tower,fire_mud,only_tower,swamp_village_house_statue}` | 5 structures (`108/88`–`224/196` runtime). |
| `mowziesmobs` (4) | `compatstructures:compats/mowziesmobs/{camp,garden,naga_nest,peace}` | 4 structures (`140/120`–`254/214` runtime). |
| `twilightforest` (5) | `compatstructures:compats/twilightforest/{dark_herobrine,enchant_forest,on_trees,portal,tree_tw}` | 5 structures: 4 inside Twilight Forest biomes + `portal` in 108 Overworld/TF biomes (`196/168` runtime; pre-Structurify `98/84`). |

## Integrations

- **Required dependency:** [compat-api](compat-api.md).
- **Active bridge targets (10):** [applied-energistics-2](applied-energistics-2.md), [ars-nouveau](ars-nouveau.md), [artifacts](artifacts.md), [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md), [create](create.md), [epic-fight-mod](epic-fight-mod.md), [iceandfire-ce](iceandfire-ce.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), [mowzies-mobs](mowzies-mobs.md), [the-twilight-forest](the-twilight-forest.md).
- **Spacing:** [structurify](structurify.md).

## Needs a runtime test

- Check whether `compatstructures:compats/twilightforest/portal` places an active Twilight Forest portal in the Overworld that bypasses pack progression gates.
- Verify Ice and Fire dragon nests/hunters (`nest_*_dragon`, `hunter_*_dragon`) do not spawn near world spawn or bypass In Control's `1500`-block dragon exclusion rule.

## Evidence

- Jar metadata & data: `compatstructures-1.0.3.jar` (3 classes, 0 mixins, `META-INF/neoforge.mods.toml`, 20 directories under `data/compatstructures/compats/`, `twilightforest/portal` structure/biome-tag/structure_set JSONs).
- Configs: `pack/config/structurify.json`.
- Runtime data: `docs/mods/reference/data/compat-structure.tsv` (59 rows).
