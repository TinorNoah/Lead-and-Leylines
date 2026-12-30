+++
path = "mods/apothic-attributes.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Apothic Attributes

Apothic Attributes (`apothic_attributes`, `ApothicAttributes-1.21.1-2.11.0.jar`, `both` sides) is the Shadows_of_Fire attribute and combat-rules library required by [Apotheosis](apotheosis.md) and [Apothic Enchanting](apothic-enchanting.md). It registers 22 entity attributes, 7 mob effects (the 7 TSV IDs), 31 potions with 37 brewing mixes, 5 damage types, a configurable armor/protection combat formula, and an inventory Attributes GUI panel.

## In this pack

- **Required dependency:** Used by [Apotheosis](apotheosis.md), [Apothic Enchanting](apothic-enchanting.md), and other gear/addon mods that apply its attributes (including `hazennstuff`, `twilight_spellbooks`, `deeperdarker`, `mekanism`, and `industrialforegoingadditional`).
- **No direct pack overrides:** No file under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/` overrides `apothic_attributes` directly.
- **Flying potions blocked:** [Apotheosis No Flight](apotheosis-no-flight.md) (`apotheosisnoflight-1.21.1-1.0.0.jar`) removes all brewing mixes producing `apothic_attributes:flying`, `apothic_attributes:long_flying`, and `apothic_attributes:extra_long_flying` via `MixRegistryMixin`, strips flying potions from loot via `RemoveFlyingLootModifier`, hides them from creative tabs/JEI, and disables Charm of Flying crafting/infusion and the `neoforge:creative_flight` affix. All 5 toggles in `.cache/mod-reference/server-config/apotheosisnoflight-common.toml` are `true`.
- **Runtime config (defaults):** `.cache/mod-reference/server-config/apotheosis/apothic_attributes.cfg` matches the Prism instance config byte-for-byte with all default values:
  - `general`: `Enable Attributes GUI = true`, `Enable Potion Tooltips = true`, `Hidden Attributes = [neoforge:nametag_distance, neoforge:creative_flight, apothic_attributes:elytra_flight, apothic_attributes:ghost_health]`.
  - `effects`: `Ancient Knowledge Multiplier = 4.0` (synced to clients via `ConfigPayload`).
  - `client`: `GUI Button Offset Anchor Point = top_right`, `X = -3`, `Y = 3`.
  - `combat_rules`: `Protection Formula = 1 - min(0.025 * protPoints, 0.85)`, `A-Value Formula = if(damage < 20, 10, 10 + (damage - 20) / 2)`, `Armor Formula = a / (a + armor)`, `Armor Toughness Formula = min(toughness * 0.02, 0.6)`, `Negative Armor Factor = 0.015`.
- **Attribute caps and multipliers (defaults):** All 22 `apothic_attributes` entries in `.cache/mod-reference/server-config/apotheosis_balance/attributes.cfg` keep `multiplier = 1.0`. All files under `.cache/mod-reference/server-config/attributefix/apothic_attributes/` keep `modify_range = false`.

### Problems found

- **Flaming Detonation deals bleeding damage (`DetonationEffect.java:22`):** Although `apothic_attributes:detonation` is registered as a damage type (tagged in `minecraft:bypasses_armor` and `neoforge:is_magic`) and has localized death messages, `DetonationEffect#applyEffectTick` calls `damageSources().source(ALObjects.DamageTypes.BLEEDING)` with no attacker instead of `ALObjects.DamageTypes.DETONATION`. As a result, deaths from Flaming Detonation report the bleeding message without crediting the attacker, and `apothic_attributes:detonation` is unused by the effect.
- **Unimplemented attribute (`apothic_attributes:ghost_health`):** Registered and added to all living entities, hidden from the Attributes GUI by default, has language description `"Not Yet Implemented"`, and has no gameplay consumers in this jar.

## Abilities and progression

### Mob effects (7 TSV IDs)

| Name | ID | Notes |
| --- | --- | --- |
| Bleeding | `apothic_attributes:bleeding` | Harmful (`BleedingEffect`). Every 40 ticks (2 s), deals `1.0 + amplifier` damage of `apothic_attributes:bleeding` (bypasses armor), crediting `entity.getLastAttacker()`. No potion registered; applied by external effects/affixes. |
| Flaming Detonation | `apothic_attributes:detonation` | Harmful (`DetonationEffect`). When `duration == 1` and `remainingFireTicks > 0`, clears fire ticks and deals `(1 + amplifier) * remainingFireTicks / 14.0` damage, spawning 100 flame particles and playing `dragon_fireball_explode`. Bug: uses `ALObjects.DamageTypes.BLEEDING` with no attacker instead of `ALObjects.DamageTypes.DETONATION`. No potion registered. |
| Flying | `apothic_attributes:flying` | Beneficial (`FlyingEffect`). Adds `neoforge:creative_flight` `+1.0` (`ADD_VALUE`), clamped to amplifier `0` in `addAttributeModifiers`. Brewable potions exist in the jar (`flying` 8 min, `long_flying` 15 min, `extra_long_flying` 30 min) but are disabled in this pack by [Apotheosis No Flight](apotheosis-no-flight.md). |
| Grievous Wounds | `apothic_attributes:grievous` | Harmful (`GrievousEffect`). Adds `apothic_attributes:healing_received` `-0.4` (`ADD_VALUE`) per level (Level I = −40%, Level II = −80%, Level III+ cancels incoming healing). Brewed from Vitality + fermented spider eye. |
| Ancient Knowledge | `apothic_attributes:knowledge` | Beneficial (`KnowledgeEffect`). Adds `apothic_attributes:experience_gained` `ADD_MULTIPLIED_TOTAL` of `knowledgeMultiplier * (amp + 1) - 1.0`. With default `knowledgeMultiplier = 4.0`, grants 4× XP at I, 8× at II, and 16× at IV (`strong_knowledge`). Brewed from Awkward + experience bottle. |
| Sundering | `apothic_attributes:sundering` | Harmful (`SunderingEffect`). Logic lives in `LivingEntityMixin#apoth_sunderingApplyEffect`: for damage not in `#minecraft:bypasses_resistance`, adds `+20%` incoming damage per level (additive with Resistance's −20% per level). Brewed from Resistance + fermented spider eye. |
| Bursting Vitality | `apothic_attributes:vitality` | Beneficial (`VitalityEffect`). Adds `apothic_attributes:healing_received` `+0.2` (`ADD_VALUE`) per level (+20% at I, +40% at II). Brewed from Awkward + sweet berries. |

### Registered attributes (22)

All 22 attributes are attached to every `LivingEntity` type in `ApothicAttributes#applyAttribs` and marked syncable (`setSyncable(true)`).

| Name | ID | Type / Default (Min–Max) | Behaviour |
| --- | --- | --- | --- |
| Armor Pierce | `apothic_attributes:armor_pierce` | Ranged, `0.0` (`0.0`–`1000.0`) | Flat reduction to target armor after Armor Shred, reduced by target bypass resistance (toughness). Negative effective armor increases incoming damage by `1.5%` per point (`Negative Armor Factor`). |
| Armor Shred | `apothic_attributes:armor_shred` | Percentage, `0.0` (`0.0`–`2.0`) | Percentage reduction to target armor before Armor Pierce, reduced by target bypass resistance. |
| Arrow Damage | `apothic_attributes:arrow_damage` | Percentage, `1.0` (`0.0`–`10.0`) | Multiplies `AbstractArrow` base damage on entity join (includes tridents). |
| Arrow Velocity | `apothic_attributes:arrow_velocity` | Percentage, `1.0` (`0.0`–`10.0`) | Multiplies `AbstractArrow` initial velocity vector on entity join. |
| Cold Damage | `apothic_attributes:cold_damage` | Ranged, `0.0` (`0.0`–`1000.0`) | Bonus melee magic damage (`apothic_attributes:cold_damage`, bypasses armor); applies Slowness for `min(150, 15 * dmg)` ticks at amplifier `max(0, log2(round(dmg / 5)))`. |
| Cooldown Reduction | `apothic_attributes:cooldown_reduction` | Percentage, `0.0` (`-10.0`–`0.95`) | Used by `AbilityCooldowns#applyCDR` to scale cooldown ticks by `1.0 - cdr` (minimum 1 tick). |
| Crit Chance | `apothic_attributes:crit_chance` | Percentage, `0.05` (`0.0`–`10.0`) | Rolls on any damage not in `#apothic_attributes:cannot_critically_strike`. Multi-crits above 100%: each roll lowers remaining chance by `1.0`, adds `baseDamage * (critDmg - 1.0)`, and scales `critDmg` by `0.85` for the next roll. Spawns `apoth_crit` particles. |
| Crit Damage | `apothic_attributes:crit_damage` | Percentage, `1.5` (`1.0`–`100.0`) | Multiplier for Apothic crits and floor multiplier for vanilla jump crits (`CriticalHitEvent`). |
| Current HP Damage | `apothic_attributes:current_hp_damage` | Percentage, `0.0` (`0.0`–`1.0`) | Bonus melee physical damage equal to fraction of target's current health (`apothic_attributes:current_hp_damage`, cannot critically strike). |
| Dodge Chance | `apothic_attributes:dodge_chance` | Percentage, `0.0` (`0.0`–`1.0`) | Cancels melee attacks within reach and projectile impacts using a deterministic per-tick seed (`computeDodgeSeed`). Plays `apothic_attributes:dodge` and spawns 6 `large_smoke` particles. Adds dodged targets to piercing arrow ignore lists (`fixMCF9370`). |
| Draw Speed | `apothic_attributes:draw_speed` | Percentage, `1.0` (`0.0`–`4.0`) | Accelerates (or slows) `LivingEntityUseItemEvent.Tick` for `ProjectileWeaponItem` and `TridentItem`. |
| Elytra Flight | `apothic_attributes:elytra_flight` | Boolean, `false` | Hidden in Attributes GUI by default. Checked by `IItemExtensionMixin` to enable elytra flight. Auto-added (`+1.0`) to `ElytraItem` instances without it. |
| Experience Gained | `apothic_attributes:experience_gained` | Percentage, `1.0` (`0.0`–`1000.0`) | Multiplies XP dropped from `BlockDropsEvent` and `LivingExperienceDropEvent` (player attacker). |
| Fire Damage | `apothic_attributes:fire_damage` | Ranged, `0.0` (`0.0`–`1000.0`) | Bonus melee magic damage (`apothic_attributes:fire_damage`, bypasses armor); adds `int(10 * dmg)` remaining fire ticks. |
| Ghost Health | `apothic_attributes:ghost_health` | Ranged, `0.0` (`0.0`–`1000.0`) | Hidden in GUI by default. Unimplemented (`"Not Yet Implemented"` in lang; unused in code). |
| Healing Received | `apothic_attributes:healing_received` | Percentage, `1.0` (`0.0`–`1000.0`) | Multiplies `LivingHealEvent` amount; cancels healing if `<= 0`. |
| Life Steal | `apothic_attributes:life_steal` | Percentage, `0.0` (`0.0`–`10.0`) | On direct physical melee hits (`LivingDamageEvent.Post`), heals attacker for `min(newDamage, preDamageHealth) * life_steal` when `> 0.001`. |
| Mining Speed | `apothic_attributes:mining_speed` | Percentage, `1.0` (`0.0`–`10.0`) | Multiplies `PlayerEvent.BreakSpeed`. |
| Overheal | `apothic_attributes:overheal` | Percentage, `0.0` (`0.0`–`10.0`) | On direct physical melee hits, grants absorption equal to `min(newDamage, preDamageHealth) * overheal`, capped at `50%` of attacker's max health (`AttributesUtil#getOverhealCap`). |
| Projectile Damage | `apothic_attributes:projectile_damage` | Percentage, `1.0` (`0.0`–`10.0`) | Multiplies `LivingIncomingDamageEvent` amount when direct entity is a `Projectile` owned by a `LivingEntity`. |
| Protection Pierce | `apothic_attributes:prot_pierce` | Ranged, `0.0` (`0.0`–`34.0`) | Flat reduction to target protection points after Protection Shred. |
| Protection Shred | `apothic_attributes:prot_shred` | Percentage, `0.0` (`0.0`–`0.9`) | Percentage reduction to target protection points before Protection Pierce. |

### Potions and brewing mixes (31 potions, 37 JSON mixes)

Brewing mixes live under `data/apothic_attributes/brewing_mixes/` and are loaded by [Placebo](placebo.md)'s `MixRegistry`. Redstone extends duration, glowstone dust upgrades strength (except `knowledge`, which uses a second `experience_bottle`), and fermented spider eye inverts Resistance → Sundering, Vitality → Grievous, Haste → Mining Fatigue, and Slow Falling → Levitation.

- **Vanilla-effect potions (16):** `resistance` (3:00), `long_resistance` (8:00), `strong_resistance` (1:30, II) from Awkward + shulker shell; `absorption` (1:00, II), `long_absorption` (3:00, II), `strong_absorption` (0:30, IV) from Awkward + golden apple; `haste` (3:00), `long_haste` (8:00), `strong_haste` (1:30, II) from Awkward + mushroom stew; `fatigue` (3:00), `long_fatigue` (8:00), `strong_fatigue` (1:30, II) from Haste + fermented spider eye; `wither` (3:00), `long_wither` (8:00), `strong_wither` (1:30, II) from Awkward + wither skeleton skull; `levitation` (2:00) from Slow Falling + fermented spider eye.
- **Custom-effect potions (12 active):** `sundering` (3:00), `long_sundering` (8:00), `strong_sundering` (1:30, II); `knowledge` (2:00), `long_knowledge` (4:00), `strong_knowledge` (1:00, IV); `vitality` (4:00), `long_vitality` (12:00), `strong_vitality` (3:00, II); `grievous` (4:00), `long_grievous` (12:00), `strong_grievous` (3:00, II).
- **Disabled flying potions (3):** `flying` (8:00), `long_flying` (15:00), `extra_long_flying` (30:00) from Levitation + popped chorus fruit; blocked in this pack by [Apotheosis No Flight](apotheosis-no-flight.md).

## Technical behaviour

- **Combat formula overwrites (`CombatRulesMixin` + `ALCombatRules`):** Replaces vanilla `CombatRules#getDamageAfterAbsorb` with `a / (a + armor)` where `a = 10` for damage `< 20` and `10 + (damage - 20) / 2` otherwise, and replaces `CombatRules#getDamageAfterMagicAbsorb` with `1 - min(0.025 * protPoints, 0.85)`. Toughness grants bypass resistance `min(toughness * 0.02, 0.6)` against Armor Pierce and Armor Shred.
- **Auxiliary melee damage (`AuxDmgTracker`):** `current_hp_damage`, `fire_damage`, and `cold_damage` execute inside `LivingIncomingDamageEvent` (`LOWEST`) with per-damage-type `invulnerableTime` and `lastHurt` tracking so they do not conflict with main-hit i-frames. Requires `localAtkStrength >= 0.55`, scales by attack strength, and respects sweeping ratio when `apoth.hit_by_sweep_attack` is set by `PlayerMixin`.
- **Additional mixins:**
  - `EntityMixin`: scales fall damage `yMotion` by `gravity / 0.08` (zeroed when `gravity <= 0.01`).
  - `IItemExtensionMixin`: overwrites `canElytraFly` and `elytraFlightTick` to check `apothic_attributes:elytra_flight > 0.0`.
  - `LivingEntityMixin`: applies Sundering/Resistance adjustment, Protection Pierce/Shred, and tracks overheal absorption in `getMaxAbsorption()` / `setAbsorptionAmount()`.
  - `NearestAttackableTargetGoalMixin`: refreshes `targetConditions.range(getFollowDistance())` on every `findTarget()` so dynamic `follow_range` modifiers (including the `-0.75 ADD_MULTIPLIED_TOTAL` modifier added to vanilla Blindness in `ApothicAttributes#init`) apply immediately.
  - `PlayerMixin`: handles `apoth.killed_by_aux_dmg`, marks sweep hits, and caps `maxUpStep()` in `maybeBackOffFromEdge` to `0.6`.
  - `ThrownTridentMixin`: replaces the hardcoded `8.0` trident hit damage with `getBaseDamage() * 4.0`.
  - `client.AbstractContainerScreenMixin`: forwards `mouseDragged` to `super` on `InventoryScreen` for the Attributes GUI scrollbar.
- **Damage types & tags:** Registers `apothic_attributes:{bleeding,cold_damage,current_hp_damage,detonation,fire_damage}`. Tags `bleeding`, `detonation`, `fire_damage`, and `cold_damage` in `#minecraft:bypasses_armor`; `detonation`, `fire_damage`, and `cold_damage` in `#neoforge:is_magic`; `current_hp_damage` in `#neoforge:is_physical` and `#apothic_attributes:cannot_critically_strike` (along with `#bypasses_invulnerability`).
- **Registries, components, attachments, assets:** Registers built-in synced registries `entity_equipment_slot` and `entity_slot_group` (7 vanilla slots, 10 groups); data components `bonus_stack_attribute_modifiers` and deprecated `bonus_attribute_modifiers`; attachments `pre_damage_health`, `aux_dmg_tracker`, `cooldowns` (max `288000` ticks, synced and copied on death), and `overheal_absorption`; particle `apoth_crit`; sound `dodge`.
- **Commands:** Server command `/apoth add_bonus_modifier <attribute> <op> <value> <slot>` (permission level 2, adds to `bonus_stack_attribute_modifiers` on held item) and client command `/apothic_attributes_client set_btn_pos <anchor> [<x> <y>]`.
- **Syncing & reloads:** Marks every attribute present on `EntityType.PLAYER` as syncable during `FMLCommonSetupEvent`. Reloads `apothic_attributes.cfg` on datapack/resource reload and syncs `knowledgeMultiplier` to clients via `ConfigPayload`. Enables `NeoForgeMod.enableMergedAttributeTooltips()`.
- **Client UI:** Adds the Attributes panel, toggle button, and Hide Unchanged button to `InventoryScreen`; enhances effect and potion item tooltips with descriptions and attribute modifiers.

## Integrations

- **[Placebo](placebo.md):** Required dependency (`>= 9.9.0`). Provides `DeferredHelper`, `Configuration`, `Offset`, `PayloadHelper`, and `MixRegistry` for brewing mixes.
- **[Apotheosis](apotheosis.md) & [Apothic Enchanting](apothic-enchanting.md):** Both declare `apothic_attributes` as a required dependency and build affixes, gems, and enchanting modifiers on its attributes and `StackAttributeModifiersEvent`.
- **[Apotheosis No Flight](apotheosis-no-flight.md):** Removes brewing mixes and loot for `apothic_attributes:{flying,long_flying,extra_long_flying}` and disables the `neoforge:creative_flight` affix.
- **[Curios](curios.md):** Optional compat (`CuriosCompat`, `CuriosClientCompat`) reads attribute modifiers from equipped Curios slots for the Attributes GUI and bridges `CurioAttributeModifierEvent` into `StackAttributeModifiersEvent`.
- **[JEI](jei.md):** Optional plugin (`AttributesJEIPlugin`) reports Attributes GUI exclusion areas on `InventoryScreen`.
- **Other mods consuming its attributes (from TSVs):** `hazennstuff`, `twilight_spellbooks`, `deeperdarker`, `mekanism`, and `industrialforegoingadditional` apply attributes such as `crit_damage`, `arrow_damage`, `armor_pierce`, and `elytra_flight`.

## Needs a runtime test

- Confirm in-game that Flaming Detonation deaths print the `apothic_attributes:bleeding` death message with no attacker name (as indicated by `DetonationEffect.java:22`).
- Confirm `InventoryScreen` Attributes GUI button position does not overlap Curios or other inventory UI buttons with default `top_right` `(-3, 3)` offset.

## Evidence

- Packwiz entry: `pack/mods/apothic-attributes.pw.toml` (`ApothicAttributes-1.21.1-2.11.0.jar`, `sha1:7ff0e452e10cb582c188626a413037e63db9ca04`, CurseForge project `898963`, file `9006294`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/coremods.json` (empty), `apothic_attributes.mixins.json`.
- Decompiled source (`.cache/mod-reference/src/apothic-attributes/main/`): `ApothicAttributes.java`, `ALConfig.java`, `api/ALObjects.java`, `api/ALCombatRules.java`, `api/AbilityCooldowns.java`, `api/CooldownTracker.java`, `impl/AttributeEvents.java`, `commands/BonusModifierCommand.java`, `mob_effect/{Bleeding,Detonation,Flying,Grievous,Knowledge,Sundering,Vitality}Effect.java`, `util/{AuxDmgTracker,AttributesUtil}.java`, `compat/{CuriosCompat,AttributesJEIPlugin}.java`, `client/AttributesLibClient.java`, `payload/ConfigPayload.java`, and all 8 mixins.
- Jar data & lang: 37 files in `data/apothic_attributes/brewing_mixes/`, 5 in `data/apothic_attributes/damage_type/`, 5 damage type tag JSONs, and `.cache/mod-reference/kit/lang/apothic-attributes.json` (161 keys).
- Cross-mod source inspected: `.cache/mod-reference/src/apotheosis-no-flight/main/dev/texbio/apotheosisnoflight/{FlyingItems,RemoveFlyingLootModifier}.java` and `mixin/{MixRegistryMixin,AttributeAffixMixin}.java`.
- Runtime configs: `.cache/mod-reference/server-config/apotheosis/apothic_attributes.cfg` (identical to Prism instance config), `.cache/mod-reference/server-config/apotheosisnoflight-common.toml`, `.cache/mod-reference/server-config/apotheosis_balance/attributes.cfg`, `.cache/mod-reference/server-config/attributefix/apothic_attributes/*.json`.
- Inventory TSV & CLI checks: `docs/mods/reference/data/apothic-attributes.tsv` (7 effects); `python3 scripts/mod_reference.py show` verified no direct recipes/loot/tags for the 7 effect IDs.
