+++
path = "mods/cataclysm-of-chaos.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Cataclysm of Chaos

Cataclysm of Chaos (`cataclysm_of_chaos`, `cataclysm_of_chaos-1.3.1-neoforge-1.21.1.jar`, `both` sides, All Rights Reserved, author `vndtta`, built with MCreator) bridges [born-in-chaos](born-in-chaos.md) and [lendercataclysm](lendercataclysm.md) with unified progression recipes (Dark Metal → Cursium → Ignitium armor, Eyes, Effigy, Incinerator, Bone Reptile armor), cross-structure loot modifiers, shared ore/ingot/boss/tool tags, unified Stun/Bone Fracture effect handling, and the **ubee's Grave** Cherry Grove structure. It registers **2** runtime rows (**1** item + **1** structure; `0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.190,)`, `minecraft` `[1.21.1]`, `cataclysm` `[3.33,)`, `born_in_chaos_v1` `[1.7,)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Distribution note:** Listed in `docs/mods/rules.md:55` as `allowModDistribution = false` (jar sourced from `.cache/mod-files/cataclysm_of_chaos-1.3.1-neoforge-1.21.1.jar`).
- **Default config (`.cache/mod-reference/server-config/cataclysm_of_chaos-common.toml`, no pack override — all `true`):**
  - `[recipes]`: `eyes = true`, `armour_upgrades = true`, `effigy_and_incinerator = true`, `bone_reptile_armour = true`.
  - `[loot]`: `born_in_chaos_loot_in_cataclysm = true`, `cataclysm_loot_in_born_in_chaos = true`.
  - `[world]`: `ubees_grave = true`.
  - `[effects]`: `shared_stun_and_bone_fracture = true`.
- **Cristel Lib:** Generates `cristellib/cataclysm_of_chaos/structure_{toggle,placement}_config.json5` defaults.

## Technical behaviour

- **Cross-mod recipe overrides:** `24` recipe overrides under `data/cataclysm/recipe/` and `2` under `data/born_in_chaos_v1/recipe/`, gated by `ConfigCondition` / `OriginalRecipesPack` so disabling a config toggle restores the original recipe.
- **Shared tags & loot modifiers:** `37` `c:` item tags, `13` `c:` block tags, `2` `c:` entity_type tags, `12` loot modifiers (cross-pollinating Dark Upgrade, Seed of Chaos, and Cataclysm metals/treasures).
- **Effects (`SharedEffects`):** Links Born in Chaos and Cataclysm Stun/Bone Fracture effects (Unbreakable Skull blocks Born in Chaos Stun; Stone Persistence clears Cataclysm Stun; Regeneration cures Cataclysm Bone Fracture).
- **Data footprint:** `26` advancements, `9` loot tables, `4` worldgen structure entries, `2` `.nbt` structures, `126` lang keys (`66` tooltip/description/message/advancement keys).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Surface structure (1) | `cataclysm_of_chaos:grave_ubee` | `minecraft:jigsaw`, `surface_structures`, spacing `180/20`; spawns in `minecraft:cherry_grove`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Memorial block (1) | `cataclysm_of_chaos:tombstone_ubee` | Tombstone: ubee (mined from `grave_ubee`). |

## Integrations

- **Required dependencies:** [born-in-chaos](born-in-chaos.md) and [lendercataclysm](lendercataclysm.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `cataclysm_of_chaos-1.3.1-neoforge-1.21.1.jar` (`META-INF/neoforge.mods.toml`, `data/cataclysm/recipe/`, `data/born_in_chaos_v1/recipe/`, `data/cataclysm_of_chaos/loot_modifiers/`).
- Config defaults: `.cache/mod-reference/server-config/cataclysm_of_chaos-common.toml`.
- Runtime data: `docs/mods/reference/data/cataclysm-of-chaos.tsv` (2 rows).
