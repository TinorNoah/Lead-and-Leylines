+++
path = "mods/gunsmith-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# GunsmithLib

GunsmithLib (`gunsmithlib`, `gunsmithlib-neoforge-1.21.1-tacz1.2.0_hotfix-7.3.0.jar`, `both` sides, `GPL-3.0`, author(s) `ChloePrime`) is ChloePrime's shared TaCZ extension library adding gun attributes, effects, entities, and items (`7` TSV rows, `731` jar entries, `17` data, `38` assets).

## In this pack

- **Build:** `gunsmithlib-neoforge-1.21.1-tacz1.2.0_hotfix-7.3.0.jar` (`sha1:0919880f38bd82c15954dbbb455fd7cdc453d961`, CurseForge `1264058` / file `10476254`, `side = "both"`, `pack/mods/gunsmith-lib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "gunsmithlib"`, `version = "7.3.0"`, `displayName = "GunsmithLib"`.
- **Declared non-loader dependencies:** `tacz` (required, `[1.2.0,)`), `aaa_particles` (optional, `[2.1,)`).
- **Mixins:** `gunsmithlib.mixins.json` (`45` common / `28` client / `0` server).
- **Runtime config:** `config/gunsmithlib-common.toml`, `config/gunsmithlib-startup.toml`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| 3D Area Effect Cloud | `gunsmithlib:area_effect_cloud_3d` | misc |
| entity.gunsmithlib.magic_laser | `gunsmithlib:magic_laser` | misc |
| entity.gunsmithlib.rangefinder_marker | `gunsmithlib:rangefinder_marker` | misc |

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Crossfire | `gunsmithlib:crossfire` | Registered in pack data. |

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| item.gunsmithlib.durability_enchant_probe_1211 | `gunsmithlib:durability_enchant_probe_1211` | Registered in pack data. |
| Giga Shell Block | `gunsmithlib:giga_ammo_block` | Obtain: recipe crafting_shaped×1 [gunsmithlib:giga_ammo_block]; mined gunsmithlib:giga_ammo_block; Used in: 1: gunsmithlib:minecraft_copper_ingot_from_giga_ammo_block |
| Gun Metal Block | `gunsmithlib:gun_steel_block` | Obtain: recipe crafting_shaped×1 [gunsmithlib:gun_steel_block]; mined gunsmithlib:gun_steel_block; Used in: 1: gunsmithlib:minecraft_iron_ingot_from_gun_steel_block |

## Integrations

- **Requires:** TaCZ (`[1.2.0,)`). Required by [Destiny X TACZ](destiny-x-tacz.md).

## Evidence

- `pack/mods/gunsmith-lib.pw.toml` (`gunsmithlib-neoforge-1.21.1-tacz1.2.0_hotfix-7.3.0.jar`, sha1 `0919880f38bd82c15954dbbb455fd7cdc453d961`, CurseForge `1264058` / file `10476254`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/gunsmith-lib.tsv` (`7` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/gunsmithlib-common.toml`, `config/gunsmithlib-startup.toml`.
