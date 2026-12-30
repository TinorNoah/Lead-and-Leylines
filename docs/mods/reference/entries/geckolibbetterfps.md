+++
path = "mods/geckolibbetterfps.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# GeckolibBetterFPS

GeckolibBetterFPS (`gbf`, `gbf-1.21.1-1.1.0.jar`, `client` side, `GNU LGPL 3.0`, author `MoePus`) accelerates GeckoLib animation evaluation, Molang parsing, and entity/armor rendering (`0` TSV rows, `97` outer jar files, `0` data, `0` assets, `48` main decompiled Java files).

## In this pack

- **Build:** `gbf-1.21.1-1.1.0.jar` (`sha1:8d56485a72cbf6a3a36c2a3609b5622a18f20098`, CurseForge `1455983` / file `10270403`, `side = "client"`, `pack/mods/geckolibbetterfps.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "gbf"`, `version = "1.1.0"`, `displayName = "GeckoBetterFPS"`, `pack_format = 34`, `1`-line access transformer. Bundles `mixinlite 0.2.0` (`21` decompiled files).
- **Dependencies:** Requires `neoforge` `[21.1.262,)`, `minecraft` `[1.21.1,1.22)`, `geckolib` `[4.9.6,5)`, and `sodium` `[0.8.15,)` (`side = "CLIENT"`); optional `iris` `[1.8.14-beta.1,)` (`side = "CLIENT"`).
- **Mixins (`gbf.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.moepus.gbf.MixinPlugin`):** `5` common (`AnimatableManagerAccessor`, `AnimationControllerMixin`, `AnimationProcessorMixin`, `BoneAnimationQueueMixin`, `MolangParserMixin`) + `5` client (`BakedModelFactoryBuiltinMixin`, `GeoArmorRendererMixin`, `GeoRendererBonePlanMixin`, `GeoRendererMixin`, `RenderUtilsMixin`) = `10` mixins (`0` server).
- **Pack overrides:** None under `pack/config/`.
- **Doc drift:** `docs/mods/performance.md:63` still lists `gbf-1.21.1-1.0.2.jar` (`Alpha 1.0.2`), whereas the installed jar is `1.1.0`.

## Technical behaviour

- Replaces hot GeckoLib animation-controller, Molang-parser, bone-queue, and geo-renderer paths with faster compiled/planned bone execution.

## Integrations

- **Sodium / Iris / GeckoLib:** Requires [Sodium](sodium.md) `>= 0.8.15` and GeckoLib `[4.9.6,5)`; declares optional compatibility with [Iris Shaders](irisshaders.md) `>= 1.8.14-beta.1`.

## Evidence

- `pack/mods/geckolibbetterfps.pw.toml` (`gbf-1.21.1-1.1.0.jar`, sha1 `8d56485a72cbf6a3a36c2a3609b5622a18f20098`, CurseForge `1455983` / `10270403`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, and `gbf.mixins.json`.
