+++
path = "shaderpacks/complementary-reimagined.pw.toml"
kind = "shader"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Complementary Shaders - Reimagined

Complementary Shaders - Reimagined (`ComplementaryReimagined_r5.10.1.zip`, `client` side) is an optional vanilla-styled Iris shader pack with native Colorwheel and Euphoria Patches support (`0` TSV rows, `447` total zip files).

## In this pack

- **Build:** `ComplementaryReimagined_r5.10.1.zip` (`sha1:7fc947d1e7032616e39d6adf8a7c5e6fc171b807`, CurseForge `627557` / file `10018745`, `side = "client"`, `pack/shaderpacks/complementary-reimagined.pw.toml`).
- **Contents (`447` files):** `shaders/shaders.properties`, `shaders/colorwheel.properties`, `shaders/pack.json`, `shaders/realtime.properties`, `block/dimension/entity/item.properties`, `shaders/lib` (`166`), `shaders/program` (`34`), `shaders/lang` (`1`), plus `License.txt` and `HOW TO INSTALL.txt`.
- **Profiles (`shaders/lang/en_US.lang`):** `POTATO`, `VERYLOW`, `LOW`, `MEDIUM`, `HIGH` (Default), `VERYHIGH`, `ULTRA`, `COMPLEMENTARY`.
- **Default state:** Opt-in under [Iris Shaders](irisshaders.md) (`pack/config/iris.properties` pins `enableShaders=false` and `shaderPack=`). Used as Scenario D in `docs/audit/ingame-benchmark.md:15`.
- **Doc drift:** `docs/mods/performance.md:96` still lists `Complementary r5.9.3`, whereas the installed zip is `r5.10.1`.

## Integrations

- **Euphoria Patches & Colorwheel:** Automatically patchable by [Euphoria Patches](euphoria-patches.md) and ships `shaders/colorwheel.properties` for [Colorwheel](colorwheel.md).

## Evidence

- `pack/shaderpacks/complementary-reimagined.pw.toml` (`ComplementaryReimagined_r5.10.1.zip`, sha1 `7fc947d1e7032616e39d6adf8a7c5e6fc171b807`, CurseForge `627557` / `10018745`, `side = "client"`).
- Zip structure, `shaders/shaders.properties`, and `shaders/lang/en_US.lang`.
- `pack/config/iris.properties`.
