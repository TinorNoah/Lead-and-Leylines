+++
path = "mods/create-blaze-burner-fuels.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Create: Blaze Burner Fuels

Create: Blaze Burner Fuels (`create_blaze_burner_fuels`, `create_blaze_burner_fuels-1.0.3-neoforge-1.21.1.jar`, `both` sides, All Rights Reserved, author `robinfrt`) adds extra Blaze Burner fuels, peat/kindling blocks, coal coke variants, blaze cores, and dung bricks for Create steam boiler setups (`24` TSV rows: `1` `entity-other` + `23` `item`, `0` empty-obtain, `0` mixins, `0` configs).

## In this pack

- **Build:** `create_blaze_burner_fuels-1.0.3-neoforge-1.21.1.jar` (`side = "both"`, `pack/mods/create-blaze-burner-fuels.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Resources, machines and logistics

### Misc entities (`1` `entity-other` row)

| Name | ID | Notes |
| --- | --- | --- |
| `entity.create_blaze_burner_fuels.dung_brick_projectile` | `create_blaze_burner_fuels:dung_brick_projectile` | misc projectile |

### Fuels and building blocks (`23` `item` rows)

| Name | ID | Obtain |
| --- | --- | --- |
| Blaze Core | `create_blaze_burner_fuels:blaze_core` | `create:deploying×1` |
| Blazing Rocks | `create_blaze_burner_fuels:blazing_rocks` | `create:crushing×1` |
| Charcoal Briquettes | `create_blaze_burner_fuels:charcoal_briquettes` | `create:compacting×1` |
| Coal Briquettes | `create_blaze_burner_fuels:coal_briquettes` | `create:compacting×1` |
| Coal Coke | `create_blaze_burner_fuels:coal_coke` | `blasting×1` |
| Compost | `create_blaze_burner_fuels:compost` | `crafting_shaped×3` |
| Dung Brick | `create_blaze_burner_fuels:dung_brick` | `crafting_shaped×1`, `create:compacting×1` |
| Fiery Charcoal | `create_blaze_burner_fuels:fiery_charcoal` | `create:filling×1` |
| Fiery Coal | `create_blaze_burner_fuels:fiery_coal` | `create:filling×1` |
| Inactive Blaze Core | `create_blaze_burner_fuels:inactive_blaze_core` | `create:mechanical_crafting×1` |
| Kindling Sticks | `create_blaze_burner_fuels:kindling_sticks` | `crafting_shaped×1`, `crafting_shapeless×1` |
| Peat | `create_blaze_burner_fuels:peat` | `crafting_shaped×1`, `create:compacting×1` |
| Peat Brick Slab | `create_blaze_burner_fuels:peat_brick_slab` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Peat Brick Stairs | `create_blaze_burner_fuels:peat_brick_stairs` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Peat Brick Wall | `create_blaze_burner_fuels:peat_brick_wall` | `crafting_shaped×1`, `stonecutting×1`; mined |
| Peat Bricks | `create_blaze_burner_fuels:peat_bricks` | `crafting_shaped×1`; mined |
| Peat Briquettes | `create_blaze_burner_fuels:peat_briquettes` | `smoking×1` |
| Refined Coal Coke | `create_blaze_burner_fuels:refined_coal_coke` | `blasting×1` |
| Stick Bundle | `create_blaze_burner_fuels:stick_bundle` | `crafting_shaped×1`; mined |
| Makeshift Trapdoor | `create_blaze_burner_fuels:stick_trapdoor` | `crafting_shaped×1`; mined |
| Superheated Blaze Core | `create_blaze_burner_fuels:superheated_blaze_core` | `create:filling×1` |
| Wood Dust | `create_blaze_burner_fuels:wood_dust` | `stonecutting×12` |
| Wood Pellets | `create_blaze_burner_fuels:wood_pellets` | `create:compacting×1` |

## Technical behaviour

- **Undeclared Create dependency (`META-INF/neoforge.mods.toml`):** Declares only `neoforge` `[21.1.65,)` and `minecraft` `[1.21.1]`, omitting `create` despite relying on Create processing recipes (`deploying`, `crushing`, `compacting`, `filling`, `mechanical_crafting`) and `create/tags/item`. No mixins, no access transformer, and no nested JarJar libraries.
- **Data:** `45` recipes, `8` loot tables, `3` NeoForge data maps.

## Integrations

- **Target mod (undeclared in metadata):** [create](create.md).

## Evidence

- `pack/mods/create-blaze-burner-fuels.pw.toml` (`create_blaze_burner_fuels-1.0.3-neoforge-1.21.1.jar`, sha1 `876f9c8bc703189d60859903df04479633d8bacf`, `side = "both"`).
- `META-INF/neoforge.mods.toml`.
- Runtime inventory: `docs/mods/reference/data/create-blaze-burner-fuels.tsv` (`1` `entity-other`, `23` `item`, `0` empty-obtain).
