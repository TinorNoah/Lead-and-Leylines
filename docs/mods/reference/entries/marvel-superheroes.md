+++
path = "mods/marvel-superheroes.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Marvel Superheroes

Marvel Superheroes (`marvel`, `marvel-2.1.0-pre6-1.21.1-neoforge.jar`, `both` sides) adds craftable Marvel hero suits (Iron Man Marks, War Machine, Captain America, Spider-Man/Gwen, Daredevil, Ant-Man, Black Panther, Thor, Wolverine, etc.), Hydra Bases and Outposts, villain bosses (`red_skull`, `baron_zemo`, `winter_soldier`), iconic weapons (`mjolnir`, `stormbreaker`, Vibranium shield, claws), and Veronica satellites. It registers 402 TSV IDs: 3 special blocks, 1 mob effect (`icing`), 7 living entities, 11 projectile/helper entities, 6 structures, 21 suit presets, and 353 items/blocks.

Required dependency: `curios`.

## In this pack

- **Suit Table recipe gated (`pack/kubejs/server_scripts/fractured_realities_recipes.js:60-71`):** Replaces `marvel:suit_table` with `lead_leylines:gated_marvel_suit_table` (Tier 1: `armageddon_mod:colossal_iron_ingot`, `ars_nouveau:source_gem`, `minecraft:smithing_table`, `#c:ingots/brass`, `modern_industrialization:steel_machine_casing`).
- **Armageddon gear tier locks (`pack/kubejs/server_scripts/armageddon_gear_tags.js`):**
  - `emerald_tools` (lines `25-26`): `captain_america_shield`, `wolverine_claws`.
  - `emerald_armor` (line `31`): `captain_america_*`, `spider_man_*`, `spider_gwen_*`, `daredevil_*`.
  - `diamond_armor` (line `49`): `ant_man_*`.
  - `netherite_tools` (line `59`): `adamantium_claws`.
  - `netherite_armor` (line `66`): `black_panther_*`.
  - `elvenite_tools` (line `73`): `mjolnir`, `stormbreaker`.
  - `elvenite_armor` (line `79`): `.*(mark_|war_machine|thor|vibranium).*(helmet|chestplate|leggings|boots)`.
- **Quests:** `pack/config/ftbquests/quests/chapters/powers_fracture_shards.snbt:6,32,60,65` tracks `suit_table`, `vibranium_ingot`, and `adamantium_ingot`.
- **Overhauled by `integrated-superheroes`:** `integrated_superheroes-villains.toml` raises boss HP/armor and adds per-hit/DPS caps on Red Skull, Baron Zemo, and Winter Soldier, and arms Hydra agents with guns; `integrated_superheroes-cleanup.toml` hides/disables duplicate materials (`palladium`, `protoAdamantium`) and suit ability items.
- **Common config (`.cache/mod-reference/server-config/marvel-common.toml`):** `goofyOpticBlast = false`, `spiderSenseRange = 20.0`, `mjolnirCallRange = 128.0`.
- **Cristel Lib structures (`.cache/mod-reference/server-config/cristellib/marvel/`):** All 6 Hydra bases/outposts enabled (base spacing/separation before Structurify: `40/15` for bases, `24/11` for outposts).
- **Empty `obtain` items (43 in TSV):** Includes 4 spawn eggs (`baron_zemo`, `hydra_agent`, `red_skull`, `winter_soldier`), ability/power items hidden/handled inside suits (`adamantium_claws`, `centurion_blade`, `disaster_rescue_claws`, `flamethrower`, `grow`, `mining_drill`, `optic_blast`, `photon_blast`, `repulsor`, `shoulder_turret`, `shrink`, `sonic_boom`, `sting`, `unibeam`, `web_shooter`), duplicate/disabled metals (`palladium_{ingot,nugget}`, `proto_adamantium_{ingot,nugget}` cleaned by `integrated-superheroes`), `iron_man_mark_38*`, `iron_man_mark_5_suitcase`, `thor_*`, `black_panther_shuri_necklace`, `killmonger_necklace`, `kinetic_black_panther_necklace`, `space_stone`, `pym_particle`, `syringe`, `tesseract_crossbow`, `villager_blood_sample`, `web_fluid`, and `x_genes` (`integrated_superheroes` adds `x_genes` GLM).

### Problems found

- **Placeholder issue tracker URL** in `META-INF/neoforge.mods.toml` (`example.invalid`).
- **Pre-release build:** Ships `marvel-2.1.0-pre6-1.21.1-neoforge.jar`.
- **Boss stats diverged from base jar:** Base Marvel sets Red Skull `250.0` HP, Winter Soldier `200.0` HP, Baron Zemo `150.0` HP; `integrated-superheroes` overrides them to `600.0`, `500.0`, and `400.0` HP with DPS/hit caps.

## Technical behaviour

- **Mixins (`JAVA_21`):** `marvel.mixins.json` registers 32 common + 20 client mixins; `marvel_integrations.mixins.json` registers 1 common (`stellaris.DimensionOxygenManagerMixin`) + 1 client (`elytraslot.ElytraSlotLayerMixin`) mixin.

## Bosses, raids and events

| Name | ID | Base stats (overridden by `integrated-superheroes`) |
| --- | --- | --- |
| Red Skull | `marvel:red_skull` | Base: `250.0` HP, `15.0` armor, `1.0` toughness, `7.0` attack damage (`RedSkull.java:154-157`). `integrated-superheroes` overrides to `600.0` HP, `14.0` armor, `40.0` perHitCap, `9.0` dpsCap. |
| Winter Soldier | `marvel:winter_soldier` | Base: `200.0` HP, `15.0` armor, `1.0` toughness, `4.0` attack damage (`WinterSoldier.java:173-176`). Overridden to `500.0` HP, `12.0` armor, `35.0` perHitCap, `9.0` dpsCap. |
| Baron Zemo | `marvel:baron_zemo` | Base: `150.0` HP, `15.0` armor, `1.0` toughness, `1.0` attack damage (`BaronZemo.java:90-93`). Overridden to `400.0` HP, `12.0` armor, `30.0` perHitCap, `8.0` dpsCap. |

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Structures | `marvel:{hydra_base_classic,hydra_base_mountain,hydra_base_winter,hydra_outpost_classic,hydra_outpost_mountain,hydra_outpost_winter}` | 6 Hydra structures (`hydra_base_{classic,mountain,winter}`, `hydra_outpost_{classic,mountain,winter}`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Non-boss entities | `marvel:{hydra_agent,iron_man_mark_38,iron_man_sentry,iron_man_suit_part}` | Hydra Agent (armed with guns by `integrated-superheroes`), Iron Man Mark 38 (`80.0` HP, `7.0` damage), Iron Man Sentry, and suit part helper. |
| Projectiles & helpers (`entity-other`) | `marvel:{flame,mjolnir,repulsor,stormbreaker,tesseract_charge,veronica_repair_module_mark_1,veronica_repair_module_mark_2,veronica_satellite,vibranium_shield,wasp_sting,web_shot}` | `flame`, `mjolnir`, `repulsor`, `stormbreaker`, `tesseract_charge`, `veronica_*`, `vibranium_shield`, `wasp_sting`, `web_shot`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effect | `marvel:icing` | Icing/freezing hazard on Iron Man suits. |
| Suit presets | `marvel:{iron_man_mark_11,iron_man_mark_15,iron_man_mark_17,iron_man_mark_19,iron_man_mark_20,iron_man_mark_21,iron_man_mark_22,iron_man_mark_23,iron_man_mark_24,iron_man_mark_25,iron_man_mark_28,iron_man_mark_30,iron_man_mark_33,iron_man_mark_35,iron_man_mark_37,iron_man_mark_38,iron_man_mark_39,iron_man_mark_42,iron_man_mark_43,iron_patriot,war_machine_mark_2}` | 21 House Party / Iron Man Mark suit presets. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `marvel:{mark_38_charger_part,spider_web,suit_charger_upper}` | `mark_38_charger_part`, `spider_web`, `suit_charger_upper`. |
| Hero & villain armor sets (1) | `marvel:{ant_man_boots,ant_man_chestplate,ant_man_helmet,ant_man_leggings,ant_man_upgraded_boots,ant_man_upgraded_chestplate,ant_man_upgraded_helmet,ant_man_upgraded_leggings,black_panther_boots,black_panther_chestplate,black_panther_helmet,black_panther_leggings,black_panther_shuri_boots,black_panther_shuri_chestplate,black_panther_shuri_helmet,black_panther_shuri_leggings,captain_america_boots,captain_america_chestplate,captain_america_helmet,captain_america_leggings,captain_america_stealth_boots,captain_america_stealth_chestplate,captain_america_stealth_helmet,captain_america_stealth_leggings,captain_carter_boots,captain_carter_chestplate,captain_carter_helmet,captain_carter_leggings,captain_marvel_838_boots,captain_marvel_838_chestplate,captain_marvel_838_helmet,captain_marvel_838_leggings,captain_marvel_boots,captain_marvel_chestplate,captain_marvel_helmet,captain_marvel_leggings,cyclops_astonishing_boots,cyclops_astonishing_chestplate,cyclops_astonishing_helmet,cyclops_astonishing_leggings,cyclops_boots,cyclops_chestplate,cyclops_helmet,cyclops_leggings,deadpool_boots,deadpool_chestplate,deadpool_helmet,deadpool_leggings,deadpool_x_force_boots,deadpool_x_force_chestplate}` | 128 items; full stats in `marvel-superheroes.tsv`. |
| Hero & villain armor sets (2) | `marvel:{deadpool_x_force_helmet,deadpool_x_force_leggings,iron_patriot_boots,iron_patriot_chestplate,iron_patriot_helmet,iron_patriot_leggings,killmonger_boots,killmonger_chestplate,killmonger_helmet,killmonger_leggings,kinetic_black_panther_boots,kinetic_black_panther_chestplate,kinetic_black_panther_helmet,kinetic_black_panther_leggings,miles_morales_suit_boots,miles_morales_suit_chestplate,miles_morales_suit_helmet,miles_morales_suit_leggings,quicksilver_boots,quicksilver_chestplate,quicksilver_leggings,quicksilver_mcu_boots,quicksilver_mcu_chestplate,quicksilver_mcu_leggings,red_guardian_boots,red_guardian_chestplate,red_guardian_helmet,red_guardian_leggings,spider_gwen_boots,spider_gwen_chestplate,spider_gwen_helmet,spider_gwen_leggings,spider_man_boots,spider_man_chestplate,spider_man_helmet,spider_man_insomniac_boots,spider_man_insomniac_chestplate,spider_man_insomniac_helmet,spider_man_insomniac_leggings,spider_man_leggings,spider_man_mcu_boots,spider_man_mcu_chestplate,spider_man_mcu_helmet,spider_man_mcu_leggings,thor_boots,thor_chestplate,thor_helmet,thor_leggings,us_agent_boots,us_agent_chestplate}` | 128 items; full stats in `marvel-superheroes.tsv`. |
| Hero & villain armor sets (3) | `marvel:{us_agent_helmet,us_agent_leggings,vibranium_boots,vibranium_chestplate,vibranium_helmet,vibranium_leggings,wasp_boots,wasp_chestplate,wasp_helmet,wasp_leggings,winter_soldier_boots,winter_soldier_chestplate,winter_soldier_leggings,wolverine_boots,wolverine_brown_boots,wolverine_brown_chestplate,wolverine_brown_helmet,wolverine_brown_leggings,wolverine_brown_sleeveless_chestplate,wolverine_chestplate,wolverine_helmet,wolverine_leggings,wolverine_sleeveless_chestplate,wolverine_x_force_boots,wolverine_x_force_chestplate,wolverine_x_force_helmet,wolverine_x_force_leggings,wolverine_x_force_sleeveless_chestplate}` | 128 items; full stats in `marvel-superheroes.tsv`. |
| Iron Man & War Machine suits (1) | `marvel:{iron_man_mark_11_boots,iron_man_mark_11_chestplate,iron_man_mark_11_helmet,iron_man_mark_11_leggings,iron_man_mark_15_boots,iron_man_mark_15_chestplate,iron_man_mark_15_helmet,iron_man_mark_15_leggings,iron_man_mark_17_boots,iron_man_mark_17_chestplate,iron_man_mark_17_helmet,iron_man_mark_17_leggings,iron_man_mark_19_boots,iron_man_mark_19_chestplate,iron_man_mark_19_helmet,iron_man_mark_19_leggings,iron_man_mark_1_boots,iron_man_mark_1_chestplate,iron_man_mark_1_helmet,iron_man_mark_1_leggings,iron_man_mark_20_boots,iron_man_mark_20_chestplate,iron_man_mark_20_helmet,iron_man_mark_20_leggings,iron_man_mark_21_boots,iron_man_mark_21_chestplate,iron_man_mark_21_helmet,iron_man_mark_21_leggings,iron_man_mark_22_boots,iron_man_mark_22_chestplate,iron_man_mark_22_helmet,iron_man_mark_22_leggings,iron_man_mark_23_boots,iron_man_mark_23_chestplate,iron_man_mark_23_helmet,iron_man_mark_23_leggings,iron_man_mark_24_boots,iron_man_mark_24_chestplate,iron_man_mark_24_helmet,iron_man_mark_24_leggings,iron_man_mark_25_boots,iron_man_mark_25_chestplate,iron_man_mark_25_helmet,iron_man_mark_25_leggings,iron_man_mark_28_boots,iron_man_mark_28_chestplate,iron_man_mark_28_helmet,iron_man_mark_28_leggings,iron_man_mark_2_boots,iron_man_mark_2_chestplate}` | 114 items; full stats in `marvel-superheroes.tsv`. |
| Iron Man & War Machine suits (2) | `marvel:{iron_man_mark_2_helmet,iron_man_mark_2_leggings,iron_man_mark_30_boots,iron_man_mark_30_chestplate,iron_man_mark_30_helmet,iron_man_mark_30_leggings,iron_man_mark_33_boots,iron_man_mark_33_chestplate,iron_man_mark_33_helmet,iron_man_mark_33_leggings,iron_man_mark_35_boots,iron_man_mark_35_chestplate,iron_man_mark_35_helmet,iron_man_mark_35_leggings,iron_man_mark_37_boots,iron_man_mark_37_chestplate,iron_man_mark_37_helmet,iron_man_mark_37_leggings,iron_man_mark_38,iron_man_mark_38_boots,iron_man_mark_38_boots_component,iron_man_mark_38_chestplate,iron_man_mark_38_chestplate_component,iron_man_mark_38_helmet,iron_man_mark_38_helmet_component,iron_man_mark_38_leggings,iron_man_mark_38_leggings_component,iron_man_mark_39_boots,iron_man_mark_39_chestplate,iron_man_mark_39_helmet,iron_man_mark_39_leggings,iron_man_mark_3_boots,iron_man_mark_3_chestplate,iron_man_mark_3_helmet,iron_man_mark_3_leggings,iron_man_mark_42_boots,iron_man_mark_42_chestplate,iron_man_mark_42_helmet,iron_man_mark_42_leggings,iron_man_mark_43_boots,iron_man_mark_43_chestplate,iron_man_mark_43_helmet,iron_man_mark_43_leggings,iron_man_mark_5_boots,iron_man_mark_5_chestplate,iron_man_mark_5_helmet,iron_man_mark_5_leggings,iron_man_mark_5_suitcase,iron_man_mark_6_boots,iron_man_mark_6_chestplate}` | 114 items; full stats in `marvel-superheroes.tsv`. |
| Iron Man & War Machine suits (3) | `marvel:{iron_man_mark_6_helmet,iron_man_mark_6_leggings,iron_man_mark_7_boots,iron_man_mark_7_chestplate,iron_man_mark_7_helmet,iron_man_mark_7_leggings,war_machine_mark_1_boots,war_machine_mark_1_chestplate,war_machine_mark_1_helmet,war_machine_mark_1_leggings,war_machine_mark_2_boots,war_machine_mark_2_chestplate,war_machine_mark_2_helmet,war_machine_mark_2_leggings}` | 114 items; full stats in `marvel-superheroes.tsv`. |
| Ores, alloys & crafting materials | `marvel:{adamantium_block,adamantium_claws,adamantium_ingot,adamantium_nugget,deepslate_palladium_ore,deepslate_titanium_ore,deepslate_vibranium_ore,gold_titanium_ingot,gold_titanium_nugget,palladium_ingot,palladium_nugget,palladium_ore,proto_adamantium_block,proto_adamantium_ingot,proto_adamantium_nugget,proto_adamantium_shield,raw_palladium,raw_palladium_block,raw_titanium,raw_titanium_block,titanium_ingot,titanium_nugget,titanium_ore,uru_ingot,uru_nugget,vibranium,vibranium_axe,vibranium_block,vibranium_hoe,vibranium_ingot,vibranium_nanites,vibranium_nugget,vibranium_ore,vibranium_pickaxe,vibranium_shield,vibranium_shovel,vibranium_sword,vibranium_weave}` | 38 items; full stats in `marvel-superheroes.tsv`. |
| Spawn eggs | `marvel:{baron_zemo_spawn_egg,hydra_agent_spawn_egg,red_skull_spawn_egg,winter_soldier_spawn_egg}` | 4 items; full stats in `marvel-superheroes.tsv`. |
| Weapons, gadgets, suit abilities & misc (1) | `marvel:{black_panther_shuri_necklace,centurion_blade,deepslate_brick_lamp,diamond_arc_reactor,disaster_rescue_claws,flamethrower,gold_titanium_block,gray_hydra_brick_lamp,gray_hydra_brick_slab,gray_hydra_brick_stairs,gray_hydra_brick_wall,gray_hydra_bricks,green_hydra_brick_lamp,green_hydra_brick_slab,green_hydra_brick_stairs,green_hydra_brick_wall,green_hydra_bricks,grow,hydra_banner_pattern,katana_upgrade_smithing_template,katanas,killmonger_necklace,kinetic_black_panther_necklace,light_gray_hydra_brick_lamp,light_gray_hydra_brick_slab,light_gray_hydra_brick_stairs,light_gray_hydra_brick_wall,light_gray_hydra_bricks,mark_38_charger,mining_drill,mjolnir,optic_blast,palladium_arc_reactor,palladium_block,photon_blast,pym_particle,reinforced_leather,repulsor,shoulder_turret,shrink,sonic_boom,space_stone,sting,stone_brick_lamp,stormbreaker,suit_charger,suit_table,syringe,tesseract,tesseract_crossbow}` | 69 items; full stats in `marvel-superheroes.tsv`. |
| Weapons, gadgets, suit abilities & misc (2) | `marvel:{tesseract_shard,titanium_block,unibeam,unstable_pym_particle,uru_block,veronica_remote,veronica_repair_module_mark_1,veronica_repair_module_mark_2,veronica_satellite,villager_blood_sample,web_fluid,web_shooter,winter_soldier_knife,x_genes,yellow_hydra_brick_lamp,yellow_hydra_brick_slab,yellow_hydra_brick_stairs,yellow_hydra_brick_wall,yellow_hydra_bricks}` | 69 items; full stats in `marvel-superheroes.tsv`. |

## Integrations

- **Required dependency:** [curios](curios.md).
- **Tightly coupled pack mods:** [integrated-superheroes](integrated-superheroes.md) (boss overhaul + cleanup), [marvel-legacy](marvel-legacy.md), [cristel-lib](cristel-lib.md).

## Needs a runtime test

- Confirm `armageddon_gear_tags.js` regexes lock all Marvel suits cleanly (including any suits modified by `integrated-superheroes`).
- Verify `integrated-superheroes`'s `villains.toml` overrides apply cleanly to `marvel` `2.1.0-pre6`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/marvel-superheroes/main/`: `RedSkull.java:154-157`, `BaronZemo.java:90-93`, `WinterSoldier.java:173-176`, `IronManMark38.java:442-443`.
- Jar metadata: `marvel-2.1.0-pre6-1.21.1-neoforge.jar` (`marvel.mixins.json`, `marvel_integrations.mixins.json`, `META-INF/neoforge.mods.toml`).
- Pack scripts & quests: `pack/kubejs/server_scripts/fractured_realities_recipes.js:60-71`, `pack/kubejs/server_scripts/armageddon_gear_tags.js:25-79`, `pack/config/ftbquests/quests/chapters/powers_fracture_shards.snbt:6,32,60,65`.
- Configs: `.cache/mod-reference/server-config/marvel-common.toml`, `.cache/mod-reference/server-config/cristellib/marvel/`.
- Runtime data: `docs/mods/reference/data/marvel-superheroes.tsv` (402 rows).
