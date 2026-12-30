+++
path = "mods/epic-fight-bks-weapon-skills.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Epic Fight:BK's Weapon Skills

Epic Fight: BK's Weapon Skills (`bks_weapon_arts`, `bks_weapon_arts-4.1.3-neoforge.jar`, `both` sides) adds Elden Ring-style swappable Ashes of War (Weapon Arts) stored on `art_scroll` items and smithed onto weapons, re-prices all weapon arts onto a shared mana pool (`regen_per_second = 2.0`), and bridges every art into Iron's Spellbooks as a castable spell. It registers 286 TSV IDs: 4 `entity-other` VFX entities, 16 items, 127 Epic Fight skills, and 139 Iron's Spellbooks spells.

Required dependency: `epicfight`. Includes 140 Patchouli guide files (`field_guide`).

## In this pack

- **No pack overrides or KubeJS scripts:** Uses default configs.
- **Arts config (`.cache/mod-reference/server-config/bks_weapon_arts-arts.toml`):** `mana.regen_per_second = 2.0`, `vfx.disable_particles = false`; `default_art`: `greatsword = "stance"`, `longsword = "stomp"`, `tachi/uchigatana = "katana_stance"`; defines allowed weapon classes for `stomp`, `stance`, `katana_stance`, `stance_moonlight`, `katana_stance_magic`, `colossus_slayer`, `moonknight_stance`, and `way_of_crucible`.
- **Shared mana pricing config (`.cache/mod-reference/server-config/bks_weapon_arts-skills.toml`):** `weapon_charge = true`, `cooldown = true`, `stamina = false`, `weapons_own_moves = false`, `health = false`; `default_cost = 20.0`, `stamina_cost = 2.0`, `charged_discount = 0.5`, `own_move_cost = 8.0`, `own_magical_art_cost = 30.0`, `auto_price = true`, `reference_cooldown = 10.0`, `min_cost = 5.0`, `max_cost = 60.0`; excludes `wom:lunar_eclipse`, `efn:thornwheel`, `wom:orbital_beam`, `wom:rechargement`, etc.
- **Empty `obtain` items (3 in TSV):** `spectral_greatsword` (visual blade model used by `PiercerBlade.java:57-63`), plus `frenzy_essence` and `velvet_essence` (referenced in `ArtJeiPlugin.java:41` with no crafting recipe or loot table in the jar).

### Problems found

- **No Armageddon gear locks** or `fractured_realities` gating on Art Scrolls/essences.

## Technical behaviour

- **Mixins (`bks_weapon_arts.mixins.json`, `JAVA_21`):** 14 common mixins (including `SmithingMenuMixin`, `InnateSkillMixin`, `WeaponArtCoatingCastMixin`, `ArtSlotSyncMixin`, `ArtSpeedMixin`, `StunImmunityMixin`, `ChargeDodgeLockMixin`, `StampedArtExecutableMixin`, `PresetWrapMixin`) and 8 client mixins (`TrailParticleAccessor`, `AnimationTrailHistoryMixin`, `EquippedTrailSkinMixin`, `ArtTrailColorMixin`, `PiercerBladeRenderMixin`, `InnateTimerHideMixin`, `ArtAnimationTrailAccessor`, `VacuumAnimationMixin`).
- **Iron's Spellbooks bridge:** Registers 139 spells so weapon arts smithed onto weapons are castable via Iron's Spellbooks casting and spell wheel.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| VFX entities (`entity-other`) | `bks_weapon_arts:{beam,spike,surge,vfx}` | `beam`, `spike`, `surge`, `vfx`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Skills (1) | `bks_weapon_arts:{alabaster_lords_pull,ancient_lightning_spear,angels_wings,black_flame_tornado,blade_of_death,blinkbolt_long_hafted_axe,blinkbolt_twinaxe,bloodblade_dance,bloodboon_ritual,bloodhound_finesse,bloody_slash,carian_grandeur,carian_piercer,carian_sovereignty,champions_charge,charge_1,corpse_piler,corpse_wax_cutter,crucible_wings,cursed_blood_slice,dancers_grace,darkness,death_flare,demonic_flare,destined_death,devonias_vortex,divine_beast_frost_stomp,divine_beast_frost_stomp_early_release,divine_beast_frost_stomp_variant2,double_slash,dragonwound_slash,dynast_finesse,elemental_slash,elemental_strike,elfriedes_blackflame,ember_1,ember_2,ember_3,eochaids_dancing_blade,eruption,establish_order,falling_bolt_1,flame_of_the_redmanes,flame_spear,flaming_strike,flower_dragonbolt,frenzyflame_thrust,ghostflame_ignition,giant_hunt,glintstone_pebble}` | 127 Epic Fight weapon art skills; full data in `epic-fight-bks-weapon-skills.tsv`. |
| Skills (2) | `bks_weapon_arts:{gold_breaker,golden_land,gravitas,ground_slam,hoarfrost_stomp,horn_calling_storm,i_command_thee_kneel,impaling_thrust,lightning_slash,lightspeed_slash,lightspeed_slash_early_release,lions_claw,loretta_slash,magma_guillotine,magma_shower,messmer_assault,miquellas_ring_of_light,mists_of_eternal_sleep,moon_and_fire_stance,muleta,nebula,needle_piercer,night_and_flame_stance,oath_of_vengeance,onzes_line_of_stars,ordoviss_vortex,overhead_stance,palm_blast,perseverance_1,piercing_fang,poisonous_mist,prayerful_strike,prelates_charge,promised_consort,queens_black_flame,reduvia_blood_blade,regal_beastclaw,repeating_thrust,revengers_blade,rolling_sparks,rominas_purification,sacred_blade,sacred_light_and_flame,sacred_lothric_light,savage_claws,scattershot_throw,solitary_moon_slash,spinning_gravity_thrust,spinning_slash,square_off}` | 127 Epic Fight weapon art skills; full data in `epic-fight-bks-weapon-skills.tsv`. |
| Skills (3) | `bks_weapon_arts:{starcaller_cry,stomp_wave_of_cinders,storm_assault,storm_blade,storm_stomp,stormcaller,sword_dance,takers_flames,the_poison_flower_blooms_twice,thunderbolt,thundercloud_form,thundercloud_form_early_release,tremendous_phalanx,vacuum_slash,vortex,wall_of_sparks,waterfowl_dance,wave_of_destruction,wave_of_gold,way_of_crucible,weed_cutter,white_light_charge,wild_strikes,wind_wheel,wing_stance,witching_hour_slash,wolf_assault}` | 127 Epic Fight weapon art skills; full data in `epic-fight-bks-weapon-skills.tsv`. |
| Spells (1) | `bks_weapon_arts:{alabaster_lords_pull,ancient_lightning_spear,angels_wings,black_flame_tornado,blade_of_death,blinkbolt_long_hafted_axe,blinkbolt_twinaxe,bloodblade_dance,bloodboon_ritual,bloodhound_finesse,bloody_slash,carian_grandeur,carian_piercer,carian_sovereignty,champions_charge,charge_1,colossus_slayer,corpse_piler,corpse_wax_cutter,crucible_wings,cursed_blood_slice,dancers_grace,darkness,death_flare,demonic_flare,destined_death,devonias_vortex,divine_beast_frost_stomp,divine_beast_frost_stomp_early_release,divine_beast_frost_stomp_variant2,double_slash,dragonwound_slash,dynast_finesse,elemental_slash,elemental_strike,elfriedes_blackflame,ember_1,ember_2,ember_3,eochaids_dancing_blade,epicfight.dancing_edge,epicfight.grasping_spire,epicfight.heartpiercer,epicfight.sharp_stab,epicfight.sweeping_edge,epicfight.the_guillotine,epicfight.wrathful_lighting,eruption,establish_order,falling_bolt_1}` | 139 Iron's Spellbooks spell mirrors for weapon arts; full data in `epic-fight-bks-weapon-skills.tsv`. |
| Spells (2) | `bks_weapon_arts:{flame_of_the_redmanes,flame_spear,flaming_strike,flower_dragonbolt,frenzyflame_thrust,ghostflame_ignition,giant_hunt,glintstone_pebble,gold_breaker,golden_land,gravitas,ground_slam,hoarfrost_stomp,horn_calling_storm,i_command_thee_kneel,impaling_thrust,katana_stance,lightning_slash,lightspeed_slash,lightspeed_slash_early_release,lions_claw,loretta_slash,magma_guillotine,magma_shower,messmer_assault,miquellas_ring_of_light,mists_of_eternal_sleep,moon_and_fire_stance,moonknight_stance,muleta,nebula,needle_piercer,night_and_flame_stance,oath_of_vengeance,onzes_line_of_stars,ordoviss_vortex,overhead_stance,palm_blast,perseverance_1,piercing_fang,poisonous_mist,prayerful_strike,prelates_charge,promised_consort,queens_black_flame,reduvia_blood_blade,regal_beastclaw,repeating_thrust,revengers_blade,rolling_sparks}` | 139 Iron's Spellbooks spell mirrors for weapon arts; full data in `epic-fight-bks-weapon-skills.tsv`. |
| Spells (3) | `bks_weapon_arts:{rominas_purification,sacred_blade,sacred_light_and_flame,sacred_lothric_light,savage_claws,scattershot_throw,solitary_moon_slash,spinning_gravity_thrust,spinning_slash,square_off,stance,starcaller_cry,stomp,stomp_wave_of_cinders,storm_assault,storm_blade,storm_stomp,stormcaller,sword_dance,takers_flames,the_poison_flower_blooms_twice,thunderbolt,thundercloud_form,thundercloud_form_early_release,tremendous_phalanx,vacuum_slash,vortex,wall_of_sparks,waterfowl_dance,wave_of_destruction,wave_of_gold,way_of_crucible,weed_cutter,white_light_charge,wild_strikes,wind_wheel,wing_stance,witching_hour_slash,wolf_assault}` | 139 Iron's Spellbooks spell mirrors for weapon arts; full data in `epic-fight-bks-weapon-skills.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Scrolls, guide & essences | `bks_weapon_arts:{art_scroll,blood_essence,dark_essence,field_guide,fire_essence,frenzy_essence,frost_essence,glintstone_essence,holy_essence,material_essence,meteoric_essence,occult_essence,poison_essence,spectral_greatsword,storm_essence,velvet_essence}` | `art_scroll`, `field_guide`, `spectral_greatsword`, and 13 elemental/material essences (`blood`, `dark`, `fire`, `frenzy`, `frost`, `glintstone`, `holy`, `material`, `meteoric`, `occult`, `poison`, `storm`, `velvet`). |

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).
- **Connected pack mods:** [epic-fight-bks-armaments](epic-fight-bks-armaments.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), [patchouli](patchouli.md).

## Needs a runtime test

- Confirm whether `frenzy_essence` and `velvet_essence` are intentionally hidden/excluded by `ArtJeiPlugin.java:41`.
- Confirm weapon-art mana regeneration and Iron's Spellbooks casting interplay cleanly.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/epic-fight-bks-weapon-skills/main/`: `ArtItems.java:37,51-52`, `ArtJeiPlugin.java:41`, `PiercerBlade.java:57-63`.
- Jar metadata: `bks_weapon_arts-4.1.3-neoforge.jar` (`bks_weapon_arts.mixins.json`, 140 Patchouli files).
- Configs: `.cache/mod-reference/server-config/bks_weapon_arts-{arts,skills}.toml`.
- Runtime data: `docs/mods/reference/data/epic-fight-bks-weapon-skills.tsv` (286 rows).
