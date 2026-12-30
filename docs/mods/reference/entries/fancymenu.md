+++
path = "mods/fancymenu.pw.toml"
kind = "client"
status = "partial"
evidence = ["config"]
checked = 2026-12-30
gaps = ["Local jar `fancymenu_neoforge_3.11.2_MC_1.21.1.jar` is not present in `.cache/mod-files/` or the local Prism instance; run `python scripts/update_prism.py` and re-check `META-INF/neoforge.mods.toml`, mixins, and code."]
+++

# FancyMenu

FancyMenu (`fancymenu_neoforge_3.11.2_MC_1.21.1.jar`, `client` sides) is a client-side menu customization mod configured under `pack/config/fancymenu/`. Documentation is `partial` because the jar is missing from local caches.

## In this pack

- **Build:** `fancymenu_neoforge_3.11.2_MC_1.21.1.jar` (`sha1:9433f75ff1e4f78d92167c449e814a3435aa11eb`, CurseForge `367706` / file `10203525`, `side = "client"`, `pack/mods/fancymenu.pw.toml`).
- **Missing local archive:** No jar found in `.cache/mod-files/` or local Prism instance during this pass.
- **Pack config overrides (`pack/config/fancymenu/`):** `options.txt`, `customizablemenus.txt`, 7 customization layouts (`game_start.txt`, `level_loading.txt`, `menus.txt`, `message.txt`, `progress.txt`, `receiving_level.txt`, `title_screen.txt`), and 5 assets under `assets/lead_leylines/` (`fade.png`, `logo.png`, `progress_fill.png`, `progress_frame.png`, `start.png`).

## Needs a runtime test

- Sync the pack with `python scripts/update_prism.py` so `fancymenu_neoforge_3.11.2_MC_1.21.1.jar` can be downloaded and inspected from its real jar metadata and mixins.

## Evidence

- `pack/mods/fancymenu.pw.toml` (`fancymenu_neoforge_3.11.2_MC_1.21.1.jar`, sha1 `9433f75ff1e4f78d92167c449e814a3435aa11eb`, CurseForge `367706` / file `10203525`, `side = "client"`).
- Listed files under `pack/config/fancymenu/` (`14` files).
