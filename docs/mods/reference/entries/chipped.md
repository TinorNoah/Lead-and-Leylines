+++
path = "mods/chipped.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Chipped

Chipped (`chipped`, `chipped-neoforge-1.21.1-4.0.2.jar`, `both` sides, Terrarium License, authors `Alex Nijjar`, `Grimbop`, `Kekie6`, `ThatGravyBoat`) adds **6,987** decorative block variants and workbenches (**14** wall-torch blocks + **6,973** items; **6,535** empty-obtain rows in standard recipe/loot scans because variants are crafted through Chipped's 7 custom workbench tag recipes across `277` item/block tags).

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21,)`, `resourcefullib` `[3.0.0,)` ([resourceful-lib](resourceful-lib.md)), `athena` `[4.0.0,)` ([athena](athena.md), `side = "CLIENT"`). Optional dependency: `jei` `[19.19.3,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Pack rule (`docs/mods/rules.md:32`):** Serves as a primary decorative block-variant mod alongside Rechiseled.
- **Legacy plural folder:** Ships `data/chipped/recipes/` (3 entries) alongside active 1.21 `data/chipped/recipe/` (14 entries).
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`chipped-common.mixins.json`, 2 common, 0 client):** `BlockBehaviourMixin`, `NetherWartBlockMixin`.
- **Connected textures:** Client rendering relies on [athena](athena.md).
- **Data footprint:** `278` `chipped` block tags/dir, `278` `chipped` item tags/dir, `33` `minecraft` block tags, `14` `minecraft` item tags, `17` advancements, `9` loot tables, `7,265` lang keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wall torch block (14) | `chipped:acacia_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:birch_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:blue_redstone_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:crimson_redstone_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:crimson_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:dark_oak_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:glow_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:green_redstone_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:iron_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:jungle_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:lightstick_redstone_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:spruce_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:warped_wall_torch` | hardness 0 |
| Wall torch block (14) | `chipped:yellow_redstone_wall_torch` | hardness 0 |
| Workbenches & tools | `chipped:alchemy_bench` | recipe crafting_shaped×1 [minecraft:workbench/alchemy_bench]; mined chipped:alchemy_bench |
| Workbenches & tools | `chipped:alchemy_book` | recipe crafting_shapeless×1 [chipped:alchemy_book] |
| Workbenches & tools | `chipped:autumnkin` | Chipped workbench/tool/item. |
| Workbenches & tools | `chipped:botanist_workbench` | recipe crafting_shaped×1 [minecraft:workbench/botanist_workbench]; mined chipped:botanist_workbench |
| Workbenches & tools | `chipped:carpenters_table` | recipe crafting_shaped×1 [minecraft:workbench/carpenters_table]; mined chipped:carpenters_table |
| Workbenches & tools | `chipped:chisel` | recipe crafting_shapeless×1 [chipped:chisel] |
| Workbenches & tools | `chipped:dewkin` | Chipped workbench/tool/item. |
| Workbenches & tools | `chipped:glassblower` | recipe crafting_shaped×1 [minecraft:workbench/glassblower]; mined chipped:glassblower |
| Workbenches & tools | `chipped:goldkin` | Chipped workbench/tool/item. |
| Workbenches & tools | `chipped:kabotchkin` | Chipped workbench/tool/item. |
| Workbenches & tools | `chipped:loom_table` | recipe crafting_shaped×1 [minecraft:workbench/loom_table]; mined chipped:loom_table |
| Workbenches & tools | `chipped:mason_table` | recipe crafting_shaped×1 [minecraft:workbench/mason_table]; mined chipped:mason_table |
| Workbenches & tools | `chipped:multimeter` | recipe crafting_shapeless×1 [chipped:multimeter] |
| Workbenches & tools | `chipped:needles` | recipe crafting_shapeless×1 [chipped:needles] |
| Workbenches & tools | `chipped:pimpkin` | Chipped workbench/tool/item. |
| Workbenches & tools | `chipped:rosekin` | Chipped workbench/tool/item. |
| Workbenches & tools | `chipped:saw` | recipe crafting_shapeless×1 [chipped:saw] |
| Workbenches & tools | `chipped:tinkering_table` | recipe crafting_shaped×1 [minecraft:workbench/tinkering_table]; mined chipped:tinkering_table |
| Workbenches & tools | `chipped:watering_can` | recipe crafting_shapeless×1 [chipped:watering_can] |
| Variant family (`_andesite`, 31) | `chipped:*_andesite` | 31 decorative `_andesite` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:cobweb_arch` | Chipped decorative variant. |
| Variant item | `chipped:overgrown_autumnkin` | Chipped decorative variant. |
| Variant family (`_barrel`, 18) | `chipped:*_barrel` | 18 decorative `_barrel` variants crafted via Chipped workbenches/tags. |
| Variant family (`_bars`, 19) | `chipped:*_bars` | 19 decorative `_bars` variants crafted via Chipped workbenches/tags. |
| Variant family (`_basalt`, 29) | `chipped:*_basalt` | 29 decorative `_basalt` variants crafted via Chipped workbenches/tags. |
| Variant family (`_blackstone`, 63) | `chipped:*_blackstone` | 63 decorative `_blackstone` variants crafted via Chipped workbenches/tags. |
| Variant family (`_block`, 542) | `chipped:*_block` | 542 decorative `_block` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:crimson_roots_bloom` | Chipped decorative variant. |
| Variant family (`_bookshelf`, 33) | `chipped:*_bookshelf` | 33 decorative `_bookshelf` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:crimson_roots_bramble` | Chipped decorative variant. |
| Variant family (`_bricks`, 946) | `chipped:*_bricks` | 946 decorative `_bricks` variants crafted via Chipped workbenches/tags. |
| Variant family (`_bud`, 3) | `chipped:*_bud` | 3 decorative `_bud` variants crafted via Chipped workbenches/tags. |
| Variant family (`_bulb`, 9) | `chipped:*_bulb` | 9 decorative `_bulb` variants crafted via Chipped workbenches/tags. |
| Variant family (`_bushel`, 4) | `chipped:*_bushel` | 4 decorative `_bushel` variants crafted via Chipped workbenches/tags. |
| Variant family (`_calcite`, 31) | `chipped:*_calcite` | 31 decorative `_calcite` variants crafted via Chipped workbenches/tags. |
| Variant family (`_carpet`, 320) | `chipped:*_carpet` | 320 decorative `_carpet` variants crafted via Chipped workbenches/tags. |
| Variant family (`_carving`, 141) | `chipped:*_carving` | 141 decorative `_carving` variants crafted via Chipped workbenches/tags. |
| Variant family (`_clay`, 30) | `chipped:*_clay` | 30 decorative `_clay` variants crafted via Chipped workbenches/tags. |
| Variant family (`_cluster`, 4) | `chipped:*_cluster` | 4 decorative `_cluster` variants crafted via Chipped workbenches/tags. |
| Variant family (`_cobblestone`, 62) | `chipped:*_cobblestone` | 62 decorative `_cobblestone` variants crafted via Chipped workbenches/tags. |
| Variant family (`_cobweb`, 7) | `chipped:*_cobweb` | 7 decorative `_cobweb` variants crafted via Chipped workbenches/tags. |
| Variant family (`_column`, 155) | `chipped:*_column` | 155 decorative `_column` variants crafted via Chipped workbenches/tags. |
| Variant family (`_concrete`, 256) | `chipped:*_concrete` | 256 decorative `_concrete` variants crafted via Chipped workbenches/tags. |
| Variant family (`_copper`, 33) | `chipped:*_copper` | 33 decorative `_copper` variants crafted via Chipped workbenches/tags. |
| Variant family (`_crate`, 18) | `chipped:*_crate` | 18 decorative `_crate` variants crafted via Chipped workbenches/tags. |
| Variant family (`_debris`, 31) | `chipped:*_debris` | 31 decorative `_debris` variants crafted via Chipped workbenches/tags. |
| Variant family (`_deepslate`, 30) | `chipped:*_deepslate` | 30 decorative `_deepslate` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:dirty_dewkin` | Chipped decorative variant. |
| Variant family (`_diorite`, 31) | `chipped:*_diorite` | 31 decorative `_diorite` variants crafted via Chipped workbenches/tags. |
| Variant family (`_dirt`, 31) | `chipped:*_dirt` | 31 decorative `_dirt` variants crafted via Chipped workbenches/tags. |
| Variant family (`_door`, 207) | `chipped:*_door` | 207 decorative `_door` variants crafted via Chipped workbenches/tags. |
| Variant family (`_dripstone`, 13) | `chipped:*_dripstone` | 13 decorative `_dripstone` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:cobweb_floor` | Chipped decorative variant. |
| Variant item | `chipped:thick_cobweb_floor` | Chipped decorative variant. |
| Variant item | `chipped:crimson_roots_floret` | Chipped decorative variant. |
| Variant family (`_froglight`, 24) | `chipped:*_froglight` | 24 decorative `_froglight` variants crafted via Chipped workbenches/tags. |
| Variant family (`_fungus`, 19) | `chipped:*_fungus` | 19 decorative `_fungus` variants crafted via Chipped workbenches/tags. |
| Variant family (`_glass`, 180) | `chipped:*_glass` | 180 decorative `_glass` variants crafted via Chipped workbenches/tags. |
| Variant family (`_glowstone`, 13) | `chipped:*_glowstone` | 13 decorative `_glowstone` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:dirty_goldkin` | Chipped decorative variant. |
| Variant family (`_granite`, 31) | `chipped:*_granite` | 31 decorative `_granite` variants crafted via Chipped workbenches/tags. |
| Variant family (`_gravel`, 7) | `chipped:*_gravel` | 7 decorative `_gravel` variants crafted via Chipped workbenches/tags. |
| Variant family (`_ice`, 93) | `chipped:*_ice` | 93 decorative `_ice` variants crafted via Chipped workbenches/tags. |
| Variant family (`_ladder`, 10) | `chipped:*_ladder` | 10 decorative `_ladder` variants crafted via Chipped workbenches/tags. |
| Variant family (`_lamp`, 18) | `chipped:*_lamp` | 18 decorative `_lamp` variants crafted via Chipped workbenches/tags. |
| Variant family (`_lantern`, 80) | `chipped:*_lantern` | 80 decorative `_lantern` variants crafted via Chipped workbenches/tags. |
| Variant family (`_leaves`, 66) | `chipped:*_leaves` | 66 decorative `_leaves` variants crafted via Chipped workbenches/tags. |
| Variant family (`_lodestone`, 37) | `chipped:*_lodestone` | 37 decorative `_lodestone` variants crafted via Chipped workbenches/tags. |
| Variant family (`_log`, 225) | `chipped:*_log` | 225 decorative `_log` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:overgrown_lumpkin` | Chipped decorative variant. |
| Variant family (`_melon`, 10) | `chipped:*_melon` | 10 decorative `_melon` variants crafted via Chipped workbenches/tags. |
| Variant family (`_mosaic`, 11) | `chipped:*_mosaic` | 11 decorative `_mosaic` variants crafted via Chipped workbenches/tags. |
| Variant family (`_mud`, 92) | `chipped:*_mud` | 92 decorative `_mud` variants crafted via Chipped workbenches/tags. |
| Variant family (`_mushroom`, 20) | `chipped:*_mushroom` | 20 decorative `_mushroom` variants crafted via Chipped workbenches/tags. |
| Variant family (`_netherrack`, 31) | `chipped:*_netherrack` | 31 decorative `_netherrack` variants crafted via Chipped workbenches/tags. |
| Variant family (`_obsidian`, 62) | `chipped:*_obsidian` | 62 decorative `_obsidian` variants crafted via Chipped workbenches/tags. |
| Variant family (`_pad`, 20) | `chipped:*_pad` | 20 decorative `_pad` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:dark_micro_lily_pads` | Chipped decorative variant. |
| Variant item | `chipped:micro_lily_pads` | Chipped decorative variant. |
| Variant family (`_pane`, 180) | `chipped:*_pane` | 180 decorative `_pane` variants crafted via Chipped workbenches/tags. |
| Variant family (`_panel`, 27) | `chipped:*_panel` | 27 decorative `_panel` variants crafted via Chipped workbenches/tags. |
| Variant family (`_panels`, 5) | `chipped:*_panels` | 5 decorative `_panels` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:victorian_iron_bars_pikes` | Chipped decorative variant. |
| Variant family (`_pillar`, 319) | `chipped:*_pillar` | 319 decorative `_pillar` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:overgrown_pimpkin` | Chipped decorative variant. |
| Variant family (`_planks`, 390) | `chipped:*_planks` | 390 decorative `_planks` variants crafted via Chipped workbenches/tags. |
| Variant family (`_prismarine`, 63) | `chipped:*_prismarine` | 63 decorative `_prismarine` variants crafted via Chipped workbenches/tags. |
| Variant family (`_pumpkin`, 25) | `chipped:*_pumpkin` | 25 decorative `_pumpkin` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:end_pumpkin_purple` | Chipped decorative variant. |
| Variant family (`_remnants`, 47) | `chipped:*_remnants` | 47 decorative `_remnants` variants crafted via Chipped workbenches/tags. |
| Variant family (`_roots`, 19) | `chipped:*_roots` | 19 decorative `_roots` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:dirty_rosekin` | Chipped decorative variant. |
| Variant item | `chipped:netherite_safe` | Chipped decorative variant. |
| Variant family (`_sand`, 25) | `chipped:*_sand` | 25 decorative `_sand` variants crafted via Chipped workbenches/tags. |
| Variant family (`_sandstone`, 62) | `chipped:*_sandstone` | 62 decorative `_sandstone` variants crafted via Chipped workbenches/tags. |
| Variant family (`_scales`, 48) | `chipped:*_scales` | 48 decorative `_scales` variants crafted via Chipped workbenches/tags. |
| Variant family (`_shavings`, 11) | `chipped:*_shavings` | 11 decorative `_shavings` variants crafted via Chipped workbenches/tags. |
| Variant family (`_shroomlight`, 10) | `chipped:*_shroomlight` | 10 decorative `_shroomlight` variants crafted via Chipped workbenches/tags. |
| Variant family (`_side`, 5) | `chipped:*_side` | 5 decorative `_side` variants crafted via Chipped workbenches/tags. |
| Variant family (`_sides`, 16) | `chipped:*_sides` | 16 decorative `_sides` variants crafted via Chipped workbenches/tags. |
| Variant family (`_sigil`, 3) | `chipped:*_sigil` | 3 decorative `_sigil` variants crafted via Chipped workbenches/tags. |
| Variant family (`_slabs`, 45) | `chipped:*_slabs` | 45 decorative `_slabs` variants crafted via Chipped workbenches/tags. |
| Variant family (`_sponge`, 7) | `chipped:*_sponge` | 7 decorative `_sponge` variants crafted via Chipped workbenches/tags. |
| Variant family (`_sprouts`, 19) | `chipped:*_sprouts` | 19 decorative `_sprouts` variants crafted via Chipped workbenches/tags. |
| Variant family (`_stem`, 65) | `chipped:*_stem` | 65 decorative `_stem` variants crafted via Chipped workbenches/tags. |
| Variant family (`_stone`, 91) | `chipped:*_stone` | 91 decorative `_stone` variants crafted via Chipped workbenches/tags. |
| Variant family (`_terracotta`, 299) | `chipped:*_terracotta` | 299 decorative `_terracotta` variants crafted via Chipped workbenches/tags. |
| Variant family (`_tile`, 17) | `chipped:*_tile` | 17 decorative `_tile` variants crafted via Chipped workbenches/tags. |
| Variant family (`_tiles`, 306) | `chipped:*_tiles` | 306 decorative `_tiles` variants crafted via Chipped workbenches/tags. |
| Variant family (`_top`, 64) | `chipped:*_top` | 64 decorative `_top` variants crafted via Chipped workbenches/tags. |
| Variant family (`_torch`, 14) | `chipped:*_torch` | 14 decorative `_torch` variants crafted via Chipped workbenches/tags. |
| Variant family (`_trapdoor`, 242) | `chipped:*_trapdoor` | 242 decorative `_trapdoor` variants crafted via Chipped workbenches/tags. |
| Variant family (`_trio`, 4) | `chipped:*_trio` | 4 decorative `_trio` variants crafted via Chipped workbenches/tags. |
| Variant family (`_tuff`, 31) | `chipped:*_tuff` | 31 decorative `_tuff` variants crafted via Chipped workbenches/tags. |
| Variant family (`_vine`, 11) | `chipped:*_vine` | 11 decorative `_vine` variants crafted via Chipped workbenches/tags. |
| Variant item | `chipped:nether_sprouts_weeds` | Chipped decorative variant. |
| Variant family (`_wool`, 320) | `chipped:*_wool` | 320 decorative `_wool` variants crafted via Chipped workbenches/tags. |

## Integrations

- **Required dependencies:** [resourceful-lib](resourceful-lib.md) and [athena](athena.md) (client connected textures).
- **Optional:** [jei](jei.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `chipped-neoforge-1.21.1-4.0.2.jar` (`META-INF/neoforge.mods.toml`, `chipped-common.mixins.json`).
- Runtime data: `docs/mods/reference/data/chipped.tsv` (6,987 rows).
