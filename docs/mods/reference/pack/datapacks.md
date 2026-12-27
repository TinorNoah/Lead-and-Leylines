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
| `lead-leylines-fractured-realities` | Finales, lore loot, four characters, hub builder, Apotheosis tier gates |
| `lead-leylines-big-lost-city` | City buildings on all plains biomes, more often than the mod's default |
| `lead-leylines-large-climate` | Temperature and humidity zones about four times wider, like Large Biomes |
| `lead-leylines-nether-fire-dragons` | Ice and Fire fire dragon roosts and caves only in the Nether |
| `lead-leylines-nether-pixies` | Pixie villages only in the Nether |
| `lead-leylines-theoretical-sciences` | That mod's ruins generate half as often (local change, not committed) |
| `lead-leylines-ru-in-structure` | Drops a placement filter from 8 Regions Unexplored features that froze world pregeneration |
| `lead-leylines-no-vanilla-stone` | Removes andesite, diorite, and granite blobs from Overworld biomes |
| `lead-leylines-compat-recipes` | 710 cutting, milling, and crushing recipes, plus the airbase recipe |
| `lead-leylines-oritech-create-compat` | 18 Create and furnace recipes for Oritech metals and biomass |
| `lead-leylines-starting-kit` | One iron backpack per player; four automatic guidebooks turned off |
| `lead-leylines-load-fixes` | 89 small fixes for broken or duplicate mod data |
| `lead-leylines-orphan-loot` | 120 empty loot tables that silence errors for blocks that do not exist. No effect in play |

| Folder in `required_resources/` | Effect |
|---|---|
| `lead-leylines-armageddon-models` | Replacement models and animations for Arion and Zoranth |
| `lead-leylines-guidebook-fixes` | Repairs 7 broken guidebook pages in five mods |
| `lead-leylines-item-atlas-fixes` | Adds missing item textures for Simply Swords, MmmMmmMmmMmm, and Superb Warfare |

Things worth knowing before balancing around this data:

- **Early iron and diamonds.** Zombies drop 2 iron ingots 18% of the time and a diamond 9% of the time. Creepers drop iron 27% of the time. No player kill is needed, so a mob farm supplies both. This goes around any plan where iron must wait for the Iron Colossus.
- **Guaranteed heads.** Every zombie, skeleton, creeper, and piglin drops its head.
- **A wither gives three resources back.** It drops a wither skull, soul sand, and a nether star.
- **Stone types.** With the blobs gone, natural andesite, diorite, and granite come only from biomes and structures that use them as terrain. Create needs andesite.

## Creatures and NPCs

The four characters stand in the hub. They cannot be killed or moved. Each one only talks: they give no quests, take no items, and trade nothing. Their lines change when the player has the advancement shown.

| Name | ID | Says at the start | Line changes on |
|---|---|---|---|
| Commander Vance | `easy_npc:preset/humanoid/commander_vance` | The city block came from Terra-Prime; break the Iron Colossus, then repair the Anchor | Act II, Act III |
| Archivist Lyra | `easy_npc:preset/humanoid_slim/archivist_lyra` | Seven leylines collided here; asks for datapads and tablets, but cannot take them | Act II, Act III |
| Warden Kael | `easy_npc:preset/humanoid/warden_kael` | Twelve Keepers lock the rifts. Names only the first eight, in order | Act II, Act III |
| Dr. Aris Solis | `easy_npc:preset/humanoid/dr_aris_solis` | Worlds are still colliding; start with the Marvel suit table | Eldorath's defeat, the Ender Dragon's defeat, Act III |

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
| Bastion Zero, first version | `lead_leylines:bastion_zero/build` | A 45-block octagon of vanilla blocks: forward operating base, cracked observatory, containment wing, and an anchor of floating glass |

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

The five story advancements (`lead_leylines:act1_anchor_failed`, `lead_leylines:act2_sovereigns_crown`, `lead_leylines:act3_omniversal_victory`, `lead_leylines:collision_1_nether`, `lead_leylines:collision_2_orbital`) have no display and can only be granted by a gateway, command, or script.

## Resources, machines and logistics

| Name | ID | Count | What it covers |
|---|---|---|---|
| Cutting board, wood and plants | `{fcru,fcbwg,fcbe,fcbn,fctf}:*` | 537 | Regions Unexplored, Biomes We've Gone, BetterEnd, BetterNether, Twilight Forest |
| Millstone | `create:milling/*` | 143 | Biomes We've Gone plants and Sophisticated Backpacks upgrades |
| Crushing wheels | `create_ru_compat:crushing/*` | 30 | Regions Unexplored blocks |
| Oritech through Create | `lead_leylines:oritech_create/*` | 18 | Nickel and platinum washing, alloys, and biomass |
| Airbase | `f22raptor:deployable_airbase` | 1 | Aircraft assembly recipe |

**Recipes switched off in load-fixes** are mostly duplicates or point at missing items: Unusual End food and chorus cutting, Twilight decorations, Spectrum drink fluids, cannon moulds, AE2 press circuits, and Create Shimmer doors. One is a real balance choice: `armageddon_mod:bsotlh_duplication_recipe`, which copied the legendary hero's sword.

Other choices in load-fixes: half the online players sleeping skips the night, Tempads no longer appear in loot, and Spawn's clams do not generate.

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

### Merged on main, not in this checkout

Read from `origin/main` (`ba44a88b`): the hub is now a saved structure (`structure/bastion_zero.nbt`) filled by `bastion_zero/populate`. The four characters have longer dialogue, and four more exist: Ilse Varn, Maren Tull, Oren Vash, and Pell. Their full dialogue is in `data/easy_npc/preset/` on that branch and is not summarised here.

## Integrations

- [Gateways](../entries/gateways-to-eternity.md), [Easy NPC](../entries/easy-npc-core.md), [Apotheosis](../entries/apotheosis.md), [Big Lost City](../entries/big-lost-city.md), [Ice and Fire](../entries/iceandfire-ce.md), [Theoretical Sciences](../entries/theoretical-sciences.md), [Terralith](../entries/terralith.md).
- `datapacks/` in the game folder is also forced on. It holds [Compat Epic Fight: Ice and Fire](../entries/compat-epic-fight-ice-and-fire.md), a packwiz entry.

## Needs a runtime test

- Whether loot modifiers from other mods still add to the 22 replaced mob tables in play.
- Whether natural andesite is hard to find for a new Create player.
- Real distance between city buildings. The grid is 48 chunks, but there are 13 separate grids.

## Evidence

- Every file in both folders was listed by a script; originals were read from the pinned jars and compared (Big Lost City, Theoretical Sciences, Apotheosis, Kryzenth, Tempad, YUNG's Cave Biomes).
- Final spacing: runtime `structure_sets.json` (`big_lost_city:tallskyscraper` 48/24, `theoreticalsciences:cryolab` 80/28).
- Climate: `minecraft:worldgen/noise/temperature` starts at octave -12, `vegetation` at -11, read as the Large Biomes scale.
