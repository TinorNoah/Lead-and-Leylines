+++
path = "mods/explorers-compass.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Explorer's Compass

Explorer's Compass (`explorerscompass`, `ExplorersCompass-1.21.1-3.4.0-neoforge.jar`, `both` sides, CC BY-NC-SA 4.0, author `ChaosTheDude`) adds a craftable compass item that searches for and points to structures anywhere in the world, displaying coordinates and distance and allowing creative/OP teleportation. It registers **1** runtime item (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.0.0-beta,)`, `minecraft` `[1.21, 1.21.1)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Pack rule (`docs/mods/rules.md:19`):** Explorer's Compass and [natures-compass](natures-compass.md) are the pack's designated structure/biome finders; Structure Compass is banned (`docs/mods/deferred.md:52`).
- **Default config (`.cache/mod-reference/server-config/explorerscompass-common.toml`, no pack override):**
  - `allowTeleport = true` (creative, OP, or cheat mode only).
  - `displayCoordinates = true`, `maxNextSearches = 100`.
  - `maxRadius = 10000`, `maxSamples = 100000`.
  - `structureBlacklist = []`, `defaultXpLevels = 0`, `xpLevelOverrides = []`, `compassDurability = 0`.
- **Legacy plural tag folder:** Ships `data/minecraft/tags/items/compasses.json` using the 1.20 plural `items/` path rather than 1.21 `item/`.

## Technical behaviour

- **Recipes:** `explorerscompass:explorers_compass` (shaped) and `explorerscompass:repair_explorers_compass` (shapeless).
- **Advancements:** 4 recipe advancements (`explorers_compass`, `explorers_compass_cobweb`, `explorers_compass_cracked_stone_bricks`, `repair_explorers_compass`).
- **Lang:** 68 keys (33 tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Finder tool (1) | `explorerscompass:explorerscompass` | Searches up to `10,000` blocks (`100,000` samples), displays coordinates, supports creative/OP teleport (`crafting_shaped`, `crafting_shapeless`). |

## Integrations

- **Companion finder:** Paired with [natures-compass](natures-compass.md) for biomes.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `ExplorersCompass-1.21.1-3.4.0-neoforge.jar` (`META-INF/neoforge.mods.toml`, `data/explorerscompass/recipe/`, `data/minecraft/tags/items/compasses.json`).
- Config defaults: `.cache/mod-reference/server-config/explorerscompass-common.toml`.
- Runtime data: `docs/mods/reference/data/explorers-compass.tsv` (1 row).
