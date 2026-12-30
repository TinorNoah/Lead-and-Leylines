+++
path = "mods/just-enough-mekanism-multiblocks.pw.toml"
kind = "client"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-30
gaps = []
+++

# Just Enough Mekanism Multiblocks

Client-only JEI addon (`jei_mekanism_multiblocks`) that adds interactive `Building [<name>]` pages to calculate block costs, stats, and 3D layer previews for Mekanism multiblock structures. It registers no blocks, items, recipes, or server-side logic; players see it as extra JEI categories on multiblock component catalysts.

## In this pack

- **Pinned build:** `JustEnoughMekanismMultiblocks-1.21.1-7.23.jar` (`side = "client"`, `sha1:b991df7554af8532d507eeccdef3797bec78f958`, CurseForge `898746` / `9068212`).
- **Pack overrides:** none found in `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- **Runtime client config:** all 14 `visible` toggles in `config/jei_mekanism_multiblocks-client.toml` are left at their default `true`.
- **Active categories in this pack (11 of 13 coded):**
  - Core `mekanism` (6): Dynamic Tank (`multiblock.mekanism.dynamic_tank`), Thermal Evaporation Plant (`multiblock.mekanism.evaporation_plant`), Thermoelectric Boiler (`multiblock.mekanism.boiler`), Supercritical Phase Shifter (`multiblock.mekanism.sps`), Induction Matrix (`multiblock.mekanism.matrix`), and Lasers (`multiblock.mekanism.lasers`).
  - `mekanismgenerators` (3): Industrial Turbine (`multiblock.mekanismgenerators.turbine`), Fission Reactor (`multiblock.mekanismgenerators.fission_reactor`), and Fusion Reactor (`multiblock.mekanismgenerators.fusion_reactor`).
  - `mekanism_extras` (2): Reinforced Induction Matrix (`multiblock.mekanism_extras.matrix`) and Naquadah Reactor (`multiblock.mekanism_extras.naquadah_reactor`, gated on both `mekanism_extras` and `mekanismgenerators`).
- **Inactive categories and hooks (optional mods not installed):**
  - `bfr` (Better Fusion Reactor): `BetterFusionReactorCategory` is not registered.
  - `evolvedmekanism`: `APTCategory` and the extra induction cell/provider catalysts in `MatrixCategory` (`evolvedMatrixVisible`) are not registered.
  - `mekanism_lasers`: tiered laser catalysts in `LasersCategory` are not added.
  - `emi`: `EMIMultiblockRecipe` and `JemiPluginMixin` are unused because this pack uses JEI without EMI.

### Problems found

- **Stale doc entry (`docs/mods/utility.md:34`):** lists `JustEnoughMekanismMultiblocks-1.21.1-7.21.jar`, whereas the pack pins `JustEnoughMekanismMultiblocks-1.21.1-7.23.jar`.

## Technical behaviour

- **JEI plugin (`JEI_MekanismMultiblocks_JeiPlugin`):** UID `jei_mekanism_multiblocks:jei_plugin`. Each category uses a `180×120` blank canvas rendered by a `MultiblockWidget` subclass with `Specs`, `Costs`, and `Results` panels. `setRecipe` mirrors the calculated cost stacks into off-screen input slots at `(9999, 9999)` (split by `getMaxStackSize()`) plus one empty output slot so JEI treats them as lookupable recipe inputs.
- **Catalysts per active category:**
  - *Dynamic Tank:* `dynamic_tank`, `dynamic_valve`, `structural_glass`.
  - *Thermal Evaporation Plant:* `thermal_evaporation_controller`, `thermal_evaporation_valve`, `thermal_evaporation_block`, `structural_glass`, plus `advanced_solar_generator` (since `mekanismgenerators` is loaded).
  - *Thermoelectric Boiler:* `boiler_casing`, `boiler_valve`, `pressure_disperser`, `superheating_element`, `structural_glass`.
  - *Supercritical Phase Shifter:* `sps_casing`, `sps_port`, `supercharged_coil`, `structural_glass`.
  - *Induction Matrix:* `induction_casing`, `induction_port`, `structural_glass`, and all four tiers (`basic`–`ultimate`) of induction cells and providers.
  - *Lasers:* `laser_amplifier`, `laser`.
  - *Industrial Turbine:* `turbine_casing`, `turbine_valve`, `turbine_vent`, `rotational_complex`, `turbine_rotor`, `turbine_blade`, `pressure_disperser`, `electromagnetic_coil`, `saturating_condenser`, `structural_glass`.
  - *Fission Reactor:* `fission_reactor_casing`, `fission_reactor_port`, `fission_reactor_logic_adapter`, `fission_fuel_assembly`, `control_rod_assembly`, `reactor_glass`.
  - *Fusion Reactor:* `fusion_reactor_controller`, `fusion_reactor_frame`, `fusion_reactor_port`, `fusion_reactor_logic_adapter`, `laser_focus_matrix`, `reactor_glass`, and `hohlraum` filled with any chemical tagged `c:fusion_fuel`.
  - *Reinforced Induction Matrix (`mekanism_extras`):* `reinforced_induction_casing`, `reinforced_induction_port`, `mekanism:structural_glass`, and all four extra tiers (`absolute`, `supreme`, `cosmic`, `infinite`) of induction cells and providers.
  - *Naquadah Reactor (`mekanism_extras`):* `naquadah_reactor_controller`, `naquadah_reactor_casing`, `naquadah_reactor_port`, `naquadah_reactor_logic_adapter`, `lead_coated_laser_focus_matrix`, `mekanismgenerators:reactor_glass`, and `naquadah_hohlraum` filled with any chemical tagged `naquadah_uranium_fuel`.
- **Sub-screens:**
  - `PreviewScreen` (all categories except `LasersCategory`): renders an interactive 3D multiblock preview via `PreviewLevel`/`PreviewMesh` with mouse-drag rotation, hover block-pick tooltips, `R` to reset view, and a layer slider (`Layers: X/Y`, controlled by arrow keys or Shift+arrows).
  - `FissionLayoutScreen` (used by `FissionReactorCategory` and `BoilerCategory`): grid editor for pillar layout with max burn rate / boil efficiency preview, Reset/Clear/Save, and clipboard JSON Import/Export.
  - `EnergyEnterScreen` (used by `LasersCategory`): text input accepting suffixes such as `1000`, `100_000`, `10.5K`, `400MFE`, `1.5GJ`, converted using Mekanism's configured `EnergyUnit`.
- **Persistence:** `SavedData` writes user-edited multiblock specs to `config/jei_mekanism_multiblocks-saved_data.nbt` (compressed NBT under tag `multiblocks`), debounced by 20 client ticks (`SAVE_TIMER = 20`) in `JEI_MekanismMultiblocks_Client.onClientTick` after any change.
- **Mixins:** `jei_mekanism_multiblocks.mixin.client.json` (`defaultRequire = 0`, `compatibilityLevel = JAVA_17`) declares `jei.RecipeGuiLogicAccessor`, `jei.RecipesGuiMixin` (re-applies `ILookupState` on widget state change), and `emi.JemiPluginMixin` (wraps recipes into `EMIMultiblockRecipe` when EMI is present). `jei_mekanism_multiblocks.mixin.common.json` is empty.
- **Event handling:** `JEI_MekanismMultiblocks_Client` tracks mouse press/release/drag (`button == 0`) and scroll delta on `NeoForge.EVENT_BUS`, clearing them on `ScreenEvent.Render.Post`.
- **Mod metadata note:** `pack.mcmeta` carries a legacy `pack_format: 6` placeholder with unexpanded `${mod_name}`.

## Integrations

- **Required:** [JEI](jei.md) (`jei`, any version), [Mekanism](mekanism.md) (`mekanism` `[10.7.17,)` — pack has `10.7.20.86`).
- **Optional (present in this pack):** [Mekanism Generators](mekanism-generators.md) (`mekanismgenerators`), `mekanism_extras` (`1.4.2`).
- **Optional (absent from this pack):** `bfr`, `evolvedmekanism`, `mekanism_lasers`, `emi`.

## Needs a runtime test

- Confirm all 11 active `Building [...]` categories (especially the two `mekanism_extras` pages against `mekanism_extras-1.21.1-1.4.2.jar`) render correctly, update costs when specs change, and persist across restarts via `config/jei_mekanism_multiblocks-saved_data.nbt`.
- Confirm `PreviewScreen` ray-cast block tooltips and `FissionLayoutScreen` clipboard import/export work cleanly in this pack's client UI stack.

## Evidence

- `pack/mods/just-enough-mekanism-multiblocks.pw.toml` — `JustEnoughMekanismMultiblocks-1.21.1-7.23.jar`, `sha1:b991df7554af8532d507eeccdef3797bec78f958`, CurseForge project `898746` / file `9068212`, `side = "client"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `jei_mekanism_multiblocks.mixin.client.json`, `jei_mekanism_multiblocks.mixin.common.json`.
- Decompiled source (`.cache/mod-reference/src/just-enough-mekanism-multiblocks/main/`): `common/JEI_MekanismMultiblocks.java`, `common/config/ClientConfig.java`, `client/JEI_MekanismMultiblocks_Client.java`, `client/SavedData.java`, `client/jei/JEI_MekanismMultiblocks_JeiPlugin.java`, `client/jei/MultiblockCategory.java`, `client/jei/MultiblockWidget.java`, `client/jei/category/**/*.java`, `client/gui/{PreviewScreen,FissionLayoutScreen,EnergyEnterScreen}.java`, `client/emi/EMIMultiblockRecipe.java`, `client/mixin/{jei/RecipesGuiMixin,jei/RecipeGuiLogicAccessor,emi/JemiPluginMixin}.java`.
- Runtime client config: Prism instance `config/jei_mekanism_multiblocks-client.toml`.
- Doc lead checked: `docs/mods/utility.md:34`.
