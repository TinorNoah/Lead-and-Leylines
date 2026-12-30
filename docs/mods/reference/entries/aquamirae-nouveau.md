+++
path = "mods/aquamirae-nouveau.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Aquamirae & Nouveau

Independent [Aquamirae](aquamirae.md) integration for [Ars Nouveau](ars-nouveau.md) built on [Ars Conflux](ars-conflux.md) (`aquamirae-nouveau-0.1.4-mc1.21.1-neoforge.jar`, `both` sides, MIT). It adds 12 Tier-1 Ars Nouveau glyphs (9 effect glyphs and 3 projectile-replacement augments), 2 beneficial aura mob effects, and 3 projectile entities, reusing Aquamirae's native textures, effects, sounds, and ability classes rather than bundling assets.

## In this pack

- **Build:** `aquamirae-nouveau-0.1.4-mc1.21.1-neoforge.jar` (`sha1:46d17ebdcd9a28fb9da546422893ec65d90add29`), CurseForge project `1767657` / file `10212459`, side `both`.
- **Required dependencies:** `minecraft [1.21.1]`, `neoforge [21.1.250,21.2)`, `ars_nouveau [5.13.1,6)`, `ars_conflux [0.1.47,0.2)`, `aquamirae [7.2.11,7.3)`.
- **No pack overrides or scripts:** Zero matches under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`. Runtime server config `.cache/mod-reference/server-config/aquamirae_nouveau-server.toml` matches the Prism instance config byte-for-byte with all defaults:
  - `[mana]`: `amplify = 10` per written Amplify augment (see per-glyph mana values in the table below).
  - `[duration]`: `extendTicks = 200` (10 s) per Extend Time augment.
  - `[shatterBursts]`: `armorExtraDamage = 2.0`, `healthExtraDamage = 2.0`.
  - `[creatureActions]`: `biteDamage = 8.0`, `roarUpkeep = 12`, `vortexUpkeep = 16`, `roarMaxTicks = 300`, `vortexMaxTicks = 400`, `roarRecoverySeconds = 20`, `vortexRecoverySeconds = 15`.
  - `[cooldowns]`: `enabled = true`, `creativeCooldown = false`.
- **Per-glyph Ars Nouveau configs:** Generated under `aquamirae_nouveau/glyph_*.toml` with defaults (`enabled = true`, `cost = 0`, `starter = false`, `per_spell_limit = 2147483647`, `glyph_tier = 1`, empty `augment_limits`/`augment_cost_overrides`/`invalid_combos`). Actual mana costs are billed via Ars Conflux `ResourceCharge` from `aquamirae_nouveau-server.toml` rather than Ars Nouveau's static glyph `cost`.
- **Runtime tags:** All 12 glyphs are included in `#ars_additions:forgotten_knowledge` (from Ars Additions).
- **Obtainability:** Every glyph has an `ars_nouveau:glyph` recipe (`exp: 27`) combining `1x ars_nouveau:source_gem` with one Aquamirae item; all 12 Aquamirae input items are obtainable in this pack (see [Aquamirae](aquamirae.md)).

### Problems found

1. **No standalone `Health Shatter` glyph for `Health Burst`.** `NativeAbilities.supports(Ability)` explicitly excludes `Ability.HEALTH_SHATTER` (`return ability != Ability.HEALTH_SHATTER;`) even though `Ability` and `ArsSchoolAssignments` define it. `aquamirae_nouveau:glyph_health_burst` can therefore only trigger against a target that already has 10 stacks of `aquamirae:health_shatter` applied by Aquamirae's `aquamirae:shatterblade` weapon.
2. **Missing entity translation keys.** `aquamirae_nouveau:spell_abyssal_shard`, `aquamirae_nouveau:spell_maze_rose`, and `aquamirae_nouveau:spell_terrible_chakram` have no `entity.aquamirae_nouveau.*` keys in `assets/aquamirae_nouveau/lang/en_us.json`, displaying raw keys where entity names are rendered.
3. **Global relabel of Ars Nouveau's Necromancy school.** `assets/aquamirae_nouveau/lang/en_us.json` sets `"ars_nouveau.school.necromancy": "Anima"`, overriding the school display name client-wide beyond this addon's glyphs.
4. **Minor mixin metadata mismatch.** `aquamirae_nouveau_chakram.mixins.json` declares `"compatibilityLevel": "JAVA_17"` while `aquamirae_nouveau.mixins.json` declares `"JAVA_21"` (harmless on Java 21, worth noting).

## Abilities and progression

All 12 glyphs are `SpellTier.ONE`, have `getDefaultManaCost() = 0` (Ars Conflux bills `[mana]` defaults below), and require `1x ars_nouveau:source_gem` plus the listed Aquamirae item (`ars_nouveau:glyph`, `exp: 27`). Compatible augments include Ars Conflux reductions (`Dampen` / `Duration Down`) via `AugmentSupport.withReductions(...)` except where noted.

| Name | ID | Type / school | Cost / cooldown | Recipe input | Effect & scaling |
|---|---|---|---|---|---|
| Armor Shatter | `aquamirae_nouveau:glyph_armor_shatter` | Effect / Manipulation | 40 mana / 2 s | `aquamirae:shatterspike` | Applies stacking `aquamirae:armor_shatter` (cap 5 levels; 12 s base). Amplify adds levels; Extend Time adds 10 s. |
| Armor Burst | `aquamirae_nouveau:glyph_armor_burst` | Effect (`IDamageEffect`) / Manipulation | 20 mana / 3 s | `aquamirae:shatterspike` | Calls `ShatterspikeFullAbility.SHARED` (requires 5 `armor_shatter` stacks; 6.0 native bonus) + `2.0` bridge damage (`8.0` total) as `GENERIC_SPELL_DAMAGE`. No augments. |
| Health Burst | `aquamirae_nouveau:glyph_health_burst` | Effect (`IDamageEffect`) / Anima (Necromancy) | 15 mana / 3 s | `aquamirae:shatterblade` | Calls `ShatterbladeFullAbility.SHARED` (requires 10 `health_shatter` stacks from `shatterblade`; 4.0 native bonus) + `2.0` bridge damage (`6.0` total) as `GENERIC_SPELL_DAMAGE`. No augments. |
| Fury of the Depths | `aquamirae_nouveau:glyph_fury_of_the_depths` | Effect / Abjuration | 60 mana / 5 s | `aquamirae:esca` | Applies `aquamirae:fury_of_the_depths` (non-stacking, cap 5; 30 s base). Amplify adds levels; Extend Time adds 10 s. |
| Resilience of the Depths | `aquamirae_nouveau:glyph_resilience_of_the_depths` | Effect / Abjuration | 60 mana / 5 s | `aquamirae:cooked_spinefish` | Applies `aquamirae:resilience_of_the_depths` (non-stacking, cap 5; 30 s base). Amplify adds levels; Extend Time adds 10 s. |
| Scyphoid Sting | `aquamirae_nouveau:glyph_scyphoid_sting` | Effect / Elemental Water | 40 mana / 5 s | `aquamirae:jellyfish_jelly` | Inflicts Poison III (Amplify up to V) via `AquamiraeHelper.doPoison` and Blindness I for 3 s base (+10 s per Extend Time). Ignores allies, `AbyssalScyphoid`, and `Anglerfish`. |
| Siphoning Bite | `aquamirae_nouveau:glyph_eel_bite` | Effect (`IDamageEffect`) / Anima (Necromancy) | 140 mana / 5 s | `aquamirae:sharp_bones` | Deals `8.0` base `GENERIC_SPELL_DAMAGE` (+`EffectHarm.AMP_VALUE` per Amplify, fallback `2.0`, cap `1000000.0`), heals `damageOwner` for `2x` actual HP lost, and poisons target (Poison III, 5 s base, +10 s per Extend Time). |
| Eel Roar | `aquamirae_nouveau:glyph_eel_roar` | Aura effect / Elemental Air | 80 mana (+12/s) / 30 s grant, 20 s recovery | `aquamirae:dead_sea_scroll` | Grants `aquamirae_nouveau:eel_roar` to an ally (5 s base, max 15 s; Extend Time +10 s). Pulses forward cone (`dot >= 0.7071`, range `sqrt(150) ≈ 12.25` + `2x` AOE, cap 32): knockback, Slowness II & Darkness II (10 s), and `ticksFrozen + 1`. |
| Cornelia's Vortex | `aquamirae_nouveau:glyph_cornelia_vortex` | Aura effect / Elemental Water + Manipulation | 120 mana (+16/s) / 45 s grant, 15 s recovery | `aquamirae:frozen_key` | Grants `aquamirae_nouveau:cornelia_vortex` to an ally (10 s base, max 20 s; Extend Time +10 s). Range `10 + 2x` AOE (cap 32). Swirls non-ally targets with `maxHealth <= 100 + 50x amp` (min 1, amp clamped `[-18, 18]`) at 5-block radius, then pushes outward on final tick. |
| Abyssal Shard | `aquamirae_nouveau:glyph_abyssal_shard` | Projectile form augment / Elemental Water + Manipulation | 80 mana (+10/amp) / 2 s | `aquamirae:dreadwake` | Replaces an Ars Nouveau projectile carrier with `aquamirae_nouveau:spell_abyssal_shard` (native Weakness 50t, splits into 3 fragments on break). Amplify scales shard size `min(2.0, 1.0 + max(0.0, amp) * 0.2)`. |
| Terrible Chakram | `aquamirae_nouveau:glyph_terrible_chakram` | Projectile form augment / Conjuration | 40 mana / 3 s | `aquamirae:terrible_chakram` | Replaces a projectile carrier with returning `aquamirae_nouveau:spell_terrible_chakram` (native Poison 60t, ignores allies). Accepts Accelerate only; does not charge extra Amplify mana. |
| Maze Rose | `aquamirae_nouveau:glyph_maze_rose` | Projectile form augment / Conjuration + Manipulation | 50 mana / 5 s | `aquamirae:maze_rose` | Replaces a projectile carrier with returning `aquamirae_nouveau:spell_maze_rose` (tracks non-ally monsters, native Levitation 10t). Accepts Accelerate only; does not charge extra Amplify mana. |

### Status effects and projectile entities

| Name | ID | Kind / details |
|---|---|---|
| Eel Roar | `aquamirae_nouveau:eel_roar` | Beneficial `MobEffect` (color `#597C8C`). Atlas maps sprite to `aquamirae:item/dead_sea_scroll`. Cleared on orphan check or aura end. |
| Cornelia's Vortex | `aquamirae_nouveau:cornelia_vortex` | Beneficial `MobEffect` (color `#87DFCA`). Atlas maps sprite to `aquamirae:item/frozen_key`. Cleared on orphan check or aura end. |
| Spell Abyssal Shard | `aquamirae_nouveau:spell_abyssal_shard` | `MISC` projectile entity (`0.4x0.4`, tracking range `8`, interval `1`), rendered via `AbyssalShardRenderer`. Extends `AbyssalShard` and implements `CarrierProxy`. Missing lang key. |
| Spell Terrible Chakram | `aquamirae_nouveau:spell_terrible_chakram` | `MISC` projectile entity (`1.2x0.6`, tracking range `64`, interval `1`), rendered via `TerribleChakramRenderer`. Extends `TerribleChakram` and implements `ChakramPayload`. Missing lang key. |
| Spell Maze Rose | `aquamirae_nouveau:spell_maze_rose` | `MISC` projectile entity (`1.2x0.6`, tracking range `64`, interval `1`), rendered via `MazeRoseRenderer`. Extends `MazeRose` and implements `ChakramPayload`. Missing lang key. |

## Technical behaviour

- **Assets:** No `assets/aquamirae_nouveau/textures/` directory exists. All 12 item models point `layer0` to `aquamirae:item/*` textures, and `assets/minecraft/atlases/mob_effects.json` pulls the 2 aura effect sprites from `aquamirae:item/dead_sea_scroll` and `aquamirae:item/frozen_key`.
- **Mixins (5 common, 0 client):**
  - `aquamirae_nouveau.mixins.json` (`JAVA_21`): `ShardSplitMixin` (wraps `AbyssalShard.create` in `onBreak` so `SpellAbyssalShard` spawns spell-owned fragments inheriting `NativeSpellDamage` context and alliance caster), `NativeShardDamageMixin` (wraps `Entity.hurt` in `AbstractShard` through `NativeSpellDamage.hurt`).
  - `aquamirae_nouveau_chakram.mixins.json` (`JAVA_17`): `AlliedCarrierMixin` (cancels `EntityProjectileSpell.canHitEntity` for allies via `AlliedCarriers`), `RoseHomingMixin` (filters `MazeRose.computeMonsterHoming` candidates to exclude dead entities and allies), `NativeChakramDamageMixin` (wraps `Entity.hurt` in `AbstractChakram` through `NativeSpellDamage.hurt`).
- **Payload validation (`AquamiraePayloadRules`):** Registered via Ars Conflux `SpellValidators`. Rejects `AugmentAmplify` on projectile carriers unless either the payload is `glyph_abyssal_shard` or the carrier originally supported Amplify.
- **Persistent cooldowns (`AquamiraeCooldowns`):** Registered with Ars Conflux `ActiveCasts` and `PersistentCooldowns` under `"aquamirae_nouveau_cooldowns"`. Auras commit their full cooldown on `granted` and their recovery cooldown on `ended`.
- **Aura lifecycle (`CreatureAuras`):** Managed via Ars Conflux `ExecutionSessions` (`ExecutionScope.DIRECT`). Prepaid upkeep runs every 20 ticks (`(ticks - remainingTicks) % 20 == 0`). `LivingEntity` join/tick listener (`clearOrphans`) terminates orphaned sessions and removes stale aura effects if the caster or executor changed instance/dimension.
- **Creative tab:** Registers `aquamirae_nouveau:glyphs` populated with all 12 glyphs ordered by `GlyphCatalog::displayKey`.

## Integrations

- **[Aquamirae](aquamirae.md):** Direct runtime calls to `AquamiraeHelper.doPoison`, `ShatterspikeFullAbility.SHARED`, `ShatterbladeFullAbility.SHARED`, `AbyssalShard`, `TerribleChakram`, `MazeRose`, `AbyssalShardRenderer`, `TerribleChakramRenderer`, `MazeRoseRenderer`, `AquamiraeSounds`, and `AquamiraeParticleTypes.GHOST`, plus item/effect texture reuse.
- **[Ars Nouveau](ars-nouveau.md):** Registers 12 glyphs via `GlyphRegistry`, assigns schools (`ArsSchoolAssignments`, falling back to `MANIPULATION` if `SpellSchools.NECROMANCY` is absent), and uses `ars_nouveau:glyph` recipes and `DamageTypesRegistry.GENERIC_SPELL_DAMAGE`.
- **[Ars Conflux](ars-conflux.md):** Uses `CarrierRegistry`, `ProjectileForm`, `TriggerPaidGlyph`, `ActiveCasts`, `PersistentCooldowns`, `ExecutionSessions`, `NativeSpellDamage`, `SpellValidators`, `Allies`, and `AugmentSupport`.
- **Ars Additions:** All 12 glyphs appear in the `#ars_additions:forgotten_knowledge` runtime item tag.

## Needs a runtime test

- Confirm `Abyssal Shard` Amplify scaling (`shardScale` + `NativeSpellDamage.hurt`) visibly increases shard impact damage in survival testing; `SpellAbyssalShard` does not override `onBreak` damage itself.
- Confirm `Cornelia's Vortex` and `Eel Roar` stop cleanly and commit their recovery cooldowns when a caster runs out of mana mid-aura, switches dimensions, or logs out.
- Verify `aquamirae_nouveau:glyph_health_burst` triggers properly on a mob with 10 stacks of `aquamirae:health_shatter` applied by `aquamirae:shatterblade`, and check that `Siphoning Bite` heals `2x` actual HP lost (capped against overkill).
- Verify whether the global `"ars_nouveau.school.necromancy": "Anima"` lang override is intentional alongside other installed Ars Nouveau addons.

## Evidence

- Pack entry: [aquamirae-nouveau.pw.toml](../../../../pack/mods/aquamirae-nouveau.pw.toml) (`aquamirae-nouveau-0.1.4-mc1.21.1-neoforge.jar`, `sha1:46d17ebdcd9a28fb9da546422893ec65d90add29`, CF `1767657`/`10212459`).
- Jar metadata & assets: `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `aquamirae_nouveau.mixins.json`, `aquamirae_nouveau_chakram.mixins.json`, `THIRD_PARTY_NOTICES.md`, `assets/minecraft/atlases/mob_effects.json`, `assets/aquamirae_nouveau/models/item/*.json`, `assets/aquamirae_nouveau/lang/en_us.json`, and 12 files under `data/aquamirae_nouveau/recipe/` (note: dossier lists `recipe×13`, jar holds 12 recipe files).
- Decompiled source: all 38 Java files under `.cache/mod-reference/src/aquamirae-nouveau/main/dev/aquamiraenouveau/`, plus `Shatterspike{Base,Full}Ability.java`, `Shatterblade{Base,Full}Ability.java`, `AbyssalShard.java`, `TerribleChakram.java`, and `MazeRose.java` under `.cache/mod-reference/src/aquamirae/main/`.
- Inventory & runtime data: `docs/mods/reference/data/aquamirae-nouveau.tsv` (17 IDs), `.cache/mod-reference/runtime/tags_item.json`, `python3 scripts/mod_reference.py show` for all glyph inputs and burst glyphs.
- Configs: `.cache/mod-reference/server-config/aquamirae_nouveau-server.toml`, `.cache/mod-reference/server-config/aquamirae_nouveau/*.toml`, and Prism instance configs under `config/aquamirae_nouveau*`.
