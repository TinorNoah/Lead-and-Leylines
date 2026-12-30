+++
path = "mods/mekanism-generators.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# mekanism-generators

Mekanism Generators (`mekanismgenerators`, `MekanismGenerators-1.21.1-10.7.20.86.jar`, `both` sides) adds Mekanism's power generators: Solar, Advanced Solar, Bio, Heat, Gas-Burning, Wind, Industrial Turbine, Fission Reactor, and Fusion Reactor. It adds 4 fluid blocks, 3 chemicals (`deuterium`, `fusion_fuel`, `tritium`), 2 MekaSuit modules, and 33 items/blocks.

Required dependencies: `mekanism`. **Zero mixins** and no villager trades.

## In this pack

- **No pack overrides or scripts:** `mekanismgenerators` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Companion JEI helper:** `MekaGenJei` (`mekagenjei-1.2.jar`, client) adds JEI pages (`docs/mods/utility.md:33`).
- **Default configs (`.cache/mod-reference/server-config/Mekanism/{generators,generator-storage,generators-gear}.toml`):** `solarGeneration = 50` J/t, `advancedSolarGeneration = 300` J/t, `bioGeneration = 350` J/t, `heatGeneration = 200` J/t (`+30`/lava side, `+100` Nether), `wind_generator` `60–480` J/t (`minY = 24`, `maxY = 2031`), `hohlraum.capacity = 10` mB, `turbine.bladesPerCoil = 4`.
- **Cross-mod recipe integration:** Runtime data shows `fission_fuel_assembly` and `wind_generator` routed through `create:mechanical_crafting`; reactors/turbines feed `mekanism_utilities:small_digital_assembler/compact_*` recipes, `megacells:cells/standard/radioactive_chemical_cell`, and `mekmm:large_*` upgrades.

### Problems found

- **No technical/mixin issues found:** Zero mixins in the jar.
- **4 empty-obtain buckets in TSV:** `bioethanol_bucket`, `deuterium_bucket`, `fusion_fuel_bucket`, and `tritium_bucket` are filled from fluid tanks/rotary condensentrators rather than crafting recipes.

## Technical behaviour

- **Chemicals & fuels:** `deuterium`, `tritium`, and `fusion_fuel` (D-T fuel) drive Fusion Reactors via `hohlraum` ignition and `laser_focus_matrix`.
- **Fission & Turbine:** Produces steam for Industrial Turbines (`rotational_complex`, `electromagnetic_coil`, `saturating_condenser`, `turbine_blade`/`rotor`/`casing`/`valve`/`vent`).

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Chemicals | `mekanismgenerators:{deuterium,fusion_fuel,tritium}` | 3 Fusion Reactor chemicals. |
| MekaSuit modules | `mekanismgenerators:{geothermal_generator_unit,solar_recharging_unit}` | 2 registered `mekanism:module` entries. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Fluid blocks (`block`) | `mekanismgenerators:{bioethanol,deuterium,fusion_fuel,tritium}` | 4 fluid block entries (hardness `100`). |
| Generators & parts | `mekanismgenerators:{advanced_solar_generator,bio_generator,gas_burning_generator,heat_generator,solar_generator,solar_panel,wind_generator}` | 7 generators/solar panel. |
| Fission & Fusion reactors | `mekanismgenerators:{control_rod_assembly,fission_fuel_assembly,fission_reactor_casing,fission_reactor_logic_adapter,fission_reactor_port,fusion_reactor_controller,fusion_reactor_frame,fusion_reactor_logic_adapter,fusion_reactor_port,hohlraum,laser_focus_matrix,reactor_glass}` | 12 Fission/Fusion multiblock & ignition items. |
| Industrial Turbine | `mekanismgenerators:{electromagnetic_coil,rotational_complex,saturating_condenser,turbine_blade,turbine_casing,turbine_rotor,turbine_valve,turbine_vent}` | 8 turbine multiblock parts. |
| Module items & buckets | `mekanismgenerators:{bioethanol_bucket,deuterium_bucket,fusion_fuel_bucket,module_geothermal_generator_unit,module_solar_recharging_unit,tritium_bucket}` | 4 fluid buckets + 2 module items. |

## Integrations

- **Dependencies:** [mekanism](mekanism.md).
- **Cross-mod recipes:** Create mechanical crafting, Mekanism Utilities compact reactors, Mekanism More Machine, Mekanism Extras, MEGA Cells, UFO FUTURE (`stellar_simulation`), Mekanism Elements (`radiation_irradiating`).

## Needs a runtime test

- Confirm `fission_fuel_assembly` and `wind_generator` mechanical crafting recipes are clear in JEI/quests for players expecting vanilla crafting.

## Evidence

- Jar metadata: `MekanismGenerators-1.21.1-10.7.20.86.jar` (0 mixins).
- Configs: `.cache/mod-reference/server-config/Mekanism/generators.toml`.
- Runtime data: `docs/mods/reference/data/mekanism-generators.tsv`.
