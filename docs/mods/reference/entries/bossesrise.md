+++
path = "mods/bossesrise.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-28
gaps = []
+++

# Bosses' Rise

Adds five Souls-like world bosses, their five structures, guard mobs, boss-drop weapons and armor, a dodge roll mechanic, and decorative dungeon/ship blocks. Its boss drops feed 19 [Resonant Arcana](resonant-arcana.md) scroll recipes.

## In this pack

- Build `block_factorys_bosses-2.1.2-neo-1.21.1.jar`, both sides, requires [GeckoLib](geckolib.md). Nothing under `pack/` overrides it directly, and there are no quests for it.
- Runtime server config (`.cache/mod-reference/server-config/block_factorys_bosses-server.toml`) uses defaults and **overrides the entities' base stats on spawn** (table below shows both the runtime config value and the static TSV base).
- **Dodge roll is enabled**: 2 default charges, 40 ticks (2 s) base cooldown + 20 ticks (1 s) per extra charge above 1.
- **No villager trades**: neither `VillagerTradesEvent` nor `WandererTradesEvent` appears in the jar.
- **Structure spacing**: [Structurify](structurify.md) doubles spacing and separation across the pack, reflected in the runtime values below.
- **Hardmode**: Bosses' Rise bosses are **not** exempt from [Armageddon](armageddon.md)'s Hardmode scaling after the Bringer of Doom's second form dies (2.5x health, 2x damage).
- **Creative / dev / internal items**: `achievement_icons` (advancement display icon), `loot_table_stick`, `loot_table_stick_dragon`, `loot_table_stick_rare`, `tp_stick`, `placeholder` (projectile item, auto-removed from inventories by `PlaceholderItemInInventoryTickProcedure`), `boss_spawner`, `kraken_spawner`, `anchor`, `big_cage_item`, `big_cage_skelly_item`, `cage_item`, `cage_skelly_item`, `crate`, `kraken_cannon_item`, and 14 spawn eggs. `dragon_shank` has no loot table — see the Easter egg under Bosses.

### Problems found

1. **Some GeckoLib geometry files fail to load on the client.** As recorded in `docs/mods/known-client-asset-issues.md`, `block_factorys_bosses` ships `.geo.json` files newer than GeckoLib 4.9.3 supports (`Unsupported geometry json version for model`). Affected models do not render.
2. **All Bosses' Rise weapons and armor bypass Armageddon tier locks.** `pack/kubejs/server_scripts/armageddon_gear_tags.js` lists no `block_factorys_bosses` items, so players can equip `knight_sword` (+13 dmg), `pirate_saber` (+11 dmg), `large_sword` (+11 dmg), `kraken_trident` (+9 dmg, crafted with Loyalty I), `dragon_bones_*` armor, and `knight_*` armor before defeating the corresponding Armageddon Keepers.
3. **Global `JigsawStructure` range override.** `PlacementBypassMixin` changes the hardcoded `128` max distance constant in `JigsawStructure` (`lambda$static$10` and `verifyRange`) to `2048` for every mod in the pack, not just Bosses' Rise.
4. **Dragon Bones Boots only ignite other players.** `DragonArmorEvents.handleDragonBonesBoots` explodes with `ExplosionInteraction.NONE` when landing with `fallDistance >= 3` and downward momentum `>= 0.5`, setting other nearby players on fire (`250` ticks), not hostile mobs.
5. **`Dragon Damage` config value is never read.** `ServerConfiguration.DRAGON_ATK` (`15.0`) is declared in `ServerConfiguration.java:22` but never applied in `InfernalDragonEntity`, so Ashlord keeps its static `14` attack damage.
6. **Dragon Tower protection ends on spawn, not defeat.** `StructureDestructionEvents.isTowerDefeated` only checks whether a `BOSS_SPAWNER` POI exists inside the tower's bounding box; walking within 8 blocks destroys the spawner and removes block protection immediately before Ashlord is killed.

## Bosses, raids and events

Each boss applies `ServerConfiguration` health, armor, and attack damage on spawn (`YetiEntity`, `KrakenEntity`, `InfernalDragonEntity`, `UnderworldKnightEntity`, `SandwormEntity`). The **Effective** column shows the runtime config values this pack actually uses; the **Static base** column is the entity attribute before config override.

| Boss | ID | Effective HP / dmg / armor | Static base | Where / trigger | Notable drops and mechanics |
|---|---|---|---|---|---|
| Sirok, The Sandworm | `block_factorys_bosses:sandworm` | 200 / 10 / 20 | 150 / 10 / 20 | Placed in `sandworm_nest` | Drops `sandworm_gauntlet`. Uses `sand_column`, `poison_area`, `poison_spit_pr` |
| Skor, The Yeti | `block_factorys_bosses:yeti` | 250 / 18 / 5 | 250 / 18 / 2 | Placed in `yeti_hideout` (`yeti_arena`) | Drops `ice_gauntlet`. Uses `glacial_shove`, `ice_spike`, `ice_spike_cluster`, `ice_spike_pr` |
| Ashlord, The Infernal Dragon | `block_factorys_bosses:infernal_dragon` | 250 / 14 / 25 | 250 / 14 / 15 | Spawned by `boss_spawner` inside `dragon_tower` (player within 8 blk) | Dragon Tower blocks are protected from breaking, placing, and explosions until the `boss_spawner` triggers and is removed. `DRAGON_ATK` config is unused. Drops `dragon_bone`, `dragon_skull`. Uses `blazing_fire_ball`, `fire_area` |
| Helvar, the Underworld Knight | `block_factorys_bosses:underworld_knight` | 280 / 13 / 10 | 250 / 15 / 0 | Placed in `underworld_arena` | Drops `knight_sword`. Uses `rift`, `rift_projectile`, `big_rift_projectile`, `knight_mark`, `soul_shockwave`, `sword_wave` |
| Nerakyss, The Kraken | `block_factorys_bosses:kraken` | 500 / 10 / 20 | 500 / 10 / 20 | Spawned by `kraken_spawner` in `kraken_ship` after clearing its spawned pirates (`PIRATE_DEATH_RANGE = 64`), forcing a thunderstorm | Summons `kraken_tentacle` (50 HP) and `ghost_tentacle` (20 HP). Drops `kraken_tooth` |

- **Hidden Ender Dragon Easter egg** (`BossCancelDie2Procedure.java`): killing the vanilla Ender Dragon with `block_factorys_bosses:knight_sword` drops **12× `block_factorys_bosses:dragon_shank`** (nutrition 20, saturation 60).
- **Vanilla boss bars**: `EndDragonFightMixin`, `WitherBossMixin`, and `WardenMixin` register those vanilla bosses into `BossHandling.TRACKED_BOSSES`, sending custom boss-bar packets via `ServerBossEventMixin`.

## Creatures and NPCs

| Name | ID | Health / damage / armor | Where / role | Drops |
|---|---|---|---|---|
| Ashlord Guard | `block_factorys_bosses:dragon_guard_sword` | 20 / 7 / 8 | `dragon_tower` melee guard | `ancient_trial_key`, bone, charcoal, iron nugget, rotten flesh |
| Flaming Ashlord Guard | `block_factorys_bosses:flaming_skeleton_guard_sword` | 30 / 9 / 4 | `dragon_tower` fire melee guard | `ancient_trial_key`, bone, gold/iron nuggets |
| Flaming Ashlord Shooter | `block_factorys_bosses:flaming_skeleton_guard_fireball` | 20 / 4 / 0 | `dragon_tower` ranged guard | `ancient_trial_key`, bone, charcoal, fire charge, gunpowder, iron nugget |
| Wither Knight | `block_factorys_bosses:soul_knight_wither_skeleton` | 30 / 8 / 6 | `underworld_arena` (spawners + trial spawners) | `ancient_trial_key`, `underworld_arena_key`, wither skull, iron, coal, bone |
| Soul Skeleton | `block_factorys_bosses:soul_skeleton` | 20 / 6 / 4 | `underworld_arena` (spawners + trial spawners) | `ancient_trial_key`, `underworld_arena_key`, bone, iron nugget |
| Pirate Captain | `block_factorys_bosses:pirate_captain` | 40 / 10 / 6 | Spawned by `kraken_spawner` | `pirate_saber`, bone, gold/iron ingots |
| Pirate Rook | `block_factorys_bosses:pirate_rook` | 20 / 5 / 6 | Spawned by `kraken_spawner` | `pirate_saber`, bone, gold/iron nuggets |
| Crossbow Pirate | `block_factorys_bosses:crossbow_pirate` | 15 / 9 / 2 | Spawned by `kraken_spawner` | Crossbow, bone, gold/iron nuggets |
| Pile Of Bones | `block_factorys_bosses:pile_of_bones` | 10 / 3 / 0 | Placed in `dragon_tower`, `underworld_arena` | Decorative/ambush skeleton |
| Kraken Tentacle | `block_factorys_bosses:kraken_tentacle` | 50 / 10 / 20 | Summoned by Nerakyss | None |
| Ghost Tentacle | `block_factorys_bosses:ghost_tentacle` | 20 / 5 / 6 | Summoned by `undying_tentacle` / Kraken | None |
| Cinematic Kraken | `block_factorys_bosses:cinematic_kraken` | 20 / 2 / 0 | Intro/cutscene entity | None |
| Decorative / structure entities | `block_factorys_bosses:{anchor,big_cage_skelly,cage,cage_skelly,cannonball,crate_pile,frozen_skeleton,kraken_cannon}` | misc | Placed in `kraken_ship`, `dragon_tower`, `underworld_arena`, `yeti_arena` | Prop entities (no loot table) |
| Projectiles & effects | `block_factorys_bosses:{big_cage,big_rift_projectile,blazing_fire_ball,fire_area,glacial_shove,ice_spike,ice_spike_cluster,ice_spike_pr,knight_mark,kraken_trident,poison_area,poison_spit_pr,rift,rift_projectile,sand_column,soul_shockwave,sword_wave,thrown_crate}` | misc | Boss and weapon attack entities | None |

## Dimensions, biomes and structures

Final runtime spacing/separation values reflect [Structurify](structurify.md)'s 2× doubling.

| Structure | ID | Spacing / separation | Biomes | Boss / loot |
|---|---|---|---|---|
| Dragon Tower | `block_factorys_bosses:dragon_tower` | 192 / 48 | 10 jungle/swamp biomes | Ashlord + `boss_spawner`; block-protected until defeated; `dragon_tower` chests (`knight_*`, `dagger`, `large_sword`, `warrior_sword`, `dragon_guard_shield`, `enhanced_shield`); trial spawners roll `ancient_trial_key` |
| Kraken Ship | `block_factorys_bosses:kraken_ship` | 104 / 48 | `deep_cold_ocean`, `deep_lukewarm_ocean`, `deep_ocean` | Pirates + `kraken_spawner` → Nerakyss; cannons & crate props |
| Sandworm Nest | `block_factorys_bosses:sandworm_nest` | 90 / 60 | `minecraft:desert` | Sirok, The Sandworm |
| Underworld Arena | `block_factorys_bosses:underworld_arena` | 96 / 80 | `nether_wastes`, `soul_sand_valley` | Helvar, Wither Knights, Soul Skeletons; `underworld_arena_{common,rare,trash,vault}` chests (`underworld_arena_key`, `knight_*`, `dagger`, `large_sword`, `warrior_sword`, `enhanced_shield`, [Simply More](simply-more.md) `diamond_backhand_blade`) |
| Yeti Hideout | `block_factorys_bosses:yeti_hideout` | 60 / 50 | `minecraft:snowy_plains` | Skor, The Yeti |

## Items and gear

### Boss weapons and shields

| Name | ID | Damage / speed / dur. | Effect | Source |
|---|---|---|---|---|
| Helvar's Sword | `block_factorys_bosses:knight_sword` | +13 / -3.1 / 1480 (+0.5 reach) | Charge right-click to throw Sword Waves (5 base dmg, 80 tick / 4 s cd). Killing the Ender Dragon with it drops 12 `dragon_shank` | Underworld Knight drop |
| Skor Gauntlet | `block_factorys_bosses:ice_gauntlet` | +4 / -3.0 / 1200 (+2.5 kb) | On hit: freezes target (`setTicksFrozen(400)`). Sneak-right-click release fires ice spike wave (80 tick / 4 s cd); jump while holding for ice-slam-leap; works as shield | Yeti drop |
| Sirok Gauntlet | `block_factorys_bosses:sandworm_gauntlet` | 1000 dur. | Hold right-click to charge Poison Barrage (`poison_spit_pr`, 6 base dmg). Crouching and right-clicking the top face of a block sets `earthquake` mode. Locks movement/jump while charging | Sandworm drop |
| Kraken Trident | `block_factorys_bosses:kraken_trident` | +9 / -2.9 / 2500 | Thrown via `KrakenTridentTridentItemMixin`; on hit pulls pushable entities within 5 blk for 5 trident dmg. Crafted with Loyalty I | Craft (`kraken_tooth`) |
| Undying Tentacle | `block_factorys_bosses:undying_tentacle` | +2 / -3.0 / 1000 (+1 reach) | Right-click hook (40 blk range, 10–40 tick cd); sneak-use summons `ghost_tentacle` allies (40 tick cd) | Craft (`kraken_tooth`) |
| Large Sword | `block_factorys_bosses:large_sword` | +11 / -3.3 / 400 (+1.5 reach) | Heavy melee sword | `dragon_tower`, `underworld_arena_{rare,vault}` |
| Pirate Saber | `block_factorys_bosses:pirate_saber` | +11 / -2.4 / 250 | Fast saber | Pirate Captain / Rook drop |
| Warrior Sword | `block_factorys_bosses:warrior_sword` | +6 / -2.3 / 300 | Standard melee sword | `dragon_tower`, `underworld_arena_{rare,vault}` |
| Dagger | `block_factorys_bosses:dagger` | +4 / -1.9 / 200 (-0.5 reach) | Fast dagger | `dragon_tower`, `underworld_arena_{rare,vault}` |
| Dragon Guard Shield | `block_factorys_bosses:dragon_guard_shield` | 750 dur. | Offhand: `+1` armor, `+2` toughness, `-0.01` speed | `dragon_tower` chests |
| Enhanced Shield | `block_factorys_bosses:enhanced_shield` | 450 dur. | High-durability shield | `dragon_tower`, `underworld_arena_vault` |

### Armor sets

Every piece of both sets grants `+1` `block_factorys_bosses:roll_count` (+1 dodge roll charge).

| Name | ID | Armor / toughness / dur. | Abilities | Source |
|---|---|---|---|---|
| Ashlord Skull + Dragon Bones Armor | `block_factorys_bosses:{dragon_skull,dragon_bones_chestplate,dragon_bones_leggings,dragon_bones_boots}` | 3/8/6/3 (20 total) / 2 / 455–560 (`-2` burning time/piece) | **Skull**: Night Vision without low-duration flashing (`GameRendererNightVisionMixin`). **Chestplate**: 10% chance when hit by a projectile from ≥3 blk to shoot a `blazing_fire_ball` back. **Leggings**: crouching gives Speed III + Fire Resistance. **Boots**: landing with `fallDistance ≥ 3` and downward speed `≥ 0.5` triggers a non-griefing explosion that ignites other nearby players (250 ticks). **Full set**: Strength I + Resistance I | Skull dropped by Ashlord; armor crafted from `dragon_bone` |
| Knight Armor | `block_factorys_bosses:knight_{helmet,chestplate,leggings,boots}` | 2/6/5/2 (15 total) / 0.5 / 330–480 | `+1` roll charge per piece | `dragon_tower`, `underworld_arena_rare` |

### Keys, materials, food, decorative blocks, and dev items

| Group | ID | Purpose / source |
|---|---|---|
| Boss materials | `block_factorys_bosses:{dragon_bone,kraken_tooth}` | Crafting ingredients; used in 19 [Resonant Arcana](resonant-arcana.md) scroll recipes (`dragon_bone` is also tagged `c:bones`) |
| Dungeon keys | `block_factorys_bosses:{ancient_trial_key,underworld_arena_key}` | Dropped by Tower / Underworld Arena guards and spawners; `underworld_arena_key` unlocks `underworld_arena_door` |
| Dragon Shank | `block_factorys_bosses:dragon_shank` | Food (nutrition 20, saturation 60); drops ×12 when killing the Ender Dragon with `knight_sword` |
| Big oak planks (10) | `block_factorys_bosses:{big_oak_planks,big_oak_planks_broken,big_oak_planks_cracked,big_oak_planks_straight,big_oak_planks_variation,big_oak_planks_wet,big_oak_planks_wet_broken,big_oak_planks_wet_cracked,big_oak_planks_wet_straight,big_oak_planks_wet_variation}` | Ship building planks (crafted / stonecut from `plank`) |
| Lighting & dungeon decor | `block_factorys_bosses:{big_chain,bone_remains,bone_remains_legs,bone_remains_rib_cage,candles,cannonball,coin_pile,corpse,dragon_banner,guardrail,guardrail_diagonal,ice_block_particules,net,plank,prison_door,rope_roll,rusty_prison_door,ship_lantern,ship_steering_wheel,tall_candles,tall_candles_cross,tall_vase,under_world_tall_candle_cross,underwold_candles,underwold_wall_torch,underworld_arena_door,underworld_tall_candles,vase,wall_torch}` | `bone_remains` crafts to 3 bones; `corpse` crafts to 5 bones; others are decorative/door blocks |
| Internal / creative / spawn eggs | `block_factorys_bosses:{achievement_icons,anchor,big_cage_item,big_cage_skelly_item,boss_spawner,cage_item,cage_skelly_item,crate,kraken_cannon_item,kraken_spawner,loot_table_stick,loot_table_stick_dragon,loot_table_stick_rare,placeholder,tp_stick,crossbow_pirate_spawn_egg,dragon_guard_sword_spawn_egg,flaming_skeleton_guard_fireball_spawn_egg,flaming_skeleton_guard_sword_spawn_egg,infernal_dragon_spawn_egg,kraken_spawn_egg,pile_of_bones_spawn_egg,pirate_captain_spawn_egg,pirate_rook_spawn_egg,sandworm_spawn_egg,soul_knight_wither_skeleton_spawn_egg,soul_skeleton_spawn_egg,underworld_knight_spawn_egg,yeti_spawn_egg}` | Creative/builder/dev items and spawn eggs (no survival source) |

## Abilities and progression

- **Dodge Roll** (`RollAttachment.java`): grounded directional roll (forward/backward/left/right) lasting `14` ticks with `7` invulnerability ticks (`roll > 7`), `5`-tick delay between rolls, and `6.0` roll distance. Roll count is `2 + block_factorys_bosses:roll_count`. Base cooldown is `40` ticks (`+20` ticks per extra charge above 1). `ControlMixin` marks rolling players immobile (`isImmobile`), and `RollMixin` blocks `setTicksFrozen` during roll i-frames.

## Technical behaviour

- **Common mixins**: `BasaltColumnsFeatureMixin` (prevents Nether basalt columns on extra block types), `ControlMixin`, `RollMixin`, `KrakenTridentTridentItemMixin` (swaps thrown `kraken_trident` entity), `PlacementBypassMixin` (raises `JigsawStructure` max distance `128` → `2048` globally).
- **Server mixins**: `EndDragonFightMixin`, `WitherBossMixin`, `WardenMixin`, `ServerBossEventMixin` (custom boss bar types), `GeckolibMolangQueries` (server-safe `MolangQueries` stub).
- **Client mixins**: `CameraMixin`, `CapeLayerMixin`, `CinematicEntitiesMixin`, `ElytraLayerMixin`, `GameRendererMixin` (view-bob cancel), `GameRendererNightVisionMixin` (no night-vision flash with `dragon_skull`), `LevelRendererMixin` (held `IceSpikeClusterEntity`), `LocalPlayerMixin`, `MouseHandlerMixin`, `MusicManagerMixin`, `ParticleEngineMixin`, `PlayerAnimationMixin`, `PoseStackMixin`.

## Integrations

| Mod | Connection |
|---|---|
| [GeckoLib](geckolib.md) | Hard dependency; version 4.9.3 rejects some newer geo files shipped here |
| [Resonant Arcana](resonant-arcana.md) | 19 scroll recipes consume Bosses' Rise boss drops |
| [Simply More](simply-more.md) | `underworld_arena_trash` chest loot includes `simplymore:diamond_backhand_blade` |
| [Epic Fight](epic-fight-mod.md) | Weapons and armor carry `epicfight:stamina` and `epicfight_poise:*` attributes |
| [Armageddon](armageddon.md) | No gear is tier-locked; bosses are not exempt from Hardmode |
| [Structurify](structurify.md) | Doubles structure spacing |

## Needs a runtime test

- Confirm which exact boss/weapon models fail to render due to the GeckoLib geo version mismatch.
- Confirm whether `DragonArmorEvents.handleDragonBonesBoots` really only ignites other players and ignores hostile mobs.
- Confirm whether `PlacementBypassMixin`'s `128` → `2048` jigsaw limit affects generation time for other mods' structures.

## Evidence

- Jar `block_factorys_bosses-2.1.2-neo-1.21.1.jar` (`sha1:249a5f2ba43fd341d4a2831691c154d92aa5a12d`), `.cache/mod-reference/server-config/block_factorys_bosses-server.toml`.
- Config overrides on bosses: `YetiEntity.java:1334-1337`, `KrakenEntity.java:873-876`, `InfernalDragonEntity.java:472-473,1015-1017`, `UnderworldKnightEntity.java:1418-1422`, `SandwormEntity.java:983-986`.
- Spawners, protection, Easter egg: `BossSpawnerBlockEntity.java`, `KrakenSpawnerBlockEntity.java`, `StructureDestructionEvents.java`, `BossCancelDie2Procedure.java`.
- Gear, roll, events, mixins: `RollAttachment.java`, `DragonArmorEvents.java`, `IceGauntletItem.java`, `SandwormGauntletItem.java`, `KnightSwordItem.java`, `UndyingTentacleItem.java`, `ThrownKrakenTridentEntity.java`, `PlacementBypassMixin.java`, `ControlMixin.java`, `RollMixin.java`, `KrakenTridentTridentItemMixin.java`, `EndDragonFightMixin.java`, `WardenMixin.java`, `WitherBossMixin.java`, `ServerBossEventMixin.java`, `GeckolibMolangQueries.java`, `GameRendererNightVisionMixin.java`.
- Pack docs: `docs/mods/known-client-asset-issues.md:59`. Runtime `recipes.json`, `loot.json`, `structure_sets.json`.
