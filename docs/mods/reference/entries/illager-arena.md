+++
path = "mods/illager-arena.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Illager Arena

Illager Arena (`illager_arena`, `illager_arena-1.0.1-neoforge-1.21.1.jar`, `both` sides) adds a single large desert jigsaw arena filled with vanilla illagers and loot. It registers 1 TSV structure (`illager_arena:illager_arena`) with no custom items, blocks, entities, or mixins.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses jar defaults plus pack-wide Structurify spacing (`2.0x`).
- **Cristel Lib config (`.cache/mod-reference/server-config/cristellib/illager_arena/`):** Enabled (`illager_arena: true`). Pre-Structurify placement is `spacing: 55, separation: 45, salt: 2047826`.
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles runtime spacing/separation to `110/90` in `illager-arena.tsv`.

## Technical behaviour

- **Mixins:** None.
- **Code footprint:** 2 classes (`IllagerArenaMod.java` is a standard MCreator boilerplate bootstrap registering networking/server-tick helpers; the structure itself is data-driven).
- **Lang:** 0 keys.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Desert arena (1) | `illager_arena:illager_arena` | `minecraft:jigsaw, surface_structures`, `minecraft:desert` only (`55/45` pre-Structurify → `110/90` runtime). |

## Integrations

- **Worldgen:** [cristel-lib](cristel-lib.md), [structurify](structurify.md).

## Needs a runtime test

- Confirm desert-only spacing (`110/90` post-Structurify) lets the arena spawn reliably across modded worlds.

## Evidence

- Decompiled source under `.cache/mod-reference/src/illager-arena/main/`: `illagerarena/IllagerArenaMod.java`.
- Jar data: `illager_arena-1.0.1-neoforge-1.21.1.jar` (2 classes, 0 mixins, 3 structure NBTs).
- Configs: `.cache/mod-reference/server-config/cristellib/illager_arena/structure_{placement,toggle}_config.json5`, `pack/config/structurify.json`.
- Runtime data: `docs/mods/reference/data/illager-arena.tsv` (1 row).
