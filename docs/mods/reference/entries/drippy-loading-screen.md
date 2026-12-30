+++
path = "mods/drippy-loading-screen.pw.toml"
kind = "client"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-30
gaps = []
+++

# Drippy Loading Screen

Drippy Loading Screen connects the startup progress bar to [FancyMenu](fancymenu.md). Both FancyMenu and [Konkrete](konkrete.md) are required on the client.

## In this pack

- **Build:** `drippyloadingscreen_neoforge_3.2.1_MC_1.21.1.jar` (`sha1:4f1c245300e6c267fc0f6876d6a7c523fbece091`, CurseForge `511770` / file `10238421`, `side = "client"`, `pack/mods/drippy-loading-screen.pw.toml`).

## Technical behaviour

The mod registers the `drippy_loading_overlay` screen identifier, elements, placeholders and visibility requirements with FancyMenu. The pack’s `game_start.txt` binds `ll-progress` to `game_loading_progress` and draws `progress_fill.png` inside `progress_frame.png`.

## Needs a runtime test

Cold-start the client and check that the progress bar advances and disappears when the title screen opens.

## Evidence

- `META-INF/neoforge.mods.toml` from the hash-matched client archive.
- `DrippyLoadingScreen.registerAll`, `drippyloadingscreen.neoforge.mixins.json` and `pack/config/fancymenu/customization/game_start.txt`.
