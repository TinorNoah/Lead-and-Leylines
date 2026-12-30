+++
path = "mods/configurable.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Configurable

Configurable (`configurable`, `configurable-3.5.3+1.21.1-neoforge.jar`, `both` sides, `MIT`, author `Bawnorton`) is a decentralized configuration library used by Neruina (`0` TSV rows, `80` outer jar files, `0` data, `1` asset, `50` main decompiled Java files).

## In this pack

- **Build:** `configurable-3.5.3+1.21.1-neoforge.jar` (`sha1:694e68c671dacf418c8ed7ab543f62c80fdd0f95`, CurseForge `1092048` / file `9191007`, `side = "both"`, `pack/mods/configurable.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "configurable"`, `version = "3.5.3"`, `displayName = "Configurable"`.
- **Bundled jar-in-jar:** `auto-service 1.0`, `gson 0.3.1`, and `json 0.3.1`.
- **Dependencies:** Requires `neoforge` and `minecraft` `[1.21.1,)`.
- **Mixins:** `configurable.mixins.json` (`1` common: `BootstrapMixin`); `configurable.client.mixins.json` is empty (`0`/`0`/`0`).
- **Pack overrides:** None under `pack/config/`.

## Integrations

- **Required by:** [Neruina](neruina.md) (`>= 3.5.1`, `docs/mods/performance.md:32`).

## Evidence

- `pack/mods/configurable.pw.toml` (`configurable-3.5.3+1.21.1-neoforge.jar`, sha1 `694e68c671dacf418c8ed7ab543f62c80fdd0f95`, CurseForge `1092048` / `9191007`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and `configurable*.mixins.json`.
