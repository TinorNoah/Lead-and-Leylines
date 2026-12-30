+++
path = "mods/lr-tactical-1-21-1.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# LesRaisins Tactical Equipments

LesRaisins Tactical Equipments (`lrtactical`, `LesRaisins-Tactical-Equipements-1.21.1-0.4.3.jar`, `both` sides, `GNU GPL 3.0`, author(s) `LesRaisins Studio`) adds tactical throwables, melee/utility equipment, status effects, and enchantments built on TaCZ (`16` TSV rows, `642` jar entries, `47` data, `251` assets).

## In this pack

- **Build:** `LesRaisins-Tactical-Equipements-1.21.1-0.4.3.jar` (`sha1:d4e5b0a5a2d03092cac11dd2b7b3a60dc4f5ddfd`, CurseForge `1432620` / file `8745260`, `side = "both"`, `pack/mods/lr-tactical-1-21-1.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "lrtactical"`, `version = "0.4.3"`, `displayName = "LesRaisins Tactical Equipments"`.
- **Declared non-loader dependencies:** `tacz` (required, `[1.0.4,)`), `playeranimator` (optional, `[2.0.1,)`).
- **Mixins:** `lrtactical.mixins.json` (`4` common / `4` client / `0` server).
- **Runtime config:** `config/lrtactical-common.toml`, `config/lrtactical-server.toml`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| entity.lrtactical.effect_grenade | `lrtactical:effect_grenade` | misc |
| entity.lrtactical.explode_grenade | `lrtactical:explode_grenade` | misc |
| entity.lrtactical.smoke_grenade | `lrtactical:smoke_grenade` | misc |
| entity.lrtactical.sp_effect_cloud | `lrtactical:sp_effect_cloud` | misc |
| entity.lrtactical.sticky_grenade_entity | `lrtactical:sticky_grenade_entity` | misc |
| entity.lrtactical.stun_grenade | `lrtactical:stun_grenade` | misc |

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Blinded | `lrtactical:blinded` | Registered in pack data. |
| Deafened | `lrtactical:deafened` | Registered in pack data. |
| Flammable | `lrtactical:flammable` | Registered in pack data. |
| Backstab | `lrtactical:backstab` | max level 3; Obtain: on #minecraft:enchantable/sharp_weapon |

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| Smithing Table(LRT) | `lrtactical:smith_table` | Registered in pack data. |
| item.lrtactical.consumable | `lrtactical:consumable` | Obtain: recipe tacz:gun_smith_table_crafting×10 [lrtactical:consumable/ai2 (+9)] |
| Detonator | `lrtactical:detonator` | Registered in pack data. |
| Flash Shield | `lrtactical:flash_shield` | durability 450, movement_speed -25% mainhand; Obtain: recipe tacz:gun_smith_table_crafting×1 [lrtactical:flash_shield] |
| item.lrtactical.melee | `lrtactical:melee` | Obtain: recipe tacz:gun_smith_table_crafting×3 [lrtactical:melee/baseball_bat (+2)] |
| item.lrtactical.throwable | `lrtactical:throwable` | Obtain: recipe tacz:gun_smith_table_crafting×5 [lrtactical:throwable/flash_grenade (+4)] |

## Integrations

- **Requires:** TaCZ (`[1.0.4,)`) (optional: Player Animator).

## Evidence

- `pack/mods/lr-tactical-1-21-1.pw.toml` (`LesRaisins-Tactical-Equipements-1.21.1-0.4.3.jar`, sha1 `d4e5b0a5a2d03092cac11dd2b7b3a60dc4f5ddfd`, CurseForge `1432620` / file `8745260`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/lr-tactical-1-21-1.tsv` (`16` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/lrtactical-common.toml`, `config/lrtactical-server.toml`.
