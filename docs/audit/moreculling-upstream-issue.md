# [1.21.1 NeoForge] `MoreCulling 1.0.11` eagerly calls `getBlockModel(state)` on all non-occluding `BlockState`s during resource reload, bypassing `ModernFix dynamic_resources`

> **Draft only — not posted.**

## Environment
- **Minecraft / Loader:** `1.21.1` / NeoForge `21.1.267`
- **MoreCulling:** `1.0.11` (`moreculling-neoforge-1.21.1-1.0.11.jar`)
- **ModernFix:** `5.28.0+mc1.21.1` (`mixin.perf.dynamic_resources=true`)
- **Mod count:** `643` mods (large kitchen-sink / tech / content pack)

## Problem Description
During resource reload, `MoreCulling` registers a `ResourceManagerReloadListener` (`Minecraft_managersMixin`) that unconditionally iterates every `BlockState` in `Block.BLOCK_STATE_REGISTRY` and calls `moreculling$initShapeCache()`, which synchronously calls `blockRenderManager.getBlockModel(state)` on `Render thread` for every state with `canOcclude == false`.

Even when `ModernFix` `mixin.perf.dynamic_resources=true` is enabled to defer unbaked/baked blockstate loading until actually needed in-world or in an inventory, this reload listener forces `ModernFix`'s `DynamicOverridableMap` (`BlockModelShaperMixin`) to resolve and bake all non-occluding blockstates up front on `Render thread`.

## Bytecode Evidence (`moreculling-neoforge-1.21.1-1.0.11.jar`)
- `ca.fxco.moreculling.mixin.Minecraft_managersMixin.moreculling$onBlockRenderManagerInitialized` registers:
  - `lambda$moreculling$onBlockRenderManagerInitialized$1` -> `Block.BLOCK_STATE_REGISTRY.forEach(s -> s.moreculling$initShapeCache())`
- `ca.fxco.moreculling.mixin.models.cullshape.BlockStateBase_cullShapeMixin.moreculling$initShapeCache()`:
  - When `!this.canOcclude && MoreCulling.blockRenderManager != null`, calls `MoreCulling.blockRenderManager.getBlockModel(this.asState()).moreculling$getCullingShape(...)` on every non-occluding `BlockState`, with no config check (`useBlockStateCulling` / `useOnModdedBlocksByDefault` is not consulted to skip the sweep) and no lazy deferral.

## Measured 3-Run A/B Impact (`8192 MiB`, `16 GiB` macOS `arm64`)
Comparing identical 3-run client boots with vs without `moreculling-neoforge-1.21.1-1.0.11.jar`:

| Metric | With `MoreCulling 1.0.11` (3 runs) | Without `MoreCulling` (3 runs) | Delta |
|---|---:|---:|---|
| `BlockStateModelLoader` missing-blockstate warnings | **`2,074`** (`fdbosses`, `industrialforegoing`, `hephaestus`, `reinhardtshbm`, etc.) | **`0`** | **`-2,074` warnings** |
| Post-shader → title window (mean) | `107.56 s` (`99.20 s`, `104.81 s`, `118.66 s`) | `101.13 s` (`95.00 s`, `106.67 s`, `101.73 s`) | **`-6.43 s`** in reload phase |
| Full `ModLauncher → Title` (mean / median) | `273.93 s / 282.70 s` | `294.65 s / 284.04 s` | Within noise / OS swap variance |

Note: While the eager sweep adds ~`6.4 s` during reload in this pack (the rest of the `~101 s` window is other mods' reload listeners), it defeats `ModernFix`'s lazy model-loading guarantee on every resource reload / `F3+T` and logs thousands of `BlockStateModelLoader` warnings for unbaked or fluid/placeholder blockstates that would otherwise never be loaded on the title screen.

## Suggested Fix
1. Populate `moreculling$cullingShapesByFace` **lazily on first query** (e.g., inside `getCullingShape` / `shouldAttemptToCull` when culling first encounters that `BlockState` during chunk meshing), resetting only a lightweight sentinel/invalidated flag on resource reload (`initShapeCache` clears cache to `null`/uninitialized instead of calling `getBlockModel(state)` for all `BLOCK_STATE_REGISTRY` entries).
2. Alternatively, gate `moreculling$initShapeCache()` so it only eagerly inspects models if the block already has a cached model or when `useBlockStateCulling` is enabled, avoiding synchronous `getBlockModel(state)` calls when `ModernFix dynamic_resources` is active.
