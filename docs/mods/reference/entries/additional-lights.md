+++
path = "mods/additional-lights.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Additional Lights

Additional Lights (`additional_lights`, `additional_lights-neoforge-1.21-2.1.10.jar`, `both` sides, MIT License, author `mgen256`) adds decorative lamps, AlTorches (floor & wall), small/large fire pits, small/large standing torches, flame cores (normal & soul), and the **Soul Wand**. It registers **174** runtime rows (**27** wall-torch blocks + **147** items; **4** uncraftable empty-obtain items: `al_lamp_crimson_planks`, `al_lamp_warped_planks`, `al_torch_crimson_planks`, `al_torch_warped_planks`).

Required dependencies: `neoforge` `[21.0.0-beta,)`, `minecraft` `[1.21,1.21.1)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Missing recipes:** The 4 Crimson and Warped plank lamps/AlTorches (`al_lamp_{crimson,warped}_planks`, `al_torch_{crimson,warped}_planks`) have **zero** matching recipe JSONs in the jar.
- **No loot tables:** Ships `0` JSON loot tables; blocks override `getDrops(...)` directly in Java (`ModBlock`, `FireBase`, `ALTorch`, `ALTorch_Wall`).

## Technical behaviour

- **Data footprint:** `144` recipes, `7` `minecraft` block tags, `157` lang keys (`0` tooltip/description/message/advancement keys).
- **Zero mixins or configs.**

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_acacia_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_birch_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_blackstone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_cobblestone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_crimson_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_dark_oak_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_diamond_block` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_end_stone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_end_stone_bricks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_glass` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_gold_block` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_iron_block` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_jungle_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_magenta_wool` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_mossy_cobblestone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_mossy_stone_bricks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_nether_bricks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_oak_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_packed_ice` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_pink_wool` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_red_nether_bricks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_sandstone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_smooth_stone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_spruce_planks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_stone` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_stone_bricks` | hardness 0; drops via Java `getDrops`. |
| Wall AlTorch block (27) | `additional_lights:al_wall_torch_warped_planks` | hardness 0; drops via Java `getDrops`. |
| Lamps (23) | `additional_lights:al_lamp_acacia_planks` | recipe crafting_shaped×1 [additional_lights:al_lamp_acacia_planks] |
| Lamps (23) | `additional_lights:al_lamp_birch_planks` | recipe crafting_shaped×1 [additional_lights:al_lamp_birch_planks] |
| Lamps (23) | `additional_lights:al_lamp_blackstone` | recipe crafting_shaped×1 [additional_lights:al_lamp_blackstone] |
| Lamps (23) | `additional_lights:al_lamp_cobblestone` | recipe crafting_shaped×1 [additional_lights:al_lamp_cobblestone] |
| Lamps (23) | `additional_lights:al_lamp_crimson_planks` | Missing recipe JSON in jar (uncraftable in survival). |
| Lamps (23) | `additional_lights:al_lamp_dark_oak_planks` | recipe crafting_shaped×1 [additional_lights:al_lamp_dark_oak_planks] |
| Lamps (23) | `additional_lights:al_lamp_diamond_block` | recipe crafting_shaped×1 [additional_lights:al_lamp_diamond_block] |
| Lamps (23) | `additional_lights:al_lamp_end_stone` | recipe crafting_shaped×1 [additional_lights:al_lamp_end_stone] |
| Lamps (23) | `additional_lights:al_lamp_glass` | recipe crafting_shaped×1 [additional_lights:al_lamp_glass] |
| Lamps (23) | `additional_lights:al_lamp_gold_block` | recipe crafting_shaped×1 [additional_lights:al_lamp_gold_block] |
| Lamps (23) | `additional_lights:al_lamp_iron_block` | recipe crafting_shaped×1 [additional_lights:al_lamp_iron_block] |
| Lamps (23) | `additional_lights:al_lamp_jungle_planks` | recipe crafting_shaped×1 [additional_lights:al_lamp_jungle_planks] |
| Lamps (23) | `additional_lights:al_lamp_magenta_wool` | recipe crafting_shaped×1 [additional_lights:al_lamp_magenta_wool] |
| Lamps (23) | `additional_lights:al_lamp_mossy_cobblestone` | recipe crafting_shaped×1 [additional_lights:al_lamp_mossy_cobblestone] |
| Lamps (23) | `additional_lights:al_lamp_nether_bricks` | recipe crafting_shaped×1 [additional_lights:al_lamp_nether_bricks] |
| Lamps (23) | `additional_lights:al_lamp_oak_planks` | recipe crafting_shaped×1 [additional_lights:al_lamp_oak_planks] |
| Lamps (23) | `additional_lights:al_lamp_packed_ice` | recipe crafting_shaped×1 [additional_lights:al_lamp_packed_ice] |
| Lamps (23) | `additional_lights:al_lamp_pink_wool` | recipe crafting_shaped×1 [additional_lights:al_lamp_pink_wool] |
| Lamps (23) | `additional_lights:al_lamp_red_nether_bricks` | recipe crafting_shaped×1 [additional_lights:al_lamp_red_nether_bricks] |
| Lamps (23) | `additional_lights:al_lamp_sandstone` | recipe crafting_shaped×1 [additional_lights:al_lamp_sandstone] |
| Lamps (23) | `additional_lights:al_lamp_spruce_planks` | recipe crafting_shaped×1 [additional_lights:al_lamp_spruce_planks] |
| Lamps (23) | `additional_lights:al_lamp_stone` | recipe crafting_shaped×1 [additional_lights:al_lamp_stone] |
| Lamps (23) | `additional_lights:al_lamp_warped_planks` | Missing recipe JSON in jar (uncraftable in survival). |
| AlTorches (27) | `additional_lights:al_torch_acacia_planks` | recipe crafting_shaped×1 [additional_lights:al_torch_acacia_planks] |
| AlTorches (27) | `additional_lights:al_torch_birch_planks` | recipe crafting_shaped×1 [additional_lights:al_torch_birch_planks] |
| AlTorches (27) | `additional_lights:al_torch_blackstone` | recipe crafting_shaped×1 [additional_lights:al_torch_blackstone] |
| AlTorches (27) | `additional_lights:al_torch_cobblestone` | recipe crafting_shaped×1 [additional_lights:al_torch_cobblestone] |
| AlTorches (27) | `additional_lights:al_torch_crimson_planks` | Missing recipe JSON in jar (uncraftable in survival). |
| AlTorches (27) | `additional_lights:al_torch_dark_oak_planks` | recipe crafting_shaped×1 [additional_lights:al_torch_dark_oak_planks] |
| AlTorches (27) | `additional_lights:al_torch_diamond_block` | recipe crafting_shaped×1 [additional_lights:al_torch_diamond_block] |
| AlTorches (27) | `additional_lights:al_torch_end_stone` | recipe crafting_shaped×1 [additional_lights:al_torch_end_stone] |
| AlTorches (27) | `additional_lights:al_torch_end_stone_bricks` | recipe crafting_shaped×1 [additional_lights:al_torch_end_stone_bricks] |
| AlTorches (27) | `additional_lights:al_torch_glass` | recipe crafting_shaped×1 [additional_lights:al_torch_glass] |
| AlTorches (27) | `additional_lights:al_torch_gold_block` | recipe crafting_shaped×1 [additional_lights:al_torch_gold_block] |
| AlTorches (27) | `additional_lights:al_torch_iron_block` | recipe crafting_shaped×1 [additional_lights:al_torch_iron_block] |
| AlTorches (27) | `additional_lights:al_torch_jungle_planks` | recipe crafting_shaped×1 [additional_lights:al_torch_jungle_planks] |
| AlTorches (27) | `additional_lights:al_torch_magenta_wool` | recipe crafting_shaped×1 [additional_lights:al_torch_magenta_wool] |
| AlTorches (27) | `additional_lights:al_torch_mossy_cobblestone` | recipe crafting_shaped×1 [additional_lights:al_torch_mossy_cobblestone] |
| AlTorches (27) | `additional_lights:al_torch_mossy_stone_bricks` | recipe crafting_shaped×1 [additional_lights:al_torch_mossy_stone_bricks] |
| AlTorches (27) | `additional_lights:al_torch_nether_bricks` | recipe crafting_shaped×1 [additional_lights:al_torch_nether_bricks] |
| AlTorches (27) | `additional_lights:al_torch_oak_planks` | recipe crafting_shaped×1 [additional_lights:al_torch_oak_planks] |
| AlTorches (27) | `additional_lights:al_torch_packed_ice` | recipe crafting_shaped×1 [additional_lights:al_torch_packed_ice] |
| AlTorches (27) | `additional_lights:al_torch_pink_wool` | recipe crafting_shaped×1 [additional_lights:al_torch_pink_wool] |
| AlTorches (27) | `additional_lights:al_torch_red_nether_bricks` | recipe crafting_shaped×1 [additional_lights:al_torch_red_nether_bricks] |
| AlTorches (27) | `additional_lights:al_torch_sandstone` | recipe crafting_shaped×1 [additional_lights:al_torch_sandstone] |
| AlTorches (27) | `additional_lights:al_torch_smooth_stone` | recipe crafting_shaped×1 [additional_lights:al_torch_smooth_stone] |
| AlTorches (27) | `additional_lights:al_torch_spruce_planks` | recipe crafting_shaped×1 [additional_lights:al_torch_spruce_planks] |
| AlTorches (27) | `additional_lights:al_torch_stone` | recipe crafting_shaped×1 [additional_lights:al_torch_stone] |
| AlTorches (27) | `additional_lights:al_torch_stone_bricks` | recipe crafting_shaped×1 [additional_lights:al_torch_stone_bricks] |
| AlTorches (27) | `additional_lights:al_torch_warped_planks` | Missing recipe JSON in jar (uncraftable in survival). |
| Fire items & Soul Wand (9) | `additional_lights:fire_for_fire_pit_l` | recipe crafting_shaped×1 [additional_lights:fire_for_fire_pit_l] |
| Fire items & Soul Wand (9) | `additional_lights:fire_for_fire_pit_s` | recipe crafting_shaped×1 [additional_lights:fire_for_fire_pit_s] |
| Fire items & Soul Wand (9) | `additional_lights:fire_for_standing_torch_l` | recipe crafting_shaped×1 [additional_lights:fire_for_standing_torch_l] |
| Fire items & Soul Wand (9) | `additional_lights:fire_for_standing_torch_s` | recipe crafting_shapeless×1 [additional_lights:fire_for_standing_torch_s] |
| Large fire pits (22) | `additional_lights:fire_pit_l_cobblestone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_cobblestone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_cut_sandstone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_cut_sandstone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_diamond_block` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_diamond_block] |
| Large fire pits (22) | `additional_lights:fire_pit_l_end_stone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_end_stone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_end_stone_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_end_stone_bricks] |
| Large fire pits (22) | `additional_lights:fire_pit_l_gold_block` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_gold_block] |
| Large fire pits (22) | `additional_lights:fire_pit_l_iron_block` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_iron_block] |
| Large fire pits (22) | `additional_lights:fire_pit_l_magenta_wool` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_magenta_wool] |
| Large fire pits (22) | `additional_lights:fire_pit_l_mossy_cobblestone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_mossy_cobblestone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_mossy_stone_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_mossy_stone_bricks] |
| Large fire pits (22) | `additional_lights:fire_pit_l_nether_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_nether_bricks] |
| Large fire pits (22) | `additional_lights:fire_pit_l_packed_ice` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_packed_ice] |
| Large fire pits (22) | `additional_lights:fire_pit_l_pink_wool` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_pink_wool] |
| Large fire pits (22) | `additional_lights:fire_pit_l_polished_andesite` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_polished_andesite] |
| Large fire pits (22) | `additional_lights:fire_pit_l_polished_blackstone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_polished_blackstone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_polished_diorite` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_polished_diorite] |
| Large fire pits (22) | `additional_lights:fire_pit_l_polished_granite` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_polished_granite] |
| Large fire pits (22) | `additional_lights:fire_pit_l_red_nether_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_red_nether_bricks] |
| Large fire pits (22) | `additional_lights:fire_pit_l_sandstone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_sandstone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_smooth_stone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_smooth_stone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_stone` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_stone] |
| Large fire pits (22) | `additional_lights:fire_pit_l_stone_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_l_stone_bricks] |
| Small fire pits (22) | `additional_lights:fire_pit_s_cobblestone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_cobblestone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_cut_sandstone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_cut_sandstone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_diamond_block` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_diamond_block] |
| Small fire pits (22) | `additional_lights:fire_pit_s_end_stone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_end_stone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_end_stone_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_end_stone_bricks] |
| Small fire pits (22) | `additional_lights:fire_pit_s_gold_block` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_gold_block] |
| Small fire pits (22) | `additional_lights:fire_pit_s_iron_block` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_iron_block] |
| Small fire pits (22) | `additional_lights:fire_pit_s_magenta_wool` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_magenta_wool] |
| Small fire pits (22) | `additional_lights:fire_pit_s_mossy_cobblestone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_mossy_cobblestone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_mossy_stone_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_mossy_stone_bricks] |
| Small fire pits (22) | `additional_lights:fire_pit_s_nether_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_nether_bricks] |
| Small fire pits (22) | `additional_lights:fire_pit_s_packed_ice` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_packed_ice] |
| Small fire pits (22) | `additional_lights:fire_pit_s_pink_wool` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_pink_wool] |
| Small fire pits (22) | `additional_lights:fire_pit_s_polished_andesite` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_polished_andesite] |
| Small fire pits (22) | `additional_lights:fire_pit_s_polished_blackstone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_polished_blackstone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_polished_diorite` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_polished_diorite] |
| Small fire pits (22) | `additional_lights:fire_pit_s_polished_granite` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_polished_granite] |
| Small fire pits (22) | `additional_lights:fire_pit_s_red_nether_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_red_nether_bricks] |
| Small fire pits (22) | `additional_lights:fire_pit_s_sandstone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_sandstone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_smooth_stone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_smooth_stone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_stone` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_stone] |
| Small fire pits (22) | `additional_lights:fire_pit_s_stone_bricks` | recipe crafting_shaped×1 [additional_lights:fire_pit_s_stone_bricks] |
| Fire items & Soul Wand (9) | `additional_lights:soul_fire_for_fire_pit_l` | recipe crafting_shaped×1 [additional_lights:soul_fire_for_fire_pit_l] |
| Fire items & Soul Wand (9) | `additional_lights:soul_fire_for_fire_pit_s` | recipe crafting_shaped×1 [additional_lights:soul_fire_for_fire_pit_s] |
| Fire items & Soul Wand (9) | `additional_lights:soul_fire_for_standing_torch_l` | recipe crafting_shaped×1 [additional_lights:soul_fire_for_standing_torch_l] |
| Fire items & Soul Wand (9) | `additional_lights:soul_fire_for_standing_torch_s` | recipe crafting_shapeless×1 [additional_lights:soul_fire_for_standing_torch_s] |
| Fire items & Soul Wand (9) | `additional_lights:soul_wand` | durability 1; recipe crafting_shaped×1 [additional_lights:soul_wand] |
| Large standing torches (22) | `additional_lights:standing_torch_l_cobblestone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_cobblestone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_cut_sandstone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_cut_sandstone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_diamond_block` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_diamond_block] |
| Large standing torches (22) | `additional_lights:standing_torch_l_end_stone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_end_stone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_end_stone_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_end_stone_bricks] |
| Large standing torches (22) | `additional_lights:standing_torch_l_gold_block` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_gold_block] |
| Large standing torches (22) | `additional_lights:standing_torch_l_iron_block` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_iron_block] |
| Large standing torches (22) | `additional_lights:standing_torch_l_magenta_wool` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_magenta_wool] |
| Large standing torches (22) | `additional_lights:standing_torch_l_mossy_cobblestone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_mossy_cobblestone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_mossy_stone_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_mossy_stone_bricks] |
| Large standing torches (22) | `additional_lights:standing_torch_l_nether_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_nether_bricks] |
| Large standing torches (22) | `additional_lights:standing_torch_l_packed_ice` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_packed_ice] |
| Large standing torches (22) | `additional_lights:standing_torch_l_pink_wool` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_pink_wool] |
| Large standing torches (22) | `additional_lights:standing_torch_l_polished_andesite` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_polished_andesite] |
| Large standing torches (22) | `additional_lights:standing_torch_l_polished_blackstone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_polished_blackstone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_polished_diorite` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_polished_diorite] |
| Large standing torches (22) | `additional_lights:standing_torch_l_polished_granite` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_polished_granite] |
| Large standing torches (22) | `additional_lights:standing_torch_l_red_nether_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_red_nether_bricks] |
| Large standing torches (22) | `additional_lights:standing_torch_l_sandstone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_sandstone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_smooth_stone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_smooth_stone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_stone` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_stone] |
| Large standing torches (22) | `additional_lights:standing_torch_l_stone_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_l_stone_bricks] |
| Small standing torches (22) | `additional_lights:standing_torch_s_cobblestone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_cobblestone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_cut_sandstone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_cut_sandstone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_diamond_block` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_diamond_block] |
| Small standing torches (22) | `additional_lights:standing_torch_s_end_stone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_end_stone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_end_stone_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_end_stone_bricks] |
| Small standing torches (22) | `additional_lights:standing_torch_s_gold_block` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_gold_block] |
| Small standing torches (22) | `additional_lights:standing_torch_s_iron_block` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_iron_block] |
| Small standing torches (22) | `additional_lights:standing_torch_s_magenta_wool` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_magenta_wool] |
| Small standing torches (22) | `additional_lights:standing_torch_s_mossy_cobblestone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_mossy_cobblestone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_mossy_stone_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_mossy_stone_bricks] |
| Small standing torches (22) | `additional_lights:standing_torch_s_nether_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_nether_bricks] |
| Small standing torches (22) | `additional_lights:standing_torch_s_packed_ice` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_packed_ice] |
| Small standing torches (22) | `additional_lights:standing_torch_s_pink_wool` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_pink_wool] |
| Small standing torches (22) | `additional_lights:standing_torch_s_polished_andesite` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_polished_andesite] |
| Small standing torches (22) | `additional_lights:standing_torch_s_polished_blackstone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_polished_blackstone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_polished_diorite` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_polished_diorite] |
| Small standing torches (22) | `additional_lights:standing_torch_s_polished_granite` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_polished_granite] |
| Small standing torches (22) | `additional_lights:standing_torch_s_red_nether_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_red_nether_bricks] |
| Small standing torches (22) | `additional_lights:standing_torch_s_sandstone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_sandstone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_smooth_stone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_smooth_stone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_stone` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_stone] |
| Small standing torches (22) | `additional_lights:standing_torch_s_stone_bricks` | recipe crafting_shaped×1 [additional_lights:standing_torch_s_stone_bricks] |

## Integrations

- None declared.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `additional_lights-neoforge-1.21-2.1.10.jar` (`META-INF/neoforge.mods.toml`, `data/additional_lights/recipe/`).
- Decompiled source: `.cache/mod-reference/src/additional-lights/main/com/mgen256/al/blocks/` (`ModBlock.java`, `FireBase.java`, `ALTorch.java`, `ALTorch_Wall.java`).
- Runtime data: `docs/mods/reference/data/additional-lights.tsv` (174 rows).
