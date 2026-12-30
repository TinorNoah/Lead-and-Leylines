+++
path = "mods/cataclysms-rise.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Cataclysm's Rise

Cataclysm's Rise (`cataclysm_rise`, `cataclysm_rise-1.1.3.jar`, `both` sides, All Rights Reserved, author `cyber_rat`) adds **5** craftable locator Eyes that point to [bossesrise](bossesrise.md) (`block_factorys_bosses`) boss structures in the style of [lendercataclysm](lendercataclysm.md). It registers **5** runtime items (`0` empty-obtain rows).

Required dependencies declared in `META-INF/neoforge.mods.toml`: `neoforge` `[21.1,)`, `minecraft` `[1.21.1,1.22)`. Note it does **not** declare dependencies on `cataclysm` or `block_factorys_bosses` even though its structure tags target `block_factorys_bosses` structures exclusively. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No configs or mixins:** Zero config files and zero mixins.

## Technical behaviour

- **Structure locator tags (`data/cataclysm_rise/tags/worldgen/structure/`):**
  - `dragon_eye_located`: `block_factorys_bosses:dragon_tower`.
  - `knight_eye_located`: `block_factorys_bosses:underworld_arena`.
  - `kraken_eye_located`: `block_factorys_bosses:kraken_ship`.
  - `sandworm_eye_located`: `block_factorys_bosses:sandworm_nest`.
  - `yeti_eye_located`: `block_factorys_bosses:yeti_hideout`.
- **Recipes:** All 5 use vanilla ingredients + `minecraft:ender_eye` (`crafting_shaped`).
- **Lang:** 6 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Boss locator Eye (5) | `cataclysm_rise:dragon_eye` | Locates `block_factorys_bosses:dragon_tower` (`crafting_shaped`: ender eye, bone, charcoal). |
| Boss locator Eye (5) | `cataclysm_rise:knight_eye` | Locates `block_factorys_bosses:underworld_arena` (`crafting_shaped`: ender eye, bone, soul sand, soul lantern, warped fungus, iron). |
| Boss locator Eye (5) | `cataclysm_rise:kraken_eye` | Locates `block_factorys_bosses:kraken_ship` (`crafting_shaped`: ender eye, kelp, seagrass, cod, salmon, gunpowder, gold nugget). |
| Boss locator Eye (5) | `cataclysm_rise:sandworm_eye` | Locates `block_factorys_bosses:sandworm_nest` (`crafting_shaped`: ender eye, bone, sand). |
| Boss locator Eye (5) | `cataclysm_rise:yeti_eye` | Locates `block_factorys_bosses:yeti_hideout` (`crafting_shaped`: ender eye, packed ice, ice). |

## Integrations

- **Target mod (undeclared):** [bossesrise](bossesrise.md) (`block_factorys_bosses`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `cataclysm_rise-1.1.3.jar` (`META-INF/neoforge.mods.toml`, `data/cataclysm_rise/recipe/`, `data/cataclysm_rise/tags/worldgen/structure/`).
- Runtime data: `docs/mods/reference/data/cataclysms-rise.tsv` (5 rows).
