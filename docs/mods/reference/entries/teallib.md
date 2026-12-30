+++
path = "mods/teallib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Teal Lib

Teal Lib (`teallib`, `teallib-1.3.teal.jar`, `both` sides, All Rights Reserved, author `_Ninni`) is a shared library supplying animation helpers, data-driven mob variants, mob-in-item storage, and minor bucket/model tweaks (`1` data ID across `2` TSV rows, `5` data files, `8` asset files, `5` lang keys, `64` decompiled source files).

## In this pack

- **Build:** `teallib-1.3.teal.jar` (`sha1:b186cdfd311158858429e494ecd11e2157274eff`, CurseForge `1597849` / file `8507094`, `side = "both"`, `pack/mods/teallib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "teallib"`, `version = "1.3.teal"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.1.234,)`, `BOTH`) and `minecraft` (`[1.21.1]`, `BOTH`).
- **Mixins (`teallib.mixins.json`, `defaultRequire = 1`):** `4` common (`AxolotlMixin`, `MobBucketItemMixin`, `accessor.HierarchicalModelAccessor`, `accessor.TropicalFishAccessor`), `2` client (`accessor.EntityAccessor`, `client.AxolotlModelMixin`), `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/teallib-client.toml`):** `[vanilla_changes]` `bucket_tooltip = true`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Mannequin | `teallib:mannequin` | Library entity (`misc`, health `20`) and matching item (`teallib:mannequin`). |

## Technical behaviour

- Exposes axolotl/tropical-fish variant accessors and adds bucket tooltips via `MobBucketItemMixin` when `bucket_tooltip = true`.

## Integrations

- Standalone shared dependency library; no declared mod integrations.

## Evidence

- `pack/mods/teallib.pw.toml` (`teallib-1.3.teal.jar`, sha1 `b186cdfd311158858429e494ecd11e2157274eff`, CurseForge `1597849` / `8507094`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `teallib.mixins.json`.
- `docs/mods/reference/data/teallib.tsv` and runtime `config/teallib-client.toml`.
