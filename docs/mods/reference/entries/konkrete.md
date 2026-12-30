+++
path = "mods/konkrete.pw.toml"
kind = "library"
status = "verified"
evidence = ["code"]
checked = 2026-12-30
gaps = []
+++

# Konkrete

Konkrete supplies shared client utilities for [FancyMenu](fancymenu.md) and [Drippy Loading Screen](drippy-loading-screen.md).

## In this pack

- **Build:** `konkrete_neoforge_1.9.9_MC_1.21.jar` (`sha1:97771eb287d5ac7fe667d1df9493d5e54c8ca1fa`, CurseForge `410295` / file `5453385`, `side = "client"`, `pack/mods/konkrete.pw.toml`).

## Technical behaviour

Client initialization sets up sound handling, updates the volume and runs queued post-initialization tasks. The client mixins expose screen, widget, mouse and language internals and hook the NeoForge game renderer.

## Needs a runtime test

Open and close customized menus and check for input or rendering errors after a resource reload.

## Evidence

- `META-INF/neoforge.mods.toml` from the hash-matched client archive.
- `Konkrete`, `konkrete.mixins.json` and `konkrete.neoforge.mixins.json`.
