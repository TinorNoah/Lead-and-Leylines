+++
path = "mods/integrated-superheroes.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Integrated Superheroes

Integrated Superheroes (`integrated_superheroes`, `integrated_superheroes-neoforge-1.4.9-1.21.1.jar`, `both` sides) is a massive crossover integration and content layer uniting `marvel`, `marvellegacy`, `infinity_gauntlet`, and `anthology`/`thematic`. It adds The Void dimension (`integrated_superheroes:the_void`) with Pruning events and the Wither Storm, hero/villain Variant mobs, Infinity Gauntlet stone abilities and snaps, a Marvel villain boss overhaul, cross-mod recipe/material cleanup, and the **Storm Command Block**. It registers 55 TSV IDs: 1 biome (`the_void`), 1 dimension (`the_void`), 2 mob effects (`jammed`, `soul_severed`), 3 entities (`swarm_squirrel`, `variant`, `witherstorm`), 5 `entity-other` helpers, and 43 items.

Required dependencies: `anthology`, `geckolib`, `infinity_gauntlet`, `marvel`, `marvellegacy`. Bundled JarJar library: `mixinsquared-neoforge-0.3.3.jar`.

## In this pack

- **No pack overrides or KubeJS scripts:** Runs with default configs and **no** dimension lock on `integrated_superheroes:the_void` in `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`.
- **Survival Command Block exploit hazard (`.cache/mod-reference/server-config/integrated_superheroes-storm-command-block.toml`):** `stormCommandBlock.enabled = true`, `allowSurvivalEditing = true`, `permissionLevel = 2`, `ownerOnly = false`, `blockedCommands = ["gamemode", "defaultgamemode", "loot"]`, `blockedText = ["command_block", "storm_command_block", "run_command", "creative", "debug", "loot_table", "pools", "set_contents"]`.
- **The Void dimension & Wither Storm (`.cache/mod-reference/server-config/integrated_superheroes-void-world.toml` + `integrated_superheroes-void.toml`):**
  - `storm`: `enabled = true`, `startStage = 3`, `spawnDistance = 160`, `closestDistance = 48`, `blocksPerTick = 24`, `respawnMinutes = 60`, `commandBlockDrops = [0, 0, 1, 2, 4]`, `stageDamage = [1.0, 1.5, 2.25, 3.0, 4.0]`.
  - `pruning`: `enabled = true`, `intervalSeconds = [150, 120, 100, 80, 65, 50]`, `shockwaveDamage = 8.0`, `shockwaveRadius = 8`.
  - `variants`: `enabled = true`, `spawnChance = 0.6`, `maxLoadedVariants = 24`, `maxVariantsNearPlayer = 7`, `tierLocks = false`, `fullPower = true`, `neutralHeroes = true`, `fightEachOther = true`, `tearChance = 0.85`, `nexusChance = 0.0015`.
- **Marvel villain boss overhaul (`.cache/mod-reference/server-config/integrated_superheroes-villains.toml`):** `healthPerExtraPlayer = 0.6`, `leashRadius = 18.0`; `zemo` (`400.0` HP, `12.0` armor, `30.0` perHitCap, `8.0` dpsCap); `winter_soldier` (`500.0` HP, `12.0` armor, `35.0` perHitCap, `9.0` dpsCap, `redBookAllySeconds = 300`); `red_skull` (`600.0` HP, `14.0` armor, `40.0` perHitCap, `9.0` dpsCap, `tesseractChargeMultiplier = 3.5`); `hydra.armWithGuns = true`, `reinforcementsPerAlarm = 6`, `hailHydra = true`.
- **Infinity Gauntlet abilities (`.cache/mod-reference/server-config/integrated_superheroes-gauntlet.toml`):** All 28 abilities enabled across Power, Space, Reality, Soul, Time, Mind, and Snap (`lifeHalvingSnap`, `selectiveSnap`, `restoreSnap`, `banish`, `dimensionalRift`, `transmute`, `chronostasis`, `rewind`, `command`, `moonToss`, etc.).
- **Cross-mod cleanup (`.cache/mod-reference/server-config/integrated_superheroes-cleanup.toml`):** Enables removal/hiding of duplicate items and recipes across Marvel, Marvel Legacy, Infinity Gauntlet, and Thematic (`infinityGauntletDuplicates`, `uruMaterials`, `titanium`, `palladium`, `protoAdamantium`, `hydraBricks`, `legacyMerge`, `hideSuitAbilityItems`, `thematicMerges`, `thematicBloat`, `hideUncraftableSuits`, `disableCostumeRecipes` all `true`).
- **Empty `obtain` items (13 in TSV):** `storm_command_block` (dropped by `witherstorm`), `mind_stone` (`ThematicVillains`), `soul_stone` (`SoulRitualManager`), 2 spawn eggs (`variant_spawn_egg`, `witherstorm_spawn_egg`), and 8 crossover/variant drops (`alien_blood`, `black_adam_scarab`, `bleeding_kyber_crystal`, `doombot_circuitry`, `imperial_durasteel`, `kryptonian_blood`, `latverian_sigil`, `martian_blood`).

### Problems found

- **Critical survival command execution hazard:** `StormCommandFilter.java` only rejects commands > `100` characters, substrings in `blockedText`, and root/`execute` matches of `["gamemode", "defaultgamemode", "loot"]`. With `allowSurvivalEditing = true`, `permissionLevel = 2`, and `ownerOnly = false`, any survival player who obtains a dropped `storm_command_block` can execute `/give`, `/kill`, `/tp`, `/summon`, `/advancement`, `/fill`, `/effect`, or `/attribute` once per block (bypassing all pack progression and dimension locks).
- **Unlisted dimension:** `integrated_superheroes:the_void` is not listed in `dimension_locks_and_collisions.js`.
- **Massive mixin footprint:** `integrated_superheroes.mixins.json` registers **146 common + 78 client** mixins (`JAVA_21`). (The dossier file truncated both lists at 60 entries.)
- **Global cross-mod recipe/item hiding:** `integrated_superheroes-cleanup.toml` silently disables/hides materials and recipes belonging to `marvel`, `marvellegacy`, `infinity_gauntlet`, and `anthology`/`thematic`.

## Technical behaviour

- **Mixins (`integrated_superheroes.mixins.json`, `JAVA_21`):** 146 common mixins and 78 client mixins (patching `marvel`, `marvellegacy`, `infinity_gauntlet`, `thematic`/`anthology`, JEI/EMI, Ice and Fire Gorgon suit, Alex's Caves/Antarchy soft hooks, Viltrumite flight/grab, Iron Man suits, and Infinity Gauntlet time-stop/mind-infection/slotting).
- **Global Loot Modifiers (2):** `cleanup` and `x_genes` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).
- **Data payload:** Ships `1,977` files under `integrated_superheroes/`, `807` under `thematic/`, `5` under `marvel/`, and `5` under `minecraft/`.

## Bosses, raids and events

| Name | ID | Notes |
| --- | --- | --- |
| Wither Storm | `integrated_superheroes:witherstorm` | Spawns in `the_void` (`startStage = 3`, `blocksPerTick = 24`, `respawnMinutes = 60`, `stageDamage = [1.0..4.0]`); drops `storm_command_block` (`[0, 0, 1, 2, 4]` by stage). |
| Hero/Villain Variant | `integrated_superheroes:variant` | Spawns in `the_void` (`maxLoadedVariants = 24`, `fullPower = true`, `tierLocks = false`, `tearChance = 0.85`). |

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Dimension | `integrated_superheroes:the_void` | Noise-generated Void dimension (`fixed_time = 8000`, `has_skylight = true`, `ambient_light = 0.45`, `monster_spawn_light_level = 15`) hosting Pruning events, Variants, and the Wither Storm. Not locked in `dimension_locks_and_collisions.js`. |
| Biome | `integrated_superheroes:the_void` | Fixed biome for `integrated_superheroes:the_void`. |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Living entity | `integrated_superheroes:swarm_squirrel` | Summonable swarm entity. |
| Projectiles & helpers (`entity-other`) | `integrated_superheroes:{fantastic_seat,kinetic_charge,marvel_portal,pruned_chunk,suit_missile}` | `fantastic_seat`, `kinetic_charge`, `marvel_portal`, `pruned_chunk`, `suit_missile`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `integrated_superheroes:{jammed,soul_severed}` | `jammed` and `soul_severed`. |

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Alien Blood | `integrated_superheroes:alien_blood` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Scarab of Black Adam | `integrated_superheroes:black_adam_scarab` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Bleeding Kyber Crystal | `integrated_superheroes:bleeding_kyber_crystal` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Doombot Circuitry | `integrated_superheroes:doombot_circuitry` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Imperial Durasteel | `integrated_superheroes:imperial_durasteel` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Infinity Gauntlet | `integrated_superheroes:infinity_gauntlet` | Obtain: recipe smithing_transform×1 [integrated_superheroes:infinity_gauntlet] |
| Kryptonian Blood | `integrated_superheroes:kryptonian_blood` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Latverian Sigil | `integrated_superheroes:latverian_sigil` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Martian Blood | `integrated_superheroes:martian_blood` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Mind Stone | `integrated_superheroes:mind_stone` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Nano Gauntlet | `integrated_superheroes:nano_gauntlet` | Obtain: recipe crafting_shaped×1 [integrated_superheroes:nano_gauntlet] |
| Power Stone | `integrated_superheroes:power_stone` | Obtain: recipe stonecutting×1 [integrated_superheroes:infinity_stone/power_stone_from_orb_block] |
| Reality Stone | `integrated_superheroes:reality_stone` | Obtain: recipe stonecutting×1 [integrated_superheroes:infinity_stone/reality_stone_from_reality_bl |
| Soul Stone | `integrated_superheroes:soul_stone` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Space Stone | `integrated_superheroes:space_stone` | Obtain: recipe crafting_shapeless×1, stonecutting×1 [integrated_superheroes:infinity_stone/space_s |
| Storm Command Block | `integrated_superheroes:storm_command_block` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Rogue Serum | `integrated_superheroes:syringe_absorption_anna_marie` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_absorption_anna_marie] |
| Captain Marvel Serum | `integrated_superheroes:syringe_binary_carol_danvers` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_binary_carol_danvers] |
| Scarlet Witch Serum | `integrated_superheroes:syringe_chaos_magic_wanda_maximoff` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_chaos_magic_wanda_maximoff] |
| Iceman Serum | `integrated_superheroes:syringe_cryokinesis_bobby_drake` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_cryokinesis_bobby_drake] |
| Mr. Fantastic Serum | `integrated_superheroes:syringe_elasticity_reed_richards` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_elasticity_reed_richards] |
| Human Torch Serum | `integrated_superheroes:syringe_flame_on_johnny_storm` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_flame_on_johnny_storm] |
| Hulk Serum | `integrated_superheroes:syringe_gamma_mutation_bruce_banner` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_gamma_mutation_bruce_banner_wi |
| Black Panther Serum | `integrated_superheroes:syringe_heart_shaped_herb_tchalla` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_heart_shaped_herb_tchalla] |
| Invisible Woman Serum | `integrated_superheroes:syringe_invisibility_sue_storm` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_invisibility_sue_storm] |
| Gambit Serum | `integrated_superheroes:syringe_kinetic_charge_remy_lebeau` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_kinetic_charge_remy_lebeau] |
| Cyclops Serum | `integrated_superheroes:syringe_optic_blasts_scott_summers` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_optic_blasts_scott_summers] |
| Colossus Serum | `integrated_superheroes:syringe_organic_steel_piotr_rasputin` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_organic_steel_piotr_rasputin] |
| Kitty Pryde Serum | `integrated_superheroes:syringe_phasing_kitty_pryde` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_phasing_kitty_pryde] |
| Jubilee Serum | `integrated_superheroes:syringe_pyrotechnics_jubilation_lee` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_pyrotechnics_jubilation_lee] |
| Daredevil Serum | `integrated_superheroes:syringe_radar_sense_matt_murdock` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_radar_sense_matt_murdock_witho |
| The Thing Serum | `integrated_superheroes:syringe_rock_hide_ben_grimm` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_rock_hide_ben_grimm] |
| Squirrel Girl Serum | `integrated_superheroes:syringe_squirrel_powers_doreen_green` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_squirrel_powers_doreen_green_w |
| Captain America Serum | `integrated_superheroes:syringe_super_soldier_steve_rogers` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_super_soldier_steve_rogers] |
| Quicksilver Serum | `integrated_superheroes:syringe_super_speed_pietro_maximoff` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_super_speed_pietro_maximoff] |
| Jean Grey Serum | `integrated_superheroes:syringe_telekinesis_jean_grey` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_telekinesis_jean_grey] |
| Professor X Serum | `integrated_superheroes:syringe_telepathy_charles_xavier` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_telepathy_charles_xavier] |
| Nightcrawler Serum | `integrated_superheroes:syringe_teleportation_kurt_wagner` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_teleportation_kurt_wagner] |
| Deadpool Serum | `integrated_superheroes:syringe_weapon_x_wade_wilson` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_weapon_x_wade_wilson] |
| Storm Serum | `integrated_superheroes:syringe_weather_manipulation_ororo_munroe` | Obtain: recipe crafting_shapeless×1 [integrated_superheroes:syringe_weather_manipulation_ororo_mun |
| Time Stone | `integrated_superheroes:time_stone` | Obtain: recipe stonecutting×1 [integrated_superheroes:infinity_stone/time_stone_from_eye_of_agamot |
| Variant Spawn Egg | `integrated_superheroes:variant_spawn_egg` | Code/drop/ritual item (no static recipe/loot table in TSV). |
| Witherstorm Spawn Egg | `integrated_superheroes:witherstorm_spawn_egg` | Code/drop/ritual item (no static recipe/loot table in TSV). |

## Integrations

- **Required dependencies:** [anthology](anthology.md), [geckolib](geckolib.md), [infinity-gauntlet-core](infinity-gauntlet-core.md), [marvel-superheroes](marvel-superheroes.md), [marvel-legacy](marvel-legacy.md).

## Needs a runtime test

- **Urgent:** Confirm whether `stormCommandBlock.allowSurvivalEditing = true` should be turned off (or `enabled = false`) for multiplayer/progression integrity.
- Confirm whether `integrated_superheroes:the_void` should be gated in `dimension_locks_and_collisions.js`.
- Check all 146 common + 78 client mixins for conflicts with other combat/rendering mods (`epic-fight`, `iris`, `sodium`).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/integrated-superheroes/main/com/craisinlord/integrated_superheroes/`: `boss/command/StormCommandFilter.java`, `boss/command/StormCommandBlockConfig.java`, `boss/command/StormCommandBlocks.java:75-82`, `boss/command/StormCommandBlockEntity.java:281`, `voidworld/VoidWorld.java:29-35`, `gauntlet/SoulRitualManager.java`.
- Jar metadata & data: `integrated_superheroes-neoforge-1.4.9-1.21.1.jar` (`integrated_superheroes.mixins.json` — 146 common, 78 client; `data/integrated_superheroes/dimension/the_void.json`; 2 GLM files).
- Configs: `.cache/mod-reference/server-config/integrated_superheroes-{storm-command-block,void-world,void,villains,gauntlet,cleanup}.toml`.
- Runtime data: `docs/mods/reference/data/integrated-superheroes.tsv` (55 rows).
