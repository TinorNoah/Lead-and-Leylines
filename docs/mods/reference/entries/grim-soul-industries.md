+++
path = "mods/grim-soul-industries.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Grim Soul Industries

Grim Soul Industries (`grimsoul`, `grimsoul-2.1.28.jar`, `both` sides, All Rights Reserved, author `xTri6`) adds end-to-end mob farming machinery: the Reaper Block, Mob Fan, XP Tank, Essence Spawner, Reaper Generator, Energy Cell, Soul Forge, upgrade cards, and Virtualization/Simulation Chamber (`32` items, `66` data files, `177` asset files, `335` lang keys including `127` tooltip/description/message/advancement keys, `89` decompiled source files).

## In this pack

- **Build:** `grimsoul-2.1.28.jar` (`sha1:a73ffec35e45f65550e4c71425eba55c7c386ffd`, CurseForge `1723025` / file `9352463`, `side = "both"`, `pack/mods/grim-soul-industries.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "grimsoul"`, `version = "2.1.28"`, `2`-line `META-INF/accesstransformer.cfg`, `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.1.0,)`, `BOTH`) and `minecraft` (`[1.21.1]`, `BOTH`).
- **Pack override (`pack/config/grimsoul-common.toml`):**
  - `[guide]`: `giveOnFirstJoin = false` (suppresses login guidebook per `docs/mods/configs.md:13`).
  - `[reaper]`: `baseInterval = 30`, `minInterval = 12`, `baseDamage = 4.0`, `damagePerCard = 2.0`, `collectInterval = 10`, `killNamedMobs = false`, `killTamedPets = false`.
  - `[fan]`: `baseRange = 4`, `rangePerCard = 2`, `pushForce = 0.3`, `maxSpeed = 1.5`.
  - `[xpTank]`: `capacity = 1000000`, `baseRadius = 3`, `radiusPerCard = 2`.
  - `[spawner]`: `baseInterval = 300`, `minInterval = 40`, `baseRadius = 4`, `entityCap = 30`, `playerRange = 16`, `requirePower = true`, `energyCapacity = 100000`, `energyPerSpawn = 2000`, `energyPerMob = 400`.
  - `[generator]`: `capacity = 1000000`, `maxOutputPerSide = 10000`, `fuelMultiplier = 1.0`.
  - `[energyCell]`: `capacity = 10000000`, `maxTransfer = 50000`.
  - `[dataCore]`: `dataPerTier = [25, 150, 600, 2500]`, `successChance = [10, 40, 65, 85, 100]`, `allowBosses = false`.
  - `[simulation]`: `energyCapacity = 1000000`, `baseInterval = 120`, `minInterval = 6`, `baseCost = 10000`, `maxEfficiency = 0.75`, `dataPerRun = 2`.
  - `[compat]`: `apotheosisGearChance = 0.05`.
  - `[soulForge]`: `energyCapacity = 200000`, `maxInputPerTick = 10000`, `eggEnabled = true` (`60000` FE / `200` t), `bossEnabled = true` (`300000` FE / `1200` t), `soulboundEnabled = true` (`20000` FE / `100` t).

### Problems found

- **Doc drift (`docs/mods/content.md:45`):** Still lists `grimsoul-2.1.27.jar`; the pack installs `2.1.28`.

## Resources, machines and logistics

### Mob-farming machines (10)

| Name | ID | Notes |
|---|---|---|
| Reaper Energy Cell | `grimsoul:energy_cell` | Obtain: recipe crafting_shaped×1 [grimsoul:energy_cell]; mined grimsoul:energy_cell |
| Reaper Spawner | `grimsoul:essence_spawner` | Obtain: recipe crafting_shaped×1 [grimsoul:essence_spawner]; mined grimsoul:essence_spawner |
| Reaper Fan | `grimsoul:mob_fan` | Obtain: recipe crafting_shaped×1 [grimsoul:mob_fan]; mined grimsoul:mob_fan |
| Reaper Output Crate | `grimsoul:output_crate` | Obtain: recipe crafting_shaped×1 [grimsoul:output_crate]; mined grimsoul:output_crate |
| Reaper Block | `grimsoul:reaper_block` | Obtain: recipe crafting_shaped×1 [grimsoul:reaper_block]; mined grimsoul:reaper_block |
| Reaper Generator | `grimsoul:reaper_generator` | Obtain: recipe crafting_shaped×1 [grimsoul:reaper_generator]; mined grimsoul:reaper_generator; Used in: 1: grimsoul:simulation_chamber |
| Reaper Virtualization Chamber | `grimsoul:simulation_chamber` | Obtain: recipe crafting_shaped×1 [grimsoul:simulation_chamber]; mined grimsoul:simulation_chamber |
| Soul Forge | `grimsoul:soul_forge` | Obtain: recipe crafting_shaped×1 [grimsoul:soul_forge] |
| Soul Forge Casing | `grimsoul:soul_forge_casing` | Obtain: recipe crafting_shaped×1 [grimsoul:soul_forge_casing]; Used in: 1: grimsoul:soul_forge |
| Reaper XP Tank | `grimsoul:xp_tank` | Obtain: recipe crafting_shaped×1 [grimsoul:xp_tank]; mined grimsoul:xp_tank |

## Items and gear

### Upgrade cards, cores, and tools (22)

| Name | ID | Notes |
|---|---|---|
| Beheading Card | `grimsoul:beheading_card` | Obtain: recipe crafting_shaped×1 [grimsoul:beheading_card] |
| Boss Core Card | `grimsoul:boss_core_card` | Registered in pack data. |
| Count Card | `grimsoul:count_card` | Obtain: recipe crafting_shaped×1 [grimsoul:count_card] |
| Damage Card | `grimsoul:damage_card` | Obtain: recipe crafting_shaped×1 [grimsoul:damage_card] |
| Reaper Soul Card | `grimsoul:data_core` | Obtain: recipe crafting_shaped×1 [grimsoul:data_core]; Used in: 1: grimsoul:simulation_chamber |
| Efficiency Card | `grimsoul:efficiency_card` | Obtain: recipe crafting_shaped×1 [grimsoul:efficiency_card] |
| Fire Aspect Card | `grimsoul:fire_aspect_card` | Obtain: recipe crafting_shaped×1 [grimsoul:fire_aspect_card] |
| Grim Soul Codex | `grimsoul:guide_book` | Obtain: recipe crafting_shapeless×1 [grimsoul:guide_book] |
| Harvest Card | `grimsoul:harvest_card` | Obtain: recipe crafting_shaped×1 [grimsoul:harvest_card] |
| Ignore Light Card | `grimsoul:ignore_light_card` | Obtain: recipe crafting_shaped×1 [grimsoul:ignore_light_card] |
| Ignore Spawn Conditions Card | `grimsoul:ignore_spawn_conditions_card` | Obtain: recipe crafting_shaped×1 [grimsoul:ignore_spawn_conditions_card] |
| Looting Card | `grimsoul:looting_card` | Obtain: recipe crafting_shaped×1 [grimsoul:looting_card] |
| No AI Card | `grimsoul:no_ai_card` | Obtain: recipe crafting_shaped×1 [grimsoul:no_ai_card] |
| No Player Needed Card | `grimsoul:no_player_needed_card` | Obtain: recipe crafting_shaped×1 [grimsoul:no_player_needed_card] |
| Player Kill Card | `grimsoul:player_kill_card` | Obtain: recipe crafting_shaped×1 [grimsoul:player_kill_card] |
| Range Card | `grimsoul:range_card` | Obtain: recipe crafting_shaped×1 [grimsoul:range_card] |
| Reaper's Lantern | `grimsoul:reapers_lantern` | Obtain: recipe crafting_shaped×1 [grimsoul:reapers_lantern]; Used in: 2: grimpipes:soul_link_from_grim_soul, grimsoul:essence_spawner |
| Settings Card | `grimsoul:settings_card` | Obtain: recipe crafting_shaped×1 [grimsoul:settings_card] |
| Soul Steel | `grimsoul:soul_steel` | Obtain: recipe crafting_shapeless×1 [grimsoul:soul_steel]; Used in: 1: grimsoul:soul_forge_casing |
| Speed Card | `grimsoul:speed_card` | Obtain: recipe crafting_shaped×1 [grimsoul:speed_card]; Used in: 1: grimpipes:soulforged_upgrade_from_grim_soul |
| Storage Card | `grimsoul:storage_card` | Obtain: recipe crafting_shaped×1 [grimsoul:storage_card] |
| Void Card | `grimsoul:void_card` | Obtain: recipe crafting_shaped×1 [grimsoul:void_card] |

## Technical behaviour

- Built for the Nine Craft modpack; keeps named mobs and tamed pets safe from the Reaper Block (`killNamedMobs = false`, `killTamedPets = false`) and disables boss capture in Data Cores (`allowBosses = false`).
- Supports datapack extensions to `data/grimsoul/data_maps/item/generator_fuel.json` for modded mob drops.

## Integrations

- **[Apotheosis](apotheosis.md):** `compat.apotheosisGearChance = 0.05`.

## Evidence

- `pack/mods/grim-soul-industries.pw.toml` (`grimsoul-2.1.28.jar`, sha1 `a73ffec35e45f65550e4c71425eba55c7c386ffd`, CurseForge `1723025` / `9352463`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack/config/grimsoul-common.toml`, and `docs/mods/reference/data/grim-soul-industries.tsv` (`32` rows).
