+++
path = "mods/create-mek-heat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Mek Heat

Connects Mekanism heated reactor coolants to Create steam boilers through two copper blocks placed directly under a boiler fluid tank. Players who run a Mekanism reactor (or anything outputting a Mekanism `HeatedCoolant` chemical) can heat a Create boiler without Blaze Burners and return the cooled chemical to the reactor loop.

## In this pack

Both blocks are craftable and drop themselves when mined with a stone-tier pickaxe or better (they also carry the pack's standard tool-compatibility block tags such as `#c:mineable/paxel`, `#oritech:mineable/drill`, and `#minecraft:needs_stone_tool`). No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` explicitly override or reference `create_mek_heat`. However, in the final runtime recipe data, `create_mek_heat:coolant_exchanger` uses tag `#c:plates/copper` in place of the jar's `create:copper_sheet`, matching the pack's `Almost Unified` config (`pack/config/almostunified/unification/materials.json`, which unifies `c:plates/{material}`).

Both `.cache/mod-reference/server-config/create_mek_heat-server.toml` and the Prism instance copy at `config/create_mek_heat-server.toml` exist and match the code defaults verbatim. Optional ComputerCraft integration is compiled in but inactive in this pack because `computercraft` is not installed.

## Resources, machines and logistics

| Name | ID | Obtain | Notes |
| --- | --- | --- | --- |
| Coolant Exchanger | `create_mek_heat:coolant_exchanger` | Shaped crafting (`["SAS", "PCP", "SAS"]`: `#c:plates/copper`, `mekanism:alloy_infused`, `mekanism:basic_pressurized_tube`, `create:copper_casing`) → 1; drops self (`minecraft:survives_explosion`) | Core heater block placed under a Create `FluidTankBlockEntity` boiler. Shares tanks, heat buffer, and vent mode across the boiler's full `width × width` footprint (up to 3×3 for a 9-block unit). Provides up to `maxHeat = 2` boiler heat levels per block (`18` for a 3×3 unit). Right-click opens the status screen; comparator reads cooled tank fill level (`0` empty, `1`–`15` otherwise). Used in 1 recipe (`create_mek_heat:coolant_port`). |
| Coolant Port | `create_mek_heat:coolant_port` | Shapeless crafting (`create_mek_heat:coolant_exchanger` + `mekanism:basic_pressurized_tube` + `create:fluid_pipe`) → 1; drops self (`minecraft:survives_explosion`) | Pipe-facing block that replaces a Coolant Exchanger inside the same unit and heats identically (`maxHeat = 2`). Right-click with a Create wrench (`IWrenchable.onWrenched`) toggles between hot coolant input (`output=false`, default, red ring) and cooled coolant output (`output=true`, blue ring), invalidates capabilities, and sends an action-bar message. Exposes `mekanism:chemical_handler` on every side except `UP`. |

## Technical behaviour

### Unit formation and ownership

- On `FMLCommonSetupEvent`, both `create_mek_heat:coolant_exchanger` and `create_mek_heat:coolant_port` register as `BoilerHeater` implementations returning `(float) HEAT` when `HEAT > 0`, or `-1.0F` when `HEAT == 0`.
- Every `20` ticks (`REFRESH_TICKS`), each `CoolantExchangerBlockEntity` inspects the block directly above it. If it is a Create `FluidTankBlockEntity` with a valid controller, the unit footprint is the `width × width` horizontal layer directly below `controller.getBlockPos()`. Only loaded `AbstractExchangerBlock` positions in that footprint join `members`; the first entry (`members.getFirst()`) is `masterPos`.
- If no boiler tank sits above (or the footprint does not contain this block), the block operates as a 1-block unit on its own.
- Non-master blocks push any held `hot`, `cold`, or `storedHeat` to the master during `serverTick()`. Breaking an exchanger or port calls `handOverContents()` to transfer its tanks, `storedHeat`, and `ventMode` (if the target is still `-1`) to another member of the unit.

### Coolant handling and tank capacities

- Chemical capability (`mekanism:chemical_handler`) is registered only for `CoolantPortBlock` and only on sides other than `Direction.UP` (`DOWN`, `NORTH`, `SOUTH`, `WEST`, `EAST`).
- Tank `0` holds heated coolant and accepts insertion only through input ports (`output=false`). A chemical is accepted only if Mekanism's `heatedChemicalCoolant()` data map (`IMekanismDataMapTypes.INSTANCE.heatedChemicalCoolant()`) defines a `HeatedCoolant` entry for it, and the cold tank is either empty or already matches `coolant.otherVariant()`.
- Tank `1` holds cooled coolant and allows extraction only through output ports (`output=true`).
- Per-block capacities scale linearly with `memberCount()`: `hotTankCapacity = 16000` mB/block and `coldTankCapacity = 16000` mB/block (`144000` mB each for a 3×3 unit).
- When `autoEject = true`, output ports push cooled coolant into adjacent `mekanism:chemical_handler` capabilities outside the unit on all sides except `UP`.
- **Supported coolants verified in this pack's jars:**
  - `mekanism:superheated_sodium` → `mekanism:sodium` (`thermal_enthalpy = 5.0` J/mB), from `Mekanism-1.21.1-10.7.20.86.jar`.
  - `mekanismelements:superheated_helium` → `mekanismelements:helium` (`thermal_enthalpy = 100.0` J/mB), from `MekanismElements-1.21.1-3.0.30-NeoForge.jar`.
  - No other jar in the `LL-claude-test` instance defines a `heated_coolant` chemical data map entry.

### Heat conversion, smoothing, and venting

- Each master block converts heated coolant up to the lesser of: available `hot` amount, free `cold` space, and `floor((heatRoom + ventRoom) / thermalEnthalpy)`.
- `bufferCapacity = maxTotalHeat * heatPerLevel * 20 * bufferSeconds` (at defaults for a 3×3 unit: `18 * 4500.0 * 20 * 10 = 16,200,000` J).
- `heatRoom = max(0, min(bufferCapacity - storedHeat, maxTotalHeat * heatPerLevel * absorbMultiplier))` (`162,000` J/t max absorb on a 3×3 unit).
- Surplus venting activates only when `isVenting()` is `true` **and** the Create boiler above reports `controller.boiler.isActive() && controller.boiler.waterSupply > 0.0F`. When active, `ventRoom = maxTotalHeat * heatPerLevel * ventCapacity` (`81,000` J/t on a 3×3 unit). When venting is off or the boiler has no water, cooled conversion slows to match `heatRoom` and hot coolant backs up instead.
- Absorbed power and vented power pass through a first-order exponential filter with time constant `smoothingTicks = 100` (values `< 1e-6` clamp to `0.0`).
- Target heat steps up to `min(maxTotalHeat, floor(avgPower / heatPerLevel))`, and steps down only when `avgPower < current * heatPerLevel * 0.9` (10% hysteresis), capped by `floor(storedHeat / heatPerLevel)`. Each tick consumes `target * heatPerLevel` from `storedHeat`.
- Heat is distributed evenly across `members` (with the first `target % memberCount` blocks receiving `+1`, capped at `maxHeat`), updating blockstate `heat` (`0`–`4`). Block light level is `heat * 3` (`0`, `3`, `6`, `9`, or `12`).
- Comparator output is `0` when the cold tank is empty, else `1 + floor(14.0 * cold.amount / coldCapacity)`.
- NBT persists `Hot`, `Cold`, `StoredHeat`, `AvgPower`, and `VentMode` (`-1` follows config default, `0` off, `1` on). `avgVented` is not saved and resets to `0` after reload.

### Block properties, visuals, and GUI

- Properties: `MapColor.COLOR_ORANGE`, strength `3.0` hardness / `6.0` blast resistance, `requiresCorrectToolForDrops()`, `SoundType.COPPER`, light level `heat * 3`.
- Blockstates: `coolant_exchanger` maps `heat=0` to `coolant_exchanger_cold`, `heat=1` to `coolant_exchanger_warm`, and `heat=2..4` to `coolant_exchanger_hot`. `coolant_port` switches only on `output=false/true` (`coolant_port_input` / `coolant_port_output`).
- Creative tab: `CreativeModeTabs.FUNCTIONAL_BLOCKS`.
- Status GUI (`create_mek_heat:exchanger`, `ExchangerScreen`, 200×150 px) displays unit heat bar, hot/cold chemical tanks with fluid sprites and mB tooltips, smoothed absorbed and vented J/t, and a button to toggle venting (`BUTTON_TOGGLE_VENT = 0`). Values sync over 28 `ContainerData` shorts (14 32-bit ints, clamped at `Integer.MAX_VALUE`).
- Vent toggle permission follows `ventControl`: `EVERYONE`, `OPERATORS` (permission level 2 or singleplayer world owner), or `NOBODY`. Denied clicks display `gui.create_mek_heat.vent.denied` in red.
- Optional ComputerCraft peripheral type `coolant_exchanger` (`ExchangerPeripheral`) exposes main-thread Lua methods: `getHeat()`, `getMaxHeat()`, `getBlocks()`, `getHotCoolant()`, `getColdCoolant()`, `getAbsorbed()`, `getVented()`, `isVenting()`, and `setVenting(boolean)` (throws `LuaException` if `computerVentControl = false`).
- Dev helper `GuiPreview` only activates if JVM property `-Dcreate_mek_heat.guiPreview=true` is passed; `ExchangerGameTests` uses `data/create_mek_heat/structure/empty.nbt`.
- Lang keys `message.create_mek_heat.mode_exchanger`, `message.create_mek_heat.mode_input`, `message.create_mek_heat.mode_output`, `gui.create_mek_heat.unit`, and `gui.create_mek_heat.comparator` are defined in `en_us.json` but not used in the UI code inspected.

### Server config (`create_mek_heat-server.toml`)

All values below match both the compiled defaults in `Config.java` and the runtime server/Prism configs:

| Key | Default | Range / Values | Effect |
| --- | --- | --- | --- |
| `maxHeat` | `2` | `1`–`4` | Max boiler heat level per exchanger/port block (`9 × 2 = 18` for a 3×3 unit). |
| `heatPerLevel` | `4500.0` | `1.0`–`1.0E9` | J/t required to sustain one boiler heat level. |
| `hotTankCapacity` | `16000` | `1000`–`Long.MAX_VALUE` | Heated coolant capacity per block (mB). |
| `coldTankCapacity` | `16000` | `1000`–`Long.MAX_VALUE` | Cooled coolant capacity per block (mB). |
| `bufferSeconds` | `10` | `1`–`600` | Heat buffer size in seconds at full unit heat. |
| `smoothingTicks` | `100` | `1`–`12000` | First-order filter time constant (ticks) for absorbed/vented power. |
| `absorbMultiplier` | `2.0` | `1.0`–`100.0` | Max heat absorbed per tick as a multiple of full unit heat power. |
| `ventExcessHeat` | `true` | `true` / `false` | Default venting mode when `VentMode == -1`. |
| `ventCapacity` | `1.0` | `0.0`–`1000.0` | Max surplus heat vented per tick as a multiple of full unit heat power. |
| `ventControl` | `"EVERYONE"` | `EVERYONE` / `OPERATORS` / `NOBODY` | Who may toggle venting in the GUI. |
| `computerVentControl` | `true` | `true` / `false` | Whether CC `setVenting` is allowed. |
| `autoEject` | `true` | `true` / `false` | Whether output ports push cooled coolant to adjacent handlers. |

## Integrations

- [Create](create.md) (required `[6.0.0,)`): registers both blocks in `BoilerHeater.REGISTRY`, forms units under `FluidTankBlockEntity` footprints, checks `controller.boiler.isActive()` and `waterSupply` for venting, and implements `IWrenchable` for toggling Coolant Ports.
- [Mekanism](mekanism.md) (required `[10.7.11,)`): uses `mekanism:chemical_handler`, `IMekanismDataMapTypes.INSTANCE.heatedChemicalCoolant()`, `mekanism:superheated_sodium` / `mekanism:sodium`, and crafting ingredients (`mekanism:alloy_infused`, `mekanism:basic_pressurized_tube`).
- [Mekanism Elements](mekanism-elements.md): registers `mekanismelements:superheated_helium` (`100.0` J/mB, cools to `mekanismelements:helium`) in Mekanism's `chemical_attribute_heated_coolant` data map, so it is also accepted by Coolant Ports.
- [JEI](jei.md): `CreateMekHeatJeiPlugin` adds ingredient info pages for both blocks using `jei.create_mek_heat.coolant_exchanger` and `jei.create_mek_heat.coolant_port`.
- `Almost Unified`: `pack/config/almostunified/unification/materials.json` unifies `create:copper_sheet` to `#c:plates/copper` in the runtime recipe for `create_mek_heat:coolant_exchanger`.
- `computercraft` (optional `[1.113,)`): **not installed** in this pack; `CCCompat` and `ExchangerPeripheral` do not load.

## Needs a runtime test

- Confirm `mekanismelements:superheated_helium` feeds into a Coolant Port, heats a Create boiler at `100.0` J/mB, and ejects `mekanismelements:helium` cleanly.
- Verify unit discovery, `handOverContents()`, and `autoEject` behavior against Mekanism fission reactor ports across chunk unloads/reloads.
- Verify GUI vent toggling with non-op players if `ventControl` is ever changed on the dedicated server.

## Evidence

- Packwiz entry: `pack/mods/create-mek-heat.pw.toml` (`create_mek_heat-0.5.1-beta.jar`, `sha1:3a120bea9dc5285b5deb757087ab5a2047dce02a`, CurseForge project `1804148` / file `9605616`, side `both`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `data/create_mek_heat/recipe/{coolant_exchanger,coolant_port}.json`, `data/create_mek_heat/loot_table/blocks/{coolant_exchanger,coolant_port}.json`, `data/minecraft/tags/block/{needs_stone_tool,mineable/pickaxe}.json`, `assets/create_mek_heat/blockstates/{coolant_exchanger,coolant_port}.json`, `assets/create_mek_heat/models/block/*.json`, `assets/create_mek_heat/lang/en_us.json`.
- Decompiled source (`.cache/mod-reference/src/create-mek-heat/main/com/davitezzo/createmekheat/`): `CreateMekHeat.java`, `Config.java`, `ModRegistry.java`, `block/AbstractExchangerBlock.java`, `block/CoolantExchangerBlock.java`, `block/CoolantPortBlock.java`, `block/CoolantExchangerBlockEntity.java`, `item/ExchangerBlockItem.java`, `menu/ExchangerMenu.java`, `client/ClientSetup.java`, `client/ExchangerScreen.java`, `client/GuiPreview.java`, `compat/MekCompat.java`, `compat/jei/CreateMekHeatJeiPlugin.java`, `compat/cc/{CCCompat,ExchangerPeripheral}.java`, `test/ExchangerGameTests.java`.
- Configs: `.cache/mod-reference/server-config/create_mek_heat-server.toml` and Prism `config/create_mek_heat-server.toml` (identical).
- Runtime data & cross-mod jars: `python3 scripts/mod_reference.py show create_mek_heat:{coolant_exchanger,coolant_port}`, `.cache/mod-reference/runtime/recipes.json`, `pack/config/almostunified/unification/materials.json`, and `chemical_attribute_heated_coolant.json` inside `Mekanism-1.21.1-10.7.20.86.jar` and `MekanismElements-1.21.1-3.0.30-NeoForge.jar`.
