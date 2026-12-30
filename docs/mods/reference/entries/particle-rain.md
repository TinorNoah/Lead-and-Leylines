+++
path = "mods/particle-rain.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Particle Rain

Particle Rain (`particlerain`, `particlerain-4.0.5-1.21.1-neoforge.jar`, `client` side, `MIT`, author `pigcart`) replaces vanilla weather rendering with particle-based rain, snow, and storm effects (`0` TSV rows, `156` jar files, `0` data, `35` assets, `45` decompiled Java files).

## In this pack

- **Build:** `particlerain-4.0.5-1.21.1-neoforge.jar` (`sha1:4d2063c6128353f4b4d21cf6bfe2e46808a0f781`, CurseForge `421897` / file `10314710`, `side = "client"`, `pack/mods/particle-rain.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "particlerain"`, `version = "4.0.5"`, `displayName = "Particle Rain"`, `pack_format = 1`, `5`-line access transformer.
- **Dependencies:** Requires `neoforge` and `minecraft` `[1.21.1]` (`side = "CLIENT"`).
- **Mixins (`particlerain.mixins.json`, `required: true`, `defaultRequire = 1`):** `16` client mixins (`0` common, `0` server).
- **Pack overrides:** None under `pack/config/`.
- **Doc drift:** `docs/mods/performance.md:44` still lists `particlerain-4.0.4-1.21.1-neoforge.jar`, whereas the installed jar is `4.0.5`.

## Technical behaviour

- Intercepts client weather rendering and spawns biome-aware rain, snow, splash, and ambient weather particles.

## Evidence

- `pack/mods/particle-rain.pw.toml` (`particlerain-4.0.5-1.21.1-neoforge.jar`, sha1 `4d2063c6128353f4b4d21cf6bfe2e46808a0f781`, CurseForge `421897` / `10314710`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `particlerain.mixins.json`.
