+++
path = "mods/create-new-age.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# create-new-age

Create: New Age (`create_new_age`, `create-new-age-1.2.0+neoforge-mc1.21.1.jar`, `both` sides) adds electricity generation/motors, magnetic coils, wires, heat pipes, solar heating plates, energisers, and thorium nuclear reactors to Create. It adds 1 status effect (`radiation_poisoning`) and 54 items/blocks.

Required dependencies: `create`, `esl` (bundled `1.0.3`, plus `mixinextras` `0.5.0`). Empty mixin manifests (`create_new_age-{common,neoforge}.mixins.json`) and no villager trades.

## In this pack

- **No pack overrides or scripts:** `create_new_age` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default server config (`.cache/mod-reference/server-config/create_new_age-server.toml`):** `suToEnergy = 0.029296875` (Create: Crafts & Additions parity), `maxCoils = 8`, `maxPathfindingDepth = 24`, `maxWireLength = 16`, `overheatingMultiplier = 1.0`, `basic/advanced/reinforced` motor SU `512`/`2048`/`8192` (caps `16k`/`64k`/`128k`), `Reactor.maxRodsInDirection = 32`, `radiationDamageExplosionScale = 2.0`, `radiationDamageExplosionFire = true`, `geigerCounterSounds = true`, `nauseaInducingRadiation = true`.

### Problems found

- **No technical/mixin issues found:** Both mixin manifests are empty.
- **5th distinct radiation effect:** Adds `create_new_age:radiation_poisoning` alongside Mekanism, HBM, Theoretical Sciences, and Create Nuclear.
- **Corium mined only in TSV:** `corium` and `solid_corium` result from reactor meltdowns in-world rather than crafting recipes.

## Technical behaviour

- **Energy conversion:** `suToEnergy = 0.029296875` matches Create Crafts & Additions (`createaddition`).
- **Worldgen:** 3 biome modifiers add `thorium_ore` and `magnetite_block` features.
- **Bundled libs:** `esl-neoforge-1.21.1-1.0.3` and `mixinextras-neoforge-0.5.0`.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Radiation Poisoning | `create_new_age:radiation_poisoning` | Status effect from unshielded thorium reactor rods (plays geiger sound + nausea by default). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Motors & extensions | `create_new_age:{advanced_motor,advanced_motor_extension,basic_motor,basic_motor_extension,reinforced_motor}` | 512 / 2048 / 8192 SU motors with 2× / 8× extensions. |
| Energisers & wires | `create_new_age:{advanced_energiser,basic_energiser,reinforced_energiser,carbon_brushes,copper_wire,copper_wire_block,electrical_connector,generator_coil,lamp_post,street_light}` | Electrical generation, connectors, wires, and lighting. |
| Overcharged materials & circuits | `create_new_age:{blank_circuit,copper_circuit,overcharged_diamond,overcharged_diamond_wire,overcharged_diamond_wire_block,overcharged_gold,overcharged_golden_sheet,overcharged_golden_wire,overcharged_golden_wire_block,overcharged_iron,overcharged_iron_sheet,overcharged_iron_wire,overcharged_iron_wire_block}` | Energised metals, sheets, wires, blocks, and copper circuits. |
| Magnets & heat | `create_new_age:{advanced_solar_heating_plate,basic_solar_heating_plate,fluxuated_magnetite,heat_pipe,heat_pump,heater,layered_magnet,magnetite_block,netherite_magnet,redstone_magnet,stirling_engine}` | Magnet tiers, heat pipes/pumps, solar plates, and stirling engine. |
| Nuclear & ores | `create_new_age:{corium,nuclear_fuel,radioactive_thorium,reactor_casing,reactor_fuel_acceptor,reactor_glass,reactor_heat_vent,reactor_rod,solid_corium,thorium,thorium_ore}` | Thorium reactor multiblock, fuel, and meltdown corium. |
| Sequenced assembly intermediates | `create_new_age:{incomplete_enchanted_golden_apple,incomplete_fuel,incomplete_reactor_casing,incomplete_wire}` | 4 intermediate items. |

## Integrations

- **Dependencies:** `create`, bundled `esl` (`1.0.3`), bundled `mixinextras` (`0.5.0`).
- **Parity:** `suToEnergy = 0.029296875` aligns with Create: Crafts & Additions.

## Needs a runtime test

- Confirm thorium reactor overheating/corium fires and `radiation_poisoning` behave cleanly alongside Create Nuclear and other radiation systems.

## Evidence

- Jar metadata: `create-new-age-1.2.0+neoforge-mc1.21.1.jar` (`create_new_age-{common,neoforge}.mixins.json`).
- Config: `.cache/mod-reference/server-config/create_new_age-server.toml`.
- Runtime data: `docs/mods/reference/data/create-new-age.tsv`.
