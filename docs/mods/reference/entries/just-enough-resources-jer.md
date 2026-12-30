+++
path = "mods/just-enough-resources-jer.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Just Enough Resources (JER)

Just Enough Resources (JER) (`jeresources`, `JustEnoughResources-NeoForge-1.21.1-1.6.0.66.jar`, `client` only, `'Don't Be a Jerk' non-commercial care-free license`, author `way2muchnoise`) adds mob drop, dungeon loot, and resource distribution views to JEI (`0` TSV rows, `146` lang keys including `7` tooltip/description/message/advancement keys).

## In this pack

- **Build:** `JustEnoughResources-NeoForge-1.21.1-1.6.0.66.jar` (`sha1:a4a0014003c87eeed0e812088a9ecde76140b155`, CurseForge `240630` / file `9452611`, `side = "client"`, `pack/mods/just-enough-resources-jer.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `version = "1.6.0.66"`, `pack_format = 15` (`"JER"`), `0` mixins.
- **Dependencies:** Requires `jei` (`[16.0.0,)`, `BOTH`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`jeresources-common.toml`):** `itemsPerColumn = 4`, `itemsPerRow = 4`, `diyData = true`, `showDevData = false`, `enchantsBlacklist = ["flimflam", "soulBound"]`, `hiddenTabs = []`, `dimensionsBlacklist = [-11]`, `disableLootManagerReloading = false`.

## Technical behaviour

- Pure client-side JEI plugin (`126` decompiled source files in `.cache/mod-reference/src/just-enough-resources-jer/main`) kept for mob drops and dungeon loot while worldgen viewer mods remain excluded (`docs/mods/deferred.md:30`).
- **Doc drift (`docs/mods/utility.md:37`):** Still lists `JustEnoughResources-NeoForge-1.21.1-1.6.0.17.jar`; the pack installs `1.6.0.66`.

## Integrations

- **Required:** [Just Enough Items (JEI)](jei.md).
- Paired with [JEI Stuff](jei-stuff.md) for supplementary JEI info pages.

## Evidence

- `pack/mods/just-enough-resources-jer.pw.toml` (`JustEnoughResources-NeoForge-1.21.1-1.6.0.66.jar`, sha1 `a4a0014003c87eeed0e812088a9ecde76140b155`, CurseForge `240630` / `9452611`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and runtime `config/jeresources-common.toml`.
