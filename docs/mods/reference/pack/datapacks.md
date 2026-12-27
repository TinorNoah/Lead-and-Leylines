+++
path = "pack/datapacks"
kind = "pack"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-27
gaps = []
+++

# Datapacks and forced resource packs

The pack's own data and assets under `pack/global_packs/`. [Global Packs](../entries/globalpacks.md) forces them on in every world, in the order set by `pack/config/global_packs.toml`. The most visible effects are generous vanilla mob drops, wider climate zones, a ruined modern city on the plains, and the hub characters.

## In this pack

| Folder in `required_data/` | Effect in play |
|---|---|
| `darkloot` | Replaces the drops of 22 vanilla mobs (table below) |
| `lead-leylines-fractured-realities` | Finales, lore loot, eight characters, the Bastion Zero structure, Apotheosis tier gates |
| `lead-leylines-big-lost-city` | City buildings on all plains biomes, more often than the mod's default |
| `lead-leylines-large-climate` | Temperature and humidity zones about four times wider, like Large Biomes |
| `lead-leylines-nether-fire-dragons` | Ice and Fire fire dragon roosts and caves only in the Nether |
| `lead-leylines-nether-pixies` | Pixie villages only in the Nether |
| `lead-leylines-theoretical-sciences` | That mod's ruins generate half as often |
| `lead-leylines-ru-in-structure` | Drops a placement filter from 8 Regions Unexplored features that froze world pregeneration |
| `lead-leylines-no-vanilla-stone` | Removes andesite, diorite, and granite blobs from Overworld biomes |
| `lead-leylines-compat-recipes` | 710 cutting, milling, and crushing recipes, plus the airbase recipe |
| `lead-leylines-oritech-create-compat` | 18 Create and furnace recipes for Oritech metals and biomass |
| `lead-leylines-starting-kit` | One iron backpack per player; four automatic guidebooks turned off |
| `lead-leylines-load-fixes` | 95 small fixes for broken or duplicate mod data |
| `lead-leylines-orphan-loot` | 120 empty loot tables that silence errors for blocks that do not exist. No effect in play |

| Folder in `required_resources/` | Effect |
|---|---|
| `lead-leylines-armageddon-models` | Replacement models and animations for Arion and Zoranth |
| `lead-leylines-menu` | Art for the title, loading, and pause screens, and steel buttons in every menu. [Configs](configs.md) has the layouts |
| `lead-leylines-guidebook-fixes` | Repairs 7 broken guidebook pages in five mods |
| `lead-leylines-item-atlas-fixes` | Adds missing item textures for Simply Swords, MmmMmmMmmMmm, and Superb Warfare |

Things worth knowing before balancing around this data:

- **Early iron and diamonds.** Zombies drop 2 iron ingots 18% of the time and a diamond 9% of the time. Creepers drop iron 27% of the time. No player kill is needed, so a mob farm supplies both. This goes around any plan where iron must wait for the Iron Colossus.
- **Guaranteed heads.** Every zombie, skeleton, creeper, and piglin drops its head.
- **A wither gives three resources back.** It drops a wither skull, soul sand, and a nether star.
- **Stone types.** With the blobs gone, natural andesite, diorite, and granite come only from biomes and structures that use them as terrain. Create needs andesite.

## Creatures and NPCs

Eight characters stand in Bastion Zero. They cannot be killed or moved. Each one talks through branching pages with buttons. They give no quests, take no items, and trade nothing. The first page changes when that player earns a story advancement; the newest one wins, so older conversations cannot be reopened. None of them explains the plot: they report odd things and disagree.

| Name | ID | Who they are | Threads a player can follow |
|---|---|---|---|
| Commander Vance | `easy_npc:preset/humanoid/commander_vance` | A policeman whose building landed a mile away, half of it. Greets newcomers | Things outside keep moving, but not near the Anchor. He signed off the repair and blames himself when it fails |
| Archivist Lyra | `easy_npc:preset/humanoid_slim/archivist_lyra` | Keeps what fell out of seven worlds | Seven languages share the same mistakes. A children's rhyme whose last line nobody remembers. A line in old ink that says "one" |
| Warden Kael | `easy_npc:preset/humanoid/warden_kael` | A tracker who sleeps outdoors | The Keepers stand at posts like guards. They look relieved when they die. They were not facing outward |
| Dr. Aris Solis | `easy_npc:preset/humanoid/dr_aris_solis` | A scientist who loves problems | Every arrival takes eleven seconds, and the stopwatch still runs. Sample zero turns the chairs. The Anchor may have been holding the worlds apart |
| Ilse Varn | `easy_npc:preset/humanoid_slim/ilse_varn` | An airship mapmaker | Seven worlds drift toward a gap in the middle. With the folds out, their rivers join, as if they were once one sheet |
| Maren Tull | `easy_npc:preset/humanoid/maren_tull` | The cook. Kept a harbour kitchen for 30 years | Always lays one extra place. Her Tomas is "in the other half of the room" |
| Oren Vash | `easy_npc:preset/humanoid/oren_vash` | The doctor, from a desert | Twins who let go for a moment, which was 25 years for one of them. Shadows that act on their own |
| Pell | `easy_npc:preset/humanoid_slim/pell` | The young mechanic | Gerald, a warm boiler from two worlds, turns to face the player and clicks in time with the new light in the sky |

| Stage | ID | Who has new pages |
|---|---|---|
| Bell rung | `lead_leylines:watch_bell` | Vance, Maren Tull, Pell. Three knocks, and Maren remembers holding boats for them |
| Iron Colossus dead | `armageddon_mod:the_iron_keeper` | Vance, Lyra, Kael, Maren Tull, Oren Vash, Pell. Its flower may have been a sign for people to follow |
| Goblin Lord dead | `armageddon_mod:the_gold_keeper` | Vance, Kael, Solis, Ilse Varn, Pell. The coin with no hole, and Ilse's survey sheets |
| Tide gauge read | `lead_leylines:watch_tide` | Maren Tull. The smallest hand has learned to copy yours |
| Eldorath dead | `lead_leylines:collision_1_nether` | All eight. Everyone noticed the same moment |
| Ender Dragon dead | `lead_leylines:collision_2_orbital` | All but Maren Tull and Oren Vash. A light blinks in the sky; Solis decodes it as his own intake form |
| Anchor failed | `lead_leylines:act1_anchor_failed` | All eight. Grief, and doubt about what they were fixing |
| Sovereign's Crown | `lead_leylines:act2_sovereigns_crown` | All eight. Things settle: the stopwatch stops, Gerald is warm again, mobs step aside for the player |

There are no pages for the end of Act III.

Drops replaced by `darkloot` that change play:

| Name | ID | Always | One roll of |
|---|---|---|---|
| Zombie | `minecraft:zombie` | 2 to 4 rotten flesh, head | Potato 35%, carrot 35%, or iron, diamond, diamond ore, diamond sword |
| Skeleton | `minecraft:skeleton` | 2 to 4 bones, skull | 10 arrows 55%, bow 36%, bone block 9% |
| Creeper | `minecraft:creeper` | Firework rockets, head | Gunpowder 41%, iron 27%, flint 23%, TNT 9% |
| Enderman | `minecraft:enderman` | Ender pearl | A random soil or pumpkin block |
| Blaze | `minecraft:blaze` | Blaze rod | Powder 95%, blackstone |
| Ghast | `minecraft:ghast` | Ghast tear | Gunpowder 75%, soul sand |
| Phantom | `minecraft:phantom` | Membrane | String 67%, membrane 20%, lime bed 10%, elytra 3% |
| Piglin | `minecraft:piglin` | Arrow, head | Gold, crossbow, golden sword, quartz |
| Shulker | `minecraft:shulker` | Shell | Wool 73%, chest 18%, shulker box 9% |
| Magma cube | `minecraft:magma_cube` | Magma cream | Froglights, glowstone, shroomlight |
| Ender Dragon | `minecraft:ender_dragon` | Elytra, head, gold block, diamonds, enchanted golden apple | None |
| Wither | `minecraft:wither` | Nether star, diamond block, anvil, skull, soul sand, cactus | None |

The other ten tables cover farm animals, spiders, slimes, hoglins, striders, and skeleton horses. Horses, pigs, hoglins, striders, and skeleton horses can drop saddles.

## Dimensions, biomes and structures

| Name | ID | What the pack changes |
|---|---|---|
| Big Lost City, 13 buildings | `big_lost_city:*` | Allowed on `#c:is_plains`, not only four vanilla biomes. One try per 48 chunks each after [Structurify](../entries/structurify.md) doubles the pack's 24. The mod's own value was 80 |
| Theoretical Sciences ruins, 13 sets | `theoreticalsciences:{abandoned_observatory,abandoned_refinery,crashed_satellite,cryolab,deep_borehole,derelict_station,fallout_shelter,lander_wreck,magnetic_anomaly_site,meteorite_crater,oklo_reactor_ruin,pulsar_beacon,survey_benchmark}` | Grid widened by about 1.4 times, then doubled by Structurify |
| Theoretical Sciences small sites, 7 | `theoreticalsciences:{anomaly_vault_overworld,bsl4_field_station,buried_tell,dig_site,greenhouse_ruin,library_ruin,observatory_ruin}` | Half the original chance per chunk. These are features, so Structurify does not touch them |
| Fire dragon sites | `#iceandfire:structure_gen/fire` | Nether only. So a fire dragon heart needs the Nether open |
| Pixie villages | `#iceandfire:structure_gen/pixie_village` | Nether only |
| Kryzenth Abyss | `kryzenth:abyss` | Repairs the monster light rule, which was in an old format |
| Lost Caves | `yungscavebiomes:lost_caves` | Replaces a biome file that is not valid JSON in the jar |
| Bastion Zero | `lead_leylines:bastion_zero` | Saved structure, 101 by 101 blocks, placed once at spawn by [the scripts](kubejs-scripts.md). Arrival hall, archive tower, map hall, laboratory, commons, infirmary, workshop, and a listening gallery under the Anchor. Uses blocks from Create, Create Deco, Supplementaries, and Handcrafted. `lead_leylines:bastion_zero/populate` places the people, signs, and floating map |

## Bosses, raids and events

The waves, rewards, and pearl costs of `lead_leylines:convergence_breach`, `lead_leylines:gauntlet_of_rupture`, and `lead_leylines:zero_point_purge` are on the [KubeJS page](kubejs-scripts.md), with their problems. Waves are timed: 60 to 240 seconds each.

## Abilities and progression

Apotheosis world tiers normally need gear and a kill. The pack adds a Keeper to each. All the listed conditions are needed:

| Name | ID | Gear in all armor slots and hand | Kill | Added gate |
|---|---|---|---|---|
| Frontier | `apotheosis:progression/frontier` | Common or better | None | Goblin Lord |
| Ascent | `apotheosis:progression/ascent` | Uncommon or better | An Apotheosis invader | Eldorath |
| Summit | `apotheosis:progression/summit` | Rare or better | Wither | Elvenite Paladin |
| Pinnacle | `apotheosis:progression/pinnacle` | Epic or better | Ender Dragon | The Anchor's failure |

The three watch advancements (`lead_leylines:watch_bell`, `lead_leylines:watch_spanner`, `lead_leylines:watch_tide`) come from the hub's stations. The five story advancements (`lead_leylines:act1_anchor_failed`, `lead_leylines:act2_sovereigns_crown`, `lead_leylines:act3_omniversal_victory`, `lead_leylines:collision_1_nether`, `lead_leylines:collision_2_orbital`) have no display and can only be granted by a gateway, command, or script. The watch ones work the same way.

## Resources, machines and logistics

| Name | ID | Count | What it covers |
|---|---|---|---|
| Cutting board, wood and plants | `{fcru,fcbwg,fcbe,fcbn,fctf}:*` | 537 | Regions Unexplored, Biomes We've Gone, BetterEnd, BetterNether, Twilight Forest |
| Millstone | `create:milling/*` | 143 | Biomes We've Gone plants and Sophisticated Backpacks upgrades |
| Crushing wheels | `create_ru_compat:crushing/*` | 30 | Regions Unexplored blocks |
| Oritech through Create | `lead_leylines:oritech_create/*` | 18 | Nickel and platinum washing, alloys, and biomass |
| Airbase | `f22raptor:deployable_airbase` | 1 | Aircraft assembly recipe |

**Recipes switched off in load-fixes** are mostly duplicates or point at missing items: Unusual End food and chorus cutting, Twilight decorations, Spectrum drink fluids, cannon moulds, AE2 press circuits, and Create Shimmer doors. One is a real balance choice: `armageddon_mod:bsotlh_duplication_recipe`, which copied the legendary hero's sword.

Other choices in load-fixes: half the online players sleeping skips the night, Tempads no longer appear in loot, Spawn's clams do not generate, and six Reinhardt's HBM vault/chest loot tables drop unregistered items so they are no longer empty.

## Lore and guidance

Chance of one lore item per matching chest:

| Name | ID | Chance | Chests |
|---|---|---|---|
| Overworld | `lead_leylines:chests/overworld_lore` | 14% | Dungeon, mineshaft, pillager outpost, ruined portal |
| Verdant | `lead_leylines:chests/verdant_lore` | 16% | Woodland mansion, stronghold library, jungle temple |
| Crucible | `lead_leylines:chests/crucible_lore` | 16% | Nether fortress, bastion treasure, other bastion chests |
| Chromatic | `lead_leylines:chests/chromatic_lore` | 20% | Ancient city and its ice box |
| End | `lead_leylines:chests/end_lore` | 18% | End city |

The check is on vanilla loot table names. A structure mod that uses its own tables gives no lore. Despite the names, no Twilight Forest, Spectrum, or Otherside chest can hold the matching tablet.

The starting kit gives `sophisticatedbackpacks:iron_backpack` and a message pointing to the quest book.

## Integrations

- [Gateways](../entries/gateways-to-eternity.md), [Easy NPC](../entries/easy-npc-core.md), [Apotheosis](../entries/apotheosis.md), [Big Lost City](../entries/big-lost-city.md), [Ice and Fire](../entries/iceandfire-ce.md), [Theoretical Sciences](../entries/theoretical-sciences.md), [Terralith](../entries/terralith.md).
- `datapacks/` in the game folder is also forced on. It holds [Compat Epic Fight: Ice and Fire](../entries/compat-epic-fight-ice-and-fire.md), a packwiz entry.

## Needs a runtime test

- Whether every dialogue button works and later pages appear for each player on time.
- Whether loot modifiers from other mods still add to the 22 replaced mob tables in play.
- Whether natural andesite is hard to find for a new Create player.
- Real distance between city buildings. The grid is 48 chunks, but there are 13 separate grids.

## Evidence

- Every file in both folders was listed by a script; originals were read from the pinned jars and compared (Big Lost City, Theoretical Sciences, Apotheosis, Kryzenth, Tempad, YUNG's Cave Biomes).
- Characters: all pages, buttons, and advancement conditions in the eight files under `data/easy_npc/preset/`, and `function/bastion_zero/populate.mcfunction`.
- Final spacing: runtime `structure_sets.json` (`big_lost_city:tallskyscraper` 48/24, `theoreticalsciences:cryolab` 80/28).
- Climate: `minecraft:worldgen/noise/temperature` starts at octave -12, `vegetation` at -11, read as the Large Biomes scale.
