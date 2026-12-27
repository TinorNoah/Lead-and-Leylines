+++
path = "mods/easy-npc-core.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-27
gaps = []
+++

# Easy NPC: Core

A toolkit for placing scripted characters. An Easy NPC is a mob body with its vanilla AI removed, plus data the pack author fills in: name, skin, pose, dialog with buttons, trades, actions, conditions, goals, faction, boss bar. It adds nothing to the world on its own: no natural spawns, no structures, no recipes, no loot. In this pack it runs the four story characters at Bastion Zero, and most of what it can do is unused.

## In this pack

- Mod ID `easy_npc`, version 7.24.0, required on both sides. There is no `pack/config/easy_npc/`, so every config is the mod's default.
- [Easy NPC: Config UI](easy-npc-config-ui.md) (7.24.0) adds the wand and all editing screens. [Easy NPC](easy-npc.md) is the bundle jar (7.23.0) that requires both.
- All 76 items are creative or command only. Final pack data has no recipe, loot table, or trade for any of them.
- No quest gives or asks for anything from this mod. No KubeJS script calls it directly.

### The four Bastion Zero characters

Presets are in `pack/global_packs/required_data/lead-leylines-fractured-realities/data/easy_npc/preset/`. The function `lead_leylines:bastion_zero/build` places them. `pack/kubejs/server_scripts/big_lost_city_spawn.js` runs that function once at the hub of a new world, and an op can run it by hand in an old one.

| Character | Body and look | Holds | Place at the hub | Talks about |
|---|---|---|---|---|
| Commander Vance (gold name) | humanoid, own texture `kubejs:textures/entity/commander_vance.png` | spyglass | 15 blocks west | the city torn out of Terra-Prime, guns, Create, Modern Industrialization, the Anchor, the Ark launch |
| Archivist Lyra | slim humanoid, skin MAGE_01 | book | 15 blocks east | seven leylines, magic mods, the Keepers as the world's scaffolding, the Biosphere Archive |
| Warden Kael | humanoid, skin KNIGHT_02 | iron sword | on the steps, 3 blocks south | the Twelve Keepers and their order, Hardmode bosses, the Zero-Point Purge |
| Dr. Aris Solis (aqua name) | humanoid, skin PROFESSOR_01 | amethyst shard | 15 blocks north | Fracture Shards, superhero powers, the two collisions, the Apex Genome |

What they do today:

- Right-click opens one dialog page with one text. They turn to look at players and never walk.
- The page depends on that player's advancements. Vance, Lyra, and Kael: act 1 text by default, act 2 after `lead_leylines:act1_anchor_failed`, act 3 after `lead_leylines:act2_sovereigns_crown`. Solis: default, then `lead_leylines:collision_1_nether`, then `lead_leylines:collision_2_orbital`, then `lead_leylines:act2_sovereigns_crown`. The furthest one wins, so an older page cannot be reopened.
- They have no buttons, trades, item checks, commands, sounds, or memory. Lyra asks players to bring Lore Datapads and Leyline Tablets, but nothing happens if they do.
- Kael says twelve Keepers but his text names eight.
- They have fixed UUIDs (`ba5710e0-0000-4000-8000-000000000001` to `...004`). Importing the preset again updates the same character instead of making a copy. A script can also target them by UUID.
- Players and monsters cannot hurt them. An op's `/kill` can.

## Creatures and NPCs

Shared rules for every NPC body:

- **Safe by default.** A new NPC is invulnerable and cannot be attacked by players, monsters, or factions. Each of those is a separate switch. The vanilla `Invulnerable` tag does not decide this; the mod's combat attributes do.
- **Always there.** No despawning, no removal in Peaceful, no conversion (a zombie villager cannot be cured, a piglin does not zombify), no random gear.
- **No vanilla tricks.** Creeper bodies do not explode or charge, endermen do not teleport or react to being stared at, slimes do not split, illagers do not raid, witches do not throw or drink potions, villagers and piglins have no brain or bartering.
- **Owner.** The player who uses a spawn egg becomes the owner. Editing needs the owner, creative mode, or op.
- **Death.** These entity IDs have no loot table. A killed NPC drops its inventory only if its "drop on death" attribute is on. Its data is kept for 30 days, so `/easy_npc revive <uuid>` can bring it back.

### Standard bodies

Each has a spawn egg with the same name plus `_spawn_egg`. The skins column lists built-in variants; any humanoid can also use a pack texture, an uploaded skin, a web image, or a player's skin.

| Name | ID | Health / damage | Notes and built-in skins |
|---|---|---|---|
| Humanoid | `easy_npc:humanoid` | 20 / 1 | Wide-arm player body. Skins: STEVE, ALEX, ARI, EFE, KAI, MAKENA, NOOR, SUNNY, ZURI, JAYJASONBO, FARMER_01, KNIGHT_01, KNIGHT_02, PROFESSOR_01, SECURITY_01 |
| Slim Humanoid | `easy_npc:humanoid_slim` | 20 / 1 | Slim-arm player body. Adds BLACKSMITH_01, KAWORRU, MAGE_01 |
| Doppler | `easy_npc:doppler` | 20 / 1 | Wears the model and hitbox of another entity. See below |
| Fairy | `easy_npc:fairy` | 16 / none | Flies, 0.4 scale (about 0.8 blocks tall), parrot sounds. Skins: BLUE, GREEN, RED, VIOLET, AUTUMN |
| Orc | `easy_npc:orc` | 20 / 1 | Original model, zoglin sounds. Skins: ORC, ORC_FROST, ORC_SHAMAN, ORC_WARRIOR |
| Orc Warrior | `easy_npc:orc_warrior` | 20 / 1 | Same body, warrior look |
| Villager | `easy_npc:villager` | 20 / 0.5 | Every biome and profession look |
| Wandering Trader | `easy_npc:wandering_trader` | 20 / 0.5 | Extra skin CRIMSON |
| Zombie Villager | `easy_npc:zombie_villager` | 20 / 0.5 | Biome and profession looks |
| Zombie, Husk, Drowned | `easy_npc:{zombie,husk,drowned}` | 20 / 1 | Zombie has a CHARRED skin |
| Skeleton, Stray, Bogged, Wither Skeleton | `easy_npc:{skeleton,stray,bogged,wither_skeleton}` | 20 / 1 | Skeleton also has a MOSSY skin |
| Evoker, Illusioner, Pillager, Vindicator | `easy_npc:{evoker,illusioner,pillager,vindicator}` | 20 / 1 | Illager bodies, extra HUNTER skin |
| Witch | `easy_npc:witch` | 26 / none | Extra skin CRIMSON |
| Piglin, Piglin Brute, Zombified Piglin | `easy_npc:{piglin,piglin_brute,zombified_piglin}` | 20 / 1 | Piglin has a WARPAINT skin |
| Enderman | `easy_npc:enderman` | 40 / none | Extra skin FROST |
| Creeper | `easy_npc:creeper` | 20 / none | CHARGED and FROST skins |
| Spider, Cave Spider | `easy_npc:{spider,cave_spider}` | 20 / 1 | Spider has a WIDOW skin |
| Slime | `easy_npc:slime` | 16 / none | STRAWBERRY skin. Fixed size, hops |
| Ghast | `easy_npc:ghast` | 16 / none | SOUL skin. Flies |
| Vex | `easy_npc:vex` | 14 / none | CHARGED and SHADOW skins. Flies |
| Allay | `easy_npc:allay` | 20 / none | AMETHYST, GRASSLAND, LAVA, WATER skins. Flies |
| Iron Golem | `easy_npc:iron_golem` | 100 / 15 | COPPER skin and three crack stages. The only body that hits hard by default |
| Wolf | `easy_npc:wolf` | 8 / 2 | ANGRY, BRINDLE, TAMED looks |
| Fox | `easy_npc:fox` | 16 / 2 | Red and snow looks |
| Cat | `easy_npc:cat` | 16 / none | Vanilla cat breeds |
| Chicken | `easy_npc:chicken` | 16 / none | |
| Pig | `easy_npc:pig` | 16 / none | BOAR and SPOTTED skins |
| Horse, Skeleton Horse, Zombie Horse | `easy_npc:{horse,skeleton_horse,zombie_horse}` | 53 / none | Horse can also look like a donkey or mule, with or without a saddle |

**Doppler.** The `CUSTOM_ENTITY` render type swaps in another entity's model and hitbox, so a talking NPC can look like a modded boss while it is alive and harmless. The mod ships a list of 741 entity types known to work and 261 known not to (`render_entity_type_support.cfg`). 144 of the 741 exist in this pack. The most useful for a story:

- 68 vanilla mobs, including the Wither, Elder Guardian, Ravager, and the unused Giant
- [L_Ender's Cataclysm](lendercataclysm.md): Ignis, Ender Guardian, Netherite Monstrosity, Ender Golem, Ignited Revenant, Endermaptera
- [Iron's Spells](irons-spells-n-spellbooks.md): Dead King (also as a corpse), Archevoker, Citadel Keeper, Cryomancer, Necromancer, Pyromancer
- [Mowzie's Mobs](mowzies-mobs.md): Umvuthi and his followers, Frostmaw, Ferrous Wroughtnaut, Naga, Foliaath, Grottol, Lantern
- [Aquamirae](aquamirae.md): Captain Cornelia, Maze Mother, Maw, Eel, Anglerfish
- [Bosses of Mass Destruction](bosses-of-mass-destruction-forge.md): Lich, Gauntlet, Obsidilith, Void Blossom
- [Mutant Monsters](mutant-monsters.md) and the biome creepers of [Creeper Overhaul](creeper-overhaul.md)

Listed as not working: the Ender Dragon, Phantom, Slime, and Magma Cube. An unlisted mob is tried when first drawn and marked unsupported if it fails. Anything that is not a mob never works.

### Bodies without a normal egg

| Name | ID | How to get one | What it is for |
|---|---|---|---|
| Raw bodies (32) | `easy_npc:{allay,bogged,cat,chicken,creeper,drowned,enderman,evoker,fox,ghast,horse,husk,illusioner,iron_golem,pig,piglin,piglin_brute,pillager,skeleton,slime,spider,stray,vex,villager,vindicator,wandering_trader,witch,wither_skeleton,wolf,zombie,zombie_villager,zombified_piglin}_raw` | `/summon` or a preset. No egg, no translated name | Plain base types meant for other mods to build on. Same NPC data, but vanilla stats: raw piglin brute 50 health and 7 damage, raw enderman 40 and 7, raw zombie 20 and 3 with 2 armor |
| Epic Fight bodies (22) | `easy_npc:epic_fight_{cave_spider,creeper,drowned,enderman,evoker,humanoid,humanoid_slim,husk,iron_golem,piglin,piglin_brute,pillager,skeleton,spider,stray,vex,vindicator,witch,wither_skeleton,zombie,zombie_villager,zombified_piglin}_raw` | Own egg (next table) | Registered only because [Epic Fight](epic-fight-mod.md) is installed. They use Epic Fight rigs and attack animations. The two humanoids have separate move sets for sword and axe, greatsword, longsword, spear, tachi, and uchigatana, so they suit armed duelists. Vanilla stats |
| NPC Bullet | `easy_npc:npc_bullet` | Fired by an NPC | Bullet (flies straight), or arrow, fire arrow, spectral arrow, and trident (these drop) |
| NPC Item Projectile | `easy_npc:npc_item_projectile` | Fired by an NPC | Thrown shots: snowball, egg, small or large fireball, wither skull, or any item |

Cobblemon and Easy Model Entities bodies exist in the code but do not register here, because those mods are not installed.

## Bosses, raids and events

The mod ships no boss. It has the parts to build one from any body:

- **Boss bar** on any NPC: color, style, range 1 to 128 blocks, and auto-hide after 0 to 600 seconds.
- **Raised stats**: health, damage, armor, scale, knockback resistance, and health regeneration.
- **Triggers** on hurt, death, kill, and spawn, plus checks on the NPC's own health. For example, below half health it can shout, change its state, change skin, and run a `/summon` command. That gives simple phases without a mod.
- **Return after death** from a Boss Spawner (below) or `/easy_npc revive`.

There are no built-in special attacks beyond melee and projectiles. Anything more needs commands, or an Epic Fight body for its animations.

| Name | ID | Spawns | Limit | Player range | Delay |
|---|---|---|---|---|---|
| Boss Spawner | `easy_npc:boss_spawner` | 1, within 16 blocks | 1, always the same NPC | 32 | 5 to 15 min |
| Single Spawner | `easy_npc:single_spawner` | 1, within 4 blocks | 1, always the same NPC | 8 | 2.5 to 7.5 min |
| Group Spawner | `easy_npc:group_spawner` | 3, within 6 blocks | 6 in the dimension | 12 | 2.5 to 10 min |
| World Spawner | `easy_npc:world_spawner` | 3, within 6 blocks | 6 across all dimensions | 12 | 2.5 to 10 min |
| Default Spawner | `easy_npc:default_spawner` | 2, within 8 blocks | 4 near the block | 16 | 20 to 60 s |

A spawner is a block. It starts empty and is loaded by right-clicking it with a filled preset or with `/easy_npc spawner set`. The first spawn comes after 30 seconds. Boss and Single Spawners keep one identity: the NPC comes back only once the old one is dead or gone, with the same UUID. The blocks have hardness 5 and drop nothing when mined. A filled preset also loads an NPC into a **vanilla** spawner. All numbers come from `spawner_type.cfg`.

## Companions, mounts and golems

There is no taming. An NPC becomes a companion when it has an owner and the right goals. A player can get one through a preset item, an egg, or a command that sets the owner.

- **Following.** Walks after its owner and stops 2 blocks away. Teleports when 12 or more blocks behind, and follows through dimensions. It can keep a set offset, so several can walk in formation. It can also follow a named player, the nearest player, any entity by UUID, or whoever holds a chosen item.
- **Guarding.** Attacks what hurts its owner, or what its owner hurts. Pauses following for 3 seconds after a fight.
- **Shoulder riding.** Bodies up to 0.8 wide and 1 tall can sit on the owner's shoulder, one per side. They climb on when the owner stands on the ground within 16 blocks and is not swimming, flying, or riding. Bodies that fit at default size: fairy, allay, cat, cave spider, chicken, fox, slime, vex, and wolf. Larger bodies fit if scaled down enough. `/easy_npc shoulder` puts one up or down.
- **Logging out.** With "restore on owner login" on, up to 16 of the owner's despawned NPCs reappear next to them one second after login.
- **Growth.** Each NPC can have a level from 1 to 60. With scaling on, level 60 adds 80 health and 19 damage, in even steps. Nothing in the mod gives an NPC XP for fighting: only `/easy_npc progression` changes it, so growth has to be scripted.
- **Mounts.** Horse bodies are for show. Right-click runs the NPC's interaction, not mounting, they cannot be saddled with an item, and no code in the mod puts a rider on one. The saddle is only a look.

## Items and gear

| Name | ID | What it does |
|---|---|---|
| Standard spawn eggs (41) | `easy_npc:{allay,bogged,cat,cave_spider,chicken,creeper,doppler,drowned,enderman,evoker,fairy,fox,ghast,horse,humanoid,humanoid_slim,husk,illusioner,iron_golem,orc,orc_warrior,pig,piglin,piglin_brute,pillager,skeleton,skeleton_horse,slime,spider,stray,vex,villager,vindicator,wandering_trader,witch,wither_skeleton,wolf,zombie,zombie_horse,zombie_villager,zombified_piglin}_spawn_egg` | Places that body and makes the user its owner. Each has a joke tooltip |
| Epic Fight spawn eggs (22) | `easy_npc:epic_fight_*_raw_spawn_egg` | Same, for the Epic Fight bodies |
| Easy NPC Preset (Empty) | `easy_npc:easy_npc_preset_empty` | Right-click an NPC you may edit, or a loaded Easy NPC spawner, to get a filled preset. Not used up |
| Easy NPC Preset | `easy_npc:easy_npc_preset` | Holds one NPC (without its inventory). Right-click the ground to place it, or a spawner to load it. Used up. The simplest way to hand a player a follower |
| Move Easy NPC | `easy_npc:move_easy_npc` | Right-click an NPC to pick it, left-click a block to send it there. Owner or creative only |
| NPC Coin | `easy_npc:npc_coin` | Blank currency. See below |
| NPC Key | `easy_npc:npc_key` | Blank key |
| NPC Red Token | `easy_npc:npc_red_token` | Blank token |
| Bullet | `easy_npc:bullet` | Internal ammunition for the gun goal. No translated name. Of no use to players |
| Custom Data Test | `easy_npc:custom_data_test` | Developer item. Prints its data in chat |

**Coin, key, and token** do nothing when used. The `easy_npc:custom_data` component gives them a name, color, and description:

`/give @p easy_npc:npc_coin[easy_npc:custom_data={Name:"Welcome Coin",Color:"gold",Description:"..."}]`

NPC item conditions and trades can check that data. One item ID can therefore be many different story keys, badges, or faction currencies, without adding new items through KubeJS.

## Abilities and progression

What a story writer can use, all editable in game or in a preset file.

**Triggers.** An NPC can react when a player:

- right-clicks it, clicks a dialog button, opens or closes a dialog, or completes a trade
- comes within 1.25, 4, 8, 16, or 32 blocks (once per approach)

It can also react when it is hurt, dies, kills, first meets a player within 16 blocks, or changes state; when day turns to night or the weather changes; and on a timer of 1 s, 10 s, 1 min, 5 min, or 15 min while a player is within 16 blocks. Timers pick one random valid action, which suits idle chatter.

**Actions.** These run in order:

- open a dialog (its own or another NPC's), open trades, open its inventory
- say a line to nearby players, the player involved, or the owner
- play a sound; change pose, animation, skin, or opacity
- walk to a point, wait, use a block such as a lever or door
- run a command, change a scoreboard value, change its state

**Conditions.** Any dialog, button, action, or the NPC's visibility can depend on:

- advancement, XP level, scoreboard, player tag, team, gamemode
- item in hand or inventory, with custom data
- player health, NPC health, player standing still
- time of day, weather, random chance
- NPC state, ownership, or faction (same, friendly, hostile)
- a use limit per player: per minute, 5 or 15 minutes, hour, day, week, month, or once ever

**State.** Each NPC can store named numbers, texts, and flags. They belong to the NPC and are shared by all players: "the forge is lit" or "3 of 10 crystals returned". Per-player memory needs a scoreboard, a tag, an advancement, or a use limit.

**Dialog rules.**

- The highest-priority page whose conditions pass opens. Priority -1 pages open only from a button or action.
- A page with several texts shows a random one.
- Up to 6 buttons per page. Buttons whose conditions fail appear locked, with "You don't meet the requirements for this option yet."
- Text supports color tags and `@initiator`, `@npc`, and `@score(name)`.
- The portrait can be the NPC, another texture, or an item.

**Visibility.** An NPC can show only at night, only by day, only to its owner or team, or only to players who meet conditions. Two players can stand in the same place and only one sees the ghost. Opacity and light level can also be set.

**Trades.** Basic trades have 12 offers that share one use limit (64 by default). Advanced trades have 25 offers, each with its own limit, XP, price change, and follow-up actions. One customer at a time. Restocking is a timer, off by default.

**Factions.** A faction is a scoreboard team with a hostile list, set one-way or both ways with `/easy_npc faction`. A player's faction is their team. Faction NPCs can attack hostile factions on sight and defend their own members. Faction guards refuse to take sides when two members of their own faction fight (see Lore and guidance).

## Weapons and vehicles

NPC fighters use one of these goals: melee, zombie-style melee, bow, crossbow, gun, custom projectile, or smart attack, which swaps between weapons in the NPC's inventory. Smart attack prefers range against blazes, creepers, ghasts, phantoms, vexes, and anything flying.

- **Guns.** The gun goal accepts any [TaCZ](timeless-and-classics-zero.md) gun (`tacz:modern_kinetic_gun`), but the NPC fires Easy NPC's own bullet. The TaCZ gun's damage, fire rate, ammo, and attachments do not apply. For real TaCZ gunfire use mobs from [TaCZ Bandits](tacz-bandits.md).
- **Custom projectile.** Damage 0.5 to 100 (default 6), 1 to 8 shots at once, spread, knockback 0 to 5, a trail (smoke, flame, soul fire, end rod, sparks), and any potion effect for 1 to 60 seconds at level 1 to 5. Fire shots burn for 5 seconds, spectral arrows give 10 seconds of Glowing, and wither skulls give 10 seconds of Wither II.
- **Explosions.** Power is capped at 2 and blocks are never broken (`npc_base.cfg`), so an artillery NPC is safe inside a base.

There are no vehicles.

## Lore and guidance

- **Bastion Zero dialog** is the pack's main in-game story voice. The full text is in [the hub notes](../../../bastion-zero-hub.md). Short version: a city block from Terra-Prime crashed into a medieval world where seven leylines meet. The Anchor meant to repair it blows open instead. The Twelve Keepers turn out to be the only thing holding the world together, so the survivors build an Ark to save what they can.
- **Faction quarrel lines.** If a player hits a member of their own faction near a guard of that faction, the players in the fight get one of four jokes, such as "%s stays out of it. Nobody wants to do that paperwork." The faction name fills the gap. At most one every 10 seconds.
- **Spawn egg tooltips.** Each has a one-line character sketch. The zombie villager "can be cured - or just given a quest". Players will not see these without creative mode.

**Ready-made characters.** The jar has 25 example presets. None appears in the pack. An op can place one with `/easy_npc preset import default ...`. Useful as working examples:

- *Luma, the Wish Fairy*: one wish per player, ever, which is a tamed wolf
- *Lantern Wraith*: a see-through ghost that walks a square when asked
- *Mira, the Skywatch Scout*: different lines for day, night, rain, and storm, and one storm flare a day
- *Forge Keeper*: a shared fire that must be lit, and at most 3 open orders
- *Threshold Warden*: a door guard that checks for a gold ingot, an ender pearl, level 20, or a team
- *Bank Teller*: stores emeralds in a scoreboard
- *Welcome Coin Trader*: one coin a day, exchanged for tokens or keys; four keys buy a chest
- *Goldmere the Piglin*: trades only while you hold gold
- *Grukk, the Sparring Post*: an orc with 1000 health who respects you after 100 damage
- *Griselda Grindstone*: a witch who turns wooden tools into stone, with a joke for each
- others show poses, a quiz, a countdown, translations, scoreboards, and dialog styling

## Technical behaviour

**Commands.** `/easy_npc` covers all features: preset, dialog, objective, navigation, faction, state, progression, boss_bar, spawner, shoulder, revive, and more. Most run without op but only on NPCs the player owns.

**What NPC commands may do** (`security.cfg` defaults). This limits how story scripts can be written:

- Commands run as the NPC work at permission level 2, for example `/advancement grant`, `/give`, `/summon`, `/effect`, `/scoreboard`.
- `/function`, `/schedule`, `/spawnpoint`, `/setworldspawn`, `/gamerule`, `/difficulty`, `/forceload`, `/spreadplayers`, and server admin commands are blocked, also inside `/execute ... run`. The server log says so; the player sees nothing.
- Commands run "as the player" are all blocked, because every allowlist is empty.
- So an NPC button that starts a scripted scene needs either a config change, or a trigger that KubeJS or a datapack is already watching, such as a granted advancement, a tag, or a score.
- Presets placed by the pack's own function count as trusted.

**Preset files.** `/easy_npc preset import data` finds files under `data/<any namespace>/easy_npc/preset/`, or under `data/easy_npc/preset/` as the pack does. The hub notes say the namespace must be `easy_npc`; that is only true for the short path.

**Changes to other mobs.**

| Mixin | Effect |
|---|---|
| `MobTargetingMixin` | Every mob of a hostile category, from any mod, gets an extra goal to attack Easy NPCs |
| `LivingEntityTargetingMixin` | Monsters skip NPCs that are not "attackable by monsters". The default is off, so the goal above finds no targets unless an NPC opts in |
| `BaseSpawnerMixin` | Lets presets be loaded into vanilla spawners |
| `MerchantMenuMixin` | Mutes the villager trade sound for NPC trades |
| `PlayerShoulderMixin`, `ServerEntityShoulderDataMixin` | Shoulder riding |
| `EpicFightEquipmentMixin` | Hides armor on hidden body parts for Epic Fight bodies (client) |

**Storage.** NPC data is saved every 30 seconds. Killed NPCs are kept 30 days, and backups 30 days. `remote_texture.cfg` allows skins from private network addresses.

## Integrations

- [Epic Fight](epic-fight-mod.md): adds the 22 animated bodies. The mob patches put them in the neutral faction.
- [TaCZ](timeless-and-classics-zero.md): NPCs can hold its guns. Holding a gun, bow, crossbow, trident, or shield, a right-click on an NPC normally goes to the weapon, not the NPC. An NPC with a right-click action, like the four here, still answers.
- FTB Quests: no direct link. An NPC can grant an advancement that a quest checks, and dialog can check advancements that a quest or KubeJS grants. The pack already does the second part.
- [KubeJS](kubejs.md): the jar has no KubeJS plugin. The mod has a Java API for custom actions, conditions, and goals, which `leylines_patches` could use.
- Files for Easy Mob Farm, Armourer's Workshop, and Cobblemon are included but do nothing here.

## Needs a runtime test

- The pack presets still use the old `Attributes` format for knockback resistance. The code converts it, but the value on a placed NPC was not checked in game.
- Example presets that launch fireworks use pre-1.21 item data and may launch plain rockets.
- How bosses drawn through the Doppler look with this pack's shaders and animation mods.
- Whether right-clicking an Epic Fight body in battle mode opens its dialog.
- Whether `/ride` on a horse body with the saddled look lets the player steer it.

## Evidence

- Jar `easy_npc-neoforge-1.21.1-7.24.0.jar`, SHA-1 matches the packwiz file.
- Code: spawner, preset, combat, targeting, action, condition, dialog, trading, faction, projectile, shoulder, owner restore, progression, and command security classes; all mixins.
- Data: 25 default presets, tags, Epic Fight mob patches, and the pack's four presets and `bastion_zero/build.mcfunction`.
- Config: `spawner_type.cfg`, `security.cfg`, `npc_base.cfg`, `dialog_options.cfg`, `storage.cfg`, and `render_entity_type_support.cfg` as generated on the pack server.
- Runtime data: IDs, stats, and the absence of recipes, loot, and trades.
