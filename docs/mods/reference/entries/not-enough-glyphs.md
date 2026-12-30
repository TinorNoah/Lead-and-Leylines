+++
path = "mods/not-enough-glyphs.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Not Enough Glyphs

Not Enough Glyphs adds utility glyphs, contingencies, filters, cast forms, propagators, the Spell Binder casting tool, and 13 Book Cover threads for [ars-nouveau](ars-nouveau.md), bundling Sauce Library (`sauce` `0.0.50.97`) and repacking glyphs from unmaintained addons (`toomanyglyphs`, `arsomega`, `ars_scalaes`, `ars_trinkets`) when those mods are absent.

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Spell Binder | `not_enough_glyphs:spell_binder` | Stacks to 1. Enchanting Apparatus (`sourceCost: 0`): `ars_nouveau:novice_spell_book` + 8× `minecraft:leather`. Dyeable with `#c:dyes` (`not_enough_glyphs:dye_binder`). Holds 25 slots of `SpellParchment` / `CasterTome` (first 10 map to the radial menu `V`, remaining 15 serve as storage). Uses `BinderCasterData` + `ThreadwiseSpellResolver`, supports Alteration Table Book Covers (2 slots per tier: `ONE`, `TWO`), and opens the Scribe's Table glyph screen on main-hand right-click. Base attributes: `+0` attack damage, `-2` attack speed (`MAINHAND`), plus Epic Fight poise compatibility (`epicfight_poise:poise_damage +75`, `epicfight_poise:stance_damage +6` from [epic-fight-bks-poise-stance](epic-fight-bks-poise-stance.md)). |

### Book Covers (Spell Binder threads)

All Book Covers are `BookPerk` items valid only in `SpellBinder` Alteration Table slots (`PerkSlot.ONE` or `TWO`) and crafted at an Enchanting Apparatus (`sourceCost: 0`) with `ars_nouveau:blank_thread` as the reagent. Their recipe JSONs live under `data/ars_nouveau/recipe/thread_*.json`, while their item IDs use the `not_enough_glyphs:` namespace.

| Name | ID | Notes |
| --- | --- | --- |
| Book Cover : Air Focus | `not_enough_glyphs:thread_air_focus` | Pedestal: `ars_elemental:lesser_air_focus` + 2× `ars_nouveau:air_essence`. Grants Air Focus glyph combos (`ISchoolFocus` via `ElementalCompat`) and `+2 * slotValue` Air spell power. Conditional on `ars_elemental` loaded. |
| Book Cover : Cheap Damage | `not_enough_glyphs:thread_cheap_damage` | Pedestal: `minecraft:ghast_tear` + `minecraft:feather` + `minecraft:emerald`. `+50 * slotValue` `sauce:mana_discount` and `-3 * slotValue` `ars_nouveau:spell_damage_bonus` (`EquipmentSlotGroup.HAND`). |
| Book Cover : Earth Focus | `not_enough_glyphs:thread_earth_focus` | Pedestal: `ars_elemental:lesser_earth_focus` + 2× `ars_nouveau:earth_essence`. Grants Earth Focus glyph combos and `+2 * slotValue` Earth spell power. Conditional on `ars_elemental` loaded. |
| Book Cover : Fire Focus | `not_enough_glyphs:thread_fire_focus` | Pedestal: `ars_elemental:lesser_fire_focus` + 2× `ars_nouveau:fire_essence`. Grants Fire Focus glyph combos and `+2 * slotValue` Fire spell power. Conditional on `ars_elemental` loaded. |
| Book Cover : Heavy Cover | `not_enough_glyphs:thread_knockback` | Pedestal: `minecraft:piston` + `ars_nouveau:air_essence` + `minecraft:iron_block`. `+1.5 * slotValue` knockback, `-0.5 * slotValue` attack speed, and `+1.0 * slotValue` attack damage (hardcoded `MAINHAND`). |
| Book Cover : Lucky Cover | `not_enough_glyphs:thread_scritchance` | Pedestal: `minecraft:bow` + `minecraft:rabbit_foot` + `minecraft:quartz`. `+0.1 * slotValue` `sauce:spell_crit` (`EquipmentSlotGroup.HAND`). |
| Book Cover : Keen Cover | `not_enough_glyphs:thread_scritdamage` | Pedestal: `minecraft:golden_sword` + `minecraft:dragon_breath` + `minecraft:blaze_powder`. `+0.25 * slotValue` `sauce:spell_crit_damage` (`EquipmentSlotGroup.HAND`). |
| Book Cover : BlockShaping Focus | `not_enough_glyphs:thread_shaper_focus` | Pedestal: `ars_nouveau:shapers_focus` + 2× `ars_nouveau:manipulation_essence`. Grants Shaper's Focus glyph combos (`ItemsRegistry.SHAPERS_FOCUS`) and `+2 * slotValue` Manipulation spell power. |
| Book Cover : Sharp Pages | `not_enough_glyphs:thread_sharp_paper` | Pedestal: `minecraft:diamond_sword` + `ars_nouveau:manipulation_essence` + `minecraft:flint`. `+4.0 * slotValue` attack damage (hardcoded `MAINHAND`). |
| Book Cover : Slow Power | `not_enough_glyphs:thread_slow_power` | Pedestal: `minecraft:iron_block` + `minecraft:blaze_powder` + `minecraft:netherite_scrap`. `+slotValue` `ars_nouveau:spell_damage_bonus`, but subtracts `1.5 * (slotValue + 1)` from projectile acceleration in `SpellBinder.applyItemModifiers`. |
| Book Cover : Summoning Focus | `not_enough_glyphs:thread_summon_focus` | Pedestal: `ars_nouveau:summon_focus` + 2× `ars_nouveau:conjuration_essence`. Grants Summoning Focus glyph combos (`SummoningFocusMixin` + `ThreadwiseSpellResolver`) and `+2 * slotValue` Conjuration spell power. |
| Book Cover : Water Focus | `not_enough_glyphs:thread_water_focus` | Pedestal: `ars_elemental:lesser_water_focus` + 2× `ars_nouveau:water_essence`. Grants Water Focus glyph combos and `+2 * slotValue` Water spell power. Conditional on `ars_elemental` loaded. |
| Book Cover : Wheel of Fortune | `not_enough_glyphs:thread_wild_magic` | Pedestal: `minecraft:ender_pearl` + `minecraft:rabbit_foot` + `minecraft:bone`. Per cast, `35% * slotValue` chance (`random.nextFloat() <= 0.35F * tier`) to apply one random bonus: `+1` AoE, `±1` duration, `+1` damage, `+1` velocity, or misc (`Split` / `Pierce` / `Randomize` / `Sensitive`). |

## Abilities and progression

All glyphs below are registered at startup in `ArsNouveauRegistry.registerGlyphs()`, with runtime defaults written under `config/<namespace>/glyph_*.toml` (all have `starter = false` and `invalid_combos = []` unless noted).

### Cast forms

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Ray | `toomanyglyphs:glyph_ray` | T1, cost `15`, aug limit `ars_nouveau:glyph_sensitive=2`. Recipe (`exp: 27`): `minecraft:target` + `ars_nouveau:source_gem`. Instant ray cast (base range `16.0` blocks + `16.0` per AoE); consumes mana on miss. `Sensitive` 1 hits non-blocking blocks/plants; `Sensitive` 2 hits fluids. Turret behavior registered. |
| Glyph of Overhead | `arsomega:glyph_overhead` | T1, cost `5`. Recipe (`exp: 27`): `minecraft:iron_helmet` + `ars_nouveau:air_essence`. Targets the block two above the caster's feet (`caster.blockPosition().above(2)`, face `DOWN`). No compatible augments. |
| Glyph of Missile | `arsomega:glyph_missile` | T2, Air/Fire, cost `20`. Recipe (`exp: 55`): 2× `minecraft:firework_rocket` + `ars_nouveau:air_essence` + `ars_nouveau:fire_essence`. Fires `not_enough_glyphs:missile` (max age `30 + 7 * duration` ticks, min `5` on turrets; `max_lifespan = 60` s config); resolves in AoE (`±(5 + 1.3 * aoe)` horizontal, `±(2 + aoe)` vertical) on hit or expiry. Supports `Pierce`, `Split`, `Accelerate`, `Sensitive`, `Duration Down`, `Extend Time`, `AoE`, `Dampen` (gravity). |
| Glyph of Echoing Trail | `not_enough_glyphs:glyph_trail` | T3, cost `200`. Recipe (`exp: 160`): `minecraft:dragon_breath` + 2× `minecraft:echo_shard` + `ars_nouveau:air_essence`. Fires `not_enough_glyphs:trail` (`max_lifespan = 60` s config), resolving up to `maxProcs = 20` times every `max(2, 12 - 2 * delay)` ticks; `Extend Time` **reduces** delay between casts (contrary to its own augment tooltip — see *Problems found*). `Sensitive` resolves on blocks in a smaller radius (`0 + aoe` vs `2 + aoe`). Incompatible with `Linger`, `Wall`, `Burst`. |

### Propagators and redirection

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Propagate Plane | `not_enough_glyphs:glyph_propagate_plane` | T2, Manipulation, cost `200`, limit `1`/spell, aug cost `ars_nouveau:glyph_sensitive=100`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `minecraft:diamond_block` + `minecraft:firework_star` + `ars_nouveau:wilden_spike`. Propagates remainder over a plane centered on the hit block (`width = 1 + aoe`, `depth = pierce`). `Sensitive` makes it circular; `Dampen` makes it hollow; `Randomize` drops blocks. Incompatible with `Wall`, `Linger`, `Burst`, `Chaining`. Resets `EffectReset` limits. |
| Glyph of Propagate Missile | `arsomega:glyph_propagate_missile` | T2, Manipulation, cost `200`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `arsomega:glyph_missile`. Converts the remainder of the spell into a `Missile` cast toward caster look (or relative with `Extract`). |
| Glyph of Propagate Overhead | `arsomega:glyph_propagate_overhead` | T2, Manipulation, cost `100`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `arsomega:glyph_overhead`. Resolves the remainder of the spell on the block above the target. |
| Glyph of Propagate Projectile | `arsomega:glyph_propagate_projectile` | T2, Manipulation, cost `100`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `ars_nouveau:glyph_projectile`. Converts the remainder into an Ars Nouveau `Projectile` (`Split` + `Extract`). |
| Glyph of Propagate Self | `arsomega:glyph_propagate_self` | T2, Manipulation, cost `100`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `ars_nouveau:glyph_self`. Resolves the remainder of the spell on the caster. |
| Glyph of Propagate Underfoot | `arsomega:glyph_propagate_underfoot` | T2, Manipulation, cost `100`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `ars_nouveau:glyph_underfoot`. Resolves the remainder on the block below the target, or on its vehicle if riding. |
| Glyph of Redirect Placement | `toomanyglyphs:glyph_reverse_direction` | T1, cost `0`, aug limit `ars_nouveau:glyph_sensitive=1`, `ars_nouveau:glyph_amplify=2`, `ars_nouveau:glyph_dampen=2`. Recipe (`exp: 27`): `ars_nouveau:manipulation_essence` + `minecraft:glass_pane`. Reverses the hit face to resolve from the opposite side of the block (useful for `Pierce` block placement). `Sensitive` swaps axis; `Amplify`/`Dampen` rotate clockwise/counter-clockwise. |

### Contingency glyphs

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Contingency: Blink | `not_enough_glyphs:glyph_contingency_blink` | T2, cost `100`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `minecraft:ender_pearl`. Applies Sauce `contingency` (`potion_time = 100`, `extend_time = 50`). Triggers on `EntityTeleportEvent` (`ContingencyTriggers.BLINK`). |
| Glyph of Contingency: Death | `not_enough_glyphs:glyph_contingency_death` | T2, cost `100`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `#minecraft:skulls`. Applies Sauce `contingency` (`potion_time = 100`, `extend_time = 50`). Triggers on `LivingDeathEvent` and `LivingUseTotemEvent`. |
| Glyph of Contingency: Fall | `not_enough_glyphs:glyph_contingency_fall` | T2, cost `100`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `minecraft:feather`. Applies Sauce `contingency` (`potion_time = 100`, `extend_time = 50`). Triggers when `fallDistance > 5 + amplifier` (`Amplify`/`Dampen` shift threshold by 1 block). |
| Glyph of Contingency: Fire | `not_enough_glyphs:glyph_contingency_fire` | T2, cost `100`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `minecraft:magma_cream`. Applies Sauce `contingency` (`potion_time = 100`, `extend_time = 50`). Triggers when hurt by `#minecraft:is_fire` damage. |
| Glyph of Contingency: Healing | `not_enough_glyphs:glyph_contingency_heal` | T2, cost `100`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `minecraft:honey_bottle`. Applies Sauce `contingency` (`potion_time = 100`, `extend_time = 50`). Triggers on `LivingHealEvent`. |
| Glyph of Contingency: Health | `not_enough_glyphs:glyph_contingency_health` | T2, cost `100`, aug limit `ars_nouveau:glyph_amplify=3`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `minecraft:leather_chestplate`. Applies Sauce `contingency` (`potion_time = 100`, `extend_time = 50`). Triggers when hurt and `health <= maxHealth * (2 + amplifier) / 10` (base `20%`, `+10%` per `Amplify`). |
| Glyph of Contingency: Expire | `not_enough_glyphs:glyph_contingency_time` | T2, cost `100`, aug cost `ars_nouveau:glyph_split=100`. Recipe (`exp: 55`): `ars_nouveau:abjuration_essence` + `minecraft:repeater` + `minecraft:clock`. Applies Sauce `contingency` (`potion_time = 60`, `extend_time = 30`, `duration_down_time = 200`). Triggers on expiry (`ContingencyEffectInstance.EXPIRE`), not if forcefully dispelled. |

### Effects

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Feed | `not_enough_glyphs:glyph_feed` | T2, Conjuration, cost `30`. Recipe (`exp: 55`): 6× `#c:foods` + `ars_nouveau:conjuration_essence`. Consumes a food item from the caster's inventory (random with `Randomize`) and feeds a non-undead living target. Applies `not_enough_glyphs:stuffed` for `400` ticks (max amp `9`); for players, amplifier only increments when `hunger > 18` or `hunger + nutrition >= 20` (`ceilDiv(nutrition, 5)`), while non-players always add `ceilDiv(nutrition, 10)`. |
| Glyph of Momentum | `not_enough_glyphs:glyph_momentum` | T3, cost `100`, limit `1`/spell, aug limit `ars_nouveau:glyph_amplify=3`, aug cost `ars_nouveau:glyph_amplify=50`. No recipe in jar or runtime data. Adds horizontal velocity along the target's current movement direction (`1.5 + 1.5 * amp`) and adjusts vertical motion (zero for projectiles / no-gravity). `EffectMomentum.isEnabled()` returns `false` in code, yet generated `glyph_momentum.toml` has `enabled = true`; has empty lang description and no recipe (see *Problems found*). |
| Glyph of Plow | `not_enough_glyphs:glyph_plow` | T1, Earth, cost `0`. Recipe (`exp: 27`): `ars_nouveau:earth_essence` + `minecraft:stone_hoe`. Simulates a diamond hoe (`useItemOn` + `useOn`) via fake player across `calcAOEBlocks`. Skips containers/item-handler block entities and respects `BlockUtil.destroyRespectsClaim`. Augment: `AoE`. |
| Glyph of Ride | `not_enough_glyphs:glyph_ride` | T1, Manipulation, cost `20`. Recipe (`exp: 27`): `minecraft:saddle` + `ars_nouveau:manipulation_essence`. Mounts the caster onto the target entity (no steering). Refuses fake players, self, `Enemy` mobs, and `#not_enough_glyphs:ride_blacklist` (empty in jar). |
| Glyph of Flatten | `arsomega:glyph_flatten` | T2, Earth, cost `30`, aug limit `ars_nouveau:glyph_amplify=2`. Recipe (`exp: 55`): `ars_nouveau:earth_essence` + `minecraft:iron_shovel` + `minecraft:anvil`. On blocks, simulates a diamond shovel via fake player (skips containers/item handlers; does **not** check claim protection). On entities, deals crush-like damage derived from the block below: `clamp(0.165 * tier * (amp + 1) * 3.5, 0.5, 500.0)` where `tier = sqrt(destroySpeed) * 4` (soft-capped above `10`, negative hardness = `50`). Augments: `Amplify`, `Dampen`, `Fortune`. |
| Glyph of Resize | `ars_scalaes:glyph_resize` | T2, Manipulation, cost `100`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + `ars_nouveau:abjuration_essence` + `minecraft:brown_mushroom`. Applies `not_enough_glyphs:grow` (`Amplify`), `not_enough_glyphs:shrink` (`Dampen`), or clears both when unaugmented. Runtime config sets `potion_time = 1200`, `extend_time = 2400`, `duration_down_time = 400`, and code computes `ticks = baseDuration * 20 + durationBuff * stats.getDurationInTicks()` (base `24000` ticks / 20 min). |
| Glyph of Chaining | `toomanyglyphs:glyph_chaining` | T2, cost `300`, limit `1`/spell, aug limit `ars_nouveau:glyph_sensitive=2`, `ars_nouveau:glyph_randomize=3`. Recipe (`exp: 55`): `ars_nouveau:manipulation_essence` + 3× `minecraft:chain` + `minecraft:lapis_block` + `minecraft:redstone_block` + `ars_nouveau:source_gem_block`. Chains through similar blocks (base `16`, `+16`/AoE, distance `1.75` + `1.0`/Pierce) or living entities other than caster (base `8`, `+16`/AoE, distance `8.0` + `4.0`/Pierce). `Sensitive` 1 restricts to same-type entities / exposed blocks; `Sensitive` 2 requires the hit face to be exposed. `Randomize` skips targets. Incompatible with `Linger`, `Wall`, `Burst`. Resets `EffectReset` limits. |

### Filters

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Filter: Not Self | `ars_trinkets:glyph_filter_not_self` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:allium`. Overrides `onResolve` and cancels when `entityHitResult.getEntity() == shooter`; passes blocks and other entities. |
| Glyph of Filter: Self | `ars_trinkets:glyph_filter_self` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:cornflower`. **Bug:** overrides `onResolve` and only cancels non-entity hits (`BlockHitResult`); does **not** check `entity != shooter`, so it passes other entities too (see *Problems found*). |
| Glyph of Filter: Dark | `not_enough_glyphs:glyph_filter_dark` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:torch` + `#c:dyes/black`. Allows resolution only when `LightLayer.BLOCK < 8 + amp` (block hit `.above()`, entity `.getOnPos()`). Ignores sky light. Augments: `Amplify`, `Dampen`. |
| Glyph of Filter: Light | `not_enough_glyphs:glyph_filter_light` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:torch`. Allows resolution only when `LightLayer.SKY >= 8 + amp` (block hit `.above()`, entity `.getOnPos()`). Ignores block light. Augments: `Amplify`, `Dampen`. |
| Glyph of Filter: Animal | `toomanyglyphs:glyph_filter_animal` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:beef`. Passes only `instanceof Animal` entities. |
| Glyph of Filter: Block | `toomanyglyphs:glyph_filter_block` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `#c:cobblestones`. Passes only block targets. |
| Glyph of Filter: Entity | `toomanyglyphs:glyph_filter_entity` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `#c:nuggets/iron`. Passes only entity targets. |
| Glyph of Filter: Baby | `toomanyglyphs:glyph_filter_is_baby` | T2, Manipulation, cost `0`. Recipe (`exp: 55`): `#c:eggs`. Passes only `AgeableMob` with `isBaby() == true`. |
| Glyph of Filter: Mature | `toomanyglyphs:glyph_filter_is_mature` | T2, Manipulation, cost `0`. Recipe (`exp: 55`): `minecraft:chicken`. Passes only `AgeableMob` with `isBaby() == false`. |
| Glyph of Filter: Item | `toomanyglyphs:glyph_filter_item` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:emerald`. Passes only `instanceof ItemEntity` (lang tooltip inaccurately says "an Entity"). |
| Glyph of Filter: Living | `toomanyglyphs:glyph_filter_living` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:dandelion`. Passes only alive `LivingEntity` targets. |
| Glyph of Filter: Not Monster | `toomanyglyphs:glyph_filter_living_not_monster` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:oxeye_daisy`. Passes alive `LivingEntity` whose `getClassification(false) != MobCategory.MONSTER`. |
| Glyph of Filter: Not Player | `toomanyglyphs:glyph_filter_living_not_player` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:blue_orchid`. Passes alive `LivingEntity` that is neither `Player` nor `EntityDummy`. |
| Glyph of Filter: Monster | `toomanyglyphs:glyph_filter_monster` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:lily_of_the_valley`. Passes alive `LivingEntity` with `getClassification(false) == MobCategory.MONSTER` (lang tooltip inaccurately says "a Living Entity"). |
| Glyph of Filter: Player | `toomanyglyphs:glyph_filter_player` | T1, Manipulation, cost `0`. Recipe (`exp: 27`): `minecraft:poppy`. Passes alive `Player` or `EntityDummy` targets (lang tooltip inaccurately says "a Living Entity"). |

### Status effects

| Name | ID | Notes |
| --- | --- | --- |
| Growing | `not_enough_glyphs:grow` | Neutral effect from `ars_scalaes:glyph_resize` + `Amplify`. Adds `+0.5` `minecraft:generic.scale` per level (`ADD_VALUE`). |
| Shrinking | `not_enough_glyphs:shrink` | Neutral effect from `ars_scalaes:glyph_resize` + `Dampen`. Adds `-0.2` `minecraft:generic.scale` per level (`ADD_VALUE`). |
| Stuffed | `not_enough_glyphs:stuffed` | Neutral effect from `not_enough_glyphs:glyph_feed`. Adds `+0.025` `minecraft:generic.scale` and `+0.05` `ars_nouveau:perk.whirliesprig` per level. In `Events.onCrushStuff`, incoming `ars_nouveau:crush` damage is multiplied by `1 + 0.25 * (amp + 1)` (`stuffed_crush_multiplier = 0.25`); below 25% health, has a `0.1 * (amp + 1)` chance (`foodxplosion_chance = 0.1`) to kill the target and deal the multiplied crush damage in an 8×8×8 box (`±4` blocks) to non-allied entities. |

### Spell projectile entities

| Name | ID | Notes |
| --- | --- | --- |
| Missile projectile | `not_enough_glyphs:missile` | `EntityType<MissileProjectile>`, `0.75×0.75`, `MobCategory.MISC`, fire-immune, `noSave`, tracking range `32`. Spawned by `arsomega:glyph_missile` (and `glyph_propagate_missile`). |
| Trailing projectile | `not_enough_glyphs:trail` | `EntityType<TrailingProjectile>`, `0.5×0.5`, `MobCategory.MISC`, fire-immune, `noSave`, tracking range `32`. Spawned by `not_enough_glyphs:glyph_trail`. |

## In this pack

- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `not_enough_glyphs`, `toomanyglyphs`, `arsomega`, `ars_scalaes`, or `ars_trinkets`.
- Because [ars-elemental](ars-elemental.md) and [ars-controle](ars-controle.md) are installed, `ArsNouveauRegistry` skips registering its duplicate `MethodArc`, `MethodHoming`, `PropagateArc`, `PropagateHoming`, and `FilterRandom` glyphs, and registers the four elemental focus Book Covers (`thread_{air,earth,fire,water}_focus`).
- Because `toomanyglyphs`, `arsomega`, `ars_scalaes`, and `ars_trinkets` are **not** installed, Not Enough Glyphs registers all 25 repacked glyphs under their original namespaces (all present in `docs/mods/reference/data/not-enough-glyphs.tsv`).
- Generated runtime configs exist under `config/{not_enough_glyphs,toomanyglyphs,ars_scalaes,ars_trinkets,arsomega}/glyph_*.toml` and match mod defaults.
- Note on doc drift: `docs/mods/content.md:74` still lists `not_enough_glyphs-1.21.1-4.6.2.jar` instead of `not_enough_glyphs-1.21.1-4.6.4.jar`.

### Problems found

- **`not_enough_glyphs:glyph_momentum` is unobtainable and inconsistent:** `EffectMomentum.isEnabled()` returns `false`, `assets/not_enough_glyphs/lang/en_us.json` leaves `not_enough_glyphs.glyph_desc.glyph_momentum` empty (`""`), and no glyph recipe JSON exists in the jar or runtime data (`0 recipes`, `0 loot tables`), yet generated `not_enough_glyphs/glyph_momentum.toml` sets `enabled = true`.
- **`ars_trinkets:glyph_filter_self` does not filter out other entities:** `FilterSelf.onResolve` only cancels non-entity hits (`BlockHitResult`) when `inverted == false`; the `entity == shooter` check runs only when `inverted == true` (`ars_trinkets:glyph_filter_not_self`), so `Filter: Self` lets spells hit other entities.
- **Inverted augment tooltips on `not_enough_glyphs:glyph_trail`:** `TrailingProjectile.tick()` triggers every `max(2, 12 - 2 * delay)` ticks where `delay = (int)stats.getDurationMultiplier()`. `Extend Time` reduces delay (matching the glyph's book description), whereas its augment descriptions say `Extend Time` *increases* delay and `Duration Down` *decreases* delay.
- **Missing Worn Notebook lang key:** `NEGDocumentation.java` passes `"ars_nouveau.page.focus_threads.desc"` instead of `"not_enough_glyphs.page.focus_threads.desc"`; `ars_nouveau`'s `en_us.json` does not define that key.
- **Misleading filter tooltips:** `toomanyglyphs:glyph_filter_item` says it targets "an Entity" (actually `ItemEntity`); `glyph_filter_monster` and `glyph_filter_player` say they target "a Living Entity" (actually `MobCategory.MONSTER` and `Player`/`EntityDummy`).

## Technical behaviour

- **Nested library:** embeds `sauce-1.21.1-0.0.50.97.jar` (`modId = "sauce"`, Sauce Library by Alexthw, LGPL-3.0, own `sauce.mixins.json`). On init, `NotEnoughGlyphs` sets `Sauce.ENABLE_SPELL_CRIT = true`.
- **Mixins (`not_enough_glyphs.mixins.json`, common only, no client/server splits, `MixinPlugin` always returns `true`):**
  - `GlyphNameMixin` (`Glyph.getCreatorModId`): returns `not_enough_glyphs` for `RepackedGlyph` instances so JEI/tooltips attribute repacked glyphs to this maintainer.
  - `ScribesBlockMixin` (`ScribesBlock.useItemOn`): main-hand right-clicking a Scribe's Table with a `SpellBinder` (unshifted) opens `PacketOpenGlyphCraft`.
  - `SummoningFocusMixin` (`SummoningFocus.containsThis`): treats a `SpellBinder` holding `FocusPerk.SUMMONING` as carrying a Summoning Focus.
- **Access transformer (`META-INF/accesstransformer.cfg`):** widens `UseOnContext.getHitResult()` to `public`.
- **Network packets (`Networking.java`, protocol `"1"`):** serverbound `PacketSetBinderSlot` and `OpenSpellBinderPacket`.
- **Registry extras (`Registry.java`):** menu type `not_enough_glyphs:spell_holder`, data component `not_enough_glyphs:spell_binder_caster`, creative tab `not_enough_glyphs:general`, entity tag `#not_enough_glyphs:ride_blacklist` (empty array in jar), and particle timelines `missile_projectile`, `trail_projectile`, `ray`, `chaining`, plus motion type `ray`.
- **Quirks in code:** `SpellBinder.getPerkInstanceFromHands` updates `maxCount = Math.max(...)` but unconditionally overwrites `highestHolder`, so the last matching hand slot wins rather than the highest tier. `EffectFlatten.doFlat` omits the `BlockUtil.destroyRespectsClaim` check present in `EffectPlow`. `EffectResize.applyPotion` computes `ticks = baseDurationSeconds * 20 + durationBuffSeconds * stats.getDurationInTicks()`, multiplying `extend_time = 2400` / `duration_down_time = 400` by `stats.getDurationInTicks()`.
- **Client rendering (`ClientStuff.java`):** binds `StyledSpellRender` to `missile` and `trail` projectiles and `SpellBinderScreen` to `spell_holder`; Spell Binder uses GeckoLib (`SpellBinderRenderer`, `SpellBinderModel`, `BinderThreadsLayer`).

## Integrations

- **[ars-nouveau](ars-nouveau.md):** required dependency (`[1.21.1-5.12,)`). Also ships `data/ars_nouveau/tags/item/spellbook.json` listing vanilla AN spellbooks plus optional `ars_omega:arcane_book`, and `data/ars_nouveau/recipe/thread_*.json` for all 13 Book Covers.
- **[ars-elemental](ars-elemental.md):** optional dependency (`[0.7.9,)`, installed). Enables the 4 elemental focus Book Covers (`thread_{air,earth,fire,water}_focus`) and delegates `glyph_arc_projectile`, `glyph_homing_projectile`, `glyph_propagator_arc`, and `glyph_propagator_homing` to Ars Elemental while shipping overriding recipe/model JSONs under `data/ars_elemental/recipe/` and `assets/ars_elemental/models/item/`.
- **[ars-controle](ars-controle.md):** installed. Skips duplicate `FilterRandom` registration while shipping `data/ars_controle/recipe/glyph_filter_random.json` and `assets/ars_controle/models/item/glyph_filter_random.json`.
- **[epic-fight-bks-poise-stance](epic-fight-bks-poise-stance.md):** adds `epicfight_poise:poise_damage +75` and `epicfight_poise:stance_damage +6` to `not_enough_glyphs:spell_binder` in runtime item attributes.
- **Uninstalled repacked addons:** `toomanyglyphs`, `arsomega`, `ars_scalaes`, `ars_trinkets` are absent from the pack, so Not Enough Glyphs provides their glyphs directly.

## Needs a runtime test

- Verify `not_enough_glyphs:glyph_momentum` in-game (whether it appears in JEI/Scribe's Table despite having no recipe and `isEnabled() == false` vs `enabled = true` in TOML).
- Verify `ars_scalaes:glyph_resize` actual duration when augmented with `Extend Time` / `Duration Down` (`durationBuffSeconds * stats.getDurationInTicks()`).
- Verify `ars_trinkets:glyph_filter_self` on non-caster entities to confirm the inverted check bug.
- Verify the Worn Notebook `focus_threads` page renders the raw key `ars_nouveau.page.focus_threads.desc`.
- Verify `not_enough_glyphs:spell_binder` GeckoLib rendering, radial menu (`V`), and Alteration Table Book Cover slotting on client.

## Evidence

- `pack/mods/not-enough-glyphs.pw.toml` — CurseForge project `1023517`, file `9812830`, filename `not_enough_glyphs-1.21.1-4.6.4.jar`, `side = "both"`, `sha1:2f2daf0305317cd640015489c8762775b4d07307` (verified with `shasum`).
- Archive metadata from `not_enough_glyphs-1.21.1-4.6.4.jar`: `META-INF/neoforge.mods.toml` (`modId = "not_enough_glyphs"`, `version = "4.6.4"`, `license = "LGPL v2.1+"`, `authors = "Alexthw"`, `issueTrackerURL = "https://github.com/Alexthw46/NotEnoughGlyphs/issues"`), `not_enough_glyphs.mixins.json`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/metadata.json`, nested `META-INF/jarjar/sauce-1.21.1-0.0.50.97.jar` (`META-INF/neoforge.mods.toml`), `pack.mcmeta`, `META-INF/MANIFEST.MF`, `assets/not_enough_glyphs/lang/en_us.json`, and all JSONs under `data/`.
- Decompiled source under `.cache/mod-reference/src/not-enough-glyphs/main/alexthw/not_enough_glyphs/` (`NotEnoughGlyphs`, `Registry`, `ArsNouveauRegistry`, `Events`, `ClientStuff`, `Networking`, `NEGDocumentation`, `ElementalCompat`, `ThreadwiseSpellResolver`, `SpellBinder`, `SpellBinderContainer`, `BinderCasterData`, all `BookPerk` subclasses, all 4 mixin classes, `MissileProjectile`, `TrailingProjectile`, `ContingencyTriggers`, all contingency/effect/filter/form/propagator glyph classes).
- Runtime configs under `.cache/mod-reference/server-config/{not_enough_glyphs,toomanyglyphs,ars_scalaes,ars_trinkets,arsomega}/glyph_*.toml` and Prism instance `config/{not_enough_glyphs,toomanyglyphs}/`.
- Runtime pack queries via `python3 scripts/mod_reference.py show` for `not_enough_glyphs:{glyph_momentum,spell_binder,thread_fire_focus}`, `ars_controle:glyph_filter_random`, and `ars_elemental:glyph_{arc_projectile,homing_projectile,propagator_arc,propagator_homing}`.
- Cross-jar check of `ars_nouveau` `assets/ars_nouveau/lang/en_us.json` confirming `ars_nouveau.page.focus_threads.desc` is absent, and `docs/mods/content.md:74` confirming stale jar version `4.6.2`.
- `rg -l 'not_enough_glyphs|not-enough-glyphs|notenoughglyphs|toomanyglyphs|arsomega|ars_scalaes|ars_trinkets' pack/kubejs pack/global_packs pack/config` (no matches).
- Generated with `.cache/mod-reference/kit/gen_not-enough-glyphs_page.py`.
