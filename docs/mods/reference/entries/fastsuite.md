+++
path = "mods/fastsuite.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config", "code"]
checked = 2026-12-30
gaps = []
+++

# FastSuite

FastSuite (`fastsuite`, `FastSuite-1.21.1-6.0.7.jar`, `both` sides, `MIT License`, author `Shadows_of_Fire`) parallelizes JSON recipe lookups for large recipe registries (`0` TSV rows, `0` data files, `0` asset files, `10` decompiled Java files).

## In this pack

- **Build:** `FastSuite-1.21.1-6.0.7.jar` (`sha1:664e62684311f727f1fac18f0de28e5317874b7e`, CurseForge `475117` / file `7527945`, `side = "both"`, `pack/mods/fastsuite.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "fastsuite"`, `version = "6.0.7"`, `displayName = "Fast Suite"`.
- **Dependencies:** Requires `minecraft` `[1.21.1,)`, `neoforge` `[21.1.187,)`, and `placebo` `[9.9.0,)` (`ordering = "AFTER"`).
- **Mixins (`fastsuite.mixins.json`, `required: true`):** `4` common (`CraftingInputMixin`, `IngredientMixin`, `ItemStackMixin`, `ServerResourcesMixin`) + `1` client (`client.ClientPacketListenerMixin`) = `5` mixins (`0` server).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/fastsuite.cfg`):** Runs Placebo defaults: `Single Threaded Recipe Types` empty, `Max Recipe Lookup Time = 25` s, `Lock Crafting Input Stacks = false`, `Unsafe Mode = false`.

## Technical behaviour

- Multithreads recipe lookups once a recipe type exceeds `MIN_SIZE_REQUIRED_FOR_THREADING = 100` (`FastSuite.java`), aborting and logging any lookup exceeding `25` seconds.
- Supports `FASTSUITE_DEBUG_MATCHING=on` environment flag and a `Single Threaded Recipe Types` blacklist in `fastsuite.cfg` for non-thread-safe recipes.

## Integrations

- **Placebo:** Required dependency and config library (`docs/mods/performance.md:27-28`).

## Evidence

- `pack/mods/fastsuite.pw.toml` (`FastSuite-1.21.1-6.0.7.jar`, sha1 `664e62684311f727f1fac18f0de28e5317874b7e`, CurseForge `475117` / `7527945`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `fastsuite.mixins.json`, and `FastSuite.java`.
- Runtime config `.cache/mod-reference/server-config/fastsuite.cfg`.
