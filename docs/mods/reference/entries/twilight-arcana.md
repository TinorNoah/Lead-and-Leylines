+++
path = "mods/twilight-arcana.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Twilight Arcana - Twilight Forest x Iron's Spells

Adds the Twilight spell school, eight Twilight Forest boss-themed spells, the `Nagascale Staff`, and a global loot modifier that drops scrolls of those spells from Twilight Forest bosses and structure chests for Iron's Spells 'n Spellbooks.

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Nagascale Staff | `twilight_arcana:nagascale_staff` | Uncommon Iron's Spells `StaffItem` (stack size 1) in Iron's Spells' Equipment creative tab. Crafted (`crafting_shaped`, `twilight_arcana:nagascale_staff`, conditioned on `twilightforest` being loaded) from 2 `twilightforest:naga_scale`, 1 `irons_spellbooks:arcane_essence`, and 2 `minecraft:stick` (`" NE"`, `" SN"`, `"S  "`). Mainhand modifiers: +2 attack damage, −3 attack speed, +10% `twilight_arcana:twilight_spell_power` (`ADD_MULTIPLIED_BASE`), +50 `irons_spellbooks:max_mana` (`ADD_VALUE`); runtime pack data also adds `epicfight:stamina` −3, `epicfight_poise:poise_damage` +200, and `epicfight_poise:stance_damage` +10. |
| Ice Bomb (projectile item) | `twilight_arcana:ice_bomb` | Unobtainable visual proxy item (`new Item(new Properties())`, no recipe, loot, or creative tab entry) returned by `IceBombEntity#getItem` for `ThrownItemRenderer`. |
| Phantom Blade (projectile item) | `twilight_arcana:phantom_blade` | Unobtainable visual proxy item (`new Item(new Properties())`, no recipe, loot, or creative tab entry) returned by `PhantomBladeEntity#getItem` for `ThrownItemRenderer`. |

## Abilities and progression

### School and effect

| Name | ID | Notes |
| --- | --- | --- |
| Twilight | `twilight_arcana:twilight` | Iron's Spells `SchoolType` (color `#1FA39B`, cast sound `SoundRegistry.NATURE_CAST`), damage type `twilight_arcana:twilight_magic` (exhaustion `0.0`, scaling `when_caused_by_living_non_player`, message ID `twilight_magic`), focus tag `#twilight_arcana:twilight_focus`, attributes `twilight_arcana:twilight_spell_power` and `twilight_arcana:twilight_magic_resist` (both `MagicPercentAttribute`, base `1.0`, range `[-100.0, 100.0]`, syncable). |
| Phantom Shields | `twilight_arcana:phantom_shields` | Beneficial `MobEffect` (color `#9DB7FF`). Spawns orbiting `irons_spellbooks:wisp` (fallback `end_rod`) particles every 5 ticks (`amplifier + 1` wisps). Hit absorption is handled by `ShieldEvents#onAttack` on `LivingIncomingDamageEvent` (`EventPriority.HIGH`): absorbs hits > 2.0 damage that do not bypass invulnerability, unless the victim is invulnerable, blocking, in creative invulnerability, has `invulnerableTime > 10`, or takes fire damage while fire-immune or under Fire Resistance. Absorbed hits cancel damage, play `entity.shield.break`, spawn 12 `end_rod` particles, decrement the amplifier (keeping remaining duration) or remove the effect at amplifier 0, and store `twilight_arcana:shield_absorb` game time for a 10-tick cooldown during which further qualifying hits are still canceled without consuming another shield. |

### Spells

All eight spells extend `TwilightSpell`, which sets `allowCrafting(false)` and `allowLooting() = false`, so Iron's Spells' Scroll Forge and generic spell loot do not produce them. Friendly fire is blocked via `DamageSources.isFriendlyFireBetween` in both directions. Spell power formulas below use Iron's Spells' `getSpellPower(spellLevel, caster)` (scaled by spell power attributes).

| Name | ID | Notes |
| --- | --- | --- |
| Serpent Charge | `twilight_arcana:serpent_charge` | Common, max level 10, 10 s cooldown, Instant, mana `20 + 2/lvl`, power `1 + 1/lvl`. Dismounts caster (`stopRiding`), dashes horizontally in 0.25-block steps up to `6.0 + 0.5 × level` blocks (stepping up to 0.6 blocks over low obstacles, stopping at solid collisions), deals `5 + power` Twilight damage and knockback `1.0` once per entity hit, then teleports `ServerPlayer` to sync position. Dropped by Naga (lvl 6–10) and early/later TF chests. |
| Phantom Shields | `twilight_arcana:phantom_shields` | Common, max level 6, 30 s cooldown, Instant, mana `40 + 10/lvl`, power `1 + 0/lvl`. Applies `twilight_arcana:phantom_shields` for 600 ticks (30 s) with `1 + level / 2` shields (levels 1–6: 1, 2, 2, 3, 3, 4). Dropped by Twilight Lich (lvl 4–6) and Lich/later TF chests. |
| Ground Slam | `twilight_arcana:ground_slam` | Uncommon, max level 8, 30 s cooldown, Long (16 ticks), mana `70 + 5/lvl`, power `8 + 1/lvl`. Hits living non-allied entities with line of sight within radius `4.0 + 0.25 × level` for `4 + 0.75 × power` Twilight damage and Slowness II for 60 ticks (3 s). Dropped by Minoshroom (lvl 5–8), labyrinth, and troll chests. |
| Hydra Breath | `twilight_arcana:hydra_breath` | Uncommon, max level 10, 12 s cooldown, Continuous (100 ticks), mana `5 + 1/lvl`, power `0 + 1/lvl`. Every 10 caster ticks (`caster.tickCount % 10 == 0`), hits entities within 8 blocks inside a forward cone (`dot >= 0.9`, line of sight) for `1 + 0.75 × power` Twilight damage and ignites them for 3 s. Dropped by Hydra (lvl 6–10) and troll chests only. |
| Phantom Blades | `twilight_arcana:phantom_blades` | Rare, max level 8, 10 s cooldown, Instant, mana `10 + 2/lvl`, power `12 + 1/lvl`. Fires `1 + level / 2` (levels 1–8: 1, 2, 2, 3, 3, 4, 4, 5) `twilight_arcana:phantom_blade` projectiles in a 20° horizontal fan (`-10°` to `+10°`), each dealing `power × 0.5 × 0.4` (`0.2 × power`) Twilight damage with `setIFrames(0)` so multiple blades can hit the same target. Dropped by Knight Phantom (`entities/knight_phantom_defeated`, lvl 5–8), stronghold, dark tower, and troll chests. |
| Ur-Ghast Tears | `twilight_arcana:ur_ghast_tears` | Rare, max level 8, 12 s cooldown, Long (20 ticks), mana `30 + 5/lvl`, power `8 + 3/lvl`. Raycasts 24 blocks from eye (snapping down up to 64 blocks to a colliding surface on miss) and spawns a `twilight_arcana:tear_rain` lasting 120 ticks (6 s) with radius 4 blocks, dealing `1 + 0.07 × power` Twilight damage every 10 ticks. Dropped by Ur-Ghast (lvl 5–8), dark tower, and troll chests. |
| Ice Bomb | `twilight_arcana:ice_bomb` | Epic, max level 6, 25 s cooldown, Instant, mana `60 + 15/lvl`, power `1 + 1/lvl`. Launches a `twilight_arcana:ice_bomb` projectile dealing `5 + 5 × power` Twilight damage and Slowness III (80 ticks / 4 s) within a 4-block spherical radius (requires reach raycast, harms no blocks), leaving a `twilight_arcana:frost_patch`. Dropped by Alpha Yeti (lvl 4–6), aurora, and troll chests. |
| Frost Beam | `twilight_arcana:frost_beam` | Epic, max level 6, 15 s cooldown, Continuous (60 ticks), mana `5 + 1/lvl`, power `6 + 1/lvl`. Raycasts up to 16 blocks (stopping at collider blocks and the closest non-allied pickable living entity, excluding armor stands and spectators, with 0.3 box inflation). Every 10 caster ticks, deals `3 + 0.75 × power` Twilight damage and adds 40 frozen ticks (`setTicksFrozen`). Dropped by Snow Queen (lvl 4–6), aurora, and troll chests. |

### Spell entities

| Name | ID | Notes |
| --- | --- | --- |
| Phantom Blade | `twilight_arcana:phantom_blade` | `MISC`, `0.4×0.4`, fire-immune, tracking range 8, update interval 1. Extends `AbstractMagicProjectile`, speed `1.6F`, `setIFrames(0)` on hit, rendered via `ThrownItemRenderer` using `twilight_arcana:phantom_blade`. |
| Ice Bomb | `twilight_arcana:ice_bomb` | `MISC`, `0.5×0.5`, tracking range 8, update interval 1. Extends `AbstractMagicProjectile`, speed `1.3F`, rendered via `ThrownItemRenderer` using `twilight_arcana:ice_bomb`; spawns `twilight_arcana:frost_patch` on any hit and harms no blocks. |
| Frost Patch | `twilight_arcana:frost_patch` | `MISC`, `0.1×0.1`, fire-immune, no-physics, tracking range 8, update interval 20, `NoopRenderer`. Lasts 100 ticks (5 s); every 5 ticks applies Slowness I (30 ticks, ambient) within horizontal radius 3.0 and Y offset `[-1, +2]` passing `TearRainEntity#reaches`. |
| Tear Rain | `twilight_arcana:tear_rain` | `MISC`, `0.1×0.1`, fire-immune, no-physics, tracking range 8, update interval 20, `NoopRenderer`. Saves `Damage`, `Radius`, and `Duration` to NBT. Every 10 ticks damages non-allied living entities within horizontal `Radius` and Y offset `[-1, +4]` passing `reaches` (clips 1 block up from center, then to target eye position). |

## In this pack

- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` override or configure `twilight_arcana`.
- Runtime `twilight_arcana-server.toml` (identical in `.cache/mod-reference/server-config/` and the Prism instance) keeps all defaults: `bossScrolls = true`, `chestScrolls = true`, `chestScrollChance = 0.12`.
- All 33 `twilightforest:` loot tables referenced in `LootRules` exist in the installed `twilightforest-1.21.1-4.8.3345-universal.jar`:
  - **Bosses (8, guaranteed 1 scroll, level `max/2 + 1` to `max`)**: `entities/naga`, `entities/lich`, `entities/minoshroom`, `entities/hydra`, `entities/knight_phantom_defeated`, `entities/ur_ghast`, `entities/alpha_yeti`, `entities/snow_queen`.
  - **Chests (25, 12% chance per loot table roll, level `1` to `max/2`)**:
    - Early (`serpent_charge`): `hill_1`, `hill_2`, `hill_3`, `hedge_maze`, `well`, `fancy_well`, `chests/basement`, `foundation_basement`, `graveyard`, `tree_cache`.
    - Lich (`serpent_charge`, `phantom_shields`): `chests/tower_library`, `chests/tower_room`.
    - Labyrinth (`serpent_charge`, `phantom_shields`, `ground_slam`): `labyrinth_dead_end`, `labyrinth_room`, `labyrinth_vault`, `labyrinth_vault_jackpot`.
    - Stronghold (`serpent_charge`, `phantom_shields`, `phantom_blades`): `stronghold_cache`, `stronghold_room`.
    - Dark Tower (`serpent_charge`, `phantom_shields`, `phantom_blades`, `ur_ghast_tears`): `darktower_cache`, `darktower_key`.
    - Aurora (`serpent_charge`, `phantom_shields`, `ice_bomb`, `frost_beam`): `aurora_cache`, `aurora_room`.
    - Troll (all 8 spells): `troll_garden`, `troll_vault`, `troll_vault_with_lamp`.

### Problems found

- **Empty focus tag:** `data/twilight_arcana/tags/item/twilight_focus.json` ships as `{ "values": [] }` and nothing in `pack/` adds items to it, so although `data/irons_spellbooks/tags/item/school_focus.json` includes `#twilight_arcana:twilight_focus`, no item acts as a Twilight school focus.
- **Unregistered item assets:** The jar includes models and textures for `affinity_ring_twilight` and `scroll_twilight` under `assets/twilight_arcana/`, neither of which is registered in `ModItems.java`. (Scrolls dropped by `ScrollLootModifier` use `irons_spellbooks:scroll`.)

## Technical behaviour

- **Attributes:** `TwilightArcana#attachAttributes` attaches both `twilight_arcana:twilight_spell_power` and `twilight_arcana:twilight_magic_resist` to every `EntityType`.
- **Loot modifier:** `data/neoforge/loot_modifiers/global_loot_modifiers.json` registers `twilight_arcana:scrolls` (`ScrollLootModifier`, empty conditions), matching `context.getQueriedLootTableId()` against `LootRules`. On `ServerStartedEvent`, `ModLoot#warnMissingTables` logs a warning for any missing `LootRules` table.
- **Damage type tag:** `data/twilight_arcana/tags/damage_type/twilight_magic.json` contains only `twilight_arcana:twilight_magic` (not added to vanilla damage-type tags in this jar).
- **Client setup:** `ClientSetup` registers `ThrownItemRenderer(ctx, 1.0F, true)` for `phantom_blade` and `ice_bomb`, and `NoopRenderer` for `frost_patch` and `tear_rain`.
- **No mixins, access transformers, or jar-in-jar dependencies.**

## Integrations

- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (required `[1.21.1-3.16,)`, pack ships `irons_spellbooks-1.21.1-3.16.5.jar`): registers school, 8 spells, `StaffItem`, uses `irons_spellbooks:scroll`, `DamageSources`, `irons_spellbooks:snowflake`/`wisp`/`fog` particles (with vanilla fallbacks via `Fx#particle`), and `SoundRegistry.NATURE_CAST`.
- [The Twilight Forest](the-twilight-forest.md) (required `[4.8,)`, pack ships `twilightforest-1.21.1-4.8.3345-universal.jar`): boss/chest scroll loot tables and `twilightforest:naga_scale` for `nagascale_staff`.
- [Curios API](curios.md) (required `[9.5,)`, pack ships `curios-neoforge-9.6.1-1.21.1.jar`).
- Runtime-generated compatibility entries exist in `.cache/mod-reference/server-config/attributefix/` (range modification disabled, default bounds) and `apotheosis_balance/attributes.cfg` for `twilight_arcana:twilight_spell_power`, `twilight_arcana:twilight_magic_resist`, and the `additional_attributes` school/innate-spell entries for all 8 spells. Epic Fight and Epic Fight Poise attach melee/stamina/poise modifiers to `twilight_arcana:nagascale_staff` at runtime.

## Needs a runtime test

- Verify in-game scroll drop rates and spell-level ranges across all 8 Twilight Forest bosses (especially `entities/knight_phantom_defeated`) and representative chest tables.
- Verify `twilight_arcana:phantom_shields` interaction with Iron's Spells shields/armor damage reductions and Epic Fight combat hits (high-priority `LivingIncomingDamageEvent` cancellation and 10-tick cooldown).
- Confirm `Hydra Breath` and `Frost Beam` hit cadence (`caster.tickCount % 10 == 0`) feels responsive and `Serpent Charge` does not clip through walls or trigger movement anti-cheat on the server.
- Confirm `Nagascale Staff` renders and fights properly with Epic Fight animations/poise values.

## Evidence

- Packwiz entry: `pack/mods/twilight-arcana.pw.toml` (`twilight_arcana-0.0.1.jar`, `sha1:3cd56d0b797f65ec927e930ff0e4fc8d2eea4135`, CurseForge project `1891365`, file `10572691`, side `both`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `assets/twilight_arcana/lang/en_us.json`, `assets/twilight_arcana/models/item/*.json`, and all JSON files under `data/` in `.cache/mod-files/3cd56d0b797f65ec927e930ff0e4fc8d2eea4135` (96 entries; no mixins, ATs, or jarjar).
- Decompiled source: all 28 `.java` files under `.cache/mod-reference/src/twilight-arcana/main/dev/kubas/twilightarcana/`.
- Dependency check: all 33 `LootRules` loot tables verified present in `twilightforest-1.21.1-4.8.3345-universal.jar` (Prism instance).
- Pack & runtime data: `docs/mods/reference/data/twilight-arcana.tsv`, `python3 scripts/mod_reference.py show` for `twilight_arcana:{nagascale_staff,ice_bomb,phantom_blade}`, `.cache/mod-reference/server-config/twilight_arcana-server.toml`, `.cache/mod-reference/server-config/attributefix/{twilight_arcana,additional_attributes/*/twilight_arcana}/*.json`, `.cache/mod-reference/server-config/apotheosis_balance/attributes.cfg`, and Prism `config/twilight_arcana-server.toml`.
