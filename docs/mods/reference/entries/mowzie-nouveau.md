+++
path = "mods/mowzie-nouveau.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mowzie & Nouveau

Unofficial [Mowzie's Mobs](mowzies-mobs.md) integration for [Ars Nouveau](ars-nouveau.md), built on [Ars Conflux](ars-conflux.md) (`mowzies-nouveau-0.1.5-mc1.21.1-neoforge.jar`, `both` sides, MIT, author `EndXiom`). It registers 18 Tier-1 glyphs (15 effects, 2 projectile carrier-replacement augments, and 1 geomancy sizing augment) and 14 non-saved runtime effect entities that wrap Mowzie's Mobs' native attacks, particles, sounds, and tunneling ability.

## Abilities and progression

All 18 glyphs are Tier 1 (`defaultTier() = SpellTier.ONE`), tagged `#ars_additions:forgotten_knowledge` at runtime, and crafted via `ars_nouveau:glyph` with `exp = 27` plus one `ars_nouveau:source_gem` and one Mowzie's Mobs drop or boss item. Every recipe ingredient is obtainable in this pack from Mowzie's Mobs loot tables:

- `mowziesmobs:naga_fang` (Naga)
- `mowziesmobs:ice_crystal` (Frostmaw drop/steal)
- `mowziesmobs:sol_visage` (Umvuthi)
- `mowziesmobs:umvuthana_mask_fury` (Umvuthana Fury / `umvuthana_grove_chest`)
- `mowziesmobs:bluff_rod` (Bluff)
- `mowziesmobs:sculptor_staff` (Tongbi / `monastery_chest`)
- `mowziesmobs:earthrend_gauntlet` (Tongbi's climbing test, `sculptor_test`)
- `mowziesmobs:elokosa_paw_{crescent,full,gibbous,half,new}` (Elokosa Howler, matching moon phase)

`getDefaultManaCost()` and `getCastingCost()` return `0` on every glyph. Actual mana is charged at resolve/launch and per second of channel upkeep by Ars Conflux (`ResourceCharge`) using `mowzies_nouveau-server.toml`: `per_amplify = 10` mana per Amplify at launch and each channel renewal, `per_mass = 20` mana per Geomantic Mass, and `extend_ticks = 20` ticks per Extend Time (capped at `maximum_active_ticks = 200`, `maximum_lifetime_ticks = 1200`, `maximum_poison_ticks = 1200`, `maximum_duration_ticks = 1200`). `AugmentSupport.withReductions` adds Dampen / Duration Down where matching scaling applies.

| Name | ID | Type | School | Payload mana | Cooldown | Inputs | Augments & behaviour |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Glyph of Acid Ball | `mowzies_nouveau:glyph_acid_ball` | Augment (`ProjectileForm`) | Earth | 40 | 3 s | `mowziesmobs:naga_fang`, `ars_nouveau:source_gem` (`exp 27`) | Amplify (on carrier), Extend Time (poison). Replaces any Ars Conflux projectile carrier with `SpellAcidBall`; proximity check (1.0 block, ignores `EntityNaga` and allies) and impact splash (`80`-tick base poison, max `1200`) |
| Glyph of Acid Splash | `mowzies_nouveau:glyph_acid_splash` | Effect | Earth | 30 | 3 s | `mowziesmobs:naga_fang`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time. Spawns `SpellAcidSplash` at target location, triggers native explode at tick 2, discards at tick 5 (8-tick session); `80`-tick base poison, max `1200` |
| Glyph of Boulder Lift | `mowzies_nouveau:glyph_boulder_lift` | Effect | Earth | 60 | 4 s | `mowziesmobs:earthrend_gauntlet`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time, Geomantic Mass. Lifts a floating boulder from usable earthen ground (base tier index 1, +1 per Mass up to Huge; 300-tick base lifetime); owner/ally punches to launch at `0.5 × speed` |
| Glyph of Geomantic Mass | `mowzies_nouveau:glyph_geomantic_mass` | Augment | Earth | +20 / aug | — | `mowziesmobs:bluff_rod`, `ars_nouveau:source_gem` (`exp 27`) | —. Scales `glyph_boulder_lift` charge tier and `glyph_pillar_rise` width up to Huge; adds `per_mass` (20) payload mana per augment |
| Glyph of Ice Ball | `mowzies_nouveau:glyph_ice_ball` | Augment (`ProjectileForm`) | Water | 60 | 3 s | `mowziesmobs:ice_crystal`, `ars_nouveau:source_gem` (`exp 27`) | Amplify (on carrier). Replaces any Ars Conflux projectile carrier with `SpellIceBall`; freezes and damages on impact before continuing downstream spell effects |
| Glyph of Ice Breath | `mowzies_nouveau:glyph_ice_breath` | Effect (channel) | Water | 40 | 6 s | `mowziesmobs:ice_crystal`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time. Self/ally emitter; 10-tick warmup, 60-tick base active, 20 mana/s upkeep; temporarily freezes surface water when `freeze_surface_water = true` |
| Glyph of Crescent Moon Curse | `mowzies_nouveau:glyph_paw_crescent` | Effect (paw curse) | Anima (Necromancy) | 100 | 90 s | `mowziesmobs:elokosa_paw_crescent`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time, AoE. Inflicts Fragility in 10-block base radius (max 24, amp 0–3, base 600 ticks, max 1200); shares 90 s cooldown with all 5 paw glyphs |
| Glyph of Full Moon Curse | `mowzies_nouveau:glyph_paw_full` | Effect (paw curse) | Anima (Necromancy) | 50 | 90 s | `mowziesmobs:elokosa_paw_full`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time, AoE. Inflicts Weakness in 10-block base radius (max 24, amp 0–3, base 600 ticks from Mowzie config, max 1200); shares 90 s cooldown with all 5 paw glyphs |
| Glyph of Gibbous Moon Curse | `mowzies_nouveau:glyph_paw_gibbous` | Effect (paw curse) | Anima (Necromancy) | 50 | 90 s | `mowziesmobs:elokosa_paw_gibbous`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time, AoE. Inflicts Slowness in 10-block base radius (max 24, amp 0–3, base 600 ticks, max 1200); shares 90 s cooldown with all 5 paw glyphs |
| Glyph of Half Moon Curse | `mowzies_nouveau:glyph_paw_half` | Effect (paw curse) | Anima (Necromancy) | 35 | 90 s | `mowziesmobs:elokosa_paw_half`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time, AoE. Inflicts Mining Fatigue in 10-block base radius (max 24, amp 0–3, base 600 ticks, max 1200); shares 90 s cooldown with all 5 paw glyphs |
| Glyph of New Moon Curse | `mowzies_nouveau:glyph_paw_new` | Effect (paw curse) | Anima (Necromancy) | 150 | 90 s | `mowziesmobs:elokosa_paw_new`, `ars_nouveau:source_gem` (`exp 27`) | Extend Time, AoE. Inflicts Eclipse (suppresses/restores other status effects; no Amplify scaling) in 10-block base radius (max 24, base 600 ticks, max 1200); shares 90 s cooldown with all 5 paw glyphs |
| Glyph of Pillar Rise | `mowzies_nouveau:glyph_pillar_rise` | Effect | Earth | 80 | 8 s | `mowziesmobs:earthrend_gauntlet`, `ars_nouveau:source_gem` (`exp 27`) | Extend Time, Geomantic Mass. Raises a pillar from usable earthen ground (base tier index 0, +1 per Mass up to Huge; 300-tick base lifetime, stops at ceilings or `pillar_height = 8`) |
| Glyph of Rock Sling | `mowzies_nouveau:glyph_rock_sling` | Effect | Earth | 90 | 3 s | `mowziesmobs:sculptor_staff`, `ars_nouveau:source_gem` (`exp 27`) | Amplify. Raises 3 `GeomancyTier.SMALL` rolling stones that fire after a short delay along incoming/look direction; falls back to dirt if ground is unusable |
| Glyph of Solar Beam | `mowzies_nouveau:glyph_solar_beam` | Effect (channel) | Fire | 80 | 12 s | `mowziesmobs:sol_visage`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time. Self/ally emitter; 20-tick warmup, 55-tick base active, 60 mana/s upkeep; applies Slowness III to player emitter if configured |
| Glyph of Solar Flare | `mowzies_nouveau:glyph_solar_flare` | Effect (pulse) | Fire | 50 | 6 s | `mowziesmobs:umvuthana_mask_fury`, `ars_nouveau:source_gem` (`exp 27`) | Amplify. Fires at tick 13 (base damage `2.0 × suns_blessing_attack_multiplier`, 3.2-block radius, 1.8 horizontal knockback); self/ally target follows emitter with Slowness III |
| Glyph of Sunstrike | `mowzies_nouveau:glyph_sunstrike` | Effect | Fire | 50 | 3 s | `mowziesmobs:sol_visage`, `ars_nouveau:source_gem` (`exp 27`) | Amplify (0.5× `glyph_harm` step). Open-sky strike on exposed ground (35-tick warmup, 1260-tick cap); requires `canSeeSkyFromBelowWater` |
| Glyph of Supernova | `mowzies_nouveau:glyph_supernova` | Effect (pulse) | Fire | 250 | 30 s | `mowziesmobs:sol_visage`, `ars_nouveau:source_gem` (`exp 27`) | Amplify. Pulls non-allies within 16 blocks during ticks 1–29, blackhole cue at tick 30, spawns `supernova` at tick 44; self/ally target follows emitter with Resistance II (ticks < 44) and Slowness V (ticks < 84) |
| Glyph of Tunnel | `mowzies_nouveau:glyph_tunnel` | Effect (channel) | Earth, Manipulation | 60 | 10 s | `mowziesmobs:earthrend_gauntlet`, `ars_nouveau:source_gem` (`exp 27`) | Amplify, Extend Time. Self/ally **player** only (needs `enable_tunneling = true`, no collision, not riding/already tunneling); 100-tick base active, 20 mana/s upkeep; fakes Earthrend Gauntlet without durability loss, blocks fall damage, restores displaced blocks on cancel |

The 14 registered `MobCategory.MISC` entities are all `noSave()`, `clientTrackingRange(10)`, `updateInterval(1)`, and implement `BridgeEffect` (discarding server-side if the caster, damage owner, or executor dies, is removed, or changes dimension).

| Name | ID | Class | Size | Client renderer | Behaviour |
| --- | --- | --- | --- | --- | --- |
| Spell Acid Ball | `mowzies_nouveau:acid_ball` | `SpellAcidBall` | `1.0×1.0` | `RenderPoisonBall` | Carrier replacement for `glyph_acid_ball`; gravity/move/collision/expiry suppressed server-side via `PoisonBallMixin` so Ars trajectory controls flight |
| Spell Acid Splash | `mowzies_nouveau:acid_splash` | `SpellAcidSplash` | `1.0×1.0` | `NoopRenderer` | Stationary burst for `glyph_acid_splash`; calls native `explode()` at tick 2, discards at tick 5 |
| Spell Boulder | `mowzies_nouveau:boulder` | `SpellBoulder` | `1.0×1.0` | `RenderBoulder` | Floating/launchable boulder for `glyph_boulder_lift`; ignores allies in `travellingBlockedBy` |
| Spell Ice Ball | `mowzies_nouveau:ice_ball` | `SpellIceBall` | `0.1×0.1` | `NoopRenderer` | Carrier replacement for `glyph_ice_ball`; broadcasts event `80` on impact to play native client explosion |
| Spell Ice Breath | `mowzies_nouveau:ice_breath` | `SpellIceBreath` | `0.0×0.0` | `NoopRenderer` | Channeled breath for `glyph_ice_breath`; follows emitter eye height − 0.5 |
| Spell Paw Burst | `mowzies_nouveau:paw_burst` | `PawBurst` / `SpellPawBurst` | `0.1×0.1` | `NoopRenderer` | Applies moon-phase `MobEffect` at tick 2, broadcasts event `82` for `PawVisuals` ring/pixel burst, discards at tick 24 |
| Spell Pillar | `mowzies_nouveau:pillar` | `SpellPillar` | `1.0×1.0` | `RenderPillar` | Rising pillar for `glyph_pillar_rise`; checks ceiling collisions and `pillar_height` cap each tick |
| Spell Rock Sling | `mowzies_nouveau:rock_sling` | `SpellRockSling` | `1.0×1.0` | `RenderRockSling` | Rolling stone projectile for `glyph_rock_sling`; ignores allies in `travellingBlockedBy` |
| Spell Solar Beam | `mowzies_nouveau:solar_beam` | `SpellSolarBeam` | `0.1×0.1` | `RenderSolarBeam` | Channeled beam for `glyph_solar_beam`; plays client beam sound at tick 1; skips `PlayerData.setUsingSolarBeam` |
| Spell Solar Flare | `mowzies_nouveau:solar_flare` | `SpellSolarPulse` | `0.1×0.1` | `NoopRenderer` | Pulse emitter for `glyph_solar_flare`; emits orb/flame particles client-side and deals knockback burst at tick 13 |
| Spell Sunstrike | `mowzies_nouveau:sunstrike` | `SpellSunstrike` | `0.1×0.1` | `RenderSunstrike` | Delayed sky-strike entity for `glyph_sunstrike`; calls `onSummon()` when added |
| Spell Supernova | `mowzies_nouveau:supernova` | `SpellSuperNova` | `0.1×0.1` | `RenderSuperNova` | Expanding blast entity spawned at tick 44 by `supernova_charge` |
| Spell Supernova Charge | `mowzies_nouveau:supernova_charge` | `SpellSolarPulse` | `0.1×0.1` | `NoopRenderer` | Charging/pulling emitter for `glyph_supernova`; spawns `mowzies_nouveau:supernova` at tick 44, discards after tick 84 |
| Spell Tunnel | `mowzies_nouveau:tunnel` | `SpellTunnel` | `0.1×0.1` | `NoopRenderer` | Server/client wrapper driving `NativeTunnelAbility` for `glyph_tunnel`; broadcasts event `81` on exit/surfacing |

## In this pack

- **Build & side:** `mowzies-nouveau-0.1.5-mc1.21.1-neoforge.jar`, `both` sides. Required dependencies: `ars_nouveau` (`[5.13.1,6)`), `ars_conflux` (`[0.1.47,0.2)`), `mowziesmobs` (`[1.8.2,1.9)`), NeoForge `[21.1.250,21.2)`, Minecraft `1.21.1`.
- **No pack overrides or scripts:** No matches under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` (no FTB Quests chapters reference `mowzies_nouveau`). Catalog entry in `docs/installed/catalog.toml` tags it `["compat", "magic", "boss", "ars-nouveau"]`.
- **Runtime config:** `.cache/mod-reference/server-config/mowzies_nouveau-server.toml` matches the Prism instance config identically and uses mod defaults: `cooldowns.enabled = true`, `creative_cooldown = false`, `freeze_surface_water = true`, `solar_player_slowness = true`, `solar_pulse_player_slowness = true`, `paws.radius = 10.0`, `paws.maximum_radius = 24.0`, `paws.maximum_amplifier = 3`, `geomancy.pillar_height = 8`.
- **Referenced Mowzie's Mobs / Ars Nouveau defaults:**
  - `mowziesmobs-common.toml`: `elokosa_paw.effect_duration = 600` ticks (30 s), `suns_blessing.suns_blessing_attack_multiplier = 1.0`, `earthrend_gauntlet.enable_tunneling = true`.
  - `ars_nouveau/glyph_harm.toml`: `amplify = 2.0` (used by `NativeDamage.increment()`).

### Problems found

- **Unused augment lang keys:** `assets/mowzies_nouveau/lang/en_us.json` defines `ars_nouveau.augment_desc.glyph_paw_new_glyph_amplify` (and `_glyph_dampen`), `glyph_pillar_rise_glyph_amplify` (and `_glyph_dampen`), and `glyph_geomantic_mass_glyph_amplify` (and `_glyph_dampen`), even though `MowzieGlyph.baseAugments()` excludes `AugmentAmplify` for `glyph_paw_new` and `glyph_pillar_rise`, and `glyph_geomantic_mass` is itself an `AbstractAugment`.
- **Inconsistent Amplify equivalence on projectile augments:** `AcidBallGlyph.initialCharge` and `IceBallGlyph.initialCharge` count only exact `AugmentAmplify.INSTANCE`, whereas `MowzieGlyph.firstCharge` uses `AugmentEquivalence.sum(augments, AugmentAmplify.INSTANCE)`. (Minor; only relevant when another addon provides an equivalent Amplify augment.)
- **Leftover `.bak` configs in server-config:** `.cache/mod-reference/server-config/mowzies_nouveau/` contains `glyph_acid_ball-1.toml.bak` and `glyph_ice_ball-1.toml.bak` (older Ars Nouveau glyph config schema without `augment_limits`).
- **Missing entity translation keys:** `assets/mowzies_nouveau/lang/en_us.json` has no `entity.mowzies_nouveau.*` keys, so the 14 effect entities appear as raw keys in registries/dumps.
- **Unbreakable boss drops used as crafting inputs:** `glyph_solar_beam`, `glyph_sunstrike`, and `glyph_supernova` each require `mowziesmobs:sol_visage`, `glyph_boulder_lift`, `glyph_pillar_rise`, and `glyph_tunnel` each require `mowziesmobs:earthrend_gauntlet`, and `glyph_ice_ball`/`glyph_ice_breath` each require `mowziesmobs:ice_crystal` (each unbreakable by default in Mowzie's Mobs, requiring separate boss drops/steals if consumed by Ars Nouveau's glyph recipe).

## Technical behaviour

- **Registration & carrier patching (`MowziesNouveau`, `GlyphCatalog`):** Registers the 14 entity types, server config (`Type.SERVER`), creative tab `itemGroup.mowzies_nouveau`, and all 18 glyphs with `GlyphPresentation`. On setup (`enqueueWork`), `GlyphCatalog.configureCarriers()` appends `ICE_BALL` and `ACID_BALL` to every `CarrierRegistry` profile's `compatibleAugments`.
- **Cooldowns (`MowzieCooldowns`):** Persisted via Ars Conflux `PersistentCooldowns` under NBT namespace `mowzies_nouveau_cooldowns`. Casting any of the 5 paw glyphs places **all five** paw abilities on cooldown (`90 s` default). Cooldowns are skipped in Creative mode (`creative_cooldown = false`) or when `cooldowns.enabled = false`.
- **Damage attribution & scaling (`NativeDamage`):** Routes Mowzie entity damage through Ars Conflux `NativeSpellDamage.hurt` with a `DamageSource` owned by `frame.damageOwner()`, skipping allies via `Allies.areAllies`. `single()` adds `amplification × EffectHarm.AMP_VALUE × share` (`share = 0.5` for `SunstrikeMixin`, `1.0` for all other single hits). `mixed()` (used by `SolarBeamMixin` and `SuperNovaMixin`) adds `amplification × AMP_VALUE` to `a + b` and scales both sources proportionally.
- **Common mixins (`mowzies_nouveau.mixins.json`, 12 common, 0 client, 0 server):**
  - `IceBreathMixin`: Bypasses `Ability.isUsing()`, replaces the `65`-tick lifetime cap with `Integer.MAX_VALUE`, routes damage via `NativeDamage.single`, and cancels `freezeBlocks` when `freeze_surface_water = false`.
  - `SunstrikeMixin`: Routes damage via `NativeDamage.single` with `share = 0.5`.
  - `SolarBeamMixin`: Routes `dealMixedDamage` / `hurt` via `NativeDamage` and skips `PlayerData.setUsingSolarBeam` on spell-cast beams.
  - `IceBallMixin` / `IceBallAccess`: Suppresses native server-side movement, collision, and discard on `SpellIceBall`, gates damage to `impacting()`, and exposes `explode()` for client event `80`.
  - `SuperNovaMixin`: Routes `dealMixedDamage` / `hurt` via `NativeDamage`.
  - `BoulderDamageMixin`: Routes `EntityBoulderProjectile` damage via `NativeDamage.single`.
  - `TunnelingMixin` / `TunnelAccess`: Spoofs `EARTHREND_GAUNTLET` and `Integer.MAX_VALUE` max damage during non-escaping ticks, routes tunneling damage via `NativeDamage.single`, tracks spawned `EntityBlockSwapper` entities (restoring blocks if `addFreshEntity` fails or on `SpellTunnel.cancel()`), and exposes `underground`.
  - `TunnelFallMixin`: Mixes into `LivingEntity.causeFallDamage` to cancel fall damage for players protected by `SpellTunnel.protects(player)`.
  - `PoisonBallMixin` / `PoisonBallAccess`: Suppresses native server-side gravity, movement, collision, and expiry on `SpellAcidBall`, gates damage to `payloadActive()`, overrides poison duration to `ball.poisonTicks()`, and exposes `explode()`.

## Integrations

- **Ars Conflux (`ars_conflux`):** Provides `TriggerPaidGlyph`, `ProjectileForm` / `CarrierRegistry`, `ExecutionSession` / `ExecutionSessions`, `ActiveCasts` / `PersistentCooldowns`, `NativeSpellDamage`, `Allies`, and `AugmentEquivalence` / `AugmentSupport`.
- **Ars Nouveau (`ars_nouveau`):** Spell school assignments (`ArsSchoolAssignments`): Fire (`sunstrike`, `solar_beam`, `solar_flare`, `supernova`), Water (`ice_breath`, `ice_ball`), Earth (`rock_sling`, `boulder_lift`, `pillar_rise`, `geomantic_mass`, `acid_ball`, `acid_splash`), Earth + Manipulation (`tunnel`), and `SpellSchools.NECROMANCY` (`paw_*`, with lang override `"ars_nouveau.school.necromancy": "Anima"`, matching the other three `*-nouveau` addons).
- **Mowzie's Mobs (`mowziesmobs`):** Subclasses and mixes into Mowzie effect entities, reads `ConfigHandler.COMMON.TOOLS_AND_ABILITIES` (`ELOKOSA_PAW.effectDuration`, `SUNS_BLESSING.sunsBlessingAttackMultiplier`, `EARTHREND_GAUNTLET.enableTunneling`), and uses Mowzie renderers, sounds, and particles.

## Needs a runtime test

- Verify client rendering and particles for `solar_beam`, `sunstrike`, `supernova` / `supernova_charge`, `solar_flare`, `boulder`, `rock_sling`, `pillar`, `acid_ball`, `ice_ball` (event `80`), and `paw_burst` (event `82`), plus `NativeVisuals.solarPulse` client-class import safety on a dedicated server if not already exercised in live casting.
- Confirm `glyph_tunnel` surfacing, `safePosition` fallback, and displaced-block restoration when interrupted mid-tunnel by death, dimension change, or running out of mana.
- Confirm Ars Nouveau's `ars_nouveau:glyph` Scribe's Table recipe consumes `sol_visage`, `earthrend_gauntlet`, and `ice_crystal` (and confirm whether `#ars_additions:forgotten_knowledge` alters unlock/discovery UI for these glyphs).
- Check `paw_new` Eclipse suppression/restoration against other modded effects in this pack.

## Evidence

- `pack/mods/mowzie-nouveau.pw.toml` — `mowzies-nouveau-0.1.5-mc1.21.1-neoforge.jar`, `sha1:62bf2ae19c145c030dc119615b4ede0b08868fb1`, CurseForge project `1767659`, file `10212472`, `side = "both"`.
- Jar metadata (`.cache/mod-files/62bf2ae19c145c030dc119615b4ede0b08868fb1`): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta` (`pack_format: 34`), `mowzies_nouveau.mixins.json` (12 common mixins), `assets/mowzies_nouveau/lang/en_us.json` (124 keys), and all 18 recipes under `data/mowzies_nouveau/recipe/*.json`.
- Decompiled source (`.cache/mod-reference/src/mowzie-nouveau/main/`): all 49 Java files inspected (`MowziesNouveau`, `GlyphCatalog`, `Ability`, `MowzieGlyph`, `ArsSchoolAssignments`, `AcidBallGlyph`, `IceBallGlyph`, `GeomanticMassGlyph`, `MowzieCooldowns`, `NativeCasts`, `AcidCasting`, `IceBallCasting`, `GeomancyCasting`, `PawCasting`, `SolarPulses`, `TunnelCasting`, `NativeTunnelAbility`, `NativeDamage`, `entity/*`, `mixin/*`, `platform/*`, `client/*`).
- Inventory & runtime data: `docs/mods/reference/data/mowzie-nouveau.tsv` (32 IDs: 18 items, 14 entities), `.cache/mod-reference/kit/lang/mowzie-nouveau.json`, and `python3 scripts/mod_reference.py show` on all 12 Mowzie's Mobs recipe ingredients plus sample glyphs (`glyph_solar_beam`, `glyph_acid_ball`, `glyph_paw_new`).
- Configs & pack scan: `.cache/mod-reference/server-config/mowzies_nouveau-server.toml`, `mowzies_nouveau/*.toml` (plus 2 `.bak` files), `mowziesmobs-common.toml`, `ars_nouveau/glyph_harm.toml`, diff against Prism instance `mowzies_nouveau-server.toml` (empty), and `rg` across `pack/kubejs`, `pack/global_packs`, `pack/config` (no matches).
