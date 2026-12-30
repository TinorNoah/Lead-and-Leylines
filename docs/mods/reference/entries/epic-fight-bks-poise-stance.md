+++
path = "mods/epic-fight-bks-poise-stance.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data", "config"]
checked = 2026-12-29
gaps = []
+++

# Epic Fight: BK's Poise & Stance

Epic Fight: BK's Poise & Stance (`epicfight_poise`, `epicfight_poise-6.1.0-neoforge.jar`, `both` sides, MIT license, author `madmaxim`) adds separate Poise (all living entities) and Stance (humanoid enemies) stagger meters to Epic Fight, along with equip-load/roll mechanics and the Bull-Goat Ring (`2` effects, `1` item, `1` skill in the TSV).

## In this pack

- **Build:** `epicfight_poise-6.1.0-neoforge.jar` (`side = "both"`, `pack/mods/epic-fight-bks-poise-stance.pw.toml`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime configs:** `epicfight_poise-common.toml` (`[config]` `update_mode = "ON_UPDATE"`, `config_version = 5`, `stamina_defaults_revision = 1`; `[natural_poise]` default `70` with mob overrides `minecraft:iron_golem=200`, `ravager=180`, `hoglin=100`, `zoglin=100`, `wither=400`, `ender_dragon=500`, `piglin_brute=60`, `warden=400`, `elder_guardian=150`) plus `8` attribute cap files under `config/attributefix/epicfight_poise/` (`poise`, `poise_damage`, `max_stance`, `stance_damage`, `guard_effectiveness`, `guard_boost`, `guard_recovery`, `stamina_guard_damage`).

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Hyper Armor | `epicfight_poise:hyper_armor` | Status effect (poise hyper-armor state) |
| Too Heavy Gear | `epicfight_poise:too_heavy_gear` | Status effect (heavy-armor equip-load penalty) |
| Light Roll | `epicfight_poise:light_roll` | Epic Fight skill (`registry epicfight:skill`) |

## Items and gear

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Bull-Goat Ring | `epicfight_poise:poise_ring` | No recipe, loot table, or trade in jar or final runtime data (creative tab only; registers Curios ring modifier via `CuriosCompat.java`) |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1,1.22)`, `epicfight` `[21.17,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)). Optional (`AFTER`): `epicfightx`, `curios` `[9.5,)` ([curios](curios.md)), `combat_evolution`, `parcool` ([parcool](parcool.md)), `invincible`. No access transformer and no nested JarJar libraries.
- **Mixins (`epicfight_poise.mixins.json`, `JAVA_21`, `plugin = PoiseMixinPlugin`, `defaultRequire = 0`):** `27` common + `11` client (`38` total), covering stagger/poise/stance, guard/parry, rolls, drinking, trail particles, and optional compat (`ParCool4ProviderMixin`, `SimplyBleedPassiveMixin`).
- **Data footprint:** `18` `epicfight/skill_parameters`, `6` `epicfight/capabilities`, `1` `epicfight_poise/skill_parameters`, `4` item tags, `2` entity type tags, and `2` Curios slot/entity files (`data/curios/tags/item/`, `data/epicfight_poise/curios/`).

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).
- **Optional compat:** [curios](curios.md) (Bull-Goat Ring modifier) and [parcool](parcool.md) (`ParCool4ProviderMixin`).

## Needs a runtime test

- Confirm whether `epicfight_poise:poise_ring` (Bull-Goat Ring) is intentionally creative/quest-only or missing a survival recipe/loot source.

## Evidence

- `pack/mods/epic-fight-bks-poise-stance.pw.toml` (`epicfight_poise-6.1.0-neoforge.jar`, sha1 `4b16ef5bd4d7539013e46b7ecf79f6b4c5f9a73c`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `epicfight_poise.mixins.json`, decompiled `CuriosCompat.java` and `ModItems.java`.
- Runtime configs: `epicfight_poise-common.toml` and `attributefix/epicfight_poise/*.json`.
- Runtime inventory: `docs/mods/reference/data/epic-fight-bks-poise-stance.tsv` (`2` effects, `1` item, `1` skill; `1` empty-obtain item).
