+++
path = "mods/mekanism-ponders.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mekanism: Ponders

Client-only mod that adds 15 interactive Create-style Ponder scenes explaining Mekanism and Mekanism: Generators multiblocks. It registers no items, blocks, recipes, or server logic; it only runs on the client and bundles `flywheel` and `ponder` via JarJar.

## In this pack

- Installed on `side = "client"` (`pack/mods/mekanism-ponders.pw.toml`, CurseForge `1448575` / `9110064`).
- No pack overrides, scripts, or datapack files touch `mekanism_ponders`.
- Because [mekanism-generators](mekanism-generators.md) is installed, `MekanismPonders.isMekGensLoaded` is `true`, so all **15** scenes load (5 core Mekanism + 10 Generators).
- Shared client configs exist in the Prism instance at `config/ponder-client.toml` (`comfyReading = false`, `editingMode = false`, placement assist `TEXTURE` / `1.0`) and `config/flywheel-client.toml` (`backend = "DEFAULT"`, `limitUpdates = true`, `workerThreads = -1`, `lightSmoothness = "SMOOTH"`). `mekanism_ponders` itself has no config file.
- JarJar bundles `flywheel-neoforge-1.21.1-1.0.6.jar` and `ponder-neoforge-1.0.82+mc1.21.1.jar`, matching the exact versions bundled inside [create](create.md) `6.0.10`.

### Problems found

- **Doc drift:** `docs/mods/utility.md:35` still lists `mekanism_ponders-1.0.3-1.21.1.jar`, whereas the pack ships `mekanism_ponders-1.0.4-1.21.1.jar`.
- **Mixin side misplacement:** `mekanism_ponders.mixins.json` places 10 client-only renderer/accessor mixins (`AccessorAttributeStateActive`, `AccessorPonderScene`, `InvokerMekanismTileEntityRenderer`, `MixinBoltRenderer`, `MixinRenderFluidTank`, `MixinRenderFusionReactor`, `MixinRenderIndustrialTurbine`, `MixinRenderResizableCuboid`, `MixinRenderSPS`, `MixinRenderThermalEvaporationPlant`) in the common `"mixins"` array instead of `"client"`. This is harmless while `pack/mods/mekanism-ponders.pw.toml` stays `side = "client"`, but would fail on a dedicated server if loaded there.
- **Unused addon stubs:** `MekanismPonders` sets `isMekExtrasLoaded = true` (because [mekanism-extras](mekanism-extras.md) is installed) and checks `evolvedmekanism` (`isMekEvolvedLoaded = false`), but `MekPonderScenes.register()` never calls `MekExtrasPonderScenes.registerGeneratorScenes()` or `MekEvolvedPonderScenes.registerGeneratorScenes()`, and both methods are empty stubs (holding only unused `ResourceLocation` constants `constructing_naquadah_reactor` and `creating_apt`).
- **Minor text typo:** `mekanism_ponders.ponder.cooling_fission_reactor.text_4` writes `200.000mB/t` (period separator) while `text_2` writes `20,000mB/t` (comma separator).

## Lore and guidance

All 15 scenes are stored as `.nbt` schematics under `assets/mekanism_ponders/ponder/` with 150 `en_us.json` keys (also localized in `pt_br.json` and `zh_cn.json`). No new items are added; scenes attach to existing Mekanism and Mekanism: Generators blocks/items via `PonderIndex.addPlugin(new MekPonderPlugin())` in `FMLClientSetupEvent`.

| Multiblock / guide | Scene ID | Attached components & notes |
|---|---|---|
| Dynamic Tank | `mekanism_ponders:creating_dynamic_tank` | Attached to `dynamic_tank`, `dynamic_valve`; covers 3×3×3 to 18×18×18 construction, glass/valve placement, UI tank modes, and transmitter pull/push |
| Induction Matrix | `mekanism_ponders:creating_induction_matrix` | Attached to `induction_casing`, `induction_port`, all 4 `*_induction_cell` tiers, and all 4 `*_induction_provider` tiers; covers 3×3×3 to 18×18×18 frame, cells vs providers, UI, and Configurator port modes |
| Thermal Evaporation Plant | `mekanism_ponders:creating_thermal_evaporation_plant` | Attached to `thermal_evaporation_block`, `thermal_evaporation_valve`, `thermal_evaporation_controller`; covers 4×3×4 to 4×18×4 water→brine→lithium plant, heat scaling, UI, and optional Advanced Solar Generators (`MiscGeneratorScenes.solarPanelsThermalEvaporationPlant`) |
| Supercritical Phase Shifter (SPS) | `mekanism_ponders:creating_sps` | Attached to `sps_casing`, `sps_port`, `supercharged_coil`; covers fixed 7×7×7 shell, coil placement, polonium→antimatter conversion, 400 MFE/t per port / 2 mB/t cap, and port output mode |
| Thermoelectric Boiler | `mekanism_ponders:creating_thermoelectric_boiler` | Attached to `boiler_casing`, `boiler_valve`, `superheating_element`; covers 3×4×3 to 18×18×18 frame, superheating element layer, pressure disperser separator, steam space, UI, and 3 valve modes |
| Fusion Reactor (4 scenes) | `mekanism_ponders:{constructing,configuring,fueling,starting}_fusion_reactor` | Attached to `fusion_reactor_controller`, `fusion_reactor_frame`, `fusion_reactor_logic_adapter`, `fusion_reactor_port`, `laser_focus_matrix`, `hohlraum`; covers assembly, port/logic/controller config, D+T (max 98 mB/t) vs D-T fuel (1,000 mB/t), and 400 MFE laser ignition |
| Fission Reactor (4 scenes) | `mekanism_ponders:{creating,configuring,cooling,running}_fission_reactor` | Attached to `fission_reactor_casing`, `fission_reactor_port`, `fission_reactor_logic_adapter`, `fission_fuel_assembly`, `control_rod_assembly`; covers 3×4×3 to 18×18×18 build, fuel/control rod spacing, 3 port modes, logic adapters, water (20,000 mB/t per mB burn) vs sodium (200,000 mB/t per mB burn) cooling, waste barrels, and 1,200 K damage / meltdown |
| Industrial Turbine (2 scenes) | `mekanism_ponders:{creating,running}_industrial_turbine` | Attached to `turbine_casing`, `turbine_valve`, `turbine_vent`, `turbine_rotor`, `rotational_complex`, `turbine_blade`; covers 5×5×5 to 17×18×17 odd-diameter build, blades (4 per electromagnetic coil), pressure dispersers, vents, saturating condensers, UI, and steam dumping |

## Technical behaviour

- **Render mixins for Ponder previews:**
  - `MixinRenderFluidTank` forces the fluid scale variable (ordinal 1) to `1.0F` inside a `PonderLevel`.
  - `MixinRenderIndustrialTurbine` and `MixinRenderThermalEvaporationPlant` cancel their tile renderers inside a `PonderLevel`.
  - `MixinRenderFusionReactor` cancels normal rendering inside a `PonderLevel`; when the controller tile's saved NBT byte `redstone != 0`, it renders `ModelEnergyCore` with a hardcoded temperature (`Math.round(1.5E9 / SCALE)`) driven by `AccessorMinecraft.mekanism_ponder$getClientTickCount()`.
  - `MixinRenderSPS` cancels normal rendering inside a `PonderLevel`; specifically for the tile at `BlockPos(5, 1, 3)` when saved NBT byte `redstone != 0`, it renders bolts from `(-0.5, 3.0, 1.5)` to `coilData.coilMap` entries plus random bolts onto a fixed `VoxelCuboid((1,1,1), (7,7,7))`.
  - `MixinRenderResizableCuboid` swaps the `Camera` argument in `renderCube` for the active `PonderScene`'s camera (via `InvokerPonderUI` and `AccessorPonderScene`) while a `PonderUI` screen is open.
  - `MixinBoltRenderer` replaces timestamp ordinal 0 in `render` and `update` with `PonderUI.ponderTicks` while `PonderUI` is open.
  - `AccessorAttributeStateActive` exposes `activeProperty` for `MiscGeneratorScenes.heatGeneratorInductionMatrix`.
  - `InvokerMekanismTileEntityRenderer` exposes `endIfNeeded` for `MixinRenderFusionReactor`.
- **Render helpers:** `ChemicalPonderRender` and `FluidPonderRender` implement Catnip's `ScreenElement` to draw tiled 16×16 sprites of Mekanism chemicals and NeoForge fluids inside scene overlays. `SceneUtil` emits redstone dust particles along multiblock bounding boxes and cycles block properties.

## Integrations

- Requires [mekanism](mekanism.md) (`>= 10.7.9`) and `flywheel` (`[1.0.0, 2.0)`, bundled via JarJar).
- Optionally integrates with [mekanism-generators](mekanism-generators.md) (`>= 10.7.9`, installed — enables 10 of the 15 scenes).
- Detects [mekanism-extras](mekanism-extras.md) (installed) and `evolvedmekanism` (not installed), but contains no active scenes for either.
- Shares Ponder/Flywheel runtime libraries (`flywheel 1.0.6`, `ponder 1.0.82+mc1.21.1`) with [create](create.md).

## Needs a runtime test

- Verify in a live client that all 15 Ponder scenes open cleanly from JEI/inventory hover-W, render Fusion Reactor core and SPS bolts without exceptions, and do not conflict with shaders or Flywheel backend selection.
- Note that the smoke test runs headless on a dedicated server and never loads this `side = "client"` jar.

## Evidence

- `pack/mods/mekanism-ponders.pw.toml` — `mekanism_ponders-1.0.4-1.21.1.jar`, `sha1:a622c8dda325336333e6c23441426bab1d3bc6bb`, CurseForge project `1448575`, file `9110064`, `side = "client"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `mekanism_ponders.mixins.json`, `assets/mekanism_ponders/lang/en_us.json` (150 keys), 15 `.nbt` files under `assets/mekanism_ponders/ponder/`.
- Decompiled source under `.cache/mod-reference/src/mekanism-ponders/main/`: `MekanismPonders.java`, `MekanismPondersClient.java`, `ponder/MekPonderPlugin.java`, `ponder/MekPonderScenes.java`, `ponder/generators/MekGensPonderScenes.java`, `ponder/generators/scenes/MiscGeneratorScenes.java`, `ponder/evolved/MekEvolvedPonderScenes.java`, `ponder/extras/MekExtrasPonderScenes.java`, all 12 files in `mixin/`, `render/{Chemical,Fluid}PonderRender.java`, and `util/{Misc,Scene}Util.java`.
- Compared bundled JarJar versions against `META-INF/jarjar/metadata.json` in `create-1.21.1-6.0.10.jar`.
- Checked `config/ponder-client.toml` and `config/flywheel-client.toml` in the Prism instance; confirmed no overrides in `pack/`.
- Checked `FissionReactorMultiblockData.java:71` (`MIN_DAMAGE_TEMPERATURE = 1200.0`) in `.cache/mod-reference/src/mekanism-generators/main/`.
- Doc drift noted at `docs/mods/utility.md:35`.
