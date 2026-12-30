+++
path = "mods/colorwheel.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Colorwheel

Colorwheel (`colorwheel`, `colorwheel-neoforge-1.3.3-mc1.21.1.jar`, `client` side, `LGPLv3`, author `djefrey`) allows Flywheel-rendered Create contraptions and machines to render properly under Iris shader packs (`0` TSV rows, `290` jar files, `0` data, `55` assets, `165` decompiled Java files).

## In this pack

- **Build:** `colorwheel-neoforge-1.3.3-mc1.21.1.jar` (`sha1:e23a8b2ca78420b438d48a945c9e9e5ae4351f65`, CurseForge `1254143` / file `10058304`, `side = "client"`, `pack/mods/colorwheel.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "colorwheel"`, `version = "1.3.3+mc1.21.1"`, `displayName = "Colorwheel"`.
- **Dependencies:** Requires `neoforge` `[21.1,)`, `minecraft` `[1.21.1,)`, and `iris` `[1.8.0,)` (`CLIENT`); optional `flywheel` `[1.0.0,2.0.0)` (`BEFORE`), `colorwheel_patcher` `[1.0.0,)`, and `sable` `[1.1.1,)`; marks `irisflw` incompatible (`"Mixin conflict with Iris Flywheel Compat"`).
- **Mixins (plugin `dev.djefrey.colorwheel.MixinPlugin`, `required: true`, `defaultRequire = 1`):** `29` common + `5` client = `34` mixins (`0` server):
  - `colorwheel.mixins.json`: `23` common + `5` client.
  - `colorwheel.neoforge.mixins.json`: `6` common (`create.ClientEventsMixin`, `flw.v10000.BakedModelBuffererMixin`, `flw.v10006.NeoforgeMeshEmitterMixin`, `mc.BlockRenderDispatcherMixin`, `mc.ModelBlockRendererMixin`, `ponder.NeoForgePonderClientMixin`).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Provides a shader-aware Flywheel backend bridging Create's instanced rendering and Ponder scenes with Iris shader pipelines.

## Integrations

- **Colorwheel Patcher:** Paired with [Colorwheel Patcher](colorwheel-patcher.md) to autopatch supported shader packs.
- **Create Better FPS:** Documented as compatible in `docs/mods/performance.md:57`.

## Evidence

- `pack/mods/colorwheel.pw.toml` (`colorwheel-neoforge-1.3.3-mc1.21.1.jar`, sha1 `e23a8b2ca78420b438d48a945c9e9e5ae4351f65`, CurseForge `1254143` / `10058304`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `colorwheel.mixins.json`, and `colorwheel.neoforge.mixins.json`.
