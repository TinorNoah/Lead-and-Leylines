+++
path = "mods/mekagenjei-mekanism-generator-addon.pw.toml"
kind = "client"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-30
gaps = []
+++

# MekaGenJei (Mekanism Generator addon)

Client-only JEI addon (`mekagenjei`) by DevDyna that adds six small lookup categories for Mekanism and Mekanism Generators fuels, steam, radioactive chemicals, fusion fuels, and electric pump outputs. It registers no blocks, items, recipes, configs, or mixins.

## In this pack

- **Pinned build:** `mekagenjei-1.2.jar` (`side = "client"`, `sha1:922aff2f71b69d76163728dfa5bf6c664268ff9d`, CurseForge `1347827` / `7224975`).
- **Pack overrides:** none found in `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- **Config files:** none registered by the mod.
- **Six JEI categories added** (all entries are hardcoded enums in `zStatic.java`; the mod does not scan registries or addon fuels dynamically):

| Category | Lang key / UID suffix | Catalyst(s) | Entries shown |
|---|---|---|---|
| BioFuel Generator Fuels | `mekagenjei.jei.bio_fuel` | `mekanismgenerators:bio_generator` | `mekanism:bio_fuel` (200 ticks, 140 FE/tick, 28,000 FE), `mekanism:block_bio_fuel` (1,800 ticks, 140 FE/tick, 252,000 FE) |
| Gas Burning Fuels | `mekagenjei.jei.gas_burning` | `mekanismgenerators:gas_burning_generator` | `mekanism:hydrogen` (1 tick, 20,480 FE/tick, 20,480 FE), `mekanism:ethene` (40 ticks, 1,804.8 FE/tick, 72,192 FE) |
| Multiblock Turbine Fuels | `mekagenjei.jei.turbine_steam` | `turbine_casing`, `turbine_valve`, `turbine_vent`, `turbine_blade`, `turbine_rotor`, `electromagnetic_coil`, `rotational_complex`, `saturating_condenser` | `mekanism:steam` (1,000 mB icon only) |
| Radioactive Gasses | `mekagenjei.jei.radioactive_gas` | `mekanism:radioactive_waste_barrel` | `mekanism:nuclear_waste` ("Can decay"), `mekanism:spent_nuclear_waste` ("Can decay"), `mekanism:polonium`, `mekanism:plutonium` |
| Fusion Reactor Fuels | `mekagenjei.jei.fusion_fuels` | `hohlraum`, `fusion_reactor_controller`, `fusion_reactor_frame`, `fusion_reactor_logic_adapter`, `fusion_reactor_port`, `laser_focus_matrix` | `mekanismgenerators:fusion_fuel` (1,000 mB); `mekanismgenerators:deuterium` + `mekanismgenerators:tritium` (1,000 mB each) |
| Pump Production | `mekagenjei.jei.pump_output` | `mekanism:electric_pump` | `minecraft:water` (input: water) and `mekanism:heavy_water` (inputs: water + `mekanism:upgrade_filter`) |

### Problems found

- **Misleading Gas-Burning Generator display (`GasBurningCategory.java`, `FuelCategory.java`):** each entry displays a `1000L` mB chemical icon, but computes `rate = jouleToFE(energyDensity) * 256.0 / burnTicks` and `total = duration * rate`. `256.0` is Mekanism's tank-full maximum burn rate (`TileEntityGasGenerator.java:142`), so the displayed `FE/tick` and `Total FE produced` represent peak tank-full output rather than the energy contained in the shown 1,000 mB stack.
- **Unbounded label draw (`RadioactiveBarrelCategory.java`):** inherits `setXY() = Size.of(16, 16)` from `MonoGasCategory` while drawing `"Can decay"` at `x = 24, y = 2`, outside the declared category width.
- **Misleading Pump input (`PumpExtractionCategory.java`):** adds `minecraft:water` in the bottom input slot even for the `minecraft:water` output recipe (where the pump extracts water rather than transforming water into water).

## Technical behaviour

- **Entry point & JEI plugin:** `Main` (`@Mod("mekagenjei")`) has an empty constructor. `MainPlugin` (`@JeiPlugin`, UID `mekagenjei:jei_plugin`) registers the six categories, their hardcoded enum values, and their catalysts.
- **Fuel calculations (`FuelCategory`, `Numbers`):**
  - `Numbers.jouleToFE(long j)` returns `(int)(j * 2L) / 5` (integer truncation; 1 J = 0.4 FE).
  - Holding **Shift** switches duration from ticks to seconds and switches rate/total to compact `k` / `M` / `B` suffixes (`Numbers.toCompact`).
  - `BioFuelCategory` reads `MekanismGeneratorsConfig.generators.bioGeneration` (this pack's config: `350` J/t → `140` FE/tick) and hardcodes durations to `200` ticks for `mekanism:bio_fuel` and `1800` ticks (`200 * 9`) for `mekanism:block_bio_fuel`, matching `TileEntityBioGenerator.java:75`.
  - `GasBurningCategory` reads `IMekanismDataMapTypes.INSTANCE.chemicalFuel()`. In this pack's Mekanism jar (`data/mekanism/data_maps/mekanism/chemical/chemical_attribute_fuel.json`), `mekanism:hydrogen` has `burn_time = 1`, `energy = 200` J (`80` FE), and `mekanism:ethene` has `burn_time = 40`, `energy = 705` J (`282` FE).
  - `FusionFuelCategory` displays chemical inputs only, with no FE, heat, or burn-rate numbers.
  - `RadioactiveBarrelCategory` uses a hardcoded `canDecay` boolean matching the four chemicals present in Mekanism's `chemical_attribute_radioactivity.json` (`nuclear_waste` `0.01`, `spent_nuclear_waste` `0.01`, `plutonium` `0.02`, `polonium` `0.05`).
- **RecipeType UIDs:** passed `zStatic.categories.*.key()` directly (including dots, e.g., `mekagenjei:mekagenjei.jei.bio_fuel`).
- **Mixins / data / server code:** none.

## Integrations

- **Required:** [JEI](jei.md) (`jei` `[19.21.0,)`), [Mekanism](mekanism.md) (`mekanism` `[10.7.15,)`), [Mekanism Generators](mekanism-generators.md) (`mekanismgenerators` `[10.7.15,)`).
- **Other Mekanism addons:** ignored — hardcoded enums do not pick up extra generators, fuels, or radioactive chemicals added by other mods.

## Needs a runtime test

- Check how `"Can decay"` renders next to the `16×16` canvas in `RadioactiveBarrelCategory` inside JEI (clipped or overflowing visually).
- Check whether `FuelCategory` floating-point formatting (`1804.8 FE/tick`, `72192.0 FE`) and Shift-compact toggling render cleanly at `0.75F` scale.

## Evidence

- `pack/mods/mekagenjei-mekanism-generator-addon.pw.toml` — `mekagenjei-1.2.jar`, `sha1:922aff2f71b69d76163728dfa5bf6c664268ff9d`, CurseForge project `1347827` / file `7224975`, `side = "client"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `assets/mekagenjei/lang/en_us.json`, `assets/mekagenjei/textures/gui/{fuel_icons.png,pump.png}`.
- Decompiled source (`.cache/mod-reference/src/mekagenjei-mekanism-generator-addon/main/`): `Main.java`, `zStatic.java`, `client/jei/MainPlugin.java`, `client/jei/api/{BaseRecipeCategory,FuelCategory,MonoGasCategory}.java`, `client/jei/categories/{BioFuel,FusionFuel,GasBurning,PumpExtraction,RadioactiveBarrel,Turbine}Category.java`, `utils/Numbers.java`.
- Cross-checked Mekanism data & config: `Mekanism-1.21.1-10.7.20.86.jar` (`data/mekanism/data_maps/mekanism/chemical/chemical_attribute_fuel.json`, `chemical_attribute_radioactivity.json`), `.cache/mod-reference/server-config/Mekanism/generators.toml` (`bioGeneration = 350`), `TileEntityBioGenerator.java:75`, `TileEntityGasGenerator.java:142`.
- Doc lead checked: `docs/mods/utility.md:33`.
