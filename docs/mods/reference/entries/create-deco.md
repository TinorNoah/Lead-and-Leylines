+++
path = "mods/create-deco.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Deco

Create Deco (`createdeco`, `createdeco-2.2.0.jar`, `both` sides, All Rights Reserved, authors `Kayla, Talrey, Ordana, Cassian`) adds decorative factory bricks, sheet-metal blocks, catwalks, stairs, cages, windows, placards, shipping containers, coins, and industrial lamps for Create (`432` TSV rows: `30` blocks + `402` items, `1` empty-obtain).

## In this pack

- **Build:** `createdeco-2.2.0.jar` (`side = "both"`, `pack/mods/create-deco.pw.toml`).
- **Stale doc note:** `docs/mods/content.md:27` still lists `createdeco-2.1.3.jar` instead of `2.2.0`.
- **Pack recipe disable:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/createdeco/recipe/placard.json` disables the broken upstream placard recipe via `neoforge:false` (`docs/mods/load-fixes-inventory.md:368`).
- **Configs:** No pack overrides under `pack/config/` and no generated runtime config files.

## Items and gear

### Blocks without standalone item rows (`30` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Andesite Catwalk Encased Glass Pipe | `createdeco:andesite_catwalk_encased_glass_pipe` | hardness 5 |
| Andesite Catwalk Encased Pipe | `createdeco:andesite_catwalk_encased_pipe` | hardness 5 |
| Andesite Catwalk Encased Shaft | `createdeco:andesite_catwalk_encased_shaft` | hardness 5 |
| Andesite Support Encased Pipe | `createdeco:andesite_support_encased_pipe` | hardness 5 |
| Andesite Support Encased Shaft | `createdeco:andesite_support_encased_shaft` | hardness 5 |
| Brass Catwalk Encased Glass Pipe | `createdeco:brass_catwalk_encased_glass_pipe` | hardness 5 |
| Brass Catwalk Encased Pipe | `createdeco:brass_catwalk_encased_pipe` | hardness 5 |
| Brass Catwalk Encased Shaft | `createdeco:brass_catwalk_encased_shaft` | hardness 5 |
| Brass Support Encased Pipe | `createdeco:brass_support_encased_pipe` | hardness 5 |
| Brass Support Encased Shaft | `createdeco:brass_support_encased_shaft` | hardness 5 |
| Copper Catwalk Encased Glass Pipe | `createdeco:copper_catwalk_encased_glass_pipe` | hardness 5 |
| Copper Catwalk Encased Pipe | `createdeco:copper_catwalk_encased_pipe` | hardness 5 |
| Copper Catwalk Encased Shaft | `createdeco:copper_catwalk_encased_shaft` | hardness 5 |
| Copper Support Encased Pipe | `createdeco:copper_support_encased_pipe` | hardness 5 |
| Copper Support Encased Shaft | `createdeco:copper_support_encased_shaft` | hardness 5 |
| Industrial Iron Catwalk Encased Glass Pipe | `createdeco:industrial_iron_catwalk_encased_glass_pipe` | hardness 5 |
| Industrial Iron Catwalk Encased Pipe | `createdeco:industrial_iron_catwalk_encased_pipe` | hardness 5 |
| Industrial Iron Catwalk Encased Shaft | `createdeco:industrial_iron_catwalk_encased_shaft` | hardness 5 |
| Industrial Iron Support Encased Pipe | `createdeco:industrial_iron_support_encased_pipe` | hardness 5 |
| Industrial Iron Support Encased Shaft | `createdeco:industrial_iron_support_encased_shaft` | hardness 5 |
| Iron Catwalk Encased Glass Pipe | `createdeco:iron_catwalk_encased_glass_pipe` | hardness 5 |
| Iron Catwalk Encased Pipe | `createdeco:iron_catwalk_encased_pipe` | hardness 5 |
| Iron Catwalk Encased Shaft | `createdeco:iron_catwalk_encased_shaft` | hardness 5 |
| Iron Support Encased Pipe | `createdeco:iron_support_encased_pipe` | hardness 5 |
| Iron Support Encased Shaft | `createdeco:iron_support_encased_shaft` | hardness 5 |
| Zinc Catwalk Encased Glass Pipe | `createdeco:zinc_catwalk_encased_glass_pipe` | hardness 5 |
| Zinc Catwalk Encased Pipe | `createdeco:zinc_catwalk_encased_pipe` | hardness 5 |
| Zinc Catwalk Encased Shaft | `createdeco:zinc_catwalk_encased_shaft` | hardness 5 |
| Zinc Support Encased Pipe | `createdeco:zinc_support_encased_pipe` | hardness 5 |
| Zinc Support Encased Shaft | `createdeco:zinc_support_encased_shaft` | hardness 5 |

### Decorative factory blocks and items (`402` `item` rows)

The single empty-obtain item is `createdeco:zinc_sheet` (unified/replaced at runtime).

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Andesite Bars | `createdeco:andesite_bars` | recipe crafting_shaped×1, stonecutting×1 [minecraft:andesite_bars (+1)]; mined createdeco:andesite_bars |
| Andesite Bars Overlay | `createdeco:andesite_bars_overlay` | recipe crafting_shaped×1, stonecutting×1 [minecraft:andesite_bars_overlay (+1)]; mined createdeco:andesite_bars_overlay |
| Andesite Catwalk | `createdeco:andesite_catwalk` | recipe crafting_shaped×2, stonecutting×1 [minecraft:andesite_catwalk_crafting (+2)]; mined createdeco:andesite_catwal... |
| Andesite Catwalk Railing | `createdeco:andesite_catwalk_railing` | recipe crafting_shaped×1, stonecutting×1 [minecraft:andesite_catwalk_railing_crafting (+1)]; mined createdeco:andesit... |
| Andesite Catwalk Stairs | `createdeco:andesite_catwalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:andesite_catwalk_stairs (+1)]; mined createdeco:andesite_catwalk... |
| Andesite Door | `createdeco:andesite_door` | recipe crafting_shaped×1 [createdeco:andesite_door]; mined createdeco:andesite_door |
| Andesite Train Hull | `createdeco:andesite_hull` | recipe crafting_shaped×1, stonecutting×1 [createdeco:andesite_hull (+1)]; mined createdeco:andesite_hull |
| Andesite Mesh Fence | `createdeco:andesite_mesh_fence` | recipe crafting_shaped×1, stonecutting×1 [createdeco:andesite_mesh_fence (+1)]; mined createdeco:andesite_mesh_fence |
| Andesite Alloy Sheet | `createdeco:andesite_sheet` | recipe create:pressing×1 [createdeco:pressing/andesite_sheet] |
| Andesite Sheet Metal | `createdeco:andesite_sheet_metal` | recipe crafting_shaped×1 [createdeco:andesite_sheet_metal]; mined createdeco:andesite_sheet_metal |
| Andesite Support | `createdeco:andesite_support` | recipe crafting_shaped×1 [createdeco:andesite_support]; mined createdeco:andesite_catwalk_encased_glass_pipe, created... |
| Andesite Support Wedge | `createdeco:andesite_support_wedge` | recipe crafting_shaped×1, stonecutting×1 [createdeco:andesite_support_wedge (+1)]; mined createdeco:andesite_support_... |
| Andesite Trapdoor | `createdeco:andesite_trapdoor` | recipe crafting_shaped×1 [createdeco:andesite_trapdoor]; mined createdeco:andesite_trapdoor |
| Andesite Window | `createdeco:andesite_window` | recipe crafting_shaped×1 [createdeco:andesite_window]; mined createdeco:andesite_window |
| Andesite Window Pane | `createdeco:andesite_window_pane` | recipe crafting_shaped×1 [createdeco:andesite_window_pane]; mined createdeco:andesite_window_pane |
| Black Placard | `createdeco:black_placard` | recipe crafting_shapeless×2 [minecraft:black_placard (+1)]; mined createdeco:black_placard |
| Black Shipping Container | `createdeco:black_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:black_shipping_container (+1)]; mined createdeco:black_ship... |
| Blue Andesite Cage Lamp | `createdeco:blue_andesite_lamp` | recipe crafting_shaped×1 [createdeco:blue_andesite_lamp]; mined createdeco:blue_andesite_lamp |
| Blue Brass Cage Lamp | `createdeco:blue_brass_lamp` | recipe crafting_shaped×1 [createdeco:blue_brass_lamp]; mined createdeco:blue_brass_lamp |
| Blue Brick Slab | `createdeco:blue_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:blue_brick_slab (+9)]; mined createdeco:blue_brick_slab |
| Blue Brick Stairs | `createdeco:blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:blue_brick_stairs (+9)]; mined createdeco:blue_brick_stairs |
| Blue Brick Wall | `createdeco:blue_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:blue_brick_wall (+9)]; mined createdeco:blue_brick_wall |
| Blue Bricks | `createdeco:blue_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:blue_bricks (+4)]; mined createdeco:blue_bricks |
| Blue Copper Cage Lamp | `createdeco:blue_copper_lamp` | recipe crafting_shaped×1 [createdeco:blue_copper_lamp]; mined createdeco:blue_copper_lamp |
| Blue Industrial Iron Cage Lamp | `createdeco:blue_industrial_iron_lamp` | recipe crafting_shaped×1 [createdeco:blue_industrial_iron_lamp]; mined createdeco:blue_industrial_iron_lamp |
| Blue Iron Cage Lamp | `createdeco:blue_iron_lamp` | recipe crafting_shaped×1 [createdeco:blue_iron_lamp]; mined createdeco:blue_iron_lamp |
| Blue Placard | `createdeco:blue_placard` | recipe crafting_shapeless×2 [minecraft:blue_placard (+1)]; mined createdeco:blue_placard |
| Blue Shipping Container | `createdeco:blue_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:blue_shipping_container (+1)]; mined createdeco:blue_shippi... |
| Blue Zinc Cage Lamp | `createdeco:blue_zinc_lamp` | recipe crafting_shaped×1 [createdeco:blue_zinc_lamp]; mined createdeco:blue_zinc_lamp |
| Brass Bars | `createdeco:brass_bars` | recipe crafting_shaped×1, stonecutting×1 [minecraft:brass_bars (+1)]; mined createdeco:brass_bars |
| Brass Bars Overlay | `createdeco:brass_bars_overlay` | recipe crafting_shaped×1, stonecutting×1 [minecraft:brass_bars_overlay (+1)]; mined createdeco:brass_bars_overlay |
| Brass Catwalk | `createdeco:brass_catwalk` | recipe crafting_shaped×2, stonecutting×1 [minecraft:brass_catwalk_crafting (+2)]; mined createdeco:brass_catwalk, cre... |
| Brass Catwalk Railing | `createdeco:brass_catwalk_railing` | recipe crafting_shaped×1, stonecutting×1 [minecraft:brass_catwalk_railing_crafting (+1)]; mined createdeco:brass_catw... |
| Brass Catwalk Stairs | `createdeco:brass_catwalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:brass_catwalk_stairs (+1)]; mined createdeco:brass_catwalk_stairs |
| Brass Coin | `createdeco:brass_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:brass_coin (+1)]; mined createdeco:brass_coinstack |
| Brass Coin Stack | `createdeco:brass_coinstack` | recipe crafting_shapeless×1 [createdeco:brass_coinstack] |
| Brass Door | `createdeco:brass_door` | recipe crafting_shaped×1 [createdeco:brass_door]; mined createdeco:brass_door |
| Brass Train Hull | `createdeco:brass_hull` | recipe crafting_shaped×1, stonecutting×1 [createdeco:brass_hull (+1)]; mined createdeco:brass_hull |
| Brass Mesh Fence | `createdeco:brass_mesh_fence` | recipe crafting_shaped×1, stonecutting×1 [createdeco:brass_mesh_fence (+1)]; mined createdeco:brass_mesh_fence |
| Brass Sheet Metal | `createdeco:brass_sheet_metal` | recipe crafting_shaped×1 [createdeco:brass_sheet_metal]; mined createdeco:brass_sheet_metal |
| Brass Support | `createdeco:brass_support` | recipe crafting_shaped×1 [createdeco:brass_support]; mined createdeco:brass_catwalk_encased_glass_pipe, createdeco:br... |
| Brass Support Wedge | `createdeco:brass_support_wedge` | recipe crafting_shaped×1, stonecutting×1 [createdeco:brass_support_wedge (+1)]; mined createdeco:brass_support_wedge |
| Brass Trapdoor | `createdeco:brass_trapdoor` | recipe crafting_shaped×1 [createdeco:brass_trapdoor]; mined createdeco:brass_trapdoor |
| Brass Window | `createdeco:brass_window` | recipe crafting_shaped×1 [createdeco:brass_window]; mined createdeco:brass_window |
| Brass Window Pane | `createdeco:brass_window_pane` | recipe crafting_shaped×1 [createdeco:brass_window_pane]; mined createdeco:brass_window_pane |
| Brown Placard | `createdeco:brown_placard` | recipe crafting_shapeless×2 [minecraft:brown_placard (+1)]; mined createdeco:brown_placard |
| Brown Shipping Container | `createdeco:brown_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:brown_shipping_container (+1)]; mined createdeco:brown_ship... |
| Copper Bars | `createdeco:copper_bars` | recipe stonecutting×1 [minecraft:copper_bars_from_stonecutting]; mined createdeco:copper_bars |
| Copper Bars Overlay | `createdeco:copper_bars_overlay` | recipe crafting_shaped×1, stonecutting×1 [minecraft:copper_bars_overlay (+1)]; mined createdeco:copper_bars_overlay |
| Copper Catwalk | `createdeco:copper_catwalk` | recipe crafting_shaped×2, stonecutting×1 [minecraft:copper_catwalk_crafting (+2)]; mined createdeco:copper_catwalk, c... |
| Copper Catwalk Railing | `createdeco:copper_catwalk_railing` | recipe crafting_shaped×1, stonecutting×1 [minecraft:copper_catwalk_railing_crafting (+1)]; mined createdeco:copper_ca... |
| Copper Catwalk Stairs | `createdeco:copper_catwalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:copper_catwalk_stairs (+1)]; mined createdeco:copper_catwalk_stairs |
| Copper Coin | `createdeco:copper_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:copper_coin (+1)]; mined createdeco:copper_coinstack |
| Copper Coin Stack | `createdeco:copper_coinstack` | recipe crafting_shapeless×1 [createdeco:copper_coinstack] |
| Copper Train Hull | `createdeco:copper_hull` | recipe crafting_shaped×1, stonecutting×1 [createdeco:copper_hull (+1)]; mined createdeco:copper_hull |
| Copper Mesh Fence | `createdeco:copper_mesh_fence` | recipe crafting_shaped×1, stonecutting×1 [createdeco:copper_mesh_fence (+1)]; mined createdeco:copper_mesh_fence |
| Copper Sheet Metal | `createdeco:copper_sheet_metal` | recipe crafting_shaped×1 [createdeco:copper_sheet_metal]; mined createdeco:copper_sheet_metal |
| Copper Support | `createdeco:copper_support` | recipe crafting_shaped×1 [createdeco:copper_support]; mined createdeco:copper_catwalk_encased_glass_pipe, createdeco:... |
| Copper Support Wedge | `createdeco:copper_support_wedge` | recipe crafting_shaped×1, stonecutting×1 [createdeco:copper_support_wedge (+1)]; mined createdeco:copper_support_wedge |
| Copper Window | `createdeco:copper_window` | recipe crafting_shaped×1 [createdeco:copper_window]; mined createdeco:copper_window |
| Copper Window Pane | `createdeco:copper_window_pane` | recipe crafting_shaped×1 [createdeco:copper_window_pane]; mined createdeco:copper_window_pane |
| Corner Blue Brick Slab | `createdeco:corner_blue_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_blue_brick_slab (+9)]; mined createdeco:corner_blue_brick... |
| Corner Blue Brick Stairs | `createdeco:corner_blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_blue_brick_stairs (+9)]; mined createdeco:corner_blue_bri... |
| Corner Blue Brick Wall | `createdeco:corner_blue_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_blue_brick_wall (+9)]; mined createdeco:corner_blue_brick... |
| Corner Blue Bricks | `createdeco:corner_blue_bricks` | recipe stonecutting×4 [createdeco:corner_blue_bricks_from_blue_bricks_stonecutting (+3)]; mined createdeco:corner_blu... |
| Corner Dean Brick Slab | `createdeco:corner_dean_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_dean_brick_slab (+9)]; mined createdeco:corner_dean_brick... |
| Corner Dean Brick Stairs | `createdeco:corner_dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_dean_brick_stairs (+9)]; mined createdeco:corner_dean_bri... |
| Corner Dean Brick Wall | `createdeco:corner_dean_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_dean_brick_wall (+9)]; mined createdeco:corner_dean_brick... |
| Corner Dean Bricks | `createdeco:corner_dean_bricks` | recipe stonecutting×4 [createdeco:corner_dean_bricks_from_dean_bricks_stonecutting (+3)]; mined createdeco:corner_dea... |
| Corner Dusk Brick Slab | `createdeco:corner_dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_dusk_brick_slab (+9)]; mined createdeco:corner_dusk_brick... |
| Corner Dusk Brick Stairs | `createdeco:corner_dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_dusk_brick_stairs (+9)]; mined createdeco:corner_dusk_bri... |
| Corner Dusk Brick Wall | `createdeco:corner_dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_dusk_brick_wall (+9)]; mined createdeco:corner_dusk_brick... |
| Corner Dusk Bricks | `createdeco:corner_dusk_bricks` | recipe stonecutting×4 [createdeco:corner_dusk_bricks_from_dusk_bricks_stonecutting (+3)]; mined createdeco:corner_dus... |
| Corner Pearl Brick Slab | `createdeco:corner_pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_pearl_brick_slab (+9)]; mined createdeco:corner_pearl_bri... |
| Corner Pearl Brick Stairs | `createdeco:corner_pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_pearl_brick_stairs (+9)]; mined createdeco:corner_pearl_b... |
| Corner Pearl Brick Wall | `createdeco:corner_pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_pearl_brick_wall (+9)]; mined createdeco:corner_pearl_bri... |
| Corner Pearl Bricks | `createdeco:corner_pearl_bricks` | recipe stonecutting×4 [createdeco:corner_pearl_bricks_from_long_pearl_bricks_stonecutting (+3)]; mined createdeco:cor... |
| Corner Red Brick Slab | `createdeco:corner_red_brick_slab` | recipe crafting_shaped×1, stonecutting×8 [createdeco:corner_red_brick_slab (+8)]; mined createdeco:corner_red_brick_slab |
| Corner Red Brick Stairs | `createdeco:corner_red_brick_stairs` | recipe crafting_shaped×1, stonecutting×8 [createdeco:corner_red_brick_stairs (+8)]; mined createdeco:corner_red_brick... |
| Corner Red Brick Wall | `createdeco:corner_red_brick_wall` | recipe crafting_shaped×1, stonecutting×8 [createdeco:corner_red_brick_wall (+8)]; mined createdeco:corner_red_brick_wall |
| Corner Red Bricks | `createdeco:corner_red_bricks` | recipe stonecutting×4 [createdeco:corner_red_bricks_from_bricks_stonecutting (+3)]; mined createdeco:corner_red_bricks |
| Corner Scarlet Brick Slab | `createdeco:corner_scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_scarlet_brick_slab (+9)]; mined createdeco:corner_scarlet... |
| Corner Scarlet Brick Stairs | `createdeco:corner_scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_scarlet_brick_stairs (+9)]; mined createdeco:corner_scarl... |
| Corner Scarlet Brick Wall | `createdeco:corner_scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_scarlet_brick_wall (+9)]; mined createdeco:corner_scarlet... |
| Corner Scarlet Bricks | `createdeco:corner_scarlet_bricks` | recipe stonecutting×4 [createdeco:corner_scarlet_bricks_from_long_scarlet_bricks_stonecutting (+3)]; mined createdeco... |
| Corner Umber Brick Slab | `createdeco:corner_umber_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_umber_brick_slab (+9)]; mined createdeco:corner_umber_bri... |
| Corner Umber Brick Stairs | `createdeco:corner_umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_umber_brick_stairs (+9)]; mined createdeco:corner_umber_b... |
| Corner Umber Brick Wall | `createdeco:corner_umber_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_umber_brick_wall (+9)]; mined createdeco:corner_umber_bri... |
| Corner Umber Bricks | `createdeco:corner_umber_bricks` | recipe stonecutting×4 [createdeco:corner_umber_bricks_from_long_umber_bricks_stonecutting (+3)]; mined createdeco:cor... |
| Corner Verdant Brick Slab | `createdeco:corner_verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_verdant_brick_slab (+9)]; mined createdeco:corner_verdant... |
| Corner Verdant Brick Stairs | `createdeco:corner_verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_verdant_brick_stairs (+9)]; mined createdeco:corner_verda... |
| Corner Verdant Brick Wall | `createdeco:corner_verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:corner_verdant_brick_wall (+9)]; mined createdeco:corner_verdant... |
| Corner Verdant Bricks | `createdeco:corner_verdant_bricks` | recipe stonecutting×4 [createdeco:corner_verdant_bricks_from_long_verdant_bricks_stonecutting (+3)]; mined createdeco... |
| Cracked Blue Brick Slab | `createdeco:cracked_blue_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_blue_brick_slab (+1)]; mined createdeco:cracked_blue_bri... |
| Cracked Blue Brick Stairs | `createdeco:cracked_blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_blue_brick_stairs (+1)]; mined createdeco:cracked_blue_b... |
| Cracked Blue Brick Wall | `createdeco:cracked_blue_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_blue_brick_wall (+1)]; mined createdeco:cracked_blue_bri... |
| Cracked Blue Bricks | `createdeco:cracked_blue_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_blue_bricks_from_blue_bricks_blasting (+1)]; mined createdeco:crack... |
| Cracked Dean Brick Slab | `createdeco:cracked_dean_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_dean_brick_slab (+1)]; mined createdeco:cracked_dean_bri... |
| Cracked Dean Brick Stairs | `createdeco:cracked_dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_dean_brick_stairs (+1)]; mined createdeco:cracked_dean_b... |
| Cracked Dean Brick Wall | `createdeco:cracked_dean_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_dean_brick_wall (+1)]; mined createdeco:cracked_dean_bri... |
| Cracked Dean Bricks | `createdeco:cracked_dean_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_dean_bricks_from_dean_bricks_blasting (+1)]; mined createdeco:crack... |
| Cracked Dusk Brick Slab | `createdeco:cracked_dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_dusk_brick_slab (+1)]; mined createdeco:cracked_dusk_bri... |
| Cracked Dusk Brick Stairs | `createdeco:cracked_dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_dusk_brick_stairs (+1)]; mined createdeco:cracked_dusk_b... |
| Cracked Dusk Brick Wall | `createdeco:cracked_dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_dusk_brick_wall (+1)]; mined createdeco:cracked_dusk_bri... |
| Cracked Dusk Bricks | `createdeco:cracked_dusk_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_dusk_bricks_from_dusk_bricks_blasting (+1)]; mined createdeco:crack... |
| Cracked Pearl Brick Slab | `createdeco:cracked_pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_pearl_brick_slab (+1)]; mined createdeco:cracked_pearl_b... |
| Cracked Pearl Brick Stairs | `createdeco:cracked_pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_pearl_brick_stairs (+1)]; mined createdeco:cracked_pearl... |
| Cracked Pearl Brick Wall | `createdeco:cracked_pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_pearl_brick_wall (+1)]; mined createdeco:cracked_pearl_b... |
| Cracked Pearl Bricks | `createdeco:cracked_pearl_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_pearl_bricks_from_pearl_bricks_blasting (+1)]; mined createdeco:cra... |
| Cracked Red Brick Slab | `createdeco:cracked_red_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_red_brick_slab (+1)]; mined createdeco:cracked_red_brick... |
| Cracked Red Brick Stairs | `createdeco:cracked_red_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_red_brick_stairs (+1)]; mined createdeco:cracked_red_bri... |
| Cracked Red Brick Wall | `createdeco:cracked_red_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_red_brick_wall (+1)]; mined createdeco:cracked_red_brick... |
| Cracked Red Bricks | `createdeco:cracked_red_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_red_bricks_from_bricks_blasting (+1)]; mined createdeco:cracked_red... |
| Cracked Scarlet Brick Slab | `createdeco:cracked_scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_scarlet_brick_slab (+1)]; mined createdeco:cracked_scarl... |
| Cracked Scarlet Brick Stairs | `createdeco:cracked_scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_scarlet_brick_stairs (+1)]; mined createdeco:cracked_sca... |
| Cracked Scarlet Brick Wall | `createdeco:cracked_scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_scarlet_brick_wall (+1)]; mined createdeco:cracked_scarl... |
| Cracked Scarlet Bricks | `createdeco:cracked_scarlet_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_scarlet_bricks_from_scarlet_bricks_blasting (+1)]; mined createdeco... |
| Cracked Umber Brick Slab | `createdeco:cracked_umber_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_umber_brick_slab (+1)]; mined createdeco:cracked_umber_b... |
| Cracked Umber Brick Stairs | `createdeco:cracked_umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_umber_brick_stairs (+1)]; mined createdeco:cracked_umber... |
| Cracked Umber Brick Wall | `createdeco:cracked_umber_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_umber_brick_wall (+1)]; mined createdeco:cracked_umber_b... |
| Cracked Umber Bricks | `createdeco:cracked_umber_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_umber_bricks_from_umber_bricks_blasting (+1)]; mined createdeco:cra... |
| Cracked Verdant Brick Slab | `createdeco:cracked_verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_verdant_brick_slab (+1)]; mined createdeco:cracked_verda... |
| Cracked Verdant Brick Stairs | `createdeco:cracked_verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_verdant_brick_stairs (+1)]; mined createdeco:cracked_ver... |
| Cracked Verdant Brick Wall | `createdeco:cracked_verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:cracked_verdant_brick_wall (+1)]; mined createdeco:cracked_verda... |
| Cracked Verdant Bricks | `createdeco:cracked_verdant_bricks` | recipe blasting×1, smelting×1 [createdeco:cracked_verdant_bricks_from_verdant_bricks_blasting (+1)]; mined createdeco... |
| Cyan Placard | `createdeco:cyan_placard` | recipe crafting_shapeless×2 [minecraft:cyan_placard (+1)]; mined createdeco:cyan_placard |
| Cyan Shipping Container | `createdeco:cyan_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:cyan_shipping_container (+1)]; mined createdeco:cyan_shippi... |
| Dean Brick Slab | `createdeco:dean_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:dean_brick_slab (+9)]; mined createdeco:dean_brick_slab |
| Dean Brick Stairs | `createdeco:dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:dean_brick_stairs (+9)]; mined createdeco:dean_brick_stairs |
| Dean Brick Wall | `createdeco:dean_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:dean_brick_wall (+9)]; mined createdeco:dean_brick_wall |
| Dean Bricks | `createdeco:dean_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:dean_bricks (+4)]; mined createdeco:dean_bricks |
| Creeper Decal | `createdeco:decal_creeper` | recipe stonecutting×1 [createdeco:decal_creeper]; mined createdeco:decal_creeper |
| Cross Decal | `createdeco:decal_cross` | recipe stonecutting×1 [createdeco:decal_cross]; mined createdeco:decal_cross |
| Down Arrow Decal | `createdeco:decal_down` | recipe stonecutting×1 [createdeco:decal_down]; mined createdeco:decal_down |
| Down Left Arrow Decal | `createdeco:decal_down_left` | recipe stonecutting×1 [createdeco:decal_down_left]; mined createdeco:decal_down_left |
| Down Right Arrow Decal | `createdeco:decal_down_right` | recipe stonecutting×1 [createdeco:decal_down_right]; mined createdeco:decal_down_right |
| Electrical Decal | `createdeco:decal_electrical` | recipe stonecutting×1 [createdeco:decal_electrical]; mined createdeco:decal_electrical |
| Fire Decal | `createdeco:decal_fire` | recipe stonecutting×1 [createdeco:decal_fire]; mined createdeco:decal_fire |
| Fire Diamond Decal | `createdeco:decal_fire_diamond` | recipe stonecutting×1 [createdeco:decal_fire_diamond]; mined createdeco:decal_fire_diamond |
| Flow Decal | `createdeco:decal_flow` | recipe stonecutting×1 [createdeco:decal_flow]; mined createdeco:decal_flow |
| Fluid Decal | `createdeco:decal_fluid` | recipe stonecutting×1 [createdeco:decal_fluid]; mined createdeco:decal_fluid |
| Ice Decal | `createdeco:decal_ice` | recipe stonecutting×1 [createdeco:decal_ice]; mined createdeco:decal_ice |
| Left Arrow Decal | `createdeco:decal_left` | recipe stonecutting×1 [createdeco:decal_left]; mined createdeco:decal_left |
| No Entry Decal | `createdeco:decal_no_entry` | recipe stonecutting×1 [createdeco:decal_no_entry]; mined createdeco:decal_no_entry |
| Radioactive Decal | `createdeco:decal_radioactive` | recipe stonecutting×1 [createdeco:decal_radioactive]; mined createdeco:decal_radioactive |
| Right Arrow Decal | `createdeco:decal_right` | recipe stonecutting×1 [createdeco:decal_right]; mined createdeco:decal_right |
| Skull Decal | `createdeco:decal_skull` | recipe stonecutting×1 [createdeco:decal_skull]; mined createdeco:decal_skull |
| Up Left Arrow Decal | `createdeco:decal_top_left` | recipe stonecutting×1 [createdeco:decal_top_left]; mined createdeco:decal_top_left |
| Up Right Arrow Decal | `createdeco:decal_top_right` | recipe stonecutting×1 [createdeco:decal_top_right]; mined createdeco:decal_top_right |
| Up Arrow Decal | `createdeco:decal_up` | recipe stonecutting×1 [createdeco:decal_up]; mined createdeco:decal_up |
| Warning Decal | `createdeco:decal_warning` | recipe stonecutting×1 [createdeco:decal_warning]; mined createdeco:decal_warning |
| Dusk Brick Slab | `createdeco:dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:dusk_brick_slab (+9)]; mined createdeco:dusk_brick_slab |
| Dusk Brick Stairs | `createdeco:dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:dusk_brick_stairs (+9)]; mined createdeco:dusk_brick_stairs |
| Dusk Brick Wall | `createdeco:dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:dusk_brick_wall (+9)]; mined createdeco:dusk_brick_wall |
| Dusk Bricks | `createdeco:dusk_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:dusk_bricks (+4)]; mined createdeco:dusk_bricks |
| Gold Coin | `createdeco:gold_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:gold_coin (+1)]; mined createdeco:gold_coinstack |
| Gold Coin Stack | `createdeco:gold_coinstack` | recipe crafting_shapeless×1 [createdeco:gold_coinstack] |
| Gray Placard | `createdeco:gray_placard` | recipe crafting_shapeless×2 [minecraft:gray_placard (+1)]; mined createdeco:gray_placard |
| Gray Shipping Container | `createdeco:gray_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:gray_shipping_container (+1)]; mined createdeco:gray_shippi... |
| Green Andesite Cage Lamp | `createdeco:green_andesite_lamp` | recipe crafting_shaped×1 [createdeco:green_andesite_lamp]; mined createdeco:green_andesite_lamp |
| Green Brass Cage Lamp | `createdeco:green_brass_lamp` | recipe crafting_shaped×1 [createdeco:green_brass_lamp]; mined createdeco:green_brass_lamp |
| Green Copper Cage Lamp | `createdeco:green_copper_lamp` | recipe crafting_shaped×1 [createdeco:green_copper_lamp]; mined createdeco:green_copper_lamp |
| Green Industrial Iron Cage Lamp | `createdeco:green_industrial_iron_lamp` | recipe crafting_shaped×1 [createdeco:green_industrial_iron_lamp]; mined createdeco:green_industrial_iron_lamp |
| Green Iron Cage Lamp | `createdeco:green_iron_lamp` | recipe crafting_shaped×1 [createdeco:green_iron_lamp]; mined createdeco:green_iron_lamp |
| Green Placard | `createdeco:green_placard` | recipe crafting_shapeless×2 [minecraft:green_placard (+1)]; mined createdeco:green_placard |
| Green Shipping Container | `createdeco:green_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:green_shipping_container (+1)]; mined createdeco:green_ship... |
| Green Zinc Cage Lamp | `createdeco:green_zinc_lamp` | recipe crafting_shaped×1 [createdeco:green_zinc_lamp]; mined createdeco:green_zinc_lamp |
| Industrial Iron Bars | `createdeco:industrial_iron_bars` | recipe crafting_shaped×1, stonecutting×1 [minecraft:industrial_iron_bars (+1)]; mined createdeco:industrial_iron_bars |
| Industrial Iron Bars Overlay | `createdeco:industrial_iron_bars_overlay` | recipe crafting_shaped×1, stonecutting×1 [minecraft:industrial_iron_bars_overlay (+1)]; mined createdeco:industrial_i... |
| Industrial Iron Catwalk | `createdeco:industrial_iron_catwalk` | recipe crafting_shaped×1, stonecutting×1 [minecraft:industrial_iron_catwalk_crafting (+1)]; mined createdeco:industri... |
| Industrial Iron Catwalk Railing | `createdeco:industrial_iron_catwalk_railing` | recipe crafting_shaped×1, stonecutting×1 [minecraft:industrial_iron_catwalk_railing_crafting (+1)]; mined createdeco:... |
| Industrial Iron Catwalk Stairs | `createdeco:industrial_iron_catwalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:industrial_iron_catwalk_stairs (+1)]; mined createdeco:industria... |
| Industrial Iron Coin | `createdeco:industrial_iron_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:industrial_iron_coin (+1)]; mined createdeco:industrial_ir... |
| Industrial Iron Coin Stack | `createdeco:industrial_iron_coinstack` | recipe crafting_shapeless×1 [createdeco:industrial_iron_coinstack] |
| Industrial Iron Door | `createdeco:industrial_iron_door` | recipe crafting_shaped×1 [createdeco:industrial_iron_door]; mined createdeco:industrial_iron_door |
| Industrial Iron Train Hull | `createdeco:industrial_iron_hull` | recipe crafting_shaped×1, stonecutting×1 [createdeco:industrial_iron_hull (+1)]; mined createdeco:industrial_iron_hull |
| Industrial Iron Ingot | `createdeco:industrial_iron_ingot` | recipe crafting_shaped×1, crafting_shapeless×1 [createdeco:industrial_iron_ingot (+1)] |
| Industrial Iron Ladder | `createdeco:industrial_iron_ladder` | recipe stonecutting×1 [minecraft:industrial_iron_ladder_from_stonecutting]; mined createdeco:industrial_iron_ladder |
| Industrial Iron Mesh Fence | `createdeco:industrial_iron_mesh_fence` | recipe crafting_shaped×1, stonecutting×1 [createdeco:industrial_iron_mesh_fence (+1)]; mined createdeco:industrial_ir... |
| Industrial Iron Nugget | `createdeco:industrial_iron_nugget` | recipe crafting_shapeless×1 [createdeco:industrial_iron_nugget_from_industrial_iron_ingot] |
| Industrial Iron Sheet | `createdeco:industrial_iron_sheet` | recipe create:pressing×1 [createdeco:pressing/industrial_iron_sheet] |
| Industrial Iron Sheet Metal | `createdeco:industrial_iron_sheet_metal` | recipe crafting_shaped×1 [createdeco:industrial_iron_sheet_metal]; mined createdeco:industrial_iron_sheet_metal |
| Industrial Iron Support | `createdeco:industrial_iron_support` | recipe crafting_shaped×1 [createdeco:industrial_iron_support]; mined createdeco:industrial_iron_catwalk_encased_glass... |
| Industrial Iron Support Wedge | `createdeco:industrial_iron_support_wedge` | recipe crafting_shaped×1, stonecutting×1 [createdeco:industrial_iron_support_wedge (+1)]; mined createdeco:industrial... |
| Industrial Iron Trapdoor | `createdeco:industrial_iron_trapdoor` | recipe crafting_shaped×1 [createdeco:industrial_iron_trapdoor]; mined createdeco:industrial_iron_trapdoor |
| Industrial Iron Window | `createdeco:industrial_iron_window` | recipe crafting_shaped×1 [createdeco:industrial_iron_window]; mined createdeco:industrial_iron_window |
| Industrial Iron Window Pane | `createdeco:industrial_iron_window_pane` | recipe crafting_shaped×1 [createdeco:industrial_iron_window_pane]; mined createdeco:industrial_iron_window_pane |
| Iron Bars Overlay | `createdeco:iron_bars_overlay` | recipe crafting_shaped×1, stonecutting×1 [minecraft:iron_bars_overlay (+1)]; mined createdeco:iron_bars_overlay |
| Iron Catwalk | `createdeco:iron_catwalk` | recipe crafting_shaped×1, stonecutting×1 [minecraft:iron_catwalk_crafting (+1)]; mined createdeco:iron_catwalk, creat... |
| Iron Catwalk Railing | `createdeco:iron_catwalk_railing` | recipe crafting_shaped×1, stonecutting×1 [minecraft:iron_catwalk_railing_crafting (+1)]; mined createdeco:iron_catwal... |
| Iron Catwalk Stairs | `createdeco:iron_catwalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:iron_catwalk_stairs (+1)]; mined createdeco:iron_catwalk_stairs |
| Iron Coin | `createdeco:iron_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:iron_coin (+1)]; mined createdeco:iron_coinstack |
| Iron Coin Stack | `createdeco:iron_coinstack` | recipe crafting_shapeless×1 [createdeco:iron_coinstack] |
| Iron Train Hull | `createdeco:iron_hull` | recipe crafting_shaped×1, stonecutting×1 [createdeco:iron_hull (+1)]; mined createdeco:iron_hull |
| Iron Ladder | `createdeco:iron_ladder` | recipe stonecutting×1 [minecraft:iron_ladder_from_stonecutting]; mined createdeco:iron_ladder |
| Iron Mesh Fence | `createdeco:iron_mesh_fence` | recipe crafting_shaped×1, stonecutting×1 [createdeco:iron_mesh_fence (+1)]; mined createdeco:iron_mesh_fence |
| Iron Sheet Metal | `createdeco:iron_sheet_metal` | recipe crafting_shaped×1 [createdeco:iron_sheet_metal]; mined createdeco:iron_sheet_metal |
| Iron Support | `createdeco:iron_support` | recipe crafting_shaped×1 [createdeco:iron_support]; mined createdeco:iron_catwalk_encased_glass_pipe, createdeco:iron... |
| Iron Support Wedge | `createdeco:iron_support_wedge` | recipe crafting_shaped×1, stonecutting×1 [createdeco:iron_support_wedge (+1)]; mined createdeco:iron_support_wedge |
| Iron Window | `createdeco:iron_window` | recipe crafting_shaped×1 [createdeco:iron_window]; mined createdeco:iron_window |
| Iron Window Pane | `createdeco:iron_window_pane` | recipe crafting_shaped×1 [createdeco:iron_window_pane]; mined createdeco:iron_window_pane |
| Light Blue Placard | `createdeco:light_blue_placard` | recipe crafting_shapeless×2 [minecraft:light_blue_placard (+1)]; mined createdeco:light_blue_placard |
| Light Blue Shipping Container | `createdeco:light_blue_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:light_blue_shipping_container (+1)]; mined createdeco:light... |
| Light Gray Placard | `createdeco:light_gray_placard` | recipe crafting_shapeless×2 [minecraft:light_gray_placard (+1)]; mined createdeco:light_gray_placard |
| Light Gray Shipping Container | `createdeco:light_gray_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:light_gray_shipping_container (+1)]; mined createdeco:light... |
| Lime Placard | `createdeco:lime_placard` | recipe crafting_shapeless×2 [minecraft:lime_placard (+1)]; mined createdeco:lime_placard |
| Lime Shipping Container | `createdeco:lime_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:lime_shipping_container (+1)]; mined createdeco:lime_shippi... |
| Locked Andesite Door | `createdeco:locked_andesite_door` | recipe crafting_shapeless×1 [createdeco:locked_andesite_door]; mined createdeco:locked_andesite_door |
| Locked Brass Door | `createdeco:locked_brass_door` | recipe crafting_shapeless×1 [createdeco:locked_brass_door]; mined createdeco:locked_brass_door |
| Locked Copper Door | `createdeco:locked_copper_door` | recipe crafting_shapeless×1 [createdeco:locked_copper_door]; mined createdeco:locked_copper_door |
| Locked Industrial Iron Door | `createdeco:locked_industrial_iron_door` | recipe crafting_shapeless×1 [createdeco:locked_industrial_iron_door]; mined createdeco:locked_industrial_iron_door |
| Locked Zinc Door | `createdeco:locked_zinc_door` | recipe crafting_shapeless×1 [createdeco:locked_zinc_door]; mined createdeco:locked_zinc_door |
| Long Blue Brick Slab | `createdeco:long_blue_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_blue_brick_slab (+9)]; mined createdeco:long_blue_brick_slab |
| Long Blue Brick Stairs | `createdeco:long_blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_blue_brick_stairs (+9)]; mined createdeco:long_blue_brick_s... |
| Long Blue Brick Wall | `createdeco:long_blue_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_blue_brick_wall (+9)]; mined createdeco:long_blue_brick_wall |
| Long Blue Bricks | `createdeco:long_blue_bricks` | recipe stonecutting×4 [createdeco:long_blue_bricks_from_blue_bricks_stonecutting (+3)]; mined createdeco:long_blue_br... |
| Long Dean Brick Slab | `createdeco:long_dean_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_dean_brick_slab (+9)]; mined createdeco:long_dean_brick_slab |
| Long Dean Brick Stairs | `createdeco:long_dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_dean_brick_stairs (+9)]; mined createdeco:long_dean_brick_s... |
| Long Dean Brick Wall | `createdeco:long_dean_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_dean_brick_wall (+9)]; mined createdeco:long_dean_brick_wall |
| Long Dean Bricks | `createdeco:long_dean_bricks` | recipe stonecutting×4 [createdeco:long_dean_bricks_from_corner_dean_bricks_stonecutting (+3)]; mined createdeco:long_... |
| Long Dusk Brick Slab | `createdeco:long_dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_dusk_brick_slab (+9)]; mined createdeco:long_dusk_brick_slab |
| Long Dusk Brick Stairs | `createdeco:long_dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_dusk_brick_stairs (+9)]; mined createdeco:long_dusk_brick_s... |
| Long Dusk Brick Wall | `createdeco:long_dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_dusk_brick_wall (+9)]; mined createdeco:long_dusk_brick_wall |
| Long Dusk Bricks | `createdeco:long_dusk_bricks` | recipe stonecutting×4 [createdeco:long_dusk_bricks_from_corner_dusk_bricks_stonecutting (+3)]; mined createdeco:long_... |
| Long Pearl Brick Slab | `createdeco:long_pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_pearl_brick_slab (+9)]; mined createdeco:long_pearl_brick_slab |
| Long Pearl Brick Stairs | `createdeco:long_pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_pearl_brick_stairs (+9)]; mined createdeco:long_pearl_brick... |
| Long Pearl Brick Wall | `createdeco:long_pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_pearl_brick_wall (+9)]; mined createdeco:long_pearl_brick_wall |
| Long Pearl Bricks | `createdeco:long_pearl_bricks` | recipe stonecutting×4 [createdeco:long_pearl_bricks_from_corner_pearl_bricks_stonecutting (+3)]; mined createdeco:lon... |
| Long Red Brick Slab | `createdeco:long_red_brick_slab` | recipe crafting_shaped×1, stonecutting×8 [createdeco:long_red_brick_slab (+8)]; mined createdeco:long_red_brick_slab |
| Long Red Brick Stairs | `createdeco:long_red_brick_stairs` | recipe crafting_shaped×1, stonecutting×8 [createdeco:long_red_brick_stairs (+8)]; mined createdeco:long_red_brick_stairs |
| Long Red Brick Wall | `createdeco:long_red_brick_wall` | recipe crafting_shaped×1, stonecutting×8 [createdeco:long_red_brick_wall (+8)]; mined createdeco:long_red_brick_wall |
| Long Red Bricks | `createdeco:long_red_bricks` | recipe stonecutting×4 [createdeco:long_red_bricks_from_bricks_stonecutting (+3)]; mined createdeco:long_red_bricks |
| Long Scarlet Brick Slab | `createdeco:long_scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_scarlet_brick_slab (+9)]; mined createdeco:long_scarlet_bri... |
| Long Scarlet Brick Stairs | `createdeco:long_scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_scarlet_brick_stairs (+9)]; mined createdeco:long_scarlet_b... |
| Long Scarlet Brick Wall | `createdeco:long_scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_scarlet_brick_wall (+9)]; mined createdeco:long_scarlet_bri... |
| Long Scarlet Bricks | `createdeco:long_scarlet_bricks` | recipe stonecutting×4 [createdeco:long_scarlet_bricks_from_corner_scarlet_bricks_stonecutting (+3)]; mined createdeco... |
| Long Umber Brick Slab | `createdeco:long_umber_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_umber_brick_slab (+9)]; mined createdeco:long_umber_brick_slab |
| Long Umber Brick Stairs | `createdeco:long_umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_umber_brick_stairs (+9)]; mined createdeco:long_umber_brick... |
| Long Umber Brick Wall | `createdeco:long_umber_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_umber_brick_wall (+9)]; mined createdeco:long_umber_brick_wall |
| Long Umber Bricks | `createdeco:long_umber_bricks` | recipe stonecutting×4 [createdeco:long_umber_bricks_from_corner_umber_bricks_stonecutting (+3)]; mined createdeco:lon... |
| Long Verdant Brick Slab | `createdeco:long_verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_verdant_brick_slab (+9)]; mined createdeco:long_verdant_bri... |
| Long Verdant Brick Stairs | `createdeco:long_verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_verdant_brick_stairs (+9)]; mined createdeco:long_verdant_b... |
| Long Verdant Brick Wall | `createdeco:long_verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:long_verdant_brick_wall (+9)]; mined createdeco:long_verdant_bri... |
| Long Verdant Bricks | `createdeco:long_verdant_bricks` | recipe stonecutting×4 [createdeco:long_verdant_bricks_from_corner_verdant_bricks_stonecutting (+3)]; mined createdeco... |
| Magenta Placard | `createdeco:magenta_placard` | recipe crafting_shapeless×2 [minecraft:magenta_placard (+1)]; mined createdeco:magenta_placard |
| Magenta Shipping Container | `createdeco:magenta_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:magenta_shipping_container (+1)]; mined createdeco:magenta_... |
| Mossy Blue Brick Slab | `createdeco:mossy_blue_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_blue_brick_slab (+1)]; mined createdeco:mossy_blue_brick_slab |
| Mossy Blue Brick Stairs | `createdeco:mossy_blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_blue_brick_stairs (+1)]; mined createdeco:mossy_blue_brick... |
| Mossy Blue Brick Wall | `createdeco:mossy_blue_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_blue_brick_wall (+1)]; mined createdeco:mossy_blue_brick_wall |
| Mossy Blue Bricks | `createdeco:mossy_blue_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_blue_bricks_from_moss_block (+1)]; mined createdeco:mossy_blue_bricks |
| Mossy Dean Brick Slab | `createdeco:mossy_dean_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_dean_brick_slab (+1)]; mined createdeco:mossy_dean_brick_slab |
| Mossy Dean Brick Stairs | `createdeco:mossy_dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_dean_brick_stairs (+1)]; mined createdeco:mossy_dean_brick... |
| Mossy Dean Brick Wall | `createdeco:mossy_dean_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_dean_brick_wall (+1)]; mined createdeco:mossy_dean_brick_wall |
| Mossy Dean Bricks | `createdeco:mossy_dean_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_dean_bricks_from_moss_block (+1)]; mined createdeco:mossy_dean_bricks |
| Mossy Dusk Brick Slab | `createdeco:mossy_dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_dusk_brick_slab (+1)]; mined createdeco:mossy_dusk_brick_slab |
| Mossy Dusk Brick Stairs | `createdeco:mossy_dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_dusk_brick_stairs (+1)]; mined createdeco:mossy_dusk_brick... |
| Mossy Dusk Brick Wall | `createdeco:mossy_dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_dusk_brick_wall (+1)]; mined createdeco:mossy_dusk_brick_wall |
| Mossy Dusk Bricks | `createdeco:mossy_dusk_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_dusk_bricks_from_moss_block (+1)]; mined createdeco:mossy_dusk_bricks |
| Mossy Pearl Brick Slab | `createdeco:mossy_pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_pearl_brick_slab (+1)]; mined createdeco:mossy_pearl_brick... |
| Mossy Pearl Brick Stairs | `createdeco:mossy_pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_pearl_brick_stairs (+1)]; mined createdeco:mossy_pearl_bri... |
| Mossy Pearl Brick Wall | `createdeco:mossy_pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_pearl_brick_wall (+1)]; mined createdeco:mossy_pearl_brick... |
| Mossy Pearl Bricks | `createdeco:mossy_pearl_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_pearl_bricks_from_moss_block (+1)]; mined createdeco:mossy_pearl_bricks |
| Mossy Red Brick Slab | `createdeco:mossy_red_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_red_brick_slab (+1)]; mined createdeco:mossy_red_brick_slab |
| Mossy Red Brick Stairs | `createdeco:mossy_red_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_red_brick_stairs (+1)]; mined createdeco:mossy_red_brick_s... |
| Mossy Red Brick Wall | `createdeco:mossy_red_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_red_brick_wall (+1)]; mined createdeco:mossy_red_brick_wall |
| Mossy Red Bricks | `createdeco:mossy_red_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_red_bricks_from_moss_block (+1)]; mined createdeco:mossy_red_bricks |
| Mossy Scarlet Brick Slab | `createdeco:mossy_scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_scarlet_brick_slab (+1)]; mined createdeco:mossy_scarlet_b... |
| Mossy Scarlet Brick Stairs | `createdeco:mossy_scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_scarlet_brick_stairs (+1)]; mined createdeco:mossy_scarlet... |
| Mossy Scarlet Brick Wall | `createdeco:mossy_scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_scarlet_brick_wall (+1)]; mined createdeco:mossy_scarlet_b... |
| Mossy Scarlet Bricks | `createdeco:mossy_scarlet_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_scarlet_bricks_from_moss_block (+1)]; mined createdeco:mossy_scarlet_bricks |
| Mossy Umber Brick Slab | `createdeco:mossy_umber_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_umber_brick_slab (+1)]; mined createdeco:mossy_umber_brick... |
| Mossy Umber Brick Stairs | `createdeco:mossy_umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_umber_brick_stairs (+1)]; mined createdeco:mossy_umber_bri... |
| Mossy Umber Brick Wall | `createdeco:mossy_umber_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_umber_brick_wall (+1)]; mined createdeco:mossy_umber_brick... |
| Mossy Umber Bricks | `createdeco:mossy_umber_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_umber_bricks_from_moss_block (+1)]; mined createdeco:mossy_umber_bricks |
| Mossy Verdant Brick Slab | `createdeco:mossy_verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_verdant_brick_slab (+1)]; mined createdeco:mossy_verdant_b... |
| Mossy Verdant Brick Stairs | `createdeco:mossy_verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_verdant_brick_stairs (+1)]; mined createdeco:mossy_verdant... |
| Mossy Verdant Brick Wall | `createdeco:mossy_verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [createdeco:mossy_verdant_brick_wall (+1)]; mined createdeco:mossy_verdant_b... |
| Mossy Verdant Bricks | `createdeco:mossy_verdant_bricks` | recipe crafting_shapeless×2 [minecraft:mossy_verdant_bricks_from_moss_block (+1)]; mined createdeco:mossy_verdant_bricks |
| Netherite Coin | `createdeco:netherite_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:netherite_coin (+1)]; mined createdeco:netherite_coinstack |
| Netherite Coin Stack | `createdeco:netherite_coinstack` | recipe crafting_shapeless×1 [createdeco:netherite_coinstack] |
| Netherite Nugget | `createdeco:netherite_nugget` | recipe crafting_shapeless×1 [createdeco:netherite_nugget_from_netherite_ingot] |
| Orange Placard | `createdeco:orange_placard` | recipe crafting_shapeless×2 [minecraft:orange_placard (+1)]; mined createdeco:orange_placard |
| Orange Shipping Container | `createdeco:orange_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:orange_shipping_container (+1)]; mined createdeco:orange_sh... |
| Pearl Brick Slab | `createdeco:pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:pearl_brick_slab (+9)]; mined createdeco:pearl_brick_slab |
| Pearl Brick Stairs | `createdeco:pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:pearl_brick_stairs (+9)]; mined createdeco:pearl_brick_stairs |
| Pearl Brick Wall | `createdeco:pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:pearl_brick_wall (+9)]; mined createdeco:pearl_brick_wall |
| Pearl Bricks | `createdeco:pearl_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:pearl_bricks (+4)]; mined createdeco:pearl_bricks |
| Pink Placard | `createdeco:pink_placard` | recipe crafting_shapeless×2 [minecraft:pink_placard (+1)]; mined createdeco:pink_placard |
| Pink Shipping Container | `createdeco:pink_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:pink_shipping_container (+1)]; mined createdeco:pink_shippi... |
| Purple Placard | `createdeco:purple_placard` | recipe crafting_shapeless×2 [minecraft:purple_placard (+1)]; mined createdeco:purple_placard |
| Purple Shipping Container | `createdeco:purple_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:purple_shipping_container (+1)]; mined createdeco:purple_sh... |
| Red Andesite Cage Lamp | `createdeco:red_andesite_lamp` | recipe crafting_shaped×1 [createdeco:red_andesite_lamp]; mined createdeco:red_andesite_lamp |
| Red Brass Cage Lamp | `createdeco:red_brass_lamp` | recipe crafting_shaped×1 [createdeco:red_brass_lamp]; mined createdeco:red_brass_lamp |
| Red Copper Cage Lamp | `createdeco:red_copper_lamp` | recipe crafting_shaped×1 [createdeco:red_copper_lamp]; mined createdeco:red_copper_lamp |
| Red Industrial Iron Cage Lamp | `createdeco:red_industrial_iron_lamp` | recipe crafting_shaped×1 [createdeco:red_industrial_iron_lamp]; mined createdeco:red_industrial_iron_lamp |
| Red Iron Cage Lamp | `createdeco:red_iron_lamp` | recipe crafting_shaped×1 [createdeco:red_iron_lamp]; mined createdeco:red_iron_lamp |
| Red Placard | `createdeco:red_placard` | recipe crafting_shapeless×2 [minecraft:red_placard (+1)]; mined createdeco:red_placard |
| Red Shipping Container | `createdeco:red_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:red_shipping_container (+1)]; mined createdeco:red_shipping... |
| Red Zinc Cage Lamp | `createdeco:red_zinc_lamp` | recipe crafting_shaped×1 [createdeco:red_zinc_lamp]; mined createdeco:red_zinc_lamp |
| Scarlet Brick Slab | `createdeco:scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:scarlet_brick_slab (+9)]; mined createdeco:scarlet_brick_slab |
| Scarlet Brick Stairs | `createdeco:scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:scarlet_brick_stairs (+9)]; mined createdeco:scarlet_brick_stairs |
| Scarlet Brick Wall | `createdeco:scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:scarlet_brick_wall (+9)]; mined createdeco:scarlet_brick_wall |
| Scarlet Bricks | `createdeco:scarlet_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:scarlet_bricks (+4)]; mined createdeco:scarlet_bricks |
| Short Blue Brick Slab | `createdeco:short_blue_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_blue_brick_slab (+9)]; mined createdeco:short_blue_brick_slab |
| Short Blue Brick Stairs | `createdeco:short_blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_blue_brick_stairs (+9)]; mined createdeco:short_blue_brick... |
| Short Blue Brick Wall | `createdeco:short_blue_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_blue_brick_wall (+9)]; mined createdeco:short_blue_brick_wall |
| Short Blue Bricks | `createdeco:short_blue_bricks` | recipe stonecutting×4 [createdeco:short_blue_bricks_from_blue_bricks_stonecutting (+3)]; mined createdeco:short_blue_... |
| Short Dean Brick Slab | `createdeco:short_dean_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_dean_brick_slab (+9)]; mined createdeco:short_dean_brick_slab |
| Short Dean Brick Stairs | `createdeco:short_dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_dean_brick_stairs (+9)]; mined createdeco:short_dean_brick... |
| Short Dean Brick Wall | `createdeco:short_dean_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_dean_brick_wall (+9)]; mined createdeco:short_dean_brick_wall |
| Short Dean Bricks | `createdeco:short_dean_bricks` | recipe stonecutting×4 [createdeco:short_dean_bricks_from_corner_dean_bricks_stonecutting (+3)]; mined createdeco:shor... |
| Short Dusk Brick Slab | `createdeco:short_dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_dusk_brick_slab (+9)]; mined createdeco:short_dusk_brick_slab |
| Short Dusk Brick Stairs | `createdeco:short_dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_dusk_brick_stairs (+9)]; mined createdeco:short_dusk_brick... |
| Short Dusk Brick Wall | `createdeco:short_dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_dusk_brick_wall (+9)]; mined createdeco:short_dusk_brick_wall |
| Short Dusk Bricks | `createdeco:short_dusk_bricks` | recipe stonecutting×4 [createdeco:short_dusk_bricks_from_corner_dusk_bricks_stonecutting (+3)]; mined createdeco:shor... |
| Short Pearl Brick Slab | `createdeco:short_pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_pearl_brick_slab (+9)]; mined createdeco:short_pearl_brick... |
| Short Pearl Brick Stairs | `createdeco:short_pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_pearl_brick_stairs (+9)]; mined createdeco:short_pearl_bri... |
| Short Pearl Brick Wall | `createdeco:short_pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_pearl_brick_wall (+9)]; mined createdeco:short_pearl_brick... |
| Short Pearl Bricks | `createdeco:short_pearl_bricks` | recipe stonecutting×4 [createdeco:short_pearl_bricks_from_corner_pearl_bricks_stonecutting (+3)]; mined createdeco:sh... |
| Short Red Brick Slab | `createdeco:short_red_brick_slab` | recipe crafting_shaped×1, stonecutting×8 [createdeco:short_red_brick_slab (+8)]; mined createdeco:short_red_brick_slab |
| Short Red Brick Stairs | `createdeco:short_red_brick_stairs` | recipe crafting_shaped×1, stonecutting×8 [createdeco:short_red_brick_stairs (+8)]; mined createdeco:short_red_brick_s... |
| Short Red Brick Wall | `createdeco:short_red_brick_wall` | recipe crafting_shaped×1, stonecutting×8 [createdeco:short_red_brick_wall (+8)]; mined createdeco:short_red_brick_wall |
| Short Red Bricks | `createdeco:short_red_bricks` | recipe stonecutting×4 [createdeco:short_red_bricks_from_bricks_stonecutting (+3)]; mined createdeco:short_red_bricks |
| Short Scarlet Brick Slab | `createdeco:short_scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_scarlet_brick_slab (+9)]; mined createdeco:short_scarlet_b... |
| Short Scarlet Brick Stairs | `createdeco:short_scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_scarlet_brick_stairs (+9)]; mined createdeco:short_scarlet... |
| Short Scarlet Brick Wall | `createdeco:short_scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_scarlet_brick_wall (+9)]; mined createdeco:short_scarlet_b... |
| Short Scarlet Bricks | `createdeco:short_scarlet_bricks` | recipe stonecutting×4 [createdeco:short_scarlet_bricks_from_corner_scarlet_bricks_stonecutting (+3)]; mined createdec... |
| Short Umber Brick Slab | `createdeco:short_umber_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_umber_brick_slab (+9)]; mined createdeco:short_umber_brick... |
| Short Umber Brick Stairs | `createdeco:short_umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_umber_brick_stairs (+9)]; mined createdeco:short_umber_bri... |
| Short Umber Brick Wall | `createdeco:short_umber_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_umber_brick_wall (+9)]; mined createdeco:short_umber_brick... |
| Short Umber Bricks | `createdeco:short_umber_bricks` | recipe stonecutting×4 [createdeco:short_umber_bricks_from_corner_umber_bricks_stonecutting (+3)]; mined createdeco:sh... |
| Short Verdant Brick Slab | `createdeco:short_verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_verdant_brick_slab (+9)]; mined createdeco:short_verdant_b... |
| Short Verdant Brick Stairs | `createdeco:short_verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_verdant_brick_stairs (+9)]; mined createdeco:short_verdant... |
| Short Verdant Brick Wall | `createdeco:short_verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:short_verdant_brick_wall (+9)]; mined createdeco:short_verdant_b... |
| Short Verdant Bricks | `createdeco:short_verdant_bricks` | recipe stonecutting×4 [createdeco:short_verdant_bricks_from_corner_verdant_bricks_stonecutting (+3)]; mined createdec... |
| Tiled Blue Brick Slab | `createdeco:tiled_blue_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_blue_brick_slab (+9)]; mined createdeco:tiled_blue_brick_slab |
| Tiled Blue Brick Stairs | `createdeco:tiled_blue_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_blue_brick_stairs (+9)]; mined createdeco:tiled_blue_brick... |
| Tiled Blue Brick Wall | `createdeco:tiled_blue_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_blue_brick_wall (+9)]; mined createdeco:tiled_blue_brick_wall |
| Tiled Blue Bricks | `createdeco:tiled_blue_bricks` | recipe stonecutting×4 [createdeco:tiled_blue_bricks_from_blue_bricks_stonecutting (+3)]; mined createdeco:tiled_blue_... |
| Tiled Dean Brick Slab | `createdeco:tiled_dean_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_dean_brick_slab (+9)]; mined createdeco:tiled_dean_brick_slab |
| Tiled Dean Brick Stairs | `createdeco:tiled_dean_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_dean_brick_stairs (+9)]; mined createdeco:tiled_dean_brick... |
| Tiled Dean Brick Wall | `createdeco:tiled_dean_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_dean_brick_wall (+9)]; mined createdeco:tiled_dean_brick_wall |
| Tiled Dean Bricks | `createdeco:tiled_dean_bricks` | recipe stonecutting×4 [createdeco:tiled_dean_bricks_from_corner_dean_bricks_stonecutting (+3)]; mined createdeco:tile... |
| Tiled Dusk Brick Slab | `createdeco:tiled_dusk_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_dusk_brick_slab (+9)]; mined createdeco:tiled_dusk_brick_slab |
| Tiled Dusk Brick Stairs | `createdeco:tiled_dusk_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_dusk_brick_stairs (+9)]; mined createdeco:tiled_dusk_brick... |
| Tiled Dusk Brick Wall | `createdeco:tiled_dusk_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_dusk_brick_wall (+9)]; mined createdeco:tiled_dusk_brick_wall |
| Tiled Dusk Bricks | `createdeco:tiled_dusk_bricks` | recipe stonecutting×4 [createdeco:tiled_dusk_bricks_from_corner_dusk_bricks_stonecutting (+3)]; mined createdeco:tile... |
| Tiled Pearl Brick Slab | `createdeco:tiled_pearl_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_pearl_brick_slab (+9)]; mined createdeco:tiled_pearl_brick... |
| Tiled Pearl Brick Stairs | `createdeco:tiled_pearl_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_pearl_brick_stairs (+9)]; mined createdeco:tiled_pearl_bri... |
| Tiled Pearl Brick Wall | `createdeco:tiled_pearl_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_pearl_brick_wall (+9)]; mined createdeco:tiled_pearl_brick... |
| Tiled Pearl Bricks | `createdeco:tiled_pearl_bricks` | recipe stonecutting×4 [createdeco:tiled_pearl_bricks_from_corner_pearl_bricks_stonecutting (+3)]; mined createdeco:ti... |
| Tiled Red Brick Slab | `createdeco:tiled_red_brick_slab` | recipe crafting_shaped×1, stonecutting×8 [createdeco:tiled_red_brick_slab (+8)]; mined createdeco:tiled_red_brick_slab |
| Tiled Red Brick Stairs | `createdeco:tiled_red_brick_stairs` | recipe crafting_shaped×1, stonecutting×8 [createdeco:tiled_red_brick_stairs (+8)]; mined createdeco:tiled_red_brick_s... |
| Tiled Red Brick Wall | `createdeco:tiled_red_brick_wall` | recipe crafting_shaped×1, stonecutting×8 [createdeco:tiled_red_brick_wall (+8)]; mined createdeco:tiled_red_brick_wall |
| Tiled Red Bricks | `createdeco:tiled_red_bricks` | recipe stonecutting×4 [createdeco:tiled_red_bricks_from_bricks_stonecutting (+3)]; mined createdeco:tiled_red_bricks |
| Tiled Scarlet Brick Slab | `createdeco:tiled_scarlet_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_scarlet_brick_slab (+9)]; mined createdeco:tiled_scarlet_b... |
| Tiled Scarlet Brick Stairs | `createdeco:tiled_scarlet_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_scarlet_brick_stairs (+9)]; mined createdeco:tiled_scarlet... |
| Tiled Scarlet Brick Wall | `createdeco:tiled_scarlet_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_scarlet_brick_wall (+9)]; mined createdeco:tiled_scarlet_b... |
| Tiled Scarlet Bricks | `createdeco:tiled_scarlet_bricks` | recipe stonecutting×4 [createdeco:tiled_scarlet_bricks_from_corner_scarlet_bricks_stonecutting (+3)]; mined createdec... |
| Tiled Umber Brick Slab | `createdeco:tiled_umber_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_umber_brick_slab (+9)]; mined createdeco:tiled_umber_brick... |
| Tiled Umber Brick Stairs | `createdeco:tiled_umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_umber_brick_stairs (+9)]; mined createdeco:tiled_umber_bri... |
| Tiled Umber Brick Wall | `createdeco:tiled_umber_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_umber_brick_wall (+9)]; mined createdeco:tiled_umber_brick... |
| Tiled Umber Bricks | `createdeco:tiled_umber_bricks` | recipe stonecutting×4 [createdeco:tiled_umber_bricks_from_corner_umber_bricks_stonecutting (+3)]; mined createdeco:ti... |
| Tiled Verdant Brick Slab | `createdeco:tiled_verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_verdant_brick_slab (+9)]; mined createdeco:tiled_verdant_b... |
| Tiled Verdant Brick Stairs | `createdeco:tiled_verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_verdant_brick_stairs (+9)]; mined createdeco:tiled_verdant... |
| Tiled Verdant Brick Wall | `createdeco:tiled_verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:tiled_verdant_brick_wall (+9)]; mined createdeco:tiled_verdant_b... |
| Tiled Verdant Bricks | `createdeco:tiled_verdant_bricks` | recipe stonecutting×4 [createdeco:tiled_verdant_bricks_from_corner_verdant_bricks_stonecutting (+3)]; mined createdec... |
| Umber Brick Slab | `createdeco:umber_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:umber_brick_slab (+9)]; mined createdeco:umber_brick_slab |
| Umber Brick Stairs | `createdeco:umber_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:umber_brick_stairs (+9)]; mined createdeco:umber_brick_stairs |
| Umber Brick Wall | `createdeco:umber_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:umber_brick_wall (+9)]; mined createdeco:umber_brick_wall |
| Umber Bricks | `createdeco:umber_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:umber_bricks (+4)]; mined createdeco:umber_bricks |
| Verdant Brick Slab | `createdeco:verdant_brick_slab` | recipe crafting_shaped×1, stonecutting×9 [createdeco:verdant_brick_slab (+9)]; mined createdeco:verdant_brick_slab |
| Verdant Brick Stairs | `createdeco:verdant_brick_stairs` | recipe crafting_shaped×1, stonecutting×9 [createdeco:verdant_brick_stairs (+9)]; mined createdeco:verdant_brick_stairs |
| Verdant Brick Wall | `createdeco:verdant_brick_wall` | recipe crafting_shaped×1, stonecutting×9 [createdeco:verdant_brick_wall (+9)]; mined createdeco:verdant_brick_wall |
| Verdant Bricks | `createdeco:verdant_bricks` | recipe crafting_shaped×1, stonecutting×4 [createdeco:verdant_bricks (+4)]; mined createdeco:verdant_bricks |
| White Shipping Container | `createdeco:white_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:white_shipping_container (+1)]; mined createdeco:white_ship... |
| Yellow Andesite Cage Lamp | `createdeco:yellow_andesite_lamp` | recipe crafting_shaped×1 [createdeco:yellow_andesite_lamp]; mined createdeco:yellow_andesite_lamp |
| Yellow Brass Cage Lamp | `createdeco:yellow_brass_lamp` | recipe crafting_shaped×1 [createdeco:yellow_brass_lamp]; mined createdeco:yellow_brass_lamp |
| Yellow Copper Cage Lamp | `createdeco:yellow_copper_lamp` | recipe crafting_shaped×1 [createdeco:yellow_copper_lamp]; mined createdeco:yellow_copper_lamp |
| Yellow Industrial Iron Cage Lamp | `createdeco:yellow_industrial_iron_lamp` | recipe crafting_shaped×1 [createdeco:yellow_industrial_iron_lamp]; mined createdeco:yellow_industrial_iron_lamp |
| Yellow Iron Cage Lamp | `createdeco:yellow_iron_lamp` | recipe crafting_shaped×1 [createdeco:yellow_iron_lamp]; mined createdeco:yellow_iron_lamp |
| Yellow Placard | `createdeco:yellow_placard` | recipe crafting_shapeless×2 [minecraft:yellow_placard (+1)]; mined createdeco:yellow_placard |
| Yellow Shipping Container | `createdeco:yellow_shipping_container` | recipe crafting_shaped×1, crafting_shapeless×1 [minecraft:yellow_shipping_container (+1)]; mined createdeco:yellow_sh... |
| Yellow Zinc Cage Lamp | `createdeco:yellow_zinc_lamp` | recipe crafting_shaped×1 [createdeco:yellow_zinc_lamp]; mined createdeco:yellow_zinc_lamp |
| Zinc Bars | `createdeco:zinc_bars` | recipe crafting_shaped×1, stonecutting×1 [minecraft:zinc_bars (+1)]; mined createdeco:zinc_bars |
| Zinc Bars Overlay | `createdeco:zinc_bars_overlay` | recipe crafting_shaped×1, stonecutting×1 [minecraft:zinc_bars_overlay (+1)]; mined createdeco:zinc_bars_overlay |
| Zinc Catwalk | `createdeco:zinc_catwalk` | recipe crafting_shaped×1, stonecutting×1 [minecraft:zinc_catwalk_crafting (+1)]; mined createdeco:zinc_catwalk, creat... |
| Zinc Catwalk Railing | `createdeco:zinc_catwalk_railing` | recipe crafting_shaped×1, stonecutting×1 [minecraft:zinc_catwalk_railing_crafting (+1)]; mined createdeco:zinc_catwal... |
| Zinc Catwalk Stairs | `createdeco:zinc_catwalk_stairs` | recipe crafting_shaped×1, stonecutting×1 [createdeco:zinc_catwalk_stairs (+1)]; mined createdeco:zinc_catwalk_stairs |
| Zinc Coin | `createdeco:zinc_coin` | recipe crafting_shapeless×1, create:pressing×1 [createdeco:pressing/coins/zinc_coin (+1)]; mined createdeco:zinc_coin... |
| Zinc Coin Stack | `createdeco:zinc_coinstack` | recipe crafting_shapeless×1 [createdeco:zinc_coinstack] |
| Zinc Door | `createdeco:zinc_door` | recipe crafting_shaped×1 [createdeco:zinc_door]; mined createdeco:zinc_door |
| Zinc Train Hull | `createdeco:zinc_hull` | recipe crafting_shaped×1, stonecutting×1 [createdeco:zinc_hull (+1)]; mined createdeco:zinc_hull |
| Zinc Ladder | `createdeco:zinc_ladder` | recipe stonecutting×1 [minecraft:zinc_ladder_from_stonecutting]; mined createdeco:zinc_ladder |
| Zinc Mesh Fence | `createdeco:zinc_mesh_fence` | recipe crafting_shaped×1, stonecutting×1 [createdeco:zinc_mesh_fence (+1)]; mined createdeco:zinc_mesh_fence |
| Zinc Sheet | `createdeco:zinc_sheet` | — |
| Zinc Sheet Metal | `createdeco:zinc_sheet_metal` | recipe crafting_shaped×1 [createdeco:zinc_sheet_metal]; mined createdeco:zinc_sheet_metal |
| Zinc Support | `createdeco:zinc_support` | recipe crafting_shaped×1 [createdeco:zinc_support]; mined createdeco:zinc_catwalk_encased_glass_pipe, createdeco:zinc... |
| Zinc Support Wedge | `createdeco:zinc_support_wedge` | recipe crafting_shaped×1, stonecutting×1 [createdeco:zinc_support_wedge (+1)]; mined createdeco:zinc_support_wedge |
| Zinc Trapdoor | `createdeco:zinc_trapdoor` | recipe crafting_shaped×1 [createdeco:zinc_trapdoor]; mined createdeco:zinc_trapdoor |
| Zinc Window | `createdeco:zinc_window` | recipe crafting_shaped×1 [createdeco:zinc_window]; mined createdeco:zinc_window |
| Zinc Window Pane | `createdeco:zinc_window_pane` | recipe crafting_shaped×1 [createdeco:zinc_window_pane]; mined createdeco:zinc_window_pane |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.268,)`, `minecraft` `[1.21.1]`, and `create` `[6.0.7,6.1.0)` (`AFTER`, [create](create.md)). No access transformer and no nested JarJar libraries.
- **Mixins:** `createdeco-common.mixins.json` (`1` common: `FluidPipeBlockMixin`); `createdeco.mixins.json` is empty (`0` mixins).

## Integrations

- **Required dependency:** [create](create.md).

## Evidence

- `pack/mods/create-deco.pw.toml` (`createdeco-2.2.0.jar`, sha1 `b03b4726b3348bcb2c70e9ef5d0a4661b065d895`, `side = "both"`).
- `pack/global_packs/required_data/lead-leylines-load-fixes/data/createdeco/recipe/placard.json`.
- `META-INF/neoforge.mods.toml`, `createdeco.mixins.json`, `createdeco-common.mixins.json`.
- Runtime inventory: `docs/mods/reference/data/create-deco.tsv` (`30` blocks, `402` items, `1` empty-obtain).
- `docs/mods/content.md:27`, `docs/mods/load-fixes-inventory.md:368`.
