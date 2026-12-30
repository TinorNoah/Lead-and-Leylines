+++
path = "mods/apotheosis-x-irons-spellbooks-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-log"]
checked = 2026-12-30
gaps = []
+++

# Apotheosis x Iron's Spellbooks Compat

Integration mod (`irons_apothic` 2.2.9, display name "Iron's Apothic") that adds Apotheosis loot categories, affixes, socketable gems, extra bonuses on existing Apotheosis gems, and rarity roll overrides for Iron's Spells 'n Spellbooks staves and spellbooks. Requires [Apotheosis](apotheosis.md) (`[8.6.0,)`) and [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md).

## Items and gear

This mod registers no standalone items or blocks; it adds 24 Apotheosis gem definitions (`14` active in this pack, `10` gated behind absent spellbook addons) and 15 `extra_gem_bonuses` files that add magic bonuses to existing Apotheosis gems.

### Core gems (Iron's Spells schools)

| Name | ID | Notes |
| --- | --- | --- |
| Bloody Pearl | `irons_apothic:core/bloody_pearl` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:blood_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:blood_magic_resist` (mult base, cracked–perfect: 2.5%–20%); armor: ench `apothic_enchanting:life_mending` (normal +1, flawless +1, perfect +2) |
| Celsius' Tear | `irons_apothic:core/celsius_tear` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:ice_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:ice_magic_resist` (mult base, cracked–perfect: 2.5%–20%); boots: ench `frost_walker` (flawed +1, normal +1, flawless +2, perfect +2); core_armor: ench `apothic_enchanting:icy_thorns` (flawed +1, normal +1, flawless +2, perfect +2) |
| Charged Lodestone | `irons_apothic:core/charged_lodestone` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:evocation_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:evocation_magic_resist` (mult base, cracked–perfect: 2.5%–20%); boots: `irons_spellbooks:true_invisibility` (hurt_self, cracked–perfect: Lv 1, 3s–10s, cd 25s) |
| Dragonfire Spessartite | `irons_apothic:core/dragonfire_spessartite` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:fire_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:fire_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `irons_spellbooks:cast_time_reduction` (mult base, cracked–perfect: 0.5%–5%); core_armor: `apothic_attributes:fire_damage` (add, cracked–perfect: 0.25–1.5) |
| Effervescent Brimstone | `irons_apothic:core/effervescent_brimstone` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:lightning_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:lightning_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `irons_spellbooks:cooldown_reduction` (mult base, cracked–perfect: 0.5%–5%); core_armor: `irons_spellbooks:thunderstorm` (hurt_self, normal–perfect: Lv 1, 5s–7s, cd 20s–15s) |
| Golem's Onyx | `irons_apothic:core/golems_onyx` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:spell_power` (mult base, cracked–perfect: 1%–10%); melee_weapon: `irons_spellbooks:spell_resist` (mult base, cracked–perfect: 1%–8%); apotheosis:breaker: ench `unbreaking` (flawed +1, normal +1, flawless +2, perfect +3); core_armor: `knockback_resistance` (add, cracked–perfect: 0.05–0.3); helmet: `irons_spellbooks:oakskin` (hurt_self, cracked–perfect: Lv 1–2, 5s–10s, cd 15s) |
| Luminous Opal | `irons_apothic:core/luminous_opal` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:holy_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:holy_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `apothic_attributes:healing_received` (mult base, cracked–perfect: 1%–10%); core_armor: `apothic_attributes:vitality` (hurt_self, cracked–perfect: Lv 1–2, 2s–7s, cd 6s); boots: `apothic_attributes:ghost_health` (add, cracked–perfect: 1–4) |
| Mossy Agate | `irons_apothic:core/mossy_agate` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:nature_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:nature_magic_resist` (mult base, cracked–perfect: 2.5%–20%); leggings: ench `apothic_enchanting:natures_blessing` (flawed +1, normal +1, flawless +1, perfect +1); helmet: `apothic_attributes:healing_received` (mult base, cracked–perfect: 1%–10%); apotheosis:breaker: ench `mending` (normal +1, flawless +1, perfect +1) |
| Void Umbalite | `irons_apothic:core/void_umbalite` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:ender_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:ender_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `irons_spellbooks:max_mana` (mult base, cracked–perfect: 3%–15%); core_armor: `magic` damage reduction (cracked–perfect: 1.25%–10%); boots: `irons_spellbooks:evasion` (hurt_self, flawed–perfect: Lv 1–2, 0.5s, cd 30s–22.5s) |
| Whispering Tentaculite | `irons_apothic:core/whispering_tentaculite` | Active. min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `irons_spellbooks:eldritch_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `irons_spellbooks:eldritch_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `irons_spellbooks:blight` (hurt_attacker, cracked–perfect: Lv 1–2, 3s–10s, cd 5s) |

### External-addon gems

| Name | ID | Notes |
| --- | --- | --- |
| Aeolian Celestite | `irons_apothic:external/aeolian_celestite` | Inactive (needs `monsterspellbooks`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `monsterspellbooks:aero_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `monsterspellbooks:aero_magic_resist` (mult base, cracked–perfect: 2.5%–20%); bow: `aces_spell_utils:magic_projectile_damage` (add, cracked–perfect: 0.04–0.25); boots: `movement_speed` (mult base, cracked–perfect: 2.5%–15%); chestplate: `apothic_attributes:dodge_chance` (add, cracked–perfect: 0.015–0.09) |
| Amethyst Lotus | `irons_apothic:external/amethyst_lotus` | Inactive (needs `iss_magicfromtheeast`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `iss_magicfromtheeast:spirit_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `iss_magicfromtheeast:spirit_magic_resist` (mult base, cracked–perfect: 2.5%–20%); leggings: ench `soul_speed` (normal +1, flawless +1, perfect +2) |
| Arcanist's Edge | `irons_apothic:external/arcanists_edge` | Inactive (needs `ess_requiem`). min purity `cracked`, unique `false`, w=100/q=0.1. melee_weapon: `ess_requiem:spellblade_spell_power` (mult base, cracked–perfect: 4%–25%); magic_gear: `ess_requiem:spellblade_magic_resist` (mult base, cracked–perfect: 2.5%–20%); leggings: `attack_speed` (mult base, cracked–perfect: 1%–6%); helmet: `apothic_attributes:crit_chance` (add, cracked–perfect: 0.01–0.05) |
| Deepsea Heartstone | `irons_apothic:external/deepsea_heartstone` | Inactive (needs `cataclysm_spellbooks`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `cataclysm_spellbooks:abyssal_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `cataclysm_spellbooks:abyssal_magic_resist` (mult base, cracked–perfect: 2.5%–20%); leggings: `apothic_attributes:cold_damage` (add, cracked–perfect: 0.25–1.5); chestplate: `irons_spellbooks:chilled` (hurt_attacker, chipped–perfect: Lv 1–2, 3s–7s, cd 5s) |
| Goetic Stibnite | `irons_apothic:external/goetic_stibnite` | Inactive (needs `discerning_the_eldritch`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `discerning_the_eldritch:ritual_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `discerning_the_eldritch:ritual_magic_resist` (mult base, cracked–perfect: 2.5%–20%); chestplate: `aces_spell_utils:mana_rend` (add, cracked–perfect: 0.02–0.16); helmet: `irons_spellbooks:max_mana` (mult base, cracked–perfect: 3%–15%); leggings: `apothic_attributes:current_hp_damage` (add, cracked–perfect: 0.005–0.04) |
| Harmonic Geode | `irons_apothic:external/harmonic_geode` | Inactive (needs `iss_magicfromtheeast`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `iss_magicfromtheeast:symmetry_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `iss_magicfromtheeast:symmetry_magic_resist` (mult base, cracked–perfect: 2.5%–20%); chestplate: ench `apothic_enchanting:reflective_defenses` (cracked +1, chipped +1, flawed +2, normal +2, flawless +3, perfect +3) |
| Lithographic Moissanite | `irons_apothic:external/lithographic_moissanite` | Active (`aces_spell_utils`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `aces_spell_utils:technomancy_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `aces_spell_utils:technomancy_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `aces_spell_utils:mana_steal` (add, cracked–perfect: 0.02–0.16); chestplate: `apothic_attributes:armor_pierce` (add, cracked–perfect: 0.5–4); boots: `movement_speed` (mult base, cracked–perfect: 2%–12%) |
| Mycotoxin Crystal | `irons_apothic:external/mycotoxin_crystal` | Active (`hazentouvelib`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `hazentouvelib:radiance_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `hazentouvelib:radiance_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `apothic_attributes:crit_damage` (mult base, cracked–perfect: 2%–12%); bow: `glowing` (attack_target, cracked–perfect: Lv 1, 3s–10s, cd 5s) |
| Quaking Jasper | `irons_apothic:external/quaking_jasper` | Inactive (needs `gtbcs_geomancy_plus`). min purity `cracked`, unique `false`, w=5/q=2.0. magic_gear: `gtbcs_geomancy_plus:geo_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `gtbcs_geomancy_plus:geo_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `slowness` (hurt_attacker, cracked–perfect: Lv 1, 1.5s–4s, cd 10s–8s); boots: `knockback_resistance` (add, cracked–perfect: 0.1–0.4) |
| Resonant Quartz | `irons_apothic:external/resonant_quartz` | Inactive (needs `tunes_n_tomes`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `tunes_n_tomes:melody_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `tunes_n_tomes:melody_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `irons_spellbooks:rend` (hurt_attacker, cracked–perfect: Lv 1–3, 3s–10s, cd 5s); leggings: `apothic_attributes:armor_shred` (mult base, cracked–perfect: 1%–6%) |
| Sepulchral Howlite | `irons_apothic:external/sepulchral_howlite` | Inactive (needs `monsterspellbooks`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `monsterspellbooks:necro_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `monsterspellbooks:necro_magic_resist` (mult base, cracked–perfect: 2.5%–20%); helmet: `apothic_attributes:life_steal` (add, cracked–perfect: 0.01–0.06); chestplate: `irons_spellbooks:max_mana` (mult base, cracked–perfect: 4%–20%); leggings: `wither` (attack_target, chipped–perfect: Lv 1–2, 3s–7s, cd 10s) |
| Siren's Aquamarine | `irons_apothic:external/sirens_aquamarine` | Active (`aces_spell_utils`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `aces_spell_utils:hydro_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `aces_spell_utils:hydro_magic_resist` (mult base, cracked–perfect: 2.5%–20%); boots: `neoforge:swim_speed` (mult base, cracked–perfect: 2.5%–25%); chestplate: `irons_spellbooks:mana_regen` (mult base, chipped–perfect: 9%–30%); helmet: `irons_spellbooks:max_mana` (mult base, cracked–perfect: 3%–15%) |
| Sky Meteoritill | `irons_apothic:external/sky_meteoritill` | Inactive (needs `aero_additions`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `aero_additions:wind_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `aero_additions:wind_magic_resist` (mult base, cracked–perfect: 2.5%–20%); boots: `movement_speed` (mult base, chipped–perfect: 5%–20%); chestplate: `apothic_attributes:dodge_chance` (add, cracked–perfect: 0.015–0.09); leggings: `irons_spellbooks:hastened` (hurt_self, chipped–perfect: Lv 1–2, 4s–8s, cd 15s) |
| Umbral Obsidian | `irons_apothic:external/umbral_obsidian` | Active (`hazentouvelib`). min purity `cracked`, unique `false`, w=100/q=0.1. magic_gear: `hazentouvelib:shadow_spell_power` (mult base, cracked–perfect: 4%–25%); melee_weapon: `hazentouvelib:shadow_magic_resist` (mult base, cracked–perfect: 2.5%–20%); boots: `armor` (add, cracked–perfect: 0.5–6); leggings: `darkness` (hurt_attacker, chipped–perfect: Lv 1, 2s–6s, cd 10s) |

### Extra bonuses on existing Apotheosis gems

All 15 `data/irons_apothic/extra_gem_bonuses/*.json` files target existing gems in `Apotheosis-1.21.1-8.9.1.jar` and are active in this pack (`twilight/queen` loads because [The Twilight Forest](the-twilight-forest.md) is installed).

| Target gem | Bonus ID | Notes |
| --- | --- | --- |
| `apotheosis:core/ballast` | `irons_apothic:extra_gem_bonuses/core/ballast` | Active. staff: `irons_spellbooks:max_mana` (add, cracked–perfect: 25–150); spellbook: `irons_spellbooks:spell_power` (mult base, cracked–perfect: 3%–20%) |
| `apotheosis:core/brawlers` | `irons_apothic:extra_gem_bonuses/core/brawlers` | Active. magic_gear: `irons_spellbooks:cooldown_reduction` (mult base, cracked–perfect: 1%–8%) |
| `apotheosis:core/guardian` | `irons_apothic:extra_gem_bonuses/core/guardian` | Active. staff: `irons_spellbooks:holy_spell_power` (mult base, flawed–perfect: 5%–20%) + `irons_spellbooks:spell_resist` (mult base, flawed–perfect: 1%–5%) |
| `apotheosis:core/lightning` | `irons_apothic:extra_gem_bonuses/core/lightning` | Active. staff: `irons_spellbooks:casting_movespeed` (mult base, cracked–perfect: 2%–15%) + `irons_spellbooks:cast_time_reduction` (mult base, cracked–perfect: 1%–8%) |
| `apotheosis:core/lunar` | `irons_apothic:extra_gem_bonuses/core/lunar` | Active. magic_gear: `irons_spellbooks:max_mana` (add, cracked–perfect: 30–180) |
| `apotheosis:core/samurai` | `irons_apothic:extra_gem_bonuses/core/samurai` | Active. staff: `irons_spellbooks:cooldown_reduction` (mult base, cracked–perfect: 2%–12%) |
| `apotheosis:core/slipstream` | `irons_apothic:extra_gem_bonuses/core/slipstream` | Active. staff: `irons_spellbooks:casting_movespeed` (mult base, cracked–perfect: 5%–30%) |
| `apotheosis:core/solar` | `irons_apothic:extra_gem_bonuses/core/solar` | Active. staff: `irons_spellbooks:mana_regen` (mult base, cracked–perfect: 5%–30%) |
| `apotheosis:core/splendor` | `irons_apothic:extra_gem_bonuses/core/splendor` | Active. staff: `apothic_attributes:experience_gained` (mult base, cracked–perfect: 5%–40%) + `luck` (add, cracked–perfect: 0.25–2) |
| `apotheosis:core/tyrannical` | `irons_apothic:extra_gem_bonuses/core/tyrannical` | Active. staff: `irons_spellbooks:summon_damage` (mult base, cracked–perfect: 10%–35%) |
| `apotheosis:core/warlord` | `irons_apothic:extra_gem_bonuses/core/warlord` | Active. staff: `irons_spellbooks:spell_power` (mult base, cracked–perfect: 2.5%–22.5%) |
| `apotheosis:overworld/verdant_ruin` | `irons_apothic:extra_gem_bonuses/overworld/verdant_ruin` | Active. staff: `irons_spellbooks:nature_spell_power` (mult base, flawed–perfect: 15%–35%) |
| `apotheosis:the_nether/blood_lord` | `irons_apothic:extra_gem_bonuses/the_nether/blood_lord` | Active. magic_gear: `irons_spellbooks:blood_spell_power` (mult base, flawed–perfect: 15%–30%) + `irons_spellbooks:max_mana` (add, flawed–perfect: 60–125) |
| `apotheosis:the_nether/inferno` | `irons_apothic:extra_gem_bonuses/the_nether/inferno` | Active. staff: `irons_spellbooks:fire_spell_power` (mult base, flawed–perfect: 10%–50%) |
| `apotheosis:twilight/queen` | `irons_apothic:extra_gem_bonuses/twilight/queen` | Active (`twilightforest`). staff: `irons_spellbooks:ice_spell_power` (mult base, flawed–perfect: 10%–40%) + `irons_spellbooks:max_mana` (add, flawed–perfect: 100–250) |

## Abilities and progression

The mod defines 137 affixes (`90` active in this pack, `47` gated behind absent spellbook addons) using 7 custom codecs plus 2 built-in Apotheosis codecs (`apotheosis:attribute`, `apotheosis:festive`). No shipped affix sets `exclusive_set` or custom spell-cast options (`cast_time`, `delay_ticks`, `player_animations`, `casting_slowdown`, `interrupt_mode`).

Rarity abbreviations: `C` = common, `U` = uncommon, `R` = rare, `E` = epic, `M` = mythic. `cd` = cooldown in seconds (`AbilityCooldowns`).

### School-filtered elemental affixes

Each school has up to three affixes: a school-specific `irons_apothic:attribute` spell-power affix, an `irons_apothic:mana_cost` reduction affix, and an `irons_apothic:spell_level` bonus affix. `school_none` uses `"schools": []`, matching gear with generic `spell_power` or a schoolless `irons_spellbooks:*` attribute.

| Name | ID | Notes |
| --- | --- | --- |
| Abyssal / of Sunken Depths | `irons_apothic:elemental/school_abyssal/attribute` | Inactive (needs `cataclysm_spellbooks`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `cataclysm_spellbooks:abyssal`. `cataclysm_spellbooks:abyssal_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Chthonic / of the Void Below | `irons_apothic:elemental/school_abyssal/chthonic` | Inactive (needs `cataclysm_spellbooks`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `cataclysm_spellbooks:abyssal`. bonus spell levels; R +1; E +1; M +1–2 |
| Depths-touched / of Abyssal Channeling | `irons_apothic:elemental/school_abyssal/mana_cost` | Inactive (needs `cataclysm_spellbooks`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `cataclysm_spellbooks:abyssal`. mana cost reduction; C -5–9%; U -8–14%; R -12–20%; E -16–28%; M -20–35% |
| Stormy / of Tempestuous Squalls | `irons_apothic:elemental/school_aero/attribute` | Inactive (needs `monsterspellbooks`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `monsterspellbooks:aero`. `monsterspellbooks:aero_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Gale Caller's / of Stormy Skies | `irons_apothic:elemental/school_aero/gale_caller` | Inactive (needs `monsterspellbooks`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `monsterspellbooks:aero`. bonus spell levels; R +1; E +1; M +1–2 |
| Cyclonic / of Tempest's Breath | `irons_apothic:elemental/school_aero/mana_cost` | Inactive (needs `monsterspellbooks`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `monsterspellbooks:aero`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Undead / of the Skeleton King | `irons_apothic:elemental/school_blood/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:blood`. `irons_spellbooks:blood_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Siphoning / of Blood Conservation | `irons_apothic:elemental/school_blood/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:blood`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Necromancer's / of Unwilling Resurrection | `irons_apothic:elemental/school_blood/necromancers` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:blood`. bonus spell levels; R +1; E +1; M +1–2 |
| Eldritch / of Sinister Horrors | `irons_apothic:elemental/school_eldritch/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:eldritch`. `irons_spellbooks:eldritch_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Hasturian / of Disfigured Abominations | `irons_apothic:elemental/school_eldritch/hasturian` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:eldritch`. bonus spell levels; R +1; E +1; M +1–2 |
| Whispering / of Eldritch Hoarding | `irons_apothic:elemental/school_eldritch/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:eldritch`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Voidborne / of Esoteric Secrets | `irons_apothic:elemental/school_ender/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:ender`. `irons_spellbooks:ender_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Phasing / of Void Efficiency | `irons_apothic:elemental/school_ender/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:ender`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Void Seer's / of Forbidden Power | `irons_apothic:elemental/school_ender/void_seers` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:ender`. bonus spell levels; R +1; E +1; M +1–2 |
| Devious / of Trickery | `irons_apothic:elemental/school_evocation/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:evocation`. `irons_spellbooks:evocation_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Conjurer's / of Summoning | `irons_apothic:elemental/school_evocation/conjurer` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:evocation`. bonus spell levels; R +1; E +1; M +1–2 |
| Clever / of Quick Thinking | `irons_apothic:elemental/school_evocation/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:evocation`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Infernal / of Screaming Hellfire | `irons_apothic:elemental/school_fire/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:fire`. `irons_spellbooks:fire_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Kindling / of Effortless Flames | `irons_apothic:elemental/school_fire/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:fire`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Pyromancer's / of Insanity | `irons_apothic:elemental/school_fire/pyromancers` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:fire`. bonus spell levels; R +1; E +1; M +1–2 |
| Elemental / of Convergence | `irons_apothic:elemental/school_geo/attribute` | Inactive (needs `gtbcs_geomancy_plus`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `gtbcs_geomancy_plus:geo`. `gtbcs_geomancy_plus:geo_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Geomancer's / of Earthcalling | `irons_apothic:elemental/school_geo/geomancers` | Inactive (needs `gtbcs_geomancy_plus`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `gtbcs_geomancy_plus:geo`. bonus spell levels; R +1; E +1; M +1–2 |
| Fossilized / of Effortless Landscaping | `irons_apothic:elemental/school_geo/mana_cost` | Inactive (needs `gtbcs_geomancy_plus`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `gtbcs_geomancy_plus:geo`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Sacred / of the Eternal Heavens | `irons_apothic:elemental/school_holy/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:holy`. `irons_spellbooks:holy_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Cleric's / of Unwavering Purity | `irons_apothic:elemental/school_holy/clerics` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:holy`. bonus spell levels; R +1; E +1; M +1–2 |
| Blessed / of Divine Grace | `irons_apothic:elemental/school_holy/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:holy`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Tidal / of Surging Currents | `irons_apothic:elemental/school_hydro/attribute` | Active (`aces_spell_utils`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `aces_spell_utils:hydro`. `aces_spell_utils:hydro_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Hydromancer's / of Sweeping Floods | `irons_apothic:elemental/school_hydro/hydromancer` | Active (`aces_spell_utils`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `aces_spell_utils:hydro`. bonus spell levels; R +1; E +1; M +1–2 |
| Streaming / of Liquid Channeling | `irons_apothic:elemental/school_hydro/mana_cost` | Active (`aces_spell_utils`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `aces_spell_utils:hydro`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Glacial / of Eternal Freezing | `irons_apothic:elemental/school_ice/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:ice`. `irons_spellbooks:ice_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Cryomancer's / of True Ice | `irons_apothic:elemental/school_ice/cryomancers` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:ice`. bonus spell levels; R +1; E +1; M +1–2 |
| Crystalline / of Frost Efficiency | `irons_apothic:elemental/school_ice/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:ice`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Charged / of Scattering Sparks | `irons_apothic:elemental/school_lightning/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:lightning`. `irons_spellbooks:lightning_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Electromancer's / of the Shaman | `irons_apothic:elemental/school_lightning/electromancers` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:lightning`. bonus spell levels; R +1; E +1; M +1–2 |
| Conductive / of Electric Flow | `irons_apothic:elemental/school_lightning/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:lightning`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Crushing / of the Continents | `irons_apothic:elemental/school_nature/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:nature`. `irons_spellbooks:nature_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Rooted / of Natural Harmony | `irons_apothic:elemental/school_nature/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: school `irons_spellbooks:nature`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Terraformer's / of High Mountains | `irons_apothic:elemental/school_nature/terraformer` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `irons_spellbooks:nature`. bonus spell levels; R +1; E +1; M +1–2 |
| Lichbound / of Eternal Decay | `irons_apothic:elemental/school_necro/attribute` | Inactive (needs `monsterspellbooks`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `monsterspellbooks:necro`. `monsterspellbooks:necro_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Lich's / of the Phylactery | `irons_apothic:elemental/school_necro/lich` | Inactive (needs `monsterspellbooks`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `monsterspellbooks:necro`. bonus spell levels; R +1; E +1; M +1–2 |
| Decaying / of Death's Whisper | `irons_apothic:elemental/school_necro/mana_cost` | Inactive (needs `monsterspellbooks`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `monsterspellbooks:necro`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Arcane / of the Archmage | `irons_apothic:elemental/school_none/attribute` | Active. `stat`, w=25/q=0.1; melee, staff, spellbook; filter: generic/schoolless. `irons_spellbooks:spell_power` (mult base); C +1–3%; U +2–6%; R +3–7%; E +4–10%; M +5–11% |
| Efficient / of Arcane Conservation | `irons_apothic:elemental/school_none/mana_cost` | Active. `basic_effect`, w=25/q=0.1; melee, staff; filter: generic/schoolless. mana cost reduction; C -3–6%; U -5–9%; R -7–13%; E -10–17.5%; M -12–22% |
| Adept / of Arcane Mastery | `irons_apothic:elemental/school_none/spell_level` | Active. `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: generic/schoolless. bonus spell levels; E +1; M +1 |
| Blackreach / of Glowing Caves | `irons_apothic:elemental/school_radiance/attribute` | Active (`hazentouvelib`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `hazentouvelib:radiance`. `hazentouvelib:radiance_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Bioluminescent / of Luciferase | `irons_apothic:elemental/school_radiance/mana_cost` | Active (`hazentouvelib`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `hazentouvelib:radiance`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Mycelial / of Fungal Growth | `irons_apothic:elemental/school_radiance/mycelial` | Active (`hazentouvelib`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `hazentouvelib:radiance`. bonus spell levels; R +1; E +1; M +1–2 |
| Profane / of Forbidden Rites | `irons_apothic:elemental/school_ritual/attribute` | Inactive (needs `discerning_the_eldritch`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `discerning_the_eldritch:ritual`. `discerning_the_eldritch:ritual_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Cultic / of Profane Conservation | `irons_apothic:elemental/school_ritual/mana_cost` | Inactive (needs `discerning_the_eldritch`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `discerning_the_eldritch:ritual`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Ritualist's / of Dark Sacrifices | `irons_apothic:elemental/school_ritual/ritualist` | Inactive (needs `discerning_the_eldritch`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `discerning_the_eldritch:ritual`. bonus spell levels; R +1; E +1; M +1–2 |
| Shadowy / of Dark Veils | `irons_apothic:elemental/school_shadow/attribute` | Active (`hazentouvelib`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `hazentouvelib:shadow`. `hazentouvelib:shadow_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Umbral / of Shadow Weaving | `irons_apothic:elemental/school_shadow/mana_cost` | Active (`hazentouvelib`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `hazentouvelib:shadow`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Warlock's / of Binding Pacts | `irons_apothic:elemental/school_shadow/warlocks` | Active (`hazentouvelib`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `hazentouvelib:shadow`. bonus spell levels; R +1; E +1; M +1–2 |
| Sonorous / of Echoing Waves | `irons_apothic:elemental/school_sound/attribute` | Inactive (needs `tunes_n_tomes`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `tunes_n_tomes:melody`. `tunes_n_tomes:melody_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Bardic / of Melodious Harmony | `irons_apothic:elemental/school_sound/bardic` | Inactive (needs `tunes_n_tomes`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `tunes_n_tomes:melody`. bonus spell levels; R +1; E +1; M +1–2 |
| Melodic / of Harmonic Resonance | `irons_apothic:elemental/school_sound/mana_cost` | Inactive (needs `tunes_n_tomes`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `tunes_n_tomes:melody`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Spellforged / of Imbued Steel | `irons_apothic:elemental/school_spellblade/attribute` | Inactive (needs `ess_requiem`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `ess_requiem:blade`. `ess_requiem:spellblade_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Blade Dancer's / of Arcane Strikes | `irons_apothic:elemental/school_spellblade/blade_dancer` | Inactive (needs `ess_requiem`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `ess_requiem:blade`. bonus spell levels; R +1; E +1; M +1–2 |
| Blade Dancer's / of Effortless Swordsmanship | `irons_apothic:elemental/school_spellblade/mana_cost` | Inactive (needs `ess_requiem`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `ess_requiem:blade`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Spiritual / of the Blue Cliff | `irons_apothic:elemental/school_spirit/attribute` | Inactive (needs `iss_magicfromtheeast`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `iss_magicfromtheeast:spirit`. `iss_magicfromtheeast:spirit_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Harmonic / of the Gateless Gate | `irons_apothic:elemental/school_spirit/harmonic` | Inactive (needs `iss_magicfromtheeast`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `iss_magicfromtheeast:spirit`. bonus spell levels; R +1; E +1; M +1–2 |
| Lightweight / of Noble Truths | `irons_apothic:elemental/school_spirit/mana_cost` | Inactive (needs `iss_magicfromtheeast`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `iss_magicfromtheeast:spirit`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Symmetrical / of Perfect Balance | `irons_apothic:elemental/school_symmetry/attribute` | Inactive (needs `iss_magicfromtheeast`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `iss_magicfromtheeast:symmetry`. `iss_magicfromtheeast:symmetry_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Equilibrium's / of Mirrored Souls | `irons_apothic:elemental/school_symmetry/equilibrium` | Inactive (needs `iss_magicfromtheeast`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `iss_magicfromtheeast:symmetry`. bonus spell levels; R +1; E +1; M +1–2 |
| Mirrored / of Balanced Flow | `irons_apothic:elemental/school_symmetry/mana_cost` | Inactive (needs `iss_magicfromtheeast`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `iss_magicfromtheeast:symmetry`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Technomantic / of Mechanical Mastery | `irons_apothic:elemental/school_technomancy/attribute` | Active (`aces_spell_utils`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `aces_spell_utils:technomancy`. `aces_spell_utils:technomancy_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Calibrated / of Mechanical Efficiency | `irons_apothic:elemental/school_technomancy/mana_cost` | Active (`aces_spell_utils`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `aces_spell_utils:technomancy`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |
| Technocrat's / of Industrial Sorcery | `irons_apothic:elemental/school_technomancy/technocrat` | Active (`aces_spell_utils`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `aces_spell_utils:technomancy`. bonus spell levels; R +1; E +1; M +1–2 |
| Aeromancer's / of Boundless Skies | `irons_apothic:elemental/school_wind/aeromancer` | Inactive (needs `aero_additions`). `basic_effect`, w=25/q=0.1; melee, staff, spellbook; filter: school `aero_additions:wind`. bonus spell levels; R +1; E +1; M +1–2 |
| Zephyrous / of Howling Gales | `irons_apothic:elemental/school_wind/attribute` | Inactive (needs `aero_additions`). `stat`, w=25/q=0.1; melee, staff, spellbook; filter: school `aero_additions:wind`. `aero_additions:wind_spell_power` (mult base); C +2–4%; U +4–8%; R +6–10%; E +8–14%; M +10–19% |
| Breezy / of Effortless Gales | `irons_apothic:elemental/school_wind/mana_cost` | Inactive (needs `aero_additions`). `basic_effect`, w=25/q=0.1; melee, staff; filter: school `aero_additions:wind`. mana cost reduction; C -5–8%; U -8–12%; R -12–20%; E -16–26%; M -20–35% |

### Magic weapon and general staff/spellbook affixes

| Name | ID | Notes |
| --- | --- | --- |
| Festive / of Partying | `irons_apothic:festive` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. bonus loot drops on kill; E 2–5% (20 rolls); M 3–6% (20 rolls) |
| Brutish / of Forceful Magics | `irons_apothic:magic_weapons/attribute/brutish` | Active. `stat`, w=25/q=0.1; staff; filter: any. `apothic_attributes:crit_damage` (mult base); C +2–6%; U +4–12%; R +6–14%; E +8–20%; M +10–22% |
| Mana-Spring / of Magical Reserves | `irons_apothic:magic_weapons/attribute/capacity` | Active. `stat`, w=25/q=0.1; staff, spellbook; filter: any. `irons_spellbooks:max_mana` (add); C +25–50; U +50–100; R +75–150; E +100–175; M +125–200 |
| Intricate / of Critical Thinking | `irons_apothic:magic_weapons/attribute/intricate` | Active. `stat`, w=25/q=0.1; staff, spellbook; filter: any. `irons_spellbooks:cast_time_reduction` (mult base); C +1–3%; U +2–6%; R +3–7%; E +4–10%; M +5–11% |
| Restorative / of Arcane Flow | `irons_apothic:magic_weapons/attribute/restorative` | Active. `stat`, w=25/q=0.1; staff, spellbook; filter: any. `irons_spellbooks:mana_regen` (mult base); C +1–3%; U +2–6%; R +3–7%; E +4–10%; M +5–11% |
| Vampiric / of Bloodletting | `irons_apothic:magic_weapons/attribute/vampiric` | Active. `stat`, w=25/q=0.1; staff; filter: any. `apothic_attributes:life_steal` (mult base); C +1–3%; U +2–6%; R +3–7%; E +4–10%; M +5–11% |
| Vigorous / of Mental Agility | `irons_apothic:magic_weapons/attribute/vigorous` | Active. `stat`, w=25/q=0.1; staff; filter: any. `irons_spellbooks:cooldown_reduction` (mult base); C +1–3%; U +2–6%; R +3–7%; E +4–10%; M +5–11% |
| Volatile / of Wild Magics | `irons_apothic:magic_weapons/attribute/volatile` | Active. `stat`, w=25/q=0.1; staff; filter: any. `apothic_attributes:crit_chance` (mult base); C +1–3%; U +2–6%; R +3–7%; E +4–10%; M +5–11% |
| Elusive / of Swift Winds | `irons_apothic:magic_weapons/mob_effect/elusive` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `speed` on `SPELL_DAMAGE_SELF`; R 1 (5s–10s cd 15s); E 1–2 (5s–11s cd 15s); M 1–2 (7s–13s cd 15s) |
| Fortifying / of Warding | `irons_apothic:magic_weapons/mob_effect/fortifying` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `absorption` on `SPELL_HEAL_TARGET`; E 1 (3s–7s cd 20s); M 1–2 (4s–8s cd 20s) |
| Inspiring / of Valor | `irons_apothic:magic_weapons/mob_effect/inspiring` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `strength` on `SPELL_HEAL_TARGET`; E 1 (3s–7s cd 20s); M 1–2 (4s–8s cd 20s) |
| Invigorating / of Vitality | `irons_apothic:magic_weapons/mob_effect/invigorating` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `regeneration` on `SPELL_HEAL_TARGET`; E 1 (3s–7s cd 20s); M 1–2 (4s–8s cd 20s) |
| Obliviating / of the ender Tome | `irons_apothic:magic_weapons/mob_effect/obliviating` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `apothic_attributes:grievous` on `SPELL_DAMAGE_TARGET`; E 1 (4s–8s cd 20s); M 1–2 (5s–9s cd 20s) |
| Protective / of Shielding | `irons_apothic:magic_weapons/mob_effect/protective` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `resistance` on `SPELL_HEAL_TARGET`; E 1 (3s–7s cd 20s); M 1–2 (4s–8s cd 20s) |
| Smothering / of the Overwhelming Fog | `irons_apothic:magic_weapons/mob_effect/smothering` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `darkness` on `SPELL_DAMAGE_TARGET`; E 1 (4s–8s cd 20s); M 1–3 (5s–9s cd 20s) |
| Sophisticated / of Elevated Wisdom | `irons_apothic:magic_weapons/mob_effect/sophisticated` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. `apothic_attributes:knowledge` on `SPELL_DAMAGE_SELF`; E 1 (4s–8s cd 20s); M 1 (5s–9s cd 20s) |
| Blessed / of Divine Protection | `irons_apothic:magic_weapons/spell/blessed` | Active. `ability`, w=25/q=0.1; staff; filter: any. `irons_spellbooks:fortify` on `SPELL_HEAL` (TARGET); R Lv 1–4 cd 20s; E Lv 2–6 cd 15s; M Lv 3–8 cd 10s |
| Echoing / of Spectral Echoes | `irons_apothic:magic_weapons/spell/echoing` | Active. `ability`, w=25/q=0.1; staff; filter: any. `irons_spellbooks:wisp` on `SPELL_DAMAGE` (TARGET); R Lv 1–4 cd 8s; E Lv 2–6 cd 6s; M Lv 3–8 cd 4s |
| Oakskinned / of Natural Armor | `irons_apothic:magic_weapons/spell/oakskinned` | Active. `ability`, w=25/q=0.1; staff; filter: any. `irons_spellbooks:oakskin` on `SPELL_HEAL` (TARGET); R Lv 1–3 cd 15s; E Lv 1–4 cd 12s; M Lv 2–5 cd 9s |
| Rejuvenating / of Healing Surge | `irons_apothic:magic_weapons/spell/rejuvenating` | Active. `ability`, w=25/q=0.1; staff; filter: any. `irons_spellbooks:blessing_of_life` on `SPELL_HEAL` (SELF); R Lv 1–3 cd 30s; E Lv 1–4 cd 25s; M Lv 2–5 cd 20s |
| Thunderous / of Chain Lightning | `irons_apothic:magic_weapons/spell/thunderous` | Active. `ability`, w=25/q=0.1; staff; filter: any. `irons_spellbooks:chain_lightning` on `SPELL_DAMAGE` (TARGET); R Lv 1–4 cd 10s; E Lv 2–6 cd 8s; M Lv 3–8 cd 6s |
| Telepathic / of Space and Time | `irons_apothic:telepathic` | Active. `basic_effect`, w=25/q=0.1; staff; filter: any. drops teleport to caster; min `apotheosis:epic`, staves only |

### Imbued spell trigger affixes

These affixes cast the spell stored in slot 0 of the item's `ISpellContainer` (falling back to the caster's mainhand item if the affixed item has no non-empty spell container, such as an un-imbued shield). `canApplyTo` permits shields, anything passing `Utils.canImbue(stack)`, or existing spell containers.

| Name | ID | Notes |
| --- | --- | --- |
| Spell-weaved / of Spellweaving | `irons_apothic:imbued/hurt` | Active. `ability`, w=15/q=0.1; armor; filter: any. imbued slot-0 spell on `HURT` (TARGET); M cd 120s |
| Spell-weaved / of Spellweaving | `irons_apothic:imbued/melee_hit` | Active. `ability`, w=30/q=0.1; melee; filter: any. imbued slot-0 spell on `MELEE_HIT` (TARGET); M cd 45s |
| Spell-weaved / of Spellweaving | `irons_apothic:imbued/projectile_hit` | Active. `ability`, w=30/q=0.1; bow; filter: any. imbued slot-0 spell on `PROJECTILE_HIT` (TARGET); M cd 45s |
| Spell-weaved / of Spellweaving | `irons_apothic:imbued/shield_block` | Active. `ability`, w=30/q=0.1; shield; filter: any. imbued slot-0 spell on `SHIELD_BLOCK` (TARGET); M cd 45s |
| Spell-weaved / of Spellweaving | `irons_apothic:imbued/spell_damage` | Active. `ability`, w=15/q=0.1; armor; filter: any. imbued slot-0 spell on `SPELL_DAMAGE` (TARGET); M cd 120s |

### Armor spell trigger affixes

| Name | ID | Notes |
| --- | --- | --- |
| Electrocuting / of Reactive Shocks | `irons_apothic:armor/spell/ball_lightning` | Active. `ability`, w=25/q=0.1; armor; filter: any. `irons_spellbooks:ball_lightning` on `HURT` (TARGET); R Lv 1–3 cd 90s; E Lv 2–6 cd 60s; M Lv 3–8 cd 45s |
| Bursting / of Radiant Energy | `irons_apothic:armor/spell/energy_burst` | Active (`hazennstuff`). `ability`, w=25/q=0.1; armor; filter: any. `hazennstuff:energy_burst` on `HURT` (TARGET); E Lv 1–3 cd 60s; M Lv 2–4 cd 45s |
| Evasive / of Emergency Escape | `irons_apothic:armor/spell/evasive` | Active. `ability`, w=25/q=0.1; boots; filter: any. `irons_spellbooks:evasion` on `HURT` (SELF); R Lv 1 cd 120s; E Lv 1–2 cd 90s; M Lv 1–3 cd 60s |
| Dashing / of the Burning Vortex | `irons_apothic:armor/spell/flamedash` | Inactive (needs `aero_additions`). `ability`, w=25/q=0.1; boots; filter: any. `irons_spellbooks:burning_dash` on `HURT` (SELF); R Lv 1–4 cd 20s; E Lv 2–6 cd 15s; M Lv 3–8 cd 10s |
| Oak-Skinned / of Oaken Skin | `irons_apothic:armor/spell/oakskinned` | Active. `ability`, w=25/q=0.1; chest, legs; filter: any. `irons_spellbooks:oakskin` on `HURT` (SELF); R Lv 1–4 cd 30s; E Lv 2–6 cd 24s; M Lv 3–8 cd 18s |
| Shielding / of Reactive Defense | `irons_apothic:armor/spell/shielding` | Active. `ability`, w=25/q=0.1; chest, legs; filter: any. `irons_spellbooks:shield` on `HURT` (SELF); R Lv 1–3 cd 40s; E Lv 1–4 cd 30s; M Lv 2–6 cd 20s |
| Withering / of Reactive Withering | `irons_apothic:armor/spell/wither_skull` | Active. `ability`, w=25/q=0.1; helmet; filter: any. `irons_spellbooks:wither_skull` on `HURT` (TARGET); R Lv 1–3 cd 90s; E Lv 2–6 cd 60s; M Lv 3–8 cd 45s |

### Melee weapon spell trigger affixes

| Name | ID | Notes |
| --- | --- | --- |
| Abyssal / of Abyssal Echoes | `irons_apothic:melee/spell/abyssal_echo` | Inactive (needs `cataclysm_spellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `cataclysm_spellbooks:abyssal_slash` on `MELEE_HIT` (TARGET); R Lv 1 cd 45s; E Lv 1–2 cd 36s; M Lv 1–3 cd 27s |
| Bloody / of Cut Throats | `irons_apothic:melee/spell/blood_slash` | Active. `ability`, w=25/q=0.1; melee; filter: any. `irons_spellbooks:blood_slash` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Heavenly / of Divine Judgment | `irons_apothic:melee/spell/divine_smite` | Active. `ability`, w=25/q=0.1; melee; filter: any. `irons_spellbooks:divine_smite` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Flaming / of Firey Strikes | `irons_apothic:melee/spell/flaming_strike` | Active. `ability`, w=25/q=0.1; melee; filter: any. `irons_spellbooks:flaming_strike` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Frostbite / of Frozen Steps | `irons_apothic:melee/spell/frostbite` | Active. `ability`, w=25/q=0.1; melee; filter: any. `irons_spellbooks:ice_spikes` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Sanctified / of Hallowed Edges | `irons_apothic:melee/spell/hallow_slash` | Inactive (needs `monsterspellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `monsterspellbooks:hallow_slash` on `MELEE_HIT` (TARGET); R Lv 1–3 cd 12s; E Lv 1–4 cd 9s; M Lv 2–5 cd 7s |
| Septic / of Toxic Cleaving | `irons_apothic:melee/spell/infection_slash` | Inactive (needs `monsterspellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `monsterspellbooks:infection_slash` on `MELEE_HIT` (TARGET); R Lv 1–3 cd 12s; E Lv 1–4 cd 9s; M Lv 2–5 cd 7s |
| Infernal / of Branded Strikes | `irons_apothic:melee/spell/infernal_strike` | Inactive (needs `cataclysm_spellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `cataclysm_spellbooks:infernal_strike` on `MELEE_HIT` (TARGET); E Lv 1–3 cd 16s; M Lv 1–4 cd 10s |
| Nephrite / of Jade Strikes | `irons_apothic:melee/spell/nephrite_slash` | Inactive (needs `iss_magicfromtheeast`). `ability`, w=25/q=0.1; melee; filter: any. `iss_magicfromtheeast:nephrite_slash` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Dark-Edged / of the Edge of Night | `irons_apothic:melee/spell/nights_edge_strike` | Active (`hazennstuff`). `ability`, w=25/q=0.1; melee; filter: any. `hazennstuff:nights_edge_strike` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Eviscerating / of Sanguine Claws | `irons_apothic:melee/spell/sanguinite_evisceration` | Inactive (needs `monsterspellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `monsterspellbooks:sanguinite_evisceration` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 11s; E Lv 2–5 cd 8.5s; M Lv 3–7 cd 6.5s |
| Crackling / of Static Cleaving | `irons_apothic:melee/spell/static_cleave` | Inactive (needs `monsterspellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `monsterspellbooks:static_cleave` on `MELEE_HIT` (TARGET); R Lv 1–3 cd 12s; E Lv 1–4 cd 9s; M Lv 2–5 cd 7s |
| Heavy / of Force | `irons_apothic:melee/spell/stomp` | Active. `ability`, w=25/q=0.1; melee; filter: any. `irons_spellbooks:stomp` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Visceral / of Vein Ripping | `irons_apothic:melee/spell/vein_ripper` | Inactive (needs `discerning_the_eldritch`). `ability`, w=25/q=0.1; melee; filter: any. `discerning_the_eldritch:vein_ripper` on `MELEE_HIT` (TARGET); R Lv 1–4 cd 10s; E Lv 2–5 cd 8s; M Lv 3–7 cd 6s |
| Spectral / of Wreathed Souls | `irons_apothic:melee/spell/vile_slash` | Inactive (needs `monsterspellbooks`). `ability`, w=25/q=0.1; melee; filter: any. `monsterspellbooks:vile_slash` on `MELEE_HIT` (TARGET); R Lv 1–3 cd 12s; E Lv 1–4 cd 9s; M Lv 2–5 cd 7s |

### Ranged weapon spell trigger affixes

| Name | ID | Notes |
| --- | --- | --- |
| Resonant / of Deafening Notes | `irons_apothic:ranged/spell/clamor_note` | Inactive (needs `tunes_n_tomes`). `ability`, w=25/q=0.1; bow; filter: any. `tunes_n_tomes:clamor_note` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Flaming / of Burning Impact | `irons_apothic:ranged/spell/fire_arrow` | Active. `ability`, w=25/q=0.1; bow; filter: any. `irons_spellbooks:fire_arrow` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Icy / of Frozen Arrows | `irons_apothic:ranged/spell/ice_arrow` | Active (`hazennstuff`). `ability`, w=25/q=0.1; bow; filter: any. `hazennstuff:ice_arrow` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Void-touched / of Ender Marks | `irons_apothic:ranged/spell/magic_arrow` | Active. `ability`, w=25/q=0.1; bow; filter: any. `irons_spellbooks:magic_arrow` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Venomous / of Poisoned Volleys | `irons_apothic:ranged/spell/poison_arrow` | Active. `ability`, w=25/q=0.1; bow; filter: any. `irons_spellbooks:poison_arrow` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Splitting / of Spirit Shuriken | `irons_apothic:ranged/spell/splitting_shuriken` | Inactive (needs `iss_magicfromtheeast`). `ability`, w=25/q=0.1; bow; filter: any. `iss_magicfromtheeast:splitting_shuriken` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Heavenly / of Sol Invictus | `irons_apothic:ranged/spell/sunbeam` | Active. `ability`, w=25/q=0.1; bow; filter: any. `irons_spellbooks:sunbeam` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Scattering / of Scattering Shots | `irons_apothic:ranged/spell/volley` | Active. `ability`, w=25/q=0.1; bow; filter: any. `irons_spellbooks:arrow_volley` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |
| Tidal / of Trident Volleys | `irons_apothic:ranged/spell/water_trident` | Inactive (needs `monsterspellbooks`). `ability`, w=25/q=0.1; bow; filter: any. `monsterspellbooks:water_trident` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 8s; E Lv 1–4 cd 5.5s; M Lv 1–4 cd 4.5s |
| Gusting / of Wind Cuts | `irons_apothic:ranged/spell/wind_blade` | Inactive (needs `aero_additions`). `ability`, w=25/q=0.1; bow; filter: any. `aero_additions:wind_blade` on `PROJECTILE_HIT` (TARGET); R Lv 1–3 cd 7s; E Lv 1–4 cd 5s; M Lv 2–5 cd 4s |

### Shield spell trigger affixes

| Name | ID | Notes |
| --- | --- | --- |
| Airbending / of Guru Laghima | `irons_apothic:shield/spell/airbending` | Active. `ability`, w=20/q=0.1; shield; filter: any. `irons_spellbooks:gust` on `SHIELD_BLOCK` (TARGET); R Lv 1–4 cd 40s; E Lv 2–6 cd 30s; M Lv 3–8 cd 20s |
| Repelling / of Air Bursts | `irons_apothic:shield/spell/airblast` | Inactive (needs `aero_additions`). `ability`, w=20/q=0.1; shield; filter: any. `aero_additions:airblast` on `SHIELD_BLOCK` (TARGET); R Lv 1–3 cd 45s; E Lv 1–4 cd 35s; M Lv 2–6 cd 25s |
| Draping / of Jade Reflections | `irons_apothic:shield/spell/drapes_of_reflection` | Inactive (needs `iss_magicfromtheeast`). `ability`, w=20/q=0.1; shield; filter: any. `iss_magicfromtheeast:drapes_of_reflection` on `SHIELD_BLOCK` (SELF); R Lv 1–3 cd 45s; E Lv 1–4 cd 35s; M Lv 2–6 cd 25s |
| Fortifying / of the Paladin | `irons_apothic:shield/spell/fortifying` | Active. `ability`, w=20/q=0.1; shield; filter: any. `irons_spellbooks:fortify` on `SHIELD_BLOCK` (SELF); R Lv 1–4 cd 40s; E Lv 2–6 cd 30s; M Lv 3–8 cd 20s |
| Projecting / of Projection | `irons_apothic:shield/spell/projecting` | Active. `ability`, w=20/q=0.1; shield; filter: any. `irons_spellbooks:shield` on `SHIELD_BLOCK` (SELF); R Lv 1–4 cd 40s; E Lv 2–6 cd 30s; M Lv 3–8 cd 20s |
| Glacial / of the Tundra | `irons_apothic:shield/spell/tundra_terrain` | Inactive (needs `monsterspellbooks`). `ability`, w=20/q=0.1; shield; filter: any. `monsterspellbooks:tundra_terrain` on `SHIELD_BLOCK` (SELF); R Lv 1–4 cd 40s; E Lv 2–6 cd 30s; M Lv 3–8 cd 20s |

### Rarity overrides (sockets and affix counts)

Two `apotheosis:rarity_override` files control affix slots and socket rolls for the mod's two loot categories (`data/irons_apothic/rarity_override/irons_apothic/{spellbook,staff}.json`).

| Category | Rarity | Rolls |
| --- | --- | --- |
| `irons_apothic:spellbook` | `apotheosis:common` | 0–1 sockets; 1 `stat` |
| `irons_apothic:spellbook` | `apotheosis:uncommon` | 1 socket; 1 `stat` |
| `irons_apothic:spellbook` | `apotheosis:rare` | 1 socket; 1 `stat`; 1 `stat`; if item has school: 1 `basic_effect` |
| `irons_apothic:spellbook` | `apotheosis:epic` | 1–2 sockets; 1 `stat`; 1 `stat`; 1 `stat`; 1 `basic_effect` |
| `irons_apothic:spellbook` | `apotheosis:mythic` | 1 `stat`; 1 `stat`; 1 `stat`; 1 `stat`; 1 `basic_effect`; 95% 1–2 sockets / 5% 3 sockets |
| `irons_apothic:staff` | `apotheosis:common` | 0–1 sockets; 1 `stat` |
| `irons_apothic:staff` | `apotheosis:uncommon` | 1 socket; 1 `stat` |
| `irons_apothic:staff` | `apotheosis:rare` | 1 socket; 1 `stat`; 1 `basic_effect`; 1 `ability` |
| `irons_apothic:staff` | `apotheosis:epic` | 1 socket; 1 `stat`; 1 `basic_effect`; 1 `basic_effect`; 1 `ability` |
| `irons_apothic:staff` | `apotheosis:mythic` | 1 `stat`; 1 `stat`; 1 `stat`; 1 `stat`; 1 `basic_effect`; 1 `basic_effect`; 1 `ability`; 95% 1–3 sockets / 5% 4 sockets |

## In this pack

- **Active vs gated content:** `90` of `137` affixes, `14` of `24` gems, and `15` of `15` `extra_gem_bonuses` files load in this pack. The remaining `47` affixes and `10` gems are gated by `neoforge:mod_loaded` conditions for 8 absent addons: `aero_additions`, `cataclysm_spellbooks`, `discerning_the_eldritch`, `ess_requiem`, `gtbcs_geomancy_plus`, `iss_magicfromtheeast`, `monsterspellbooks`, and `tunes_n_tomes`.
- **Active optional integrations:** `aces_spell_utils` (6 affixes, 2 gems), `hazentouvelib` (6 affixes, 2 gems), `hazennstuff` (3 spell trigger affixes), and `twilightforest` (1 extra gem bonus on `apotheosis:twilight/queen`).
- **Pack overrides and configs:** No KubeJS scripts, global datapacks, FTB Quests, or pack configs reference `irons_apothic` directly, and the mod registers no config file of its own. Runtime `apothic_category_compat-common.toml` has `affix_blacklist = []`, so none of its affixes are blacklisted. `apotheosis_balance/attributes.cfg` contains entries for Iron's Spells and Ace's Spell Utils attributes.
- **Gem availability:** All 14 active gems use `min_purity: "cracked"`, `unique: false`, `weight: 100`, `quality: 0.1`, and enter Apotheosis's standard gem drop pool. No pack recipes create or consume them.
- **Assets:** All 24 gem models under `assets/apotheosis/models/item/gems/` have matching textures inside the jar (0 missing textures, 27 PNGs total).

### Problems found

No pack-breaking bugs were found in `irons_apothic` itself or its pack interactions. Every active affix, gem, and extra gem bonus resolves against installed mods (`irons_spellbooks`, `apotheosis`, `apothic_attributes`, `apothic_enchanting`, `aces_spell_utils`, `hazentouvelib`, `hazennstuff`, `twilightforest`). Two minor upstream packaging/data quirks are worth noting: `irons_apothic.mixins.json` references `irons_apothic.refmap.json`, which is not bundled in the jar (Prism `latest.log` emits a benign mixin refmap warning at startup), and `irons_apothic:armor/spell/flamedash` casts `irons_spellbooks:burning_dash` yet is gated on `neoforge:mod_loaded` for absent `aero_additions`, leaving it disabled in this pack.

## Technical behaviour

- **Slots and loot categories:** `SlotGroups` registers `irons_apothic:spellbook` as a `CurioEquipmentSlot("spellbook")` in both `ENTITY_EQUIPMENT_SLOT` and `ENTITY_SLOT_GROUP`. `LootCategories` registers `irons_apothic:spellbook` (matches `item instanceof SpellBook`, slot group `irons_apothic:spellbook`, priority `900`) and `irons_apothic:staff` (matches `item instanceof CastingItem`, slot group `MAINHAND`, priority `900`).
- **Custom codecs registered in `IronsApothic.registerCodecs()`:** Affix codecs `irons_apothic:attribute` (`SchoolAttributeAffix`), `irons_apothic:spell_effect` (`SpellEffectAffix`), `irons_apothic:magic_telepathic` (`MagicTelepathicAffix`), `irons_apothic:spell_level` (`SpellLevelAffix`), `irons_apothic:spell_trigger` (`SpellTriggerAffix`), `irons_apothic:imbued_spell_trigger` (`ImbuedSpellTriggerAffix`), and `irons_apothic:mana_cost` (`ManaCostAffix`), plus loot rule `irons_apothic:school_select` (`SchoolSelectLootRule`).
- **School matching (`GearSchools` + `SchoolFilteredAffix`):** Collects attributes from `DataComponents.ATTRIBUTE_MODIFIERS`, `ICurioItem.getAttributeModifiers`, and `UpgradeData` upgrade orbs. Resolves schools from `*_spell_power` attribute IDs and `SchoolType.powerAttribute` (via `SchoolTypeAccessor`), ignoring `minecraft:generic.attack_damage` on non-spellbooks.
- **Event handling (`AffixEventHandler`):**
  - `LivingDropsEvent` (`LOWEST`): teleports drops with `0` pickup delay to the caster if the projectile's source weapon or attacker's mainhand item enables telepathy (`MagicTelepathicAffix`, staves at Epic+).
  - `SpellDamageEvent` / `SpellHealEvent`: scans all equipment slots and all non-empty [Curios](curios.md) slots for `SpellEffectAffix`, `SpellTriggerAffix`, and `ImbuedSpellTriggerAffix`.
  - `ChangeManaEvent`: sums `ManaCostAffix` reductions across equipped and Curios slots for the cast spell's school, capped at `90%` (`0.9F`).
  - `ModifySpellLevelEvent`: sums `SpellLevelAffix` bonuses across equipped and Curios slots for the cast spell's school.
- **Spell casting helpers:** `SpellCastUtil` prevents recursive affix triggers via `RESOLVING` and `castingForAffix`, checks active recasts before enforcing `AbilityCooldowns`, supports `FAIL` / `CANCEL` / `FORCE_COMPLETE` interrupt modes (refusing to force-complete `CONTINUOUS` casts), and queues delayed or mid-resolution casts in `PendingSpellCasts` (ticked on `ServerTickEvent.Post`, cleared on `ServerStoppedEvent`). `BientitySpellCastAim` pushes an eye-to-eye look frame during targeted affix casts so projectile/ray spells aim at the target.
- **Mixins (`irons_apothic.mixins.json`, plugin `IronsApothicMixinPlugin` always returns `true`):**
  - Common: `AbstractSpellMixin` (tracks affix casts in `castSpell`/`onServerCastComplete` and swaps finish packet to suppress animation when disabled), `EnchantmentHelperMixin` (runs `doPostAttack` on all non-empty Curios affixes with `invulnerableTime` temporarily zeroed and restored), `EntityMixin` (returns `BientitySpellCastAim` vectors/angles for the active caster), `SchoolTypeAccessor` (exposes `powerAttribute`).
  - Client: `AnimationHelperMixin` (cancels start/cancel player animation while `CastAnimationSuppression` is active), `CastBarOverlayMixin` (treats `INSTANT` casts with duration > 0 as `LONG` so a cast bar renders), `ClientMagicDataMixin` (clears `CastSlowdownSuppression` on `setClientCastState`), `ClientPlayerEventsMixin` (skips casting slowdown while `CastSlowdownSuppression` is active).
- **Networking (`IronsApothicPayloads`, protocol version `1`):** Three S2C payloads: `CastStartedWithoutAnimationPacket`, `CastFinishedWithoutAnimationPacket`, and `CastWithoutSlowdownPacket`.
- **Commands (`IronsApothicCommands`, permission level 2):** `/irons_apothic spells list` (logs spells grouped by school), `/irons_apothic spells dump` (writes `config/irons_apothic/spells.json`), and `/irons_apothic schools list` (prints registered schools to chat).

## Integrations

- [Apotheosis](apotheosis.md) (required `>=8.6.0`), [Apothic Attributes](apothic-attributes.md), and [Apothic Enchanting](apothic-enchanting.md) — core affix, gem, loot category, cooldown, attribute, and enchantment hooks.
- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (required) — spell registry, schools, `SpellBook` / `CastingItem`, `ISpellContainer`, `UpgradeData`, cast events, and mixins.
- [Curios](curios.md) — `spellbook` curio slot group plus scanning all non-empty Curios slots for spell triggers, mana cost reduction, spell level bonuses, and melee `doPostAttack` affixes.
- [Ace's Spell Utils](aces-spell-utils.md) — activates Hydro and Technomancy school affixes (6), 2 gems (`lithographic_moissanite`, `sirens_aquamarine`), and `mana_steal` bonus.
- [Hazen's Touvelib](hazentouvelib.md) — activates Radiance and Shadow school affixes (6) and 2 gems (`mycotoxin_crystal`, `umbral_obsidian`).
- [Hazen 'n Stuff](hazen-n-stuff.md) — activates 3 spell trigger affixes (`energy_burst`, `nights_edge_strike`, `ice_arrow`).
- [The Twilight Forest](the-twilight-forest.md) — activates `irons_apothic:extra_gem_bonuses/twilight/queen` on `apotheosis:twilight/queen` (1 file).

## Needs a runtime test

- Client-side mixins (`AnimationHelperMixin`, `CastBarOverlayMixin`, `ClientMagicDataMixin`, `ClientPlayerEventsMixin`) are not exercised by headless server smoke tests.
- Verify `CurioEquipmentSlot("spellbook")` displays and stacks properly with Curios spellbooks, and that `EnchantmentHelperMixin` does not double-trigger unrelated Curios damage hooks.
- Confirm `irons_apothic:imbued/shield_block` falls back to mainhand spell slot 0 cleanly when blocking with an un-imbued shield.

## Evidence

- Packwiz manifest: `pack/mods/apotheosis-x-irons-spellbooks-compat.pw.toml` (`irons_apothic-2.2.9.jar`, `sha1:83e33ba5b4af5c475fde71d1a701c626f70e765b`, side `both`, CurseForge project `1244863` / file `10347842`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `irons_apothic.mixins.json`, `META-INF/MANIFEST.MF` inside `.cache/mod-files/83e33ba5b4af5c475fde71d1a701c626f70e765b` (372 entries; 0 missing gem textures across 24 models and 27 PNGs).
- Decompiled source: all 37 Java files inspected under `.cache/mod-reference/src/apotheosis-x-irons-spellbooks-compat/main/dev/muon/irons_apothic/`.
- Data and lang: `data/irons_apothic/{affixes,gems,extra_gem_bonuses,rarity_override}/` (137 affixes, 24 gems, 15 extra gem bonuses, 2 rarity overrides), `docs/mods/reference/data/apotheosis-x-irons-spellbooks-compat.tsv` (161 IDs), and `.cache/mod-reference/kit/lang/apotheosis-x-irons-spellbooks-compat.json` (370 keys).
- Cross-checks against installed jars in Prism `mods/`: verified `[[mods]]` IDs for all 12 `neoforge:mod_loaded` targets, `Apotheosis-1.21.1-8.9.1.jar` (`GemClass` string syntax and all 15 target gems), `ApothicEnchanting` / `ApothicAttributes`, `irons_spellbooks`, `aces_spell_utils-1.2.7.5-1.21.1.jar`, `hazentouvelib-1.0.14.jar`, and `hazennstuff-1.4.0.14.jar`.
- Pack/config/log checks: `rg` across `pack/kubejs`, `pack/global_packs`, and `pack/config`; `python3 scripts/mod_reference.py show` on `irons_apothic:core/bloody_pearl` and `irons_apothic:telepathic`; `.cache/mod-reference/server-config/{apothic_category_compat-common.toml,apothic_compats-startup.toml,apotheosis_balance/attributes.cfg}`; Prism `logs/latest.log` (lines 390, 1271, 1810, 2648, 11414).
