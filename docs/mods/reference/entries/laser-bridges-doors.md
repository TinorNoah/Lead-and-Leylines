+++
path = "mods/laser-bridges-doors.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Laser Bridges & Doors [Fabric/Forge/NeoForge]

Laser Bridges & Doors (`laserbridges`, `laserbridges-1.21.1-neoforge-6.3.jar`, `both` sides, MIT, author `Mars`) adds redstone-powered laser sources and receivers that project bridge platforms and fence-style doors. It registers **8** runtime rows (**2** unbreakable powered laser blocks + **6** source/receiver items; `0` empty-obtain rows).

Required dependencies: `neoforge` `[4,)`, `minecraft` `[1.21, 1.22)`, `deimos` `1` ([deimos-fabric-forge-neoforge](deimos-fabric-forge-neoforge.md)). Both `laserbridges.mixins.json` and `laserbridges.neoforge.mixins.json` are empty (`0` mixins). Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default config (`.cache/mod-reference/server-config/laserbridges.json`, no pack override):**
  - `max_length = 15`.
  - `blocks_cut_through_by_lasers`: `minecraft:air`, `cave_air`, `void_air`, `short_grass`, `tall_grass`, `fern`, `large_fern`, `dead_bush`.
- **Runtime recipes:** All 6 items' crafting recipes are injected at runtime by [deimos-fabric-forge-neoforge](deimos-fabric-forge-neoforge.md) (`deimos:deimosgeneratedcrafting0`–`11`).

## Technical behaviour

- **Powered laser blocks:** `laser_block_powered` and `laser_fence_powered` register with `hardness -1` (unbreakable while emitted; disappear when unpowered).
- **Data footprint:** `8` loot tables, `3` `minecraft` block tags, `11` lang keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Powered laser blocks (2) | `laserbridges:laser_block_powered` | Projected bridge/door laser block (`hardness -1`). |
| Powered laser blocks (2) | `laserbridges:laser_fence_powered` | Projected fence-style laser block (`hardness -1`). |
| Sources & receivers (6) | `laserbridges:laser_source_block` | Projects horizontal/vertical laser blocks (`deimos` shaped/shapeless, mined). |
| Sources & receivers (6) | `laserbridges:laser_source_fullblock` | Full-block laser source variant (`deimos` shaped/shapeless, mined). |
| Sources & receivers (6) | `laserbridges:laser_fence_source_block` | Projects fence-style laser doors (`deimos` shaped/shapeless, mined). |
| Sources & receivers (6) | `laserbridges:laser_fence_source_fullblock` | Full-block fence laser source variant (`deimos` shaped/shapeless, mined). |
| Sources & receivers (6) | `laserbridges:laser_attached_receiver` | Receiving endpoint for laser sources (`deimos` shaped/shapeless, mined). |
| Sources & receivers (6) | `laserbridges:laser_attached_receiver_fence` | Receiving endpoint for fence laser sources (`deimos` shaped/shapeless, mined). |

## Integrations

- **Required dependency:** [deimos-fabric-forge-neoforge](deimos-fabric-forge-neoforge.md) (generates all crafting recipes).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `laserbridges-1.21.1-neoforge-6.3.jar` (`META-INF/neoforge.mods.toml`, `laserbridges.mixins.json`, `laserbridges.neoforge.mixins.json`).
- Config defaults: `.cache/mod-reference/server-config/laserbridges.json`.
- Runtime data: `docs/mods/reference/data/laser-bridges-doors.tsv` (8 rows).
