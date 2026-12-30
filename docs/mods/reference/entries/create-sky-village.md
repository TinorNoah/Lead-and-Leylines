+++
path = "mods/create-sky-village.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Create: Sky Village

Create: Sky Village (`create_sky_village`, `create_sky_village-0.0.41-neoforge-1.21.1.jar`, `both` sides) adds two floating Create-themed sky villages across 297 biomes using a custom `create_sky_village:chunk_safe_template_grid` structure type. It registers 2 TSV structures with no custom items, blocks, entities, or mixins.

Required dependencies: none beyond NeoForge/Minecraft (optional Create integration). Bundled JarJar libraries: none.

## In this pack

- **Direct CDN pin (`pack/mods/create-sky-village.pw.toml`):** Pinned to a CurseForge CDN URL (`edge.forgecdn.net/files/10504/897/...`) with no `[update.curseforge]` block (listed under `allowModDistribution = false` in `docs/mods/rules.md:55`).
- **Common config (`.cache/mod-reference/server-config/create_sky_village-common.toml`):** `enableSkyVillage = true`, `enableSkyVillageStructure = true`, `enableHighwindVillageStructure = true`, `useCompactSkyVillage = true`, `skyVillageSpawnChance = 1.0`, `skyVillageSpacing = 80`, `skyVillageSeparation = 40` (note config comment: structure-set placement remains data-driven), `skyVillageHeightOffset = 0`, `maxIslandSize = 16`, `logConfigOnLoad = true`, `logBundledWorldgenSummary = true`, `debugLogging = false`, `debugSkyVillageGeneration = false`.
- **Cristel Lib config (`.cache/mod-reference/server-config/cristellib/create_sky_village/`):** Both enabled (`highwind_village = true`, `skyvillage = true`). Pre-Structurify placements:
  - `highwind_village`: `spacing: 96, separation: 32, salt: 182451771` (`192/64` runtime).
  - `skyvillage`: `spacing: 128, separation: 32, salt: 391245617` (`256/64` runtime).
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles runtime spacings/separations.

### Problems found

- **Duplicate multi-version structure folders:** Ships both `data/create_sky_village/structure/` (4 NBTs) and legacy `structures/` (4 NBTs).
- **Doc drift:** `docs/mods/worldgen.md:58` and `docs/mods/content.md:48` still cite `create_sky_village-0.0.38`, whereas `0.0.41` is installed.
- **Config spacing mismatch:** `create_sky_village-common.toml` defaults `skyVillageSpacing = 80` / `skyVillageSeparation = 40`, while data-driven structure sets use `96/32` and `128/32` (doubled to `192/64` and `256/64` by Structurify).

## Technical behaviour

- **Mixins:** None.
- **Code footprint:** 9 classes implementing the `create_sky_village:chunk_safe_template_grid` structure generator and config handling.
- **Lang:** 0 keys.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Sky villages (2) | `create_sky_village:{highwind_village,skyvillage}` | `create_sky_village:chunk_safe_template_grid, surface_structures` across `297` biomes. `highwind_village` (`96/32` → `192/64` runtime); `skyvillage` (`128/32` → `256/64` runtime). |

## Integrations

- **Related mods:** [create](create.md) (theme/loot blocks), [cristel-lib](cristel-lib.md), [structurify](structurify.md).

## Needs a runtime test

- Confirm `chunk_safe_template_grid` sky villages do not generate floating chunk seams or excessive vertical height offsets over modded mountains.

## Evidence

- Jar data: `.cache/mod-files/create_sky_village-0.0.41-neoforge-1.21.1.jar` (9 classes, 0 mixins, 4 `structure/*.nbt` + 4 legacy `structures/*.nbt`).
- Pack files: `pack/mods/create-sky-village.pw.toml`, `pack/config/structurify.json`, `docs/mods/worldgen.md:58`, `docs/mods/content.md:48`, `docs/mods/rules.md:55`.
- Configs: `.cache/mod-reference/server-config/create_sky_village-common.toml`, `.cache/mod-reference/server-config/cristellib/create_sky_village/structure_{placement,toggle}_config.json5`.
- Runtime data: `docs/mods/reference/data/create-sky-village.tsv` (2 rows).
