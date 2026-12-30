+++
path = "mods/cataclysm-spellbosses.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Cataclysm: SpellBosses

Cataclysm: SpellBosses (`cataclysm_spellbosses`, `Cataclysm-SpellBosses-NeoForge-1.21.1-1.20.jar`, `both` sides, All Rights Reserved, author `MasyumaroGames`) bridges [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md) and [lendercataclysm](lendercataclysm.md) with **5** summonable phantom boss entities, **6** spells, **1** stun status effect (`cataclysm_spellbosses:stun`), **5** boss-dropped staves, **4** tiered Health Rings, `abyssal_ingot`, `defense_rune`, and `defense_upgrade_orb`. It registers **24** runtime rows (**1** effect, **5** entities, **12** items, **6** spells; `0` empty-obtain rows).

Required dependencies: `neoforge` `[1,)`, `minecraft` `[1.21.1]`, `irons_spellbooks` `[1.21.1-3.15.0,)`, `cataclysm` `[3.31,)`, `curios` `[9.0,)`. Optional dependency: `dismantle` `[1.10.0,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Distribution note:** Listed in `docs/mods/rules.md:55` as `allowModDistribution = false` (jar sourced from `.cache/mod-files/Cataclysm-SpellBosses-NeoForge-1.21.1-1.20.jar`).
- **Mixins (`cataclysm_spellbosses.mixins.json`, 1 common + 1 client):**
  - `LeviathanMixin` (common, targets `The_Leviathan_Entity`): overrides `canInFluidType` to return `true` for summoned `ISummonedLeviathan` instances.
  - `KeyboardHandlerMixin` (client, targets `KeyboardHandler.keyPress`): cancels **all** key presses except Escape (`key == 256`) while the player has `cataclysm_spellbosses:stun` (`ServerEffectSetup.isStunned`).
- **Generated configs:** `attributefix` writes `additional_attributes/{innate_spell,spell}/cataclysm_spellbosses/*.json` entries for all 6 spells.

## Technical behaviour

- **Boss drop loot & staves:** All 5 staves drop from their corresponding Cataclysm boss (`entities/the_harbinger`, `entities/ignis`, `entities/the_leviathan`, `entities/maledictus`, `entities/scylla`) and carry both Iron's Spellbooks school bonuses and Epic Fight / Poise modifiers.
- **Data footprint:** `10` recipes, `7` Curios configs, `7` loot modifiers, `7` loot tables, `4` dismantling entries, `3` Iron's Spellbooks data files, `74` lang keys (`19` tooltip/description/message/advancement keys).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Summoned phantom boss (5) | `cataclysm_spellbosses:phantom_harbinger` | Reconstituted Harbinger; monster, `390` HP, `9` damage, `12` armor. |
| Summoned phantom boss (5) | `cataclysm_spellbosses:phantom_ignis` | Phantom Ignis; monster, `450` HP, `14` damage, `10` armor. |
| Summoned phantom boss (5) | `cataclysm_spellbosses:phantom_leviathan` | Spirit of the Multidimensional Predator; monster, `400` HP, `15` damage, `10` armor. |
| Summoned phantom boss (5) | `cataclysm_spellbosses:phantom_maledictus` | Cursed Ice Revenant; monster, `420` HP, `13` damage, `10` armor. |
| Summoned phantom boss (5) | `cataclysm_spellbosses:phantom_scylla` | The spirit of the Storm Empress; monster, `390` HP, `18` damage, `12` armor. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effect (1) | `cataclysm_spellbosses:stun` | Flinching; blocks all client key presses except Escape via `KeyboardHandlerMixin`. |
| Spell (6) | `cataclysm_spellbosses:flame_stun` | Flinching of the Flame God (`irons_spellbooks:spells`). |
| Spell (6) | `cataclysm_spellbosses:summon_harbinger` | Summon Harbinger (`irons_spellbooks:spells`). |
| Spell (6) | `cataclysm_spellbosses:summon_ignis` | Descendant of Saturn (`irons_spellbooks:spells`). |
| Spell (6) | `cataclysm_spellbosses:summon_leviathan` | Scion of Proteus (`irons_spellbooks:spells`). |
| Spell (6) | `cataclysm_spellbosses:summon_maledictus` | The Mercy of the Dead Ice King (`irons_spellbooks:spells`). |
| Spell (6) | `cataclysm_spellbosses:summon_scylla` | Descendant of Poseidon (`irons_spellbooks:spells`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Boss staves (5) | `cataclysm_spellbosses:harbinger_staff` | `+6` dmg, `-3` spd, `+15%` lightning/general spell power (loot: `the_harbinger`). |
| Boss staves (5) | `cataclysm_spellbosses:ignis_staff` | `+8` dmg, `-2.8` spd, `+25%` fire spell power, `+200` max mana (loot: `ignis`). |
| Boss staves (5) | `cataclysm_spellbosses:leviathan_staff` | `+5` dmg, `-2.8` spd, `+15%` eldritch spell power, `+0.2` cast-time reduction (loot: `the_leviathan`). |
| Boss staves (5) | `cataclysm_spellbosses:maledictus_staff` | `+6` dmg, `-2.6` spd, `+15%` ice spell power, `+20%` cooldown reduction (loot: `maledictus`). |
| Boss staves (5) | `cataclysm_spellbosses:scylla_staff` | `+7` dmg, `-2.6` spd, `+25%` lightning spell power, `+10%` cast-time reduction (loot: `scylla`). |
| Rings & upgrades (7) | `cataclysm_spellbosses:abyssal_ingot` | Loot from `the_leviathan`; crafts `l_health_ring`. |
| Rings & upgrades (7) | `cataclysm_spellbosses:defense_rune` | Shaped; crafts `defense_upgrade_orb`. |
| Rings & upgrades (7) | `cataclysm_spellbosses:defense_upgrade_orb` | Shaped armor upgrade orb. |
| Rings & upgrades (7) | `cataclysm_spellbosses:health_ring` | Tier 1 HealthRing (shaped). |
| Rings & upgrades (7) | `cataclysm_spellbosses:m_health_ring` | Tier 2 HealthRing (shaped). |
| Rings & upgrades (7) | `cataclysm_spellbosses:l_health_ring` | Tier 3 HealthRing (shaped, uses `abyssal_ingot`). |
| Rings & upgrades (7) | `cataclysm_spellbosses:i_health_ring` | Tier 4 HealthRing (shaped). |

## Integrations

- **Required dependencies:** [lendercataclysm](lendercataclysm.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), [curios](curios.md).

## Needs a runtime test

- Verify `KeyboardHandlerMixin` cleanly releases key locks when `cataclysm_spellbosses:stun` expires (client mixin, not exercised by headless smoke test).

## Evidence

- Jar metadata & data: `Cataclysm-SpellBosses-NeoForge-1.21.1-1.20.jar` (`META-INF/neoforge.mods.toml`, `cataclysm_spellbosses.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/cataclysm-spellbosses/main/com/github/masyu/cataclysm_spellbosses/mixin/` (`KeyboardHandlerMixin.java`, `LeviathanMixin.java`).
- Runtime data: `docs/mods/reference/data/cataclysm-spellbosses.tsv` (24 rows).
