+++
path = "mods/konkrete.pw.toml"
kind = "library"
status = "partial"
evidence = []
checked = 2026-12-30
gaps = ["Local jar `konkrete_neoforge_1.9.9_MC_1.21.jar` is not present in `.cache/mod-files/` or the local Prism instance; run `python scripts/update_prism.py` and re-check `META-INF/neoforge.mods.toml`, mixins, and code."]
+++

# Konkrete

Konkrete (`konkrete_neoforge_1.9.9_MC_1.21.jar`, `client` sides) is a client-side library dependency declared in the pack manifest (used by FancyMenu/Melody/Drippy Loading Screen). Documentation is `partial` because the jar is missing from local caches.

## In this pack

- **Build:** `konkrete_neoforge_1.9.9_MC_1.21.jar` (`sha1:97771eb287d5ac7fe667d1df9493d5e54c8ca1fa`, CurseForge `410295` / file `5453385`, `side = "client"`, `pack/mods/konkrete.pw.toml`).
- **Missing local archive:** No jar found in `.cache/mod-files/` or local Prism instance during this pass.

## Needs a runtime test

- Sync the pack with `python scripts/update_prism.py` so `konkrete_neoforge_1.9.9_MC_1.21.jar` can be downloaded and inspected from its real jar metadata and mixins.

## Evidence

- `pack/mods/konkrete.pw.toml` (`konkrete_neoforge_1.9.9_MC_1.21.jar`, sha1 `97771eb287d5ac7fe667d1df9493d5e54c8ca1fa`, CurseForge `410295` / file `5453385`, `side = "client"`).
