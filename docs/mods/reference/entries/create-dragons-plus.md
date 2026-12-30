+++
path = "mods/create-dragons-plus.pw.toml"
kind = "library"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Dragons Plus

Create: Dragons Plus (`create_dragons_plus`, `CreateDragonsPlus-1.11.9.jar`, `both` sides, LGPL-3.0-or-later license, author `DragonsPlus`) is the shared library for DragonsPlusMinecraft Create addons, also providing liquid dyes, Dragon's Breath fluid, bulk coloring/freezing/sanding/ending fan processing, and the Fluid Hatch (`39` TSV rows: `18` blocks + `21` items, `19` empty-obtain).

## In this pack

- **Build:** `CreateDragonsPlus-1.11.9.jar` (`side = "both"`, `pack/mods/create-dragons-plus.pw.toml`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime configs:**
  - `create_dragons_plus-common.toml`: `fluid/dye`, `fluid/dragon_breath`, `fluid/dragon_breath/dripstone_duplication`, `fluid/dye/lava_interaction_generate_colored_concrete`, `block/fluid_hatch`, `recipe/automatic_brewing/dragon_breath`, and `recipe/sand_paper_polishing/*` all `true`. `item/blaze_upgrade_smithing_template = false` by default, though dependent addons force it enabled so it appears in the runtime TSV.
  - `create_dragons_plus-server.toml`: `enableBulkColoring`, `enableBulkFreezing`, `enableBulkSanding`, `enableBulkEnding` all `true`; dye fluid contact coloring `true` (`dyeFluidBlockContactConsumesSource = false`); `mobJarGenerationAmount = 50`.
  - `create_dragons_plus-client.toml`: `dyeVisionMultiplier = 1.0`, `dragonBreathVisionMultiplier = 1.0`.

## Resources, machines and logistics

### Fluids and cauldrons (`18` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Black Dye | `create_dragons_plus:black_dye` | hardness 100; `create:mixing×1` |
| Blue Dye | `create_dragons_plus:blue_dye` | hardness 100; `create:mixing×1` |
| Brown Dye | `create_dragons_plus:brown_dye` | hardness 100; `create:mixing×1` |
| Cyan Dye | `create_dragons_plus:cyan_dye` | hardness 100; `create:mixing×1` |
| Dragon's Breath | `create_dragons_plus:dragon_breath` | hardness 100; `create:emptying×1` |
| Dragon's Breath Cauldron | `create_dragons_plus:dragon_breath_cauldron` | hardness 2 |
| Gray Dye | `create_dragons_plus:gray_dye` | hardness 100; `create:mixing×1` |
| Green Dye | `create_dragons_plus:green_dye` | hardness 100; `create:mixing×1` |
| Light Blue Dye | `create_dragons_plus:light_blue_dye` | hardness 100; `create:mixing×1` |
| Light Gray Dye | `create_dragons_plus:light_gray_dye` | hardness 100; `create:mixing×1` |
| Lime Dye | `create_dragons_plus:lime_dye` | hardness 100; `create:mixing×1` |
| Magenta Dye | `create_dragons_plus:magenta_dye` | hardness 100; `create:mixing×1` |
| Orange Dye | `create_dragons_plus:orange_dye` | hardness 100; `create:mixing×1` |
| Pink Dye | `create_dragons_plus:pink_dye` | hardness 100; `create:mixing×1` |
| Purple Dye | `create_dragons_plus:purple_dye` | hardness 100; `create:mixing×1` |
| Red Dye | `create_dragons_plus:red_dye` | hardness 100; `create:mixing×1` |
| White Dye | `create_dragons_plus:white_dye` | hardness 100; `create:mixing×1` |
| Yellow Dye | `create_dragons_plus:yellow_dye` | hardness 100; `create:mixing×1` |

### Buckets, hatch, template, and rare packages (`21` `item` rows)

The `19` empty-obtain items are the `17` fluid buckets (`16` dyes + `dragon_breath_bucket`) plus the `2` rare decorative packages (`rare_blaze_package`, `rare_marble_gate_package`).

| Name | ID | Obtain / used in |
| --- | --- | --- |
| Black Dye Bucket | `create_dragons_plus:black_dye_bucket` | Fluid bucket (used by `create_connected` catalyst & `industrialforegoingextra`) |
| Smithing Template | `create_dragons_plus:blaze_upgrade_smithing_template` | `crafting_shaped×1`; bastion loot chests (used by `create_enchantment_industry`) |
| Blue Dye Bucket | `create_dragons_plus:blue_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Brown Dye Bucket | `create_dragons_plus:brown_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Cyan Dye Bucket | `create_dragons_plus:cyan_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Dragon's Breath Bucket | `create_dragons_plus:dragon_breath_bucket` | Fluid bucket (used by `create_connected` ending catalyst & `industrialforegoingextra`) |
| Fluid Hatch | `create_dragons_plus:fluid_hatch` | `crafting_shapeless×1`; mined (used by `create_enchantment_industry` Experience Hatch) |
| Gray Dye Bucket | `create_dragons_plus:gray_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Green Dye Bucket | `create_dragons_plus:green_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Light Blue Dye Bucket | `create_dragons_plus:light_blue_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Light Gray Dye Bucket | `create_dragons_plus:light_gray_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Lime Dye Bucket | `create_dragons_plus:lime_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Magenta Dye Bucket | `create_dragons_plus:magenta_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Orange Dye Bucket | `create_dragons_plus:orange_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Pink Dye Bucket | `create_dragons_plus:pink_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Purple Dye Bucket | `create_dragons_plus:purple_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Rare Package | `create_dragons_plus:rare_blaze_package` | Rare decorative package |
| Rare Package | `create_dragons_plus:rare_marble_gate_package` | Rare decorative package |
| Red Dye Bucket | `create_dragons_plus:red_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| White Dye Bucket | `create_dragons_plus:white_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |
| Yellow Dye Bucket | `create_dragons_plus:yellow_dye_bucket` | Fluid bucket (used by `create_connected` & `industrialforegoingextra`) |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1, 1.22)`, `create` `[6.0.10,)` (`AFTER`, [create](create.md)).
- **Bundled library & AT:** Embeds `META-INF/jarjar/conditional-mixin-neoforge-0.6.4.jar`. Uses `META-INF/accesstransformer.cfg`.
- **Mixins (`JAVA_21`, `5` configs, `35` common + `4` client = `39` total):**
  - `create_dragons_plus.mixins.json`: `16` common, `4` client.
  - `create_dragons_plus.sable.mixins.json`: `9` common.
  - `create_dragons_plus.create_garnished.mixins.json`: `4` common.
  - `create_dragons_plus.create_dnd.mixins.json`: `4` common.
  - `create_dragons_plus.aether.mixins.json`: `2` common.

## Integrations

- **Required dependency:** [create](create.md).
- **Required by:** [create-central-kitchen](create-central-kitchen.md) (and Create: Enchantment Industry).
- **Used by:** [create-connected](create-connected.md) (dye/ending fan catalysts) and [bellsandwhistles](bellsandwhistles.md) (sandpaper polishing recipe).

## Evidence

- `pack/mods/create-dragons-plus.pw.toml` (`CreateDragonsPlus-1.11.9.jar`, sha1 `67ffcb61207a7dbc6b1e70f0473ddbacb19d44eb`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, all `5` `create_dragons_plus*.mixins.json` files, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/conditional-mixin-neoforge-0.6.4.jar`.
- Runtime configs: `create_dragons_plus-{common,server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/create-dragons-plus.tsv` (`18` blocks, `21` items, `19` empty-obtain).
