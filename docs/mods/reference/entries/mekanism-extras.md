+++
path = "mods/mekanism-extras.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "data", "config", "pack-override", "runtime-data", "javap"]
checked = 2026-12-30
gaps = []
+++

# Mekanism Extras

Adds four tiers above [Mekanism](mekanism.md)'s Ultimate tier (Absolute, Supreme, Cosmic, and Infinite) for factories, storage, transmitters, control circuits, alloys, and QIO drives, alongside naquadah ore processing, three new machine upgrades, an Advanced Electric Pump, a Reinforced Induction Matrix, and (when [Mekanism Generators](mekanism-generators.md) is loaded) a 9×9×9 Naquadah Reactor multiblock.

## Resources, machines and logistics

Covers **217 unique registered IDs** (222 TSV rows: 201 items, 15 chemicals, and 6 fluid blocks — 5 fluid blocks share IDs with chemicals). All storage, transfer, and decay numbers below come from the runtime config files under `config/Mekanism-Extras/` (identical in both the server snapshot and Prism client).

### Naquadah ore, storage, and processing intermediates

| Name | ID | Notes |
| --- | --- | --- |
| Naquadah Ore | `mekanism_extras:naquadah_ore` | Overworld bedrock-layer vein (`#c:ores_in_ground/bedrock`, `#neoforge:needs_netherite_tool`, incorrect for diamond and below). Configured in `Mekanism/world.toml` `[naquadah.small]`: 8/chunk, max vein 4, Y `-62` to `-59` (`TRAPEZOID`). Also obtainable via `mekanism_utilities:meteor_collector/naquadah` (60% chance from `dust_naquadah` + `deepslate` + 1,000,000 mB fusion fuel). |
| End Naquadah Ore | `mekanism_extras:end_naquadah_ore` | End void-layer vein (`#c:ores_in_ground/end_stone`, `#neoforge:needs_netherite_tool`). Configured in `Mekanism/world.toml` `[naquadah.middle]`: 24/chunk, max vein 6, Y `10` to `30` (`TRAPEZOID`). Also crafted via `mekanism:combining` (`12× c:raw_materials/naquadah` + `1× c:end_stones`). |
| Raw Naquadah | `mekanism_extras:raw_naquadah` | Dropped by both naquadah ores; also obtained from `block_raw_naquadah` uncrafting or metallurgic infusing. |
| Raw Naquadah Block | `mekanism_extras:block_raw_naquadah` | 9× `raw_naquadah` storage block; feeds clump/dust/etc. processing recipes. |
| Naquadah Block | `mekanism_extras:block_naquadah` | 9× `ingot_naquadah` storage block. |
| Naquadah Ingot | `mekanism_extras:ingot_naquadah` | Smelted/blasted from ore, raw ore, or dust; used in `naquadah_hexafluoride` dissolution and 18 pack recipes (e.g. Advanced AE upgrades). |
| Nugget Naquadah | `mekanism_extras:nugget_naquadah` | 1/9 of `ingot_naquadah`; used in 3 cross-mod recipes. |
| Naquadah Dust | `mekanism_extras:dust_naquadah` | From crushing/enriching ores or ingots; used in `naquadah_hohlraum`, `mekanism_utilities` meteor collector, and `irons_spellbooks:filling/arcane_essence`. |
| Dirty Naquadah Dust | `mekanism_extras:dirty_dust_naquadah` | Crushed from `clump_naquadah` (Mekanism crushing or Ars Nouveau crush via `ars_unification`). |
| Naquadah Clump | `mekanism_extras:clump_naquadah` | Purified from ore, raw ore, or `shard_naquadah`. |
| Naquadah Shard | `mekanism_extras:shard_naquadah` | Injected from ore/raw ore or [Mekanism Atomic Additions](mekanism-atomic-additions.md) activated crystal chains. |
| Naquadah Crystal | `mekanism_extras:crystal_naquadah` | Crystallized from `clean_naquadah` slurry; integrates with [Mekanism Atomic Additions](mekanism-atomic-additions.md) activated crystals. |

### Alloys, enriched materials, circuits, and tier installers

| Name | ID | Notes |
| --- | --- | --- |
| Radiance Dust | `mekanism_extras:dust_radiance` | Compressing `c:dusts/glowstone` with `mekanism:uranium_oxide` (1 mB/t); feeds `enriched_radiance` and `radiance` infuse type. |
| Enriched Osmium | `mekanism_extras:enriched_osmium` | Enriched `c:dusts/osmium`; yields 1,600 mB `mekanism:osmium` chemical (vs. 200 mB from dust). |
| Enriched Lead | `mekanism_extras:enriched_lead` | Enriched `c:dusts/lead`; yields 80 mB `mekanism_extras:lead` chemical (vs. 10 mB from dust). |
| Enriched Radiance | `mekanism_extras:enriched_radiance` | Enriched `c:dusts/radiance`; yields 80 mB `radiance` chemical (vs. 10 mB from dust). |
| Enriched Thermonuclear | `mekanism_extras:enriched_thermonuclear` | PRC: `enriched_radiance` + 120 mB lava + 120 mB `molten_thermonuclear` (60 t); yields 40 mB `thermonuclear` chemical. |
| Enriched Shining | `mekanism_extras:enriched_shining` | Antiprotonic Nucleosynthesizer: `enriched_thermonuclear` + 1 mB `mekanism:antimatter` (2,000 t); yields 40 mB `shining` chemical. |
| Enriched Spectrum | `mekanism_extras:enriched_spectrum` | Compressing `enriched_shining` with `mekanism:antimatter` (1 mB/t); yields 50 mB `spectrum` chemical. |
| Radiance Alloy | `mekanism_extras:alloy_radiance` | Tier 1 extra alloy (`#c:alloys/absolute`): metallurgic infusing `mekanism:alloys/atomic` + 40 mB `radiance`. |
| Thermonuclear Alloy | `mekanism_extras:alloy_thermonuclear` | Tier 2 extra alloy (`#c:alloys/supreme`): metallurgic infusing `alloy_radiance` + 120 mB `thermonuclear`. |
| Shining Alloy | `mekanism_extras:alloy_shining` | Tier 3 extra alloy (`#c:alloys/cosmic`): metallurgic infusing `alloy_thermonuclear` + 160 mB `shining`. |
| Spectrum Alloy | `mekanism_extras:alloy_spectrum` | Tier 4 extra alloy (`#c:alloys/infinite`): metallurgic infusing `alloy_shining` + 200 mB `spectrum`. |
| Absolute Control Circuit | `mekanism_extras:absolute_control_circuit` | `c:circuits/ultimate` + 2× `alloy_radiance` (shaped) or +240 mB `radiance` (infusing). |
| Supreme Control Circuit | `mekanism_extras:supreme_control_circuit` | `c:circuits/absolute` + 2× `alloy_thermonuclear` (shaped) or +720 mB `thermonuclear` (infusing). |
| Cosmic Control Circuit | `mekanism_extras:cosmic_control_circuit` | `c:circuits/supreme` + 2× `alloy_shining` (shaped) or +1,120 mB `shining` (infusing). |
| Infinite Control Circuit | `mekanism_extras:infinite_control_circuit` | `c:circuits/cosmic` + 2× `alloy_spectrum` (shaped) or +1,400 mB `spectrum` (infusing). |
| Absolute Tier Installer | `mekanism_extras:absolute_tier_installer` | Upgrades placed Ultimate factories/machines to Absolute (11 slots). Shaped: `alloy_radiance`, `absolute_control_circuit`, emerald, planks. |
| Supreme Tier Installer | `mekanism_extras:supreme_tier_installer` | Upgrades Absolute to Supreme (13 slots). Shaped: `alloy_thermonuclear`, `supreme_control_circuit`, netherite ingot, planks. |
| Cosmic Tier Installer | `mekanism_extras:cosmic_tier_installer` | Upgrades Supreme to Cosmic (15 slots). Shaped: `alloy_shining`, `cosmic_control_circuit`, refined obsidian ingot, planks. |
| Infinite Tier Installer | `mekanism_extras:infinite_tier_installer` | Upgrades Cosmic to Infinite (17 slots). Shaped: `alloy_spectrum`, `infinite_control_circuit`, plutonium pellet, polonium pellet, planks. |

### Chemicals, fluid blocks, and buckets

Five fluid blocks share their exact registry ID with a chemical (`fluorinated_naquadah_uranium_fuel`, `naquadah_hexafluoride`, `polonium-208`, `rich_naquadah_fuel`, `rich_uranium_fuel`); `polonium_containing_solution` is a fluid block whose gas counterpart is `polonium_containing_steam`. All six fluids have 1:1 Rotary Condensentrator recipes (`mekanism_extras:rotary/*`). Their buckets have no crafting recipe or loot entry because they are standard fluid buckets filled from the fluid blocks/tanks.

| Name | ID | Notes |
| --- | --- | --- |
| Clean Naquadah Slurry | `mekanism_extras:clean_naquadah` | Clean slurry mapped to `#c:ores/naquadah` in `data/mekanism/data_maps/mekanism/chemical/chemical_solid_tag.json`; crystallizes to `crystal_naquadah`. |
| Dirty Naquadah Slurry | `mekanism_extras:dirty_naquadah` | Dirty slurry from dissolving naquadah ore/raw ore; washed to `clean_naquadah`. |
| Fluorinated Naquadah Uranium Fuel | `mekanism_extras:fluorinated_naquadah_uranium_fuel` | Chemical + fluid block (hardness 100). Chemical infusing: `1 mB uranium_hexafluoride` + `1 mB naquadah_hexafluoride` → `2 mB`. |
| Lead | `mekanism_extras:lead` | Infuse type (`#mekanism_extras:lead`); 10 mB from lead dust, 80 mB from `enriched_lead`. Used for `naquadah_hohlraum` and `lead_coated_laser_focus_matrix`. |
| Molten Thermonuclear | `mekanism_extras:molten_thermonuclear` | PRC output: 1× netherite ingot + 500 mB lava + 500 mB `mekanism:superheated_sodium` (900 t, 1,000 J) → 240 mB. |
| Naquadah Hexafluoride | `mekanism_extras:naquadah_hexafluoride` | Chemical + fluid block (hardness 100). Dissolution: 1× `c:ingots/naquadah` + 6 mB/t `mekanism:hydrofluoric_acid` → 100 mB. |
| Naquadah Uranium Fuel | `mekanism_extras:naquadah_uranium_fuel` | Reactor plasma fuel. Made via PRC (200 mB `fluorinated_naquadah_uranium_fuel` + 200 mB `mekanism:osmium` + 1× osmium dust → 200 mB + 1× `shard_osmium`) or combined inside the Naquadah Reactor from `rich_naquadah_fuel` + `rich_uranium_fuel`. |
| Polonium-208 | `mekanism_extras:polonium-208` | Chemical + fluid block (hardness 100). Thermal Evaporation output: 10 mB `polonium_containing_solution` → 1 mB. |
| Polonium Containing Steam | `mekanism_extras:polonium_containing_steam` | Byproduct gas emitted by a water-cooled Naquadah Reactor; condensed in Mekanism Industrial Turbine (via `MixinTurbineMultiblockData`) into `polonium_containing_solution`. |
| radiance | `mekanism_extras:radiance` | Infuse type (`#mekanism_extras:radiance`); 10 mB from `dust_radiance`, 80 mB from `enriched_radiance`. |
| Rich Naquadah Fuel | `mekanism_extras:rich_naquadah_fuel` | Chemical + fluid block (hardness 100). Pumped from a `naquadah_hexafluoride` source block with `advanced_electric_pump` + `upgrade_ionic_membrane` (1,000 mB/source). |
| Rich Uranium Fuel | `mekanism_extras:rich_uranium_fuel` | Chemical + fluid block (hardness 100). Pumped from a `mekanism:uranium_hexafluoride` source block with `advanced_electric_pump` + `upgrade_ionic_membrane` (1,000 mB/source). |
| shining | `mekanism_extras:shining` | Infuse type (`#mekanism_extras:shining`); 40 mB from `enriched_shining`. |
| spectrum | `mekanism_extras:spectrum` | Infuse type (`#mekanism_extras:spectrum`); 50 mB from `enriched_spectrum`. |
| thermonuclear | `mekanism_extras:thermonuclear` | Infuse type (`#mekanism_extras:thermonuclear`); 40 mB from `enriched_thermonuclear`. |
| Polonium Containing Solution | `mekanism_extras:polonium_containing_solution` | Fluid block (hardness 100). Condensed from `polonium_containing_steam` in a turbine or via `rotary/polonium_containing`; evaporates 10:1 into `polonium-208`. |
| Liquid fluorinated Naquadah Uranium Fuel Bucket | `mekanism_extras:fluorinated_naquadah_uranium_fuel_bucket` | Fluid bucket for `mekanism_extras:fluorinated_naquadah_uranium_fuel` (filled from fluid block/tank; no crafting recipe). |
| Liquid Naquadah Hexafluoride Bucket | `mekanism_extras:naquadah_hexafluoride_bucket` | Fluid bucket for `mekanism_extras:naquadah_hexafluoride` (filled from fluid block/tank; no crafting recipe). |
| Liquid Polonium-208 Bucket | `mekanism_extras:polonium-208_bucket` | Fluid bucket for `mekanism_extras:polonium-208` (filled from fluid block/tank; no crafting recipe). |
| Liquid Polonium Containing Solution Bucket | `mekanism_extras:polonium_containing_solution_bucket` | Fluid bucket for `mekanism_extras:polonium_containing_solution` (filled from fluid block/tank; no crafting recipe). |
| Liquid Rich Naquadah Fuel Bucket | `mekanism_extras:rich_naquadah_fuel_bucket` | Fluid bucket for `mekanism_extras:rich_naquadah_fuel` (filled from fluid block/tank; no crafting recipe). |
| Liquid Rich Uranium Fuel Bucket | `mekanism_extras:rich_uranium_fuel_bucket` | Fluid bucket for `mekanism_extras:rich_uranium_fuel` (filled from fluid block/tank; no crafting recipe). |

### Upgrades and standalone machines

| Name | ID | Notes |
| --- | --- | --- |
| Advanced Electric Pump | `mekanism_extras:advanced_electric_pump` | Upgraded Electric Pump (`mekanism:electric_pump` + 2× `c:alloys/supreme` + 3× buckets + 3× osmium blocks). Base storage 400,000 J (`machine-storage.toml`), energy/op 1,000 J (`machine-usage.toml`), 10,000,000 mB internal tank. With Filter Upgrade extracts 100 mB Heavy Water per water block (`general.toml`). With Ionic Membrane Upgrade converts `naquadah_hexafluoride` → `rich_naquadah_fuel` (1,000 mB) and `mekanism:uranium_hexafluoride` → `rich_uranium_fuel` (1,000 mB). |
| Stack Upgrade | `mekanism_extras:upgrade_stack` | Max 8 per machine (`ExtraUpgrade.STACK`). Multiplies parallel operations exponentially: `2^n` (2× at 1, up to **256×** at 8). Shaped: `alloy_thermonuclear`, `c:chests`, `c:glass_blocks/cheap`. |
| Ionic Membrane Upgrade | `mekanism_extras:upgrade_ionic_membrane` | Max 1 (`ExtraUpgrade.IONIC_MEMBRANE`). Enables `advanced_electric_pump` to filter `rich_naquadah_fuel` / `rich_uranium_fuel` from hexafluoride source blocks. Shaped: `alloy_shining`, `mekanism:hdpe_sheet`, `c:glass_blocks/cheap`. |
| Creative Upgrade | `mekanism_extras:upgrade_creative` | Max 1 (`ExtraUpgrade.CREATIVE`). Sets energy usage to 0 J/t, energy capacity to `Long.MAX_VALUE`, processing time and auto-eject delay to 0 t, and Digital Miner delay to 0 t. **No recipe, loot, or trade in runtime data** (creative-only). |

### Naquadah Reactor and Reinforced Induction Matrix

The Naquadah Reactor (`com.jerry.genextras`) registers only when `mekanismgenerators` is loaded (present in this pack). `NaquadahReactorValidator` uses a **9×9×9** `VoxelCuboid` structure. Defaults in `generators.toml`: `energyPerFusionFuel` = 10,000,000 J, `thermocoupleEfficiency` = 0.1, `casingThermalConductivity` = 0.1, `waterHeatingRatio` = 0.3, `fuelCapacity` = 1,000 mB, `energyCapacity` = 10,000,000,000 J, `waterPerInjection` = 1,000,000 mB, `poloniumPerInjection` = 100,000,000 mB.

| Name | ID | Notes |
| --- | --- | --- |
| Naquadah Reactor Casing | `mekanism_extras:naquadah_reactor_casing` | Radiation-proof multiblock frame. Nucleosynthesizing: `1× c:storage_blocks/lead` + 1 mB `mekanism:antimatter` (3,000 t). |
| Naquadah Reactor Controller | `mekanism_extras:naquadah_reactor_controller` | Multiblock controller. Shaped: 5× casing, 2× `c:circuits/cosmic`, `absolute_chemical_tank`, glass pane. Also consumed by `mekanism_utilities:small_digital_assembler/compact_naquadah_reactor`. |
| Naquadah Reactor Port | `mekanism_extras:naquadah_reactor_port` | 4× per craft (4× casing + `c:circuits/cosmic`). Transfers chemicals and energy. |
| Naquadah Reactor Logic Adapter | `mekanism_extras:naquadah_reactor_logic_adapter` | Redstone/logic interface (casing + 4× redstone). |
| Lead Coated Laser Focus Matrix | `mekanism_extras:lead_coated_laser_focus_matrix` | Radiation-shielded laser ignition block. Metallurgic infusing: `mekanismgenerators:laser_focus_matrix` + 40 mB `mekanism_extras:lead`. |
| Naquadah Hohlraum | `mekanism_extras:naquadah_hohlraum` | Ignition fuel capsule (capacity 100 mB, fill rate 1 mB/t). Metallurgic infusing: 4× `c:dusts/naquadah` + 10 mB `mekanism_extras:lead`. |
| Reinforced Induction Casing | `mekanism_extras:reinforced_induction_casing` | 4× per craft (`induction_casing` + `steel_casing` + `energy_tablet`). Shell block for the Reinforced Induction Matrix multiblock. |
| Reinforced Induction Port | `mekanism_extras:reinforced_induction_port` | 2× per craft (4× `reinforced_induction_casing` + `c:circuits/elite`). Energy I/O valve for Reinforced Induction Matrix. |

### Tiered storage, waste barrels, induction parts, and QIO drives

| Name | ID | Notes |
| --- | --- | --- |
| Absolute Bin | `mekanism_extras:absolute_bin` | Stores 1,048,576 items. |
| Supreme Bin | `mekanism_extras:supreme_bin` | Stores 8,388,608 items. |
| Cosmic Bin | `mekanism_extras:cosmic_bin` | Stores 134,217,728 items. |
| Infinite Bin | `mekanism_extras:infinite_bin` | Stores 2,147,483,647 items. |
| Absolute Fluid Tank | `mekanism_extras:absolute_fluid_tank` | Stores 4,096,000 mB; output 2,048,000 mB/t. |
| Supreme Fluid Tank | `mekanism_extras:supreme_fluid_tank` | Stores 32,768,000 mB; output 16,384,000 mB/t. |
| Cosmic Fluid Tank | `mekanism_extras:cosmic_fluid_tank` | Stores 262,144,000 mB; output 131,072,000 mB/t. |
| Infinite Fluid Tank | `mekanism_extras:infinite_fluid_tank` | Stores 2,097,152,000 mB; output 1,048,576,000 mB/t. |
| Absolute Chemical Tank | `mekanism_extras:absolute_chemical_tank` | Stores 131,072,000 mB; output 65,536,000 mB/t. |
| Supreme Chemical Tank | `mekanism_extras:supreme_chemical_tank` | Stores 4,194,304,000 mB; output 2,097,150,000 mB/t. |
| Cosmic Chemical Tank | `mekanism_extras:cosmic_chemical_tank` | Stores 268,435,456,000 mB; output 134,217,728,000 mB/t. |
| Infinite Chemical Tank | `mekanism_extras:infinite_chemical_tank` | Stores 34,359,738,368,000 mB; output 17,179,869,184,000 mB/t. |
| Absolute Energy Cube | `mekanism_extras:absolute_energy_cube` | Stores 1,024,000,000 J; output 1,024,000 J/t. |
| Supreme Energy Cube | `mekanism_extras:supreme_energy_cube` | Stores 4,096,000,000 J; output 4,096,000 J/t. |
| Cosmic Energy Cube | `mekanism_extras:cosmic_energy_cube` | Stores 16,384,000,000 J; output 16,384,000 J/t. |
| Infinite Energy Cube | `mekanism_extras:infinite_energy_cube` | Stores 65,536,000,000 J; output 65,536,000 J/t. |
| Absolute Induction Cell | `mekanism_extras:absolute_induction_cell` | Stores 32,768,000,000,000 J inside Reinforced Induction Matrix. |
| Supreme Induction Cell | `mekanism_extras:supreme_induction_cell` | Stores 262,144,000,000,000 J inside Reinforced Induction Matrix. |
| Cosmic Induction Cell | `mekanism_extras:cosmic_induction_cell` | Stores 2,097,152,000,000,000 J inside Reinforced Induction Matrix. |
| Infinite Induction Cell | `mekanism_extras:infinite_induction_cell` | Stores 9,223,372,036,854,775,807 J inside Reinforced Induction Matrix. |
| Absolute Induction Provider | `mekanism_extras:absolute_induction_provider` | Transfers 1,048,576,000 J/t inside Reinforced Induction Matrix. |
| Supreme Induction Provider | `mekanism_extras:supreme_induction_provider` | Transfers 8,388,608,000 J/t inside Reinforced Induction Matrix. |
| Cosmic Induction Provider | `mekanism_extras:cosmic_induction_provider` | Transfers 67,108,864,000 J/t inside Reinforced Induction Matrix. |
| Infinite Induction Provider | `mekanism_extras:infinite_induction_provider` | Transfers 536,870,912,000 J/t inside Reinforced Induction Matrix. |
| Absolute Radioactive Waste Barrel | `mekanism_extras:absolute_radioactive_waste_barrel` | Stores 2,048,000 mB; decays 4 mB every 20 t. |
| Supreme Radioactive Waste Barrel | `mekanism_extras:supreme_radioactive_waste_barrel` | Stores 8,192,000 mB; decays 16 mB every 10 t. |
| Cosmic Radioactive Waste Barrel | `mekanism_extras:cosmic_radioactive_waste_barrel` | Stores 32,768,000 mB; decays 64 mB every 5 t. |
| Infinite Radioactive Waste Barrel | `mekanism_extras:infinite_radioactive_waste_barrel` | Stores 131,072,000 mB; decays 256 mB every 5 t. |
| Collapse QIO Drive | `mekanism_extras:qio_drive_collapse` | Stores 512,000,000,000 items / 131,072 types. Upgraded from `mekanism:qio_drive_supermassive` + 4× lead + 1× antimatter pellet. |
| Gamma QIO Drive | `mekanism_extras:qio_drive_gamma` | Stores 65,536,000,000,000 items / 2,097,152 types. Upgraded from `qio_drive_collapse` + 4× lead + 1× antimatter pellet. |
| Black Hole QIO Drive | `mekanism_extras:qio_drive_black_hole` | Stores 33,554,432,000,000,000 items / 33,554,432 types. Upgraded from `qio_drive_gamma` + 4× lead + 1× antimatter pellet. |
| Singularity QIO Drive | `mekanism_extras:qio_drive_singularity` | Stores 9,223,372,036,854,775,807 items / 2,147,483,647 types. Upgraded from `qio_drive_black_hole` + 4× lead + 1× antimatter pellet. |

### Tiered transmitters

| Name | ID | Notes |
| --- | --- | --- |
| Absolute Universal Cable | `mekanism_extras:absolute_universal_cable` | Buffer 65,536,000 J. |
| Supreme Universal Cable | `mekanism_extras:supreme_universal_cable` | Buffer 524,288,000 J. |
| Cosmic Universal Cable | `mekanism_extras:cosmic_universal_cable` | Buffer 4,194,304,000 J. |
| Infinite Universal Cable | `mekanism_extras:infinite_universal_cable` | Buffer 33,554,432,000 J. |
| Absolute Mechanical Pipe | `mekanism_extras:absolute_mechanical_pipe` | Capacity 1,024,000 mB; pull 256,000 mB/t. |
| Supreme Mechanical Pipe | `mekanism_extras:supreme_mechanical_pipe` | Capacity 8,192,000 mB; pull 2,048,000 mB/t. |
| Cosmic Mechanical Pipe | `mekanism_extras:cosmic_mechanical_pipe` | Capacity 65,536,000 mB; pull 16,384,000 mB/t. |
| Infinite Mechanical Pipe | `mekanism_extras:infinite_mechanical_pipe` | Capacity 524,288,000 mB; pull 131,072,000 mB/t. |
| Absolute Pressurized Tube | `mekanism_extras:absolute_pressurized_tube` | Capacity 8,192,000 mB; pull 2,048,000 mB/t. |
| Supreme Pressurized Tube | `mekanism_extras:supreme_pressurized_tube` | Capacity 65,536,000 mB; pull 16,384,000 mB/t. |
| Cosmic Pressurized Tube | `mekanism_extras:cosmic_pressurized_tube` | Capacity 524,288,000 mB; pull 131,072,000 mB/t. |
| Infinite Pressurized Tube | `mekanism_extras:infinite_pressurized_tube` | Capacity 4,194,304,000 mB; pull 1,048,576,000 mB/t. |
| Absolute Logistical Transporter | `mekanism_extras:absolute_logistical_transporter` | Speed 55 (5× m/s); pull 128 items/0.5 s. |
| Supreme Logistical Transporter | `mekanism_extras:supreme_logistical_transporter` | Speed 60 (5× m/s); pull 256 items/0.5 s. |
| Cosmic Logistical Transporter | `mekanism_extras:cosmic_logistical_transporter` | Speed 70 (5× m/s); pull 512 items/0.5 s. |
| Infinite Logistical Transporter | `mekanism_extras:infinite_logistical_transporter` | Speed 100 (5× m/s); pull 1,024 items/0.5 s. |
| Absolute Thermodynamic Conductor | `mekanism_extras:absolute_thermodynamic_conductor` | Conduction 10; heat capacity 1; insulation 400,000. |
| Supreme Thermodynamic Conductor | `mekanism_extras:supreme_thermodynamic_conductor` | Conduction 15; heat capacity 1; insulation 800,000. |
| Cosmic Thermodynamic Conductor | `mekanism_extras:cosmic_thermodynamic_conductor` | Conduction 20; heat capacity 1; insulation 1,000,000. |
| Infinite Thermodynamic Conductor | `mekanism_extras:infinite_thermodynamic_conductor` | Conduction 25; heat capacity 1; insulation 4,000,000. |

### Tiered factories (100 blocks)

`ExtraFactoryTier` defines 4 tiers above Ultimate: **Absolute (11 slots)**, **Supreme (13)**, **Cosmic (15)**, and **Infinite (17)**. Nine factory families extend core [Mekanism](mekanism.md) machines (36 blocks); sixteen additional families are registered via [Mekanism: More Machine](mekanism-more-machine.md) (`mekmm`) integration (64 blocks, `data/mekanism_extras/recipe/compat/mekmm/`). Each factory preserves Mekanism component data via `mekanism:mek_data` recipes and supports `Speed`, `Energy`, `Muffling`, `Stack`, and `Creative` upgrades (plus `Chemical` where applicable).

| Name | ID | Notes |
| --- | --- | --- |
| Absolute Smelting Factory | `mekanism_extras:absolute_smelting_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_smelting_factory`. |
| Supreme Smelting Factory | `mekanism_extras:supreme_smelting_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_smelting_factory`. |
| Cosmic Smelting Factory | `mekanism_extras:cosmic_smelting_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_smelting_factory`. |
| Infinite Smelting Factory | `mekanism_extras:infinite_smelting_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Enriching Factory | `mekanism_extras:absolute_enriching_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_enriching_factory`. |
| Supreme Enriching Factory | `mekanism_extras:supreme_enriching_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_enriching_factory`. |
| Cosmic Enriching Factory | `mekanism_extras:cosmic_enriching_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_enriching_factory`. |
| Infinite Enriching Factory | `mekanism_extras:infinite_enriching_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Crushing Factory | `mekanism_extras:absolute_crushing_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_crushing_factory`. |
| Supreme Crushing Factory | `mekanism_extras:supreme_crushing_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_crushing_factory`. |
| Cosmic Crushing Factory | `mekanism_extras:cosmic_crushing_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_crushing_factory`. |
| Infinite Crushing Factory | `mekanism_extras:infinite_crushing_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Compressing Factory | `mekanism_extras:absolute_compressing_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_compressing_factory`. |
| Supreme Compressing Factory | `mekanism_extras:supreme_compressing_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_compressing_factory`. |
| Cosmic Compressing Factory | `mekanism_extras:cosmic_compressing_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_compressing_factory`. |
| Infinite Compressing Factory | `mekanism_extras:infinite_compressing_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Combining Factory | `mekanism_extras:absolute_combining_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_combining_factory`. |
| Supreme Combining Factory | `mekanism_extras:supreme_combining_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_combining_factory`. |
| Cosmic Combining Factory | `mekanism_extras:cosmic_combining_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_combining_factory`. |
| Infinite Combining Factory | `mekanism_extras:infinite_combining_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Purifying Factory | `mekanism_extras:absolute_purifying_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_purifying_factory`. |
| Supreme Purifying Factory | `mekanism_extras:supreme_purifying_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_purifying_factory`. |
| Cosmic Purifying Factory | `mekanism_extras:cosmic_purifying_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_purifying_factory`. |
| Infinite Purifying Factory | `mekanism_extras:infinite_purifying_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Injecting Factory | `mekanism_extras:absolute_injecting_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_injecting_factory`. |
| Supreme Injecting Factory | `mekanism_extras:supreme_injecting_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_injecting_factory`. |
| Cosmic Injecting Factory | `mekanism_extras:cosmic_injecting_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_injecting_factory`. |
| Infinite Injecting Factory | `mekanism_extras:infinite_injecting_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Infusing Factory | `mekanism_extras:absolute_infusing_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_infusing_factory`. |
| Supreme Infusing Factory | `mekanism_extras:supreme_infusing_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_infusing_factory`. |
| Cosmic Infusing Factory | `mekanism_extras:cosmic_infusing_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_infusing_factory`. |
| Infinite Infusing Factory | `mekanism_extras:infinite_infusing_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Sawing Factory | `mekanism_extras:absolute_sawing_factory` | Core Mekanism factory tier; 11 parallel slots. Upgrades to `supreme_sawing_factory`. |
| Supreme Sawing Factory | `mekanism_extras:supreme_sawing_factory` | Core Mekanism factory tier; 13 parallel slots. Upgrades to `cosmic_sawing_factory`. |
| Cosmic Sawing Factory | `mekanism_extras:cosmic_sawing_factory` | Core Mekanism factory tier; 15 parallel slots. Upgrades to `infinite_sawing_factory`. |
| Infinite Sawing Factory | `mekanism_extras:infinite_sawing_factory` | Core Mekanism factory tier; 17 parallel slots. |
| Absolute Centrifuging Factory | `mekanism_extras:absolute_centrifuging_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_centrifuging_factory`. |
| Supreme Centrifuging Factory | `mekanism_extras:supreme_centrifuging_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_centrifuging_factory`. |
| Cosmic Centrifuging Factory | `mekanism_extras:cosmic_centrifuging_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_centrifuging_factory`. |
| Infinite Centrifuging Factory | `mekanism_extras:infinite_centrifuging_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Crystallizing Factory | `mekanism_extras:absolute_crystallizing_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_crystallizing_factory`. |
| Supreme Crystallizing Factory | `mekanism_extras:supreme_crystallizing_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_crystallizing_factory`. |
| Cosmic Crystallizing Factory | `mekanism_extras:cosmic_crystallizing_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_crystallizing_factory`. |
| Infinite Crystallizing Factory | `mekanism_extras:infinite_crystallizing_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Dissolving Factory | `mekanism_extras:absolute_dissolving_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_dissolving_factory`. |
| Supreme Dissolving Factory | `mekanism_extras:supreme_dissolving_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_dissolving_factory`. |
| Cosmic Dissolving Factory | `mekanism_extras:cosmic_dissolving_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_dissolving_factory`. |
| Infinite Dissolving Factory | `mekanism_extras:infinite_dissolving_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Lathe Factory | `mekanism_extras:absolute_lathing_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_lathing_factory`. |
| Supreme Lathe Factory | `mekanism_extras:supreme_lathing_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_lathing_factory`. |
| Cosmic Lathe Factory | `mekanism_extras:cosmic_lathing_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_lathing_factory`. |
| Infinite Lathe Factory | `mekanism_extras:infinite_lathing_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Liquifying Factory | `mekanism_extras:absolute_liquifying_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_liquifying_factory`. |
| Supreme Liquifying Factory | `mekanism_extras:supreme_liquifying_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_liquifying_factory`. |
| Cosmic Liquifying Factory | `mekanism_extras:cosmic_liquifying_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_liquifying_factory`. |
| Infinite Liquifying Factory | `mekanism_extras:infinite_liquifying_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Oxidizing Factory | `mekanism_extras:absolute_oxidizing_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_oxidizing_factory`. |
| Supreme Oxidizing Factory | `mekanism_extras:supreme_oxidizing_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_oxidizing_factory`. |
| Cosmic Oxidizing Factory | `mekanism_extras:cosmic_oxidizing_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_oxidizing_factory`. |
| Infinite Oxidizing Factory | `mekanism_extras:infinite_oxidizing_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Painting Factory | `mekanism_extras:absolute_painting_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_painting_factory`. |
| Supreme Painting Factory | `mekanism_extras:supreme_painting_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_painting_factory`. |
| Cosmic Painting Factory | `mekanism_extras:cosmic_painting_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_painting_factory`. |
| Infinite Painting Factory | `mekanism_extras:infinite_painting_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Pigment Extracting Factory | `mekanism_extras:absolute_pigment_extracting_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_pigment_extracting_factory`. |
| Supreme Pigment Extracting Factory | `mekanism_extras:supreme_pigment_extracting_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_pigment_extracting_factory`. |
| Cosmic Pigment Extracting Factory | `mekanism_extras:cosmic_pigment_extracting_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_pigment_extracting_factory`. |
| Infinite Pigment Extracting Factory | `mekanism_extras:infinite_pigment_extracting_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Planting Factory | `mekanism_extras:absolute_planting_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_planting_factory`. |
| Supreme Planting Factory | `mekanism_extras:supreme_planting_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_planting_factory`. |
| Cosmic Planting Factory | `mekanism_extras:cosmic_planting_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_planting_factory`. |
| Infinite Planting Factory | `mekanism_extras:infinite_planting_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Pressing Factory | `mekanism_extras:absolute_pressing_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_pressing_factory`. |
| Supreme Pressing Factory | `mekanism_extras:supreme_pressing_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_pressing_factory`. |
| Cosmic Pressing Factory | `mekanism_extras:cosmic_pressing_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_pressing_factory`. |
| Infinite Pressing Factory | `mekanism_extras:infinite_pressing_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Pressurised Reacting Factory | `mekanism_extras:absolute_pressurised_reacting_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_pressurised_reacting_factory`. |
| Supreme Pressurised Reacting Factory | `mekanism_extras:supreme_pressurised_reacting_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_pressurised_reacting_factory`. |
| Cosmic Pressurised Reacting Factory | `mekanism_extras:cosmic_pressurised_reacting_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_pressurised_reacting_factory`. |
| Infinite Pressurised Reacting Factory | `mekanism_extras:infinite_pressurised_reacting_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Recycling Factory | `mekanism_extras:absolute_recycling_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_recycling_factory`. |
| Supreme Recycling Factory | `mekanism_extras:supreme_recycling_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_recycling_factory`. |
| Cosmic Recycling Factory | `mekanism_extras:cosmic_recycling_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_recycling_factory`. |
| Infinite Recycling Factory | `mekanism_extras:infinite_recycling_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Replicating Factory | `mekanism_extras:absolute_replicating_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_replicating_factory`. |
| Supreme Replicating Factory | `mekanism_extras:supreme_replicating_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_replicating_factory`. |
| Cosmic Replicating Factory | `mekanism_extras:cosmic_replicating_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_replicating_factory`. |
| Infinite Replicating Factory | `mekanism_extras:infinite_replicating_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Rolling Mill Factory | `mekanism_extras:absolute_rolling_mill_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_rolling_mill_factory`. |
| Supreme Rolling Mill Factory | `mekanism_extras:supreme_rolling_mill_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_rolling_mill_factory`. |
| Cosmic Rolling Mill Factory | `mekanism_extras:cosmic_rolling_mill_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_rolling_mill_factory`. |
| Infinite Rolling Mill Factory | `mekanism_extras:infinite_rolling_mill_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Stamping Factory | `mekanism_extras:absolute_stamping_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_stamping_factory`. |
| Supreme Stamping Factory | `mekanism_extras:supreme_stamping_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_stamping_factory`. |
| Cosmic Stamping Factory | `mekanism_extras:cosmic_stamping_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_stamping_factory`. |
| Infinite Stamping Factory | `mekanism_extras:infinite_stamping_factory` | `mekmm` compat factory tier; 17 parallel slots. |
| Absolute Washing Factory | `mekanism_extras:absolute_washing_factory` | `mekmm` compat factory tier; 11 parallel slots. Upgrades to `supreme_washing_factory`. |
| Supreme Washing Factory | `mekanism_extras:supreme_washing_factory` | `mekmm` compat factory tier; 13 parallel slots. Upgrades to `cosmic_washing_factory`. |
| Cosmic Washing Factory | `mekanism_extras:cosmic_washing_factory` | `mekmm` compat factory tier; 15 parallel slots. Upgrades to `infinite_washing_factory`. |
| Infinite Washing Factory | `mekanism_extras:infinite_washing_factory` | `mekmm` compat factory tier; 17 parallel slots. |

## In this pack

- **Version & side:** `mekanism_extras-1.21.1-1.4.2.jar` (`side = "both"`), CurseForge project `1026040` / file `9476799`, SHA-1 `aa4d6ddb0d25c596ccb7c369b3d2b6110a9867b1`.
- **Configs:** No `pack/config/Mekanism-Extras/` overrides are committed; the pack runs the mod's default values across `general.toml`, `generators.toml`, `machine-storage.toml`, `machine-usage.toml`, and `tiers.toml`. Naquadah worldgen uses default values inside `Mekanism/world.toml` (`shouldGenerate = true` for both small and middle veins).
- **Pack overrides:** `pack/global_packs/required_data/lead-leylines-orphan-loot/data/mekanism_extras/loot_table/blocks/` replaces four unregistered chemical-infusing factory loot tables with `minecraft:empty`.
- **Built-in resource pack:** The jar ships an optional pack labeled `MekE: Stop the flashing!` to disable flashing animations on Cosmic/Infinite items and blocks.

### Problems found

- **Doc drift — `mekmm` is not JarJar'd inside Mekanism Extras:** `docs/mods/load-fixes-inventory.md` and `docs/mods/phase2-followups.md` state that `mekmm` is bundled as a JarJar inside `mekanism-extras`. In 1.4.2, `mekanism_extras-1.21.1-1.4.2.jar` has **no** `META-INF/jarjar/` directory; it declares `mekmm` `[1.4.0,)` as an optional dependency, and `mekmm` is installed separately via `pack/mods/mekanism-more-machine.pw.toml` (`mekmm-1.21.1-1.4.2.jar`).
- **Missing active LED parent models (5 models):** `assets/mekanism_extras/models/block/factory/lathing/active/{absolute,supreme,cosmic,infinite}.json` and `painting/active/infinite.json` reference `mekanism_extras:block/factory/front_led/active/{basic,advanced,elite,ultimate}`, which do not exist inside this jar (only `{absolute,supreme,cosmic,infinite}.json` exist). Matches `docs/mods/known-client-asset-issues.md`.
- **Dead item model texture (1 model):** `assets/mekanism_extras/models/item/supreme_electrolysis_core.json` references missing texture `mekanism_extras:item/supreme_electrolysis_core` (no corresponding registered item).
- **Orphan loot tables shipped by the jar (4 tables):** `data/mekanism_extras/loot_table/blocks/{absolute,supreme,cosmic,infinite}_chemical_infusing_factory.json` reference unregistered blocks; the pack silences them with `minecraft:empty` overrides in `lead-leylines-orphan-loot`.
- **Creative Upgrade has no survival source:** `mekanism_extras:upgrade_creative` has 0 recipes, 0 loot tables, and 0 trades in final runtime data (expected creative-only item; its advancement explicitly notes this).

## Technical behaviour

- **Metadata:** `modId = "mekanism_extras"`, version `1.4.2`, license MIT, author Lost Myself. Required: `neoforge [21.1,)`, `minecraft [1.21, 1.21.1]`, `mekanism [10.7.19,)`. Optional: `mekmm [1.4.0,)`.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Widens `ItemEntity.age`, `Entity.setLevel(Level)`, and `LogisticalTransporterBase.{recalculate,entityEntering}`.
- **Mixins (`mekextra.mixins.json`, required, Java 21):**
  - Common (18): `MixinUpgrade` & `MixinUpgradeUtils` inject `STACK` (max 8, `2^n` parallel), `IONIC_MEMBRANE` (max 1), and `CREATIVE` (max 1) into `mekanism.api.Upgrade`; `MixinMachineEnergyContainer` zeroes energy usage and sets max energy to `Long.MAX_VALUE` when `CREATIVE` is installed; `MixinTileComponentEjector` zeroes auto-eject delay with `CREATIVE`; `MixinTileEntityDigitalMiner` zeroes mining delay with `CREATIVE` and wires `ExtraUpgradeUtils` tooltips; `MixinFactory` attaches `ExtraAttributeUpgradeable` so Ultimate factories upgrade into Absolute; `MixinRecipeCacheLookupMonitor` loads saved usage for stackable constant-chemical cached recipes; `MixinTurbineMultiblockData` & `MixinTurbineChemicalTank` allow Mekanism's Industrial Turbine to accept `polonium_containing_steam` and condense it to `polonium_containing_solution`; `MixinOreType` injects `NAQUADAH` ore configs (`small` and `middle`) into Mekanism's worldgen config; `LogisticalTransporterBaseAccessor` & `MixinTransporterPathfinder` support extra-tier item routing; `MixinBinInventorySlot`, `MixinBlockEnergyCube`, `MixinMekanismBlocks`, `MixinMekanismBlockTypes` hook extra tiers into base Mekanism; `integration.mekaf.MixinAdvancedFactory` and `integration.mekmm.MixinMoreMachineFactory` hook factory upgrades for addon machines.
  - Client (4): `client.MixinMekanismRenderer`, `client.MixinRecipeViewerRecipeType`, `client.recipe_viewer.emi.MixinMekanismEmi`, `client.recipe_viewer.emi.MixinMoreMachineEmi`.
- **Naquadah Reactor injection logic:** `NaquadahReactorMultiblockData.injectFuel()` consumes equal amounts of `rich_naquadah_fuel` and `rich_uranium_fuel` (up to `injectionRate`, rounded down to an even number) to produce `naquadah_uranium_fuel` inside the reactor. Water-cooled reactors emit `polonium_containing_steam`.

## Integrations

`ExtraHooks` checks for three optional mod IDs at runtime: `mekanismgenerators` (installed), `mekmm` (installed), and `evolvedmekanism` (not installed). Cross-mod usage observed in final runtime data:

- **[Mekanism Generators](mekanism-generators.md):** Gates all `com.jerry.genextras` registrations (Naquadah Reactor blocks, `naquadah_hohlraum`, `lead_coated_laser_focus_matrix`, `polonium_containing_steam`, `polonium-208`) and turbine condensation mixins.
- **[Mekanism: More Machine](mekanism-more-machine.md) (`mekmm`):** Registers the 64 extra-tier compat factory blocks and recipes (`data/mekanism_extras/recipe/compat/mekmm/`). Note that `common/integration/mekaf/` classes provide the 8 advanced-factory types (`centrifuging`, `crystallizing`, `dissolving`, `liquifying`, `oxidizing`, `painting`, `pressurised_reacting`, `washing`) alongside the 8 `mekmm` factory types.
- **[Mekanism Atomic Additions](mekanism-atomic-additions.md):** Generates activated crystal recipes converting `crystal_naquadah` into `shard_naquadah`.
- **`mekanism_utilities`:** Adds `meteor_collector/naquadah` (alternate source of `naquadah_ore`), `processing/naquadah/raw_from_ore`, and `small_digital_assembler/compact_naquadah_reactor` (consumes `naquadah_reactor_controller` and `naquadah_reactor_port`).
- **Other pack mods:** `ars_unification` adds Ars Nouveau crushing recipes for naquadah clump/ingot; `irons_spellbooks:filling/arcane_essence` accepts `dust_naquadah` and `dust_radiance`; `advanced_ae` upgrades consume `ingot_naquadah`; the jar ships 11 advancements under `data/mekanism_extras/advancement/` and a ComputerCraft method registry (`ComputerMethodRegistry_mekextras`).

## Needs a runtime test

- Client rendering of `lathing` (Absolute/Supreme/Cosmic/Infinite) and `painting` (Infinite) active factory LEDs where `front_led/active/{basic,advanced,elite,ultimate}` aliases are missing.
- Industrial Turbine condensation of `polonium_containing_steam` → `polonium_containing_solution` with current Mekanism Generators `10.7.20.86`.
- `MekE: Stop the flashing!` built-in resource pack toggle and visual effect on Cosmic/Infinite blocks.

## Evidence

- `pack/mods/mekanism-extras.pw.toml` — `mekanism_extras-1.21.1-1.4.2.jar`, `side = "both"`, SHA-1 `aa4d6ddb0d25c596ccb7c369b3d2b6110a9867b1`, CurseForge project `1026040` / file `9476799`.
- Archive metadata inspected directly from `.cache/mod-files/aa4d6ddb0d25c596ccb7c369b3d2b6110a9867b1`: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `mekextra.mixins.json`, asset/model JSONs, and data/recipe/worldgen/loot JSONs (no `META-INF/jarjar/` directory present).
- Bytecode inspected with OpenJDK 21 `javap`: `ExtraHooks`, `ExtraFactoryTier`, `ExtraUpgrade`, `ExtraUpgradeUtils`, `ExtraAttributeUpgradeSupport`, `ExtraChemicals`, `ExtraChemicalConstants`, `GenExtraChemicals`, `TileEntityAdvancedElectricPump`, `NaquadahReactorMultiblockData`, `NaquadahReactorValidator`, `ReinforcedMatrixValidator`, `ExtraMoreMachineBlocks`, `MixinUpgrade`, `MixinUpgradeUtils`, `MixinMachineEnergyContainer`, `MixinTileComponentEjector`, `MixinTileEntityDigitalMiner`, `MixinRecipeCacheLookupMonitor`, `MixinTurbineMultiblockData`, `MixinTurbineChemicalTank`, `MixinFactory`, `MixinTransporterPathfinder`, `MixinOreType`.
- Runtime data & inventory: `docs/mods/reference/data/mekanism-extras.tsv` (222 rows / 217 unique IDs), `.cache/mod-reference/kit/lang/mekanism-extras.json` (711 keys), and `python3 scripts/mod_reference.py show` for `upgrade_creative`, `upgrade_stack`, `upgrade_ionic_membrane`, `naquadah_ore`, `end_naquadah_ore`, `naquadah_reactor_controller`.
- Runtime configs (identical between `.cache/mod-reference/server-config/` and Prism client): `Mekanism-Extras/{general,generators,machine-storage,machine-usage,tiers}.toml` and `Mekanism/world.toml` (`[naquadah]`).
- Pack overrides: `pack/global_packs/required_data/lead-leylines-orphan-loot/data/mekanism_extras/loot_table/blocks/{absolute,supreme,cosmic,infinite}_chemical_infusing_factory.json`.
- Sibling manifests checked: `pack/mods/mekanism-more-machine.pw.toml` (`mekmm-1.21.1-1.4.2.jar`) and `pack/mods/mekanism-generators.pw.toml` (`MekanismGenerators-1.21.1-10.7.20.86.jar`).
- Existing docs cross-checked: `docs/mods/load-fixes-inventory.md`, `docs/mods/phase2-followups.md`, `docs/mods/known-client-asset-issues.md`.
