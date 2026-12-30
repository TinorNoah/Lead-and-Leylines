+++
path = "mods/ferritecore.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# FerriteCore

FerriteCore (`ferritecore`, `ferritecore-7.0.3-neoforge.jar`, `both` sides, `MIT`, author `malte0811`) reduces Minecraft's memory footprint by deduplicating blockstate caches, multipart models, baked quads, model resource locations, and empty data-component maps (`0` TSV rows, `0` data files, `0` asset files, `62` decompiled Java files).

## In this pack

- **Build:** `ferritecore-7.0.3-neoforge.jar` (`sha1:9563692efb708b6b568df27a01ec52f6311928ef`, CurseForge `429235` / file `7524151`, `side = "both"`, `pack/mods/ferritecore.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "ferritecore"`, `version = "7.0.3"`, `displayName = "Ferrite Core"`, `pack_format = 4`.
- **Dependencies:** Requires `neoforge` `[21.1.218,)` and `minecraft` `[1.21.1,1.22)`.
- **Mixins (`10` `.mixin.json` configs, `11` common + `9` client = `20` total, `0` server):**
  - `ferritecore.accessors.mixin.json` (`6` common, `1` client, no plugin): `ArrayVSAccess`, `BitSetDVSAccess`, `DiscreteVSAccess`, `SliceShapeAccess`, `SubShapeAccess`, `VoxelShapeAccess`, `BakedQuadAccess`.
  - `ferritecore.blockstatecache.mixin.json` (`2` common): `BlockStateBaseMixin`, `BlockStateCacheMixin`.
  - `ferritecore.datacomponents.mixin.json` (`1` common): `PatchedDataComponentMapMixin`.
  - `ferritecore.dedupbakedquad.mixin.json` (`1` client): `SimpleModelBuilderMixin`.
  - `ferritecore.dedupmultipart.mixin.json` (`2` client): `MixinMultipartBuilder`, `MixinMultipartModel`.
  - `ferritecore.fastmap.mixin.json` (`1` common): `FastMapStateHolderMixin`.
  - `ferritecore.modelsides.mixin.json` (`1` client): `SimpleBakedModelMixin`.
  - `ferritecore.mrl.mixin.json` (`1` client): `ModelResourceLocationMixin`.
  - `ferritecore.predicates.mixin.json` (`3` client): `AndConditionMixin`, `KeyValueConditionMixin`, `OrConditionMixin`.
  - `ferritecore.threaddetec.mixin.json` (`1` common): `PalettedContainerMixin`.
- **Pack override (`pack/config/ferritecore-mixin.toml`):** Pins all `12` mod defaults explicitly so updates cannot change memory behaviour:
  - Off (`false`): `compactFastMap`, `useSmallThreadingDetector`, `populateNeighborTable`.
  - On (`true`): `cacheMultipartPredicates`, `multipartDeduplication`, `blockstateCacheDeduplication`, `dataComponentPatch`, `modelResourceLocations`, `modelSides`, `replaceNeighborLookup`, `replacePropertyMap`, `bakedQuadDeduplication`.

## Technical behaviour

- `useSmallThreadingDetector` stays `false` deliberately to avoid rare multi-threaded chunk-access crashes; `compactFastMap` and `populateNeighborTable` stay `false` to preserve speed and low memory without extra overhead.
- Each feature module (all configs except `accessors`) uses its own `Config` mixin plugin to toggle application from `ferritecore-mixin.toml`.

## Evidence

- `pack/mods/ferritecore.pw.toml` (`ferritecore-7.0.3-neoforge.jar`, sha1 `9563692efb708b6b568df27a01ec52f6311928ef`, CurseForge `429235` / `7524151`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and all `10` `ferritecore.*.mixin.json` files.
- `pack/config/ferritecore-mixin.toml`.
