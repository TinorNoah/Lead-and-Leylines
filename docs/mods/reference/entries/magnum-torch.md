+++
path = "mods/magnum-torch.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Magnum Torch

Magnum Torch (`magnumtorch`, `MagnumTorch-v21.1.1-1.21.1-NeoForge.jar`, `both` sides, `MPL-2.0`, author `Fuzs`) adds three area-denial torches preventing natural mob spawns around bases (`3` items, `11` data files, `23` asset files, `13` lang keys, `23` decompiled source files).

## In this pack

- **Build:** `MagnumTorch-v21.1.1-1.21.1-NeoForge.jar` (`sha1:e507e0c5c0008d541da9f1f64842446c4ecb9d1f`, CurseForge `593981` / file `7359251`, `side = "both"`, `pack/mods/magnum-torch.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "magnumtorch"`, `version = "21.1.1"`, `displayTest = "MATCH_VERSION"`, `pack_format = 34`.
- **Dependencies:** Requires `neoforge` (`[21.1.21,)`), `minecraft` (`[1.21.1]`), and `puzzleslib`.
- **Mixins (`defaultRequire = 1`):** `magnumtorch.common.mixins.json` (`1` common `ServerLevelMixin`); `magnumtorch.neoforge.mixins.json` (empty).
- **Pack overrides:** None under `pack/config/`; featured in `pack/config/ftbquests/quests/chapters/useful_mods.snbt`.
- **Runtime config (`config/magnumtorch-server.toml`):**
  - Diamond: `4×2` chunk `ELLIPSOID`, blocks `monster` spawns from `natural`, `patrol`, and `structure`.
  - Emerald: `8×4` chunk `CUBOID`, blocks `creature` spawns from `natural` and `event`.
  - Amethyst: `4×2` chunk `ELLIPSOID`, blocks `aquatic` spawns from `natural`.

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Amethyst Magnum Torch | `magnumtorch:amethyst_magnum_torch` | Obtain: recipe crafting_shaped×1 [magnumtorch:amethyst_magnum_torch]; mined magnumtorch:amethyst_magnum_torch |
| Diamond Magnum Torch | `magnumtorch:diamond_magnum_torch` | Obtain: recipe crafting_shaped×1 [magnumtorch:diamond_magnum_torch]; mined magnumtorch:diamond_magnum_torch |
| Emerald Magnum Torch | `magnumtorch:emerald_magnum_torch` | Obtain: recipe crafting_shaped×1 [magnumtorch:emerald_magnum_torch]; mined magnumtorch:emerald_magnum_torch |

## Technical behaviour

- Intercepts server-side spawn placement via `ServerLevelMixin` inside each torch's configured chunk shape; spawners, eggs, and summoned mobs are left unblocked by default.

## Integrations

- **Required:** [Puzzles Lib](puzzles-lib.md).
- **Quests:** `pack/config/ftbquests/quests/chapters/useful_mods.snbt`.

## Evidence

- `pack/mods/magnum-torch.pw.toml` (`MagnumTorch-v21.1.1-1.21.1-NeoForge.jar`, sha1 `e507e0c5c0008d541da9f1f64842446c4ecb9d1f`, CurseForge `593981` / `7359251`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `magnumtorch.common.mixins.json`, and runtime `.cache/mod-reference/server-config/magnumtorch-server.toml`.
- `docs/mods/reference/data/magnum-torch.tsv` (`3` rows).
