+++
path = "mods/modern-industrialization.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-27
gaps = []
+++

# Modern Industrialization

The pack's main factory mod and the spine of its tech story. Players start with a hammer and a coal boiler, move through bronze and steel steam machines, then five electric voltage tiers, oil chemistry, a nuclear reactor, fusion, and finally a singularity that powers god-tier gear and an item copier. Everything runs on its own energy unit, **EU**. Machines speed up the longer they run without a pause, so the mod rewards steady production lines, not one-off crafts. Everyone who plays the tech chapters notices it. It adds no monsters, bosses, dimensions, or structures.

## In this pack

- Mod ID `modern_industrialization`, version 2.5.14, required on both sides, pinned (`pin = true`). GrandPower is bundled. GuideME is required. KubeJS, AE2, and JEI are optional for it.
- **Config:** `pack/config/modern_industrialization-server.toml` turns off the guidebook given at first join and at respawn (both on by default). It writes out the defaults for 1 EU = 10 FE, 16 items per item pipe move, plant oil from compostables, and stonecutter recipes in the cutting machine. Two newer keys are missing from the pack file, so defaults apply: 1 mB water makes 16 mB steam, and FTB Quests integration is on.
- **Metals are merged.** `pack/config/almostunified/unification/materials.json` puts AllTheOres ahead of this mod. Most basic metal parts come out as AllTheOres items, even from this mod's own machines. Recipes ask for tags, so either version works. See [Unified and unmakeable items](#unified-and-unmakeable-items).
- **Replicator recipe replaced.** `pack/kubejs/server_scripts/fractured_realities_recipes.js` removes the normal recipe. The new one is post-game: 1 Omniversal Core (`kubejs:omniversal_core`, returned after the craft), 1 `mekanism:pellet_antimatter`, 2 quantum machine hulls, 1 singularity, 1 `replication:replicator`.
- **Quantum gear is locked behind a boss.** `pack/kubejs/server_scripts/armageddon_gear_tags.js` tags the quantum sword and armor as Voiderite tier. Until a player has the advancement `armageddon_mod:the_voiderite_keeper`, Armageddon throws the armor off their body with a red message and blocks the sword from dealing damage or breaking blocks. Creative players are exempt.
- **Its parts gate other mods.** The same KubeJS file uses this mod's circuits, casings, and hulls in about 30 recipes for other mods and story items. See [Integrations](#integrations).
- **Not obtainable in survival:** creative barrel, creative tank, creative storage unit, and 26 addon hatches that have no recipe (listed under hatches).
- [Leylines Patches](leylines-patches.md) fixes one crash here: the steam drill and diesel tools asked for enchantments when no registry was given. It adds no player-facing change.

### Quests that use it

| Chapter file | What it asks for |
|---|---|
| `steam_age.snbt` | 18 quests: guidebook, forge hammer, bronze, boiler, pump, compressor, coke oven, steam blast furnace, steel casing, steel upgrade, steam quarry, up to the analog circuit |
| `electric_age.snbt` | 11 quests: battery alloy, tin cable, redstone battery, basic hull, motor, pump, piston, conveyor, LV turbine, electric macerator, compressor, wiremill, LV to MV transformer |
| `oil_age.snbt` | 10 quests: steel drill, oil rig, 8 buckets of crude, distillery, chemical reactor, 8 buckets of diesel, LV diesel generator, lubricant, diesel drill, rubber |
| `act3_orbital_frontier.snbt` | one quest with the quantum machine hull |
| `act1_fallen_metropolis.snbt` | 2 quests: the forge hammer, required between the first two Keepers, and an optional bronze water pump |
| `act3_zero_point_purge.snbt` | the post-game replicator |

- **The quest line stops at the oil age.** Nothing covers aluminum, the electric blast furnace, MV to SV hulls, stainless steel, distillation tower, nuclear, fusion, singularity, or the quantum gear, although act 3 needs quantum hulls and quantum circuits.
- **One quest is wrong.** "Steel Drill" says the oil rig eats steel drills. No oil rig recipe uses a steel drill. Crude oil needs an aluminum drill, shale oil a stainless steel drill, water a copper drill.
- **Hidden steps.** The oil rig needs an MV hull, electronic circuits, and large pumps. All of those need aluminum and silicon from an electric blast furnace, which no quest mentions.
- `reward_tables/mi_materials.snbt` gives this mod's own bronze, steel, and tin ingots and bronze and steel plates. These are the unified-away versions, so they do not stack with the AllTheOres ones, but they work in tag recipes.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Industrialist | `modern_industrialization:industrialist` | Villager profession. Its job block is the Forge Hammer. No village building in the final pack data contains one, so players must place a forge hammer near a jobless villager |

Trades. "Buys" means the villager pays 1 emerald for the listed items.

- Level 1: buys 15 lignite coal. Sells 6 fire clay bricks for 2, steel hammer for 8, 8 copper ingots for 4, 3 tin ingots for 4.
- Level 2: buys 4 sulfur dust. Sells copper gear or rotor for 4, 3 bronze ingots for 4, 6 rubber sheets for 1.
- Level 3: buys 4 item pipes, or 4 fluid pipes. Sells bronze gear or rotor for 4, 3 steel ingots for 6.
- Level 4: buys 8 tin cables, or 8 copper cables. Sells steel gear for 5, 3 steel plates for 6, steel upgrade for 20.
- Level 5: buys none. Sells analog circuit for 12, 2 motors for 8, 4 bronze drills for 18.

- After a won raid, an Industrialist throws one of: steel upgrade, piston, robot arm, basic machine hull, bronze drill, steel drill. An early basic hull or robot arm this way skips a good part of the first electric step.

## Dimensions, biomes and structures

No dimension, biome, or structure. The only structure file in the jar is an empty one for the guidebook. The mod changes the world only with ores.

All ores below generate in 297 biomes of the final pack, every one an Overworld-type biome from vanilla, Terralith, Regions Unexplored, Biomes We've Gone, and others. Each has a stone and a deepslate form and starts at the bottom of the world.

| Name | ID | Veins per chunk / ores per vein | Highest Y | Drops |
|---|---|---|---|---|
| Lignite Coal Ore | `modern_industrialization:lignite_coal_ore`, `modern_industrialization:deepslate_lignite_coal_ore` | 25 / 17 | 256 | lignite coal |
| Lead Ore | `modern_industrialization:lead_ore`, `modern_industrialization:deepslate_lead_ore` | 32 / 8 | 64 | AllTheOres raw lead |
| Bauxite Ore | `modern_industrialization:bauxite_ore`, `modern_industrialization:deepslate_bauxite_ore` | 24 / 7 | 32 | bauxite dust |
| Antimony Ore | `modern_industrialization:antimony_ore`, `modern_industrialization:deepslate_antimony_ore` | 20 / 5 | 64 | raw antimony |
| Tin Ore | `modern_industrialization:tin_ore`, `modern_industrialization:deepslate_tin_ore` | 16 / 9 | 64 | AllTheOres raw tin |
| Nickel Ore | `modern_industrialization:nickel_ore`, `modern_industrialization:deepslate_nickel_ore` | 14 / 6 | 64 | AllTheOres raw nickel |
| Uranium Ore | `modern_industrialization:uranium_ore`, `modern_industrialization:deepslate_uranium_ore` | 8 / 5 | 16 | AllTheOres raw uranium |
| Salt Ore | `modern_industrialization:salt_ore`, `modern_industrialization:deepslate_salt_ore` | 6 / 6 | 64 | salt dust |
| Tungsten Ore | `modern_industrialization:tungsten_ore`, `modern_industrialization:deepslate_tungsten_ore` | 6 / 5 | 20 | raw tungsten |
| Monazite Ore | `modern_industrialization:monazite_ore`, `modern_industrialization:deepslate_monazite_ore` | 2 / 3 | 24 | monazite dust |
| Quarry-only ores | `modern_industrialization:{titanium,platinum,iridium,quartz}_ore` | never generate | none | titanium gives raw titanium, quartz gives nether quartz, platinum and iridium give AllTheOres raw metal |

- Lead, tin, nickel, and uranium still generate from this mod next to the AllTheOres versions, so those four are about twice as common as either mod intends. Silk touch also gives the AllTheOres block.
- Monazite is the rarest natural ore here and the source of the rare earths, cadmium, and the first helium. It is a real reason to dig deep.
- Titanium has no natural source from this mod. It comes from the quarry with stainless steel drills, or in tiny amounts from electrolyzing bauxite.
- Right-click any of this mod's ore blocks with a plain book to turn the book into the guidebook.

## Items and gear

### Tools

| Name | ID | How it is made | What it does |
|---|---|---|---|
| Iron, Steel, Diamond Hammer | `modern_industrialization:{iron,steel,diamond}_hammer` | 5 large plates and a stick | Sits in the forge hammer's tool slot. Durability 1,666 / 4,333 / 10,406. Better yields and more shapes |
| Netherite Hammer | `modern_industrialization:netherite_hammer` | smithing table: diamond hammer, netherite ingot, netherite template | Durability 13,540 |
| Wrench | `modern_industrialization:wrench` | 6 bronze plates | Rotates machines, changes pipe connections, removes pipes at once with shift. Holding it shows missing blocks and errors of a multiblock. Any `#c:tools/wrench` item works too |
| Pipe Config Card | `modern_industrialization:config_card` | glass panes and LV parts | Copies item or fluid pipe settings and pastes them; in the off hand it applies them to pipes as you place them. Shift right-click a block to pick it as camouflage, then use on a pipe to disguise it. The camouflage block comes from your inventory |
| Steam Mining Drill | `modern_industrialization:steam_mining_drill` | copper drill head, iron large plate, 3 diamonds, 2 furnaces, bucket | The best early tool. Mines 3x3 at speed 4, or 1x1 at speed 16 (key, or sneak). Diamond level. Silk touch on or off with shift right-click. Burns furnace fuel placed inside it. Holds water for about 3 minutes of burning; refills from a water block, or by itself from any water container in the inventory without emptying that container |
| Diesel Mining Drill | `modern_industrialization:diesel_mining_drill` | aluminum drill head, invar blade, aluminum tank, 2 motors, 2 pumps, 3 analog circuits | Pickaxe and shovel at netherite level. 4 B tank, 1 mB per block. Speed is 1 + fuel EU / 8 |
| Diesel Chainsaw | `modern_industrialization:diesel_chainsaw` | 3 invar blades, aluminum tank, 2 motors, rubber | Axe, sword, and shears in one. Strips logs. Same tank and fuel rules |
| Portable Storage Unit | `modern_industrialization:portable_storage_unit` | battery alloy, tin cable, analog circuit | EU battery for the inventory. Holds up to 10,000 batteries of one type; each adds its own capacity. Charge it by right-clicking a storage unit or transformer. Taking batteries out loses the extra energy |
| Guidebook | `modern_industrialization:guidebook` | book and 8 copper nuggets, or a book on an ore | Opens the in-game manual. Burns for 300 ticks as furnace fuel |

Diesel tool details:

- Both switch between maximum Fortune and Silk Touch with shift right-click. Neither can be enchanted.
- Attack damage scales with the fuel: drill 7 x (fuel EU / 600), chainsaw 12 x (fuel EU / 600). With boosted diesel (800 EU) that is about 9 and 16.
- They stop working when the tank is empty. Any liquid fuel from the [fuel table](#power-and-fuel) works.

### Armor and flight

| Name | ID | Stats | Effect |
|---|---|---|---|
| Rubber Helmet | `modern_industrialization:rubber_helmet` | armor 1, durability 400 | Takes the damage from flying into a wall, at the cost of durability |
| Rubber Boots | `modern_industrialization:rubber_boots` | armor 1, durability 400 | Takes fall damage, at the cost of durability |
| Diesel Jetpack | `modern_industrialization:diesel_jetpack` | 8 B tank | Chest slot. Glides and thrusts like a powered elytra after pressing Toggle Flight. Burns 1 mB per tick in the air, 2 while rising. Top speed grows with the square root of fuel EU / 200 |
| Gravichestplate | `modern_industrialization:gravichestplate` | 16,777,216 EU | Creative flight for 1,024 EU per tick (about 13 minutes 40 seconds per charge). No fall damage, no armor. Made from 4 superconductor plates, highly advanced upgrade, superconductor coil, 2 cooling cells |
| Quantum Helmet, Chestplate, Leggings, Boots | `modern_industrialization:quantum_{helmet,chestplate,leggings,boots}` | +1 Quantum Armor each, no durability | See below. The chestplate also gives free creative flight |

- Each point of the attribute `modern_industrialization:quantum_armor` gives a 25% chance to cancel any hit. **The full set cancels all damage, of every type**, including void and commands that use normal damage. The guidebook explains it with "the gravitational effect of the Heisenberg uncertainty principle".
- The attribute exists on every living entity, not only players, so a script or an equipped mob could use it.

### Weapon

| Name | ID | Stats | Effect |
|---|---|---|---|
| Quantum Sword | `modern_industrialization:quantum_sword` | +2,048 attack damage, +1 Infinite Damage | A direct hit from anyone who has `modern_industrialization:infinite_damage` becomes 2,147,483,647 damage. No durability |

- It should kill any boss in one hit unless that boss caps, cancels, or phases its damage. Which pack bosses resist it is not tested.
- **Cost.** Each quantum item is a netherite item plus a Quantum Upgrade in an electric packer at **1,000,000 EU per tick** for 200 ticks. No machine reaches that without a Quantum Upgrade installed. So one sword and full armor need 6 Quantum Upgrades: one for the packer, five to spend.

### Small oddities

| Name | ID | What it is |
|---|---|---|
| Iridium Alloy Ingot | `modern_industrialization:mixed_ingot_iridium` | The "Oreo ingot": iridium between two blastproof ingots. It can be eaten: 20 hunger and 40 saturation. Its real use is one iridium plate in the implosion compressor |
| Wax | `modern_industrialization:wax` | Byproduct of naphtha. Works as honeycomb on copper, and grants the vanilla "Wax On" advancement |
| Industrial TNT | `modern_industrialization:industrial_tnt` | A plain block. It cannot be lit and never explodes. Only an ingredient for the implosion compressor |
| Nuke | `modern_industrialization:nuke` | Also a plain block that cannot explode. Ingredient for the singularity and the nether star |
| Ultradense Metal Ball | `modern_industrialization:ultradense_metal_ball` | 4 tungsten large plates, 4 lead plates, iridium plate. Collapses into the singularity |
| Singularity | `modern_industrialization:singularity` | Implosion compressor: ultradense ball and 64 nukes. Used for UU matter, quantum upgrade, quantum tank and barrel, the replicator, and the pack's Ark engine |

## Abilities and progression

The mod has no skills or levels. Its progression is the machine tree. Tiers are gated by circuits, and each hull is built from the previous hull.

| Step | Key IDs | What opens it | What it gives |
|---|---|---|---|
| 1. Hammer | `modern_industrialization:forge_hammer`, `modern_industrialization:bronze_tiny_dust` | iron ingots and plates | Ore to 3 raw metal (4 dust with a hammer), hand-made bronze |
| 2. Bronze steam | `modern_industrialization:bronze_boiler`, `modern_industrialization:bronze_machine_casing` | bronze plates, fire clay | First automation, 2 EU/t |
| 3. Coke and steel | `modern_industrialization:coke_oven`, `modern_industrialization:steam_blast_furnace` | the first two multiblocks | Steel, 4 EU/t machines, steam quarry |
| 4. LV electric | `modern_industrialization:analog_circuit`, `modern_industrialization:basic_machine_hull` | rubber sheets (synthetic oil from coke and paper), battery alloy | Assembler, turbines, electric blast furnace |
| 5. MV and oil | `modern_industrialization:electronic_circuit`, `modern_industrialization:advanced_machine_hull` | aluminum and silicon from the electric blast furnace | Chemistry, oil rig, electric quarry, vacuum freezer |
| 6. HV | `modern_industrialization:digital_circuit`, `modern_industrialization:turbo_machine_hull` | stainless steel, polyethylene | Distillation tower, pressurizer, heat exchanger, implosion compressor |
| 7. EV and nuclear | `modern_industrialization:processing_unit`, `modern_industrialization:highly_advanced_machine_hull` | titanium, platinum, PVC, monocrystalline silicon (which needs a pinch of iridium) | Nuclear reactor, large generators, plutonium, tritium |
| 8. Quantum | `modern_industrialization:quantum_circuit`, `modern_industrialization:quantum_machine_hull` | superconductor, plutonium batteries, qubits, helium-3 | Fusion reactor, plasma turbine |
| 9. Singularity | `modern_industrialization:singularity`, `modern_industrialization:quantum_upgrade` | 64 nukes (128 plutonium ingots) per singularity, UU matter | Quantum gear, bottomless storage, the replicator |

Two hard gates to know when planning a story:

- **No reactor, no quantum.** Plutonium comes only from depleted fuel rods. Quantum circuits need plutonium batteries, so the nuclear reactor cannot be skipped.
- **Quarry before titanium.** Raw titanium in useful amounts needs stainless steel drills. The first iridium comes from titanium drills at 5% per run, or 5% from cleaning platinum solution. AllTheOres and other mods may offer shortcuts for iridium and platinum.

### Components

| Name | ID | Notes |
|---|---|---|
| Resistor, Capacitor, Inductor | `modern_industrialization:{resistor,capacitor,inductor}` | The first electronics. The assembler gives 4 times the output of hand crafting |
| Diode, Transistor | `modern_industrialization:{diode,transistor}` | Need silicon and electrum. Doped silicon doubles the output |
| Op Amp and logic gates | `modern_industrialization:{op_amp,and_gate,or_gate,not_gate}` | HV electronics |
| Arithmetic Logic Unit, Memory Management Unit, RAM | `modern_industrialization:{arithmetic_logic_unit,memory_management_unit,random_access_memory}` | EV electronics; need diamond, emerald, platinum, and rubber chemistry |
| Qubit | `modern_industrialization:qubit` | Two ALUs, superconductor wire, cryofluid, and tritium |
| Cooling Cell | `modern_industrialization:cooling_cell` | Heat exchangers filled with cryofluid. For quantum circuits and the gravichestplate |
| Circuits | `modern_industrialization:{analog,electronic,digital,quantum}_circuit`, `modern_industrialization:processing_unit` | One per tier: LV, MV, HV, SV, and EV for the processing unit. Each uses 4 of the one below |
| Circuit boards | `modern_industrialization:{analog,electronic,digital,quantum}_circuit_board`, `modern_industrialization:processing_unit_board` | Base of the circuit of the same tier. HV, EV, and SV boards can only be made in an assembler |
| Silicon stages | `modern_industrialization:monocrystalline_silicon`, `modern_industrialization:silicon_wafer`, `modern_industrialization:silicon_{n,p}_doped_plate` | 32 silicon dust and argon make one crystal; a cutting machine slices it into 32 wafers |
| Motors | `modern_industrialization:{motor,large_motor,advanced_motor,large_advanced_motor}` | Machine parts. Also item pipe upgrades |
| Pumps | `modern_industrialization:{pump,large_pump,advanced_pump,large_advanced_pump}` | Machine parts |
| Moving parts | `modern_industrialization:{piston,conveyor,robot_arm}` | LV machine parts |
| Machine casings and hulls | `modern_industrialization:{bronze,steel,advanced,turbo,highly_advanced,quantum}_machine_casing`, `modern_industrialization:{basic,advanced,turbo,highly_advanced,quantum}_machine_hull` | Casing for the body, hull for the voltage tier. Right-click a hull into an electric machine to change the cable tier it accepts |
| Magnetic parts | `modern_industrialization:{steel,stainless_steel}_rod_magnetic`, `modern_industrialization:cupronickel_wire_magnetic` | Made in the polarizer; for motors and the electric blast furnace |
| Heat exchangers (item) | `modern_industrialization:{small,large}_heat_exchanger` | Machine part and also a reactor component |
| Air Intake | `modern_industrialization:air_intake` | Placed in a freezer or pressurizer, never used up. Turns power into liquid air |
| Rubber Sheet, Wood Pulp | `modern_industrialization:{rubber_sheet,wood_pulp}` | Rubber insulates cables. Wood pulp makes paper |
| Uncooked Steel Dust | `modern_industrialization:uncooked_steel_dust` | Iron dust and coke dust, smelted into steel |
| Packer templates | `modern_industrialization:packer_{block,double_ingot}_template` | Not used up. Tell the packer which shape to press |
| Alloy sandwiches | `modern_industrialization:mixed_ingot_blastproof`, `modern_industrialization:mixed_plate_nuclear` | Packed layers that the implosion compressor turns into blastproof alloy and nuclear alloy |
| Lignite Coal, Coke | `modern_industrialization:{lignite_coal,coke}` | Fuels: lignite equals coal, coke burns 4 times as long |

## Resources, machines and logistics

### How machines work

- A recipe has a total EU cost. The machine starts at the base speed and **gets faster with every finished craft** while it keeps running. Idle time takes the speed away again, one step per tick.
- Speed caps: bronze 2 EU/t, steel 4 EU/t, electric single block 32 EU/t, electric multiblock 128 EU/t. Upgrades raise the electric caps. The fusion reactor starts at 128,000 EU/t and has no cap.
- Input slots are locked by clicking the lock. If the inputs fit two recipes, the machine stops until all output slots are locked. A hidden advancement ("Error 418 - I'm a teapot") marks the first time this happens.
- The guidebook advises against on-demand crafting networks such as AE2 for this reason.
- Nothing here explodes, pollutes, or harms players. An underpowered machine only loses speed.

| Name | ID | Effect |
|---|---|---|
| Basic, Advanced, Turbo, Highly Advanced, Quantum Upgrade | `modern_industrialization:{basic,advanced,turbo,highly_advanced,quantum}_upgrade` | Each item adds 2 / 16 / 64 / 512 / 999,999,999 EU/t to the cap. One stack of one type per machine |
| Overdrive Module | `modern_industrialization:overdrive_module` | The machine keeps its speed while idle, but also keeps paying the last recipe's EU |
| Redstone Control Module | `modern_industrialization:redstone_control_module` | Runs only with, or only without, a redstone signal |
| Steel Upgrade | `modern_industrialization:steel_upgrade` | Turns a bronze machine, boiler, or pump into steel, in place or in a crafting grid |

- Gunpowder on a steam machine doubles its speed for 2 minutes. More gunpowder adds time.
- Lubricant on an electric machine adds one speed step per 25 mB.

### Single-block machines

Bronze and steel versions run on steam (1 mB = 1 EU). A steel version is twice as fast. Electric versions run on cables.

| Name | ID | What it does |
|---|---|---|
| Forge Hammer | `modern_industrialization:forge_hammer` | No power. First ore doubling, plates, rods, bolts, rings, dusts. A hammer in its slot raises yields: iron ore gives 2 raw iron bare, 3 raw or 4 dust with a hammer; copper ore 5 raw bare, 8 raw or 12 dust |
| Compressor | `modern_industrialization:{bronze,steel,electric}_compressor` | Plates, curved plates, rings; 16 coal blocks into a diamond (5 minutes at base speed) |
| Macerator | `modern_industrialization:{bronze,steel,electric}_macerator` | 3 raw metal per ore, 1.5 dust per raw metal, and recycling of parts into dust |
| Mixer | `modern_industrialization:{bronze,steel,electric}_mixer` | Alloy dusts, concrete, lubricant, rubber; endless cobblestone, stone types, and clay |
| Cutting Machine | `modern_industrialization:{bronze,steel,electric}_cutting_machine` | Rods, bolts, gears, wafers, and every stonecutter recipe in the pack. Uses 1 mB lubricant or more per craft |
| Furnace | `modern_industrialization:{bronze,steel,electric}_furnace` | Every furnace recipe in the pack, at a tenth of the fuel |
| Packer, Unpacker | `modern_industrialization:{steel,electric}_packer`, `modern_industrialization:{steel,electric}_unpacker` | Pack nuggets, ingots, fuel rods, pipes; unpack blocks and take machines and hatches apart again |
| Wiremill | `modern_industrialization:{steel,electric}_wiremill` | Wire and fine wire |
| Assembler | `modern_industrialization:assembler` | Automates almost every crafted part, often cheaper than by hand |
| Polarizer | `modern_industrialization:polarizer` | Magnetic rods and wire |
| Centrifuge | `modern_industrialization:centrifuge` | Splits dusts and gases: monazite, uranium, liquid air, depleted fuel. Also turns any compostable item into plant oil (compost chance x 1,000 mB) |
| Electrolyzer | `modern_industrialization:electrolyzer` | Splits water, bauxite, salt, emerald, lapis; charges certus quartz; makes UU matter from power |
| Chemical Reactor | `modern_industrialization:chemical_reactor` | Acids, plastics, rubber, fuel cleaning; grows coral, grass, podzol, and mycelium; turns rotten flesh into leather; waxes or ages copper |
| Distillery | `modern_industrialization:distillery` | One oil product at a time |
| Water Pump | `modern_industrialization:{bronze,steel,electric}_water_pump` | Up to 1 / 2 / 16 buckets every 5 seconds with water on all sides |
| Replicator | `modern_industrialization:replicator` | See [Matter copying](#fusion-and-matter-copying) |

### Power and fuel

| Name | ID | Output | Notes |
|---|---|---|---|
| Bronze, Steel Boiler | `modern_industrialization:{bronze,steel}_boiler` | 8 / 16 EU/t of steam | Any furnace fuel; 1 burn tick = 20 EU, so one coal is 32,000 EU. Needs time to heat up. Pushes steam into neighbors |
| Steam Turbines | `modern_industrialization:{lv,mv,hv}_steam_turbine` | 32 / 128 / 512 EU/t | Normal steam only |
| Diesel Generators | `modern_industrialization:{lv,mv,hv}_diesel_generator` | 64 / 256 / 1,024 EU/t | Any liquid fuel at double value |
| Large Steam Boilers | `modern_industrialization:large_steam_boiler`, `modern_industrialization:advanced_large_steam_boiler` | 256 / 1,024 EU/t of steam | Multiblock. Item fuel at double value, liquid fuel at normal value. Wastes 80% of unused heat |
| High Pressure Large Steam Boilers | `modern_industrialization:high_pressure_large_steam_boiler`, `modern_industrialization:high_pressure_advanced_large_steam_boiler` | 2,048 / 8,192 EU/t | Need high pressure water |
| Large Steam Turbine | `modern_industrialization:large_steam_turbine` | 16,384 EU/t | Any steam. High pressure steam is worth 8 EU per mB. Water is not returned; a heat exchanger returns it |
| Large Diesel Generator | `modern_industrialization:large_diesel_generator` | 16,384 EU/t | Liquid fuel at double value |
| Nuclear Reactor | `modern_industrialization:nuclear_reactor` | up to 8,192 EU/t of steam per fluid hatch | See [Nuclear reactor](#nuclear-reactor) |
| Plasma Turbine | `modern_industrialization:plasma_turbine` | 1,048,576 EU/t | Helium plasma, 100,000 EU per mB |

Liquid fuel values in EU per mB, before the generator bonus: boosted diesel 800, diesel 400, biodiesel 250, heavy fuel 240, light fuel 160, creosote 160, naphtha 80, raw biodiesel 50, crude oil 16, synthetic oil 16, hydrogen 2.

### Cables, transformers, storage units

| Name | ID | Notes |
|---|---|---|
| LV cables | `modern_industrialization:{tin,copper,silver}_cable` | 32 EU/t tier; a network moves up to 256 EU/t |
| MV cables | `modern_industrialization:{cupronickel,electrum}_cable` | 128; network 1,024 |
| HV cables | `modern_industrialization:{aluminum,kanthal}_cable` | 1,024; network 8,192 |
| EV cables | `modern_industrialization:{annealed_copper,platinum}_cable` | 8,192; network 65,536 |
| Superconductor Cable | `modern_industrialization:superconductor_cable` | 128,000,000; network 1,024,000,000. Also turns an AE2 P2P tunnel into the EU P2P tunnel |
| Transformers | `modern_industrialization:*_transformer` | Eight blocks, one per direction between neighboring tiers. Low to high takes 5 inputs and gives 1 output; high to low is the reverse. Craft one alone to flip it |
| Storage Units | `modern_industrialization:{lv,mv,hv,ev,superconductor}_storage_unit` | 3.2 M / 12.8 M / 102.4 M / 819.2 M / 12.8 trillion EU. Comparator output, redstone control |
| Batteries | `modern_industrialization:{redstone,silicon,sodium,cadmium,plutonium}_battery` | LV / MV / HV / EV / SV. Add 320,000 / 1.28 M / 10.24 M / 81.92 M / 1.28 trillion EU each to a portable storage unit |
| Creative Storage Unit | `modern_industrialization:creative_storage_unit` | Endless EU. Creative only |

- Tiers must match exactly. A cable never burns; it just refuses to connect.
- **EU and FE.** MI power can feed any Forge Energy block at 1 EU = 10 FE. The reverse is off (`bidirectionalEnergyCompat = false`), so other mods' generators cannot power MI machines directly.

### Multiblocks

A controller block plus casings and hatches. Holding a wrench shows the ghost shape.

| Name | ID | Size (W x D x H) and main block | What it does |
|---|---|---|---|
| Coke Oven | `modern_industrialization:coke_oven` | 3x3x3 bricks | Coal into coke, with creosote at 50% |
| Steam Blast Furnace | `modern_industrialization:steam_blast_furnace` | 3x3x4 fire clay bricks | First steel, synthetic oil |
| Steam Quarry, Electric Quarry | `modern_industrialization:{steam,electric}_quarry` | steel casing base with a pipe frame and a chain | Ores from nothing, using up drills. See below |
| Oil Drilling Rig | `modern_industrialization:oil_drilling_rig` | 5x5x10 steel tower with a chain | Crude oil, shale oil, or water from nothing, using up drills |
| Large Tank | `modern_industrialization:large_tank`, `modern_industrialization:large_tank_hatch` | 3 to 7 per side, steel edges, glass | 64 B per block, 1,728 to 21,952 B. Breaking the controller destroys the fluid |
| Electric Blast Furnace | `modern_industrialization:electric_blast_furnace` | 3x3x4 heatproof casing, coil rings | Aluminum, silicon, stainless steel and more. Kanthal coils unlock recipes above 32 EU/t, up to 128 |
| Vacuum Freezer | `modern_industrialization:vacuum_freezer` | 3x3x4 frostproof casing | Cools hot ingots; liquid air, cryofluid |
| Distillation Tower | `modern_industrialization:distillation_tower` | 3x3, up to 10 tall, clean stainless casing | All oil products at once, one per level |
| Heat Exchanger | `modern_industrialization:heat_exchanger` | 3x3x5 | Swaps heat between water types; cools hot ingots 25 times faster with cryofluid; steam from lava |
| Pressurizer | `modern_industrialization:pressurizer` | plus shape, 4 tall, titanium | High pressure water and steam, 8 to 1; liquid air |
| Implosion Compressor | `modern_industrialization:implosion_compressor` | 3x3x4 titanium and blastproof casing | Uses industrial TNT or nukes: blastproof and nuclear alloy, tungsten, beryllium, iridium plate, diamonds, enchanted golden apple (64 gold blocks), singularity, nether star |
| Nuclear Reactor | (see power table) `modern_industrialization:nuclear_reactor` | 5, 7, 9, or 11 wide, 5 tall | Power and isotopes |
| Fusion Reactor | `modern_industrialization:fusion_reactor`, `modern_industrialization:fusion_chamber` | 15x15x3 ring | Helium plasma |

Coils and casings:

| Name | ID | Used for |
|---|---|---|
| Coils | `modern_industrialization:{cupronickel,kanthal,superconductor}_coil` | Electric blast furnace (first two); fusion chamber, plasma parts, gravichestplate (last) |
| Bricks | `modern_industrialization:fire_clay_brick`, `modern_industrialization:fire_clay_bricks`, `modern_industrialization:bronze_plated_bricks` | Steam blast furnace; large steam boiler |
| Pipe casings | `modern_industrialization:*_machine_casing_pipe` | Bronze, steel, stainless steel, titanium, iridium, and nuclear alloy; the inner columns of boilers, quarry, exchanger, pressurizer, turbine, reactor |
| Special casings | `modern_industrialization:{heatproof,frostproof,clean_stainless_steel,solid_titanium,plasma_handling_iridium}_machine_casing`, `modern_industrialization:blastproof_casing`, `modern_industrialization:nuclear_casing` | Blast furnace, freezer, tower, pressurizer and implosion compressor, plasma turbine, implosion compressor, nuclear reactor |

Hatches:

| Name | ID | Notes |
|---|---|---|
| Item hatches | `modern_industrialization:{bronze,steel,advanced,turbo,highly_advanced}_item_{input,output}_hatch` | 1 / 2 / 4 / 9 / 15 slots. One steel hatch raises a steam multiblock to steel speed |
| Fluid hatches | `modern_industrialization:{bronze,steel,advanced,turbo,highly_advanced}_fluid_{input,output}_hatch` | 4 / 16 / 64 / 256 / 1,024 B |
| Energy hatches | `modern_industrialization:{lv,mv,hv,ev,superconductor}_energy_{input,output}_hatch` | Buffer of 600 ticks of their tier |
| Nuclear hatches | `modern_industrialization:nuclear_{item,fluid}_hatch` | Fuel, control, and water slots of the reactor. Reached only from the top |
| ME hatches | `modern_industrialization:me_*_hatch` | Pattern provider and interface hatches for AE2, craftable. Added by the [AE2 Pattern Provider](modern-industrialization-ae2-pattern-provider.md) addon under this mod's namespace |
| Create stress hatches | `modern_industrialization:*_stress_input_hatch` | **No recipe.** Added by [Extended Integrations](modern-industrialization-extended-integrations.md) |
| Mekanism chemical hatches | `modern_industrialization:*_chemical_{input,output}_hatch` | **No recipe.** Same addon |
| Replication matter hatches | `modern_industrialization:*_matter_{input,output}_hatch` | **No recipe.** Same addon |
| Ars Nouveau source hatches | `modern_industrialization:*_source_input_hatch` | **No recipe.** Same addon |
| Chronon and enderic laser hatches | `modern_industrialization:chronon_input_hatch`, `modern_industrialization:enderic_laser_hatch` | **No recipe.** Same addon, for Tempad and Oritech |

- The 22 hatches without a recipe load and work, and no recipe in the pack asks for them. They are a ready-made way to build machines that run on magic source, rotation, or time for story content.

### Quarry and oil rig

Each run takes 600 ticks at base speed. The drill has a small chance to be used up.

| Drill | ID | Drill lost | Possible output per run |
|---|---|---|---|
| Copper | `modern_industrialization:copper_drill` | 10% | cobblestone, deepslate, tuff, stone types, dirt, gravel. In the oil rig: 16 B of water |
| Bronze | `modern_industrialization:bronze_drill` | 4% | iron and coal 40%, tin 30%, lignite 24%, copper and redstone 20%, gold 15%, osmium 12%, zinc 8% |
| Gold | `modern_industrialization:gold_drill` | 10% | Nether: 32 netherrack, blackstone, basalt, soul sand and soil, magma, quartz ore, gold ore, glowstone, **ancient debris 5%** |
| Steel | `modern_industrialization:steel_drill` | 4% | bauxite 40%, lead 25%, antimony and quartz 20%, nickel 18%, diamond and salt 12%, emerald and lapis 10% |
| Aluminum | `modern_industrialization:aluminum_drill` | 4% | Oil rig only: 500 mB crude oil |
| Stainless Steel | `modern_industrialization:stainless_steel_drill` | 4% (2% in the rig) | monazite 25%, tungsten 20%, titanium 15%, platinum 12%. In the oil rig: 4 B shale oil |
| Titanium | `modern_industrialization:titanium_drill` | 4% | fluorite 30%, uranium 20%, iridium 5% |

- A `create:mechanical_arm` in the quarry gives Create stones and zinc. A `mekanism:digital_miner` gives osmium, lead, fluorite, diamond, and uranium. Each has a 5% chance to be used up.
- Copper, bronze, gold, and steel drills work in the steam quarry (gold needs 8 EU/t and steel 12 EU/t, so those two need the electric one).
- Drill heads: `modern_industrialization:{aluminum,bronze,copper,gold,stainless_steel,steel,titanium}_drill_head`.
- **Story use:** a gold drill mines the Nether from the Overworld, netherite included. A copper drill in an oil rig is an endless well.

### Nuclear reactor

- **It cannot explode, melt down, or leak radiation.** A component that gets hotter than its limit is simply deleted. Any meltdown story needs a script.
- The top of the shell holds 9, 21, 37, or 69 hatches in a grid. Fuel rods send out neutrons, neutrons make heat, fluid hatches turn heat into steam. Every rod starts by itself.
- Fuel loses efficiency as it gets hot and falls to zero at its upper limit, which keeps a bad design from running away.

| Name | ID | Data |
|---|---|---|
| Uranium Fuel Rod | `modern_industrialization:uranium_fuel_rod` | natural uranium, about 635 M EU per single rod; best below 975 degrees, zero at 2,975 |
| LE Uranium Fuel Rod | `modern_industrialization:le_uranium_fuel_rod` | 676 M EU; 975 to 2,900 |
| HE Uranium Fuel Rod | `modern_industrialization:he_uranium_fuel_rod` | 748 M EU; 950 to 2,750 |
| LE MOX Fuel Rod | `modern_industrialization:le_mox_fuel_rod` | 666 M EU; 950 to 2,875 |
| HE MOX Fuel Rod | `modern_industrialization:he_mox_fuel_rod` | 727 M EU; 850 to 2,650 |
| Double and quad rods | `modern_industrialization:*_fuel_rod_{double,quad}` | 2 or 4 rods in one slot, packed with nuclear alloy |
| Depleted rods | `modern_industrialization:*_fuel_rod_depleted` | Left when a rod is spent. The centrifuge returns uranium 238 and the only plutonium in the mod: 27, 24, 18, 30, or 36 tiny dust per single rod, in the order of the rows above |
| Cadmium Control Rod | `modern_industrialization:cadmium_control_rod` | absorbs neutrons; limit 1,900 degrees |
| Carbon Large Plate | `modern_industrialization:carbon_large_plate` | slows neutrons; limit 2,500 |
| Invar Large Plate | `modern_industrialization:invar_large_plate` | reflects neutrons, almost no heat flow; limit 3,200 |
| Small and large heat exchangers | `modern_industrialization:{small,large}_heat_exchanger` | move heat to neighbors; limits 2,500 and 1,800 |

- Water in a fluid hatch slowly turns into deuterium, and heavy water into tritium.

### Fusion and matter copying

- **Fusion** recipes: deuterium + deuterium, deuterium + tritium, helium-3 + helium-3, or helium-3 + tritium. All cost 16,000 EU/t. Deuterium and tritium is the standard choice: 1 B of each for 14.4 M EU gives 1 B of plasma, worth 100 M EU.
- **UU matter:** a singularity in an electrolyzer (never used up) turns 100,000 EU into 1 mB. This is the mod's end point: power becomes matter.
- **Replicator:** 100 mB of UU matter (10 M EU) copies the item in its template slot, one copy per second, with no other power. It copies any item except those in `#modern_industrialization:replicator_blacklist` (73 items: this mod's barrels and portable storage unit, the vanilla bundle, 64 Spectrum items) and items that contain other items. Items with stored data, such as quest relics or Keeper drops, are not blocked by name, so check them before relying on their rarity.

### Pipes and containers

| Name | ID | Notes |
|---|---|---|
| Item Pipe | `modern_industrialization:item_pipe`, `modern_industrialization:*_item_pipe` | 16 items every 3 seconds per connection. Motors in the connection add 2 / 16 / 64 / 512 items each. 21-slot filter, which starts as an empty whitelist, so nothing moves until it is set. Priorities for both directions |
| Fluid Pipe | `modern_industrialization:fluid_pipe`, `modern_industrialization:*_fluid_pipe` | One fluid per network, 1 B per block. Longer networks and joined tanks move more per tick |
| ME Wire | `modern_industrialization:me_wire`, `modern_industrialization:*_me_wire` | AE2 cable that shares a block with pipes. Same channels as fluix cable; cannot hold parts |
| Pipe block | `modern_industrialization:pipe` | The placed form of every pipe and cable. Up to 3 in one block |
| EU P2P Tunnel | `modern_industrialization:energy_p2p_tunnel` | AE2 tunnel part for superconductor power. No recipe: right-click an AE2 P2P tunnel with a superconductor cable |
| Tanks | `modern_industrialization:{iron,bronze,steel,aluminum,stainless_steel,titanium}_tank` | 1 / 4 / 16 / 64 / 256 / 1,024 B. Keep their content when broken |
| Barrels | `modern_industrialization:{iron,bronze,steel,aluminum,stainless_steel,titanium}_barrel` | 1 / 32 / 128 / 512 / 2,048 / 8,192 stacks of one item. Keep their content when broken |
| Quantum Tank, Quantum Barrel | `modern_industrialization:quantum_{tank,barrel}` | 2,147,483,647 buckets or stacks. Each costs a singularity |
| Creative Tank, Creative Barrel | `modern_industrialization:creative_{tank,barrel}` | Endless source. Creative only |
| Configurable Chest, Configurable Tank | `modern_industrialization:configurable_{chest,tank}` | 27 lockable item slots, or 9 slots of 16 B, with auto-output |
| Trash Can | `modern_industrialization:trash_can` | Destroys items, fluids, and EU sent into it. In hand it empties a machine tank |

- Pipes come in 16 dye colors plus plain. Different colors do not connect. A water bucket or a mixer removes the color.

### Materials

One row per part shape. A star stands for the metal name.

| Name | ID | What it is for |
|---|---|---|
| Dusts and tiny dusts | `modern_industrialization:*_dust`, `modern_industrialization:*_tiny_dust` | The base of all alloys. 9 tiny dust = 1 dust |
| Crushed dusts | `modern_industrialization:*_crushed_dust` | Middle step for coal, gems, salt, chromium, manganese; macerate again |
| Ingots, nuggets, blocks | `modern_industrialization:*_ingot`, `modern_industrialization:*_nugget`, `modern_industrialization:*_block` | Normal metal forms |
| Hot ingots | `modern_industrialization:*_hot_ingot` | Seven metals leave the blast furnace hot and must be cooled in a freezer or heat exchanger. Holding one does no harm |
| Double ingots | `modern_industrialization:*_double_ingot` | Two ingots pressed together, for large plates and better yields |
| Plates | `modern_industrialization:*_plate` | Includes curved and large plates. Casings, tanks, tools |
| Rods, rings, bolts, gears | `modern_industrialization:*_{rod,ring,bolt,gear}` | Machine parts. Iron rings also make chainmail armor |
| Blades and rotors | `modern_industrialization:*_{blade,rotor}`, `modern_industrialization:invar_rotary_blade` | Pumps, turbines, saws |
| Wires and fine wires | `modern_industrialization:*_wire` | Cables and electronics |
| Raw metals | `modern_industrialization:raw_*` | Antimony, titanium, and tungsten are real drops. The others are unified away |

Where the special materials come from:

- **Battery alloy** lead + antimony. **Cupronickel** copper + nickel. **Kanthal** stainless steel + chromium + aluminum.
- **Stainless steel** 6 iron + chromium + nickel + manganese. Chromium comes from ruby dust, which comes from redstone. Manganese comes from raw iron.
- **Rare earths.** 9 monazite dust gives 3 neodymium, 3 yttrium, 3 cadmium.
- **Superconductor** iridium + 3 annealed copper + 3 yttrium + 2 neodymium.
- **Blastproof alloy** tungsten + titanium + stainless steel, pressed with TNT. **Nuclear alloy** adds beryllium (from emerald dust) and cadmium.
- **Uranium 235 and 238** come from the centrifuge: 9 uranium dust gives 1 tiny dust of 235 and 80 of 238.

### Fluids

Each fluid is a block ID without a placeable world form of its own, plus a bucket item. Buckets have no recipe because they are filled from a tank or machine. Steam is the exception: smelting a water bucket gives one.

| Name | ID | Role |
|---|---|---|
| Buckets | `modern_industrialization:*_bucket` | One for every fluid below |
| Steam and water cycle | `modern_industrialization:steam`, `modern_industrialization:heavy_water`, `modern_industrialization:heavy_water_steam`, `modern_industrialization:high_pressure_*` | Power transport and reactor cooling |
| Crude oils | `modern_industrialization:{crude_oil,shale_oil,sulfuric_crude_oil}` | From the oil rig |
| Sour cuts | `modern_industrialization:sulfuric_{light_fuel,heavy_fuel,naphtha}` | Must be cleaned with hydrogen; gives back sulfuric acid |
| Fuels | `modern_industrialization:{light_fuel,heavy_fuel,naphtha,diesel,boosted_diesel,biodiesel,raw_biodiesel,creosote,raw_synthetic_oil,synthetic_oil}` | Burned, or used for rubber |
| Cracked fuels | `modern_industrialization:steam_cracked_*` | Distilled into the gases below |
| Petrochemicals | `modern_industrialization:{methane,acetylene,ethylene,propene,butadiene,benzene,toluene,ethylbenzene,styrene,styrene_butadiene,vinyl_chloride,caprolactam,acrylic_acid,ethanol,diethyl_ether}` | Steps toward plastics, TNT, and better fuel |
| Plastics and rubbers | `modern_industrialization:{polyethylene,polyvinyl_chloride,nylon,acrylic_glue,styrene_butadiene_rubber,synthetic_rubber}` | Circuit boards, upgrades, rubber sheets. Nylon copies string, acrylic glue copies slimeballs |
| Farm route | `modern_industrialization:{plant_oil,sugar_solution}` | Compostables to plant oil to biodiesel; sugar to ethanol. Power without drilling |
| Acids and solutions | `modern_industrialization:{sulfuric_acid,hydrochloric_acid,sodium_hydroxide,chromium_hydrochloric_solution,manganese_sulfuric_solution,platinum_sulfuric_solution,purified_platinum_sulfuric_solution}` | Refining chromium, manganese, platinum, titanium |
| Gases | `modern_industrialization:{hydrogen,oxygen,nitrogen,argon,chlorine,helium,liquid_air}` | From water, air, and salt |
| Fusion fluids | `modern_industrialization:{deuterium,tritium,helium_3,helium_plasma}` | Reactor and fusion |
| Service fluids | `modern_industrialization:{lubricant,cryofluid,molten_redstone,soldering_alloy}` | Cutting, cooling, electronics |
| UU Matter | `modern_industrialization:uu_matter` | Pure matter for copying and for the quantum upgrade |

### Unified and unmakeable items

These exist but no recipe gives them, because Almost Unified replaces the result with an AllTheOres item (or a vanilla one):

- Block, dust, ingot, nugget, plate, gear, rod, and raw forms of aluminum, bronze, copper, electrum, gold, invar, iridium, iron, lead, nickel, platinum, silver, steel, tin, and uranium, wherever AllTheOres has the same shape.
- Diamond dust and plate, ruby dust, sulfur dust and block.
- Ore blocks of lead, nickel, tin, uranium, platinum, and iridium as items.
- This mod's own shapes of the same metals (curved and large plates, rings, bolts, blades, rotors, wires, double ingots, tiny dusts) are still made and used.

In the other direction, this mod wins for tungsten, emerald dust, and lapis dust. Tungsten from [HBM](reinhardts-hbm-neoforgeport.md), [Superb Warfare](superb-warfare.md), [Ryzer Gen](ryzer-gen.md), and [Subterrous](subterrous.md) drops or smelts as MI tungsten.

## Food and farming

| Name | ID | Notes |
|---|---|---|
| Iridium Alloy Ingot | `modern_industrialization:mixed_ingot_iridium` | The only edible item: 20 hunger, 40 saturation |

- Enchanted golden apples can be mass produced: 64 gold blocks, 1 apple, 1 industrial TNT.
- Crops matter as fuel: everything a composter accepts becomes plant oil.

## Lore and guidance

- The mod has no story, characters, or written lore. The guidebook (`modern_industrialization:guidebook`, subtitle "Technology For Newbies") is a real manual with 37 English pages in four parts: Steam Age, Electric Age, Midgame, Endgame. It shows rotating 3D multiblock shapes. From the midgame on it says it will only give the most important facts.
- Its voice is dry engineer humor and fits a cocky in-world engineering guild. The replicator page ends by telling the player that Minecraft is now "Yourcraft".
- 71 advancements, from the guidebook to the replicator, with joke names: "Coke-A Cola" (coke oven), "3.6 Roentgen" (reactor), "I've become Death, Destroyer of Worlds" (nuke), "Pocket Black Hole" (singularity), "Quantum Immortality" (quantum chestplate), "Legal Duping" (replicator). Each is a usable trigger for story progress, for example `modern_industrialization:nuclear_reactor` or `modern_industrialization:singularity`.

## Integrations

- **Pack recipes that need MI parts** (`pack/kubejs/server_scripts/fractured_realities_recipes.js`, 25 besides the replicator):

| MI part | Needed for |
|---|---|
| steel machine casing | Bastion keystone core, Marvel suit table, Armageddon builder stone |
| electronic circuit | AE2 controller, Point Blank printer, Empowered Eye of Fracture, Armageddon titan insigna |
| digital circuit | Singularity keystone, **Leyline Anchor Core**, Alchemistry combiner and dissolver, Superb Warfare vehicle table, Tempad, AE infinity card, empty infinity drive, Armageddon Key of Doom |
| quantum circuit | **Reality Recompiler Core**, Just Dire Things paradox machine, AE dimension card, infinity storage drive |
| quantum machine hull | **Ark Hull Grid**, Replication replicator, HBM rocket assembly and rocket launch pad |
| singularity | **Ark Singularity Engine** |

- The Deployable Military Airbase (`pack/global_packs/required_data/lead-leylines-compat-recipes/`) takes 4 quantum circuits.
- So act 1 needs MI at HV level (digital circuit) for the Anchor, and act 3 needs the reactor, quantum tier, and one singularity.
- **Addons in the pack:** [Extended Industrialization](extended-industrialization.md) (more machines, the nano suit that can absorb the gravichestplate, wireless Tesla power), [Industrialization Overdrive](industrialization-overdrive.md), [Solar Industrialization](solar-industrialization.md), [Applied Industrialization](applied-industrialization.md), [AE2 Pattern Provider](modern-industrialization-ae2-pattern-provider.md), [Extended Integrations](modern-industrialization-extended-integrations.md), [Modern Industrial Routers](modern-industrial-routers.md), [Structure Viewer](modern-industrialization-structure-viewer.md), [Tesseract API](tesseract-api-neoforge.md).
- [Modern Dynamics](modern-dynamics.md) cables convert to and from MI cables of the same tier.
- [Applied Energistics 2](applied-energistics-2.md): ME wire and EU P2P tunnel. [Create](create.md) and Mekanism: quarry recipes and shared processing.
- [FTB Quests](ftb-quests-forge.md) and [FTB Teams](ftb-teams-forge.md): items made in a machine count as crafted by the player who placed it and advance quests for the whole team, even while they are offline. The mod adds a quest task type for finishing a multiblock, which no pack quest uses yet.
- [Jade](jade.md) shows machine progress. [JEI](jei.md) lists every recipe and shape. [Almost Unified](almostunified.md) rewrites machine outputs.
- [KubeJS](kubejs.md) can add machines, multiblocks, hatches, casings, materials, fluids, cable tiers, blast furnace coils, neutron rules, and recipes.
- **For story machines:** a recipe can require a dimension, a biome, a certain block below or behind the machine, or a custom KubeJS condition. No recipe uses this today. It would allow a machine that only works in one biome or on top of a leyline block.
- **Attributes for bosses:** `modern_industrialization:quantum_armor` and `modern_industrialization:infinite_damage` can be put on any mob.

## Needs a runtime test

- Which Keepers and other bosses survive a quantum sword hit, and whether the full quantum set really stops void damage and `/kill`.
- Whether the electric packer accepts the 1,000,000 EU/t recipe with one quantum upgrade and superconductor cable in this pack.
- Whether the replicator copies pack relics, keystones, and Keeper drops.
- Whether a player in quantum armor can finish the last Keepers without risk, and whether the Voiderite lock drops the armor without losing its data.
- Whether MI ores generate at the listed rates next to AllTheOres. Counts come from the feature data, not a survey.

## Evidence

- Jar `Modern-Industrialization-2.5.14.jar` (sha1 `8f122913d132df703a5b68c911f1c9fb41e8b3b1`): `neoforge.mods.toml`, data maps, guidebook, advancements, language file.
- Decompiled classes in `aztech.modern_industrialization`: `MI`, `MIItem`, `MIFluids`, `MIMaterials`, `machines.components.CrafterComponent`, `machines.init.*`, `nuclear.*`, `items.armor.MIArmorEffects`, `items.tools.QuantumSword`, `items.SteamDrillItem`, `items.diesel_tools.DieselToolItem`, `pipes.*`, `compat.*`, `machines.recipe.RecipeConversions`, `machines.recipe.condition.*`, `config.MIServerConfig`, `config.MIStartupConfig`.
- Final server data dump: recipes, loot tables, placed features, biomes, tags, template pools. The villager trades come from code because the dump could not read them.
- Pack files: `pack/config/modern_industrialization-server.toml`, `pack/config/almostunified/unification/materials.json`, `pack/kubejs/server_scripts/fractured_realities_recipes.js`, `pack/kubejs/server_scripts/armageddon_gear_tags.js`, `pack/config/ftbquests/quests/`.
- `armageddon_mod` procedures `VoideriteArmorPreventionProcedureProcedure` and the two Voiderite tool procedures for the gear lock.
