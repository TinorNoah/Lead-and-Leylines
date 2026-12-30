+++
path = "shaderpacks/complementary-unbound.pw.toml"
kind = "shader"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Complementary Shaders - Unbound

Complementary Shaders - Unbound (`ComplementaryUnbound_r5.10.1.zip`, `client` side) is an optional realistic-style Iris shader pack with native Colorwheel and Euphoria Patches support (`0` TSV rows, `447` total zip files).

## In this pack

- **Build:** `ComplementaryUnbound_r5.10.1.zip` (`sha1:25b3b06a6101c1e401e1d4074beaa9b23fe77cc5`, CurseForge `385587` / file `10018768`, `side = "client"`, `pack/shaderpacks/complementary-unbound.pw.toml`).
- **Contents (`447` files):** Same layout as Reimagined (`shaders/shaders.properties`, `shaders/colorwheel.properties`, `shaders/pack.json`, `shaders/realtime.properties`, `block/dimension/entity/item.properties`, `shaders/lib` `166`, `shaders/program` `34`, `shaders/lang` `1`, `License.txt`, `HOW TO INSTALL.txt`).
- **Profiles (`shaders/lang/en_US.lang`):** `POTATO`, `VERYLOW`, `LOW`, `MEDIUM`, `HIGH` (Default), `VERYHIGH`, `ULTRA`, `COMPLEMENTARY`.
- **Default state:** Opt-in under [Iris Shaders](irisshaders.md) (`pack/config/iris.properties` pins `enableShaders=false` and `shaderPack=`).
- **Doc drift:** `docs/mods/performance.md:96` still lists `Complementary r5.9.3`, whereas the installed zip is `r5.10.1`.

## Integrations

- **Euphoria Patches & Colorwheel:** Automatically patchable by [Euphoria Patches](euphoria-patches.md) and ships `shaders/colorwheel.properties` for [Colorwheel](colorwheel.md).

## Evidence

- `pack/shaderpacks/complementary-unbound.pw.toml` (`ComplementaryUnbound_r5.10.1.zip`, sha1 `25b3b06a6101c1e401e1d4074beaa9b23fe77cc5`, CurseForge `385587` / `10018768`, `side = "client"`).
- Zip structure, `shaders/shaders.properties`, and `shaders/lang/en_US.lang`.
- `pack/config/iris.properties`.
