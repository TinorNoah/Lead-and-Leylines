+++
path = "mods/observable.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Observable

Observable (`observable`, `observable-5.4.4.jar`, `both` sides, `MPL`, author `tasgon`) is an in-game TPS, entity, and block-entity lag profiler with visual world overlays (`0` TSV rows, `0` data files, `2` asset files, `81` decompiled Java files).

## In this pack

- **Build:** `observable-5.4.4.jar` (`sha1:e17417eee213aac8291ff8bad1c6a5f710636b72`, CurseForge `509575` / file `6697124`, `side = "both"`, `pack/mods/observable.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "observable"`, `version = "5.4.4"`, `displayName = "Observable"`, `pack_format = 6`.
- **Dependencies:** Requires `architectury` `[8,)` and `neoforge` `[21.0,)`.
- **Mixins (`observable.common.json`, `required: true`, `defaultRequire = 1`):** `2` common (`LevelMixin`, `ServerLevelMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/observable.json`):** `{}` (all defaults).

## Technical behaviour

- Instruments tick timing via `LevelMixin` and `ServerLevelMixin` on demand to identify lagging entities, block entities, and chunks (`docs/mods/performance.md:73`).

## Evidence

- `pack/mods/observable.pw.toml` (`observable-5.4.4.jar`, sha1 `e17417eee213aac8291ff8bad1c6a5f710636b72`, CurseForge `509575` / `6697124`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `observable.common.json`, and runtime `.cache/mod-reference/server-config/observable.json`.
