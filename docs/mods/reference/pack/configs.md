+++
path = "pack/configs"
kind = "pack"
status = "verified"
evidence = ["code", "config", "data"]
checked = 2026-12-27
gaps = []
+++

# Configs

What the shipped files in `pack/config/` change in play. Quests have [their own page](quests.md). A mod with no file here runs on its defaults. Reasons and history: [docs/mods/configs.md](../../configs.md).

## In this pack

Pack version 0.3.9, Minecraft 1.21.1, NeoForge 21.1.268 (`pack/pack.toml`).

### Problem found

**Tame ice and lightning dragons may vanish near spawn.** The [In Control](../entries/in-control.md) rule that keeps wild ones away denies every ice or lightning dragon that joins the Overworld within 1,500 blocks of world spawn. It has no check for tame, named, or already saved dragons. The code runs it for entities loaded from disk too. So a dragon parked at a base near spawn could be lost when its chunk reloads, and an egg hatched there would fail. Fire dragons are not in the rule. This needs a test in game before any story uses a dragon companion at the hub.

## Creatures and NPCs

Overworld and Nether spawn rules (`incontrol/spawn.json`). Distances are from world spawn.

| Name | ID | Where | Effect |
|---|---|---|---|
| All hostile mobs | `minecraft:overworld` | Within 96 blocks | No natural spawns |
| Ice and lightning dragons | `iceandfire:{ice_dragon,lightning_dragon}` | Within 1,500 blocks | Not allowed to exist (see above) |
| Born in Chaos, TaCZ Bandits | `born_in_chaos_v1`, `tacz_bandits` (whole mods) | Within 800 blocks | Half as many |
| All hostile mobs | `minecraft:the_nether` | Everywhere | Stop at 45 per player |

Early fights and danger:

| Mod | File | Effect |
|---|---|---|
| Armed skeletons, pillagers, piglins | `armedskeletons-common.toml`, `pillagerguns-common.toml`, `armedpiglins-common.toml` | 15% of skeletons carry a pistol, 35% of pillagers a pistol or SMG, 50% of piglins a rifle or shotgun. They never drop the gun |
| TaCZ Bandits | `tacz_bandits-common.toml` | Do not break glass on purpose and do not drop their weapon |
| BuffMobs | `buffmobs.toml` | The Iron Colossus and Goblin Lord cannot drink Combat Draft |
| Epic Fight Progressive Difficulty | `efprogressivediff-common.toml` | Difficulty rises by 0.00028 per step, and not at all while AFK |
| Graveless | `graveless-server.toml` | Near your ghost (20 blocks) you are hidden from mobs for up to 10 seconds, then 3 more at most after you take your gear |
| Kryzenth | `kryzenth-common.toml` | 2 meteors per shower night, small craters, no diamond, emerald, or netherite in them |
| Theoretical Sciences | `theoreticalsciences-common.toml` | A containment failure does not destroy blocks |
| Armageddon | `armageddon_mod_keeper_config.toml` | Hardmode starts at `armageddon_mod:bringer_of_doom_p_2`, not the Ender Dragon |

[Ice and Fire](../entries/iceandfire-ce.md) runs on its defaults apart from one key: dead dragon skeletons no longer generate. Useful defaults: a full-grown dragon has 500 health and 17 base attack, wild and tamed dragons break blocks, a hydra has 250 health, and the Dread Queen 750. Large sites start 1,000 blocks out.

## Dimensions, biomes and structures

| Name | ID | Effect |
|---|---|---|
| Structure spacing | `structurify.json`: `global_spacing_and_separation_modifier = 2.0` | Every structure grid is twice as wide, so roughly a quarter as many structures. Read it into every "how often" number |
| Biome regions | `terrablender.toml`: sizes 6 | Largest setting for Overworld, Nether, and End regions, so each biome mod gets big continents. Vanilla weight stays 10 |
| Terralith | `terralith.json` | Floating skylands on. Its own terrain slabs, recipe changes, and vanilla stone blobs off |
| End terrain | `betterend/generator.json` | BetterEnd's island generator, with the vanilla pillars and portal replaced by its own. Dragon fight on |
| Ryzer Gen ores | `ryzergen-common.toml` | Uranium, lead, silver, aluminium, fluorite, salt, tungsten, and monazite all generate |

## Weapons and vehicles

- [SKY ACES](../entries/fighter-jets-overhaul.md) (`f22raptor-server.toml`): the free airbase that the mod builds near the first player is off. Raids on an airbase, block damage from missiles and wrecks, and wreck fires stay on.
- TaCZ: only hides a gun-pack version warning.

## Resources, machines and logistics

- **One metal per material** (`almostunified/unification/materials.json`). When several mods add the same ingot, dust, plate, ore, or similar, outputs become the first match in this order: vanilla, KubeJS, AllTheOres, Modern Industrialization, Mekanism, Create, Oritech, HBM, SKY ACES (`industrial_core`), Ice and Fire, Eternal Starlight, Deeper and Darker. Loot is unified too, and duplicates are hidden in JEI.
- **Reactors can fail** (`ryzergen-common.toml`): meltdowns, sodium fires, fuel cooling, and radiation on mobs are all on.
- **Modern Industrialization**: compostables make plant oil; stonecutter recipes also work in the cutting machine.
- **Grim Soul Industries** (`grimsoul-common.toml`): spawners need power, reapers spare named mobs and tame pets, and data cores reject bosses while the Soul Forge can still make boss items.

## Lore and guidance

- First-join guide books are off in about ten mods (`give...OnFirstJoin`, `spawnBook`, and similar keys). The Welcome quest's [Akashic Tome](../entries/akashic-tome.md) replaces them.
- Celestial Artifacts' starting items are off (`giveItemsOnStart`).
- `armageddon_mod_config.toml` rewrites eight Keeper lore scrolls; see [Armageddon](../entries/armageddon.md).
- **Menus** (`fancymenu/`): FancyMenu draws the pack's title, world-loading, joining, and message screens, and Drippy Loading Screen the start-up screen (`game_start.txt`). The title art shows Bastion Zero at dusk with something huge at the wall. Aquamirae's and Ice and Fire's themed menus are off.
- The title-screen buttons of Create, Supplementaries, Colourful Everywhere, Dungeon Config, and Check Engine are hidden (`create-client.toml`, `supplementaries-client.toml`, `colourfuleverywhere-client.toml`, `dungeonconfig/dungeonconfig.json5`, `checkengine-pack.properties`). Their settings are still in the Mods list.

## Technical behaviour

**Default keys** (`defaultoptions/keybindings.txt`), applied only where a player has not changed the key:

| Action | Key | Action | Key |
|---|---|---|---|
| World map (Xaero) | M | Epic Fight battle mode | ` |
| Claim map (FTB Chunks) | F8 | Epic Fight lock on | T |
| New waypoint | F10 | Epic Fight dodge | C |
| Ultimine | Tab | ParCool dodge, breakfall, wall run | Left Alt |
| TaCZ aim | Middle mouse | TaCZ and Point Blank fire mode | J |
| TaCZ crawl | Z | Ars Nouveau spell book | Right Alt |

Inventory sorting and the shader keys are unbound. The minimap sits in the top right.

**Default video settings**: render distance 12, simulation distance 8, 120 fps limit, VSync on, shaders off.

**Connection**: login, disconnect, and read timeouts are 300 seconds (`connectivity.json`, and `-Dneoforge.readTimeout=300` in `user_jvm_args.txt`), because a first join to this pack is slow. Packet size limits are off.

**Version check**: Better Compatibility Checker (`bcc-common.toml`) reports the pack name `"Lead and Leylines"` and version `"0.3.9"` to the multiplayer server list so mismatched pack versions warn players.

**No effect on play**: `c2me.toml` (every key is "default"), `ferritecore-mixin.toml`, `badoptimizations.txt`, `modernfix-mixins.properties`, `alltheleaks.json`, `leaky.json`, `ftbqopt.snbt`, `justenoughthreads-client.toml`, `fml.toml`, `entity_model_features.json`, `wover/` and `bclib/` client files. They tune performance, memory reports, logging, and setup screens. `tooltipoverhaul/custom_frames.json` only draws item tooltip frames.

`global_packs.toml` is explained on the [datapacks page](datapacks.md).

## Needs a runtime test

- The dragon rule above: tame one, park it within 1,500 blocks of spawn, leave, and return.
- Whether airbase raids also target an airbase placed with the pack's deployable item.
- Boss and mob counts in the Nether under the cap of 45 with many Nether mods.

## Evidence

- All files listed by script. TOML values were read directly; Ice and Fire values were compared with `IafCommonConfig`.
- In Control: `addMaxSpawnDistCheck` measures from `getSharedSpawnPos`; `ForgeEventHandlers.onEntityJoinWorld` applies `onjoin` rules to every living non-player entity, including those with `loadedFromDisk()`.
- SKY ACES defaults: `F22Config` (`generateAirbase` defaults to true), `BaseRaid`.
