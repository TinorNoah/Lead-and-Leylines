+++
path = "mods/just-enough-professions-jep.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Just Enough Professions (JEP)

Just Enough Professions (JEP) (`justenoughprofessions`, `JustEnoughProfessions-neoforge-1.21.1-4.0.5.jar`, `client` only, MIT License, authors `Mrbysco, ShyNieke`) adds villager profession and workstation reference pages to JEI (`0` TSV rows, `1` lang key).

## In this pack

- **Build:** `JustEnoughProfessions-neoforge-1.21.1-4.0.5.jar` (`sha1:439ea1baa5e3065e36e0e57422f22403918bb59f`, CurseForge `417645` / file `7966681`, `side = "client"`, `pack/mods/just-enough-professions-jep.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `version = "${file.jarVersion}"` (`4.0.5`), `pack_format = 32` (`"Just Enough Professions resources"`), `0` mixins.
- **Dependencies:** Requires `jei` (`[19.3.1.22,)`, `BOTH`), `neoforge` (`[21.0.76-beta,)`, `BOTH`), and `minecraft` (`[1.21,1.22)`, `BOTH`).
- **Configs / pack overrides:** None shipped under `pack/` and no runtime config file generated.

## Technical behaviour

- Pure client-side JEI plugin (`12` decompiled source files in `.cache/mod-reference/src/just-enough-professions-jep/main`) that registers profession workstation entries in JEI.
- Note that the jar declares `side = "BOTH"` on its dependency block for `jei`, while the pack installs JEP as `side = "client"` because it only renders JEI information client-side.

## Integrations

- **Required:** [Just Enough Items (JEI)](jei.md).

## Evidence

- `pack/mods/just-enough-professions-jep.pw.toml` (`JustEnoughProfessions-neoforge-1.21.1-4.0.5.jar`, sha1 `439ea1baa5e3065e36e0e57422f22403918bb59f`, CurseForge `417645` / `7966681`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and dossier `.cache/mod-reference/kit/dossier/just-enough-professions-jep.md`.
