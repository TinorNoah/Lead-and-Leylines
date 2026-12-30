+++
path = "mods/subterrous.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# subterrous

Subterrous (`subterrous`, `subterrous-neoforge-1.21.1-1.0.2.jar`, `both` sides) is a major underground/cave overhaul adding 2 cave biomes (`redstone_caves`, `rootwood_thicket`), 2 structures (`cave_dwelling_rootwood`, `rootwood_mineshaft`), 3 cave mobs (`erythmite`, `miasmer`, `sparkslime`), 2 heavy-shield enchantments (`battering`, `concussive`), 1 effect (`red_fever`), tool cladding, wolfram/bulwark shields, throwing picks, citrine/ametrine geodes, redstone/ledger logistics, transponder compasses, and built-in `delicate_dyes` compat items/blocks (110 of 560 TSV rows).

Required dependencies: `biolith`, `nexuslib`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `subterrous` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default config (`.cache/mod-reference/server-config/subterrous-common.toml`):** `grus_replaces_deepslate_gravel = true`, `redstone_node_range = 15`, `transponder_compass_pet_radius = 512`, `ledger_node_query_radius = 16`, `citrine_spectacles_max_charge = 256`, `citrine_rose_radius = 16`, `throwing_pick_throw_distance = 13`, `throwing_pick_break_chance = 0`, `bulwark_deploy_time = 16`, `bulwark_bash_cooldown = 100`, `bulwark_bash_base_damage = 3.0`, `battering_damage_per_level = 1.5`.
- **AttributeFix & Cristel Lib:** 4 AttributeFix files (`buoyancy_modifier`, `hardness_negation`, `health_negation`, `sprint_speed`) and Cristel Lib configs enabling `cave_dwelling_rootwood` (`4/3` pre-Structurify; runtime `8/6`) and `rootwood_mineshaft` (`frequency: 0.004`).

### Problems found

- **Large mixin footprint (2 configs: 57+3 common, 30+2 client):** Spans `bulwark`, `citrine`, `ledger`, `minecart`, `redrift`, `tool_cladding`, `transponder_compass` (incl. hamster/rat compat), `wolfram`, piston stickiness (`PistonStickyMixin`, `PistonStructureResolverMixin`), and vanilla tweaks.
- **No Armageddon tier lock:** Subterrous gear (bulwarks, throwing picks, wolfram tools, claddings) is not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **`delicate_dyes` compat ledgers without obtain path:** 10 `delicate_dyes:*_ledger` items appear in `subterrous.tsv` with empty `obtain`.

## Technical behaviour

- **Key mixins:**
  - `PistonStickyMixin` & `PistonStructureResolverMixin`: make `sparkgel_block` directionally sticky based on `SparkgelBlock.FACE`.
  - `BrewingRecipeMixin`: registers splash `redrift_bottle` → `billowing_potion` inside `PotionBrewing.addVanillaMixes`.
  - `EndermanMixin`: wearing `miasmer_head` prevents Endermen from aggroing when looked at.
  - `FrogMixin`: prevents Frogs from eating large `sparkslime` (`size != 1`).
  - `SlimeMixin`: fixes vanilla slime `squish` interpolation.
- **Core systems:** `bulwark` deployable heavy shields (`battering` / `concussive` enchants), `tool_cladding` smithing overlays, `wolfram` mining/buoyancy gear, `redrift` potion clouds, `ledger` + `LecternMixin` node querying, and `transponder_compass` pet tracking (`512` blocks).

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Redstone Caves | `subterrous:redstone_caves` | Biome (temp `0.7`) | In Overworld & `quantum_quarry`. |
| Rootwood Thicket | `subterrous:rootwood_thicket` | Biome (temp `0.6`) | In Overworld & `quantum_quarry`. |
| Cave Dwelling (Rootwood) | `subterrous:cave_dwelling_rootwood` | `underground_structures`, spacing `8/6` (297 biomes) | Subterrous cave dwelling. |
| Rootwood Mineshaft | `subterrous:rootwood_mineshaft` | `underground_structures`, spacing `2/0` (`rootwood_thicket`) | `frequency: 0.004`. |

## Creatures and NPCs

| Name | ID | Stats | Spawn |
| --- | --- | --- | --- |
| Miasmer | `subterrous:miasmer` | 40 HP | `subterrous:redstone_caves` |
| Sparkslime | `subterrous:sparkslime` | 20 HP, 2 dmg | `subterrous:redstone_caves` |
| Erythmite | `subterrous:erythmite` | 10 HP (`erythmite_st`) | `subterrous:redstone_caves` |

Helper / projectile entities (`entity-other`): `subterrous:{bulwark,dnt,dnt_minecart,large_effect_cloud,redrift_cloud,sparkgel_arrow,throwing_pick}`.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Red Fever | `subterrous:red_fever` | Status effect. |
| Battering | `subterrous:battering` | Enchantment (max III, `#subterrous:enchantable/heavy_shield`). |
| Concussive | `subterrous:concussive` | Enchantment (max I, `#subterrous:enchantable/heavy_shield`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks (1) | `subterrous:{amethyst_wall_torch,citrine_wall_torch,diamond_wall_torch,emerald_wall_torch,lapis_wall_torch,ledger_lectern,note_channel_base,potted_citrine_rose,potted_glimmering_rosebud,potted_rootwood_rootlet,potted_white_azalea,potted_yellow_azalea,quartz_wall_torch,rootwood_rootlet,rootwood_wall_hanging_sign,rootwood_wall_sign,virid_wall_hanging_sign,virid_wall_sign}` | 18 block entries (`subterrous.tsv`). |
| Mob spawn eggs | `subterrous:*_spawn_egg` | 3 creative spawn eggs. |
| Items (1) | `delicate_dyes:{blurple_glass_bulb,blurple_inventory_node,blurple_ledger,blurple_marlstone,blurple_marlstone_brick_slab,blurple_marlstone_brick_stairs,blurple_marlstone_brick_wall,blurple_marlstone_bricks,blurple_marlstone_slab,blurple_marlstone_stairs,blurple_marlstone_wall,canary_glass_bulb,canary_inventory_node,canary_ledger,canary_marlstone,canary_marlstone_brick_slab,canary_marlstone_brick_stairs,canary_marlstone_brick_wall,canary_marlstone_bricks,canary_marlstone_slab}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (2) | `delicate_dyes:{canary_marlstone_stairs,canary_marlstone_wall,coral_glass_bulb,coral_inventory_node,coral_ledger,coral_marlstone,coral_marlstone_brick_slab,coral_marlstone_brick_stairs,coral_marlstone_brick_wall,coral_marlstone_bricks,coral_marlstone_slab,coral_marlstone_stairs,coral_marlstone_wall,lavender_glass_bulb,lavender_inventory_node,lavender_ledger,lavender_marlstone,lavender_marlstone_brick_slab,lavender_marlstone_brick_stairs,lavender_marlstone_brick_wall}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (3) | `delicate_dyes:{lavender_marlstone_bricks,lavender_marlstone_slab,lavender_marlstone_stairs,lavender_marlstone_wall,rose_glass_bulb,rose_inventory_node,rose_ledger,rose_marlstone,rose_marlstone_brick_slab,rose_marlstone_brick_stairs,rose_marlstone_brick_wall,rose_marlstone_bricks,rose_marlstone_slab,rose_marlstone_stairs,rose_marlstone_wall,sacramento_glass_bulb,sacramento_inventory_node,sacramento_ledger,sacramento_marlstone,sacramento_marlstone_brick_slab}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (4) | `delicate_dyes:{sacramento_marlstone_brick_stairs,sacramento_marlstone_brick_wall,sacramento_marlstone_bricks,sacramento_marlstone_slab,sacramento_marlstone_stairs,sacramento_marlstone_wall,sangria_glass_bulb,sangria_inventory_node,sangria_ledger,sangria_marlstone,sangria_marlstone_brick_slab,sangria_marlstone_brick_stairs,sangria_marlstone_brick_wall,sangria_marlstone_bricks,sangria_marlstone_slab,sangria_marlstone_stairs,sangria_marlstone_wall,sky_glass_bulb,sky_inventory_node,sky_ledger}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (5) | `delicate_dyes:{sky_marlstone,sky_marlstone_brick_slab,sky_marlstone_brick_stairs,sky_marlstone_brick_wall,sky_marlstone_bricks,sky_marlstone_slab,sky_marlstone_stairs,sky_marlstone_wall,umber_glass_bulb,umber_inventory_node,umber_ledger,umber_marlstone,umber_marlstone_brick_slab,umber_marlstone_brick_stairs,umber_marlstone_brick_wall,umber_marlstone_bricks,umber_marlstone_slab,umber_marlstone_stairs,umber_marlstone_wall,wasabi_glass_bulb}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (6) | `delicate_dyes:{wasabi_inventory_node,wasabi_ledger,wasabi_marlstone,wasabi_marlstone_brick_slab,wasabi_marlstone_brick_stairs,wasabi_marlstone_brick_wall,wasabi_marlstone_bricks,wasabi_marlstone_slab,wasabi_marlstone_stairs,wasabi_marlstone_wall}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (7) | `subterrous:{ambience_disc_endless_citrine,ambience_disc_redsun,ambience_disc_scarlet_asphyxiation,amethyst_torch,ametrine_block,andesite_pillar,antenna,arkose,arkose_slab,arkose_stairs,arkose_wall,bice_isidia,bice_lichen,billowing_potion,black_glass_bulb,black_glazed_marlstone,black_inventory_node,black_ledger,black_marlstone,black_marlstone_brick_slab}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (8) | `subterrous:{black_marlstone_brick_stairs,black_marlstone_brick_wall,black_marlstone_bricks,black_marlstone_slab,black_marlstone_stairs,black_marlstone_wall,blue_glass_bulb,blue_glazed_marlstone,blue_inventory_node,blue_ledger,blue_marlstone,blue_marlstone_brick_slab,blue_marlstone_brick_stairs,blue_marlstone_brick_wall,blue_marlstone_bricks,blue_marlstone_slab,blue_marlstone_stairs,blue_marlstone_wall,brown_glass_bulb,brown_glazed_marlstone}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (9) | `subterrous:{brown_inventory_node,brown_ledger,brown_marlstone,brown_marlstone_brick_slab,brown_marlstone_brick_stairs,brown_marlstone_brick_wall,brown_marlstone_bricks,brown_marlstone_slab,brown_marlstone_stairs,brown_marlstone_wall,budding_ametrine,budding_citrine,bulwark,calibrated_daylight_detector,calibrated_redstone_heart,chiseled_amethyst,chiseled_ametrine,chiseled_citrine,chiseled_gabbro_bricks,citrine_block}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (10) | `subterrous:{citrine_cluster,citrine_rose,citrine_shard,citrine_spectacles,citrine_torch,conferva,cut_amethyst,cut_amethyst_slab,cut_amethyst_stairs,cut_ametrine,cut_ametrine_slab,cut_ametrine_stairs,cut_arkose,cut_arkose_slab,cut_citrine,cut_citrine_slab,cut_citrine_stairs,cyan_glass_bulb,cyan_glazed_marlstone,cyan_inventory_node}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (11) | `subterrous:{cyan_ledger,cyan_marlstone,cyan_marlstone_brick_slab,cyan_marlstone_brick_stairs,cyan_marlstone_brick_wall,cyan_marlstone_bricks,cyan_marlstone_slab,cyan_marlstone_stairs,cyan_marlstone_wall,dacite,dacite_pillar,dacite_slab,dacite_stairs,dacite_wall,deepslate_redstone_crust,deepslate_wolfram_ore,diamond_torch,diorite_pillar,dnt,dnt_minecart}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (12) | `subterrous:{emerald_torch,erythmite_eggs,gabbro,gabbro_brick_slab,gabbro_brick_stairs,gabbro_brick_wall,gabbro_bricks,gabbro_slab,gabbro_stairs,gabbro_tile_slab,gabbro_tile_stairs,gabbro_tile_wall,gabbro_tiles,gabbro_wall,glass_bulb,glimmering_rosebud,glow_isidia,golden_root_fruit,granite_pillar,gray_brick}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (13) | `subterrous:{gray_brick_slab,gray_brick_stairs,gray_brick_wall,gray_bricks,gray_glass_bulb,gray_glazed_marlstone,gray_inventory_node,gray_ledger,gray_marlstone,gray_marlstone_brick_slab,gray_marlstone_brick_stairs,gray_marlstone_brick_wall,gray_marlstone_bricks,gray_marlstone_slab,gray_marlstone_stairs,gray_marlstone_wall,green_glass_bulb,green_glazed_marlstone,green_inventory_node,green_ledger}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (14) | `subterrous:{green_marlstone,green_marlstone_brick_slab,green_marlstone_brick_stairs,green_marlstone_brick_wall,green_marlstone_bricks,green_marlstone_slab,green_marlstone_stairs,green_marlstone_wall,grus,lapis_torch,large_citrine_bud,light_blue_glass_bulb,light_blue_glazed_marlstone,light_blue_inventory_node,light_blue_ledger,light_blue_marlstone,light_blue_marlstone_brick_slab,light_blue_marlstone_brick_stairs,light_blue_marlstone_brick_wall,light_blue_marlstone_bricks}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (15) | `subterrous:{light_blue_marlstone_slab,light_blue_marlstone_stairs,light_blue_marlstone_wall,light_gray_glass_bulb,light_gray_glazed_marlstone,light_gray_inventory_node,light_gray_ledger,light_gray_marlstone,light_gray_marlstone_brick_slab,light_gray_marlstone_brick_stairs,light_gray_marlstone_brick_wall,light_gray_marlstone_bricks,light_gray_marlstone_slab,light_gray_marlstone_stairs,light_gray_marlstone_wall,lime_glass_bulb,lime_glazed_marlstone,lime_inventory_node,lime_ledger,lime_marlstone}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (16) | `subterrous:{lime_marlstone_brick_slab,lime_marlstone_brick_stairs,lime_marlstone_brick_wall,lime_marlstone_bricks,lime_marlstone_slab,lime_marlstone_stairs,lime_marlstone_wall,lucent_glass,lucent_glass_pane,magenta_glass_bulb,magenta_glazed_marlstone,magenta_inventory_node,magenta_ledger,magenta_marlstone,magenta_marlstone_brick_slab,magenta_marlstone_brick_stairs,magenta_marlstone_brick_wall,magenta_marlstone_bricks,magenta_marlstone_slab,magenta_marlstone_stairs}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (17) | `subterrous:{magenta_marlstone_wall,marl,marl_ball,marlstone,marlstone_brick_slab,marlstone_brick_stairs,marlstone_brick_wall,marlstone_bricks,marlstone_slab,marlstone_stairs,marlstone_wall,medium_citrine_bud,miasmer_head,moss_setae,music_disc_chalcogen,music_disc_jeljamstra,music_disc_krystelle,note_channel,ochre_isidia,ochre_lichen}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (18) | `subterrous:{orange_glass_bulb,orange_glazed_marlstone,orange_inventory_node,orange_ledger,orange_marlstone,orange_marlstone_brick_slab,orange_marlstone_brick_stairs,orange_marlstone_brick_wall,orange_marlstone_bricks,orange_marlstone_slab,orange_marlstone_stairs,orange_marlstone_wall,pink_azalea_crown,pink_azalea_lilies,pink_glass_bulb,pink_glazed_marlstone,pink_inventory_node,pink_ledger,pink_marlstone,pink_marlstone_brick_slab}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (19) | `subterrous:{pink_marlstone_brick_stairs,pink_marlstone_brick_wall,pink_marlstone_bricks,pink_marlstone_slab,pink_marlstone_stairs,pink_marlstone_wall,polished_andesite_brick_slab,polished_andesite_brick_stairs,polished_andesite_brick_wall,polished_andesite_bricks,polished_dacite,polished_dacite_brick_slab,polished_dacite_brick_stairs,polished_dacite_brick_wall,polished_dacite_bricks,polished_dacite_slab,polished_dacite_stairs,polished_diorite_brick_slab,polished_diorite_brick_stairs,polished_diorite_brick_wall}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (20) | `subterrous:{polished_diorite_bricks,polished_gabbro,polished_gabbro_slab,polished_gabbro_stairs,polished_gabbro_wall,polished_granite_brick_slab,polished_granite_brick_stairs,polished_granite_brick_wall,polished_granite_bricks,purple_glass_bulb,purple_glazed_marlstone,purple_inventory_node,purple_ledger,purple_marlstone,purple_marlstone_brick_slab,purple_marlstone_brick_stairs,purple_marlstone_brick_wall,purple_marlstone_bricks,purple_marlstone_slab,purple_marlstone_stairs}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (21) | `subterrous:{purple_marlstone_wall,quartz_torch,raw_wolfram,raw_wolfram_block,red_glass_bulb,red_glazed_marlstone,red_inventory_node,red_ledger,red_marlstone,red_marlstone_brick_slab,red_marlstone_brick_stairs,red_marlstone_brick_wall,red_marlstone_bricks,red_marlstone_slab,red_marlstone_stairs,red_marlstone_wall,redrift_bottle,redstone_bore,redstone_buds,redstone_cluster}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (22) | `subterrous:{redstone_crust,redstone_crystal_block,redstone_heart,redstone_lantern,redstone_node,root_fruit,rootwood,rootwood_boat,rootwood_button,rootwood_chest_boat,rootwood_door,rootwood_fence,rootwood_fence_gate,rootwood_hanging_sign,rootwood_log,rootwood_planks,rootwood_pressure_plate,rootwood_sign,rootwood_slab,rootwood_stairs}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (23) | `subterrous:{rootwood_trapdoor,rufous_isidia,rufous_lichen,shale,shale_brick_slab,shale_brick_stairs,shale_brick_wall,shale_bricks,shale_slab,shale_stairs,shale_wall,small_citrine_bud,smooth_arkose,smooth_arkose_slab,smooth_arkose_stairs,smooth_arkose_wall,sparkgel,sparkgel_arrow,sparkgel_block,stochastor}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (24) | `subterrous:{stopwatch,stripped_rootwood,stripped_rootwood_log,stripped_virid_log,stripped_virid_wood,tall_moss_setae,throwing_pick,tool_cladding_smithing_template,transponder_compass,verdant_isidia,verdant_lichen,virid_boat,virid_button,virid_chest_boat,virid_door,virid_fence,virid_fence_gate,virid_hanging_sign,virid_log,virid_planks}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (25) | `subterrous:{virid_pressure_plate,virid_sign,virid_slab,virid_stairs,virid_trapdoor,virid_wood,white_azalea,white_azalea_crown,white_azalea_leaves,white_azalea_lilies,white_glass_bulb,white_glazed_marlstone,white_inventory_node,white_ledger,white_marlstone,white_marlstone_brick_slab,white_marlstone_brick_stairs,white_marlstone_brick_wall,white_marlstone_bricks,white_marlstone_slab}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (26) | `subterrous:{white_marlstone_stairs,white_marlstone_wall,wolfram_axe,wolfram_block,wolfram_boots,wolfram_chestplate,wolfram_helmet,wolfram_hoe,wolfram_ingot,wolfram_leggings,wolfram_nugget,wolfram_ore,wolfram_pickaxe,wolfram_rod,wolfram_shovel,wolfram_sword,yellow_azalea,yellow_azalea_crown,yellow_azalea_leaves,yellow_azalea_lilies}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |
| Items (27) | `subterrous:{yellow_glass_bulb,yellow_glazed_marlstone,yellow_inventory_node,yellow_ledger,yellow_marlstone,yellow_marlstone_brick_slab,yellow_marlstone_brick_stairs,yellow_marlstone_brick_wall,yellow_marlstone_bricks,yellow_marlstone_slab,yellow_marlstone_stairs,yellow_marlstone_wall}` | 525 items total (incl. `delicate_dyes` compat blocks/ledgers); full details in `subterrous.tsv`. |

## Integrations

- **Dependencies:** `biolith`, `nexuslib`.
- **Built-in soft compat:** `delicate_dyes` (110 TSV entries), `bountifulfares`, `caverns_and_chasms`, `nomansland`, `farmersdelight`, `sable`.
- **AttributeFix & Cristel Lib:** 4 attribute configs and 2 structure configs.

## Needs a runtime test

- Confirm `subterrous`'s `PistonStickyMixin` / `PistonStructureResolverMixin` interact cleanly with Create contraptions.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/subterrous/main/`: `PistonStickyMixin.java`, `PistonStructureResolverMixin.java`, `BrewingRecipeMixin.java`, `EndermanMixin.java`, `FrogMixin.java`, `SlimeMixin.java`.
- Configs: `.cache/mod-reference/server-config/subterrous-common.toml`, `attributefix/subterrous/*.json`, `cristellib/subterrous/*.json5`.
- Runtime data: `docs/mods/reference/data/subterrous.tsv`.
