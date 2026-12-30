+++
path = "mods/agritech-evolved.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Agritech: Evolved (ATE)

Agritech: Evolved (`agritechevolved`, `agritechevolved-1.1.0.9-mc-1.21.1.jar`, `both` sides, MIT License, author `MisterD Modding`) adds crop planters, composters, biomass burners, energy capacitors, silos, fertilizer spreaders, and upgrade modules (`52` `item` TSV rows, `157` lang keys, `0` mixins).

## In this pack

- **Build:** `agritechevolved-1.1.0.9-mc-1.21.1.jar` (`sha1:11795953941ce5c41852ce5005ef2257089fb094`, CurseForge `1287394` / file `10132872`, `side = "both"`, `pack/mods/agritech-evolved.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.268,)`) and `minecraft` (`[1.21.1]`). No mod dependencies.
- **Mixins:** None.
- **Pack overrides:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/agritechevolved/recipe/planter/crop/biomeswevegone/` overrides `2` misspelled-filename recipes (`japanses_orchid.json`, `pale_pumkin_seeds.json`) with corrected `biomeswevegone:japanese_orchid`, `biomeswevegone:pale_pumpkin`, and `biomeswevegone:pale_pumpkin_seeds` IDs gated by `neoforge:mod_loaded`.
- **Runtime config (`agritechevolved-common.toml`):**
  - `[modules.speed_modules]`: MK1 `1.5×` speed / `1.5×` power; MK2 `1.75×` / `1.75×`; MK3 `2.0×` / `2.0×`.
  - `[modules.yield_modules]`: MK1 `1.5×` yield / `0.95×` speed; MK2 `1.75×` / `0.9×`; MK3 `2.0×` / `0.75×`.
  - `[machines.planter]`: basic `1200` ticks, advanced `600` ticks (`128` RF/t, `100,000` RF buffer), cloche `1.15×` speed / `1.1×` yield.
  - `[machines.composter]`: `128` RF/t, `600` ticks, `100,000` RF buffer.
  - `[machines.burner]`: `100,000` RF buffer; crude biomass `250` RF / `50` ticks, biomass `2,500` RF / `100` ticks, compacted biomass `22,500` RF / `180` ticks, compacted biomass block `225,000` RF / `1,800` ticks.
  - `[machines.capacitors]`: T1 `500,000` RF / `512` RF/t; T2 `1,000,000` RF / `2,048` RF/t; T3 `4,000,000` RF / `8,192` RF/t.
  - `[machines.silo]`: range `16` blocks, `128` RF/t, `100,000` RF buffer, pull interval `60` ticks.
  - `[machines.fertilizer_spreader]`: range `16` blocks, `128` RF/t, `100,000` RF buffer, push interval `60` ticks, `8` items per push.

## Food and farming

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Advanced Planter | `agritechevolved:advanced_planter` | recipe crafting_shaped×1 [agritechevolved:advanced_planter]; mined agritechevolved:advanced_planter |
| Acacia Planter | `agritechevolved:basic_acacia_planter` | recipe crafting_shaped×1 [agritechevolved:basic_acacia_planter]; mined agritechevolved:basic_acacia_planter |
| Bamboo Planter | `agritechevolved:basic_bamboo_planter` | recipe crafting_shaped×1 [agritechevolved:basic_bamboo_planter]; mined agritechevolved:basic_bamboo_planter |
| Birch Planter | `agritechevolved:basic_birch_planter` | recipe crafting_shaped×1 [agritechevolved:basic_birch_planter]; mined agritechevolved:basic_birch_planter |
| Cherry Planter | `agritechevolved:basic_cherry_planter` | recipe crafting_shaped×1 [agritechevolved:basic_cherry_planter]; mined agritechevolved:basic_cherry_planter |
| Crimson Planter | `agritechevolved:basic_crimson_planter` | recipe crafting_shaped×1 [agritechevolved:basic_crimson_planter]; mined agritechevolved:basic_crimson_planter |
| Dark Oak Planter | `agritechevolved:basic_dark_oak_planter` | recipe crafting_shaped×1 [agritechevolved:basic_dark_oak_planter]; mined agritechevolved:basic_dark_oak_planter |
| Jungle Planter | `agritechevolved:basic_jungle_planter` | recipe crafting_shaped×1 [agritechevolved:basic_jungle_planter]; mined agritechevolved:basic_jungle_planter |
| Mangrove Planter | `agritechevolved:basic_mangrove_planter` | recipe crafting_shaped×1 [agritechevolved:basic_mangrove_planter]; mined agritechevolved:basic_mangrove_planter |
| Oak Planter | `agritechevolved:basic_planter` | recipe crafting_shaped×1 [agritechevolved:basic_planter]; mined agritechevolved:basic_planter |
| Spruce Planter | `agritechevolved:basic_spruce_planter` | recipe crafting_shaped×1 [agritechevolved:basic_spruce_planter]; mined agritechevolved:basic_spruce_planter |
| Warped Planter | `agritechevolved:basic_warped_planter` | recipe crafting_shaped×1 [agritechevolved:basic_warped_planter]; mined agritechevolved:basic_warped_planter |
| Biomass | `agritechevolved:biomass` | recipe crafting_shapeless×1 [minecraft:biomass_from_compacted]; used in 1: agritechevolved:compacted_biomass |
| Biomass Burner | `agritechevolved:biomass_burner` | recipe crafting_shaped×1 [agritechevolved:biomass_burner]; mined agritechevolved:biomass_burner |
| Black Terracotta Planter | `agritechevolved:black_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:black_terracotta_planter (+1)]; mined agritechevolved:black_ter... |
| Blue Terracotta Planter | `agritechevolved:blue_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:blue_terracotta_planter (+1)]; mined agritechevolved:blue_terra... |
| Brown Terracotta Planter | `agritechevolved:brown_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:brown_terracotta_planter (+1)]; mined agritechevolved:brown_ter... |
| Capacitor Tier 1 | `agritechevolved:capacitor_tier1` | recipe crafting_shaped×1 [agritechevolved:capacitor_tier1]; mined agritechevolved:capacitor_tier1; used in 1: agritechevolved:c... |
| Capacitor Tier 2 | `agritechevolved:capacitor_tier2` | recipe crafting_shaped×1 [agritechevolved:capacitor_tier2]; mined agritechevolved:capacitor_tier2; used in 1: agritechevolved:c... |
| Capacitor Tier 3 | `agritechevolved:capacitor_tier3` | recipe crafting_shaped×1 [agritechevolved:capacitor_tier3]; mined agritechevolved:capacitor_tier3 |
| Cloche Dome | `agritechevolved:cloche_dome` | recipe crafting_shaped×1 [agritechevolved:cloche_dome] |
| Compacted Biomass | `agritechevolved:compacted_biomass` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:compacted_biomass (+1)]; used in 3: agritechevolved:compacted_b... |
| Compacted Biomass Block | `agritechevolved:compacted_biomass_block` | recipe crafting_shaped×1 [agritechevolved:compacted_biomass_block]; mined agritechevolved:compacted_biomass_block; used in 1: m... |
| Composter | `agritechevolved:composter` | recipe crafting_shaped×1 [agritechevolved:composter]; mined agritechevolved:composter |
| Crude Biomass | `agritechevolved:crude_biomass` | recipe crafting_shaped×1 [agritechevolved:crude_biomass] |
| Cyan Terracotta Planter | `agritechevolved:cyan_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:cyan_terracotta_planter (+1)]; mined agritechevolved:cyan_terra... |
| Fertilizer Spreader | `agritechevolved:fertilizer_spreader` | recipe crafting_shaped×1 [agritechevolved:fertilizer_spreader]; mined agritechevolved:fertilizer_spreader |
| Gray Terracotta Planter | `agritechevolved:gray_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:gray_terracotta_planter (+1)]; mined agritechevolved:gray_terra... |
| Green Terracotta Planter | `agritechevolved:green_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:green_terracotta_planter (+1)]; mined agritechevolved:green_ter... |
| Infused Farmland | `agritechevolved:infused_farmland` | recipe agritechevolved:durability_shapeless×1 [agritechevolved:infused_farmland_from_mulch]; mined agritechevolved:infused_farm... |
| Light Blue Terracotta Planter | `agritechevolved:light_blue_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:light_blue_terracotta_planter (+1)]; mined agritechevolved:ligh... |
| Light Gray Terracotta Planter | `agritechevolved:light_gray_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:light_gray_terracotta_planter (+1)]; mined agritechevolved:ligh... |
| Lime Terracotta Planter | `agritechevolved:lime_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:lime_terracotta_planter (+1)]; mined agritechevolved:lime_terra... |
| Magenta Terracotta Planter | `agritechevolved:magenta_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:magenta_terracotta_planter (+1)]; mined agritechevolved:magenta... |
| Mulch | `agritechevolved:mulch` | recipe crafting_shaped×1 [agritechevolved:mulch]; mined agritechevolved:infused_farmland, agritechevolved:mulch; used in 1: agr... |
| Orange Terracotta Planter | `agritechevolved:orange_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:orange_terracotta_planter (+1)]; mined agritechevolved:orange_t... |
| Pink Terracotta Planter | `agritechevolved:pink_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:pink_terracotta_planter (+1)]; mined agritechevolved:pink_terra... |
| Purple Terracotta Planter | `agritechevolved:purple_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:purple_terracotta_planter (+1)]; mined agritechevolved:purple_t... |
| Red Terracotta Planter | `agritechevolved:red_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:red_terracotta_planter (+1)]; mined agritechevolved:red_terraco... |
| Range Upgrade MK1 | `agritechevolved:rm_mk1` | recipe crafting_shaped×1 [agritechevolved:rm_mk1]; used in 1: agritechevolved:rm_mk2 |
| Range Upgrade MK2 | `agritechevolved:rm_mk2` | recipe crafting_shaped×1 [agritechevolved:rm_mk2]; used in 1: agritechevolved:rm_mk3 |
| Range Upgrade MK3 | `agritechevolved:rm_mk3` | recipe crafting_shaped×1 [agritechevolved:rm_mk3] |
| Silo | `agritechevolved:silo` | recipe crafting_shaped×1 [agritechevolved:silo]; mined agritechevolved:silo |
| Speed Upgrade MK1 | `agritechevolved:sm_mk1` | recipe crafting_shaped×1 [agritechevolved:sm_mk1]; used in 1: agritechevolved:sm_mk2 |
| Speed Upgrade MK2 | `agritechevolved:sm_mk2` | recipe crafting_shaped×1 [agritechevolved:sm_mk2]; used in 1: agritechevolved:sm_mk3 |
| Speed Upgrade MK3 | `agritechevolved:sm_mk3` | recipe crafting_shaped×1 [agritechevolved:sm_mk3] |
| Terracotta Planter | `agritechevolved:terracotta_planter` | recipe crafting_shaped×1 [agritechevolved:terracotta_planter]; mined agritechevolved:terracotta_planter; used in 16: agritechev... |
| White Terracotta Planter | `agritechevolved:white_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:white_terracotta_planter (+1)]; mined agritechevolved:white_ter... |
| Yellow Terracotta Planter | `agritechevolved:yellow_terracotta_planter` | recipe crafting_shaped×1, crafting_shapeless×1 [agritechevolved:yellow_terracotta_planter (+1)]; mined agritechevolved:yellow_t... |
| Yield Upgrade MK1 | `agritechevolved:ym_mk1` | recipe crafting_shaped×1 [agritechevolved:ym_mk1]; used in 1: agritechevolved:ym_mk2 |
| Yield Upgrade MK2 | `agritechevolved:ym_mk2` | recipe crafting_shaped×1 [agritechevolved:ym_mk2]; used in 1: agritechevolved:ym_mk3 |
| Yield Upgrade MK3 | `agritechevolved:ym_mk3` | recipe crafting_shaped×1 [agritechevolved:ym_mk3] |

## Technical behaviour

- **Data:** `873` recipe JSONs under `data/agritechevolved/recipe/` (`805` under `planter/`, `68` root), `72` advancements, `41` loot tables, `4` `data_maps`, `24` item tags, and `3` block tags.
- **Load fixes:** Two planter recipes for `biomeswevegone` in the upstream jar reference misspelled item IDs; `lead-leylines-load-fixes` overrides both with `neoforge:mod_loaded` conditions.

## Integrations

- **Data-driven crop compat:** Includes built-in planter recipes for `biomeswevegone` and other crop mods (`2` patched via `lead-leylines-load-fixes`).

## Evidence

- `pack/mods/agritech-evolved.pw.toml` (`agritechevolved-1.1.0.9-mc-1.21.1.jar`, sha1 `11795953941ce5c41852ce5005ef2257089fb094`, CurseForge `1287394` / `10132872`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `data/agritechevolved/recipe/` counts.
- Pack overrides: `pack/global_packs/required_data/lead-leylines-load-fixes/data/agritechevolved/recipe/planter/crop/biomeswevegone/`.
- Runtime config: `agritechevolved-common.toml`.
- Runtime inventory: `docs/mods/reference/data/agritech-evolved.tsv` (`52` items).
