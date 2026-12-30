+++
path = "mods/badoptimizations.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# BadOptimizations

BadOptimizations (`badoptimizations`, `BadOptimizations-3.0.1-1.20.6-1.21.8.jar`, `client` side, `ISC`, author `Thosea`) applies non-rendering client-side micro-optimizations such as lightmap caching, renderer lookup caching, and skipping idle debug/particle/toast work (`0` TSV rows, `0` data files, `0` asset files, `74` decompiled Java files).

## In this pack

- **Build:** `BadOptimizations-3.0.1-1.20.6-1.21.8.jar` (`sha1:80bcb46057b0f7b8c0e4995f5408d894af994257`, CurseForge `949555` / file `9858852`, `side = "client"`, `pack/mods/badoptimizations.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "badoptimizations"`, `version = "3.0.1"`, `displayName = "BadOptimizations"`, `pack_format = 1`, `3`-line access transformer.
- **Dependencies:** Requires `minecraft` `[1.20.6,1.21.8]`.
- **Mixins (`badoptimizations-forge.mixins.json`, `required: false`, `defaultRequire = 0`, plugin `me.thosea.badoptimizations.forge.mixin.BOMixinPlugin`):** `21` client mixins (`0` common, `0` server): `configerror.MixinClientPacketListener`, `debughud.MixinDebug`, `debugrender.MixinBeeDebugRenderer`, `debugrender.MixinBrainDebugRenderer`, `debugrender.MixinGameEventDebugRenderer`, `debugrender.MixinGameTestDebugRenderer`, `fov.MixinAbstractClientPlayer`, `lightmap.MixinLightTexture`, `particle.MixinParticleEngine`, `renderblockentity.MixinBlockEntityRenderDispatcher`, `renderblockentity.MixinBlockEntityType`, `renderentity.MixinAbstractClientPlayer`, `renderentity.MixinEntity`, `renderentity.MixinEntityRendererDispatcher`, `renderentity.MixinEntityType`, `skyangle.MixinLevel`, `skyangle.MixinLevelTimeAccess`, `skycolor.MixinClientLevel`, `toast.newv.MixinToastManager`, `toast.oldv.MixinToastManager`, `tutorial.MixinTutorial`. The multi-loader jar also ships an unused `badoptimizations-fabric.mixins.json` (`21` client).
- **Pack override (`pack/config/badoptimizations.txt`):** Sets **`enable_sky_color_caching: false`** (required pack rule in `docs/mods/rules.md:66`, `docs/mods/configs.md:24`, `docs/mods/performance.md:36`). Other key settings stay enabled: `enable_lightmap_caching: true` (`lightmap_time_change_needed_for_update: 80`), `skycolor_time_change_needed_for_update: 3`, `enable_debug_renderer_disable_if_not_needed: true`, `enable_particle_manager_optimization: true`, `enable_toast_optimizations: true`, `enable_sky_angle_caching_in_worldrenderer: true`, `enable_entity_renderer_caching: true`, `enable_block_entity_renderer_caching: true`, `enable_entity_flag_caching: true`.

## Technical behaviour

- Caches lightmap updates across ticks (`lightmap_time_change_needed_for_update: 80`), caches `getSkyAngle` per frame, stores entity and block-entity renderers directly on their type objects instead of `HashMap` lookups, and short-circuits empty debug renderers, particle ticks, and toast managers.
- All configuration toggles require a game restart; `BOMixinPlugin` skips mixins whose config flags are disabled.

## Integrations

- **Epic Fight:** `enable_sky_color_caching` is deliberately forced `false` in `pack/config/badoptimizations.txt` so `skycolor.MixinClientLevel` is not applied — its `ClientLevel.<init>` injection calls virtual `getBiomeManager()` before Epic Fight's `FakeLevel.<init>` assigns `refLevel` (`BadOptimizations#108`).

## Evidence

- `pack/mods/badoptimizations.pw.toml` (`BadOptimizations-3.0.1-1.20.6-1.21.8.jar`, sha1 `80bcb46057b0f7b8c0e4995f5408d894af994257`, CurseForge `949555` / `9858852`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `badoptimizations-forge.mixins.json`, and `pack/config/badoptimizations.txt`.
- Pack notes in `docs/mods/rules.md:66`, `docs/mods/configs.md:24`, and `docs/mods/performance.md:36`.
