+++
path = "pack/kubejs-scripts"
kind = "pack"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-27
gaps = []
+++

# KubeJS scripts

The pack's own scripts under `pack/kubejs/`: the story items, the recipe gates between mods, the dimension locks, and the Bastion Zero hub with its ward. Every player meets the dimension locks and boss-summon recipes.

## In this pack

| File | What it does |
|---|---|
| `startup_scripts/fractured_realities_items.js` | Registers 37 story items |
| `startup_scripts/deployable_airbase.js`, `server_scripts/deployable_airbase.js` | The one-use airbase item |
| `server_scripts/fractured_realities_recipes.js` | Gated recipes, boss summons, keystones, seals, Ark parts |
| `server_scripts/dimension_locks_and_collisions.js` | Dimension locks, server announcements, Apotheosis tiers, watch stations, lore reader |
| `server_scripts/armageddon_gear_tags.js` | Puts other mods' gear into [Armageddon](../entries/armageddon.md) tier tags |
| `server_scripts/bastion_zero.js` | Places the hub once on a new world, moves spawn there, and keeps hostile mobs out |
| `startup_scripts/bastion_zero_blocks.js` | Registers 46 blocks for the hub |
| `server_scripts/first_join_guides.js` | Takes back three guide books that mods hand out on login |
| `server_scripts/tag_fixes.js` | Removes five broken tag entries; hides Iron's Spells blood fluid from recipe viewers to stop a Mekanism creative-menu crash |
| `client_scripts/hide_apokinetics_prompt.js` | Removes the Apokinetics donation message |

### Problems found

1. **Keystone V has no normal way to be crafted.** It needs the item `oritech:black_hole_block`. No recipe, loot table, or trade gives it. Oritech places the block after a particle accelerator collision (`AcceleratorControllerBlockEntity`), but the block copies the End portal's properties: it cannot be mined and has no drop. No other installed mod's code was found that gives the item. Keystone V is needed for the Leyline Anchor Core, and the Ark engine needs the same item, so Act I and Act III both stop here. The Act I Astral Shatter quest asks for the item too.
2. **The Empowered Eye of Fracture has no use.** Its tooltip and quest call it a survey lens and tell players to use ordinary Eyes of Ender. Nothing in the scripts, recipes, or `leylines_patches` uses it.
3. **Gates open for the whole server.** The comment says team sync, but `ll_unlocked_gates` is one list per world: one player's kill opens the dimension for everybody.
4. The Hephaestus Forge is named on the crown and in the lore, but the crown is made in a normal crafting table.

## Dimensions, biomes and structures

Locks cancel `EntityTravelToDimensionEvent`, so they catch portals, waystones, Tempad, and spells alike. Creative and spectator players pass. Someone already inside is not moved out.

| Name | ID | Opens after | Advancement checked |
|---|---|---|---|
| Twilight Forest | `twilightforest:twilight_forest` | Arion | `armageddon_mod:the_emerald_keeper` |
| Nether | `minecraft:the_nether` | Eldorath | `armageddon_mod:overworld_conqueror` |
| Blood dungeon | `neovitae:dungeon` | Eldorath | `armageddon_mod:overworld_conqueror` |
| Deeper Down | `spectrum:deeper_down` | Zoranth | `armageddon_mod:the_netherite_keeper` |
| Otherside | `deeperdarker:otherside` | Zoranth | `armageddon_mod:the_netherite_keeper` |
| End | `minecraft:the_end` | Elvenite Paladin | `armageddon_mod:the_elvenite_keeper` |
| Starlight | `eternal_starlight:starlight` | The Calamities | `armageddon_mod:the_cataclysm_keeper` |
| Conservatory | `spectrum:the_conservatory` | Sanghor | `armageddon_mod:the_blood_keeper` |
| HBM space, 11 dimensions | `reinhardtshbm:{orbit,mun,minmus,duna,ike,dres,eve,laythe,moho,tekto,thatmo}` | Sovereign's Crown | `lead_leylines:act2_sovereigns_crown` |

These scripts do not lock the other modded dimensions, such as `kryzenth:*`, `patakos_bosses:colossus_lair`, `infinity_gauntlet:*`, `theoreticalsciences:*`, and `excessive_utilities:*`. Some mods add their own gate; see their pages.

**Spawn hub.** On the first start of a new world, `bastion_zero.js` finds the nearest Big Lost City landmark within 100 chunks of the origin (or uses the default spawn), and compares terrain heights around it. It picks level, dry ground clear of other structures, places `lead_leylines:bastion_zero`, extends its foundations, and builds steps from the south gate. Spawn is set in the arrival hall with `spawnRadius` 0, and the position is saved in `ll_bastion_zero`. The script checks that the watch bell and the open skylight over the spawn point exist before it goes on. New arrivals are turned to face the hall. Existing worlds are never changed.

**The ward.** Within 56 blocks of the hub's centre, measured as a square, no hostile mob can appear, not even from an egg or a summon. Any that walks in turns to smoke within half a second, and neutral mobs calm down. Out to 128 blocks, wild hostile spawns are cancelled, but spawners, eggs, and summoned bosses still work. So no boss can be fought inside the base. Within 128 blocks, right-clicking a block with one of eight Keeper summon items or a Gate Pearl is cancelled with a warning, so nothing is wasted. The Cocoon of Blood, Sun Emblem, Corrupted Tear and Sigil of Calamity are not on that list.

**Lock messages** no longer name the boss that opens a dimension. A player learns it only from the quest book.

## Bosses, raids and events

Three finales are [Gateways](../entries/gateways-to-eternity.md) opened with a crafted pearl. Failing causes a fiery explosion that does not break blocks. Waves come from the Fractured Realities datapack ([datapacks](datapacks.md)).

| Name | ID | Waves | Pearl recipe | Reward |
|---|---|---|---|---|
| Convergence Breach | `lead_leylines:convergence_breach` | 6 pillagers and 4 vindicators; 4 Bonescallers and 3 Dark Vortexes; 4 androids; Bringer of Doom (+50% health, +25% damage) | Anchor Core, Key of Doom, 2 nether stars, ender pearl | Shattered Anchor Fragment; opens Act II |
| Gauntlet of Rupture | `lead_leylines:gauntlet_of_rupture` | 4 Malkuth warriors; Famine, Chaos and Discord; Echo Sentinel; Nyxaris (+75% health) | Dormant Crown, 2 Corrupted Tears, Eternal Stella, ender pearl | Sovereign's Crown; opens Act III |
| Zero-Point Purge | `lead_leylines:zero_point_purge` | 4 androids and 3 combat drones; Zenith Zoranth and Sanghor; Ergosphere Leviathan and Nyxaris (+100% health) | Recompiler Core, 2 Artificial Star Cores, antimatter pellet, ender pearl | Omniversal Core; ends the story |

Server announcements ("collisions"): opening the Nether gives `lead_leylines:collision_1_nether`, and killing the Ender Dragon gives `lead_leylines:collision_2_orbital`. They print a message and an advancement. They change nothing in the world.

## Abilities and progression

Boss-summon items. Relics marked "kept" stay in the grid.

| Name | ID | Summons | Main ingredients |
|---|---|---|---|
| Iron Remote | `armageddon_mod:iron_remote` | Iron Colossus | Andesite alloy, brass, copper, redstone block |
| Emerald Totem | `armageddon_mod:emerald_totem` | Arion | Steel plates, source gem, totem of undying, Colossus relic (kept) |
| Builder Stone | `armageddon_mod:builder_stone` | Eldorath | Lich trophy, dragon bone, precision mechanism, Arion relic (kept) |
| Fiery Wither Skull | `armageddon_mod:fiery_wither_skull` | Zoranth | Blazing eye, fiery ingot, blood orb (kept), Eldorath relic (kept) |
| Titan's Insigna | `armageddon_mod:titan_insigna` | Elvenite Paladin | 2 Fire and Ice Cores, echo shards, Spectrum gems, Zoranth relic (kept) |
| Wanderer's Fallen Shard | `armageddon_mod:wanderers_fallen_shard` | Vaedric | Obsidian hearts, energite, ultimate circuit, aeternium, Paladin relic (kept) |
| Key of Doom | `armageddon_mod:the_key_of_doom` | Bringer of Doom, or the Breach pearl | Ignitium, cursium, polonium, Anchor Core (kept), Vaedric relic (kept) |

- **Apotheosis world tiers** need a Keeper on top of their normal gear and kill conditions: Goblin Lord for Frontier, Eldorath for Ascent, the Paladin for Summit, the failed Anchor for Pinnacle. The Keeper part is granted to every online player. See [datapacks](datapacks.md).
- **Gear tags.** Armageddon blocks gear by tier tag. The script adds Twilight Forest, Ice and Fire, Mekanism, Cataclysm, Marvel, Simply Swords, BetterNether, BetterEnd, Deeper and Darker, Eternal Starlight, Aquamirae, and quantum gear. In the final data this makes 134 non-Armageddon armor pieces wait for the Paladin and 86 for Eldorath. Gear not listed there is not gated by this script.

## Items and gear

| Name | ID | How to get it | Use |
|---|---|---|---|
| Keystone I: Bastion Core | `kubejs:keystone_bastion_core` | Colossus, Goblin Lord and Eldorath relics (kept), gun smith table, Point Blank printer | Anchor Core; Ark hull |
| Keystone II: Verdant Crown | `kubejs:keystone_verdant_crown` | Three dragon hearts, Ruler Trophy, Wilden Tribute, Abyssal Amethyst, Wrought Axe | Anchor Core |
| Keystone III: Crucible Seal | `kubejs:keystone_crucible_seal` | Zoranth relic (kept), Blazing Eye, master blood orb (kept), legendary ink, cinder essence | Anchor Core |
| Keystone IV: Chromatic Prism | `kubejs:keystone_chromatic_prism` | Paladin relic (kept), 4 Fire and Ice Cores, Justice Core, Midnight Aberration, Void Lily | Anchor Core |
| Keystone V: Singularity Heart | `kubejs:keystone_singularity_heart` | Black hole block (see problem 1), polonium, entangled singularity | Anchor Core |
| Keystone VI: Apex Catalyst | `kubejs:keystone_apex_catalyst` | Vaedric relic (kept), ignitium, cursium, vibranium, adamantium, Obsidian Heart | Anchor Core |
| Leyline Anchor Core | `kubejs:leyline_anchor_core` | All six keystones, aeternium, 2 digital circuits | Key of Doom; Breach pearl |
| Shattered Anchor Fragment | `kubejs:shattered_anchor_fragment` | Convergence Breach only | Holding it opens Act II |
| Empowered Eye of Fracture | `kubejs:empowered_eye_of_fracture` | Crafted, two at a time | None (problem 2) |
| Twelve Fracture Seals | `kubejs:fracture_seal_*` | One Keeper relic (kept) around costly items from two or three mods | Dormant Crown and Ark parts |
| Dormant Sovereign's Crown | `kubejs:dormant_sovereigns_crown` | Seals 1, 5, 6, 9, 10, 11, 12, Eternal Stella, Seal of Cataclysm | Gauntlet pearl |
| Sovereign's Crown | `kubejs:sovereigns_crown` | Gauntlet of Rupture; then copied with 8 gold blocks | Opens HBM space; kept in Act III recipes |
| Ark hull, engine, archive, genome | `kubejs:ark_*` | Hull uses seal 2, engine 8, archive 3, 4 and 7. Genome uses the crown, Nyxaris and Sanghor relics (all kept) and a Replicator | Recompiler Core |
| Reality Recompiler Core | `kubejs:reality_recompiler_core` | Four Ark parts, 2 antimatter, Artificial Star Core, quantum circuit, crown (kept) | Purge pearl |
| Omniversal Core | `kubejs:omniversal_core` | Zero-Point Purge only | Kept in the Modern Industrialization replicator recipe |
| Deployable Military Airbase | `kubejs:deployable_airbase` | [SKY ACES](../entries/fighter-jets-overhaul.md) aircraft assembly: radar, 2 Patriots, 2 CIWS, 4 quantum circuits, nether star and more | Right-click in the Overworld builds a full airbase. Used up |

Other gated recipes. The script removes the original and adds a dearer one:

| Name | ID | New requirement |
|---|---|---|
| Alchemistry dissolver and combiner | `alchemistry:{dissolver,combiner}` | Digital circuits, energite; combiner also an Obsidian Heart. The combiner cannot make diamond, emerald, netherite, or Armageddon items |
| AE2 controller | `ae2:controller` | Elvenite, reinforced echo shard |
| Marvel suit table | `marvel:suit_table` | Colossal iron |
| Point Blank printer | `pointblank:printer` | Carbon composite, gun smith table |
| Vehicle assembling table | `superbwarfare:vehicle_assembling_table` | Adamant, digital circuit |
| Tempad | `tempad:tempad` | Singularities, warp scroll, Obsidian Heart |
| Time Wand | `justdirethings:time_wand` | Seal of Cataclysm, aethersent |
| Infinity and dimension cards | `aeinfinitybooster:{infinity_card,dimension_card}` | Bloody ingots; helionite and antimatter |
| Infinity drives | `infinitystorage:{empty_infinity_drive,infinity_storage_drive}` | Bloody ingots, polonium; helionite, antimatter |
| Paradox Machine, Replicator | `justdirethings:paradoxmachine`, `replication:replicator` | Sovereign's Crown (kept) |
| Rocket pad and rocket assembly | `reinhardtshbm:{launch_pad_rocket,machine_rocket_assembly}` | Sovereign's Crown (kept), Nebula Cores |
| MI replicator | `modern_industrialization:replicator` | Omniversal Core (kept) |

Hub blocks have no recipe in the scripts, so they are creative only, or mined from the base with a pickaxe:

| Name | ID | Use |
|---|---|---|
| Hull, masonry, and floors | `kubejs:bastion_*` | Plating, panels, bricks, tiles, lights, crates, girders, stairs, slabs, a wall |
| Instruments | `kubejs:{console_wave,console_map,console_static,server_rack,sample_drawers,notice_board,chalkboard,specimen_tank,holo_table,desk_papers}` | Decoration; some glow. They do nothing |
| Floor emblem | `kubejs:{emblem_tl,emblem_tr,emblem_bl,emblem_br}` | Decoration |
| Watch stations | `kubejs:{watch_bell,watch_spanner,watch_tide}` | Right-click with an empty hand to hear a clue (see [Lore and guidance](#lore-and-guidance)) |
| The Anchor | `kubejs:{anchor_shard,anchor_shard_dim,rift_scar}` | Decoration, glowing |

## Lore and guidance

Eight readable items, right-click to print the text. An Overworld chest from the list has a 14% chance of one. The other tables set their own chance; see [datapacks](datapacks.md).

| Name | ID | Found in | Says |
|---|---|---|---|
| Water-Stained Datapad | `kubejs:lore_datapad_bastion` | Dungeons, mineshafts, outposts, ruined portals | A diary, day fourteen |
| Datapad in a Ration Tin | `kubejs:lore_datapad_keepers` | Same, and mansions, stronghold libraries, jungle temples | Notes on twelve places |
| Tablet with a Pressed Leaf | `kubejs:lore_tablet_verdant` | Mansions, stronghold libraries, jungle temples | The last hour of evening |
| Warm Tablet | `kubejs:lore_tablet_crucible` | Nether fortresses and bastions | He built the door to keep the fire in, then sat on our side of it |
| Datapad with a Cracked Lens | `kubejs:lore_datapad_chromatic` | Ancient cities | Solis dropped a light shard, and someone put it back |
| Datapad, Handled Too Often | `kubejs:lore_datapad_failure` | Ancient cities, Nether | It worked for four seconds; then everyone tried to go home by the same door. Can be found before the event |
| Thumb-Worn Tablet | `kubejs:lore_tablet_dominion` | End cities | The crown was made to be held out to whoever came next |
| Bundle of Workshop Notes | `kubejs:lore_datapad_ark` | End cities | Pell started the Ark with very wide doors |

**Watch stations.** Each prints one line and gives that player an advancement that opens new dialogue and quests. They never unlock dimensions.

| Name | ID | Works after | Clue |
|---|---|---|---|
| Bell | `lead_leylines:watch_bell` | Always | One pull, and three knocks come back up the cable |
| Spanner plate | `lead_leylines:watch_spanner` | Iron Colossus | A woman calls ferry fares: six to cross, five paid, one carried |
| Tide gauge | `lead_leylines:watch_tide` | Goblin Lord | Six wet handprints, one of them a child's |

Reading the Water-Stained Datapad while sneaking plays every station the player has earned. In worlds made before the stations existed, a normal read does it too.

## Integrations

- [Armageddon](../entries/armageddon.md) advancements drive every lock. [Apotheosis](../entries/apotheosis.md) tiers follow them.
- [leylines_patches](../entries/leylines-patches.md) is separate Java code, not part of these scripts.
- Guide books taken back on login: `singulo:handbook`, `industrial_core:manual`, `worldledger:ledger_book`. Crafted copies stay. The Welcome quest's [Akashic Tome](../entries/akashic-tome.md) holds them.

## Needs a runtime test

- Whether any tool or machine can pick up Oritech's black hole.
- Whether Armageddon's own Nether and End rules also have to be met after these locks open.
- What happens to a player who logs in or respawns inside a locked dimension.

## Evidence

- All files listed above. Every `lead_leylines:*` recipe the scripts define exists in the final recipe dump, and every ingredient ID is a real item.
- Pearl patterns and rewards: `data/lead_leylines/{recipe,gateways}/` in the Fractured Realities pack, matched to the final recipes.
- `BlackHoleBlock`, `BlockContent.BLACK_HOLE_BLOCK`, `AcceleratorControllerBlockEntity` (Oritech); no `black_hole_block` loot table in the Oritech jar.
- Relics, dragon hearts, Wilden Tribute, and Ruler Trophy have no loot table because boss code drops them (`DragonBaseEntity`, `WildenChimera`, `RulerOfTheLandEntityDiesProcedure`). CelesTech's three items also have no recipe in the data; see that mod's page.
