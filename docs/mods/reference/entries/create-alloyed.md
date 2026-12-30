+++
path = "mods/create-alloyed.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Alloyed

Create: Alloyed (`alloyed`, `alloyed-3.0.12+1.21.1-neoforge.jar`, `both` sides, MIT license, authors `cassiancc, asof, Bagels`) is a Create metal addon adding Bronze and Steel blocks, ingots, sheets, tools, encased kinetics, and decorative pieces (`85` item rows, `17` empty-obtain).

## In this pack

- **Build:** `alloyed-3.0.12+1.21.1-neoforge.jar` (`side = "both"`, `pack/mods/create-alloyed.pw.toml`).
- **Existing docs:** Matches `docs/mods/rules.md:31` and `docs/mods/deferred.md:90` (chosen Create metal addon instead of Create: Copper & Zinc).
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `alloyed.toml` (`integratedForges = false`, leaving the built-in Forge progression datapack disabled).

## Items and gear

All `85` items from `docs/mods/reference/data/create-alloyed.tsv`. The **`17` empty-obtain rows** break down as:
- `9` bronze/steel base items (`bronze_block`, `bronze_ingot`, `bronze_nugget`, `bronze_sheet`, `waxed_bronze_block`, `steel_block`, `steel_ingot`, `steel_nugget`, `steel_sheet`) unified/replaced at runtime.
- `6` in-world encased kinetics (`bronze_encased_cogwheel`, `bronze_encased_large_cogwheel`, `bronze_encased_shaft`, `steel_encased_cogwheel`, `steel_encased_large_cogwheel`, `steel_encased_shaft`), applied in-world by right-clicking kinetics with casings.
- `2` forging-recipe items (`alloyed:steel_nautilus_armor`, `alloyed:steel_spear`), whose `data/alloyed/recipe/forging/` recipes do not resolve in the final runtime data.

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Bronze Bell | `alloyed:bronze_bell` | recipe crafting_shaped×1 [alloyed:crafting/bronze_bell]; mined alloyed:bronze_bell |
| Block of Bronze | `alloyed:bronze_block` | — |
| Bronze Casing | `alloyed:bronze_casing` | recipe create:item_application×2 [alloyed:item_application/bronze_casing_from_log (+1)]; mined alloyed:bronze_casing |
| Bronze Encased Cogwheel | `alloyed:bronze_encased_cogwheel` | — |
| Bronze Encased Large Cogwheel | `alloyed:bronze_encased_large_cogwheel` | — |
| Bronze Encased Shaft | `alloyed:bronze_encased_shaft` | — |
| Bronze Ingot | `alloyed:bronze_ingot` | — |
| Bronze Nugget | `alloyed:bronze_nugget` | — |
| Bronze Pillar | `alloyed:bronze_pillar` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:crafting/bronze/bronze_pillar (+4)]; mined alloyed:bronze_pillar |
| Bronze Sheet | `alloyed:bronze_sheet` | — |
| Cut Bronze | `alloyed:cut_bronze` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×1 [alloyed:crafting/bronze/cut_bronze (+3)]; mined alloyed:cut_bronze |
| Cut Bronze Slab | `alloyed:cut_bronze_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:crafting/bronze/cut_bronze_slab (+4)]; mined alloyed:cut_bronze_slab |
| Cut Bronze Stairs | `alloyed:cut_bronze_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:crafting/bronze/cut_bronze_stairs (+4)]; mined alloyed:cut_bronze_stairs |
| Cut Exposed Bronze | `alloyed:cut_exposed_bronze` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×1 [alloyed:crafting/bronze/cut_exposed_bronze (+3)]; mined alloyed:cut_exposed_bronze |
| Cut Exposed Bronze Slab | `alloyed:cut_exposed_bronze_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:cut_exposed_bronze_slab (+4)]; mined alloyed:cut_exposed_bronze_slab |
| Cut Exposed Bronze Stairs | `alloyed:cut_exposed_bronze_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:cut_exposed_bronze_stairs (+4)]; mined alloyed:cut_exposed_bronze_stairs |
| Cut Oxidized Bronze | `alloyed:cut_oxidized_bronze` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [alloyed:crafting/bronze/cut_oxidized_bronze (+2)]; mined alloyed:cut_oxidized_bronze |
| Cut Oxidized Bronze Slab | `alloyed:cut_oxidized_bronze_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×2 [alloyed:cut_oxidized_bronze_slab (+3)]; mined alloyed:cut_oxidized_bronze_slab |
| Cut Oxidized Bronze Stairs | `alloyed:cut_oxidized_bronze_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×2 [alloyed:cut_oxidized_bronze_stairs (+3)]; mined alloyed:cut_oxidized_bronze_stairs |
| Cut Weathered Bronze | `alloyed:cut_weathered_bronze` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×1 [alloyed:crafting/bronze/cut_weathered_bronze (+3)]; mined alloyed:cut_weathered_bronze |
| Cut Weathered Bronze Slab | `alloyed:cut_weathered_bronze_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:cut_weathered_bronze_slab (+4)]; mined alloyed:cut_weathered_bronze_slab |
| Cut Weathered Bronze Stairs | `alloyed:cut_weathered_bronze_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:cut_weathered_bronze_stairs (+4)]; mined alloyed:cut_weathered_bronze_stairs |
| Exposed Bronze | `alloyed:exposed_bronze_block` | mined alloyed:exposed_bronze_block |
| Bronze Exposed Pillar | `alloyed:exposed_bronze_pillar` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:crafting/bronze/exposed_bronze_pillar (+4)]; mined alloyed:exposed_bronze_pillar |
| Alloy Forge | `alloyed:forge` | recipe crafting_shaped×1 [alloyed:crafting/forge]; mined alloyed:forge |
| Locked Steel Door | `alloyed:locked_steel_door` | recipe crafting_shapeless×1 [alloyed:crafting/locked_steel_door]; mined alloyed:locked_steel_door |
| Oxidized Bronze | `alloyed:oxidized_bronze_block` | mined alloyed:oxidized_bronze_block |
| Bronze Oxidized Pillar | `alloyed:oxidized_bronze_pillar` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×2 [alloyed:crafting/bronze/oxidized_bronze_pillar (+3)]; mined alloyed:oxidized_bronze_pillar |
| Steel Axe | `alloyed:steel_axe` | durability 1000, attack_damage +8 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_axe (+1)] |
| Steel Bars | `alloyed:steel_bars` | recipe crafting_shaped×1 [alloyed:crafting/steel_bars]; mined alloyed:steel_bars |
| Block of Steel | `alloyed:steel_block` | — |
| Steel Boots | `alloyed:steel_boots` | durability 390, armor +3 feet, armor_toughness +1 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_boots (+1)] |
| Steel Casing | `alloyed:steel_casing` | recipe create:item_application×2 [alloyed:item_application/steel_casing_from_log (+1)]; mined alloyed:steel_casing |
| Steel Catwalk | `alloyed:steel_catwalk` | recipe crafting_shaped×1 [alloyed:crafting/steel_catwalk]; mined alloyed:steel_catwalk |
| Steel Catwalk Railing | `alloyed:steel_catwalk_railing` | mined alloyed:steel_catwalk_railing |
| Steel Catwalk Stairs | `alloyed:steel_catwalk_stairs` | recipe crafting_shaped×1 [alloyed:crafting/steel_catwalk_stairs]; mined alloyed:steel_catwalk_stairs |
| Steel Chestplate | `alloyed:steel_chestplate` | durability 480, armor +7 chest, armor_toughness +1 chest, knockback_resistance +0.1 chest, epicfight:stamina -1.5 chest, epicfight_poise:poise +28 chest; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_chestplate (+1)] |
| Steel Door | `alloyed:steel_door` | recipe crafting_shaped×1 [alloyed:crafting/steel_door]; mined alloyed:steel_door |
| Steel Encased Cogwheel | `alloyed:steel_encased_cogwheel` | — |
| Steel Encased Large Cogwheel | `alloyed:steel_encased_large_cogwheel` | — |
| Steel Encased Shaft | `alloyed:steel_encased_shaft` | — |
| Steel Fishing Rod | `alloyed:steel_fishing_rod` | durability 512; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/fishing_rod (+1)] |
| Steel Helmet | `alloyed:steel_helmet` | durability 330, armor +3 head, armor_toughness +1 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_helmet (+1)] |
| Steel Hoe | `alloyed:steel_hoe` | durability 1000, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_hoe (+1)] |
| Steel Horse Armor | `alloyed:steel_horse_armor` | armor +7 body, armor_toughness +1 body, knockback_resistance +0.1 body; recipe alloyed:forging_shaped×1 [alloyed:forging/steel_horse_armor] |
| Steel Ingot | `alloyed:steel_ingot` | — |
| Steel Knife | `alloyed:steel_knife` | durability 1000, attack_damage +3.5 mainhand, attack_speed -2 mainhand, epicfight_poise:poise_damage +75 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_knife (+1)] |
| Steel Ladder | `alloyed:steel_ladder` | recipe stonecutting×1 [alloyed:steel_ladder_from_plates_steel_stonecutting]; mined alloyed:steel_ladder |
| Steel Leggings | `alloyed:steel_leggings` | durability 450, armor +5 legs, armor_toughness +1 legs, knockback_resistance +0.1 legs, epicfight:stamina -1.5 legs, epicfight_poise:poise +20 legs; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_leggings (+1)] |
| Steel Mesh Fence | `alloyed:steel_mesh_fence` | recipe crafting_shaped×1 [alloyed:crafting/steel_mesh_fence]; mined alloyed:steel_mesh_fence |
| Steel Nautilus Armor | `alloyed:steel_nautilus_armor` | — |
| Steel Nugget | `alloyed:steel_nugget` | — |
| Steel Pickaxe | `alloyed:steel_pickaxe` | durability 1000, attack_damage +4 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_pickaxe (+1)] |
| Steel Scaffolding | `alloyed:steel_scaffolding` | recipe stonecutting×1 [alloyed:steel_scaffolding_from_ingots_steel_stonecutting]; mined alloyed:steel_scaffolding |
| Steel Shears | `alloyed:steel_shears` | durability 750; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_shears (+1)] |
| Steel Sheet | `alloyed:steel_sheet` | — |
| Steel Sheet Metal | `alloyed:steel_sheet_metal` | recipe stonecutting×1 [alloyed:stonecutting/steel_sheet_metal_from_steel_block]; mined alloyed:steel_sheet_metal |
| Steel Sheet Slab | `alloyed:steel_sheet_slab` | recipe crafting_shaped×1, stonecutting×1 [alloyed:crafting/steel_sheet_slab (+1)]; mined alloyed:steel_sheet_slab |
| Steel Sheet Stairs | `alloyed:steel_sheet_stairs` | recipe crafting_shaped×1, stonecutting×1 [alloyed:crafting/steel_sheet_stairs (+1)]; mined alloyed:steel_sheet_stairs |
| Steel Shovel | `alloyed:steel_shovel` | durability 1000, attack_damage +4.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_shovel (+1)] |
| Steel Spear | `alloyed:steel_spear` | — |
| Steel Sword | `alloyed:steel_sword` | durability 1000, attack_damage +6 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe alloyed:forging_shaped×1, create:mechanical_crafting×1 [alloyed:forging/steel_sword (+1)] |
| Steel Trapdoor | `alloyed:steel_trapdoor` | recipe crafting_shaped×1 [alloyed:crafting/steel_trapdoor]; mined alloyed:steel_trapdoor |
| Waxed Block of Bronze | `alloyed:waxed_bronze_block` | — |
| Waxed Bronze Pillar | `alloyed:waxed_bronze_pillar` | recipe crafting_shaped×1, crafting_shapeless×1, stonecutting×2 [alloyed:crafting/bronze/waxed_bronze_pillar (+3)]; mined alloyed:waxed_bronze_pillar |
| Waxed Cut Bronze | `alloyed:waxed_cut_bronze` | recipe crafting_shapeless×1, stonecutting×1 [alloyed:stonecutting/waxed_cut_bronze_from_bronze_block (+1)]; mined alloyed:waxed_cut_bronze |
| Waxed Cut Bronze Slab | `alloyed:waxed_cut_bronze_slab` | recipe crafting_shapeless×1 [alloyed:waxed_cut_bronze_slab]; mined alloyed:waxed_cut_bronze_slab |
| Waxed Cut Bronze Stairs | `alloyed:waxed_cut_bronze_stairs` | recipe crafting_shapeless×1 [alloyed:waxed_cut_bronze_stairs]; mined alloyed:waxed_cut_bronze_stairs |
| Waxed Cut Exposed Bronze | `alloyed:waxed_cut_exposed_bronze` | recipe crafting_shapeless×1 [alloyed:waxed_cut_exposed_bronze]; mined alloyed:waxed_cut_exposed_bronze |
| Waxed Cut Exposed Bronze Slab | `alloyed:waxed_cut_exposed_bronze_slab` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_exposed_bronze_slab_from_bronze_block (+2)]; mined alloyed:waxed_cut_exposed_bronze_slab |
| Waxed Cut Exposed Bronze Stairs | `alloyed:waxed_cut_exposed_bronze_stairs` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_exposed_bronze_stairs_from_bronze_block (+2)]; mined alloyed:waxed_cut_exposed_bronze_stairs |
| Waxed Cut Oxidized Bronze | `alloyed:waxed_cut_oxidized_bronze` | recipe crafting_shapeless×1, stonecutting×1 [alloyed:stonecutting/waxed_cut_oxidized_bronze_from_bronze_block (+1)]; mined alloyed:waxed_cut_oxidized_bronze |
| Waxed Cut Oxidized Bronze Slab | `alloyed:waxed_cut_oxidized_bronze_slab` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_oxidized_bronze_slab_from_bronze_block (+2)]; mined alloyed:waxed_cut_oxidized_bronze_slab |
| Waxed Cut Oxidized Bronze Stairs | `alloyed:waxed_cut_oxidized_bronze_stairs` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_oxidized_bronze_stairs_from_bronze_block (+2)]; mined alloyed:waxed_cut_oxidized_bronze_stairs |
| Waxed Cut Weathered Bronze | `alloyed:waxed_cut_weathered_bronze` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_exposed_bronze_from_bronze_block (+2)]; mined alloyed:waxed_cut_weathered_bronze |
| Waxed Cut Weathered Bronze Slab | `alloyed:waxed_cut_weathered_bronze_slab` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_weathered_bronze_slab_from_bronze_block (+2)]; mined alloyed:waxed_cut_weathered_bronze_slab |
| Waxed Cut Weathered Bronze Stairs | `alloyed:waxed_cut_weathered_bronze_stairs` | recipe crafting_shapeless×1, stonecutting×2 [alloyed:stonecutting/waxed_cut_weathered_bronze_stairs_from_bronze_block (+2)]; mined alloyed:waxed_cut_weathered_bronze_stairs |
| Waxed Exposed Bronze | `alloyed:waxed_exposed_bronze_block` | recipe crafting_shapeless×1 [alloyed:crafting/bronze/waxed_exposed_bronze_block_from_honeycomb]; mined alloyed:waxed_exposed_bronze_block |
| Waxed Exposed Bronze Pillar | `alloyed:waxed_exposed_bronze_pillar` | recipe crafting_shaped×1, crafting_shapeless×1, stonecutting×2 [alloyed:crafting/bronze/waxed_exposed_bronze_pillar (+3)]; mined alloyed:waxed_exposed_bronze_pillar |
| Waxed Oxidized Bronze | `alloyed:waxed_oxidized_bronze_block` | recipe crafting_shapeless×1 [alloyed:crafting/bronze/waxed_oxidized_bronze_block_from_honeycomb]; mined alloyed:waxed_oxidized_bronze_block |
| Waxed Oxidized Bronze Pillar | `alloyed:waxed_oxidized_bronze_pillar` | recipe crafting_shaped×1, crafting_shapeless×1, stonecutting×2 [alloyed:crafting/bronze/waxed_oxidized_bronze_pillar (+3)]; mined alloyed:waxed_oxidized_bronze_pillar |
| Waxed Weathered Bronze | `alloyed:waxed_weathered_bronze_block` | recipe crafting_shapeless×1 [alloyed:crafting/bronze/waxed_weathered_bronze_block_from_honeycomb]; mined alloyed:waxed_weathered_bronze_block |
| Waxed Weathered Bronze Pillar | `alloyed:waxed_weathered_bronze_pillar` | recipe crafting_shaped×1, crafting_shapeless×1, stonecutting×2 [alloyed:crafting/bronze/waxed_weathered_bronze_pillar (+3)]; mined alloyed:waxed_weathered_bronze_pillar |
| Weathered Bronze | `alloyed:weathered_bronze_block` | mined alloyed:weathered_bronze_block |
| Bronze Weathered Pillar | `alloyed:weathered_bronze_pillar` | recipe crafting_shaped×1, create:sandpaper_polishing×2, stonecutting×2 [alloyed:crafting/bronze/weathered_bronze_pillar (+4)]; mined alloyed:weathered_bronze_pillar |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21,)` and `minecraft` `[1.21, 1.21.2]`. Optional: `create` `[6.0.0,)` (`AFTER`, [create](create.md)), `farmersdelight` `[1.2,)` ([farmers-delight](farmers-delight.md)), `createdeco` (`BEFORE`).
- **Bundled library & AT:** Embeds `META-INF/jarjar/kaleido-config-0.3.3+1.3.2.jar`. Uses `META-INF/accesstransformer.cfg`.
- **Mixins (`alloyed.mixins.json`):** `9` common (`create.BeltBlockEntityMixin`, `create.BeltBlockMixin`, `create.BeltModelMixin`, `create.CogwheelBlockMixin`, `create.ShaftBlockMixin`, `fishing.FishingHookMixin`, `shears.ShearableBlocksMixin`, `shears.ShearableMobsMixin`, `shears.TripwireBlockMixin`), `1` client (`fishing.FishingHookRendererMixin`), `0` server.

## Integrations

- **Optional targets installed in this pack:** [create](create.md) and [farmers-delight](farmers-delight.md).

## Evidence

- `pack/mods/create-alloyed.pw.toml` (`alloyed-3.0.12+1.21.1-neoforge.jar`, sha1 `424e0717fb9a82f1d22cb9d26999ca6d1f141515`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `alloyed.mixins.json`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/kaleido-config-0.3.3+1.3.2.jar`.
- Runtime config `alloyed.toml`.
- Runtime inventory: `docs/mods/reference/data/create-alloyed.tsv` (`85` item rows, `17` empty-obtain).
- `docs/mods/rules.md:31`, `docs/mods/deferred.md:90`.
