+++
path = "mods/bomd-nouveau.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# BOMD & Nouveau

BOMD & Nouveau (`bomd_nouveau`, `bomd-nouveau-0.1.4-mc1.21.1-neoforge.jar`, `both` sides) exposes 11 Bosses of Mass Destruction boss abilities as Ars Nouveau glyphs executed through Ars Conflux. Four glyphs are projectile-replacement augments injected into every registered Ars Conflux projectile carrier; seven are spell effects covering delayed AoE bursts, wall phasing, and a channeled laser.

## Abilities and progression

All 11 glyphs are tier 1 (`defaultTier() = SpellTier.ONE`), have `0` Ars glyph mana cost (charging through `BomdResources` via Ars Conflux instead), and are crafted with an `ars_nouveau:glyph` recipe costing `27` XP and one `ars_nouveau:source_gem` plus one BOMD boss drop or weapon. In this pack, `bosses_of_mass_destruction.json5` sets `lichConfig.missile.damage = 9.0` (Slowness III, 100 ticks), `lichConfig.comet.explosionStrength = 4.0`, `voidBlossomConfig.attack = 12.0`, `obsidilithConfig.attack = 16.0`, and `gauntletConfig.attack = 16.0`; `ars_nouveau/glyph_harm.toml` sets `amplify = 2.0`.

| Name | ID | Notes |
| --- | --- | --- |
| Lich Missile | `bomd_nouveau:glyph_lich_missile` | Projectile augment (schools: Anima, Water); replaces carrier with `MagicMissileProjectile`, dealing `13.5` (`9.0 × 1.5 + 2.0 × amplify`) `bomd_nouveau:projectile` damage and applying Slowness III (`amplifier = 2`) for 100 ticks (5 s). Cost `40` mana (`+10`/Amplify), cooldown `2.0` s. Recipe: `bosses_of_mass_destruction:ancient_anima` + `ars_nouveau:source_gem`. |
| Petal Blade | `bomd_nouveau:glyph_petal_blade` | Projectile augment (school: Earth); replaces carrier with `PetalBladeProjectile`, dealing `18.0` (`12.0 × 1.5 + 2.0 × amplify`) `bomd_nouveau:projectile` damage. Cost `50` mana (`+10`/Amplify), cooldown `2.0` s. Recipe: `bosses_of_mass_destruction:void_thorn` + `ars_nouveau:source_gem`. |
| Lich Comet | `bomd_nouveau:glyph_lich_comet` | Projectile augment (school: Anima); replaces carrier with `CometProjectile`, exploding on impact with strength `4.0 + 0.5 × amplify` (min `0.1`, no block damage while `comet_terrain_damage = false`). Shootable mid-flight to trigger remaining spell effects and discard the comet. Cost `200` mana (`+10`/Amplify), cooldown `15.0` s. Recipe: `bosses_of_mass_destruction:ancient_anima` + `ars_nouveau:source_gem`. |
| Spore Ball | `bomd_nouveau:glyph_spore_ball` | Projectile augment (school: Earth); replaces carrier with `SporeBallProjectile`, dealing `18.0` (`12.0 × 1.5 + 2.0 × amplify`) `bomd_nouveau:projectile` damage on entity hit, then erupting via `RiftBurst` over a radius-`7.0` circle `30` ticks (1.5 s) after landing for `18.0` `bomd_nouveau:shield_piercing` damage and Poison I (140 ticks / 7 s). Cost `150` mana (`+10`/Amplify), cooldown `10.0` s. Recipe: `bosses_of_mass_destruction:void_thorn` + `ars_nouveau:source_gem`. |
| Comet Burst | `bomd_nouveau:glyph_comet_burst` | Effect (school: Anima; Amplify/Dampen); immediately triggers a `CometProjectile` explosion at the resolved location (strength `4.0 + 0.5 × amplify`, no block damage with `comet_terrain_damage = false`). Cost `200` mana (`+10`/Amplify), cooldown `15.0` s. Recipe: `bosses_of_mass_destruction:ancient_anima` + `ars_nouveau:source_gem`. |
| Spore Burst | `bomd_nouveau:glyph_spore_burst` | Effect (school: Earth; Amplify/Dampen); spawns a landed `SporeBallProjectile` at the resolved location and triggers its radius-`7.0`, `30`-tick delayed `RiftBurst` (`18.0 + 2.0 × amplify` `bomd_nouveau:shield_piercing` damage, Poison I for 140 ticks). Cost `150` mana (`+10`/Amplify), cooldown `10.0` s. Recipe: `bosses_of_mass_destruction:void_thorn` + `ars_nouveau:source_gem`. |
| Obsidian Burst | `bomd_nouveau:glyph_obsidian_burst` | Effect (school: Earth; Amplify/Dampen); warns a radius-`7.0` ground disk and erupts after `30` ticks (1.5 s) for `24.0` (`16.0 × 1.5 + 2.0 × amplify`) `bomd_nouveau:shield_piercing` damage, setting hit targets' Y velocity to `1.3`. Cost `200` mana (`+10`/Amplify), cooldown `10.0` s. Recipe: `bosses_of_mass_destruction:obsidian_heart` + `ars_nouveau:source_gem`. |
| Fire Wave | `bomd_nouveau:glyph_fire_wave` | Effect (schools: Fire, Earth; Amplify/Dampen); places 5 sequential radius-`4.0` disks along a 30-block line starting 4 blocks ahead in the horizontal trigger direction (warnings start at tick `20`, spaced `8` ticks apart; each erupts `20` ticks after warning). Deals `24.0` (`16.0 × 1.5 + 2.0 × amplify`) `bomd_nouveau:shield_piercing` damage, sets Y velocity to `0.8`, and calls `setRemainingFireTicks(5)` (see Problems found). Cost `300` mana (`+10`/Amplify), cooldown `12.0` s. Recipe: `bosses_of_mass_destruction:obsidian_heart` + `ars_nouveau:source_gem`. |
| Obsidian Spikes | `bomd_nouveau:glyph_obsidian_spikes` | Effect (school: Earth; Amplify/Dampen); erupts 3 rounds of radius-`2.0` disks at ticks `30`, `60`, and `90` (each erupting `20` ticks after warning), tracking an entity target's predicted position (`deltaMovement × 10`, clamped to 6 blocks). Deals `24.0` (`16.0 × 1.5 + 2.0 × amplify`) `bomd_nouveau:shield_piercing` damage and applies Slowness III (`amplifier = 2`) for 120 ticks (6 s). Cost `240` mana (`+10`/Amplify), cooldown `12.0` s. Recipe: `bosses_of_mass_destruction:obsidian_heart` + `ars_nouveau:source_gem`. |
| Earthdive | `bomd_nouveau:glyph_earthdive` | Effect (schools: Earth, Manipulation; **no augments**); teleports the caster or an allied living entity target through a wall using BOMD's `WallTeleport` (scans up to 3 blocks for a redstone-conducting block, then up to 20 blocks for two stacked air blocks; unbreakable blocks abort). Checks eye height then `eye - 1.0`, verifies chunks loaded across 0–26 blocks and collision/border safety, dismounts, and resets fall distance. Cost `100` mana; cooldown `5.0` s committed only on successful teleport. Recipe: `bosses_of_mass_destruction:earthdive_spear` + `ars_nouveau:source_gem`. |
| Gauntlet Laser | `bomd_nouveau:glyph_gauntlet_laser` | Effect (school: Manipulation; Amplify/Dampen, Extend Time/Duration Down); charges for `25` ticks (1.25 s, free), then sweeps a 30-block beam with an `8`-tick aiming lag queue for `60 + 20 × duration` ticks (3 s base; clamped `1`–`1200` ticks / 60 s). Emits from self or an allied living entity target's eyes (non-allied entity hits fail to start); point triggers use incoming direction. Stops at collider blocks without breaking them. Deals `18.0` (`16.0 × 0.75 × 1.5 + 2.0 × amplify`) `bomd_nouveau:gauntlet_laser` damage per hit to non-allied living entities in line. Pays `120` mana (`+10`/Amplify) upfront for each 20-tick (1 s) active segment and terminates if mana runs out. Cooldown `10.0` s. Recipe: `bosses_of_mass_destruction:blazing_eye` + `ars_nouveau:source_gem`. |

## In this pack

- No KubeJS scripts, `pack/global_packs/` datapacks, or committed `pack/config/` files override or configure `bomd_nouveau`.
- All 11 glyphs are tagged `#ars_additions:forgotten_knowledge` in the resolved pack data (dynamic tag from [Ars Additions](ars-additions.md); `data/ars_additions/tags/item/forgotten_knowledge.json` itself is empty).
- Runtime server configs (`bomd_nouveau-server.toml` and `bomd_nouveau/glyph_*.toml`) are identical between `.cache/mod-reference/server-config/` and the local Prism instance, and leave every setting at mod defaults:
  - `comet_terrain_damage = false` (comet explosions deal entity damage and particles without breaking blocks).
  - `mana.per_amplify = 10`; per-ability mana costs match the table above.
  - `cooldowns.enabled = true`, `cooldowns.creativeCooldown = false`; per-ability cooldowns match the table above.
  - Every `glyph_*.toml` keeps `enabled = true`, `cost = 0`, `starter = false`, `glyph_tier = 1`, `per_spell_limit = 2147483647`, and empty `augment_limits` / `augment_cost_overrides` / `invalid_combos`.
- All 11 glyph item models (`assets/bomd_nouveau/models/item/glyph_*.json`) inherit directly from existing `bosses_of_mass_destruction:item/{ancient_anima,void_thorn,obsidian_heart,earthdive_spear,blazing_eye}` models, and the laser renderer references the existing `bosses_of_mass_destruction:textures/entity/gauntlet_beam.png` texture.
- The mod adds `"ars_nouveau.school.necromancy": "Anima"` in `assets/bomd_nouveau/lang/en_us.json`, supplying a display name for `SpellSchools.NECROMANCY` (which base Ars Nouveau does not define in its own `en_us.json`).

### Problems found

- **Fire Wave only ignites for 0.25 seconds (`GroundEffects.java:213`).** The tooltip claims Fire Wave is "launching and igniting creatures", but `GroundEffects.damage` calls `target.setRemainingFireTicks(5)` (5 ticks = 0.25 s) rather than 5 seconds (`100` ticks).
- **Hardcoded augment tooltip text overrides localized keys (`BomdEffectGlyph.java:108-111`).** For every effect glyph except `glyph_earthdive` and `glyph_gauntlet_laser` (affecting `glyph_comet_burst`, `glyph_spore_burst`, `glyph_obsidian_burst`, `glyph_fire_wave`, and `glyph_obsidian_spikes`), `addAugmentDescriptions` hardcodes `"Increases damage for spores or explosion strength for comets."` / `"Decreases damage for spores or explosion strength for comets."` instead of using the per-glyph `ars_nouveau.augment_desc.glyph_*_glyph_{amplify,dampen}` translations shipped in `assets/bomd_nouveau/lang/en_us.json`.
- **Stale Gauntlet Laser mana config comment (`BomdConfig.java:53`, `bomd_nouveau-server.toml`).** The comment states `"At most three payments per beam."`, which holds only at default duration (60 ticks / 3 s); `GauntletLaser.tick` charges `120 + 10 × amplify` mana every 20 ticks for the full `activeTicks(duration)` window (up to 1200 ticks / 60 payments with Extend Time).

## Technical behaviour

- **Registration & carriers:** `BomdNouveau` registers the server config (`BomdConfig.SPEC`), all 11 glyphs (`GlyphCatalog.register()`), the Ars Conflux active-cast/cooldown provider (`BomdActiveCastProvider.register()`), the `bomd_nouveau:laser_visual` clientbound payload, and a creative tab (`itemGroup.bomd_nouveau`). During setup (`enqueueWork(GlyphCatalog::configureCarriers)`), the 4 projectile glyphs are appended to `compatibleAugments` of every registered Ars Conflux `CarrierProfile`.
- **Mana & cooldowns:** `BomdResources.quote` charges `BomdConfig.cost(ability) + count(AugmentAmplify) × per_amplify` via Ars Conflux's `ArsManaAccount`. `BomdCooldowns` uses Ars Conflux `PersistentCooldowns` under namespace `bomd_nouveau:cooldowns` (`bomd_nouveau_cooldowns` key). Every glyph except `glyph_earthdive` commits its cooldown on active release; `glyph_earthdive` commits only when teleportation succeeds. Creative mode bypasses cooldowns (`creativeCooldown = false`).
- **Damage types & tags:** Ships three custom damage types (all `scaling: "never"`, `exhaustion: 0.1`):
  - `bomd_nouveau:projectile` (`message_id: "thrown"`), tagged `#minecraft:is_projectile`.
  - `bomd_nouveau:shield_piercing` (`message_id: "mob"`), tagged `#minecraft:bypasses_shield`.
  - `bomd_nouveau:gauntlet_laser` (`message_id: "mob"`), **not** tagged `#minecraft:bypasses_shield` or `#minecraft:is_projectile`.
- **Mixins (`bomd_nouveau.mixins.json`, 7 common, 0 client, 0 server):**
  - `NativeStateMixin` (`BaseThrownItemProjectile`): adds synced integer mode (`0` native, `1` carrier-driven projectile, `2` effect-spawned payload), damage, trajectory carrier reference, and resolving flag; disables saving managed entities (`shouldBeSaved() == false`).
  - `ManagedMovementMixin` (`ThrowableProjectile`): overrides `tick` when `mode != 0` so managed payloads follow Ars Conflux trajectory on the server, interpolate client-side for `mode == 1`, and discard `mode == 2` payloads after 100 ticks.
  - `ProjectileHitAccess` (`Projectile`): `@Invoker("onHit")` used by `NativePayloads.impact`.
  - `NativeDamageMixin` (`MagicMissileProjectile`, `PetalBladeProjectile`): replaces boss attack-attribute lookup and `thrown` damage source when `mode != 0`.
  - `SporeDamageMixin` (`SporeBallProjectile`): forces `impacted = true` on client tick for `mode == 2` and replaces damage, `BMDUtils.shieldPiercing`, and `thrown` sources when `mode != 0`.
  - `ManagedCometHurtMixin` (`CometProjectile`): lets players shoot down `mode == 1` comets in flight, resolving remaining spell effects at the comet's position before discarding both comet and carrier.
  - `NativeArsDamageMixin` (`MagicMissileProjectile`, `PetalBladeProjectile`, `SporeBallProjectile`): wraps `Entity#hurt` / `LivingEntity#hurt` with `NativeSpellDamage.hurt` so Ars Conflux spell damage hooks and attributes apply.
- **Networking & client visuals:** `LaserVisualPayload` (`bomd_nouveau:laser_visual`, protocol `"1"`) broadcasts beam origin, end, direction, active flag, and tick lease to players within `96.0` blocks. `LaserVisuals` tracks up to `256` active leases, emits red `SPARKLES` particles each client tick, and renders the beam in `RenderLevelStageEvent.Stage.AFTER_PARTICLES` via BOMD's `VanillaCopies.renderBeam`.

## Integrations

- **Required dependencies:** [Ars Nouveau](ars-nouveau.md) (`[5.13.1,6)`), [Ars Conflux](ars-conflux.md) (`[0.1.47,0.2)`), [Bosses of Mass Destruction](bosses-of-mass-destruction-forge.md) (`[1.3.3,1.4)`).
- **Ars Nouveau / Ars Conflux:** Reads `EffectHarm.INSTANCE.AMP_VALUE` (`2.0`) for Amplify/Dampen scaling; delegates active-cast checks, cooldown persistence (`preserve_on_death = true` in `ars_conflux-server.toml`), discount rings (`10%` / `20%` percentage reductions), ally checks (`Allies.areAllies`), and `NativeSpellDamage` hooks to Ars Conflux.
- **Ars Additions:** All 11 glyphs appear in `#ars_additions:forgotten_knowledge` at runtime.
- **License metadata note:** `META-INF/neoforge.mods.toml`, `NOTICE`, and `THIRD_PARTY_NOTICES.md` declare `LGPL-3.0-only`, and the jar bundles `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`, and `licenses/GPL-3.0.txt`.

## Needs a runtime test

- Confirm `bomd_nouveau:glyph_fire_wave` ignition duration in-game (expected 0.25 s from `setRemainingFireTicks(5)` vs tooltip claim).
- Confirm `bomd_nouveau:glyph_gauntlet_laser` mana drain and beam rendering when extended past 3 seconds with Extend Time (and verify client-side beam origin alignment for both self-cast and allied entity targets).
- Confirm `#ars_additions:forgotten_knowledge` inclusion behavior with Ars Additions glyph discovery / Lootr / Reliquary.

## Evidence

- `pack/mods/bomd-nouveau.pw.toml` — `bomd-nouveau-0.1.4-mc1.21.1-neoforge.jar`, `sha1:ed966dd8474a8d4dc28b3ff36816e927e7cddfe8`, CurseForge project `1739402`, file `10212461`, `side = "both"`.
- Archive metadata: `META-INF/neoforge.mods.toml`, `bomd_nouveau.mixins.json`, `assets/bomd_nouveau/lang/en_us.json`, `assets/bomd_nouveau/models/item/glyph_*.json`, `data/bomd_nouveau/recipe/*.json` (11), `data/bomd_nouveau/damage_type/*.json` (3), `data/minecraft/tags/damage_type/{bypasses_shield,is_projectile}.json`, `NOTICE`, `THIRD_PARTY_NOTICES.md`.
- Decompiled source (`.cache/mod-reference/src/bomd-nouveau/main/`, all 25 Java files): `BomdNouveau`, `ArsSchoolAssignments`, `GlyphCatalog`, `api/Ability`, `platform/{BomdConfig,NativeEffects}`, `glyph/{BomdEffectGlyph,BomdProjectileGlyph}`, `casting/{BomdActiveCastProvider,BomdCooldowns,BomdResources,GauntletLaser,GroundEffects,ManagedProjectile,NativePayloads,ProjectileCasting}`, `client/LaserVisuals`, `network/LaserVisualPayload`, and all 7 mixin classes.
- Cross-referenced decompiled BOMD classes (`.cache/mod-reference/src/bosses-of-mass-destruction-forge/main/`): `SporeBallProjectile`, `PetalBladeProjectile`, `MagicMissileProjectile`, `CometProjectile`, `WallTeleport`.
- Runtime configs: `.cache/mod-reference/server-config/bomd_nouveau-server.toml`, `.cache/mod-reference/server-config/bomd_nouveau/glyph_*.toml`, `.cache/mod-reference/server-config/bosses_of_mass_destruction.json5`, `.cache/mod-reference/server-config/ars_nouveau/glyph_harm.toml`, `.cache/mod-reference/server-config/ars_conflux-server.toml`, and Prism config diff check (`bomd_nouveau-server.toml`).
- Pack inventory & lookup: `docs/mods/reference/data/bomd-nouveau.tsv` (11 items) and `python3 scripts/mod_reference.py show` for all 11 glyphs and the 5 BOMD ingredient items.
