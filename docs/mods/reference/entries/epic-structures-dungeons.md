+++
path = "mods/epic-structures-dungeons.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Epic Structures: Dungeons

Epic Structures: Dungeons (`mr_epic_structuresdungeons`, `epic-structures-dungeons-1.2.9-1.20-26.2.jar`, `both` sides) is a pure datapack mod (0 Java classes, 0 mixins) adding 12 tiered dungeons and surface marker obelisks across plains, desert, and snowy biomes. Because all Epic Structures mods share the `epic` namespace, `epic-structures-dungeons.tsv` lists 18 IDs total (12 from this jar + 6 from sibling Epic Structures mods).

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults plus pack-wide Structurify spacing (`2.0x`).
- **Cristel Lib config (`.cache/mod-reference/server-config/cristellib/mr_epic_structuresdungeons/`):** All 12 jar-owned structures enabled in `structure_toggle_config.json5`. Pre-Structurify placements:
  - `large_dungeons`: `spacing: 61, separation: 60`, `salt: 3456745` (`122/120` runtime).
  - `large_dungeons_obelisks`: `spacing: 61, separation: 60`, `salt: 3456745` (`122/120` runtime — shares salt `3456745` so surface obelisks mark underground large dungeons).
  - `medium_dungeons`: `spacing: 45, separation: 31`, `salt: 3456` (`90/62` runtime).
  - `small_dungeons`: `spacing: 31, separation: 4`, `salt: 987` (`62/8` runtime).
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles all runtime spacings/separations.

### Problems found

- **Duplicate multi-version datapack folders:** Ships both singular and legacy plural folders (`epic/structure/` ×146 + `epic/structures/` ×145; `epic/loot_table/` ×19 + `epic/loot_tables/` ×19), inflating jar size. Only the singular paths load on 1.21.1.
- **Shared `epic` namespace:** All Epic Structures mods share one namespace, mixing their IDs inside `epic-structures-dungeons.tsv`.

## Technical behaviour

- **Mixins / code:** Pure datapack jar (0 `.class` files, 0 mixins, 0 lang keys, 0 `data/minecraft/` overrides).
- **Structure sets in jar (4):** `epic:large_dungeons`, `epic:large_dungeons_obelisks`, `epic:medium_dungeons`, `epic:small_dungeons`.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Large dungeons (3) | `epic:{large_dungeon,large_ice_dungeon,large_sand_dungeon}` | Owned by this jar. `large_dungeons` (`61/60` → `122/120` runtime). `large_dungeon` (`21` forest/plains biomes, underground), `large_ice_dungeon` (`36` cold biomes, underground), `large_sand_dungeon` (`14` desert biomes, surface). |
| Large dungeon obelisks (3) | `epic:{ice_obelisk,plains_obelisk,sand_obelisk}` | Owned by this jar. `large_dungeons_obelisks` (`61/60` → `122/120` runtime, same salt `3456745` as `large_dungeons`). Surface markers. |
| Medium dungeons (3) | `epic:{medium_ice_dungeon,medium_plains_dungeon,medium_sand_dungeon}` | Owned by this jar. `medium_dungeons` (`45/31` → `90/62` runtime). |
| Small dungeons (3) | `epic:{small_ice_dungeon,small_plains_dungeon,small_sand_dungeon}` | Owned by this jar. `small_dungeons` (`31/4` → `62/8` runtime). All underground. |
| Sibling-owned in shared namespace (6) | `epic:{epic_temple,epic_temple_large,epic_temple_ruin,large_igloo,small_igloo,witch_hut}` | Appear in `epic-structures-dungeons.tsv` due to shared `epic` namespace; shipped by `epic-structures-jungle-temples`, `epic-structures-igloo`, and `epic-structures-witch-huts`. |

## Integrations

- **Sibling Epic Structures mods:** [epic-structures-igloo](epic-structures-igloo.md), [epic-structures-jungle-temples](epic-structures-jungle-temples.md), [epic-structures-witch-huts](epic-structures-witch-huts.md), [epic-villages](epic-villages.md).
- **Worldgen & loot:** [cristel-lib](cristel-lib.md), [structurify](structurify.md), [loot-integrations-ati-structures-epic-structures](loot-integrations-ati-structures-epic-structures.md).

## Needs a runtime test

- Confirm `large_dungeons_obelisks` align above `large_dungeons` underground after Structurify `2.0x` scaling (`122/120`, salt `3456745`).

## Evidence

- Jar data: `epic-structures-dungeons-1.2.9-1.20-26.2.jar` (0 classes, 0 mixins, 12 `epic/worldgen/structure/*.json`, 4 `epic/worldgen/structure_set/*.json`, duplicate `structure/`/`structures/` and `loot_table/`/`loot_tables/` trees).
- Configs: `.cache/mod-reference/server-config/cristellib/mr_epic_structuresdungeons/structure_{placement,toggle}_config.json5`, `pack/config/structurify.json`.
- Runtime data: `docs/mods/reference/data/epic-structures-dungeons.tsv` (18 rows).
