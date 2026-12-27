+++
path = "pack/quests"
kind = "pack"
status = "verified"
evidence = ["config", "data"]
checked = 2026-12-27
gaps = []
+++

# Quests

The FTB Quests book in `pack/config/ftbquests/`: 230 quests in 21 chapters. This page lists what each quest asks for. What the items, bosses, and gates do is on the mod pages, the [scripts page](kubejs-scripts.md), and the [datapacks page](datapacks.md).

## In this pack

- The groups are Bastion Zero, three story acts, Science & Industry, Arcane & Forbidden, Arsenal, Fracture Powers, and the Lore Codex.
- Quests do not take the items they ask for, and rewards are claimed by hand (`data.snbt`).
- **Quests guide; they do not gate.** Dimension locks, recipes, and gear tiers come from the scripts and Armageddon. A player can skip the book.
- Every item and advancement named in a task exists in the game's registries.

### Problems found

1. **The story line first stops in chapter 4, at "The Elvenite Keeper".** In survival the Paladin cannot be summoned before entering the End, and the End opens only after the Paladin dies ([Armageddon](../entries/armageddon.md), problem 1).
2. **It stops again at "Polonium & Black Holes".** It asks for `oritech:black_hole_block`, which cannot be obtained ([scripts page](kubejs-scripts.md)). That quest and 25 after it, including the whole of Acts II and III, cannot be completed.
3. **Keystone II is placed one chapter early.** The quest sits in chapter 2, but the recipe needs a Fire Dragon Heart. Fire dragons only live in the Nether, which opens in chapter 3. Nothing is blocked, since Eldorath does not depend on it, but a player will be stuck on that quest for a while.
4. **The Bringer of Doom has no quest.** Chapter 5 asks for the Key of Doom only as a part of the finale pearl. Seal VIII then needs `armageddon_mod:bringer_of_doom_relic`, so the player must work out alone that the key summons a boss.
5. **The finale quests do not say that four cores are needed.** See the scripts page.
6. Three "Collision" quests tell players that anime, Omnitrix, and Tensura power modules are "ready for future" use. No such content exists.
7. Quest text says the Empowered Eye of Fracture activates the End portal. The item does nothing.

## Lore and guidance

The eight story logs are given by story quests and also have their own chapter:

| Quest | Asks for |
|---|---|
| Datapad #01: Bastion Zero | `kubejs:lore_datapad_bastion` |
| Datapad #02: The Twelve Seals | `kubejs:lore_datapad_keepers` |
| Tablet #03: The Verdant Veil | `kubejs:lore_tablet_verdant` |
| Tablet #04: Scorched Crucible | `kubejs:lore_tablet_crucible` |
| Datapad #05: Chromatic Bleed | `kubejs:lore_datapad_chromatic` |
| Emergency Log #06: Collapse | `kubejs:lore_datapad_failure` |
| Tablet #07: Crown of Dominion | `kubejs:lore_tablet_dominion` |
| Project Chronos #08: The Ark | `kubejs:lore_datapad_ark` |
| Overworld Keeper Relics (optional) | `armageddon_mod:iron_colossus_relic`, `armageddon_mod:goblin_lord_relic`, `armageddon_mod:arion_relic`, `armageddon_mod:eldorath_relic` |
| Nether & End Relics (optional) | `armageddon_mod:zoranth_relic`, `armageddon_mod:elvenite_paladin_relic`, `armageddon_mod:vaedric_the_fallen_wanderer_relic`, `armageddon_mod:bringer_of_doom_relic` |
| Hardmode Dominion Relics (optional) | `armageddon_mod:the_calamities_relic_1`, `armageddon_mod:sanghor_lord_of_the_blood_relic`, `armageddon_mod:zoranth_newborn_of_the_zenith_relic`, `armageddon_mod:nyxaris_the_veil_of_oblivion_relic` |

### Act I, chapter 1: Fallen Metropolis

| Quest | Asks for |
|---|---|
| Arrival at Bastion Zero | `checkmark` |
| Brass & Kinetic Salvage | `create:andesite_alloy`, `item_tag(c:ingots/brass)` ×4 |
| Forge the Iron Remote | `armageddon_mod:iron_remote` |
| The Iron Keeper | advancement `armageddon_mod:the_iron_keeper` |
| The Gold Keeper | `armageddon_mod:strange_coin`, advancement `armageddon_mod:the_gold_keeper` |
| The Emerald Totem | `armageddon_mod:emerald_totem` |
| Arion, Emerald Keeper | advancement `armageddon_mod:the_emerald_keeper` |

### Act I, chapter 2: The Verdant Veil

| Quest | Asks for |
|---|---|
| Into the Verdant Veil | enter `twilightforest:twilight_forest` |
| Twilight Lich | `twilightforest:lich_trophy` |
| Ruler of the Land | `twilight_endgame:ruler_trophy` |
| Frozen & Storm Wyrms | `iceandfire:ice_dragon_heart`, `iceandfire:lightning_dragon_heart` |
| Keystone II: Verdant Crown | `kubejs:keystone_verdant_crown` |
| Craft the Builder Stone | `armageddon_mod:builder_stone` |
| Eldorath, Overworld Conqueror | advancement `armageddon_mod:overworld_conqueror` |

### Act I, chapter 3: The Scorched Crucible

| Quest | Asks for |
|---|---|
| The Scorched Crucible | enter `minecraft:the_nether` |
| Nether Gauntlet | `bosses_of_mass_destruction:blazing_eye` |
| Blood & Arcanus | `neovitae:blood_orb_apprentice`, `forbidden_arcanus:mundabitur_dust` |
| Fiery Wither Skull | `armageddon_mod:fiery_wither_skull` |
| Zoranth, Netherite Keeper | advancement `armageddon_mod:the_netherite_keeper` |
| Keystone III: Crucible Seal | `kubejs:keystone_crucible_seal` |

### Act I, chapter 4: The Chromatic Abyss

| Quest | Asks for |
|---|---|
| Spectrum: Deeper Down | enter `spectrum:deeper_down` |
| The Otherside | enter `deeperdarker:otherside` |
| Digital Storage Gate | `ae2:controller` |
| Sci-Fi Firearms (optional) | `pointblank:printer` |
| Qliphoth Awakening | `fdbosses:fire_and_ice_core`, `fdbosses:justice_core` |
| Titan's Insignia | `armageddon_mod:titan_insigna` |
| The Elvenite Keeper | advancement `armageddon_mod:the_elvenite_keeper` |
| Keystones I & IV | `kubejs:keystone_bastion_core`, `kubejs:keystone_chromatic_prism` |
| Empowered Eye of Fracture | `kubejs:empowered_eye_of_fracture` |

### Act I, chapter 5: The Astral Shatter

| Quest | Asks for |
|---|---|
| The Astral Shatter | enter `minecraft:the_end`, advancement `minecraft:end/kill_dragon` |
| Obsidilith & End Alloys | `bosses_of_mass_destruction:obsidian_heart`, `betterend:aeternium_ingot` |
| Polonium & Black Holes | `mekanism:pellet_polonium`, `oritech:black_hole_block`, `cataclysm:ignitium_ingot` |
| Vaedric, Voiderite Keeper | `armageddon_mod:wanderers_fallen_shard`, advancement `armageddon_mod:the_voiderite_keeper` |
| Keystones V & VI | `kubejs:keystone_singularity_heart`, `kubejs:keystone_apex_catalyst` |
| The Leyline Anchor Core | `kubejs:leyline_anchor_core`, `armageddon_mod:the_key_of_doom` |
| [ACT I CLIMAX] The Convergence Breach | `kubejs:shattered_anchor_fragment`, advancement `lead_leylines:act1_anchor_failed` |

### Act II, chapter 6: Hardmode & Starlight

| Quest | Asks for |
|---|---|
| The Hardmode Reckoning | `armageddon_mod:sigil_of_calamity`, advancement `armageddon_mod:the_cataclysm_keeper` |
| The Starlight Frontier | enter `eternal_starlight:starlight`, `eternal_starlight:aethersent_ingot` |
| Fracture Seals I-III | `kubejs:fracture_seal_iron`, `kubejs:fracture_seal_gold`, `kubejs:fracture_seal_emerald` |
| Fracture Seals IV-VI | `kubejs:fracture_seal_diamond`, `kubejs:fracture_seal_netherite`, `kubejs:fracture_seal_elvenite` |

### Act II, chapter 7: Blood, Zenith & The Crown

| Quest | Asks for |
|---|---|
| Sanghor, Lord of Blood | `armageddon_mod:cocoon_of_blood`, advancement `armageddon_mod:the_blood_keeper` |
| Zoranth, Newborn of Zenith | `armageddon_mod:the_sun_emblem`, advancement `armageddon_mod:the_sun_keeper` |
| Black Holes & Starlight Cores | `singulo:awakening_echo_core`, `celestech:nebula_core` |
| Nyxaris, Veil of Oblivion | `armageddon_mod:the_corrupted_tear`, advancement `armageddon_mod:the_shadow_keeper` |
| Fracture Seals VII-XII | `kubejs:fracture_seal_voiderite`, `kubejs:fracture_seal_doom`, `kubejs:fracture_seal_calamity`, `kubejs:fracture_seal_blood`, `kubejs:fracture_seal_zenith`, `kubejs:fracture_seal_oblivion` |
| Dormant Sovereign's Crown | `kubejs:dormant_sovereigns_crown` |
| [ACT II CLIMAX] Gauntlet of Rupture | `kubejs:sovereigns_crown`, advancement `lead_leylines:act2_sovereigns_crown` |

### Act III, chapter 8: The Orbital Frontier

| Quest | Asks for |
|---|---|
| Orbital Launch Corridor | `reinhardtshbm:launch_pad_rocket`, enter `reinhardtshbm:orbit` |
| Off-World Metallurgy | `reinhardtshbm:block_desh`, `reinhardtshbm:block_schrabidium` |
| Antimatter & Quantum Hulls | `mekanism:pellet_antimatter`, `modern_industrialization:quantum_machine_hull`, `replication:replicator`, `justdirethings:paradoxmachine` |
| Singularity Containment | `singulo:awakening_ergosphere_core`, `singulo:artificial_star_core` |
| Ark Hull & Singularity Engine | `kubejs:ark_hull_grid`, `kubejs:ark_singularity_engine` |
| Biosphere Archive & Apex Genome | `kubejs:ark_biosphere_archive`, `kubejs:ark_apex_genome` |

### Act III, chapter 9: Zero-Point Purge

| Quest | Asks for |
|---|---|
| Reality Recompiler Core | `kubejs:reality_recompiler_core` |
| [TRUE FINALE] Zero-Point Purge | `kubejs:omniversal_core`, advancement `lead_leylines:act3_omniversal_victory` |
| Post-Game: Omniversal Mastery (optional) | `modern_industrialization:replicator` |

### Fracture Powers

| Quest | Asks for |
|---|---|
| Terra-Prime Hero Salvage | `marvel:suit_table` |
| Vibranium & Adamantium | `marvel:vibranium_ingot`, `marvel:adamantium_ingot` |
| [COLLISION #1] Foreign Arcane Resonance (optional) | advancement `lead_leylines:collision_1_nether` |
| [COLLISION #2] Orbital Signal Detected (optional) | advancement `lead_leylines:collision_2_orbital` |
| [COLLISION #3] Spiritual Surge (optional) | advancement `lead_leylines:act1_anchor_failed` |


## Technical behaviour

### Getting Started

| Quest | Asks for |
|---|---|
| Welcome | `checkmark` |
| Your Backpack | `sophisticatedbackpacks:iron_backpack` |
| Copper Pickaxe | `iceandfire:copper_pickaxe` |
| A Safe Place to Sleep | `item_tag(minecraft:beds)` |
| Mine Iron, Redstone and Zinc | `item_tag(c:ingots/iron)` ×16, `minecraft:redstone` ×9, `item_tag(c:raw_materials/zinc)` ×4 |
| Parts for the Remote | `create:andesite_alloy` ×5, `item_tag(c:ingots/brass)`, `minecraft:redstone_block` |
| The Iron Remote | `armageddon_mod:iron_remote` |
| What Is Locked (optional) | `checkmark` |
| Keys Worth Knowing (optional) | `checkmark` |
| Staying Alive (optional) | `checkmark` |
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

Fixed gifts: `akashictome:tome` (Welcome), `celestial_artifacts:heirloom_necklace` and `celestial_artifacts:catastrophe_scroll` (Two Old Heirlooms; the scroll is a curse that cannot be taken off), and small food, coal, and torch gifts in Getting Started.

## Needs a runtime test

- Whether the three finale advancements fire for every team member or only for the player who opened the gate.
- Whether the filter tasks (`item_tag(...)`) accept every unified variant of a metal.

## Evidence

- All chapters, reward tables, and `lang/en_us.snbt` were parsed by script. The tables above are generated from the files; the problems come from comparing them with the recipes and locks.
- Task items were checked against the game's item list and advancements. The blocked chain was found by walking quest dependencies.
