+++
path = "mods/create-central-kitchen.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Central Kitchen

Create: Central Kitchen (`create_central_kitchen`, `create-central-kitchen-2.6.2b.jar`, `both` sides, LGPL-3.0-or-later license, author `DragonsPlus`) integrates Farmer's Delight and Delight-ecosystem cooking recipes into Create automation (`0` TSV rows).

## In this pack

- **Build:** `create-central-kitchen-2.6.2b.jar` (`side = "both"`, `pack/mods/create-central-kitchen.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:110`.
- **Pack overrides:** None under `pack/config/`. Generated runtime configs are `create_central_kitchen-common.toml` and client `create_central_kitchen-client.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1, 1.22)`, `create` `[6.0.10,)` (`AFTER`, [create](create.md)), and `create_dragons_plus` `[1.11.9,)` (`AFTER`, [create-dragons-plus](create-dragons-plus.md)). Optional (`AFTER`): `farmersdelight` `[1.3.2,)` ([farmers-delight](farmers-delight.md)), `culturaldelights` `[0.17.8,)`, `rusticdelight` `[1.7.0,)`, `festive_delight` `[2.0.0,)`, `hearthandharvest` `[1.3.3,)`. No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_21`, `6` configs, `21` common + `5` client = `26` total):**
  - `create_central_kitchen.mixins.json`: `2` common, `4` client.
  - `create_central_kitchen.farmersdelight.mixins.json`: `8` common, `1` client.
  - `create_central_kitchen.brewinandchewin.mixins.json`: `4` common.
  - `create_central_kitchen.extradelight.mixins.json`: `5` common.
  - `create_central_kitchen.minersdelight.mixins.json`: `1` common.
  - `create_central_kitchen.dungeonsdelight.mixins.json`: `1` common.
- **Runtime config defaults:**
  - `create_central_kitchen-common.toml` (`[recipes]`, all `9` `true`): `addTreeBarkToSawingRecipes`, `convertCuttingBoardRecipesToSawingRecipes`, `convertCuttingBoardRecipesToDeployingRecipes`, `convertKegPouringRecipesToFillingRecipes`, `convertKegPouringRecipesToEmptyingRecipes`, `convertMortarGrindingRecipesToCompactingRecipes`, `convertJuicerRecipesToCompactingRecipes`, `convertMeltingPotRecipesToMixingRecipes`, `convertToolOnBlockRecipesToDeployingRecipes`.
  - `create_central_kitchen-client.toml`: `renderDeployerUsingItemWithCustomTransform = true`.

## Integrations

- **Required dependencies:** [create](create.md) and [create-dragons-plus](create-dragons-plus.md).
- **Optional cooking targets:** [farmers-delight](farmers-delight.md) and companion Delight addons.

## Evidence

- `pack/mods/create-central-kitchen.pw.toml` (`create-central-kitchen-2.6.2b.jar`, sha1 `796355e592455c84c4eee8b7cd998734a9500c0d`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, all `6` `create_central_kitchen*.mixins.json` files.
- Runtime configs: `create_central_kitchen-{common,client}.toml`.
- `docs/mods/content.md:110`.
