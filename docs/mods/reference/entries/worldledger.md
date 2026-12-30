+++
path = "mods/worldledger.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# WorldLedger

WorldLedger (`worldledger`, `worldledger-neoforge-1.10.0-mc1.21.1.jar`, `both` sides) adds a personal survival journal (`worldledger:ledger_book`) that automatically logs discovered structures, container contents, ender chest, deaths/drops, pets/entities, milestones, builds, daily summaries, and rumours. It registers 1 TSV item (`worldledger:ledger_book`).

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **Login guide deduplication (`pack/kubejs/server_scripts/first_join_guides.js`):** Counts `worldledger:ledger_book` before login handlers run (`PlayerLoggedInEvent` at `highest` priority) and removes only newly granted copies at `lowest` priority, preserving crafted copies. The Welcome quest's Akashic Tome (`pack/config/ftbquests/quests/chapters/getting_started.snbt:81-87,520-526`) bundles `worldledger:ledger_book`.
- **Config (`.cache/mod-reference/server-config/worldledger.json`):**
  - **Tracking:** `enabled = true`, `trackStructures = true` (`structureCheckIntervalTicks = 60`), `trackContainers = true`, `trackEnderChest = true`, `trackDeaths = true` (`deathRecoveryRadius = 6`, `deathRecap = true`, `compassTargetsLatestDeath = true`), `trackEntities = true`, `trackTimeline = true`, `trackCollection = true`, `autosaveIntervalTicks = 1200`.
  - **Caps:** `maxMemories = 1000`, `maxPlaces = 300`, `maxStorage = 300`, `maxDeaths = 100`, `maxEntities = 100`, `maxTimeline = 50`, `maxBuilds = 100`, `maxNoteLength = 256`.
  - **Social, rumours & HUD:** `teamLedger = false`, `allowSharing = true` (`shareCooldownSeconds = 5`), `rumours = true` (`rumourIntervalMinutes = 30`, `rumourRadiusChunks = 48`, `rumourMessages = true`), `dailySummaries = true`, `countedMilestones = true`, `webMapMarkers = true`, `offhandHud = true` (`TOP_RIGHT`), `momentScreenshots = true`, `milestoneScreenshots = true`, `atlasDeathHeatmap = false`.

## Technical behaviour

- **Mixins (`worldledger.mixins.json`):**
  - `1` common: `BlockItemMixin` (calls `WorldLedger.onBlockPlaced` on `RETURN` of `BlockItem.place`).
  - `1` client: `GameRendererMixin` (calls `MomentCapture.onWorldRendered` inside `render` at `tryTakeScreenshotIfNeeded`).
- **Crafting:** `data/worldledger/recipe/ledger_book.json` — shapeless `minecraft:book` + `minecraft:compass` + `minecraft:clock`.
- **Lang:** 654 keys (`64` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Journal (1) | `worldledger:ledger_book` | Shapeless craft (`book` + `compass` + `clock`); bundled in Welcome quest Akashic Tome; auto-grant stripped on login by `first_join_guides.js`. |

## Integrations

- **Guide bundle:** [akashic-tome](akashic-tome.md) (`getting_started.snbt:81-87,520-526`).

## Needs a runtime test

- Confirm `momentScreenshots = true` and `milestoneScreenshots = true` do not stall the client or bloat screenshot folders during long sessions.
- Verify `first_join_guides.js` strips auto-granted books while keeping the copy inside the Akashic Tome intact.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/worldledger/main/`: `mixin/{BlockItemMixin,GameRendererMixin}.java`.
- Jar data: `worldledger-neoforge-1.10.0-mc1.21.1.jar` (`data/worldledger/recipe/ledger_book.json`).
- Pack files: `pack/kubejs/server_scripts/first_join_guides.js`, `pack/config/ftbquests/quests/chapters/getting_started.snbt:81-87,520-526`.
- Configs: `.cache/mod-reference/server-config/worldledger.json`.
- Runtime data: `docs/mods/reference/data/worldledger.tsv` (1 row).
