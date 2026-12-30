+++
path = "mods/mezzconfig.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# MezzConfig

MezzConfig (`mezz_config`, `mezz_config-1.21.1-neoforge-0.7.6-standalone.jar`, `both` sides, MIT License, author `mezz`) is the lightweight client and server-authoritative configuration library required by JEI (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `mezz_config-1.21.1-neoforge-0.7.6-standalone.jar` (`sha1:1253984011719f6b2f34836b68c0fd0bfbba96dd`, CurseForge `1689768` / file `10459378`, `side = "both"`, `pack/mods/mezzconfig.pw.toml`).
- **Jar-in-jar wrapper:** The standalone jar wraps `META-INF/jarjar/mezz_config-1.21.1-neoforge-0.7.6.jar` (`157` decompiled source files in `.cache/mod-reference/src/mezzconfig/nested-mezz_config-1.21.1-neoforge-0.7.6`).
- **Inner metadata (`META-INF/neoforge.mods.toml`):** `modId = "mezz_config"`, `version = "0.7.6"`, `displayTest = "IGNORE_SERVER_VERSION"`, `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.0.118-beta,)`, `BOTH`) and `minecraft` (`[1.21.1]`, `BOTH`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/mezz_config/client/default/settings.ini`):**
  - `[fileWatcher]`: `enabled = true`, `changeSettlingDelayMilliseconds = 500`, `missingDirectoryRetryIntervalMilliseconds = 60000`.
  - `[logging]`: `logUntranslatedKeys = false`.

## Technical behaviour

- Provides the `.ini`-backed configuration framework and file watcher used by [Just Enough Items (JEI)](jei.md) for `jei-client.ini` and `jei-server.ini`.
- **Doc drift (`docs/mods/utility.md:21`):** Still lists `mezz_config-1.21.1-neoforge-0.6.3.jar`; the pack installs `0.7.6`.

## Integrations

- **Used by:** [Just Enough Items (JEI)](jei.md) (required on `BOTH` sides, `[0.6.10,1.0.0)`).

## Evidence

- `pack/mods/mezzconfig.pw.toml` (`mezz_config-1.21.1-neoforge-0.7.6-standalone.jar`, sha1 `1253984011719f6b2f34836b68c0fd0bfbba96dd`, CurseForge `1689768` / `10459378`, `side = "both"`).
- Nested `META-INF/jarjar/mezz_config-1.21.1-neoforge-0.7.6.jar` `META-INF/neoforge.mods.toml`.
- Runtime `config/mezz_config/client/default/settings.ini`.
