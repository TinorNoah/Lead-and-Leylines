+++
path = "mods/leaky.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Leaky - Item Lag Fix

Leaky (`leaky`, `leaky-1.21-3.8.jar`, `both` sides, `ARR`, author `Someaddon`) detects large item clusters, provides `/leaky` OP diagnostics, highlights offending piles, and applies item-physics performance improvements (`0` TSV rows, `0` data files, `2` asset files, `16` decompiled Java files).

## In this pack

- **Build:** `leaky-1.21-3.8.jar` (`sha1:6585c141043a3420fce97da841179fe8faeed53d`, CurseForge `856906` / file `9408843`, `side = "both"`, `pack/mods/leaky.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "leaky"`, `version = "3.8"`, `displayName = "leaky mod"`, `pack_format = 6` (`"examplemod resources"`), `2`-line access transformer.
- **Dependencies:** Requires `minecraft` `[1.21,1.30)` and `cupboard` `[1.21-1.4,)`.
- **Mixins (`leaky.mixins.json`, `required: false`, `defaultRequire = 1`):** `5` common (`EntitySectionMixin`, `ItemEntityMixin`, `ItemUpdateMixin`, `storage.ClusterItemMixin`, `storage.ServerLevelMixin`), `0` client, `0` server.
- **Pack override (`pack/config/leaky.json`):** Ships the full 10-key Cupboard schema (partial JSON throws `NPE` in `CommonConfiguration.deserialize` and resets the file, `docs/mods/configs.md:25`):
  - `itemsettings`: `detectionThreshold: 32`, `reportThreshold: 100`, `reportNotification: "NEAREST_PLAYER_LIMITED, ALL_OP"`, `highlightitems: true`, `wasteFactor: 60`.
  - `itemsettings.autoremoval`: `autoremovethreshold: 1000000`, `autoRemoveDelay: 30`, `autoremovenodelaythreshold: 1000000` (effectively disables auto-deletion so player and Create item drops are never deleted, `docs/mods/rules.md:66`, `docs/mods/performance.md:69`).
  - `performance.improveItemPerformance: true`.
  - `entitySection.entitySectionLogThreshold: 150`.

## Technical behaviour

- Tracks item-entity clusters per section via `EntitySectionMixin`, `storage.ClusterItemMixin`, and `storage.ServerLevelMixin`, and throttles/optimizes dropped-item updates via `ItemEntityMixin` and `ItemUpdateMixin`.
- Alerts the nearest player and OPs when a cluster reaches `100` items and highlights them, without deleting items under normal play thanks to the raised `1000000` thresholds.

## Integrations

- **Cupboard:** Required shared dependency (`docs/mods/performance.md:35`).

## Evidence

- `pack/mods/leaky.pw.toml` (`leaky-1.21-3.8.jar`, sha1 `6585c141043a3420fce97da841179fe8faeed53d`, CurseForge `856906` / `9408843`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `leaky.mixins.json`, and `pack/config/leaky.json`.
- Pack rules in `docs/mods/rules.md:66`, `docs/mods/configs.md:25`, and `docs/mods/performance.md:69`.
