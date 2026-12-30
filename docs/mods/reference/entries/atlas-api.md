+++
path = "mods/atlas-api.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# Atlas API

Atlas API (`atlas_api`, `atlas_api-1.21.1-1.2.0.jar`, `both` sides) provides a runtime dynamic texture atlas registry and two NeoForge item model geometry loaders that render layered sprites from those atlases. It registers no items, blocks, entities, recipes, commands, configs, mixins, or lang keys (`0` TSV rows; `10` decompiled Java files).

Required dependencies in `META-INF/neoforge.mods.toml`: `neoforge` (`[21.0.0-beta,)`) and `minecraft` (`[1.21.1,1.21.2)`). Author: `Iron431`. License: `All Rights Reserved`. Bundled JarJar libraries: none.

## In this pack

- **Overrides and configs:** None under `pack/kubejs/`, `pack/global_packs/`, `pack/config/`, or runtime config directories.
- **Role:** Installed strictly as a required library for [irons-jewelry](irons-jewelry.md).

### Problems found

- None found.

## Technical behaviour

- **Mixins:** None.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens 4 client targets: `SpriteSourceList(List)` constructor, `TextureAtlas.getHeight()`, `TextureAtlas.getWidth()`, and `ItemOverrides.BakedOverride.model`.
- **Registry (`AtlasApiRegistry`):** Registers `atlas_api:asset_handler` (`ASSET_HANDLER_REGISTRY_KEY`, default key `atlas_api:empty`). Each `AssetHandler` supplies sprite sources (`buildSpriteSources()`), per-stack baking layers (`makeBakedModelPreparations(...)`), a cache key (`modelId(...)`), and derives its atlas location as `atlas/<handler_path>`.
- **Lifecycle (`AtlasApi`, `ClientManager`, `DynamicAtlas`):**
  - Registers `ClientManager` as a client resource reload listener; on reload, already-built `DynamicAtlas` instances rebuild their contents and `MODEL_CACHE` clears.
  - On `ClientPlayerNetworkEvent.LoggingIn`, builds custom contents for every registered `AssetHandler` atlas. On `LoggingOut`, clears texture data and resets `MODEL_CACHE`.
  - `DynamicAtlas extends TextureAtlas` stitches sprites synchronously via `SpriteLoader(location, maxSupportedTextureSize(), 128, 128)` (also lazily on first `getSprite(...)` if not built yet) and logs dimensions, sprite count, and build time in milliseconds.
- **Model geometry loaders (`RegisterGeometryLoaders`):**
  - `atlas_api:dynamic_model` (`DynamicAtlasModel.Loader`): Reads a `"handler"` resource location from model JSON, resolves per-`ItemStack` `modelId` at override resolution time, caches the baked `CompositeModel` per `(handler, modelId)`, sorts `ModelLayer` entries by `drawOrder` with optional `Transformation`, and renders with `NeoForgeRenderTypes.getUnsortedTranslucent(atlas)`.
  - `atlas_api:simple_model` (`SimpleAtlasModel.Loader`): Reads a base `BlockModel` plus `"handler"`, remaps its texture map entries onto the handler's atlas, lazily bakes on first `getRenderPasses(...)`, and renders with `RenderType.entityCutout(atlas)`.
- **Public API helpers:** `AtlasApiHelper.getAtlas(AssetHandler)`, `BakingPreparations(List<ModelLayer>)`, and `ModelLayer(ResourceLocation spriteLocation, int drawOrder, Optional<Transformation> transformation)`.

## Integrations

- **Dependents:** [irons-jewelry](irons-jewelry.md) (`irons_jewelry-1.21.1-2.0.3.jar`) declares a required dependency on `atlas_api` (`[1.21.1-1.1.0,1.21.1-2.0.0)`), registers `irons_jewelry:jewelry` (`JewelryAssetHandler`), and uses `atlas_api:dynamic_model` for `assets/irons_jewelry/models/item/necklace.json` and `ring.json`.

## Needs a runtime test

- None required for the library itself; dynamic jewelry icon rendering is covered by [irons-jewelry](irons-jewelry.md).

## Evidence

- `pack/mods/atlas-api.pw.toml` — CurseForge project `1145462` / file `6880789`, `atlas_api-1.21.1-1.2.0.jar`, `sha1:79487e97bd6dbbd6cfbdbcd4fbf1a7ac34fb8998`.
- Jar metadata (`.cache/mod-files/79487e97bd6dbbd6cfbdbcd4fbf1a7ac34fb8998`): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg` (26 total archive entries, no lang/data/assets/mixins).
- Decompiled source (`.cache/mod-reference/src/atlas-api/main/`, 10 files): `AtlasApi`, `AssetHandler`, `AtlasApiHelper`, `AtlasApiRegistry`, `BakingPreparations`, `ModelLayer`, `ClientManager`, `DynamicAtlas`, `DynamicAtlasModel`, `SimpleAtlasModel`.
- Dependent check: `irons_jewelry-1.21.1-2.0.3.jar` (`META-INF/neoforge.mods.toml`, `assets/irons_jewelry/models/item/necklace.json`, `ring.json`) and `.cache/mod-reference/src/irons-jewelry/main/io/redspace/ironsjewelry/registry/AssetHandlerRegistry.java`.
- Pack scan: `rg` across `pack/kubejs`, `pack/global_packs`, and `pack/config` returned no references; scan of all 676 available `pack/mods/*.pw.toml` jars confirmed `irons-jewelry` is the only mod declaring a dependency on `atlas_api`.
