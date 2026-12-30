+++
path = "mods/epic-villages.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Epic Structures: Villages

Epic Structures: Villages (`mr_epic_structuresvillages`, `Epic-Villages-2.0.1.jar`, `both` sides) is a pure datapack mod (0 Java classes, 0 mixins) that replaces vanilla Minecraft's five village variants (`desert`, `plains`, `savanna`, `snowy`, `taiga`) with medieval town/city `.nbt` templates and overrides the `minecraft:villages` structure set. Because it only modifies vanilla `minecraft:` resources, it produces no `epic-villages.tsv`.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses jar defaults plus pack-wide Structurify spacing (`2.0x`).
- **Cristel Lib config (`.cache/mod-reference/server-config/cristellib/mr_epic_structuresvillages/`):** All 5 vanilla villages (`village_desert`, `village_plains`, `village_savanna`, `village_snowy`, `village_taiga`) enabled. `structure_placement_config.json5` mirrors the jar's `villages` placement: `spacing: 70, separation: 30, salt: 495678222`.
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles runtime village spacing/separation to `140/60`.

### Problems found

- **Direct vanilla village overrides:** Replaces `data/minecraft/worldgen/structure_set/villages.json` and `249` vanilla village `.nbt` files under `data/minecraft/structure/village/{desert,plains,savanna,snowy,taiga}/`. Can conflict with other village-overhaul mods or change village layout/spacing unexpectedly.
- **Misplaced biome tags:** Ships `data/minecraft/tags/worldgen/biome/village_{plains,snowy,taiga}.json` (missing vanilla's `has_structure/` subdirectory; 0 `has_structure` files exist in the jar) and includes legacy `#forge:*` tags alongside `#c:*`.
- **Duplicate multi-version folders:** Ships both singular and legacy plural trees (`data/minecraft/structure/` ×249 + `structures/` ×249; `loot_table/` ×6 + `loot_tables/` ×6). Only the singular paths load on 1.21.1.
- **Doc drift:** `docs/mods/worldgen.md:44` still lists `epic-structures-villages-2.0.0.jar`, whereas `Epic-Villages-2.0.1.jar` is installed.

## Technical behaviour

- **Mixins / code:** Pure datapack jar (0 `.class` files, 0 mixins, 0 lang keys).
- **Vanilla `data/minecraft/` overrides:**
  - `worldgen/structure_set/villages.json`: `spacing: 70, separation: 30, salt: 495678222`, equal weight `1` for all 5 vanilla village structures (`village_plains`, `village_desert`, `village_savanna`, `village_snowy`, `village_taiga`).
  - `structure/village/{desert,plains,savanna,snowy,taiga}/`: `249` `.nbt` template files (no `template_pool` overrides).
  - `loot_table/chests/{dye,mineral,random,stone,trash,wood}.json`: 6 chest loot tables under the `minecraft` namespace.

## Integrations

- **Sibling Epic Structures mods:** [epic-structures-dungeons](epic-structures-dungeons.md), [epic-structures-igloo](epic-structures-igloo.md), [epic-structures-jungle-temples](epic-structures-jungle-temples.md), [epic-structures-witch-huts](epic-structures-witch-huts.md).
- **Worldgen & village injectors:** [cristel-lib](cristel-lib.md), [structurify](structurify.md), [vics-point-blank](vics-point-blank.md) (adds `arms_dealer_barn` to village pools).

## Needs a runtime test

- Confirm modded village house injectors (e.g. Point Blank's `arms_dealer_barn`, villager workstations) still generate and connect cleanly inside the replaced village layouts.
- Verify village spacing (`140/60` post-Structurify) leaves towns reasonably discoverable.

## Evidence

- Jar data: `Epic-Villages-2.0.1.jar` (0 classes, 0 mixins, `data/minecraft/worldgen/structure_set/villages.json`, 249 `data/minecraft/structure/village/**/*.nbt`, 6 `data/minecraft/loot_table/chests/*.json`, 3 `data/minecraft/tags/worldgen/biome/village_*.json`, duplicate plural `structures/` and `loot_tables/` trees).
- Configs: `.cache/mod-reference/server-config/cristellib/mr_epic_structuresvillages/structure_{placement,toggle}_config.json5`, `pack/config/structurify.json`.
- Existing docs: `docs/mods/worldgen.md:44`.
