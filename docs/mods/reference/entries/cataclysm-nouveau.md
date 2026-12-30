+++
path = "mods/cataclysm-nouveau.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Cataclysm & Nouveau

Cataclysm & Nouveau (`cataclysm_nouveau`, `cataclysm-nouveau-0.1.8-mc1.21.1-neoforge.jar`, `both` sides) bridges [L_Ender's Cataclysm](lendercataclysm.md) boss, miniboss, and weapon abilities into [Ars Nouveau](ars-nouveau.md) through [Ars Conflux](ars-conflux.md). It registers 102 `SpellTier.ONE` glyphs (24 projectile forms and 78 effects), 4 crafting fragments, 3 status effects, and 107 recipes (all glyphs use the Ars Nouveau Scribe's Table for `27` XP).

## In this pack

- **No pack overrides or KubeJS scripts:** Neither `pack/kubejs/`, `pack/global_packs/`, nor `pack/config/` alters `cataclysm_nouveau`. All runtime configs match mod defaults (`.cache/mod-reference/server-config/cataclysm_nouveau-server.toml` matches the Prism instance config byte-for-byte, and all 102 per-glyph files under `cataclysm_nouveau/glyph_*.toml` leave `enabled = true`, `cost = 0`, `starter = false`, `glyph_tier = 1`).
- **Ars Additions tag:** All 102 glyphs are tagged in `#ars_additions:forgotten_knowledge` in the final runtime item tags, which **excludes** them from Ars Additions' `CodexEntry` random-glyph pool (`CodexEntry.java:84`).
- **Actual mana & cooldown billing:** Per-glyph Ars Nouveau `cost` is intentionally `0`; real mana costs, `+10` mana per `Amplify` (`mana.per_amplify`), and cooldowns are enforced through [Ars Conflux](ars-conflux.md) from `cataclysm_nouveau-server.toml` (`cooldowns.enabled = true`, `creative_cooldown = false`).
- **Damage caps and terrain safety:**
  - `damage.cap_health_damage = true`: caps uncapped target max-health bonus damage on addon casts at `1×` the hit's fixed damage (so total damage ≤ `2×` fixed before augments/Ars scaling) in `HealthDamage.java`.
  - `damage_augments`: each `Amplify` / `Dampen` changes each hit segment's unaugmented base by `fraction = 0.2` (clamped between `minimum = 2.0` and `maximum = 10.0`) before Ars equipment scaling.
  - `harbinger.terrain_fire = false` and `ignis.terrain_fire = false`; managed explosions, Death Laser, Dimensional Rift, Monstrosity attacks, and Ancient Remnant attacks do not destroy terrain. Lava Bomb places temporary, non-spreading lava sources (`lava_lifetime_ticks = 200` / 10 s).
- **Client config:** Prism instance `config/cataclysm_nouveau-client.toml` keeps all action phantoms enabled (`opacity = 0.28`, `first_person_opacity = 0.1`, `effect_opacity = 0.8`, `first_person_effect_opacity = 0.65`, `scale = 1.0`) and `diagnostics.vortex = false`.
- **Creative tab:** `itemGroup.cataclysm_nouveau` ("Cataclysm & Nouveau") lists the 4 fragments followed by all 102 glyphs sorted by kind (effects then projectiles), series order, and enum order.
- **No villager trades, loot injections, or worldgen:** Source scans find no `VillagerTradesEvent`, `WandererTradesEvent`, or loot table modifiers.

### Problems found

1. **`cataclysm_nouveau:glyph_lionfish_spike` is unobtainable in survival.** Its only recipe (`cataclysm_nouveau:glyph_lionfish_spike`) consumes `cataclysm:lionfish_spike` + `ars_nouveau:source_gem`. In [L_Ender's Cataclysm](lendercataclysm.md), `cataclysm:lionfish_spike` is an `ItemInventoryOnly` internal projectile sprite with 0 recipes, 0 loot tables, and no code drop (runtime data confirms 0 sources across `recipes.json` and `loot.json`). Because `#ars_additions:forgotten_knowledge` excludes glyphs from Ars Additions' `CodexEntry`, it has no survival source.
2. **Three of the four fragment recipes are one-way.** Crafting `cataclysm:gauntlet_of_guard`, `cataclysm:ignitium_ingot`, or `cataclysm:tidal_claws` yields 9 fragments each (`guardian_void_fragment`, `ignitium_fragment`, `tidal_claw_fragment`), and only `cataclysm_nouveau:cursium_fragment` has a reassembly recipe (`cataclysm_nouveau:cursium_ingot_from_fragments`). Leftover fragments (2 Void Gauntlet, 7 Ignitium, or 1 Tidal Claw after crafting all glyphs that use them) cannot be converted back into their parent items.
3. **All 102 glyphs default to Tier 1 (`SpellTier.ONE`).** Both `CataclysmEffectGlyph.defaultTier()` and `CataclysmProjectileGlyph.defaultTier()` return `SpellTier.ONE`, and every `glyph_*.toml` keeps `glyph_tier = 1`—including high-cost endgame boss ultimates such as `glyph_ignis_ultimate` (900 mana), `glyph_ignis_reinforced_smash` (850 mana), `glyph_thunder_combo` (700 mana), and `glyph_dimensional_rift` (650 mana). Players only need Tier 1 Scribe's Table access (27 XP each) plus the Cataclysm material.
4. **Dossier mixin count truncation:** `.cache/mod-reference/kit/dossier/cataclysm-nouveau.md` lists only 60 common mixins; `cataclysm_nouveau.mixins.json` actually registers **101 common + 6 client** mixins.

## Abilities and progression

### Status effects

All three effects are `BENEFICIAL` and registered in `CataclysmEffects.java`.

| Name | ID | Mechanics |
|---|---|---|
| Cursed Rage | `cataclysm_nouveau:cursed_rage` | Color `0xA240CD`. Up to 5 stacks (`MaledictusRage.MAX_STACKS`). Each stack decays after `maledictus.rage_decay_ticks` (`200` t / 10 s) chained through `hiddenEffect`; gaining a stack refreshes the chain. Adds `+5%` base damage per stack to Phantom Arrow (`+25%` max) and `+10%` base damage per stack to Phantom Halberd (`+50%` max). Cleared before damage on `glyph_soul_burst`. |
| Lava Walking | `cataclysm_nouveau:lava_walking` | Color `0xEF7226`. Grants solid footing and upward buoyancy on lava (`LavaWalkingMixin`) unless crouching/passenger/no-gravity; clears fire and resets fall distance in lava. `CataclysmEffects.lavaDamage` cancels `DamageTypes.LAVA` and `DamageTypes.ON_FIRE`. Base duration `600` t (30 s). |
| Water Walking | `cataclysm_nouveau:water_walking` | Color `0x63C320`. Grants solid footing and upward buoyancy on water (`LavaWalkingMixin`) unless crouching/passenger/no-gravity. Base duration `600` t (30 s). |

### Glyphs by Cataclysm series

Every glyph costs `27` XP on the [Ars Nouveau](ars-nouveau.md) Scribe's Table and is tagged `#ars_additions:forgotten_knowledge`. **Projectile** glyphs implement Ars Conflux's `ProjectileForm` (they replace a carrier projectile such as Ars Nouveau's Projectile); **Effect** glyphs extend `AbstractEffect` and implement `TriggerPaidGlyph`. Channeled beams/breaths (`ashen_breath`, `death_laser`, `abyss_blast`, `abyss_triple_blast`) bill mana per active second rather than upfront. `Amplify` adds `+10` mana per level (`mana.per_amplify`) to any glyph that accepts it.

Key server-config parameters (all at default values in this pack):
- **Monstrosity:** `quake_radius = 6.25`, `absorption_heal = 15.0` per wave (3 waves), `charge_speed = 0.75` blocks/t, `lava_lifetime_ticks = 200` (10 s), `bone_fracture.duration_ticks = 100` (5 s), `lava_walking.duration_ticks = 600` (30 s); `glyph_monstrous` base duration is hardcoded `200` t (10 s) in `MonstrosityCasting.java`.
- **Scylla / Bolt / Rune / Jet:** `bolt_strike` `damage = 16.0`, `warmup_ticks = 34`; `void_rune` & `flame_jet` `damage = -1.0` (follow Cataclysm), `warmup_ticks = 10`; `ceraunus` `damage = -1.0` (`1 + Ceraunus.attackDamage`); `wave` `damage = 9.0`, `lifetime_ticks = 80` (4 s); `flare_bomb` `direct_damage = 7.0`, `jet_damage = 7.0`; `scylla.{spear,storm,field,serpent}_damage = -1.0`, `storm_health_fraction = -1.0`, `storm_delay_ticks = 10`, `field_duration_ticks = 160` (8 s), `cloud_warmup_ticks = 40` (2 s), `anchor_range = 64`, `anchor_pull_speed = 2.0`, `water_walking_duration_ticks = 600` (30 s).
- **Harbinger / Guardian / Maledictus / Remnant:** `harbinger.homing_range = 48`; `ender_guardian.action_target_range = 32`, `bullet_preparation_ticks = 30`, `vortex_lifetime_ticks = 300` (15 s); `maledictus.rage_decay_ticks = 200` (10 s), `rage_stacks_per_cast = 1`, `halberd_warmup_ticks = 10`; `ancient_remnant.storm_lifetime_ticks = 300` (15 s).

#### Amethyst Crab (1)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Amethyst Cluster | `cataclysm_nouveau:glyph_amethyst_cluster` | Projectile · Earth | 60 / 0 | `cataclysm:amethyst_crab_shell` | Replaces a projectile with a native amethyst cluster. Retains native impact particles and sounds. Amplify changes damage as for Harm. |

#### Lionfish (1)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Lionfish Spike | `cataclysm_nouveau:glyph_lionfish_spike` | Projectile · Water | 25 / 0 | `cataclysm:lionfish_spike` | Replaces a projectile with a native lionfish spike. Successful hits retain native Poison I for 3 seconds. Amplify changes direct damage as for Harm. |

#### Ender Golem (1)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Void Rune | `cataclysm_nouveau:glyph_void_rune` | Effect · Manipulation | 20 / 0 | `cataclysm:void_core` | Raises a native Void Rune on nearby ground at the selected location, retaining its attack animation and damage timing. Amplify increases each hit by the same amount as Harm. |

#### Netherite Monstrosity (11)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Bone Fracture | `cataclysm_nouveau:glyph_bone_fracture` | Effect · Earth | 40 / 0 | `cataclysm:lava_power_cell` | Fracture an enemy, reducing movement and attack speed. Lasts 5 seconds; Amplify increases the effect level and Extend Time increases duration. (Augments: Extend/Shorten Time.) |
| Monstrous Quake | `cataclysm_nouveau:glyph_earthquake` | Effect · Earth | 220 / 8 s (160 t) | `cataclysm:infernal_forge` | Strikes and launches enemies around the resolved location, including the Boss's health-based damage. Ignites targets when the caster is at or below half health. |
| Earthbreaker | `cataclysm_nouveau:glyph_fissure` | Effect · Earth | 240 / 10 s (200 t) | `cataclysm:monstrous_horn` | Sends a widening ground shockwave forward from the resolved location, lifting visual debris and knocking enemies back. |
| Flame Jet | `cataclysm_nouveau:glyph_flame_jet` | Effect · Fire | 50 / 0 | `cataclysm:burning_ashes` | Erupts a native Flame Jet from nearby ground at the selected location. Retains native particles, sound and five-second ignition. Amplify increases direct damage by the same amount as Harm. |
| Flame Rings | `cataclysm_nouveau:glyph_flame_ring` | Effect · Fire | 300 / 10 s (200 t) | `cataclysm:monstrous_horn` | Creates the Boss's paired expanding flame rings at the resolved location. At half health or below, the caster produces larger, denser rings. |
| Flare Bomb | `cataclysm_nouveau:glyph_flare_bomb` | Projectile · Fire | 180 / 8 s (160 t) | `cataclysm:lava_power_cell` | Replaces a projectile with the Netherite Monstrosity's Flare Bomb. On impact, native flame jets spread outward in a cross. Amplify increases both direct and jet damage as for Harm. |
| Lava Absorption | `cataclysm_nouveau:glyph_lava_absorption` | Effect · Fire/Anima | 300 / 20 s (400 t) | `cataclysm:lava_power_cell` | Absorbs lava around the resolved location in three expanding waves. Each wave that consumes lava heals the caster. |
| Lava Bomb | `cataclysm_nouveau:glyph_lava_bomb` | Projectile · Fire/Earth | 180 / 5 s (100 t) | `cataclysm:lava_power_cell` | Launches the Monstrosity's lava bomb. Explodes on impact and leaves a temporary, non-spreading lava source. |
| Lava Walking | `cataclysm_nouveau:glyph_lava_walking` | Effect · Fire/Abjuration | 80 / 0 | `cataclysm:lava_power_cell` | Let an ally walk on lava and resist lava and lingering burning damage for 30 seconds. Crouch to dive. (Augments: Extend/Shorten Time.) |
| Monstrous | `cataclysm_nouveau:glyph_monstrous` | Effect · Abjuration | 120 / 17.5 s (350 t) | `cataclysm:lava_power_cell` | Grants an ally Monstrous: increased armor, toughness and knockback resistance, with periodic healing below half health. (Augments: Extend/Shorten Time.) |
| Shoulder Check | `cataclysm_nouveau:glyph_shoulder_check` | Effect · Earth | 160 / 4 s (80 t) | `cataclysm:lava_power_cell` | Charges toward the selected direction, knocking enemies back and inflicting Bone Fracture. Stops at obstacles. Allied entity targets perform the charge themselves. Can also execute at a block hit along the incoming direction without moving the caster. (Augments: Extend/Shorten Time.) |

#### Scylla (16)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Anchor Plunge | `cataclysm_nouveau:glyph_anchor_leap` | Effect · Water/Air | 600 / 15 s (300 t) | `cataclysm:lacrima` | Leap yourself or an ally, then throw a straight hook along the current aim and pull towards its impact. Landing triggers a native storm burst. Airborne allies can also act; an unhit hook cannot pull. Can also execute at a block hit along the incoming direction without moving the caster. |
| Anchor Whirl | `cataclysm_nouveau:glyph_anchor_spin` | Effect · Water/Air | 300 / 12 s (240 t) | `cataclysm:lacrima` | An allied recipient performs three surrounding strikes with native shield breaking and knockback. Damage uses the Boss baseline; Amplify increases each hit. Can also execute at a block hit along the incoming direction without moving the caster. |
| Bolt Strike | `cataclysm_nouveau:glyph_bolt_strike` | Effect · Air | 80 / 0 | `cataclysm:essence_of_the_storm` | Summons a native lightning column at the selected location after a short delay. Amplify changes damage as for Harm. |
| Ceraunus | `cataclysm_nouveau:glyph_ceraunus` | Projectile · Air | 60 / 2 s (40 t) | `cataclysm:ceraunus` | Replace the projectile with Ceraunus. A single throw returns after impact; repeating carriers retain their trajectory. |
| Lightning Field | `cataclysm_nouveau:glyph_lightning_field` | Effect · Air | 160 / 5 s (100 t) | `cataclysm:lacrima` | Leaves a native electric field with rain fog and arcs at the selected ground position. Base damage 4; lasts 8 seconds and gradually shrinks. Duration augments change its lifetime. (Augments: Extend/Shorten Time, AOE.) |
| Lightning Rows | `cataclysm_nouveau:glyph_lightning_row` | Effect · Air | 320 / 10 s (200 t) | `cataclysm:lacrima` | Calls two rows of nine lightning strikes. Entity targets retain native movement prediction; location targets use the trigger direction to orient the rows. Subsequent effects proceed normally. |
| Lightning Spear | `cataclysm_nouveau:glyph_lightning_spear` | Projectile · Air | 110 / 3 s (60 t) | `cataclysm:lacrima` | Replaces the projectile with a native lightning spear. Base damage 14; block impacts create a lightning strike and shrinking electric field, with native arcs and animation. |
| Lightning Storm | `cataclysm_nouveau:glyph_lightning_storm` | Effect · Air | 180 / 4 s (80 t) | `cataclysm:lacrima` | Calls a native lightning storm at the selected ground position. Base damage 10 plus 4% of the target maximum health. Amplify increases base damage. |
| Electric Spark | `cataclysm_nouveau:glyph_spark` | Projectile · Air | 120 / 3 s (60 t) | `cataclysm:lacrima` | Replaces the projectile with an arcing electric spark and native lightning trail. Landing creates a lightning strike and shrinking field; the spark itself has no direct entity damage. |
| Stormburst | `cataclysm_nouveau:glyph_storm_burst` | Effect · Air | 500 / 12 s (240 t) | `cataclysm:essence_of_the_storm` | Unleashes Scylla's native stormburst at the selected ground position: 35 delayed lightning strikes along seven spokes, accompanied by two electric sparks that leave fields on landing. |
| Storm Serpents | `cataclysm_nouveau:glyph_storm_serpent` | Effect · Air | 160 / 6 s (120 t) | `cataclysm:essence_of_the_storm` | Manifests two storm serpents near the selected location. They aim, then strike for 16 damage each and apply Wetness V for 7.5 seconds before fading. |
| Thundercloud | `cataclysm_nouveau:glyph_thunder_cloud` | Effect · Air | 650 / 20 s (400 t) | `cataclysm:essence_of_the_storm` | Forms a thundercloud above the selected location. After a default two-second formation period, rains native water and lightning spears with bounces, Wetness and landing fields. Duration augments affect the rain interval. (Augments: Extend/Shorten Time.) |
| Thunderstrike Combo | `cataclysm_nouveau:glyph_thunder_combo` | Effect · Air | 700 / 18 s (360 t) | `cataclysm:essence_of_the_storm` | An allied recipient performs two frontal strikes with sixteen sparks each, and a five-spear fan between them. Native damage, shield breaking and landing effects are retained; payment and damage credit belong to the caster. Can also execute at a block hit along the incoming direction without moving the caster. |
| Water Spear | `cataclysm_nouveau:glyph_water_spear` | Projectile · Water | 90 / 2 s (40 t) | `cataclysm:lacrima` | Replaces the projectile with a native water spear. Base damage 14; successful hits stack Wetness for 10 seconds. Native flight retains eight bounces; Ars carriers control recurring trajectories. |
| Water Walking | `cataclysm_nouveau:glyph_water_walking` | Effect · Water/Abjuration | 60 / 0 | `cataclysm:lacrima` | Grants an ally Water Walking for 30 seconds. The surface counts as ground, jumping is preserved, and crouching allows diving. Duration augments modify the lifetime. (Augments: Extend/Shorten Time.) |
| Wave | `cataclysm_nouveau:glyph_wave` | Projectile · Water | 90 / 5 s (100 t) | `cataclysm:lacrima` | Replace a projectile with a wave that pushes enemies, extinguishes fire and applies Wetness. Lasts four seconds by default; Extend Time increases its duration. |

#### The Harbinger (9)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Death Laser | `cataclysm_nouveau:glyph_death_laser` | Effect · Anima | 60/s / 10 s (200 t) | 2× `cataclysm:witherite_ingot` | Channel the Harbinger’s native piercing beam for 3 seconds after a brief windup. Consumes mana each active second. Below or at half health, the caster adds the native ignition effect. Amplify increases damage; duration augments change channel duration. (Augments: Extend/Shorten Time.) |
| Harbinger Charge | `cataclysm_nouveau:glyph_harbinger_charge` | Effect · Manipulation | 180 / 4 s (80 t) | `cataclysm:witherite_ingot` | The caster or an ally charges along their aim, colliding with enemies. Retains native impact damage and knockback; at half health, the native chance of consecutive charges applies. Can also execute at a block hit along the incoming direction without moving the caster. |
| Homing Missile | `cataclysm_nouveau:glyph_homing_missile` | Projectile · Anima | 120 / 4 s (80 t) | 2× `cataclysm:witherite_ingot` | Replace a projectile with a native homing missile. Ordinary shots acquire a visible enemy ahead; Ars trajectory forms retain their own movement. |
| Howitzer Volley | `cataclysm_nouveau:glyph_howitzer_volley` | Effect · Anima | 400 / 4 s (80 t) | 2× `cataclysm:witherite_ingot` | Fire two native arcing howitzer volleys, five shells each; seven each at half health. Shells retain their explosions and wither smoke. |
| Laser Bolt | `cataclysm_nouveau:glyph_laser_bolt` | Projectile · Manipulation | 40 / 0 | `cataclysm:witherite_ingot` | Replace a projectile with the Harbinger’s native laser bolt. Ignites hit enemies; acceleration changes launch speed. |
| Missile Salvo | `cataclysm_nouveau:glyph_missile_salvo` | Effect · Anima | 240 / 3 s (60 t) | 2× `cataclysm:witherite_ingot` | Lock a visible enemy and fire six native homing missiles. At half health, the launchers fire together in a faster sequence. |
| Wither Howitzer | `cataclysm_nouveau:glyph_wither_howitzer` | Projectile · Anima | 200 / 8 s (160 t) | `cataclysm:witherite_ingot` | Replace a projectile with an explosive shell that leaves a shrinking wither smoke cloud. |
| Wither Missile | `cataclysm_nouveau:glyph_wither_missile` | Projectile · Anima | 90 / 3 s (60 t) | `cataclysm:witherite_ingot` | Replace a projectile with an explosive wither missile. Retains native withering and healing on a lethal direct hit. |
| Wither Smoke | `cataclysm_nouveau:glyph_wither_smoke` | Effect · Anima | 40 / 1 s (20 t) | `cataclysm:witherite_ingot` | Create a shrinking cloud of native wither smoke at the trigger position. Duration augments change its lifetime. (Augments: Extend/Shorten Time, AOE.) |

#### Ender Guardian (8)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Gravity Punch | `cataclysm_nouveau:glyph_gravity_punch` | Effect · Manipulation | 160 / 4 s (80 t) | `cataclysm_nouveau:guardian_void_fragment` | The caster or a selected ally pulls nearby enemies in front before delivering a native shield-disabling heavy punch. Amplify increases damage. Can also execute at a block hit along the incoming direction without moving the caster. |
| Guardian Aerial Slam | `cataclysm_nouveau:glyph_guardian_air_strike` | Effect · Manipulation | 450 / 12 s (240 t) | `cataclysm_nouveau:guardian_void_fragment` | Self or an ally teleports above an enemy, then releases a shockwave and radial Void Runes only after landing. Half caster health increases the drop height. Requires an enemy entity and clear space. Can also execute at a block hit along the incoming direction without moving the caster; target and safe-destination requirements apply only to entity movement. |
| Guardian Blink Strike | `cataclysm_nouveau:glyph_guardian_blink` | Effect · Manipulation | 180 / 6 s (120 t) | `cataclysm_nouveau:guardian_void_fragment` | Self or an ally predicts an enemy position, safely blinks there, then strikes with lift, stun and shield break. Entity movement requires an enemy found from the executor's view. Can also execute at a block hit along the incoming direction without moving the caster; target and safe-destination requirements apply only to entity movement. Hostile entity hits fail rather than redirecting the action to the caster. |
| Guardian Bullet | `cataclysm_nouveau:glyph_guardian_bullet` | Projectile · Manipulation | 45 / 0 | `cataclysm:void_core` | Replace a projectile with a Guardian bullet that prepares before accelerating along a fixed direction. Hits deal damage and 5 seconds of Levitation; special forms retain their own trajectory. |
| Guardian Rocket Punch | `cataclysm_nouveau:glyph_guardian_rocket_punch` | Effect · Manipulation | 160 / 5 s (100 t) | `cataclysm_nouveau:guardian_void_fragment` | Self or an ally dashes horizontally toward a target, then punches with knockback and shield break. Entity movement follows the executor's aim. Can also execute at a block hit along the incoming direction without moving the caster. Hostile entity hits fail rather than redirecting the action to the caster. |
| Guardian Stomp | `cataclysm_nouveau:glyph_guardian_stomp` | Effect · Earth/Manipulation | 320 / 10 s (200 t) | `cataclysm_nouveau:guardian_void_fragment` | After a short windup, form three rings of Void Runes and one to three rows along the trigger direction. At or below half health when cast, perform three consecutive stomps. |
| Guardian Uppercut Combo | `cataclysm_nouveau:glyph_guardian_uppercut` | Effect · Manipulation | 420 / 10 s (200 t) | `cataclysm_nouveau:guardian_void_fragment` | Self or an ally lunges into an uppercut, lifting and stunning enemies before deploying nine prepared Guardian bullets. At half caster health, adds a heavy strike and a fan of Void Runes. Can also execute at a block hit along the incoming direction without moving the caster. |
| Void Vortex | `cataclysm_nouveau:glyph_void_vortex` | Effect · Manipulation | 220 / 15 s (300 t) | `cataclysm_nouveau:guardian_void_fragment` | Create a grounded vortex that pulls enemies above it inward and downward, then explodes on collapse. Base duration is 15 seconds; duration augments change its lifetime. (Augments: Extend/Shorten Time.) |

#### Ignis (10)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Ignis Abyss Fireball | `cataclysm_nouveau:glyph_ignis_abyss_fireball` | Projectile · Fire/Manipulation | 200 / 4 s (80 t) | `cataclysm_nouveau:ignitium_fragment` | Replaces the projectile with an Abyss fireball, preserving wall bounces, native explosion, health-based damage, Blazing Brand and healing. Special Ars forms retain their own trajectory. |
| Ignis Leaping Smash | `cataclysm_nouveau:glyph_ignis_air_smash` | Effect · Fire | 300 / 8 s (160 t) | `cataclysm:ignitium_ingot` | The caster or an ally leaps and smashes upon actually landing, followed by four ground shockwaves. Block hits perform the preparation and impact at the fixed point without moving the caster. Retains native damage, launch and shield disable without terrain destruction. |
| Ignis Blade Fireballs | `cataclysm_nouveau:glyph_ignis_blade_fireballs` | Effect · Fire | 320 / 6 s (120 t) | `cataclysm:ignitium_ingot` | Deploys three native Ignis fireballs with their staggered preparation and synchronized release. Preserves target correction on release and 40 ticks later; the group pays once. |
| Ignis Earth Shudders | `cataclysm_nouveau:glyph_ignis_earth_shudders` | Effect · Fire/Earth | 600 / 12 s (240 t) | `cataclysm:ignitium_ingot` | The caster, an ally or a fixed point performs three heavy strikes with native ground shockwaves, ignition, Blazing Brand and hit healing. Entity actions can turn between strikes and lock their heading during attacks. |
| Ignis Fireball | `cataclysm_nouveau:glyph_ignis_fireball` | Projectile · Fire | 120 / 2 s (40 t) | `cataclysm_nouveau:ignitium_fragment` | Replaces the projectile with an Ignis fireball, retaining native trail, explosion, stacking Blazing Brand and 5 health restored on a successful hit. At two-thirds caster health or below, uses soul fire. |
| Ignis Five-Fireball Array | `cataclysm_nouveau:glyph_ignis_fireball_array` | Effect · Fire | 650 / 8 s (160 t) | `cataclysm:ignitium_ingot` | Prepare four normal or soul fireballs and one Abyss fireball at the resolved location, launching in sequence with native explosions, brand and healing. |
| Flame Strike | `cataclysm_nouveau:glyph_ignis_flame_strike` | Effect · Fire | 280 / 6 s (120 t) | `cataclysm:ignitium_ingot` | Raise a grounded flame field that periodically damages enemies and stacks Blazing Brand. Base duration is 3 seconds before time augments; normal flame explodes on expiry, soul flame does not. (Augments: Extend/Shorten Time.) |
| Ignis Reinforced Leaping Smash | `cataclysm_nouveau:glyph_ignis_reinforced_smash` | Effect · Fire/Earth | 850 / 15 s (300 t) | `cataclysm:ignitium_ingot` | The caster or an ally performs two swings and three blade fireballs before leaping. Actual landing triggers the reinforced smash, ground waves and three more fireballs, including one Abyss fireball. Block hits perform these attacks at a fixed point without moving the caster. |
| Ignis Sword Dance | `cataclysm_nouveau:glyph_ignis_sword_combo` | Effect · Fire | 650 / 12 s (240 t) | `cataclysm:ignitium_ingot` | Self or an ally performs both sword-dance phases, steering between strikes and locking direction during swings. On a block hit, a phantom performs the dance at that fixed position and heading without moving the caster. Hits stack Blazing Brand and heal the caster; the group pays once. |
| Ignis Ultimate Flame Slash | `cataclysm_nouveau:glyph_ignis_ultimate` | Effect · Fire | 900 / 20 s (400 t) | `cataclysm:ignitium_ingot` | The caster, an ally or a fixed point prepares a heavy forward slash, ground shockwaves and eight flame fields. Entity actions can turn during preparation and lock heading for the slash. Retains the native opening ring, lingering flames, Blazing Brand and ending explosions. |

#### Maledictus (14)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Cursed Rage | `cataclysm_nouveau:glyph_cursed_rage` | Effect · Anima | 30 / 0 | `cataclysm:cursium_ingot` | Adds one level of rage to yourself or an ally, up to five. Amplify adds levels. Each level decays after ten seconds without refreshing. Only Maledictus abilities benefit. |
| Halberd Cleave | `cataclysm_nouveau:glyph_halberd_cleave` | Effect · Anima | 360 / 12.5 s (250 t) | `cataclysm:cursium_ingot` | You or an ally perform two native halberd strikes followed by an advancing fan of halberds. Successful melee hits build Cursed Rage. Also supports a fixed position and incoming direction. |
| Maledictus Aerial Smash | `cataclysm_nouveau:glyph_maledictus_aerial_smash` | Effect · Anima | 600 / 5 s (100 t) | `cataclysm:cursium_ingot` | Leaps and dives, then performs two native landing impacts and spiral/ring halberd formations. Preserves native damage, rage and low-health rings. Supports self, ally or a position phantom. |
| Maledictus Melee Combo | `cataclysm_nouveau:glyph_maledictus_melee_combo` | Effect · Anima | 200 / 4 s (80 t) | `cataclysm_nouveau:cursium_fragment` | Performs two native melee strikes. A successful second strike enables a follow-up combo; otherwise recovers. Preserves native damage, shield breaking and rage. |
| Maledictus Rush | `cataclysm_nouveau:glyph_maledictus_rush` | Effect · Anima | 220 / 4 s (80 t) | `cataclysm_nouveau:cursium_fragment` | Backsteps and rushes forward. Half caster health adds a second rush; quarter health adds a third. Successful native hits build Cursed Rage. |
| Maledictus Shockwave | `cataclysm_nouveau:glyph_maledictus_shockwave` | Effect · Anima | 160 / 5 s (100 t) | `cataclysm_nouveau:cursium_fragment` | Smashes the ground, then sends successive native damage waves outward, preserving damage, knock-up and rage. |
| Maledictus Twin Spin | `cataclysm_nouveau:glyph_maledictus_spin_slashes` | Effect · Anima | 180 / 5 s (100 t) | `cataclysm_nouveau:cursium_fragment` | Lunges forward for two native spinning slashes. The second strike breaks shields. Preserves native damage and Cursed Rage, with steering during preparation windows. |
| Maledictus Uppercut | `cataclysm_nouveau:glyph_maledictus_uppercut` | Effect · Anima | 140 / 4 s (80 t) | `cataclysm_nouveau:cursium_fragment` | Performs two native uppercuts, with first-hit launch, shield breaking and Cursed Rage. |
| Phantom Aerial Volley | `cataclysm_nouveau:glyph_phantom_aerial_volley` | Effect · Conjuration/Anima | 180 / 5 s (100 t) | `cataclysm_nouveau:cursium_fragment` | Ascends, hovers and fires four native homing phantom arrows before landing. Preserves rage scaling; the whole action pays once. |
| Phantom Arrow | `cataclysm_nouveau:glyph_phantom_arrow` | Projectile · Conjuration/Anima | 45 / 0 | `cataclysm:cursium_ingot` | Replaces the projectile with a native seeking phantom arrow. Cursed Rage adds 5% base damage per level, up to five. Preserves native trails and impact effects. |
| Phantom Halberd | `cataclysm_nouveau:glyph_phantom_halberd` | Effect · Conjuration/Anima | 30 / 0 | `cataclysm:cursium_ingot` | Raises a native phantom halberd at nearby ground. Preserves its delayed multi-hit window, armor and shield bypass. Cursed Rage adds 10% base damage per level, up to five. |
| Phantom Rings | `cataclysm_nouveau:glyph_phantom_rings` | Effect · Conjuration/Anima | 240 / 5 s (100 t) | `cataclysm:cursium_ingot` | Raises two rings of native halberds. At half and quarter caster health, further rings appear. Each halberd benefits from Cursed Rage; the formation pays once. |
| Phantom Spiral | `cataclysm_nouveau:glyph_phantom_spiral` | Effect · Conjuration/Anima | 300 / 6 s (120 t) | `cataclysm:cursium_ingot` | Creates the native two-part spiral formation around nearby ground. Each halberd retains native damage and benefits from Cursed Rage. The formation pays once. |
| Soul Burst | `cataclysm_nouveau:glyph_soul_burst` | Effect · Anima | 120 / 7.5 s (150 t) | `cataclysm:cursium_ingot` | Prepares a native soul explosion at the resolved position. Clears the caster's Cursed Rage when the strike occurs, before computing damage. |

#### The Leviathan (10)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Abyss Blast | `cataclysm_nouveau:glyph_abyss_blast` | Effect · Manipulation | 80/s / 10 s (200 t) | `cataclysm:tidal_claws` | The caster or an ally emits the native beam along their view, or it fires from a fixed position. One-second preparation and four seconds of output, prepaid per active second; insufficient mana stops it. Successful hits stack Abyssal Burn, which may teleport low-health victims. (Augments: Extend/Shorten Time.) |
| Abyss Bombardment | `cataclysm_nouveau:glyph_abyss_bombardment` | Effect · Manipulation | 300 / 8 s (160 t) | `cataclysm_nouveau:tidal_claw_fragment` | Opens a native ground portal which then fires an upward beam for eight seconds, inflicting Abyssal Burn. Duration augments extend the beam. Its price includes the portal and child beam. (Augments: Extend/Shorten Time.) |
| Abyss Bombardment Array | `cataclysm_nouveau:glyph_abyss_bombardment_array` | Effect · Manipulation | 600 / 20 s (400 t) | `cataclysm_nouveau:tidal_claw_fragment` | After preparation, opens random surrounding portals and performs three aimed upward bombardments. Preserves native ground search and timing, with up to 12 portals. One payment includes the array and child beams. (Augments: Extend/Shorten Time.) |
| Abyss Mine | `cataclysm_nouveau:glyph_abyss_mine` | Effect · Manipulation | 80 / 1 s (20 t) | `cataclysm_nouveau:tidal_claw_fragment` | Places a floating native mine at the impact. After arming, an enemy triggers its explosion and Abyssal Fear. Expiry does not detonate it. Duration augments change its lifetime. (Augments: Extend/Shorten Time.) |
| Abyss Minefield | `cataclysm_nouveau:glyph_abyss_minefield` | Effect · Manipulation | 450 / 12 s (240 t) | `cataclysm_nouveau:tidal_claw_fragment` | After native preparation, distributes up to 35 floating mines around the impact or target with staggered arming. Obstructions and unloaded terrain reduce the count. One payment covers the field; duration augments extend the mines. (Augments: Extend/Shorten Time.) |
| Abyss Orb | `cataclysm_nouveau:glyph_abyss_orb` | Projectile · Manipulation | 60 / 0 | `cataclysm_nouveau:tidal_claw_fragment` | Replaces the projectile with a native Abyss Orb. Delayed homing, explosions and purple arcs are preserved. Successful direct hits briefly prevent healing with Abyssal Fear; young orbs do not immediately explode on blocks. |
| Abyss Orb Array | `cataclysm_nouveau:glyph_abyss_orb_array` | Effect · Manipulation | 300 / 8 s (160 t) | `cataclysm_nouveau:tidal_claw_fragment` | After a short preparation, releases the native three-layer array of 12 Abyss Orbs, or five layers of 24 if the caster starts at half health or less. Preserves delayed homing, explosions and healing prevention. Emits from self or allied eyes, or a fixed block impact. Pay once for the entire array. |
| Triple Abyss Blast | `cataclysm_nouveau:glyph_abyss_triple_blast` | Effect · Manipulation | 80/s / 12 s (240 t) | `cataclysm_nouveau:tidal_claw_fragment` | Releases three native abyssal rays with separate aiming and locking windows. Emits from self or allied eyes, or a fixed impact and direction. Duration augments change each ray's active time. Prepay each active second of each ray; insufficient mana stops the entire remaining sequence. (Augments: Extend/Shorten Time.) |
| Dimensional Rift | `cataclysm_nouveau:glyph_dimensional_rift` | Effect · Manipulation | 650 / 20 s (400 t) | `cataclysm:tidal_claws` | Opens a growing native rift at the impact, pulling nearby enemies and objects, dealing contact damage and collapsing in an explosion. Preserves native stages and closing; terrain lifting is disabled. Duration augments change its lifespan. (Augments: Extend/Shorten Time.) |
| Tidal Tentacle | `cataclysm_nouveau:glyph_tidal_tentacle` | Effect · Conjuration/Water | 140 / 5 s (100 t) | `cataclysm_nouveau:tidal_claw_fragment` | Launches the native claw tentacle at a visible hostile living target within 16 blocks. Chains, stacks Abyssal Curse and retracts. Shares the native claw single-chain gate; one payment covers all links. |

#### Ancient Remnant (9)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Cursed Sandstorm | `cataclysm_nouveau:glyph_cursed_sandstorm` | Projectile · Earth/Anima | 50 / 0 | `cataclysm:sandstorm_in_a_bottle` | Replaces the projectile with a native cursed sandstorm that starts homing after a short delay. A normal shot can deal damage twice before fading. Repeating forms pay each accepted contact and retain their Ars trajectory. |
| Desert Stele | `cataclysm_nouveau:glyph_desert_stele` | Effect · Conjuration/Earth | 45 / 0 | `cataclysm:ancient_metal_ingot` | Forms a native stele above the selected location. After a brief warning it falls, piercing enemies and causing a small landing impact with Curse of the Desert. |
| Desert Stele Array | `cataclysm_nouveau:glyph_desert_stele_array` | Effect · Conjuration/Earth | 400 / 16 s (320 t) | `cataclysm:remnant_skull` | Calls the complete native eight-arm stele formation and a line aimed forward. Steles fall in sequence, retaining piercing, landing impacts and Curse of the Desert. The entire array pays once. |
| Ground Quake | `cataclysm_nouveau:glyph_ground_quake` | Projectile · Earth | 50 / 0 | `cataclysm:ancient_metal_ingot` | Replaces the projectile with a ground-travelling quake that damages and knocks back grounded enemies. Entity-hit follow-up effects require successful damage and continue only once per enemy for each wave. |
| Remnant Charge | `cataclysm_nouveau:glyph_remnant_charge` | Effect · Earth | 300 / 12 s (240 t) | `cataclysm:ancient_metal_ingot` | The executor prepares, then charges forward with native contact damage and knockback. Supports self, allies and positions; stops at walls without breaking terrain. |
| Remnant Shockwave | `cataclysm_nouveau:glyph_remnant_stomp` | Effect · Earth | 240 / 8 s (160 t) | `cataclysm:remnant_skull` | Sends a widening ground shockwave forward from the casting location, raising blocks and striking enemies. Damage and the additional maximum-health term follow Ancient Remnant stomps. At or below half health, the original caster produces a double stomp instead. |
| Remnant Tail Sweep | `cataclysm_nouveau:glyph_remnant_tail_sweep` | Effect · Earth | 180 / 8 s (160 t) | `cataclysm:ancient_metal_ingot` | Sweep a Remnant tail ahead of self, an ally or a selected position, retaining native damage, knockback, shield disable and stun. |
| Remnant Triple Quake | `cataclysm_nouveau:glyph_remnant_triple_quake` | Effect · Earth | 420 / 10 s (200 t) | `cataclysm:remnant_skull` | Performs three native ground slams, each releasing 22–29 quake waves in all directions. Direct slams, native ground-target damage and knockback are retained. The sequence pays once. |
| Sandstorm Ring | `cataclysm_nouveau:glyph_sandstorm_ring` | Effect · Earth/Air | 280 / 12 s (240 t) | `cataclysm:sandstorm_in_a_bottle` | Summons three native sandstorms around yourself, an ally, or a fixed point for 15 seconds. Contact damages enemies and applies Curse of the Desert. Duration augments change their lifetime. (Augments: Extend/Shorten Time.) |

#### Ignited Revenant (3)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Ashen Breath | `cataclysm_nouveau:glyph_ashen_breath` | Effect · Fire/Anima | 25/s / 4 s (80 t) | `cataclysm:burning_ashes` | Emit the native growing ash cone from self, an ally or a position, dealing magic damage and blindness. Pays mana for each active second. (Augments: Extend/Shorten Time.) |
| Blazing Bone | `cataclysm_nouveau:glyph_blazing_bone` | Projectile · Fire/Anima | 25 / 0 | `cataclysm:burning_ashes` | Replace a projectile with a spinning Blazing Bone, retaining its native gravity and impact fragments. |
| Bone Storm | `cataclysm_nouveau:glyph_bone_storm` | Effect · Fire/Anima | 140 / 8 s (160 t) | `cataclysm:burning_ashes` | Release four native radial volleys from self, an ally or a position. Each volley randomly fires six, eight or ten Blazing Bones. |

#### Aptrgangr (2)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Aptrgangr Smash | `cataclysm_nouveau:glyph_aptrgangr_smash` | Effect · Earth | 180 / 4 s (80 t) | `cataclysm:strange_key` | Perform a native Aptrgangr smash from self, an ally or a position, striking ahead and releasing five axe blades. |
| Whirling Axe Blade | `cataclysm_nouveau:glyph_axe_blade` | Projectile · Anima | 40 / 0 | `cataclysm:strange_key` | Replace a projectile with an Aptrgangr axe blade. It pierces entities and blocks before fading away. |

#### Ignited Berserker (3)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Berserker Cross Slash | `cataclysm_nouveau:glyph_berserker_cross_slash` | Effect · Fire | 90 / 3 s (60 t) | `cataclysm:dying_ember` | Perform two native cross slashes. Successful hits stack Blazing Brand and restore health. |
| Berserker Whirl | `cataclysm_nouveau:glyph_berserker_spin` | Effect · Fire | 180 / 8 s (160 t) | `cataclysm:dying_ember` | Prepare, spin with both blades, then recover. Native repeated contact damage pushes enemies away. |
| Berserker Sword Dance | `cataclysm_nouveau:glyph_berserker_sword_dance` | Effect · Fire | 150 / 4 s (80 t) | `cataclysm:dying_ember` | Perform one of the native four-strike advancing sword dances. Successful hits stack Blazing Brand and restore health. |

#### Deepling (2)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Abyssal Mark | `cataclysm_nouveau:glyph_abyss_mark` | Effect · Water/Manipulation | 320 / 8 s (160 t) | `cataclysm:athame` | Marks an enemy with a pursuing abyssal sigil. After four seconds it becomes an abyssal beam portal. Duration augments change the beam duration. (Augments: Extend/Shorten Time.) |
| Priest's Glare | `cataclysm_nouveau:glyph_priest_glare` | Effect · Water/Manipulation | 80 / 8 s (160 t) | `cataclysm:athame` | Self, an ally, or a selected location emits a deepling priest's glare. Nearby enemies looking directly at the unobstructed glare are damaged and blinded. |

#### Void Weapons (2)

| Name | ID | Type / School | Mana / CD | Recipe (`+ source_gem`) | Mechanics & augments |
|---|---|---|---|---|---|
| Void Howitzer | `cataclysm_nouveau:glyph_void_howitzer` | Projectile · Manipulation | 350 / 6 s (120 t) | `cataclysm:void_core` | Replaces the projectile with a void howitzer shell. Its explosion raises expanding rings of void runes. A direct killing blow heals its owner. |
| Void Scatter Arrow | `cataclysm_nouveau:glyph_void_scatter_arrow` | Projectile · Manipulation | 120 / 2 s (40 t) | `cataclysm:void_scatter_arrow` | Replaces the projectile with a void scatter arrow. Impact releases void shards which exclude the arrow's initial victim. |

## Items and gear

Four crafting fragments split expensive [L_Ender's Cataclysm](lendercataclysm.md) items into `9` pieces for Scribe's Table glyph recipes. Only `cursium_fragment` can be crafted back into its parent ingot.

| Name | ID | Crafting recipe | Uses |
|---|---|---|---|
| Cursium Fragment | `cataclysm_nouveau:cursium_fragment` | `1× cataclysm:cursium_ingot` → `9×` (shapeless, `cursium_fragments`) | `9×` → `1× cataclysm:cursium_ingot` (`cursium_ingot_from_fragments`); 6 Maledictus glyphs (`maledictus_melee_combo`, `maledictus_rush`, `maledictus_shockwave`, `maledictus_spin_slashes`, `maledictus_uppercut`, `phantom_aerial_volley`) |
| Void Gauntlet Fragment | `cataclysm_nouveau:guardian_void_fragment` | `1× cataclysm:gauntlet_of_guard` → `9×` (shapeless, `guardian_void_fragments`) | **One-way.** 7 Ender Guardian glyphs (`gravity_punch`, `guardian_air_strike`, `guardian_blink`, `guardian_rocket_punch`, `guardian_stomp`, `guardian_uppercut`, `void_vortex`) |
| Ignitium Fragment | `cataclysm_nouveau:ignitium_fragment` | `1× cataclysm:ignitium_ingot` → `9×` (shapeless, `ignitium_fragments`) | **One-way.** 2 Ignis glyphs (`ignis_abyss_fireball`, `ignis_fireball`) |
| Tidal Claw Fragment | `cataclysm_nouveau:tidal_claw_fragment` | `1× cataclysm:tidal_claws` → `9×` (shapeless, `tidal_claw_fragments`) | **One-way.** 8 Leviathan glyphs (`abyss_bombardment`, `abyss_bombardment_array`, `abyss_mine`, `abyss_minefield`, `abyss_orb`, `abyss_orb_array`, `abyss_triple_blast`, `tidal_tentacle`) |

## Technical behaviour

- **Registration & network payloads (`CataclysmNouveau.java`):** Registers `SERVER` (`CataclysmConfig.SPEC`) and `CLIENT` (`CataclysmClientConfig.SPEC`) configs, 3 `MobEffect`s, particles (`CataclysmParticles`), 4 items, 102 glyphs, 1 creative tab (`cataclysm_nouveau:glyphs`), and 2 phantom-sync payloads (`IgnisPhantomPayload`, `BodyPhantomPayload`).
- **Carrier & validation integration (`GlyphCatalog.java`, `PayloadValidation.java`):** Registers display ordering with Ars Conflux `GlyphPresentation`, binds all 24 `CataclysmProjectileGlyph` forms onto every Ars Conflux `CarrierProfile`, and registers `cataclysm_nouveau:payload_rules` validator rejecting unsupported `ExtendTime`/`DurationDown`/`Amplify`/`Dampen` modifiers on Cataclysm projectiles (except `WAVE`, which allows `ExtendTime`/`DurationDown`).
- **Cooldown tracking (`CataclysmActiveCasts.java`):** Persists per-ability cooldown deadlines under `PersistentCooldowns` namespace `cataclysm_nouveau:cooldowns` (`cataclysm_nouveau_cooldowns` NBT). Skips creative players unless `cooldowns.creative_cooldown = true`.
- **Native boss adapters & safety:** Creates invisible spell-owned adapter entities (`SpellMonstrosity`, `SpellScylla`, `SpellHarbinger`, `SpellGuardian`, `SpellIgnis`, `SpellMaledictus`, `SpellLeviathan`, `SpellRemnant`, `SpellRevenant`, `SpellAptrgangr`, `SpellBerserker`, `SpellPriest`) executing Cataclysm's native attack logic with Ars Conflux `CastContext` ownership, alliance filtering, chunk-loaded guards, and `NativeDamageContexts` scaling. `TemporaryLavaFlowMixin` + `TemporaryLavaBlockMixin` keep Lava Bomb sources non-spreading and clean up tracking on replacement.
- **Mixins (`cataclysm_nouveau.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** **101 common + 6 client** mixins (0 server-only). Common mixins cover managed projectile/effect state, repeated impacts, boss adapter hooks, temporary lava, lava/water walking (`LavaWalkingMixin`), Harbinger/Ignis/Leviathan/Remnant/Maledictus/Scylla/Guardian/Revenant/Aptrgangr/Berserker/Priest native attacks, `TidalClawsCastMixin`, `AbyssMarkMixin`, and Void weapon projectiles. Client mixins: `GuardianVortexRenderProbeMixin`, `PhantomRenderTypeAccess`, `PhantomCompositeStateAccess`, `PhantomTextureStateAccess`, `IgnisVisualAccess`, and `LeviathanBeamViewMixin`.

## Integrations

- **Required dependencies:** [Ars Nouveau](ars-nouveau.md) (`[5.13.1,6)`), [Ars Conflux](ars-conflux.md) (`[0.1.47,0.2)`), [L_Ender's Cataclysm](lendercataclysm.md) (`[3.33,3.34)`).
- **Ars Additions:** All 102 glyphs are included in `#ars_additions:forgotten_knowledge` in runtime item tags (excluded from `CodexEntry` glyph discovery in `CodexEntry.java:84`).

## Needs a runtime test

- Verify client-side phantom rendering (`opacity`, `first_person_opacity`, `IgnisVisualAccess`, `Phantom*Access`) and `LeviathanBeamViewMixin` with the pack's shader/rendering stack.
- Verify `glyph_lava_walking` / `glyph_water_walking` surface buoyancy, crouching to dive, and `DamageTypes.LAVA` / `ON_FIRE` immunity in survival.
- Verify `glyph_ashen_breath`, `glyph_death_laser`, `glyph_abyss_blast`, and `glyph_abyss_triple_blast` per-second mana draining and cancellation when mana runs out.
- Confirm `cataclysm:ceraunus` and `cataclysm:tidal_claws` consumption behavior on the Scribe's Table.

## Evidence

- `pack/mods/cataclysm-nouveau.pw.toml` — `cataclysm-nouveau-0.1.8-mc1.21.1-neoforge.jar`, `sha1:8f12acec27499379619f93f15b4f64360be1c807`, CurseForge project `1767646`, file `10212466`, `side = "both"`.
- Jar metadata & data (`.cache/mod-files/8f12acec27499379619f93f15b4f64360be1c807`): `META-INF/neoforge.mods.toml`, `cataclysm_nouveau.mixins.json` (101 common, 6 client), `assets/cataclysm_nouveau/lang/en_us.json` (301 keys), `data/cataclysm_nouveau/recipe/*.json` (107 recipes: 102 `ars_nouveau:glyph`, 5 crafting).
- Decompiled source (`.cache/mod-reference/src/cataclysm-nouveau/main/dev/cataclysmnouveau/`): `CataclysmNouveau.java`, `Ability.java`, `GlyphCatalog.java`, `ArsSchoolAssignments.java`, `CataclysmEffects.java`, `CataclysmItems.java`, `CataclysmConfig.java`, `CataclysmClientConfig.java`, `glyph/{CataclysmEffectGlyph,CataclysmProjectileGlyph}.java`, `casting/{Resources,CataclysmActiveCasts,HealthDamage,NativeDamageContexts,NativePayloads,PayloadValidation,MonstrosityCasting,HarbingerLaser,LeviathanLaser,LeviathanVolleys,MaledictusRage,RevenantBreath,AbyssMarkCasting,PriestCasting,ScyllaActions,MaledictusCasting}.java`, `mixin/{LavaWalkingMixin,LeviathanRiftMixin,TemporaryLavaFlowMixin,TemporaryLavaBlockMixin,IgnisExplosionMixin,DeathLaserMixin,MonstrosityAdapterMixin,RemnantAdapterMixin}.java`.
- Pack & runtime data: `docs/mods/reference/data/cataclysm-nouveau.tsv` (109 IDs: 3 effects, 106 items), `.cache/mod-reference/kit/lang/cataclysm-nouveau.json`, `.cache/mod-reference/runtime/{recipes,loot,tags_item,items}.json`, `.cache/mod-reference/server-config/cataclysm_nouveau-server.toml`, `.cache/mod-reference/server-config/cataclysm_nouveau/*.toml` (102 files), Prism `config/cataclysm_nouveau-client.toml`, `docs/mods/reference/entries/lendercataclysm.md` (confirming `cataclysm:lionfish_spike` is an unobtainable `ItemInventoryOnly`), and `.cache/mod-reference/src/ars-additions/main/com/github/jarva/arsadditions/common/item/CodexEntry.java` (line 84).
