+++
path = "mods/seasonhud.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# SeasonHud

SeasonHud (`seasonhud`, `seasonhud-neoforge-1.21.1-2.0.12.jar`, `client` side, `MIT`, author `IanAnderson`) displays the current season on the client HUD and inside supported minimap info displays (`0` TSV rows, `127` jar files, `9` data, `22` assets, `71` decompiled Java files).

## In this pack

- **Build:** `seasonhud-neoforge-1.21.1-2.0.12.jar` (`sha1:4812994d16ece2b52154b2491da9d74b3b37df01`, CurseForge `690971` / file `9594886`, `side = "client"`, `pack/mods/seasonhud.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "seasonhud"`, `version = "2.0.12"`, `displayName = "SeasonHud"`, `pack_format = 8`.
- **Dependencies:** Requires `neoforge` `[21.0,)` and `minecraft` `[1.21, 1.21.2)`; optional `sereneseasons` `[10.0.0.0,)` (`AFTER`).
- **Mixins (`seasonhud.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `club.iananderson.seasonhud.mixin.SeasonHudMixinPlugin`):** `2` client (`mapatlases.MapAtlasHudMixin`, `xaero.XaeroBuiltInInfoDisplays`), `0` common, `0` server.
- **Pack overrides:** None under `pack/config/`.
- **Doc drift:** `docs/mods/utility.md:108` still lists `seasonhud-neoforge-1.21.1-2.0.10.jar`, whereas the installed jar is `2.0.12`.

## Integrations

- **Ecliptic Seasons / Serene Seasons API Stub:** Reads season state through [Serene Seasons API Stub (Ecliptic Seasons Bridge)](serene-seasons-api-stub-ecliptic-seasons-bridge.md) and integrates into Xaero's Minimap info displays (`xaero.XaeroBuiltInInfoDisplays`).

## Evidence

- `pack/mods/seasonhud.pw.toml` (`seasonhud-neoforge-1.21.1-2.0.12.jar`, sha1 `4812994d16ece2b52154b2491da9d74b3b37df01`, CurseForge `690971` / `9594886`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `seasonhud.mixins.json`.
