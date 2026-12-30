+++
path = "mods/better-fps-render-distance.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Better Fps - Render Distance

Better Fps - Render Distance (`betterfpsdist`, `betterfpsdist-1.21.1-6.1.jar`, `client` side, `ARR`, author `Someaddon`) adjusts vertical and horizontal render-distance culling for better client FPS (`0` TSV rows, `19` jar files, `0` data, `1` asset, `12` decompiled Java files).

## In this pack

- **Build:** `betterfpsdist-1.21.1-6.1.jar` (`sha1:9c499f5133ebeed43da4ce42d48bf747cead6d24`, CurseForge `551520` / file `8319712`, `side = "client"`, `pack/mods/better-fps-render-distance.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "betterfpsdist"`, `version = "6.1"`, `displayName = "betterfpsdist mod"`, `pack_format = 9`, `0` access transformer lines.
- **Dependencies:** Requires `minecraft` `[1.21,1.30)` and `cupboard` `[1.21.1-1.5,)`.
- **Mixins (`betterfpsdist.mixins.json`, `required: false`, `defaultRequire = 0`, plugin `com.betterfpsdist.mixin.MixinConfig`):** `6` client (`EntityRenderDistMixin`, `LevelRendererMixin`, `OptionsScreenMixin`, `Sodiummixin`, `VideoSettingsScreenMixin`, `VideoSettingsScreenSodiumMixin`), `0` common, `0` server.
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Adds stretched/restricted render-distance options into both vanilla and Sodium video settings screens and applies client-side chunk/entity distance checks.

## Integrations

- **Cupboard:** Required shared dependency.
- **Sodium:** Includes optional Sodium integration mixins (`Sodiummixin`, `VideoSettingsScreenSodiumMixin`).

## Evidence

- `pack/mods/better-fps-render-distance.pw.toml` (`betterfpsdist-1.21.1-6.1.jar`, sha1 `9c499f5133ebeed43da4ce42d48bf747cead6d24`, CurseForge `551520` / `8319712`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `betterfpsdist.mixins.json`.
