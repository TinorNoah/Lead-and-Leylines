+++
path = "mods/natures-compass.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Nature's Compass

Nature's Compass (`naturescompass`, `NaturesCompass-1.21.1-3.4.0-neoforge.jar`, `both` sides, CC BY-NC-SA 4.0, author `ChaosTheDude`) adds a craftable compass item that searches for biomes, displays biome information/coordinates, and allows creative/OP teleportation. It registers **1** runtime item (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.0.0-beta,)`, `minecraft` `[1.21, 1.21.1)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Pack rule (`docs/mods/rules.md:19`):** Paired with [explorers-compass](explorers-compass.md) as the pack's biome/structure finders.
- **Default config (`.cache/mod-reference/server-config/naturescompass-common.toml`, no pack override):**
  - `allowTeleport = true` (creative, OP, or cheat mode only).
  - `displayCoordinates = true`, `maxNextSearches = 25`.
  - `radiusModifier = 2500`, `sampleSpaceModifier = 16`, `maxSamples = 50000`.
  - `biomeBlacklist = []`, `defaultXpLevels = 0`, `perBiomeXpLevels = []`, `compassDurability = 0`.
- **Legacy plural tag folder:** Ships `data/minecraft/tags/items/compasses.json` using the 1.20 plural `items/` path rather than 1.21 `item/`.

## Technical behaviour

- **Recipes:** `naturescompass:natures_compass` (shaped) and `naturescompass:repair_natures_compass` (shapeless).
- **Advancements:** 4 recipe advancements (`natures_compass`, `natures_compass_log`, `natures_compass_sapling`, `repair_natures_compass`).
- **Lang:** 44 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Finder tool (1) | `naturescompass:naturescompass` | Searches biomes (`radiusModifier = 2500`, `sampleSpaceModifier = 16`, `50,000` samples), displays coordinates, supports creative/OP teleport (`crafting_shaped`, `crafting_shapeless`). |

## Integrations

- **Companion finder:** Paired with [explorers-compass](explorers-compass.md) for structures.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `NaturesCompass-1.21.1-3.4.0-neoforge.jar` (`META-INF/neoforge.mods.toml`, `data/naturescompass/recipe/`, `data/minecraft/tags/items/compasses.json`).
- Config defaults: `.cache/mod-reference/server-config/naturescompass-common.toml`.
- Runtime data: `docs/mods/reference/data/natures-compass.tsv` (1 row).
