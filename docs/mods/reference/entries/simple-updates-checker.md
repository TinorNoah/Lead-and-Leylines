+++
path = "mods/simple-updates-checker.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Simple Updates Checker

Simple Updates Checker (`simple_updates_checker`, `SimpleUpdatesChecker-1.21.1-1.0.jar`, `both` sides, MIT, author `Beecube31`) is a tiny client-side update-notification library required by [crazyae](crazyae.md). It registers no items, blocks, configs, or mixins.

Required dependencies: `neoforge` `[21.1.169,)`, `minecraft` `[1.21.1,1.22)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Runtime content:** `0` items/blocks, `0` mixins, `0` configs, `3` lang keys (`simple_updates_checker.update_found`, `download`, `click_to_open`).

## Technical behaviour

- **All 3 classes:**
  - `SimpleUpdateChecker` — `@Mod("simple_updates_checker")` stub and logger.
  - `UpdateChecker` — when instantiated by a dependent mod (with `modId`, `modName`, `updateUrl`), performs an asynchronous HTTP GET (`5000` ms connect/read timeout) expecting JSON keyed by `FMLLoader.versionInfo().mcVersion()`, compares versions via `ComparableVersion`, and after `60` client ticks with a player in-world sends a clickable system chat message (`ClickEvent.Action.OPEN_URL`) with localized changelog and download link, then unregisters itself.
  - `UpdateInfo` — parses `{ version, download_url, changelog: { locale: text } }` with locale-prefix → `en_us` → first-entry fallback.

## Integrations

- **Required by:** [crazyae](crazyae.md) (client dependency; note `crazyae2-common.toml` has `disableUpdateChecking = false`).

## Needs a runtime test

- None (simple async HTTP version checker; disables via each dependent mod's config).

## Evidence

- Jar metadata: `SimpleUpdatesChecker-1.21.1-1.0.jar` (`META-INF/neoforge.mods.toml`).
- Decompiled source: `.cache/mod-reference/src/simple-updates-checker/main/dev/beecube31/updchecker/` (all 3 classes).
