+++
path = "mods/fancymenu.pw.toml"
kind = "client"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-30
gaps = []
+++

# FancyMenu

FancyMenu replaces the title and loading layouts on the client. It requires [Konkrete](konkrete.md) and [Melody](melody.md).

## In this pack

- **Build:** `fancymenu_neoforge_3.11.2_MC_1.21.1.jar` (`sha1:9433f75ff1e4f78d92167c449e814a3435aa11eb`, CurseForge `367706` / file `10203525`, `side = "client"`, `pack/mods/fancymenu.pw.toml`).
- **Pack config overrides (`pack/config/fancymenu/`):** `options.txt`, `customizablemenus.txt`, 7 customization layouts (`game_start.txt`, `level_loading.txt`, `menus.txt`, `message.txt`, `progress.txt`, `receiving_level.txt`, `title_screen.txt`), and 5 assets under `assets/lead_leylines/` (`fade.png`, `logo.png`, `progress_fill.png`, `progress_frame.png`, `start.png`).

## Technical behaviour

FancyMenu initializes the active profile and migrates legacy files at launch. Its NeoForge mixins hook the title screen, loading overlay, game renderer, mouse and keyboard. [Drippy Loading Screen](drippy-loading-screen.md) supplies the startup overlay used by the pack.

## Needs a runtime test

Launch the client and check the title screen buttons with mouse and keyboard at several GUI scales.

## Evidence

- `META-INF/neoforge.mods.toml` from the hash-matched client archive.
- `FancyMenu` client initialization, `fancymenu.neoforge.mixins.json` and `MixinSoundEngine` in the pinned jar.
