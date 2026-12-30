+++
path = "mods/apothic-spawners.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Apothic Spawners

Apothic Spawners (`apothic_spawners`, `ApothicSpawners-1.21.1-1.4.0.jar`, `both` sides) replaces vanilla mob spawners with Silk-Touch-harvestable, stat-modifiable spawners, adds spawner instability detonation when exploded, and registers the `apothic_spawners:capturing` enchantment for spawn-egg drops. It has 1 TSV entry (`apothic_spawners:capturing`), 16 registered spawner stats, 1 custom entity tag (`apothic_spawners:blacklisted_from_spawners`), 1 loot table (`apothic_spawners:gameplay/unstable_spawner`), and 15 advancements.

## Abilities and progression

### Enchantments

| Name | ID | Notes |
|---|---|---|
| Capturing | `apothic_spawners:capturing` | Max level 3, weight 2, anvil cost 1, `slots: ["mainhand"]`, `primary_items: #minecraft:enchantable/sword`, `supported_items: #minecraft:enchantable/sharp_weapon`, in `#minecraft:enchantment/non_treasure`. Min cost `15 + 10 × (level - 1)`, max cost `200`. On kill by a `LivingEntity`, rolls `random < level × 0.005` (`0.5%` per level at default config: `0.5%` / `1.0%` / `1.5%` at I–III) to drop `SpawnEggItem.byId(killed.getType())` if one exists and the mob is not in `#apothic_spawners:blacklisted_from_spawners`. |

The JEI info string (`info.apothic_spawners.capturing`) says "monsters", while `ASEvents#handleCapturing` checks any killed `LivingEntity` (passive, neutral, or hostile) that has a spawn egg and is not blacklisted.

### Spawner harvesting and stats

Breaking a spawner with Silk Touch at or above `Spawner Silk Level` (1 in this pack) drops the spawner block item with its `BLOCK_ENTITY_DATA` preserved, marks `hasBeenModified = true`, and deals `Spawner Silk Damage` (`100` total durability: `1` vanilla mining hit plus `99` via `ApothSpawnerBlock#playerDestroy`). Placed spawners restore their `BLOCK_ENTITY_DATA` via `setPlacedBy`. `ApothSpawnerItem#getName` displays `<Entity> Spawner` colored by `MobCategory` (`DARK_GREEN` for `AMBIENT`/`CREATURE`, `RED` for `MONSTER`, `BLUE` for aquatic/axolotl categories, `WHITE` otherwise).

Right-clicking a placed spawner with a matching `apothic_spawners:spawner_modifier` recipe applies its `stat_changes` (main hand item consumed by 1; off hand item consumed only when `consumes_offhand` is `true`). `SpawnerModifier#findMatch` sorts recipes with a non-empty `offhand` ahead of empty-offhand recipes so holding `minecraft:quartz` reliably triggers the inverse recipe. Hold `Shift` on a spawner item or `Ctrl` while looking at a spawner with Jade to view its stats.

The 16 stats registered in `SpawnerStats.REGISTRY` (`apothic_spawners:spawner_stat`) are:

| Stat | ID | Type / Default | Effect |
|---|---|---|---|
| Min Spawn Delay | `apothic_spawners:min_delay` | `VanillaStat` (short int) | Minimum ticks between spawn attempts (`minSpawnDelay`). |
| Max Spawn Delay | `apothic_spawners:max_delay` | `VanillaStat` (short int) | Maximum ticks between spawn attempts (`maxSpawnDelay`). |
| Spawn Count | `apothic_spawners:spawn_count` | `VanillaStat` (short int) | Entities attempted per spawn cycle (`spawnCount`). |
| Max Entities | `apothic_spawners:max_nearby_entities` | `VanillaStat` (short int) | Nearby entity cap within `spawnRange` (`maxNearbyEntities`). |
| Activation Range | `apothic_spawners:req_player_range` | `VanillaStat` (short int) | Player distance required to activate unless `ignore_players` is set (`requiredPlayerRange`). |
| Spawn Range | `apothic_spawners:spawn_range` | `VanillaStat` (short int) | Spawn radius in blocks (`spawnRange`). |
| Initial Health | `apothic_spawners:initial_health` | `PercentageStat` (`1.0`, range `-1.0`..`1.0`) | Multiplies spawned `LivingEntity` health on spawn when not `1.0`. |
| Ignores Players | `apothic_spawners:ignore_players` | `BooleanStat` (`false`) | Bypasses `isNearPlayer` activation check. |
| Ignores Conditions | `apothic_spawners:ignore_conditions` | `BooleanStat` (`false`) | Skips `checkSpawnRules` and mob `checkSpawnRules` obstruction gates (still checks `noCollision` and `checkSpawnObstruction`). |
| Redstone Control | `apothic_spawners:redstone_control` | `BooleanStat` (`false`) | Requires a neighbor redstone signal (`hasNeighborSignal`) to activate. |
| Ignores Light | `apothic_spawners:ignore_light` | `BooleanStat` (`false`) | Checks spawn rules against a `LyingLevel` testing fake light levels `0..15`; bypasses custom light limits when `SpawnData.customSpawnRules` is present. |
| No AI | `apothic_spawners:no_ai` | `BooleanStat` (`false`) | Calls `setNoAi(true)` on spawned mobs and tags them `apotheosis:movable = true` so physics/pushing still work. |
| Silent | `apothic_spawners:silent` | `BooleanStat` (`false`) | Calls `setSilent(true)` on spawned entities and passengers. |
| Youthful | `apothic_spawners:youthful` | `BooleanStat` (`false`) | Calls `setBaby(true)` on spawned mobs when applicable. |
| Burning | `apothic_spawners:burning` | `BooleanStat` (`false`) | Sets `remainingFireTicks` to `Integer.MAX_VALUE` on non-fire-immune spawned entities. |
| Echoing | `apothic_spawners:echoing` | `LevelStat` (`0`) | Stores level in entity persistent data `apothic_spawners:echoing`; each level adds 1 extra `dropFromLootTable` roll and multiplies dropped XP by `1 + level` (level 3 = 4× loot table rolls and 4× XP). |

### Advancements

15 advancements under `apothic_spawners:` (all present at runtime):

- `root` (task): obtain `minecraft:spawner`.
- `capturing` (task, parent `root`): hold any `SpawnEggItem` (uses `apothic_spawners:spawn_egg` predicate).
- `modifier` (task, parent `root`): apply any spawner modifier (`apothic_spawners:spawner_modifier` trigger).
- Goals (parent `modifier`): `spawncount` (`spawn_count >= 16`), `maxdelay` (`max_delay <= 20`), `mindelay` (`min_delay <= 20`), `nearbyents` (`max_nearby_entities >= 32`), `playerrange` (`req_player_range >= 48`), `spawnrange` (`spawn_range >= 32`), `light` (`ignore_light = true`), `redstone` (`redstone_control = true`).
- Challenges: `conditions` (parent `light`, `ignore_conditions = true`), `players` (parent `playerrange`, `ignore_players = true`), `noai` (parent `modifier`, `no_ai = true`), `ultimate_spawner` (parent `conditions`, `min_delay <= 20`, `max_delay <= 20`, `ignore_players`, `ignore_conditions`, `no_ai`, and `redstone_control` all true).

Note: `maxdelay`, `mindelay`, `nearbyents`, `playerrange`, `spawncount`, and `spawnrange` include a `"modifier"` field in their advancement JSON that `ModifierTrigger.TriggerInstance.CODEC` does not declare and therefore ignores; any modifier leaving the spawner within those numeric bounds satisfies them.

## In this pack

- **No committed overrides under `pack/`.** `pack/config/apothic_spawners.cfg` is not shipped; runtime configs in `.cache/mod-reference/server-config/apothic_spawners.cfg` and the Prism instance both hold the mod defaults:
  - `Spawner Silk Level = 1` (synced; `-1` disables, `0` always drops)
  - `Spawner Silk Damage = 100` (server-authoritative)
  - `Capturing Drop Chance = 0.005` (`0.5%` per level, synced)
  - `Spawners Drop Empty = false` (server-authoritative)
  - `Entity Despawn Delay = 600` ticks / 30 s (server-authoritative)
- **Active spawner modifier recipes are completely replaced by [apotheosis](apotheosis.md).** `Apotheosis-1.21.1-8.9.1.jar` ships 32 files disabling every default `apothic_spawners:spawner_modifiers/*` and `_inverse/*` recipe with `neoforge:false`, replacing them with 26 rune-based `apotheosis:spawner_modifiers/*` recipes (verified in `.cache/mod-reference/runtime/recipes.json`):
  - **Boolean toggles** (main hand rune; hold `minecraft:quartz` in off hand, not consumed, to set `false`): `burning`, `ignore_conditions`, `ignore_light`, `ignore_players`, `no_ai`, `redstone_control`, `silent`, `youthful` (using `apotheosis:<stat>_spawner_rune`).
  - **Additive stats** (off hand `minecraft:quartz` inverts, not consumed): `echoing` (`+1` / `-1`, range `0..3`), `spawn_range` (`+2` / `-2`, range `1..32`), `initial_health` (`-0.16` / `+0.16`, range `0.2..1.0` — changed from the base jar's `-0.05` / `+0.05`).
  - **Tier upgrade runes** (`mode: "set"`, replacing individual incremental tuning for `min_delay`, `max_delay`, `spawn_count`, `max_nearby_entities`, and `req_player_range`):
    - `apotheosis:frontier_spawner_upgrade_rune`: min `150`, max `600`, count `7`, nearby `12`, player range `24`.
    - `apotheosis:ascent_spawner_upgrade_rune`: min `100`, max `400`, count `10`, nearby `18`, player range `32`.
    - `apotheosis:summit_spawner_upgrade_rune`: min `50`, max `200`, count `13`, nearby `24`, player range `40`.
    - `apotheosis:pinnacle_spawner_upgrade_rune`: min `20`, max `20`, count `16`, nearby `32`, player range `48`.
- **Unstable spawner loot is overridden by [apotheosis](apotheosis.md).** `apothic_spawners:gameplay/unstable_spawner` drops `48–64` `apotheosis:spawner_chain` at runtime (replacing the base jar's `48–64` `minecraft:chain`). `spawner_chain` crafts `apotheosis:spawner_rune`, which feeds the rune recipes above.
- **Spawner blacklist at runtime:** `apothic_spawners:blacklisted_from_spawners` contains 66 entity types — all 64 members of `#c:bosses` plus `minecraft:warden` and `minecraft:elder_guardian`. Blacklisted spawn eggs show `Cannot be used on a Spawner`, cannot be right-clicked onto spawners, and cannot drop from `apothic_spawners:capturing`.
- **No direct FTB Quest or KubeJS script overrides** mention `apothic_spawners`.

### Problems found

- **Upstream lang-key typo (latent in this pack):** `SpawnerJEIPlugin.java:46` references `info.apothic_spawners.always_drop`, whereas `en_us.json` defines `info.apothic_spawners.spawner.always_drop`. Not triggered at this pack's `Spawner Silk Level = 1`, but would show a raw key if set to `0`.
- **Advancement condition quirk (upstream):** `apothic_spawners:capturing` triggers on picking up any `SpawnEggItem` (`SpawnEggItemPredicate` checks only `instanceof SpawnEggItem`), not specifically a Capturing kill drop.
- **Unused lang key (upstream):** `advancements.apothic_spawners.spawner.root` contains `"apothic_spawners Spawners"`, unused because `root.json` references `advancements.apothic_spawners.spawner`.

## Technical behaviour

- **Registration & injection:** `ApothicSpawners#setup` uses `ObfuscationReflectionHelper.setPrivateValue` to replace `BlockEntityType.MOB_SPAWNER`'s `factory` with `ApothSpawnerTile::new`, loads `ASConfig`, adds `minecraft:spawner` to `CreativeModeTabs.TOOLS_AND_UTILITIES` via Placebo's `TabFillingRegistry`, and registers the clientbound `ConfigPayload` (syncs `spawnerSilkLevel` and `capturingDropChance` on `OnDatapackSyncEvent`; reloads config server-side on `ResourceReloadEvent`).
- **Mixins (`apothic_spawners.mixins.json`, `JAVA_21`):**
  - `BlocksMixin`: redirects `new SpawnerBlock(properties)` in `Blocks.<clinit>` to `new ApothSpawnerBlock(properties)`.
  - `ItemsMixin`: intercepts `Items.registerBlock(Block)` for `Blocks.SPAWNER` to register `new ApothSpawnerItem(block, new Properties())`.
  - No client-only mixins.
- **Access transformer (`META-INF/accesstransformer.cfg`):** opens `SpawnerBlockEntity#spawner` (`public-f`), plus `BaseSpawner` fields (`spawnDelay`, `spawnPotentials`, `nextSpawnData`, `spin`, `oSpin`, `minSpawnDelay`, `maxSpawnDelay`, `spawnCount`, `maxNearbyEntities`, `requiredPlayerRange`, `spawnRange`) and methods (`getOrCreateNextSpawnData`, `isNearPlayer`).
- **Unstable spawner detonation:** `ApothSpawnerBlock#onBlockExploded` calls `ApothSpawnerTile#beginInstability()` instead of destroying the block immediately. The tile captures `nextSpawnData` (or a random entry from `spawnPotentials`), counts down `60` ticks (3 s) emitting `FLAME` and `LARGE_SMOKE` particles, removes itself, triggers a radius `8.0` block-destroying explosion (`ExplosionInteraction.BLOCK`), spawns `12` copies of the captured mob, and rolls `apothic_spawners:gameplay/unstable_spawner` scattered within radius `2.0`.
- **No-AI mob handling (`ASEvents`):** mobs tagged `apotheosis:movable = true` temporarily toggle `noAi` off around `mob.travel(...)` on `EntityTickEvent.Pre` so water, pistons, and gravity move them; `dumbMobsCantTeleport` cancels `EntityTeleportEvent` for them; `split` propagates the tag to slime/magma-cube split children.
- **Spawner despawn grace:** `ASEvents#onDespawn` denies `MobDespawnEvent` for `MobSpawnType.isSpawner` mobs while `tickCount <= 600` (unless on Peaceful difficulty and `shouldDespawnInPeaceful()` returns true).
- **Custom registries / components / triggers:** `apothic_spawners:spawner_stat` registry, `apothic_spawners:spawner_modifier` recipe type and serializer, `apothic_spawners:capturing` enchantment effect data component, `apothic_spawners:spawner_modifier` criterion trigger, and `apothic_spawners:spawn_egg` item sub-predicate.
- **Other data files:** jar ships 32 default `apothic_spawners:spawner_modifiers/*` recipes (16 forward + 16 `_inverse`, all disabled by Apotheosis in this pack).

## Integrations

- **[placebo](placebo.md)** (required, `[9.9.0,)`): config system (`Configuration`), network payload registration (`PayloadHelper`), creative-tab filling (`TabFillingRegistry`), `DeferredHelper`, and `ResourceReloadEvent`.
- **[apotheosis](apotheosis.md)**: replaces all 32 default spawner modifier recipes with 26 rune-based recipes, overrides `apothic_spawners:gameplay/unstable_spawner` to drop `apotheosis:spawner_chain`, applies `PresetSpawnerStats` to `ApothSpawnerTile` via `ApothicSpawnersCompat` (for Rogue Spawners / Boss Towers), and uses `apothic_spawners:capturing` in Summit/Pinnacle wandering trader offers (`bonesplitter` diamond axe with Capturing II; `captive_dreams` diamond sword with Capturing V) as well as GearSets (including `twilightforest:giant_sword` chasing Capturing 10).
- **[apothic-enchanting](apothic-enchanting.md)**: `Ench.java:473` binds `apothic_spawners:blacklisted_from_spawners` as `EntityTypes.CAPTURING_NOT_SUPPORTED`, preventing `EnderLeadItem` from capturing blacklisted entities.
- **`apotheosis-modern-ragnarok`**: `AMREnchantProvider.java:180` adds `apothic_spawners:capturing` (optional) to `AVAILABLE_FOR_GUNS`.
- **[jei](jei.md)**: `SpawnerJEIPlugin` and `SpawnerCategory` (`apothic_spawners:spawner_modifiers`) register all active spawner modifier recipes, Silk Touch harvesting info on `minecraft:spawner`, and Capturing drop-rate info on all `SpawnEggItem` entries. (An `emi.category.apothic_spawners.spawner` lang key exists, but no EMI plugin class is bundled and EMI is not installed.)
- **[jade](jade.md)**: `SpawnerHwylaPlugin` (`apothic_spawners:spawner`) syncs `ApothSpawnerTile` NBT and displays spawner stats when holding `Ctrl`.

## Needs a runtime test

- Confirm in-game that blowing up a dungeon spawner waits 3 seconds, spawns 12 mobs, and drops `48–64` `apotheosis:spawner_chain` rather than `minecraft:chain`.
- Confirm whether `apothic_spawners:capturing` functions on guns via `apotheosis-modern-ragnarok`'s `AVAILABLE_FOR_GUNS` tag (code checks `living.getWeaponItem()` during `LivingDropsEvent`).
- Confirm Silk Touch harvesting durability deduction (`100` total) and Jade `Ctrl`-tooltip display on a modified spawner.

## Evidence

- `pack/mods/apothic-spawners.pw.toml`: CurseForge project `986583`, file `8469405`, `ApothicSpawners-1.21.1-1.4.0.jar`, `sha1:b3be29751daea738e691db8949cce079e5aae3be`, `side = "both"`.
- Archive metadata inspected directly from `.cache/mod-files/b3be29751daea738e691db8949cce079e5aae3be`: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/coremods.json`, `apothic_spawners.mixins.json`, `assets/apothic_spawners/lang/en_us.json`, UI/advancement textures, and all files under `data/apothic_spawners/` and `data/minecraft/`.
- Decompiled source inspected under `.cache/mod-reference/src/apothic-spawners/main/` (all 24 Java files).
- Runtime configs inspected: `.cache/mod-reference/server-config/apothic_spawners.cfg` and Prism instance `config/apothic_spawners.cfg` (identical).
- Pack-wide `rg` search across `pack/kubejs`, `pack/global_packs`, and `pack/config` returned no direct matches.
- Runtime data inspected: `.cache/mod-reference/runtime/{recipes,loot,enchantments,advancements,tags_entity}.json` and `python3 scripts/mod_reference.py show apothic_spawners:capturing` / `apotheosis:spawner_chain` / `apotheosis:spawner_rune`.
- Cross-mod override source inspected in `Apotheosis-1.21.1-8.9.1.jar` (`sha1:ae3e3506ab7a4de8e3e8a01c93f5a28f7aa71b88`, 33 files under `data/apothic_spawners/`) plus `.cache/mod-reference/src/apotheosis/main/.../{ApothicSpawnersCompat,WandererTradesProvider}.java`, `.cache/mod-reference/src/apothic-enchanting/main/.../Ench.java`, and `.cache/mod-reference/src/apotheosis-modern-ragnarok/main/.../AMREnchantProvider.java`.
