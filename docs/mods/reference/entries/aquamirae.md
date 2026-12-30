+++
path = "mods/aquamirae.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-28
gaps = []
+++

# Aquamirae

Turns `deep_frozen_ocean` and `deep_cold_ocean` into the Ice Maze: frozen pirate ships, outposts, underground shelters, blizzard events, the Shipbreaker, the Maze Mother, and the Ghost of Captain Cornelia. In this pack `aquamirae:abyssal_amethyst` is required for Act I/II progression recipes and quests.

## In this pack

- Build `aquamirae-neoforge-1.21.1-7.2.13.jar`, both sides, requires [Fragmentum](fragmentum-neoforge.md) and [GeckoLib](geckolib.md).
- **Config overrides**: `pack/config/obscuria/aquamirae-early.json` sets `"themed_main_menu": false` so Simple Menu controls the title screen background. All other settings in `.cache/mod-reference/server-config/obscuria/aquamirae-common.toml` are defaults: `difficulty = "BALANCED"`, `shell_horn_usage_mode = "ICE_MAZE"`, `shipbreaker_griefing = false`, `enable_shipbreaker_spawning = true`, `biome_spawner_mode = "OVERRIDE"`, `maze_mother_spawn_chance = 0.005`.
- **Pack recipes** (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):
  - `lead_leylines:keystone_2_verdant` (Keystone II) requires `aquamirae:abyssal_amethyst`.
  - `kubejs:fracture_seal_diamond` requires `aquamirae:abyssal_amethyst`.
- **Quests**: `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt` requires `aquamirae:abyssal_amethyst`.
- **Hardmode**: Captain Cornelia and Maze Mother are **not** exempt from [Armageddon](armageddon.md)'s Hardmode scaling (2.5x health, 2x damage).
- **No villager trades**: neither `VillagerTradesEvent` nor `WandererTradesEvent` appears in the jar.
- **Ice Maze spawn override**: because `biome_spawner_mode = "OVERRIDE"`, Aquamirae replaces natural spawns inside `deep_frozen_ocean` and `deep_cold_ocean` with its own spawn pool.
- **Static TSV stats are placeholders**: Aquamirae applies entity attributes from `aquamirae-common.toml` on spawn rather than using the default `health 20, damage 2` registered on entity types. Real stats are shown below.

### Problems found

1. **Stale Armageddon tier lock — no Aquamirae gear is actually locked.** `pack/kubejs/server_scripts/armageddon_gear_tags.js:30` adds `^aquamirae:three_bolt_(helmet|chestplate|leggings|boots)$` to `forge:emerald_armor`, but Aquamirae 7.2.13 has no `three_bolt_*` items (replaced by `salvager_*`, `terrible_*`, and `abyssal_*`). All Aquamirae weapons and armor bypass Armageddon's tier gates.
2. **`aquamirae:tempest_trident` is unobtainable in survival.** It has an ability set, tier, and item registration, but no recipe, loot table, or entity drop anywhere in 7.2.13.
3. **`aquamirae:shellback` evolution bug (`< 3.5` vs `> 3.5`).** Shellbacks have no natural spawn; you raise one by feeding a `aquamirae:scuttler` dropped `aquamirae:jellyfish_jelly` (`+0.25` scale each). However, `Scuttler.canEat` checks `getBaseScale() < 3.5` while `aiStep` checks `getBaseScale() > 3.5` (`Scuttler.java:159,305`), so any Scuttler that hits **exactly `3.5`** can never eat another jelly to evolve. Also, `Shellback.isFood` always returns `false` and `Shellback.mobInteract` has no taming code — it can be saddled/ridden directly once evolved.
4. **Ice Maze `OVERRIDE` spawner mode.** `biome_spawner_mode = "OVERRIDE"` wipes other mods' natural spawns inside `deep_frozen_ocean` and `deep_cold_ocean`.
5. **Unobtainable `frozen_chest` / `logbook` items.** `frozen_chest` is placed in structures (no mined drop), and `logbook` is generated in structures/events rather than loot tables.

## Bosses, raids and events

| Boss / event | ID | Effective stats (config) | Summon / trigger | Behavior and drops |
|---|---|---|---|---|
| Ghost of Captain Cornelia | `aquamirae:captain_cornelia` | 300 HP / 16 armor / 1 base AD / 0.75 kb res / +2 `depths_fury`, +2 `depths_resilience` | Blow `aquamirae:shell_horn` in the Ice Maze (dropped by `maze_captain`). Searches 12 blk, spawns 4 blk below surface after 3 s; 5 s cd | Switches dynamically between dual `terrible_blade`, dual `shatterblade`, `shatterspike`, dual `remnant_saber`, and her seasonal weapon (`jawbreaker` Dec 15–Jan 15; `tidepiercer` otherwise). Drops `frozen_key`, enchanted `salvager_helmet`, 6–10 `treasure_pouch`, 10% `music_disc_forsaken_drownage`, and **20% chance** (`dropEquipment`) for her seasonal weapon |
| Maze Mother | `aquamirae:maze_mother` | 100 HP / 5 AD / 10 armor / 64 move speed | Random encounter (`0.5%` chance) in Ice Maze | Drops `abyssal_amethyst`, `sharp_bones`, prismarine crystals |
| Shipbreaker event | `aquamirae:shipbreaker` (event) | Non-entity event (`shipbreaker_griefing = false`) | Random Ice Maze event (`30 s ± 10 s` cooldown) | Sweeps a path around the player; surviving triggers `SHIPBREAKER_SURVIVAL` and awards **`aquamirae:maelstrom_vestige`** directly |

## Creatures and NPCs

Stats below come from `aquamirae-common.toml` (not the static `20/2` TSV placeholders). Spawn weights/counts apply inside `deep_frozen_ocean` and `deep_cold_ocean`.

| Name | ID | Effective HP / AD / armor | Spawn weight (count) / location | Drops |
|---|---|---|---|---|
| Maw | `aquamirae:maw` | 18–22 / 4 / 0 | w 600 (2–4) | `fin`, `sharp_bones`, `ship_graveyard_echo`, `treasure_pouch`, slime ball |
| Anglerfish | `aquamirae:anglerfish` | 30–40 / 5 / 2–4 | w 10 (1) | `angler_fang`, `esca`, `fin`, `ship_graveyard_echo` |
| Spinefish | `aquamirae:spinefish` | 8–12 / 0 / 0 | w 100 (4–8) | `spinefish`, `ship_graveyard_echo`, bone meal |
| Scuttler | `aquamirae:scuttler` | 8–12 / 0 / 2–4 | w 100 (1–2) | Steals/eats dropped `aquamirae:jellyfish_jelly` (`+0.25` scale each) and evolves into `shellback` when scale `> 3.5` (bug if it hits exactly `3.5`). Drops `ship_graveyard_echo`, string |
| Abyssal Scyphoid | `aquamirae:abyssal_scyphoid` | 20 / 0 / 0 | w 50 (2–4) | `jellyfish_jelly`, `ship_graveyard_echo` |
| Eel | `aquamirae:eel` | 160–200 / 8 / 20 (100 kb res, immobile) | Placed in `pirate_shelter` | `dead_sea_scroll`, `fin`, `sharp_bones`, `spinefish`, `treasure_pouch` |
| Tortured Soul | `aquamirae:tortured_soul` | 30 / 7 / 4 | Placed in `pirate_shelter` | Structure guard |
| Golden Moth | `aquamirae:golden_moth` | 3–4 / 0 / 0 (flies) | `surface/arch`, `pirate_shelter` | Gold ingot/nugget. Right-click with `minecraft:glass_bottle` to collect `golden_moth_jar` |
| Shellback | `aquamirae:shellback` | 30–50 / 0 / 10–20 | Evolved from `scuttler` (no natural spawn) | Rideable multipart mount (up to 2 saddles, 4 hanging chests). No food/taming implemented |
| Projectiles | `aquamirae:{abyssal_shard,maze_rose,terrible_chakram}` | misc | `dreadwake` homing shards, `maze_rose` orbiting thorns, `terrible_chakram` throwable | None |

Note: `maze_captain`, `maze_pillager`, and `maze_vindicator` are Illager variants managed by Aquamirae's loot tables (`pirate_pouch`, `shell_horn`, `treasure_pouch`).

## Dimensions, biomes and structures

All structures generate exclusively in `minecraft:deep_cold_ocean` and `minecraft:deep_frozen_ocean`. The first three use `aquamirae:configurable_random_spread`, reading `aquamirae-common.toml`.

| Structure | ID | Spacing / separation | Contents and loot |
|---|---|---|---|
| Pirate Ship | `aquamirae:pirate_ship` | 35 / 10 (config) | Illager crew, `maze_captain` (`shell_horn`), `ship_1`, `ship_2` chests |
| Pirate Outpost | `aquamirae:pirate_outpost` | 18 / 10 (config) | Illager tower, `camp_barrel`, `maze_camp_chest` |
| Pirate Shelter | `aquamirae:pirate_shelter` | 30 / 20 (config) | Eel, Tortured Soul, Golden Moth, `frozen_chest` (unlocks with `frozen_key`) |
| Shipwreck | `aquamirae:shipwreck` | 12 / 2 | Shipwreck loot |
| Surface Arch & Spiral | `aquamirae:surface/{arch,spiral}` | 8 / 0 (shared set) | Golden Moth spawns |

`camp_barrel`, `maze_camp_chest`, and `ship_1` chests also roll [Simply More](simply-more.md) diamond/gold weapons.

## Items and gear

All Aquamirae weapons and armor carry `aquamirae:depths_fury` or `aquamirae:depths_resilience`, scaled by `difficulty = "BALANCED"`.

### Weapons

| Name | ID | Damage / speed / dur. | Ability set & real effect | Source |
|---|---|---|---|---|
| Dreadwake | `aquamirae:dreadwake` | +6 / -2.0 / 4400 (+50% fury) | `aquamirae:dreadwake`: kills grant Abyss Charges. T1: bonus dmg below 50% HP. T2: executes low-HP foes, spawning homing `abyssal_shard`s. T3: shards split on hit | Craft (`maelstrom_vestige`, `abyssal_amethyst`, `ship_graveyard_echo`, stick) |
| Jawbreaker | `aquamirae:jawbreaker` | +13 / -2.8 / 4400 (+80% fury, +33% reach) | `aquamirae:jawbreaker`: **edible hammer** (2 nut / 1.2 sat; eating consumes durability) | Captain Cornelia 20% drop (Dec 15–Jan 15) |
| Tidepiercer | `aquamirae:tidepiercer` | +13 / -2.8 / 4400 (+80% fury, +33% reach) | `aquamirae:tidepiercer`: bonus dmg underwater, scaling per block below sea level | Captain Cornelia 20% drop (Jan 16–Dec 14) |
| Tempest Trident | `aquamirae:tempest_trident` | +13 / -2.8 / 4400 (+80% fury, +33% reach) | `aquamirae:tempest_trident`: inflicts Superconductor; hits/lightning chain to nearby affected mobs | **Unobtainable in survival** (no recipe/drop) |
| Shatterblade | `aquamirae:shatterblade` | +6 / -2.6 / 2200 (+60% fury) | `aquamirae:shatterblade`: reduces target max HP per hit (stacks); bonus dmg at max stacks | Craft |
| Shatterspike | `aquamirae:shatterspike` | +13 / -3.2 / 1400 (+60% fury, +33% reach) | `aquamirae:shatterspike`: reduces target armor per hit (stacks); bonus dmg at max stacks | Craft |
| Terrible Blade | `aquamirae:terrible_blade` | +4 / -1.0 / 750 (+40% fury) | `aquamirae:terrible_blade`: inflicts Poison (6 s, amp 0); kills on poisoned mobs grant Regen II (6 s) | Craft |
| Terrible Cleaver | `aquamirae:terrible_cleaver` | +6 / -3.0 / 750 (+40% fury) | `aquamirae:terrible_cleaver`: +25–50% dmg vs Ice Maze mobs while injured; 50% crit chance for +50–100% dmg | Craft |
| Terrible Fang | `aquamirae:terrible_fang` | +5 / -2.0 / 750 (+40% fury) | `aquamirae:terrible_fang`: +15% dmg per empty heart (max +150%); doubled vs full-HP targets | Craft |
| Remnant Saber | `aquamirae:remnant_saber` | +4 / -2.0 / 250 (+20% fury) | `aquamirae:remnant_saber`: +10% dmg vs Ice Maze mobs, +0.1% permanently per Ice Maze kill (cap +200%) | Craft (`sharp_bones`) |
| Dagger of Greed | `aquamirae:dagger_of_greed` | +8 / -2.0 (+100% fury) | `aquamirae:dagger_of_greed`: chance to make villagers/pillagers drop emeralds; **chance to break instantly on hit** | `frozen_chest`, `ship_2` |
| Terrible Chakram | `aquamirae:terrible_chakram` | throwable | Craftable returning chakram (`angler_fang`) | Craft |
| Maze Rose | `aquamirae:maze_rose` | active | Summons orbiting `maze_rose` blades | Craft (`abyssal_amethyst`, `ship_graveyard_echo`) |

### Armor sets

| Name | ID | Armor / toughness / dur. / res. | Ability set & real effect | Source |
|---|---|---|---|---|
| Abyssal Armor | `aquamirae:abyssal_{heaume,tiara,brigandine,leggings,boots}` | 3/8/6/3 (20) / 2 / 550–800 / +20% res. (tiara +30%) | `aquamirae:abyssal_armor` (half: gaining a negative effect grants stacking Strength). Full w/ **Heaume** (`aquamirae:abyssal_armor`): attacks taunt nearby monsters. Full w/ **Tiara** (`aquamirae:abyssal_warlock_armor`): fatal damage defers death temporarily (reduced dmg & attack speed) | Smithing (`abyssal_upgrade_smithing_template` + `abyssal_amethyst`); Tiara crafted |
| Terrible Armor | `aquamirae:terrible_{helmet,chestplate,leggings,boots}` | 2/6/5/2 (15) / 0 / 330–480 / +15% res. | `aquamirae:terrible_armor` (half: attackers gain Poison). Full: taking damage in water grants Dolphin's Grace | Smithing (`terrible_upgrade_smithing_template` + `fin`) |
| Salvager Armor | `aquamirae:salvager_{helmet,suit,waders,boots}` | 3/5/3/1 (12) / 0 (helm 3) / 520–640 / +10% res. (helm +50%) | `aquamirae:salvager_armor`: full set supplies air underwater and prevents Ice Maze freezing. Swim/mine speed bonuses on suit/waders/boots | Helm dropped by Cornelia; rest crafted |

### Runes, pouches, tools, materials, food, and decor

| Group | ID | Purpose / source |
|---|---|---|
| Rune of the Storm | `aquamirae:rune_of_the_storm` | `frozen_chest`. Apply in a Smithing Table (`aquamirae:rune_smithing`): on weapons gives **1.4× damage** in cold biomes (`temp ≤ 0`); on armor gives **-10% damage taken per piece** in cold biomes |
| Boss / progression items | `aquamirae:{abyssal_amethyst,abyssal_upgrade_smithing_template,terrible_upgrade_smithing_template,dead_sea_scroll,echo_compass,frozen_key,maelstrom_vestige,shell_horn,ship_graveyard_echo,angler_fang,fin,sharp_bones}` | `echo_compass` locates Ice Maze structures; `shell_horn` summons Cornelia; `frozen_key` opens `frozen_chest`; `maelstrom_vestige` from Shipbreaker survival; `abyssal_amethyst` from Maze Mother / `treasure_pouch` (required by pack recipes) |
| Pouches & stashes | `aquamirae:{pirate_pouch,treasure_pouch,frozen_chest}` | Right-click pouches to roll `stashes/{pirate,treasure}_pouch`. `frozen_chest` is unlocked with `frozen_key` (consumed) |
| Lighting, plants & decor | `aquamirae:{golden_moth_jar,logbook,luminescent_bubble,luminescent_lamp,oxyhelium,wisteria_niveis,painting_anglerfish,painting_aurora,painting_oxyhelium,painting_tortured_soul}` | `golden_moth_jar` from bottling a Golden Moth; 4 collectible paintings in `frozen_chest`; `logbook` holds Ice Maze lore entries |
| Music discs & record | `aquamirae:{cracked_record,music_disc_forsaken_drownage,music_disc_horizon}` | `treasure_pouch`, Cornelia, `ship_2`, and [When Dungeons Arise](when-dungeons-arise.md) chests |
| Food | `aquamirae:{cooked_spinefish,esca,esca_skewer,jellyfish_jelly,poseidon_breakfast,sea_casserole,sea_stew,spinefish,void_squid}` | Nutrition / saturation: `poseidon_breakfast` 20/64, `void_squid` 20/80, `sea_stew` 12/28.8, `cooked_spinefish` 8/12.8, `esca_skewer` 8/19.2, `sea_casserole` 6/4.8, `spinefish` 3/0, `esca` 2/4.8, `jellyfish_jelly` 1/4 |
| Spawn eggs (11) | `aquamirae:{abyssal_scyphoid,anglerfish,captain_cornelia,eel,golden_moth,maw,maze_mother,scuttler,shellback,spinefish,tortured_soul}_spawn_egg` | Creative-only spawn eggs |

## Abilities and progression

- **Ability sets** (16 registered): covered in the weapon and armor tables above — `aquamirae:{abyssal_armor,abyssal_warlock_armor,dagger_of_greed,dreadwake,jawbreaker,remnant_saber,salvager_armor,shatterblade,shatterspike,tempest_trident,terrible_armor,terrible_blade,terrible_cleaver,terrible_fang,terrible_warlock_armor,tidepiercer}`.
- **Status effects** (7): `aquamirae:armor_shatter` (Shatterspike armor debuff), `aquamirae:health_shatter` (Shatterblade max-HP debuff), `aquamirae:crystallization` (Abyssal/crystal effect), `aquamirae:devouring_curse` (redirects non-starvation damage to `-2` food level; deals 2 starvation dmg/tick at 0 food), `aquamirae:fury_of_the_depths` (scales `depths_fury` damage), `aquamirae:resilience_of_the_depths` (scales `depths_resilience` mitigation), and `aquamirae:poison_immunity` (continuously strips `minecraft:poison`).

## Technical behaviour

- **Common mixins** (`aquamirae.mixins.json`): `MixinBiome`, `MixinEntity`, `MixinItemEntity`, `MixinItemStack`, `MixinJukeboxSongPlayer`, `MixinLecternBlock`, `MixinLevel`, `MixinLivingEntity`, `MixinMinecraftServer`, `MixinPlayer`, `MixinStructureTemplate`, `server.MixinServerLevel`, `server.MixinServerLevelEntityCallbacks`, `server.MixinServerPlayer`.
- **Client mixins**: `MixinClientLevel`, `MixinEntityRenderDispatcher`, `MixinFogRenderer`, `MixinGameRenderer`, `MixinItemRenderer`, `MixinLevelRenderer`, `MixinLogoRenderer`, `MixinMinecraft`, `MixinPillagerRenderer`, `MixinScreen`, `MixinTitleScreen` (disabled via `themed_main_menu: false`), `MixinVindicatorRenderer`.

## Integrations

| Mod | Connection |
|---|---|
| [Fragmentum](fragmentum-neoforge.md), [GeckoLib](geckolib.md) | Hard dependencies |
| [Aquamirae Nouveau](aquamirae-nouveau.md) | 12 Ars Nouveau glyph recipes consume Aquamirae drops/weapons |
| [Mana Sub Zero](mana-sub-zero.md) | 9 recipes reference Aquamirae items |
| [Simply More](simply-more.md), [When Dungeons Arise](when-dungeons-arise.md) | Cross-mod loot (`camp_barrel`, `maze_camp_chest`, `ship_1`, music discs & spinefish) |
| [Epic Fight](epic-fight-mod.md), [Tooltip Overhaul](tooltip-overhaul.md), [Easy NPC: Core](easy-npc-core.md) | Combat attributes, custom `ll_ns_aquamirae` frame, Doppler support |
| [Armageddon](armageddon.md) | Stale `three_bolt_*` tag leaves all gear unlocked; bosses scale in Hardmode |

## Needs a runtime test

- Confirm whether `aquamirae:biome_spawner_mode = "OVERRIDE"` wipes expected spawns from other ocean mods in `deep_frozen_ocean` / `deep_cold_ocean`.
- Confirm whether `aquamirae:terrible_warlock_armor` is actively bound to any item in 7.2.13 or is reserved/unused.

## Evidence

- Jar `aquamirae-neoforge-1.21.1-7.2.13.jar` (`sha1:9ecfe49fcdc9266d4e2d3c6a05b7374ebc5f6f45`), `.cache/mod-reference/server-config/obscuria/aquamirae-common.toml`, `pack/config/obscuria/aquamirae-early.json`.
- Code: `CaptainCorneliaBoss.java:321-383`, `AquamiraeHelper.java:47-52`, `ShipbreakerEvent.java:220-226`, `GoldenMoth.java:98-107`, `Scuttler.java:159,278-305`, `Shellback.java:190-218,312-314`, `FrozenChestBlock.java:57-64`, `RuneSmithingRecipe.java`, `AquamiraeCombatRules.java:55-95`, `DevouringCurseEffect.java`, `PoisonImmunityEffect.java`, `IceMazePatcher.java:33`.
- Pack overrides: `pack/kubejs/server_scripts/armageddon_gear_tags.js:30`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:391,489`, `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt:125`, runtime `recipes.json`, `loot.json`, `structure_sets.json`.
