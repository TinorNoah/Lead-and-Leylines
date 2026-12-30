+++
path = "mods/melody.pw.toml"
kind = "library"
status = "partial"
evidence = []
checked = 2026-12-30
gaps = ["Local jar `melody_neoforge_1.0.10_MC_1.21.jar` is not present in `.cache/mod-files/` or the local Prism instance; run `python scripts/update_prism.py` and re-check `META-INF/neoforge.mods.toml`, mixins, and code."]
+++

# Melody

Melody (`melody_neoforge_1.0.10_MC_1.21.jar`, `client` sides) is a client-side audio library dependency declared in the pack manifest (used by FancyMenu). Documentation is `partial` because the jar is missing from local caches.

## In this pack

- **Build:** `melody_neoforge_1.0.10_MC_1.21.jar` (`sha1:e83052a92c4ca0016bcfe7f0207273983dc84698`, CurseForge `938643` / file `5453382`, `side = "client"`, `pack/mods/melody.pw.toml`).
- **Missing local archive:** No jar found in `.cache/mod-files/` or local Prism instance during this pass.

## Needs a runtime test

- Sync the pack with `python scripts/update_prism.py` so `melody_neoforge_1.0.10_MC_1.21.jar` can be downloaded and inspected from its real jar metadata and mixins.

## Evidence

- `pack/mods/melody.pw.toml` (`melody_neoforge_1.0.10_MC_1.21.jar`, sha1 `e83052a92c4ca0016bcfe7f0207273983dc84698`, CurseForge `938643` / file `5453382`, `side = "client"`).
