+++
path = "mods/patakos-bosses.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# patakos-bosses

Patako's Bosses (`patakos_bosses`, `patakos_bosses-neoforge-1.21.1-1.3.24.jar`, `both` sides) adds four open-world biome minibosses, a key-forging altar and underground portal room leading to the instanced Crystal Colossus boss dimension (`patakos_bosses:colossus_lair`), and a four-god devotion/blessing system with surface sanctuaries, statuettes, and divine maps.

Dependencies: `geckolib`, [patakos-enchantments](patakos-enchantments.md), [patakos-legendary](patakos-legendary.md), [patakos-material](patakos-material.md).

## In this pack

- **No dimension lock:** `patakos_bosses:colossus_lair` is not listed in `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`.
- **Quests:** `pack/config/ftbquests/quests/chapters/field_surveys.snbt` includes an optional survey quest for `patakos_bosses:colossus_lair` using `patakos_bosses:crystal_key` as its icon.
- **Armageddon gear tags:** Not referenced in `pack/kubejs/server_scripts/armageddon_gear_tags.js` (the mod adds no wearable armor or melee weapons; gear comes from its companion mods).
- **`leylines_patches` fix:** `PatakosBossesConfigPathMixin` intercepts `DivineMap.<clinit>()` `defineListAllowEmpty` and splits `List.of("botin.fijo")` into `List.of("botin", "fijo")` so NeoForge reads the fixed-loot config list cleanly.
- **Config:** Uses default `.cache/mod-reference/server-config/patakos_bosses.toml` and `patakos_bosses/devocion/{ajustes,catalogo,recompensas}.json`. Key values: Colossus `1200.0` HP (+60% per extra player), miniboss spawn roll every `10` min at `0.25` chance (max `2` server-wide, `1` h cooldown within `64` blocks), relic drop `0.15`, protection fragment `0.2` (miniboss) / `0.7` (Colossus), devotion capacity `500`, rare pity `15`, epic pity `30`, blessing duration `10` min, `24` real-hour per-god cooldown, max `2` blessings per day from distinct gods.
- **Runtime loot injection:** In `runtime/loot.json`, both `patakos_bosses:chests/colossus_reward` and `patakos_bosses:chests/portal_room` contain two unnamed pools of Simply Swords iron (`0.001`) and diamond (`0.004`) weapons alongside the mod's own pools.

### Problems found

- **Dotted TOML key bug (patched):** `DivineMap.java:308` passes `List.of("botin.fijo")` instead of `List.of("botin", "fijo")` to `ModConfigSpec.Builder.defineListAllowEmpty`; fixed at runtime by `leylines_patches` (`PatakosBossesConfigPathMixin.java`).
- **Single portal-room chest per world:** `PortalPedestal.hallChest` (`PortalPedestal.java:280-300`) records `Instances.firstHall` and removes the `patakos_bosses:chests/portal_room` chest from every other discovered portal room.
- **Colossus attribute cap workaround:** `CrystalColossus.java:90` caps `Attributes.MAX_HEALTH` at `1024.0` (`Math.min(1200.0, 1024.0)`), so the configured `1200.0` HP and `+60%` per extra player are emulated by dividing incoming damage (`CrystalColossus.java:448`).

## Technical behaviour

- **Key forging & portal flow:** Place the four miniboss key pieces (`patakos_bosses:key_bit`, `patakos_bosses:key_bow`, `patakos_bosses:key_shank`, `patakos_bosses:key_teeth`) on `patakos_bosses:key_altar` to forge `patakos_bosses:master_key`. Place `patakos_bosses:master_key` back onto the empty altar and feed `2× minecraft:amethyst_shard`, `1× minecraft:ender_eye`, `2× patakos_material:benitoite`, `1× minecraft:gold_ingot`, and `2× #patakos_material:agarwood_logs` (`KeyAltar.java:60-66`). After `60` ticks (3 s), the altar drops `patakos_bosses:crystal_key`. Using `patakos_bosses:crystal_key` on `patakos_bosses:portal_pedestal` opens `patakos_bosses:lair_portal` for `1200` ticks (60 s), creating an instanced arena (index `20000+`) inside `patakos_bosses:colossus_lair`.
- **Lair protections:** Inside `patakos_bosses:colossus_lair`, `Lair.java:962-1059` blocks creative flight and elytra gliding (`no_flight`), continuously resets item durability loss (`keepDurability`), rescues players falling below `y = 55` to the entrance, and intercepts player death to stash items and XP in `PlayerPersisted` (`patakos_bosses:kept`) and transition the player into a ghost state rather than dropping gear.
- **Colossus fight & reward:** Awakening `patakos_bosses:colossus_heart` starts the fight. `patakos_bosses:crystal_colossus` transitions to phase 2 at `<= 70%` HP and phase 3 at `<= 30%` HP (`CrystalColossus.java:349-350`), takes `50%` damage from projectiles (`reduce`), `50%` while any `patakos_bosses:energy_crystal` lives, and `25%` while shielded (broken once each required fighter hits it; `shieldBreakers = max(1, fighters)`). On defeat, `HeartBlock.java:343-361` spawns `patakos_bosses:colossus_chest` (`patakos_bosses:chests/colossus_reward`), grants a one-time `patakos_material:rhodium_ingot` on first victory, repairs every damaged item in each participant's inventory, and rolls `0.7` for `patakos_enchantments:protection_fragment` per participant.
- **Miniboss anti-cheese & spoils:** Every miniboss (`Miniboss.java`) pulls unreachable targets with a chain after `3` s (`escondite.segundos`), sweeps nearby pets (`360°`, `12.0` dmg, `6` s cd) when `3+` attack it, and applies `30%` extra shield wear (`0.3`). Defeating a miniboss spawns `patakos_bosses:spoils_chest` (lasts `10` min) granting each player who dealt at least `15%` of max HP (within `3` min idle window) fixed loot: `3× minecraft:diamond`, `5× patakos_material:onyx`, `10× minecraft:iron_ingot`, `10× minecraft:emerald`, `20× minecraft:experience_bottle`. Each miniboss also rolls `0.15` for its god's relic and `0.2` for `patakos_enchantments:protection_fragment` (`DivineMap.java:146-156`).
- **Devotion & blessings:** Offerings placed into `patakos_bosses:cauldron_part` in front of `patakos_bosses:god_statue` build devotion up to `500` points (`ajustes.json`). Offering rarity biases the reward roll (`COMUN` 75/25/0/0, `POCO_COMUN` 25/55/20/0, `RARO` 0/25/60/15, `EPICO` 0/0/50/50) with rare pity at `15` and epic pity at `30`; `patakos_legendary` and `patakos_bosses` items are excluded from devotion catalogs (`DevotionConfig.java:47`). Placed statuettes last `10` min, only the placer can worship them, and cooldowns are `24` real hours per god with at most `2` distinct gods per window (`Blessing.java`).
- **No villager trades:** No `VillagerTradesEvent` or `WandererTradesEvent` handlers exist in `patakos-bosses`.

## Creatures and NPCs

| Name | ID | Stats | Behaviour | Drops |
| --- | --- | --- | --- | --- |
| Crystal Guardian | `patakos_bosses:crystal_guardian` | 20 HP, 8 dmg, 6 armor, `noSave` | Summoned by the Colossus `GUARDIANS` attack (600-tick cooldown). | None |

## Bosses, raids and events

| Name | ID | Health & damage | Key mechanics | Drops |
| --- | --- | --- | --- | --- |
| Crystal Colossus | `patakos_bosses:crystal_colossus` | 1024 attr HP (scaled to 1200 + 60%/extra player via damage division), 28.8 dmg, 20 armor, fire immune, 0 XP | 3 phases (`70%` / `30%` HP); 13 attacks: `PUNCH`, `STOMP` (0.75×), `CHARGE`, `SHARDS`, `SPIKES`, `RAIN`, `CRYSTALS`, `SHIELD`, `BEAM`, `EXPLOSION`, `GUARDIANS`, `STUN`, `PHASE`. Immune during `PHASE` or before waking; Poison immune; 50% projectile resist; 50% resist while `energy_crystal` exists; 25% damage while shielded. | Spawns `patakos_bosses:colossus_chest` (`chests/colossus_reward`: 60% `crystal_heart`, 25% `crystal_key`, 2–4 `benitoite`, 3–6 `rhodium_nugget`, 8–16 XP bottles, 1% `legendary_core`, etc.); first victory grants `rhodium_ingot`; repairs inventory; 70% `protection_fragment`. |
| Frost Wendigo | `patakos_bosses:frost_wendigo` | 400 HP, 13 dmg, 6 armor, 150 XP | Open-world miniboss (Pluto). Moves: `DASH` (40t, 200cd), `HOWL` (35t, 400cd). Places `patakos_bosses:temporary_ice`. | `patakos_bosses:entities/frost_wendigo` (70% `key_teeth`, 70% `benitoite`, 20% totem, books, diamond gear); 15% `underworld_soul`; 20% `protection_fragment`; `spoils_chest`. |
| Hollow Sentinel | `patakos_bosses:hollow_sentinel` | 400 HP, 14 dmg, 8 armor, 150 XP | Open-world miniboss (Minerva). Moves: `TELEPORT` (30t, 200cd), `ROOTS` (30t, 260cd), `SPORES` (30t, 200cd), `LEAVES` (28t, 130cd, fires `razor_leaf` missiles for 6 dmg). | `patakos_bosses:entities/hollow_sentinel` (70% `key_shank`, 70% `benitoite`, 20% totem, books, diamond gear); 15% `wisdom_fragment`; 20% `protection_fragment`; `spoils_chest`. |
| Terracotta Bandit | `patakos_bosses:terracotta_bandit` | 400 HP, 12 dmg, 10 armor, 150 XP | Open-world miniboss (Vulcan). Moves: `BLAST` (20t, 50cd; 14 direct + 1.8 blast), `DYNAMITE` (25t, 140cd; 3 sticks, 2.0 blast, 0.75 s fuse), `ROLL` (12t, 50cd). Damage scaled by `0.4` (`bandido.dano`). | `patakos_bosses:entities/terracotta_bandit` (70% `key_bit`, 70% `benitoite`, 20% totem, books, diamond gear); 15% `forge_essence`; 20% `protection_fragment`; `spoils_chest`. |
| Wheat Knight | `patakos_bosses:wheat_knight` | 400 HP, 12 dmg, 14 armor, 150 XP | Open-world miniboss (Mars). Moves: `CHARGE` (45t, 200cd), `SEEDS` (40t, 140cd), `STUN` (30t). | `patakos_bosses:entities/wheat_knight` (70% `key_bow`, 70% `benitoite`, 20% totem, books, diamond gear); 15% `war_heart`; 20% `protection_fragment`; `spoils_chest`. |

Helper entities (non-living / projectile):

| Name | ID | Type | Role |
| --- | --- | --- | --- |
| Crystal Shard | `patakos_bosses:crystal_shard` | `misc` | Projectile fired by Crystal Colossus `SHARDS` / `RAIN` attacks. |
| Crystal Spike | `patakos_bosses:crystal_spike` | `misc`, `noSave`, fire immune | Ground spike spawned by Crystal Colossus `SPIKES` attack. |
| Energy Crystal | `patakos_bosses:energy_crystal` | `misc`, `noSave`, fire immune | Destructible crystal spawned by `CRYSTALS`; grants Colossus 50% damage reduction while alive. |
| Projectile | `patakos_bosses:missile` | `misc` | Generic projectile carrying item visuals (`patakos_bosses:razor_leaf` for Hollow Sentinel, `patakos_bosses:dynamite` for Terracotta Bandit). |

## Dimensions, biomes and structures

| Name | ID | Type & placement | Biomes | Notes |
| --- | --- | --- | --- | --- |
| Colossus Lair | `patakos_bosses:colossus_lair` | Dimension (`LairGenerator`) | `minecraft:the_void` | Instanced boss hall (index `20000+`) entered via `patakos_bosses:lair_portal`. No flight/elytra, durability protected, death keeps items/XP in ghost state, rescue below `y = 55`. |
| Mars Sanctuary | `patakos_bosses:marte_sanctuary` | Jigsaw surface structure (`patakos_bosses:sanctuaries`, spacing 250 / sep 220) | `plains`, `savanna`, `sunflower_plains` | Houses Mars `god_statue` and `cauldron_part`. Located with `patakos_bosses:marte_map`. |
| Minerva Sanctuary | `patakos_bosses:minerva_sanctuary` | Jigsaw surface structure (`patakos_bosses:sanctuaries`, spacing 250 / sep 220) | `cherry_grove`, `flower_forest`, `meadow` | Houses Minerva `god_statue` and `cauldron_part`. Located with `patakos_bosses:minerva_map`. |
| Pluto Sanctuary | `patakos_bosses:pluton_sanctuary` | Jigsaw surface structure (`patakos_bosses:sanctuaries`, spacing 250 / sep 220) | `desert`, `snowy_plains` | Houses Pluto `god_statue` and `cauldron_part`. Located with `patakos_bosses:pluton_map`. |
| Vulcan Sanctuary | `patakos_bosses:vulcano_sanctuary` | Jigsaw surface structure (`patakos_bosses:sanctuaries`, spacing 250 / sep 220) | `badlands`, `savanna_plateau`, `wooded_badlands` | Houses Vulcan `god_statue` and `cauldron_part`. Located with `patakos_bosses:vulcano_map`. |
| Portal Room | `patakos_bosses:portal_room` | Underground structure (`patakos_bosses:portal_room`, spacing 188 / sep 160) | 297 `#minecraft:is_overworld` biomes | Contains `key_altar` and `portal_pedestal`. Only the first discovered room in a world spawns the `patakos_bosses:chests/portal_room` chest (`rhodium_ingot` + Mending book). |

## Items and gear

| Name | ID | Category | Obtain | Purpose |
| --- | --- | --- | --- | --- |
| Heart of the Colossus | `patakos_bosses:colossus_heart` | Unbreakable arena block | Structure (`colossus_lair`) | Wakes Crystal Colossus, tracks participants, spawns `colossus_chest` on defeat. |
| Colossus Chest | `patakos_bosses:colossus_chest` | Unbreakable reward block | Spawned on Colossus defeat | Serves `patakos_bosses:chests/colossus_reward`. |
| Spoils Chest | `patakos_bosses:spoils_chest` | Unbreakable reward block | Spawned on miniboss defeat | Per-player fixed + raffled miniboss spoils; despawns after `10` min. |
| Offering Cauldron | `patakos_bosses:cauldron_part` | Unbreakable sanctuary block | Structure (sanctuaries) | Opens devotion offering altar GUI (`AltarMenu`). |
| God Statue | `patakos_bosses:god_statue` | Unbreakable sanctuary block | Structure (sanctuaries) | Sanctuary centerpiece paired with `cauldron_part`. |
| Lair Portal | `patakos_bosses:lair_portal` | Unbreakable portal block | Opened by `portal_pedestal` | Teleports between Overworld portal room and `patakos_bosses:colossus_lair`. |
| Frost Ice | `patakos_bosses:temporary_ice` | Temporary block (hardness 0.5) | Placed by Frost Wendigo | Temporary ice hazard from Frost Wendigo attacks. |
| Key Altar | `patakos_bosses:key_altar` | Block / item | Structure (`portal_room`) | Forges key parts into `master_key`, then `master_key` + materials into `crystal_key`. |
| Portal Pedestal | `patakos_bosses:portal_pedestal` | Block / item | Structure (`portal_room`) | Consumes `crystal_key` to open `lair_portal` for 60 s. |
| Blue Crystal Block | `patakos_bosses:blue_crystal_block` | Decorative block | Mined (`colossus_lair`) | Building crystal block. |
| Blue Crystal Cluster | `patakos_bosses:blue_crystal_cluster` | Decorative block | Mined (`colossus_lair`) | Crystal cluster decoration. |
| Purple Crystal Block | `patakos_bosses:purple_crystal_block` | Decorative block | Mined (`colossus_lair`) | Building crystal block. |
| Purple Crystal Cluster | `patakos_bosses:purple_crystal_cluster` | Decorative block | Mined (`colossus_lair`) | Crystal cluster decoration. |
| Crystal Heart | `patakos_bosses:crystal_heart` | Trophy / loot | `colossus_reward` (60%) | Colossus trophy drop (no in-mod recipe or consumption in `patakos_bosses`). |
| Colossus Key | `patakos_bosses:crystal_key` | Progression key | Forged at `key_altar` or `colossus_reward` (25%) | Opens `portal_pedestal` to `colossus_lair`. |
| Master Key | `patakos_bosses:master_key` | Progression key | Forged from 4 key parts at `key_altar` | Intermediate key upgraded into `crystal_key` at `key_altar`. |
| Terracotta Key Bit | `patakos_bosses:key_bit` | Key piece | `entities/terracotta_bandit` (70%) | 1 of 4 parts for `master_key`. |
| Golden Key Bow | `patakos_bosses:key_bow` | Key piece | `entities/wheat_knight` (70%) | 1 of 4 parts for `master_key`. |
| Amber Key Shank | `patakos_bosses:key_shank` | Key piece | `entities/hollow_sentinel` (70%) | 1 of 4 parts for `master_key`. |
| Frost Key Teeth | `patakos_bosses:key_teeth` | Key piece | `entities/frost_wendigo` (70%) | 1 of 4 parts for `master_key`. |
| Heart of War | `patakos_bosses:war_heart` | Divine relic | Wheat Knight (15%, `DivineMap.dropRelic`) | Crafts `patakos_bosses:marte_map`. |
| Fragment of Wisdom | `patakos_bosses:wisdom_fragment` | Divine relic | Hollow Sentinel (15%, `DivineMap.dropRelic`) | Crafts `patakos_bosses:minerva_map`. |
| Soul of the Underworld | `patakos_bosses:underworld_soul` | Divine relic | Frost Wendigo (15%, `DivineMap.dropRelic`) | Crafts `patakos_bosses:pluton_map`. |
| Essence of the Forge | `patakos_bosses:forge_essence` | Divine relic | Terracotta Bandit (15%, `DivineMap.dropRelic`) | Crafts `patakos_bosses:vulcano_map`. |
| Map of Mars | `patakos_bosses:marte_map` | Sanctuary map | Crafted (`war_heart` + `benitoite` + compass + diamond + paper) | Locates nearest `marte_sanctuary` within `16000` blocks. |
| Map of Minerva | `patakos_bosses:minerva_map` | Sanctuary map | Crafted (`wisdom_fragment` + `benitoite` + compass + diamond + paper) | Locates nearest `minerva_sanctuary` within `16000` blocks. |
| Map of Pluto | `patakos_bosses:pluton_map` | Sanctuary map | Crafted (`underworld_soul` + `benitoite` + compass + diamond + paper) | Locates nearest `pluton_sanctuary` within `16000` blocks. |
| Map of Vulcan | `patakos_bosses:vulcano_map` | Sanctuary map | Crafted (`forge_essence` + `benitoite` + compass + diamond + paper) | Locates nearest `vulcano_sanctuary` within `16000` blocks. |
| Mars Statuette | `patakos_bosses:marte_statuette` | Worship block | Crafted (`iron_sword` + `shield` + `polished_diorite`) | Grants Strength I + Resistance I (10 min). |
| Minerva Statuette | `patakos_bosses:minerva_statuette` | Worship block | Crafted (`writable_book` + `polished_diorite`) | Grants `patakos_bosses:minerva_wisdom` (10 min). |
| Pluto Statuette | `patakos_bosses:pluton_statuette` | Worship block | Crafted (`quartz` + `blackstone` + `polished_diorite`) | Grants `patakos_bosses:pluto_pact` (10 min). |
| Vulcan Statuette | `patakos_bosses:vulcano_statuette` | Worship block | Crafted (`anvil` + `polished_diorite`) | Grants Haste I (10 min). |
| Crystal Shard | `patakos_bosses:crystal_shard` | Visual / projectile item | Internal (`CrystalShard` rendering) | Used internally for shard projectiles. |
| Dynamite | `patakos_bosses:dynamite` | Visual / projectile item | Internal (`TerracottaBandit` `DYNAMITE`) | Item visual for bandit's dynamite `missile`. |
| Razor Leaf | `patakos_bosses:razor_leaf` | Visual / projectile item | Internal (`HollowSentinel` `LEAVES`) | Item visual for sentinel's leaf `missile`. |
| Crystal Colossus Spawn Egg | `patakos_bosses:crystal_colossus_spawn_egg` | Spawn egg | Creative | Spawns `patakos_bosses:crystal_colossus`. |
| Frost Wendigo Spawn Egg | `patakos_bosses:frost_wendigo_spawn_egg` | Spawn egg | Creative | Spawns `patakos_bosses:frost_wendigo`. |
| Hollow Sentinel Spawn Egg | `patakos_bosses:hollow_sentinel_spawn_egg` | Spawn egg | Creative | Spawns `patakos_bosses:hollow_sentinel`. |
| Terracotta Bandit Spawn Egg | `patakos_bosses:terracotta_bandit_spawn_egg` | Spawn egg | Creative | Spawns `patakos_bosses:terracotta_bandit`. |
| Wheat Knight Spawn Egg | `patakos_bosses:wheat_knight_spawn_egg` | Spawn egg | Creative | Spawns `patakos_bosses:wheat_knight`. |

## Abilities and progression

| Name | ID | Source | Effect |
| --- | --- | --- | --- |
| Wisdom of Minerva | `patakos_bosses:minerva_wisdom` | `patakos_bosses:minerva_statuette` | Grants `+50%` bonus XP (with stochastic rounding for fractional XP) on `PickupXp` (`Blessing.java:230-238`). |
| Pact of Pluto | `patakos_bosses:pluto_pact` | `patakos_bosses:pluton_statuette` | Calls `Lair.keep(player, ...)` on death to preserve items and XP once (`Blessing.java:246`). |

## Integrations

- **Companion mods:** [patakos-material](patakos-material.md) supplies `benitoite`, `onyx`, `malachite`, `jasper`, `rhodium_nugget`, `rhodium_ingot`, `lignum_vitae_seed`, and `#patakos_material:agarwood_logs`; [patakos-enchantments](patakos-enchantments.md) supplies `protection_fragment`, `arcane_seal`, `leaping`, and `magma_walker`; [patakos-legendary](patakos-legendary.md) supplies `legendary_core` (1% in `colossus_reward`).
- **`leylines_patches`:** `PatakosBossesConfigPathMixin` fixes `DivineMap`'s `botin.fijo` TOML config key path.
- **Runtime loot:** Both `colossus_reward` and `portal_room` include two runtime-injected unnamed pools of Simply Swords weapons (iron 0.1%, diamond 0.4%).

## Needs a runtime test

- Confirm whether `patakos_bosses:minerva_wisdom` gives exactly `+50%` XP on `PickupXp` and whether `patakos_bosses:pluto_pact` cleanly restores items/XP in combination with other death-handling mods (e.g., graves/corpse mods).
- Confirm that `patakos_bosses:spoils_chest` and `patakos_bosses:colossus_lair` ghost recovery behave cleanly on a dedicated multiplayer server.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/patakos-bosses/main/dev/alberto/patakos_bosses/`: `PatakosBossesMod.java`, `DivineMap.java`, `KeyAltar.java`, `PortalPedestal.java`, `LairPortalBlock.java`, `Lair.java`, `HeartBlock.java`, `CrystalColossus.java`, `Miniboss.java`, `FrostWendigo.java`, `HollowSentinel.java`, `TerracottaBandit.java`, `WheatKnight.java`, `Blessing.java`, `Devotion.java`, `DevotionConfig.java`, `SpoilsChest.java`, `ColossusChest.java`, `GodStatue.java`, `Statuette.java`, `CauldronPart.java`.
- Patch mixin: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/PatakosBossesConfigPathMixin.java`.
- Configs: `.cache/mod-reference/server-config/patakos_bosses.toml`, `.cache/mod-reference/server-config/patakos_bosses/devocion/{ajustes,catalogo,recompensas}.json`.
- Runtime data: `.cache/mod-reference/runtime/{recipes,loot,structure_sets,structures,dimensions}.json` and `docs/mods/reference/data/patakos-bosses.tsv`.
- Pack refs: `pack/config/ftbquests/quests/chapters/field_surveys.snbt`, `docs/installed/catalog.toml`.
