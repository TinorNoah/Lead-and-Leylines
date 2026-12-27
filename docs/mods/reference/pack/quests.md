+++
path = "pack/quests"
kind = "pack"
status = "verified"
evidence = ["config", "data"]
checked = 2026-12-27
gaps = []
+++

# Quests

The FTB Quests book in `pack/config/ftbquests/`: 249 quests in 22 chapters. This page lists what each quest asks for. What the items, bosses, and gates do is on the mod pages, the [scripts page](kubejs-scripts.md), and the [datapacks page](datapacks.md).

## In this pack

- The groups are Bastion Zero, three story acts, the Off the Chart surveys, Science & Industry, Arcane & Forbidden, Arsenal, Fracture Powers, and the Lore Codex.
- Quests do not take the items they ask for, and rewards are claimed by hand (`data.snbt`).
- **Quests guide; they do not gate.** Dimension locks, recipes, and gear tiers come from the scripts and Armageddon. A player can skip the book.
- Finale quests list the full pearl recipe. "The Convergence Breach" also asks for the Bringer of Doom kill, and its text says that the second form starts Hardmode.
- Every item and advancement named in a task exists in the game's registries.

### Problems found

1. **The story line first stops in chapter 4, at "The Last Name on the List".** In survival the Paladin cannot be summoned before entering the End, and the End opens only after the Paladin dies ([Armageddon](../entries/armageddon.md), problem 1).
2. **It stops again at "A Furnace Without a Chimney".** It asks for `oritech:black_hole_block`, which cannot be obtained ([scripts page](kubejs-scripts.md)). That quest and 28 after it, including the whole of Acts II and III, cannot be completed.
3. Story quests in the Fracture Powers chapter complete on story events, and their text does not say what to do.

## Lore and guidance

The eight story logs are given by story quests and also have their own chapter:

| Quest | Asks for |
|---|---|
| Water-Stained Datapad | `kubejs:lore_datapad_bastion` |
| Datapad in a Ration Tin | `kubejs:lore_datapad_keepers` |
| Tablet with a Pressed Leaf | `kubejs:lore_tablet_verdant` |
| Warm Tablet | `kubejs:lore_tablet_crucible` |
| Datapad with a Cracked Lens | `kubejs:lore_datapad_chromatic` |
| Datapad, Handled Too Often | `kubejs:lore_datapad_failure` |
| Thumb-Worn Tablet | `kubejs:lore_tablet_dominion` |
| Bundle of Workshop Notes | `kubejs:lore_datapad_ark` |
| Overworld Keeper Relics (optional) | `armageddon_mod:iron_colossus_relic`, `armageddon_mod:goblin_lord_relic`, `armageddon_mod:arion_relic`, `armageddon_mod:eldorath_relic` |
| Nether & End Relics (optional) | `armageddon_mod:zoranth_relic`, `armageddon_mod:elvenite_paladin_relic`, `armageddon_mod:vaedric_the_fallen_wanderer_relic`, `armageddon_mod:bringer_of_doom_relic` |
| Hardmode Dominion Relics (optional) | `armageddon_mod:the_calamities_relic_1`, `armageddon_mod:sanghor_lord_of_the_blood_relic`, `armageddon_mod:zoranth_newborn_of_the_zenith_relic`, `armageddon_mod:nyxaris_the_veil_of_oblivion_relic` |

### Act I, chapter 1: The Night Ferry

The optional quests are small base errands and three stations to read: a bell, a spanner plate, and a tide gauge.

| Quest | Asks for |
|---|---|
| Three Bells | `checkmark` |
| The Parts Drawer (optional) | `create:andesite_alloy` ×8, `item_tag(c:ingots/brass)` ×4 |
| The Dead Line | advancement `armageddon_mod:iron_remote_advancement` |
| The Flower on Its Head | advancement `armageddon_mod:the_iron_keeper` |
| The Weight of a Fare | advancement `armageddon_mod:the_gold_keeper` |
| The Green Seal | `armageddon_mod:emerald_totem` |
| A Road at Dusk | advancement `armageddon_mod:the_emerald_keeper` |
| Ring Once (optional) | advancement `lead_leylines:watch_bell` |
| A Fire for the Late Boat (optional) | `minecraft:campfire`, `minecraft:barrel` |
| Room to Sidestep (optional) | `minecraft:bow`, `minecraft:arrow` ×8 |
| The Second Voice (optional) | advancement `lead_leylines:watch_spanner` |
| A Tongue for the Bell | `modern_industrialization:forge_hammer` |
| Keep the Pipes Warm (optional) | `modern_industrialization:bronze_water_pump` |
| Lights in Pairs (optional) | `minecraft:lantern` ×2 |
| The Coin Without a Hole | advancement `armageddon_mod:gilded_coin_advancement` |
| Hold the Boat (optional) | advancement `lead_leylines:watch_tide` |
| A Clock for the Kitchen (optional) | `minecraft:clock` |

### Act I, chapter 2: The Verdant Veil

| Quest | Asks for |
|---|---|
| Flowers on the Water | enter `twilightforest:twilight_forest` |
| A Tower in the Trees | `twilightforest:lich_trophy` |
| The Last Hour of Evening | `twilight_endgame:ruler_trophy` |
| Cold Front | `iceandfire:ice_dragon_heart`, `iceandfire:lightning_dragon_heart` |
| The Verdant Crown | `kubejs:keystone_verdant_crown` |
| A Mason’s Mark | `armageddon_mod:builder_stone` |
| The Man Beside the Door | advancement `armageddon_mod:overworld_conqueror` |

### Act I, chapter 3: The Scorched Crucible

| Quest | Asks for |
|---|---|
| Ash on the Sill | enter `minecraft:the_nether` |
| An Eye in the Furnace | `bosses_of_mass_destruction:blazing_eye` |
| A Drop on the Scale | `neovitae:blood_orb_apprentice`, `forbidden_arcanus:mundabitur_dust` |
| A Skull Still Warm | `armageddon_mod:fiery_wither_skull` |
| The Last Patrol | advancement `armageddon_mod:the_netherite_keeper` |
| The Crucible Seal | `kubejs:keystone_crucible_seal` |

### Act I, chapter 4: The Chromatic Abyss

| Quest | Asks for |
|---|---|
| A Colour With Weight | enter `spectrum:deeper_down` |
| Under the Listening Floor | enter `deeperdarker:otherside` |
| A Place for Everything | `ae2:controller` |
| The Pattern Library (optional) | `pointblank:printer` |
| Trial by Contradiction | `fdbosses:fire_and_ice_core`, `fdbosses:justice_core` |
| The Badge on the Door | `armageddon_mod:titan_insigna` |
| The Last Name on the List | advancement `armageddon_mod:the_elvenite_keeper` |
| The First and Fourth Sockets | `kubejs:keystone_bastion_core`, `kubejs:keystone_chromatic_prism` |
| A Lens for Ilse | `kubejs:empowered_eye_of_fracture` |

### Act I, chapter 5: The Astral Shatter

| Quest | Asks for |
|---|---|
| A Light on the Far Bank | enter `minecraft:the_end`, advancement `minecraft:end/kill_dragon` |
| An Island That Rings | `bosses_of_mass_destruction:obsidian_heart`, `betterend:aeternium_ingot` |
| A Furnace Without a Chimney | `mekanism:pellet_polonium`, `oritech:black_hole_block`, `cataclysm:ignitium_ingot` |
| What Falls Forever | `armageddon_mod:wanderers_fallen_shard`, advancement `armageddon_mod:the_voiderite_keeper` |
| The Last Two Sockets | `kubejs:keystone_singularity_heart`, `kubejs:keystone_apex_catalyst` |
| A Dry Run | `kubejs:leyline_anchor_core`, `armageddon_mod:the_key_of_doom` |
| The Convergence Breach | `kubejs:shattered_anchor_fragment`, advancement `lead_leylines:act1_anchor_failed`, advancement `armageddon_mod:bringer_od_doom_advancement` |

### Act II, chapter 6: What Held Us Up

| Quest | Asks for |
|---|---|
| Four Seconds | `armageddon_mod:sigil_of_calamity`, advancement `armageddon_mod:the_cataclysm_keeper` |
| Light That Stays | enter `eternal_starlight:starlight`, `eternal_starlight:aethersent_ingot` |
| Three Posts to Fill | `kubejs:fracture_seal_iron`, `kubejs:fracture_seal_gold`, `kubejs:fracture_seal_emerald` |
| Where the Fault Runs | `kubejs:fracture_seal_diamond`, `kubejs:fracture_seal_netherite`, `kubejs:fracture_seal_elvenite` |

### Act II, chapter 7: The Crown of Dominion

| Quest | Asks for |
|---|---|
| Under Glass | `armageddon_mod:cocoon_of_blood`, advancement `armageddon_mod:the_blood_keeper` |
| Zoranth at Noon | `armageddon_mod:the_sun_emblem`, advancement `armageddon_mod:the_sun_keeper` |
| Echo Sounding | `singulo:awakening_echo_core`, `celestech:nebula_core` |
| The Last Watchman | `armageddon_mod:the_corrupted_tear`, advancement `armageddon_mod:the_shadow_keeper` |
| A Full Circuit | `kubejs:fracture_seal_voiderite`, `kubejs:fracture_seal_doom`, `kubejs:fracture_seal_calamity`, `kubejs:fracture_seal_blood`, `kubejs:fracture_seal_zenith`, `kubejs:fracture_seal_oblivion` |
| A Crown Nobody Wears | `kubejs:dormant_sovereigns_crown` |
| The Gauntlet of Rupture | `kubejs:sovereigns_crown`, advancement `lead_leylines:act2_sovereigns_crown` |

### Act III, chapter 8: The Long Crossing

| Quest | Asks for |
|---|---|
| Clear for Launch | `reinhardtshbm:launch_pad_rocket`, enter `reinhardtshbm:orbit` |
| Ballast | `reinhardtshbm:block_desh`, `reinhardtshbm:block_schrabidium` |
| The Spare Parts Problem | `mekanism:pellet_antimatter`, `modern_industrialization:quantum_machine_hull`, `replication:replicator`, `justdirethings:paradoxmachine` |
| Light in a Bottle | `singulo:awakening_ergosphere_core`, `singulo:artificial_star_core` |
| A Hull and a Heart | `kubejs:ark_hull_grid`, `kubejs:ark_singularity_engine` |
| A Place for the Orchard | `kubejs:ark_biosphere_archive`, `kubejs:ark_apex_genome` |

### Act III, chapter 9: Zero-Point Purge

| Quest | Asks for |
|---|---|
| The Passenger List | `kubejs:reality_recompiler_core` |
| Last Boat Out | `kubejs:omniversal_core`, advancement `lead_leylines:act3_omniversal_victory` |
| Breakfast on the Other Side (optional) | `modern_industrialization:replicator` |

### Off the Chart (field surveys)

Nine optional trips to places the story does not visit. Each has a short note from Ilse or Solis and says how to get in.

| Quest | Asks for |
|---|---|
| A Minute on the Ground (optional) | enter `patakos_bosses:colossus_lair` |
| An Address in the Dark (optional) | advancement `excessive_utilities:guide/tlm` |
| The Ferryman’s Reach (optional) | enter `kryzenth:underworld` |
| The Eighth Bearing (optional) | advancement `kryzenth:enter_abyss` |
| The Cost of a Shadow (optional) | advancement `excessive_utilities:guide/depths` |
| Weather in Orange (optional) | advancement `theoreticalsciences:titan_arrival` |
| A Sounding Through Ice (optional) | advancement `theoreticalsciences:ocean_arrival` |
| The Other End of the Line (optional) | advancement `theoreticalsciences:hadal_arrival` |
| A Table by the Window (optional) | advancement `theoreticalsciences:orbit_arrival` |

### Fracture Powers

| Quest | Asks for |
|---|---|
| A Suit on the Clothesline | `marvel:suit_table` |
| The Weight of a Sleeve | `marvel:vibranium_ingot`, `marvel:adamantium_ingot` |
| Every Lamp at Once (optional) | advancement `lead_leylines:collision_1_nether` |
| Not a Star (optional) | advancement `lead_leylines:collision_2_orbital` |
| The Ground Has Somewhere to Be (optional) | advancement `lead_leylines:act1_anchor_failed` |

## Technical behaviour

### Getting Started

| Quest | Asks for |
|---|---|
| The Last Ordinary Thing | `checkmark` |
| Maren’s Bread Run | `sophisticatedbackpacks:iron_backpack` |
| A Pick That Bites | `iceandfire:copper_pickaxe` |
| A Light in the Window | `item_tag(minecraft:beds)` |
| Wire, Teeth and a Weight | `item_tag(c:ingots/iron)` ×16, `minecraft:redstone` ×9, `item_tag(c:raw_materials/zinc)` ×4 |
| The Brass Contact | `create:andesite_alloy` ×5, `item_tag(c:ingots/brass)`, `minecraft:redstone_block` |
| Take the Signal Outside | advancement `armageddon_mod:iron_remote_advancement` |
| What Is Locked (optional) | `checkmark` |
| Keys Worth Knowing (optional) | `checkmark` |
| The Walk Back (optional) | `checkmark` |
| Two Old Heirlooms (optional) | `checkmark` |
| Lost Your Tome? (optional) | 10 levels |

### Steam Age

| Quest | Asks for |
|---|---|
| MI Guidebook | `modern_industrialization:guidebook` |
| Forge Hammer | `modern_industrialization:forge_hammer` |
| Iron Hammer | `modern_industrialization:iron_hammer` |
| Bronze Ingots | `item_tag(c:ingots/bronze)` ×16 |
| Bronze Machine Casings | `modern_industrialization:bronze_machine_casing` ×4 |
| Bronze Boiler | `modern_industrialization:bronze_boiler` |
| Bronze Water Pump | `modern_industrialization:bronze_water_pump` |
| Bronze Compressor | `modern_industrialization:bronze_compressor` |
| Coke Oven | `modern_industrialization:coke_oven`, `modern_industrialization:bronze_item_input_hatch`, `modern_industrialization:bronze_item_output_hatch`, `modern_industrialization:bronze_fluid_input_hatch`, `modern_industrialization:bronze_fluid_output_hatch`, `minecraft:bricks` ×21 |
| Steam Blast Furnace | `modern_industrialization:steam_blast_furnace`, `modern_industrialization:fire_clay_bricks` ×29, `modern_industrialization:bronze_item_input_hatch`, `modern_industrialization:bronze_item_output_hatch`, `modern_industrialization:bronze_fluid_input_hatch` |
| Steel Machine Casings | `modern_industrialization:steel_machine_casing` ×4 |
| Steel Upgrade | `modern_industrialization:steel_upgrade` |
| Analog Circuit | `modern_industrialization:analog_circuit` |
| Bronze Macerator | `modern_industrialization:bronze_macerator` |
| Bronze Furnace | `modern_industrialization:bronze_furnace` |
| Bronze Mixer | `modern_industrialization:bronze_mixer` |
| Lubricant | `modern_industrialization:lubricant_bucket` |
| Steam Quarry | `modern_industrialization:steam_quarry` |

### Electric Age

| Quest | Asks for |
|---|---|
| Battery Alloy | `modern_industrialization:battery_alloy_ingot` ×4 |
| Tin Cable | `modern_industrialization:tin_cable` ×8 |
| Redstone Battery | `modern_industrialization:redstone_battery` |
| Basic Machine Hull | `modern_industrialization:basic_machine_hull` |
| Motor | `modern_industrialization:motor` |
| Pumps, Pistons, Conveyors | `modern_industrialization:pump`, `modern_industrialization:piston`, `modern_industrialization:conveyor` |
| LV Steam Turbine | `modern_industrialization:lv_steam_turbine` |
| Electric Wiremill | `modern_industrialization:electric_wiremill` |
| Electric Macerator | `modern_industrialization:electric_macerator` |
| Electric Compressor | `modern_industrialization:electric_compressor` |
| LV to MV Transformer | `modern_industrialization:lv_mv_transformer` |

### Oil Age

| Quest | Asks for |
|---|---|
| Steel Drill | `modern_industrialization:steel_drill` ×4 |
| Oil Drilling Rig | `modern_industrialization:oil_drilling_rig` |
| Crude Oil | `modern_industrialization:crude_oil_bucket` ×8 |
| Distillery | `modern_industrialization:distillery` |
| Chemical Reactor | `modern_industrialization:chemical_reactor` |
| Diesel | `modern_industrialization:diesel_bucket` ×8 |
| LV Diesel Generator | `modern_industrialization:lv_diesel_generator` |
| Lubricant | `modern_industrialization:lubricant_bucket` ×4 |
| Diesel Mining Drill | `modern_industrialization:diesel_mining_drill` |
| Rubber Sheet | `modern_industrialization:rubber_sheet` ×16 |

### Create

| Quest | Asks for |
|---|---|
| Andesite Alloy | `create:andesite_alloy` ×16 |
| Andesite Casing | `create:andesite_casing` ×4 |
| Water Wheel | `create:water_wheel` |
| Mechanical Press | `create:mechanical_press`, `create:depot` |
| Goggles & Wrench (optional) | `create:goggles`, `create:wrench` |
| Millstone (optional) | `create:millstone` |
| Mechanical Mixer | `create:mechanical_mixer`, `create:basin` |
| Encased Fan (optional) | `create:encased_fan` |
| Moving Contraptions (optional) | `create:mechanical_drill`, `create:super_glue` |
| Brass Before the Nether | `item_tag(c:ingots/brass)` ×8 |
| Electron Tubes | `create:electron_tube` ×2 |
| Deployer | `create:deployer`, `create:brass_casing` |
| Precision Mechanism | `create:precision_mechanism`, `create:mechanical_crafter` |
| Crushing Wheels | `create:crushing_wheel` ×2 |
| Mechanical Arm (optional) | `create:mechanical_arm` |
| Rotation Speed Controller (optional) | `create:rotation_speed_controller` |
| Blaze Burner | `create:blaze_burner` |
| Steam Engine | `create:steam_engine`, `create:fluid_tank` ×4 |
| Item Vault | `create:item_vault` ×2 |
| Packages & Stock Links | `create:packager`, `create:stock_link`, `create:stock_ticker` |
| Frogports (optional) | `create:package_frogport` ×2, `create:chain_conveyor` ×2 |
| Trains (optional) | `create:track_station`, `create:track` ×32 |
| Alternator | `createaddition:alternator` |
| Ore Excavation (optional) | `createoreexcavation:drilling_machine` |

### Applied Energistics

| Quest | Asks for |
|---|---|
| Find a Meteorite | `ae2:charger`, `ae2:crank`, `ae2:meteorite_compass` |
| Inscriber Presses | `ae2:logic_processor_press`, `ae2:calculation_processor_press`, `ae2:engineering_processor_press`, `ae2:silicon_press` |
| Certus Quartz | `ae2:certus_quartz_crystal` ×16 |
| Fluix Crystals | `ae2:charged_certus_quartz_crystal`, `ae2:fluix_crystal` ×8 |
| Circuits Without an Inscriber | `ae2:silicon` ×8, `ae2:printed_silicon` ×2 |
| The Three Processors | `ae2:logic_processor` ×2, `ae2:calculation_processor` ×2, `ae2:engineering_processor` ×2 |
| Energy Acceptor | `ae2:energy_acceptor`, `ae2:fluix_glass_cable` ×8 |
| ME Drive | `ae2:drive`, `ae2:item_storage_cell_1k` ×2 |
| Crafting Terminal | `ae2:crafting_terminal` |
| Storage Bus & Interface | `ae2:storage_bus`, `ae2:interface` |
| Growth Accelerator (optional) | `ae2:growth_accelerator` ×2 |
| Bigger Cells | `ae2:item_storage_cell_16k` |
| Autocrafting | `ae2:pattern_encoding_terminal`, `ae2:pattern_provider`, `ae2:molecular_assembler` |
| Crafting CPU | `ae2:1k_crafting_storage` |
| ME Requester (optional) | `merequester:requester` |
| Wireless Terminal (optional) | `ae2:wireless_access_point`, `ae2:wireless_crafting_terminal` |
| ME Controller | `ae2:controller` |
| Dense Cable | `ae2:fluix_smart_dense_cable` ×4 |
| ExtendedAE | `extendedae:crystal_assembler`, `extendedae:circuit_cutter`, `extendedae:ex_pattern_provider` |
| MEGA Cells | `megacells:item_storage_cell_1m` |
| Singularity | `ae2:condenser`, `ae2:singularity` |
| Quantum Computer | `advanced_ae:reaction_chamber`, `advanced_ae:quantum_core` |
| Tempad Travel (optional) | `tempad:tempad` |

### Nuclear, Singularity & Space

| Quest | Asks for |
|---|---|
| Voltex & Ryzer Gen | `industrial_core:carbon_composite_ingot`, `ryzergen:reactor_heart` |
| Mekanism & Oritech | `mekanism:steel_casing`, `oritech:energite_ingot` |
| Alchemistry (optional) | `alchemistry:dissolver`, `alchemistry:combiner` |
| Singulo & CelesTech | `singulo:degenerate_nucleus`, `celestech:quasar_crown` |

### Arcane & Forbidden Arts

| Quest | Asks for |
|---|---|
| Ars Nouveau & Addons | `ars_nouveau:source_gem`, `ars_nouveau:archmage_spell_book` |
| Iron's Spells & Sub-Schools | `irons_spellbooks:arcane_essence`, `irons_spellbooks:eldritch_manuscript` |
| Neo Vitae (Blood Magic) | `neovitae:blood_orb_apprentice`, `neovitae:blood_orb_archmage` |
| Forbidden & Arcanus | `forbidden_arcanus:mundabitur_dust`, `forbidden_arcanus:eternal_stella` |
| Spectrum: Hidden Colors | `spectrum:shimmerstone_gem`, `spectrum:bedrock_dust` |
| Apotheosis & Fallen Gems | `apotheosis:godforged_pearl` |

### Arsenal & Boss Bounty Board

| Quest | Asks for |
|---|---|
| Tier 1-3: TaCZ Firearms | `tacz:gun_smith_table` |
| Tier 4: Vic's Point Blank | `pointblank:printer` |
| Tier 5: Heavy Warfare & SKY ACES | `superbwarfare:vehicle_assembling_table`, `kubejs:deployable_airbase` |
| Overworld & Ocean Bounties | `mowziesmobs:wrought_axe`, `aquamirae:abyssal_amethyst` |
| L_Ender's Cataclysm | `cataclysm:ignitium_ingot`, `cataclysm:cursium_ingot` |
| Tri-Dragonsteel Forging | `iceandfire:dragonsteel_fire_ingot`, `iceandfire:dragonsteel_ice_ingot`, `iceandfire:dragonsteel_lightning_ingot` |

### Useful Mods

| Quest | Asks for |
|---|---|
| Useful Mods | `checkmark` |
| Waystones | `item_tag(waystones:waystones)` |
| Warp Stone | `waystones:warp_stone` |
| OpenBlocks Elevators | `item_tag(elevatorid:elevators)` |
| Tempad | `tempad:tempad` |
| Nature's Compass | `naturescompass:naturescompass` |
| Explorer's Compass | `explorerscompass:explorerscompass` |
| Comforts: Sleeping Bags | `item_tag(comforts:sleeping_bags)` |
| Construction Sticks | `item_tag(constructionstick:construction_sticks)` |
| Building Gadgets | `or(item(buildinggadgets2:gadget_building)item(buildinggadgets2:gadget_exchanging)item(buildinggadgets2:gadget_copy_paste)item(buildinggadgets2:gadget_cut_paste)item(buildinggadgets2:gadget_destruction))` |
| Mining Gadgets | `or(item(mininggadgets:mininggadget_simple)item(mininggadgets:mininggadget_fancy)item(mininggadgets:mininggadget))` |
| Tape Measure | `measurements:tape_measure` |
| Multibuilder Tool | `mbtool:mbtool` |
| Pipe Connector | `pipe_connector:pipe_connector` |
| Crystalix Wand & Glass | `crystalix:crystalix_wand` |
| Glassential Utility Glass | `or(item(glassential:glass_ethereal)item(glassential:glass_ethereal_reverse)item(glassential:glass_dark_ethereal)item(glassential:glass_dark_ethereal_reverse)item(glassential:glass_ghostly)item(glassential:glass_light)item(glassential:glass_redstone))` |
| Laser Bridges & Doors | `or(item(laserbridges:laser_source_block)item(laserbridges:laser_fence_source_block))` |
| Packing Tape | `packingtape:tape` |
| Trash Cans | `or(item(trashcans:item_trash_can)item(trashcans:liquid_trash_can)item(trashcans:energy_trash_can)item(trashcans:ultimate_trash_can))` |
| Dimensional Chest | `dimstorage:dimensional_chest` |
| Dimensional Tank | `dimstorage:dimensional_tank` |
| Tool Belt | `toolbelt:belt` |
| Simple Conveyor Belts | `belts:belt` |
| TrashSlot & Quick Pack | `checkmark` |
| Charging Station | `charginggadgets:charging_station` |
| Flux Plug & Point | `fluxnetworks:flux_plug`, `fluxnetworks:flux_point` |
| Flux Controller | `fluxnetworks:flux_controller` |
| Demagnetizer | `demagnetizer:demagnetizer` |
| Little Big Redstone | `item_tag(little_big_redstone:microchips)` |
| Botany Pots & Trees | `item_tag(botanypots:botany_pots)` |
| Magnum Torches | `or(item(magnumtorch:diamond_magnum_torch)item(magnumtorch:emerald_magnum_torch)item(magnumtorch:amethyst_magnum_torch))` |
| Animal Pens & Cages | `animal_pen:animal_cage`, `item_tag(animal_pen:animal_pens)` |
| Mob Masher & Fans | `mob_grinding_utils:saw` |
| Absorption Hopper & XP | `mob_grinding_utils:absorption_hopper` |
| Target Dummy | `dummmmmmy:target_dummy` |
| Gateways to Eternity | `gateways:gate_pearl` |
| Spice of Life: Food Book | `solcarrot:food_book` |
| Artifacts Trinkets | `item_tag(artifacts:artifacts)` |
| ParCool Parkour | `parcool:parcool_guide` |
| Death Ghost, Elytra & Cosmetics | `checkmark` |
| FTB Ultimine & Harvest with Ease | `checkmark` |
| FTB Chunks, Essentials, Lootr & WITS | `checkmark` |
| Crafting, Inventory & Bridging QoL | `checkmark` |
| Sound Muffler, Maps & Overlays | `checkmark` |


## Items and gear

Rewards are mostly random rolls from these tables (`reward_tables/`), plus experience:

| Table | Holds |
|---|---|
| `ae2_parts` | `ae2:certus_quartz_crystal`, `ae2:charged_certus_quartz_crystal`, `ae2:fluix_crystal`, `ae2:silicon`, `ae2:fluix_glass_cable`, `ae2:quartz_glass`, `ae2:sky_stone_block`, `ae2:logic_processor`, `ae2:calculation_processor`, `ae2:engineering_processor` |
| `create_parts` | `create:andesite_alloy`, `create:shaft`, `create:cogwheel`, `create:andesite_casing`, `create:belt_connector`, `create:fluid_pipe`, `create:chute`, `create:item_vault`, `create:brass_casing`, `create:electron_tube` |
| `fracture_mastery_cache` | `minecraft:ender_pearl`, `minecraft:blaze_rod`, `minecraft:experience_bottle`, `ae2:engineering_processor`, `fluxnetworks:flux_core`, `apotheosis:gem_dust`, `mekanism:alloy_atomic`, `farmersdelight:ratatouille` |
| `fracture_supply_bag` | `farmersdelight:beef_stew`, `waystones:warp_dust`, `minecraft:experience_bottle`, `minecraft:torch`, `create:brass_ingot`, `create:andesite_alloy`, `ars_nouveau:source_gem`, `minecraft:golden_apple` |
| `mi_materials` | `modern_industrialization:bronze_ingot`, `modern_industrialization:steel_ingot`, `modern_industrialization:tin_ingot`, `modern_industrialization:battery_alloy_ingot`, `modern_industrialization:copper_wire`, `modern_industrialization:tin_cable`, `modern_industrialization:bronze_plate`, `modern_industrialization:steel_plate`, `modern_industrialization:rubber_sheet`, `modern_industrialization:coke`, `modern_industrialization:bronze_curved_plate`, `modern_industrialization:steel_rod`, `modern_industrialization:copper_plate`, `modern_industrialization:fire_clay_brick`, `modern_industrialization:fluid_pipe`, `modern_industrialization:item_pipe`, `modern_industrialization:analog_circuit`, `modern_industrialization:motor` |
| `useful_utilities` | `waystones:warp_dust`, `waystones:warp_scroll`, `waystones:return_scroll`, `packingtape:tape`, `fluxnetworks:flux_dust`, `fluxnetworks:flux_core`, `toolbelt:pouch`, `belts:belt`, `belts:chute`, `mob_grinding_utils:mob_swab`, `mob_grinding_utils:solid_xp_baby`, `animal_pen:animal_cage`, `crystalix:clear_crystalix_glass`, `glassential:glass_ethereal`, `tempad:location_card`, `little_big_redstone:redstone_bit`, `minecraft:ender_pearl`, `minecraft:experience_bottle` |

Fixed gifts: `akashictome:tome` (The Last Ordinary Thing), `celestial_artifacts:heirloom_necklace` and `celestial_artifacts:catastrophe_scroll` (Two Old Heirlooms; the scroll is a curse that cannot be taken off), and small food, coal, and torch gifts in Getting Started.

## Needs a runtime test

- Whether the three finale advancements fire for every team member or only for the player who opened the gate.
- Whether the filter tasks (`item_tag(...)`) accept every unified variant of a metal.

## Evidence

- All chapters, reward tables, and `lang/en_us.snbt` were parsed by script. The tables above are generated from the files; the problems come from comparing them with the recipes and locks.
- Task items were checked against the game's item list and advancements. The blocked chains were found by walking quest dependencies.
