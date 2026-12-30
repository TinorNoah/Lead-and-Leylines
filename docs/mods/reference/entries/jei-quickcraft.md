+++
path = "mods/jei-quickcraft.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# JEI QuickCraft

JEI QuickCraft (`jeiquickcraft`, `jei-quickcraft-1.21.1-neoforge-1.1.jar`, `both` sides, MIT License) lets players craft JEI recipes directly from the recipe view (`0` TSV rows, `0` lang keys, `0` mixins, `0` configs).

## In this pack

- **Build:** `jei-quickcraft-1.21.1-neoforge-1.1.jar` (`sha1:f10db9cf1b640e51804fc20b865bbaf0e752f0a2`, CurseForge `1520978` / file `9016974`, `side = "both"`, `pack/mods/jei-quickcraft.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`) and `minecraft` (`[1.21.1,1.21.2)`). Optional: `jei` (`[19.0.0,)`, `AFTER`, `CLIENT`).
- **Mixins / configs / overrides:** None.

## Technical behaviour

- **Version & doc drift:** Jar filename says `1.1`, while `META-INF/neoforge.mods.toml` declares `version = "2.1.0"`. `docs/mods/utility.md:30` still lists `1.0.jar` and labels it `ARR` (actual TOML declares `license = "MIT"`).
- Kept `side = "both"` for its required network channel (`docs/mods/rules.md:60`).
- `pack.mcmeta` declares `pack_format = 34`.

## Integrations

- **Optional declared:** `jei` (`[19.0.0,)`, `CLIENT`).

## Evidence

- `pack/mods/jei-quickcraft.pw.toml` (`jei-quickcraft-1.21.1-neoforge-1.1.jar`, sha1 `f10db9cf1b640e51804fc20b865bbaf0e752f0a2`, CurseForge `1520978` / `9016974`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `pack.mcmeta`.
