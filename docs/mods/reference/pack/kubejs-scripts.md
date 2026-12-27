+++
path = "pack/kubejs-scripts"
kind = "pack"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-27
gaps = []
+++

# KubeJS scripts

The pack's own scripts under `pack/kubejs/`: the story items, the recipe gates between mods, the dimension locks, and the first build of the spawn hub. Every player meets the dimension locks and boss-summon recipes.

## In this pack

| File | What it does |
|---|---|
| `startup_scripts/fractured_realities_items.js` | Registers 37 story items |
| `startup_scripts/deployable_airbase.js`, `server_scripts/deployable_airbase.js` | The one-use airbase item |
| `server_scripts/fractured_realities_recipes.js` | Gated recipes, boss summons, keystones, seals, Ark parts |
| `server_scripts/dimension_locks_and_collisions.js` | Dimension locks, server announcements, Apotheosis tiers, lore reader |
| `server_scripts/armageddon_gear_tags.js` | Puts other mods' gear into [Armageddon](../entries/armageddon.md) tier tags |
| `server_scripts/big_lost_city_spawn.js` | Builds the hub once on a new world and moves spawn there |
| `server_scripts/first_join_guides.js` | Takes back three guide books that mods hand out on login |
| `server_scripts/tag_fixes.js` | Removes five broken tag entries; hides Iron's Spells blood fluid from recipe viewers to stop a Mekanism creative-menu crash |
| `client_scripts/hide_apokinetics_prompt.js` | Removes the Apokinetics donation message (local change, not committed) |

### Problems found

1. **Keystone V has no normal way to be crafted.** It needs the item `oritech:black_hole_block`. No recipe, loot table, or trade gives it. Oritech places the block after a particle accelerator collision (`AcceleratorControllerBlockEntity`), but the block copies the End portal's properties: it cannot be mined and has no drop. No other installed mod's code was found that gives the item. Keystone V is needed for the Leyline Anchor Core, and the Ark engine needs the same item, so Act I and Act III both stop here. The Act I Astral Shatter quest asks for the item too.
2. **The Dormant Crown can skip three Keepers.** The script adds `lead_leylines:dormant_crown_stage_1_temp` and then tries to remove it, but both recipes are in the final data. Seals 1 to 9 alone make the crown, without Sanghor, Zenith Zoranth, or Nyxaris.
3. **Each finale needs four copies of its main item.** The pearl patterns use four Anchor Cores and two Keys of Doom, four Dormant Crowns, or four Recompiler Cores. None is returned, and all stack to 1. No quest text mentions this. Four Recompiler Cores mean, among much else, eight Paradox Machines.
4. **The Empowered Eye of Fracture does nothing.** Its tooltip says it opens End portals. Nothing in the scripts, recipes, or `leylines_patches` uses it.
5. **Gates open for the whole server.** The comment says team sync, but `ll_unlocked_gates` is one list per world: one player's kill opens the dimension for everybody.
6. The Hephaestus Forge is named on the crown and in the lore, but the crown is made in a normal crafting table.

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

**Spawn hub in this checkout.** On a new world the script finds the nearest Big Lost City landmark, tries the four sides, picks the flattest, runs `lead_leylines:bastion_zero/build`, sets spawn, and sets `spawnRadius` to 0. It runs once per save and never on an existing one.

## Bosses, raids and events

Three finales are [Gateways](../entries/gateways-to-eternity.md) opened with a crafted pearl. Failing causes a fiery explosion that does not break blocks. Waves come from the Fractured Realities datapack ([datapacks](datapacks.md)).

| Name | ID | Waves | Pearl recipe | Reward |
|---|---|---|---|---|
| Convergence Breach | `lead_leylines:convergence_breach` | 6 pillagers and 4 vindicators; 4 Bonescallers and 3 Dark Vortexes; 4 androids; Bringer of Doom (+50% health, +25% damage) | 4 Anchor Cores, 2 Keys of Doom, 2 nether stars, ender pearl | Shattered Anchor Fragment; opens Act II |
| Gauntlet of Rupture | `lead_leylines:gauntlet_of_rupture` | 4 Malkuth warriors; Famine, Chaos and Discord; Echo Sentinel; Nyxaris (+75% health) | 4 Dormant Crowns, 2 Corrupted Tears, 2 Eternal Stellas, ender pearl | Sovereign's Crown; opens Act III |
| Zero-Point Purge | `lead_leylines:zero_point_purge` | 4 androids and 3 combat drones; Zenith Zoranth and Sanghor; Ergosphere Leviathan and Nyxaris (+100% health) | 4 Recompiler Cores, 2 Artificial Star Cores, 2 antimatter pellets, ender pearl | Omniversal Core; ends the story |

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
| Keystone II: Verdant Crown | `kubejs:keystone_verdant_crown` | Three dragon hearts, 2 Ruler Trophies, Wilden Tribute, Abyssal Amethyst, Wrought Axe | Anchor Core |
| Keystone III: Crucible Seal | `kubejs:keystone_crucible_seal` | Zoranth relic (kept), Blazing Eye, master blood orb (kept), legendary ink, cinder essence | Anchor Core |
| Keystone IV: Chromatic Prism | `kubejs:keystone_chromatic_prism` | Paladin relic (kept), 4 Fire and Ice Cores, Justice Core, Midnight Aberration, Void Lily | Anchor Core |
| Keystone V: Singularity Heart | `kubejs:keystone_singularity_heart` | Black hole block (see problem 1), polonium, entangled singularity | Anchor Core |
| Keystone VI: Apex Catalyst | `kubejs:keystone_apex_catalyst` | Vaedric relic (kept), ignitium, cursium, vibranium, adamantium, Obsidian Heart | Anchor Core |
| Leyline Anchor Core | `kubejs:leyline_anchor_core` | All six keystones, aeternium, 2 digital circuits | Key of Doom; Breach pearl |
| Shattered Anchor Fragment | `kubejs:shattered_anchor_fragment` | Convergence Breach only | Holding it opens Act II |
| Empowered Eye of Fracture | `kubejs:empowered_eye_of_fracture` | Crafted, two at a time | None (problem 4) |
| Twelve Fracture Seals | `kubejs:fracture_seal_*` | One Keeper relic (kept) around costly items from two or three mods | Dormant Crown and Ark parts |
| Dormant Sovereign's Crown | `kubejs:dormant_sovereigns_crown` | Seals 1, 5, 6, 9, 10, 11, 12, Eternal Stella, Seal of Cataclysm; or seals 1 to 9 (problem 2) | Gauntlet pearl |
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
| MI replicator | `modern_industrialization:replicator` | 4 Omniversal Cores (kept) |

## Lore and guidance

Eight readable items, right-click to print the text. An Overworld chest from the list has a 14% chance of one. The other tables set their own chance; see [datapacks](datapacks.md).

| Name | ID | Found in | Says |
|---|---|---|---|
| Bastion Zero | `kubejs:lore_datapad_bastion` | Dungeons, mineshafts, outposts, ruined portals | Vance: a city block landed in a strange forest |
| The Twelve Seals | `kubejs:lore_datapad_keepers` | Same, and mansions, stronghold libraries, jungle temples | Kael: the Keepers hold the planet together |
| The Verdant Veil | `kubejs:lore_tablet_verdant` | Mansions, stronghold libraries, jungle temples | Lyra: the Twilight Ruler guards the oldest leyline root |
| The Scorched Crucible | `kubejs:lore_tablet_crucible` | Nether fortresses and bastions | What lies under Eldorath's seal |
| The Chromatic Bleed | `kubejs:lore_datapad_chromatic` | Ancient cities | Solis: reality is wearing thin |
| Anchor Collapse | `kubejs:lore_datapad_failure` | Ancient cities, Nether | The Anchor fails. It can be found before the event, so it spoils it |
| Crown of Dominion | `kubejs:lore_tablet_dominion` | End cities | How to bind the Twelve |
| Orbital Ark | `kubejs:lore_datapad_ark` | End cities | The Ark plan |

### Merged on main, not in this checkout

Read from `origin/main` (`ba44a88b`):

- `bastion_zero.js` replaces `big_lost_city_spawn.js`. It places a 101-block-wide structure, joins it to the terrain, and starts players in an arrival hall. The position is saved in `ll_bastion_zero`.
- **The ward:** within 56 blocks of the centre, hostile mobs cannot spawn or enter and are removed as smoke, and neutral mobs calm down. Out to 128 blocks, wild hostile spawns are cancelled. Mobs from eggs, spawners, and commands still appear there.
- `bastion_zero_blocks.js` adds 43 building blocks (`kubejs:bastion_*`, consoles, `kubejs:anchor_shard`, `kubejs:rift_scar`). They have no recipe in the scripts.
- Lock messages, announcements, and all eight lore texts are rewritten as short, indirect lines. The locks themselves are the same.

## Integrations

- [Armageddon](../entries/armageddon.md) advancements drive every lock. [Apotheosis](../entries/apotheosis.md) tiers follow them.
- [leylines_patches](../entries/leylines-patches.md) is separate Java code, not part of these scripts.
- Guide books taken back on login: `singulo:handbook`, `industrial_core:manual`, `worldledger:ledger_book`. Crafted copies stay. The Welcome quest's [Akashic Tome](../entries/akashic-tome.md) holds them.

## Needs a runtime test

- Whether any tool or machine can pick up Oritech's black hole.
- Whether the nine-seal crown recipe shows and works in the crafting table.
- Whether Armageddon's own Nether and End rules also have to be met after these locks open.
- What happens to a player who logs in or respawns inside a locked dimension.

## Evidence

- All files listed above. Every `lead_leylines:*` recipe the scripts define exists in the final recipe dump, and every ingredient ID is a real item.
- Pearl patterns and rewards: `data/lead_leylines/{recipe,gateways}/` in the Fractured Realities pack, matched to the final recipes.
- `BlackHoleBlock`, `BlockContent.BLACK_HOLE_BLOCK`, `AcceleratorControllerBlockEntity` (Oritech); no `black_hole_block` loot table in the Oritech jar.
- Relics, dragon hearts, Wilden Tribute, and Ruler Trophy have no loot table because boss code drops them (`DragonBaseEntity`, `WildenChimera`, `RulerOfTheLandEntityDiesProcedure`). CelesTech's three items also have no recipe in the data; see that mod's page.
