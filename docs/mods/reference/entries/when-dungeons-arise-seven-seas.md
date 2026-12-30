+++
path = "mods/when-dungeons-arise-seven-seas.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# When Dungeons Arise - Seven Seas

When Dungeons Arise - Seven Seas (`dungeons_arise_seven_seas`, `DungeonsAriseSevenSeas-1.21.x-1.0.4-neoforge.jar`, `both` sides) is a data-driven ocean-vessel companion to When Dungeons Arise. It registers 5 TSV structures (backed by 42 structure NBTs, 26 loot tables, and 16 template pools) with no items, blocks, entities, or mixins.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults plus pack-wide Structurify spacing (`2.0x`).
- **Cristel Lib placement (`.cache/mod-reference/server-config/cristellib/dungeons_arise_seven_seas/`):**
  - `structure_toggle_config.json5`: All 5 structures enabled under `minor_structures`.
  - `structure_placement_config.json5`: `minor_structures` set to `spacing: 68, separation: 60` (`salt: 98123789`).
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles runtime spacing/separation to `136/120` in `when-dungeons-arise-seven-seas.tsv`.

## Technical behaviour

- **Mixins:** None.
- **Code footprint (1 Java file):** `DungeonsAriseSevenSeasMain.java` is a minimal `@Mod("dungeons_arise_seven_seas")` bootstrap holding only `MODID` and a `LOGGER`. All structures and loot tables are data-driven.
- **Lang:** 0 keys.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Ocean vessels (5) | `dungeons_arise_seven_seas:{corsair_corvette,pirate_junk,small_yacht,unicorn_galleon,victory_frigate}` | All `minecraft:jigsaw, surface_structures` in `dungeons_arise_seven_seas:minor_structures` (`68/60` pre-Structurify, `136/120` runtime) across 16 ocean biomes (`biomeswevegone:dead_sea`, `biomeswevegone:lush_stacks`, `minecraft:cold_ocean`, etc.). |

## Integrations

- **Companion & worldgen:** [when-dungeons-arise](when-dungeons-arise.md), [cristel-lib](cristel-lib.md), [structurify](structurify.md).

## Needs a runtime test

- Confirm ocean vessel spacing (`136/120` post-Structurify) leaves ships discoverable without feeling barren.

## Evidence

- Decompiled source under `.cache/mod-reference/src/when-dungeons-arise-seven-seas/main/`: `DungeonsAriseSevenSeasMain.java`.
- Jar data: `DungeonsAriseSevenSeas-1.21.x-1.0.4-neoforge.jar` (42 structure NBTs, 26 loot tables, 16 template pools, 0 `data/minecraft/` files, 0 mixins).
- Configs: `.cache/mod-reference/server-config/cristellib/dungeons_arise_seven_seas/structure_{placement,toggle}_config.json5`, `pack/config/structurify.json`.
- Runtime data: `docs/mods/reference/data/when-dungeons-arise-seven-seas.tsv` (5 rows).
