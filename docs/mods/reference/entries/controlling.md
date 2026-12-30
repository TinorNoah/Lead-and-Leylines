+++
path = "mods/controlling.pw.toml"
kind = "client"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# Controlling

Controlling (`controlling`, `Controlling-neoforge-1.21.1-19.0.7.jar`, `client` side, MIT license, author `Jaredlll08`) adds searchable filtering and conflict/category lookup to the Key Binds screen using Searchables. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `Controlling-neoforge-1.21.1-19.0.7.jar` (`side = "client"`, `pack/mods/controlling.pw.toml`).
- **Stale doc note:** `docs/mods/utility.md:57` still lists `Controlling-neoforge-1.21.1-19.0.5.jar` instead of `19.0.7`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.94,)`, `minecraft` `[1.21.1]`, and `searchables` `[1.0.1,)` ([searchables](searchables.md)), all `side = "CLIENT"`. Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`JAVA_17`, `defaultRequire = 1`, refmap `controlling.refmap.json`):**
  - `controlling.mixins.json`: `0` common, `0` server, `4` client accessors (`AccessInputConstantsKey`, `AccessKeyBindsScreen`, `AccessKeyMapping`, `AccessOptionsSubScreen`).
  - `controlling.neoforge.mixins.json`: `0` common, `0` server, `1` client accessor (`AccessKeyBindsScreenNeoForge`).

## Integrations

- **Required dependency:** [searchables](searchables.md).

## Evidence

- `pack/mods/controlling.pw.toml` (`Controlling-neoforge-1.21.1-19.0.7.jar`, sha1 `64b06920d5af018ae39f95fb32543e25f620e093`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `controlling.mixins.json`, `controlling.neoforge.mixins.json`, `META-INF/accesstransformer.cfg`.
- `docs/mods/utility.md:57`.
