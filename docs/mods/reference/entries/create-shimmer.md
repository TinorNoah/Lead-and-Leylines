+++
path = "mods/create-shimmer.pw.toml"
kind = "integration"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Create: Shimmer

Create: Shimmer (`create_shimmer`, `create-shimmer-1.3.1.jar`, `both` sides, mixed license — LGPL-3.0-or-later for source including CEI-derived portions, assets All Rights Reserved, author `Adonis`) bridges [Create](create.md) and [The Twilight Forest](the-twilight-forest.md) via Shimmer/Fiery Tear/Carminite Solution fluids, bulk transmutation and glooming fan processing, scepter repair, and the Blaze Uncrafter (`26` TSV rows: `1` effect, `3` fluid blocks, `22` items, `5` empty-obtain).

## In this pack

- **Build:** `create-shimmer-1.3.1.jar` (`sha1:68b9c49eace696486520970357f87aa8450ce5de`, CurseForge `1289504` / file `8640618`, `side = "both"`, `pack/mods/create-shimmer.pw.toml`).
- **Dependencies:** Requires `neoforge` (`[21.1.209,)`), `minecraft` (`[1.21.1, 1.22)`), [Create](create.md) (`[6.0.7,)`), [Create: Dragons Plus](create-dragons-plus.md) (`[1.8.0,)`), and [The Twilight Forest](the-twilight-forest.md) (`[4.7.0,)`). Optional: `curios` (`[9.0,)`).
- **Mod properties:** Force-enables three [Create: Dragons Plus](create-dragons-plus.md) features in `META-INF/neoforge.mods.toml` (`[modproperties.create_shimmer]`): `create_dragons_plus:fluid/dye = true`, `create_dragons_plus:block/fluid_hatch = true`, and `create_dragons_plus:item/blaze_upgrade_smithing_template = true` (which CDP defaults to `false`).
- **Mixins (`create_shimmer.mixins.json`, `6` common, `0` client, `0` server, priority `1200`):**
  - `accessor.CreateRecipeCategoryAccessor` — `@Mixin(CreateRecipeCategory.class)`
  - `create.TransmutationFanProcessingMixin` — `@Mixin(AirCurrent.class)` (`@ModifyExpressionValue`)
  - `FillingBySpoutMixin` — `@Mixin(FillingBySpout.class)` (`@Inject` on `getRequiredAmountForItem` for Twilight Forest scepter repair cost)
  - `FillingRecipeMixin` — `@Mixin(FillingRecipe.class)` (`@Inject` on `matches` and one additional method)
  - `ProcessingRecipeMixin` — `@Mixin(ProcessingRecipe.class)` (`@Inject` on `getResultItem` and one additional method)
  - `SugarCaneBlockMixin` — `@Mixin(SugarCaneBlock.class)` (`@Inject` for Shimmer/fluid adjacency)
- **Pack overrides:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/create_shimmer/recipe/coloring/` disables `4` castle door coloring recipes (`blue_castle_door.json`, `pink_castle_door.json`, `yellow_castle_door.json`, `violet_castle_door.json`) with `neoforge:false`.
- **Runtime configs:**
  - `create_shimmer-server.toml`:
    - `[kinetics].deployerSweepAttack = true`.
    - `[kinetics.recipes]`: `enableBulkTransmutation = true`, `enableBulkGlooming = true`.
    - `[kinetics.scepter_repair]`: `enableScepterRepair = true`, `twilightScepterRepairCost = 500`, `lifedrainScepterRepairCost = 500`, `zombieScepterRepairCost = 50`, `fortificationScepterRepairCost = 50`, `scepterRepairAmount = 9`, `debugMode = false`.
    - `[kinetics.uncrafter]`: `enableBlazeUncrafter = true`, `maxUncraftingLevel = 30`, `baseRetentionPercent = 30`, `maxRetentionPercent = 100`, `tfCostAsMinLevel = true`, `durabilityLossMultiplier = 1.0`, `blazeUncrafterFluidCapacity = 4000`, `uncraftingTime = 200`.
  - `create_shimmer-client.toml`: `shimmerFovEnabled = true`, `shimmerFovMultiplier = 0.8500000238418579`.

## Resources, machines and logistics

### Status effects (`1` `effect` row)

| Name | ID | Notes |
| --- | --- | --- |
| Shimmer | `create_shimmer:shimmer` | Applies client FOV zoom when enabled (`shimmerFovMultiplier`) |

### Fluid blocks (`3` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Carminite Solution | `create_shimmer:carminite_solution` | hardness 100; `create:mixing` ×1 (`create_shimmer:mixing/carminite_solution_from_ore`) |
| Fiery Tear | `create_shimmer:fiery_tear` | hardness 100; `create:emptying` ×1, `create:mixing` ×2 (`emptying/fiery_tear` +2) |
| Shimmer | `create_shimmer:shimmer` | hardness 100; `create:emptying` ×2, `create:mixing` ×1 (`emptying/shimmer_bucket` +2) |

### Items, tools, and charms (`22` `item` rows)

The `5` empty-obtain items are the `3` fluid buckets (`carminite_solution_bucket`, `fiery_tear_bucket`, `shimmer_bucket`) plus `shimmer_crystal` (produced at runtime to store enchantments extracted by the Blaze Uncrafter) and `shimmer_package` (Create package style item).

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Blaze Uncrafter | `create_shimmer:blaze_uncrafter` | `smithing_transform` ×1 (`create_shimmer:blaze_uncrafter`); mined |
| Carminite Solution Bucket | `create_shimmer:carminite_solution_bucket` | — (used in `industrialforegoingextra:shaped/big_dissolution_chamber`) |
| Castle Door | `create_shimmer:castle_door` | `crafting_shaped` ×1 (`crafting/castle_door`); mined |
| Charm of Shimmer I | `create_shimmer:charm_of_shimmer_1` | `create:filling` ×1 (`filling/charm_of_shimmer_1`); used in `crafting/charm_of_shimmer_2` |
| Charm of Shimmer II | `create_shimmer:charm_of_shimmer_2` | `crafting_shaped` ×1 (`crafting/charm_of_shimmer_2`) |
| Charm of Shimmer Base | `create_shimmer:charm_of_shimmer_base` | `create:compacting` ×1 (`compacting/charm_of_shimmer_base`); used in `filling/charm_of_shimmer_1` |
| Fiery Tear Bucket | `create_shimmer:fiery_tear_bucket` | — (used in `industrialforegoingextra:shaped/big_dissolution_chamber`) |
| Magic Soil | `create_shimmer:magic_soil` | `create:filling` ×1 (`filling/magic_soil`); mined |
| Ominous Campfire | `create_shimmer:ominous_campfire` | `crafting_shaped` ×1, `create_shimmer:glooming` ×1 (`crafting/ominous_campfire` +1) |
| Raw Knightmetal | `create_shimmer:raw_knightmetal` | `create:mixing` ×1 (`mixing/raw_knightmetal`); smelts/blasts to knightmetal |
| Shimmer Axe | `create_shimmer:shimmer_axe` | durability `2.14748e+09`, dmg `+6`, spd `-3`, `epicfight:stamina -3`, poise `+200`, stance `+10`; `crafting_shaped` ×1 |
| Block of Shimmer | `create_shimmer:shimmer_block` | `crafting_shaped` ×2, `create:compacting` ×1 (`compacting/shimmer_block` +2); mined |
| Shimmer Bucket | `create_shimmer:shimmer_bucket` | — (used in `create_connected:item_application/transmutation_catalyst_from_empty` +2) |
| Shimmer Crystal | `create_shimmer:shimmer_crystal` | — (stores extracted enchantments from Blaze Uncrafter) |
| Shimmer Nugget | `create_shimmer:shimmer_nugget` | `crafting_shapeless` ×1 (`crafting/shimmer_block_to_nugget`) |
| Shimmer Package | `create_shimmer:shimmer_package` | — (Create package style item) |
| Shimmer Pickaxe | `create_shimmer:shimmer_pickaxe` | durability `2.14748e+09`, dmg `+1`, spd `-2.8`, `epicfight:stamina -1.5`, poise `+150`, stance `+8`; `crafting_shaped` ×1 |
| Shimmer Reagent | `create_shimmer:shimmer_reagent` | `create:filling` ×1 (`filling/shimmer_reagent`) |
| Shimmer Shovel | `create_shimmer:shimmer_shovel` | durability `2.14748e+09`, dmg `+1.5`, spd `-3`, `epicfight:stamina -3`, poise `+200`, stance `+10`; `crafting_shaped` ×1 |
| Shimmer Sword | `create_shimmer:shimmer_sword` | durability `2.14748e+09`, dmg `+3`, spd `-2.4`, poise `+110`, stance `+6`; `crafting_shaped` ×1 |
| Thorn Flour | `create_shimmer:thorn_flour` | `create:crushing` ×3 (`crushing/deadrock_powder_from_cracked` +2) |
| Smithing Template | `create_shimmer:uncrafter_template` | `crafting_shaped` ×1 (`blaze_uncrafter_template`); loot in `twilightforest:chests/tower_*` |

## Technical behaviour

- **Recipes:** `data/create_shimmer/recipe/` contains `transmutation` (`25`), `crafting` (`14`), `filling` (`13`, including `4` `*_scepter_repair` recipes), `compacting` (`3`), `crushing` (`5`), `emptying` (`3`), `glooming` (`5`), `mixing` (`5`), `coloring` (`4`, all disabled by `lead-leylines-load-fixes`), `scepter` (`4`), `blasting` (`1`), `milling` (`1`), `smelting` (`1`), plus `blaze_uncrafter.json` and `blaze_uncrafter_template.json`.
- **Attribution:** Per bundled `NOTICE.txt`, the Blaze Uncrafter and related support code derive from [Create: Enchantment Industry](create-enchantment-industry.md) (DragonsPlus, LGPL-3.0-or-later).
- **Pack fix (`lead-leylines-load-fixes`):** The four castle door coloring recipes in `data/create_shimmer/recipe/coloring/` are disabled via `neoforge:false` (`docs/mods/load-fixes-inventory.md:81`).

## Integrations

- **Required:** [Create](create.md), [Create: Dragons Plus](create-dragons-plus.md) (force-enables `fluid/dye`, `block/fluid_hatch`, `item/blaze_upgrade_smithing_template`), and [The Twilight Forest](the-twilight-forest.md).
- **Optional:** `curios` (`[9.0,)`).
- **Downstream consumers:** [Create: Connected](create-connected.md) uses `create_shimmer:shimmer_bucket` in `transmutation_catalyst_from_empty`; `industrialforegoingextra` references the fluid buckets in `big_dissolution_chamber`.

## Evidence

- `pack/mods/create-shimmer.pw.toml` (`create-shimmer-1.3.1.jar`, sha1 `68b9c49eace696486520970357f87aa8450ce5de`, CurseForge `1289504` / `8640618`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `create_shimmer.mixins.json`, `NOTICE.txt`, and decompiled mixin/registry classes.
- Pack override: `pack/global_packs/required_data/lead-leylines-load-fixes/data/create_shimmer/recipe/coloring/`.
- Runtime configs: `create_shimmer-{server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/create-shimmer.tsv` (`1` effect, `3` blocks, `22` items, `5` empty-obtain).
