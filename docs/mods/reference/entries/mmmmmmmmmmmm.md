+++
path = "mods/mmmmmmmmmmmm.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-29
gaps = []
+++

# MmmMmmMmmMmm (Target Dummy)

MmmMmmMmmMmm (`dummmmmmy`, `dummmmmmy-1.21-2.1.2-neoforge.jar`, `both` sides, Supplementaries Team License v.1.5, authors `Mehvahdjukaar, Bonusboni, Gooigipunch, Plantkillable`) adds a placeable target dummy with armor slots, live DPS/damage numbers, scarecrow behavior (with a pumpkin), and boss-bar mode (with a banner).

## In this pack

- **Build:** `dummmmmmy-1.21-2.1.2-neoforge.jar` (`side = "both"`, `pack/mods/mmmmmmmmmmmm.pw.toml`).
- **Existing docs:** Matches `docs/mods/deferred.md:154` (confirms installed).
- **Pack overrides:** No config overrides under `pack/config/`. `pack/global_packs/required_resources/lead-leylines-item-atlas-fixes/assets/dummmmmmy/` overrides `models/item/target_dummy.json` and `textures/item/target_stand.png` to fix its item-atlas sprite.
- **Runtime configs:** `dummmmmmy-common.toml` (`[scarecrow]` `enabled = true`, `scare_radius = 12`; `[general]` `DPS_mode = "DYNAMIC"`, `disable_equipment_damage = true`, `xp_per_damage_on_hit = 0.0`, `dummy_decoy = false`; `[boss_mode]` `health = 200`, `health_bar_color = "YELLOW"`; `[mobs_damage_numbers]` `damage_mode = "NONE"`, `healing_mode = "NONE"`) and client `dummmmmmy-client.toml` (`animation_intensity = 0.75`, `texture = "DEFAULT"`, `hay_particles = true`, `damage_numbers.enabled = true`, `show_hearths = false`, `full_bright = true`, `crit_mode = "COLOR_AND_MULTIPLIER"`, `16` damage-type color entries).

## Creatures and NPCs

| Name | ID | Notes |
| --- | --- | --- |
| Target Dummy | `dummmmmmy:target_dummy` | misc, health 200; accepts armor, banner (boss mode), or pumpkin (scarecrow mode) |

## Items and gear

| Name | ID | Obtain |
| --- | --- | --- |
| Target Dummy | `dummmmmmy:target_dummy` | recipe `crafting_shaped×1` [`dummmmmmy:dummy_crafting`] |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `*`, `minecraft` `[1.21.1]`, and `moonlight` `[1.21-3.2.3,)` ([selene](selene.md)). Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`JAVA_21`, `defaultRequire = 1`):**
  - `dummmmmmy-common.mixins.json`: `6` common (`ArmorStandFIxMixin`, `EnchantmentMixin`, `LivingEntityMixin`, `PlayerMixin`, `SwordItemMixin`, `ToolItemMixin`), `0` client, `0` server.
  - `dummmmmmy.mixins.json`: empty (`0` mixins).
- **Legacy datapack folder:** Ships `data/dummmmmmy/advancements/` (1.20.x path) alongside active 1.21.1 `data/dummmmmmy/recipe/`.

## Integrations

- **Required dependency:** [selene](selene.md) (Moonlight Lib).

## Evidence

- `pack/mods/mmmmmmmmmmmm.pw.toml` (`dummmmmmy-1.21-2.1.2-neoforge.jar`, sha1 `87fb529cbb220a33fedf45a4a6f2269b8e00fffe`, `side = "both"`).
- `pack/global_packs/required_resources/lead-leylines-item-atlas-fixes/assets/dummmmmmy/{models/item/target_dummy.json,textures/item/target_stand.png}`.
- `META-INF/neoforge.mods.toml`, `dummmmmmy-common.mixins.json`, `dummmmmmy.mixins.json`, `META-INF/accesstransformer.cfg`.
- Runtime configs: `dummmmmmy-common.toml` and client `dummmmmmy-client.toml`.
- Runtime inventory: `docs/mods/reference/data/mmmmmmmmmmmm.tsv` (`1` entity, `1` item).
- `docs/mods/deferred.md:154`.
