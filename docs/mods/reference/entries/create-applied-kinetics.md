+++
path = "mods/create-applied-kinetics.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Applied Kinetics

Create: Applied Kinetics (`createappliedkinetics`, `createappliedkinetics-1.5.6-1.21.1.jar`, `both` sides, All Rights Reserved, author `Forsteri123`) bridges Create rotational power and Applied Energistics 2 via an Energy Provider, ME Proxy, and Create Sequenced Assembly recipes for AE2 processors and presses (`13` item rows, `0` empty-obtain, `0` mixins).

## In this pack

- **Build:** `createappliedkinetics-1.5.6-1.21.1.jar` (`side = "both"`, `pack/mods/create-applied-kinetics.pw.toml`).
- **Pack overrides:** None under `pack/config/`.
- **Critical default config (`createappliedkinetics-common.toml`):** `overwrite_ae2_recipes = true` — removes the AE2 Inscriber crafting recipe and Inscriber crushing recipes, replacing AE2 Inscriber processor/press recipes with Create Sequenced Assembly recipes.

## Resources, machines and logistics

| Name | ID | Obtain / used in |
| --- | --- | --- |
| Energy Provider | `createappliedkinetics:energy_provider` | `create:mechanical_crafting×1`; mined |
| Incomplete Calculation Processor | `createappliedkinetics:incomplete_calculation_processor` | `create:sequenced_assembly×1` (`calculation_processor`) |
| Incomplete Calculation Processor Press | `createappliedkinetics:incomplete_calculation_processor_press` | `create:sequenced_assembly×1` (`calculation_processor_press`) |
| Incomplete Engineering Processor | `createappliedkinetics:incomplete_engineering_processor` | `create:sequenced_assembly×1` (`engineering_processor`) |
| Incomplete Engineering Processor Press | `createappliedkinetics:incomplete_engineering_processor_press` | `create:sequenced_assembly×1` (`engineering_processor_press`) |
| Incomplete Logic Processor | `createappliedkinetics:incomplete_logic_processor` | `create:sequenced_assembly×1` (`logic_processor`) |
| Incomplete Logic Processor Press | `createappliedkinetics:incomplete_logic_processor_press` | `create:sequenced_assembly×1` (`logic_processor_press`) |
| Incomplete Printed Calculation Circuit | `createappliedkinetics:incomplete_printed_calculation_circuit` | `create:sequenced_assembly×1` (`calculation_processor_print`) |
| Incomplete Printed Engineering Circuit | `createappliedkinetics:incomplete_printed_engineering_circuit` | `create:sequenced_assembly×1` (`engineering_processor_print`) |
| Incomplete Printed Logic Circuit | `createappliedkinetics:incomplete_printed_logic_circuit` | `create:sequenced_assembly×1` (`logic_processor_print`) |
| Incomplete Silicon Press | `createappliedkinetics:incomplete_silicon_press` | `create:sequenced_assembly×1` (`silicon_press`) |
| Incomplete Silicon Print | `createappliedkinetics:incomplete_silicon_print` | `create:sequenced_assembly×1` (`silicon_print`) |
| ME Proxy | `createappliedkinetics:me_proxy` | `crafting_shaped×1`; mined |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.133,)`, `minecraft` `[1.21.1]`, `create` `[0.5.1.e,)` ([create](create.md)), and `ae2` `[19.2.0,)` (`AFTER`, [applied-energistics-2](applied-energistics-2.md)). Uses `META-INF/enumextensions.json`. No access transformer and no nested JarJar libraries. Retains template `example.invalid` URLs and `"Yes"` store description.
- **Mixins (`createappliedkinetics.mixins.json`):** Empty (`0` mixins).
- **Data:** `20` `ae2/recipe`, `14` `createappliedkinetics/recipe`, `4` `loot_table`, plus `4` legacy 1.20.x `loot_tables/`.

## Integrations

- **Required dependencies:** [create](create.md) and [applied-energistics-2](applied-energistics-2.md).

## Evidence

- `pack/mods/create-applied-kinetics.pw.toml` (`createappliedkinetics-1.5.6-1.21.1.jar`, sha1 `b9e94ff0d666982067172a78dad74f9c421eba32`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `createappliedkinetics.mixins.json`.
- Runtime config `createappliedkinetics-common.toml`.
- Runtime inventory: `docs/mods/reference/data/create-applied-kinetics.tsv` (`13` item rows, `0` empty-obtain).
