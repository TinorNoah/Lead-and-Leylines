+++
path = "mods/apex-arcana-irons-spells-n-spellbooks-addon.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Apex Arcana — Iron's Spells 'n Spellbooks Addon

Apex Arcana (`grandsigil`, `grandsigil-1.21.1-neoforge-1.6.2.jar`, `both` sides) is an Iron's Spells 'n Spellbooks addon adding 18 landscape-scale ultimate spells (domains, fields, and grand summons/strikes), 2 hold/bind effects (`bound`, `transfixed`), and 26 spell effect/domain helper entities. It registers 46 TSV IDs: 2 mob effects, 26 `entity-other` helpers, and 18 spells (`0` items).

Required dependency: `irons_spellbooks`.

## In this pack

- **No pack overrides or KubeJS scripts:** Runs with default config.
- **Common config (`.cache/mod-reference/server-config/grandsigil-common.toml`):**
  - `general.damageMultiplier = 1.0`, `general.maxTargets = 64`, `general.onePerBook = true`.
  - `sigil.chargeSeconds = 7`, `sigil.binds = true`, `sigil.scorchesGround = false`.
  - `gaze.holds = true`, `coffin.holds = true`, `fields.pave = true`.
- **AttributeFix defaults:** Registers innate spell attribute JSONs under `.cache/mod-reference/server-config/attributefix/additional_attributes/innate_spell/grandsigil/`.

### Problems found

- **Terrain-paving domains active:** `fields.pave = true` lets `FieldEntity` domains (`LIFE_TICKS = 1200`, `SPREAD_TICKS = 60`, `FADE_TICKS = 60`, `CEILING = 400`) temporarily replace ground blocks inside the domain radius; `GsConfig.java` enables paving by default. As noted in `docs/mods/content.md:82`, world-scale ultimates have not yet been balance- or claim-checked in game.

## Technical behaviour

- **Mixin (`grandsigil.mixins.json`, `JAVA_21`):** 0 common mixins, 1 client mixin (`GameRendererMixin`).
- **No GLMs or custom items:** Ships `51` advancements, `25` damage types, and `1` `data/minecraft/` tag file.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Domain & spell entities (`entity-other`) | `grandsigil:{arena,arsenal,blade,bolt,caldera,coffin,crimson_threads,dimension_cut,five_elements_mountain,full_bloom,garuda,gashadokuro,gate,gaze,geode_heart,grip,ice_age,phoenix,reckoning,sigil,stilled_world,storm_wings,sun,thunder_dragon,tree,worldspine}` | 26 visual/domain/hazard entities backing the 18 ultimate spells. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Black Coffin | `grandsigil:black_coffin` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| The Colosseum | `grandsigil:colosseum` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Crimson Threads | `grandsigil:crimson_threads` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Dimension Cut | `grandsigil:dimension_cut` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Full Bloom | `grandsigil:full_bloom` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Grand Sigil | `grandsigil:grand_sigil` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Gates of Heaven | `grandsigil:heaven_gate` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Ice Age | `grandsigil:ice_age` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Phoenix | `grandsigil:phoenix` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Reckoning | `grandsigil:reckoning` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Skybreak | `grandsigil:skybreak` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| The Stilled World | `grandsigil:stilled_world` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Sunfall | `grandsigil:sunfall` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| The Gaze | `grandsigil:the_gaze` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Thousand Blades | `grandsigil:thousand_blades` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Thunder Dragon | `grandsigil:thunder_dragon` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Grip of the Void | `grandsigil:voidgrip` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| World Tree | `grandsigil:world_tree` | Ultimate spell (see `grandsigil` source / in-game spellbook). |
| Status effects | `grandsigil:{bound,transfixed}` | `bound` and `transfixed` crowd-control effects used by `grand_sigil`, `the_gaze`, and `black_coffin`. |

## Integrations

- **Required dependency:** [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md).

## Needs a runtime test

- Confirm `FieldEntity` restoration cleans up all repaved blocks reliably after chunk unloads or server crashes (`fields.pave = true`) and respects claim protection.
- Balance-check `damageMultiplier = 1.0` and `maxTargets = 64` against pack bosses.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/apex-arcana-irons-spells-n-spellbooks-addon/main/`: `com/grandsigil/config/GsConfig.java:154-162`, `com/grandsigil/entity/FieldEntity.java`.
- Jar metadata: `grandsigil-1.21.1-neoforge-1.6.2.jar` (`grandsigil.mixins.json`).
- Config: `.cache/mod-reference/server-config/grandsigil-common.toml`.
- Runtime data: `docs/mods/reference/data/apex-arcana-irons-spells-n-spellbooks-addon.tsv` (46 rows).
