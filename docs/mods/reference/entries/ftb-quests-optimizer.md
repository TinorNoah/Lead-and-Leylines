+++
path = "mods/ftb-quests-optimizer.pw.toml"
kind = "performance"
status = "verified"
evidence = ["decompiled", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# FTB Quests Optimizer

FTB Quests Optimizer (`ftbqopt`, `FTBQuestsOptimizer-neoforge-3.2.0-1.21.1.jar`, `both` sides, MIT License, author `Big_Energy`) reduces [FTB Quests](ftb-quests-forge.md) inventory-detection tick overhead (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `FTBQuestsOptimizer-neoforge-3.2.0-1.21.1.jar` (`sha1:28e4926c62f9f010aea43a091f7fc113200175be`, CurseForge `912469` / file `7576461`, `side = "both"`, `pack/mods/ftb-quests-optimizer.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.8,)`, `AFTER`), and [FTB Quests](ftb-quests-forge.md) (`ftbquests` `*`, `AFTER`).
- **Mixins (`ftbqopt.mixins.json`, `3` common, `0` client, `0` server):** `FTBQuestsInventoryListenerMixin`, `ItemTaskMixin`, `accessor.DeferredInventoryDetectionAccessor`.
- **Pack override (`pack/config/ftbqopt.snbt`, matches runtime `server-config/ftbqopt.snbt`):**
  - `consume.aggregate: false` (default `true` — disabled in this pack because `ItemTaskMixin.ftbqopt$aggregateSubmit` omits `checkTaskSequence(teamData)` on `consume_items: true` tasks; see `docs/mods/configs.md:23` and `docs/mods/performance.md:59`).
  - `consume.max_slots_per_pass: 36`.
  - `detect.debounce: true`.
  - `detect.delay_override: -1`.
  - `detect.ignore_nbt_only_changes: true`.

## Technical behaviour

- Uses flat dotted root keys in `ftbqopt.snbt`. Keeps debounced detection and NBT-only-change skipping active while turning off aggregate consumption so sequential consume tasks behave correctly.

## Integrations

- **Required:** `architectury` and [FTB Quests](ftb-quests-forge.md).

## Evidence

- `pack/mods/ftb-quests-optimizer.pw.toml` (`FTBQuestsOptimizer-neoforge-3.2.0-1.21.1.jar`, sha1 `28e4926c62f9f010aea43a091f7fc113200175be`, CurseForge `912469` / `7576461`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and dossier mixin list.
- Pack override: `pack/config/ftbqopt.snbt` and runtime `ftbqopt.snbt`.
