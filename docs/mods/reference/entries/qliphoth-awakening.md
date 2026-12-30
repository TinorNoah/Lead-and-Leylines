+++
path = "mods/qliphoth-awakening.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-28
gaps = []
+++

# Qliphoth Awakening

Adds three puzzle-driven arena bosses (Chesed, Malkuth, and Geburah), an unfinished fourth boss (Netzach), three locator eyes, three augment cores that attach to weapons or armor in a crafting table, two boss gadgets, and a guide book (`qliphothic_codex`). Its boss drops are wired directly into this pack's Act I and Act II progression recipes and quests.

## In this pack

- Build `fdbosses-3.2-1.21.1.jar`, both sides, requires [FDLib](fdlib.md).
- Runtime config (`.cache/mod-reference/server-config/fdbosses/bosses.json`) uses defaults: `bossesDespawn = false`, difficulty damage multipliers (`0.5` peaceful, `0.75` easy, `1.0` normal, `1.25` hard), and arena block-break whitelist matching `(grave)|(tomb)` and `^tombstone:grave_simple$`.
- **Pack recipes** (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):
  - `lead_leylines:cross_titan_insigna` requires `fdbosses:fire_and_ice_core`.
  - `lead_leylines:keystone_4_chromatic` requires `fdbosses:fire_and_ice_core` and `fdbosses:justice_core`.
  - `kubejs:fracture_seal_calamity` requires `fdbosses:lightning_core`.
- **Quests**: `pack/config/ftbquests/quests/chapters/act1_chromatic_abyss.snbt` asks for `fdbosses:fire_and_ice_core` and `fdbosses:justice_core`.
- **Gateways**: `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/gauntlet_of_rupture.json` spawns `fdbosses:fire_malkuth_warrior` and `fdbosses:ice_malkuth_warrior` ([Gateways to Eternity](gateways-to-eternity.md)).
- **Structure spacing**: [Structurify](structurify.md) doubles spacing and separation across the pack, reflected in the runtime values below.
- **No villager trades**: neither `VillagerTradesEvent` nor `WandererTradesEvent` appears in the jar.
- **Hardmode note**: Because Chesed, Malkuth, and Geburah are defeated by hit counters or survival mechanics rather than raw HP pools, [Armageddon](armageddon.md)'s 2.5× HP scaling does not significantly lengthen them, though its 2× damage multiplier applies if they are not exempt.

### Problems found

1. **Geburah (`justice_core`) is gated behind the End, while Act I Chapter 4 asks for it.** `fdbosses:geburah_arena` generates only in End biomes (`minecraft:end_highlands`, `minecraft:end_midlands`, 9 [BetterEnd](betterend-neoforge.md) biomes, 3 Nullscape biomes). However, `pack/config/ftbquests/quests/chapters/act1_chromatic_abyss.snbt` and `lead_leylines:keystone_4_chromatic` (needed for `leyline_anchor_core` → `armageddon_mod:the_key_of_doom`) require `fdbosses:justice_core`, dropped only by Geburah. The pack locks the End behind the Elvenite Paladin (which also has Armageddon's circular `enter_the_end` bug; see [Armageddon](armageddon.md)).
2. **Netzach is unfinished WIP content.** `fdbosses:netzach` and four `netzach_*` attack entities are registered in code, but have no structure, spawner, loot table, eye item, or creative tab entry in 3.2.
3. **Unobtainable / debug / internal items.** `fdbosses:debug`, `fdbosses:no_entity_spawn_block`, `fdbosses:geburah_respite_point` (no code reference outside `BossItems`), `fdbosses:malkuth_cannon_repair_material_{fire,ice}` (renderer sprites only), and `fdbosses:geburah_explosive_crystal` (boss-fight hazard placed into player inventories).
4. **Empty `CraftingMenuMixin`.** `CraftingMenuMixin.java` is an empty stub; core attachment uses the `fdbosses:weapon_core` recipe serializer (`CoreRecipe`) instead.

## Bosses, raids and events

All three active bosses protect their arena within ±100 blocks of the boss spawner (blocking placement and breaking except graves/tombstones matched by `blocksAllowedToBreakInArena`).

| Boss | ID | Fight model (config) | Arena / trigger | Attacks and drops |
|---|---|---|---|---|
| Chesed | `fdbosses:chesed` | **Hit-counter** (`chesedMaxHits = 10`). Phase 2 caps player HP at `10` and adds `+50` HP to monoliths | `chesed_arena` (`chesed_boss_spawner`) | Anti-flight: anyone `> 3` blk above Chesed's feet takes `33%` current HP (`electrifiedAirInstadeathHP = 4.0`). Attacks: electric spheres (10), rays (10), rockfall (5/10), roll (8), block throw (10), fire trail (2), final attack (+30%/monolith). Drops `lightning_core`, `phase_sphere`, `chesed_trophy` |
| Malkuth | `fdbosses:malkuth` | **Hit-counter** (`malkuthMaxHits = 10`). `nonWeakToDamageReduction = 100%` unless weakened via arena mechanics | `malkuth_arena` (`malkuth_boss_spawner`) | Slash/arc/pull-punch (20), cannon (20), floor (20), earthshatter/crush/impaling doom (30), side rocks (40), fireballs (50), chainpunch cd 150 ticks. Drops `fire_and_ice_core`, `malkuth_fist`, `malkuth_trophy` |
| Geburah | `fdbosses:geburah` | **Invulnerable to direct damage** (`hurt` accepts only `GENERIC_KILL` / `FELL_OUT_OF_WORLD`). Trial of **Eternal Judge** (`maxPlayerSins = 5` → instant death) | `geburah_arena` (`geburah_boss_spawner`) | Declares rotating sins (`jumping_sin`, `move_clockwise_sin`, `move_counterclockwise_sin`, `pressed_too_many_buttons`, `crystal_of_sin`, `kill_entity_sin`, `stay_still_sin`); fleeing or flying is always a sin. Core ray (20), rotating laser (25), predictive laser (30), justice hammer (40), judgement bird (15), earthquake/cannon (30), ultimate cuts current HP by `50%`. Drops `justice_core`, `divine_gear`, `geburah_trophy`, `polished_justicestone` |
| Netzach *(WIP)* | `fdbosses:netzach` | Unfinished boss (20 HP stub) | **No arena or spawner** | Registers `netzach_{aerial_gear,clock_pendulum,gear_crush,rolling_gear}` entities; no loot table |

## Creatures and NPCs

| Name | ID | Health / damage | Where / role | Drops |
|---|---|---|---|---|
| Malkuth Warrior (Fire) | `fdbosses:fire_malkuth_warrior` | 60 / 10 (config) | `malkuth_arena`; pack `gauntlet_of_rupture` gateway | Blaze powder, iron ingot |
| Malkuth Warrior (Ice) | `fdbosses:ice_malkuth_warrior` | 60 / 10 (config) | `malkuth_arena`; pack `gauntlet_of_rupture` gateway | Blue ice, iron ingot |
| Chesed Monolith | `fdbosses:chesed_monolith` | 50 (+50 phase 2) | Chesed arena mechanic | None |
| Condensed Lightning | `fdbosses:chesed_crystal` | 20 | Chesed arena mechanic | None |
| Boss spawners (3) | `fdbosses:{chesed,geburah,malkuth}_boss_spawner` | misc | Arena spawner entities (also anchor arena protection) | None |
| Arena helper entities | `fdbosses:{chesed_electric_sphere,chesed_ray_reflector,chesed_vertical_ray_attack,geburah_bell,judgement_bird,malkuth_cannon,malkuth_chain}` | 2–20 | Boss fight props, bells, reflectors, cannons, and chains | None |
| Eye projectiles (3) | `fdbosses:{eye_of_chesed,eye_of_geburah,eye_of_malkuth}` | misc | Thrown locator eyes | None |
| Attack / hazard entities | `fdbosses:{backtrack_entity,block_projectile,chesed_falling_block,chesed_fire_trail,chesed_kinetic_field,chesed_mini_ray,chesed_one_shot_vertical_ray_attack,divine_gear,earth_shatter,flying_block,flying_sword,geburah_casting_circle_chain_trap,geburah_casting_circle_judgement_bird,geburah_casting_circle_ray,geburah_casting_circle_sin_crystal,geburah_chain_trap,geburah_chain_trap_summon_projectile,geburah_earthquake,geburah_judgement_ball,geburah_opening_floor,geburah_sin_crystal,justice_hammer,malkuth_boulder,malkuth_cannon_projectile,malkuth_crush,malkuth_earthquake,malkuth_fireball,malkuth_fist_chain,malkuth_floor,malkuth_giant_sword_slash,malkuth_platform,malkuth_player_fireball,malkuth_repair_crystal,malkuth_repair_entity,malkuth_slash,netzach_aerial_gear,netzach_clock_pendulum,netzach_gear_crush,netzach_rolling_gear,radial_earthquake,sector_attack}` | misc | Projectiles, casting circles, traps, chains, earthquakes, turrets, and WIP Netzach attacks | None |

## Dimensions, biomes and structures

Final runtime spacing/separation values reflect [Structurify](structurify.md)'s 2× doubling.

| Structure | ID | Spacing / separation | Biomes | Boss / loot |
|---|---|---|---|---|
| Chesed Arena | `fdbosses:chesed_arena` | 200 / 100 | 297 Overworld/modded biomes | Chesed; `chesed_dungeon/base_chest` |
| Malkuth Arena | `fdbosses:malkuth_arena` | 200 / 160 | 7 deep ocean biomes | Malkuth, Fire/Ice Malkuth Warriors; `malkuth_dungeon/{fire,ice}_chest` |
| Geburah Arena | `fdbosses:geburah_arena` | 200 / 100 | 14 End biomes (`end_highlands`, `end_midlands`, 9 [BetterEnd](betterend-neoforge.md), 3 Nullscape) | Geburah |

## Items and gear

### Boss cores, gadgets, eyes, and codex

Cores attach to gear in a crafting table via `fdbosses:weapon_core` (`CoreRecipe`).

| Name | ID | Effect / stats (from `bosses.json`) | Source |
|---|---|---|---|
| Lightning Core | `fdbosses:lightning_core` | Attach to any weapon: `33%` chance on hit to strike with Chesed lightning (`100%` weapon dmg) and inflict `shocked` (`200` ticks). Required for `fracture_seal_calamity` | Chesed drop |
| Fire and Ice Core | `fdbosses:fire_and_ice_core` | Attach to any damage-dealing item: use to fire Malkuth fireball (`200%` tool dmg, ignites); crouch-use for iceball (slows). `100` tick / 5 s cd. Required for `cross_titan_insigna`, `keystone_4_chromatic` | Malkuth drop |
| Justice Core | `fdbosses:justice_core` | Attach to any armor (non-stackable): `15%` damage reduction and caps incoming damage at the last damage taken after resistances. Required for `keystone_4_chromatic` | Geburah drop |
| Phase Sphere | `fdbosses:phase_sphere` | Phase through blocks at high speed (`200` tick duration, `100` tick cd). Immune to suffocation only — mobs can still hit you | Chesed drop |
| Emberfrost Gauntlet | `fdbosses:malkuth_fist` | **Main hand**: block grapple + crush (`15` dmg); aim down on ground to launch upward. **Offhand**: entity grapple + auto-attack + knockback. Moving offhand → mainhand resets cd (`60` ticks) | Malkuth drop |
| Divine Gear | `fdbosses:divine_gear` | Deploys turret attacking **any** nearby mob (prioritizes last attacked target): `25` dmg, `60` tick interval, `500` tick lifetime, `25` blk radius, `3` charges (`500` tick replenish) | Geburah drop |
| Boss Eyes (3) | `fdbosses:eye_of_{chesed,geburah,malkuth}` | Reusable/thrown structure locators. Crafted from Ender Eye + sculk / gold+polished blackstone bricks / ice+magma block. Used in [Theoretical Sciences](theoretical-sciences.md) recipes | Craft |
| Qliphothic Codex | `fdbosses:qliphothic_codex` | In-game guide book (book + glowstone dust + logs) | Craft |
| Trophies (3) | `fdbosses:{chesed,geburah,malkuth}_trophy` | Decorative boss trophies | Boss drops / mined |

### Building blocks, internal items, and spawn eggs

| Group | ID | Purpose / source |
|---|---|---|
| Justicestone family | `fdbosses:{chiseled_justicestone_bricks,justicestone_beam,justicestone_bricks,justicestone_bricks_slab,justicestone_column,justicestone_column_wall,justicestone_stairs,justicestone_wall,polished_justicestone,polished_justicestone_slab,polished_justicestone_stairs}` | Decorative stone blocks dropped by Geburah, mined, crafted, or polished ([Create: Dragons Plus](create-dragons-plus.md)) |
| Arena / debug / internal items | `fdbosses:{debug,geburah_explosive_crystal,geburah_respite_point,malkuth_cannon_repair_material_fire,malkuth_cannon_repair_material_ice,no_entity_spawn_block}` | `geburah_explosive_crystal` (450 dur., explodes in inventory if not handled during Geburah); others are debug, unused, or renderer items |
| Spawn eggs (2) | `fdbosses:malkuth_{fire,ice}_warrior_spawn_egg` | Creative-only spawn eggs |

## Abilities and progression

Status effects (7):

| Effect | ID | Behavior |
|---|---|---|
| Chesed Darken | `fdbosses:chesed_darken` | Darkness visual state during Chesed fight (raw lang key) |
| Chesed Gaze | `fdbosses:chesed_gaze` | Extreme blindness |
| Energized | `fdbosses:chesed_energized` | Negates Chesed ray damage (reduces level by 1 per hit; cleared if hitting a reflector). Charges nearby ray reflectors |
| Shocked | `fdbosses:shocked` | Reduces outgoing damage by `25%` (`shockDamageReductionPercent`) |
| Mark of a Knight | `fdbosses:knight` | Marks players dueling Malkuth |
| Mark of a Coward | `fdbosses:coward` | Immediately kills the player when it expires |
| Sinner | `fdbosses:sinner` | Tracks Geburah sin counter (`5` sins → instant death) |

## Technical behaviour

- **Mixins** (`fdbosses.mixins.json`):
  - `BeardifierMixin`, `JigsawPlacementMixin`: custom structure terrain blending and rotation.
  - `EntityMixin`: injects arena/boss collider shapes (`BossCommonMixinHandle.entityCollidersMixin`).
  - `PlayerMixin`: prevents dismounting `MalkuthChainEntity`, `GeburahChainTrapEntity`, or `Undismountable`; hooks `actuallyHurt` for boss/core logic; runs `PhaseSphereHandler` each tick.
  - `CraftingMenuMixin`: empty stub. `LivingEntityAccessor`: exposes `damageContainers`.
  - Client: `GameRendererMixin` (darkness calculation), `InputMixin` (blocks jumping under Geburah's Sin of Jumping), `LocalPlayerMixin` (restores movement speed while using `phase_sphere`), `IrisRenderingPipelineAccessor` (exposes Iris render targets).

## Integrations

| Mod | Connection |
|---|---|
| [FDLib](fdlib.md) | Hard dependency |
| [Armageddon](armageddon.md) | Pack uses `fire_and_ice_core` in `cross_titan_insigna`, `justice_core` in `keystone_4_chromatic`, and `lightning_core` in `fracture_seal_calamity` |
| [Theoretical Sciences](theoretical-sciences.md) | Consumes `eye_of_chesed`, `justice_core`, and other boss drops in 14+ late-game recipes |
| [Gateways to Eternity](gateways-to-eternity.md) | Pack's `gauntlet_of_rupture` gateway spawns Fire and Ice Malkuth Warriors |
| [BetterEnd](betterend-neoforge.md) | Hosts 9 of Geburah Arena's 14 biomes |
| [Create: Dragons Plus](create-dragons-plus.md) | Sandpaper polishing recipe for `justicestone_stairs` |
| [Structurify](structurify.md) | Doubles structure spacing |

## Needs a runtime test

- Confirm whether `fdbosses:geburah_arena` is unreachable until after the Elvenite Paladin in survival (and whether any mod/teleport bypasses the End lock).
- Confirm whether `BossEvents` arena protection blocks players from placing graves or using gadgets inside boss arenas.

## Evidence

- Jar `fdbosses-3.2-1.21.1.jar` (`sha1:e42079e55eb25ba1fc0b16ce86c627b7a3d36fdb`), `.cache/mod-reference/server-config/fdbosses/bosses.json`.
- Code: `ChesedEntity.java:201,372-391,491,526-530`, `MalkuthEntity.java:241-242,561,2072`, `GeburahEntity.java:749-757,1371-1373`, `GeburahSins.java`, `BossEffects.java`, `BossRecipeSerializers.java`, `BossEvents.java:141-145,308-312`, `BossItems.java`.
- Mixins: `BeardifierMixin.java`, `CraftingMenuMixin.java`, `EntityMixin.java`, `JigsawPlacementMixin.java`, `PlayerMixin.java`, `GameRendererMixin.java`, `InputMixin.java`, `LocalPlayerMixin.java`.
- Pack overrides: `pack/kubejs/server_scripts/fractured_realities_recipes.js:309,417,422,494`, `pack/config/ftbquests/quests/chapters/act1_chromatic_abyss.snbt:146-151`, `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/gauntlet_of_rupture.json`, runtime `structure_biomes.json`, `recipes.json`, `loot.json`.
