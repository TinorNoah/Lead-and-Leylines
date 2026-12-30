+++
path = "mods/irisshaders.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Iris Shaders

Iris Shaders (`iris`, `iris-neoforge-1.8.14-beta.1+mc1.21.1.jar`, `client` side, `LGPL-3.0-only`, authors `coderbot, IMS212`) is the pack's OptiFine-compatible shader loader integrated with Sodium (`0` TSV rows, `1009` outer jar files, `0` data, `33` assets, `705` main decompiled Java files).

## In this pack

- **Build:** `iris-neoforge-1.8.14-beta.1+mc1.21.1.jar` (`sha1:1bd129cf7bce65d6b1c0543045f0620c98a0f885`, CurseForge `455508` / file `8242804`, `side = "client"`, `pack/mods/irisshaders.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "iris"`, `version = "1.8.14-beta.1+mc1.21.1"`, `displayName = "Iris"`, `33`-line access transformer. Declares `[mods."sodium:options"] "mixin.features.render.world.sky" = false`.
- **Bundled jar-in-jar (`6` jars):** `glsl-transformer 3.0.0-pre3` (`252` files), `jcpp 1.4.14` (`33` files), plus `fabric-api-base`, `fabric-block-view-api-v2`, `fabric-renderer-api-v1 3.4.0+acb05a3919`, and `fabric-rendering-data-attachment-v1`.
- **Dependencies:** Requires `minecraft` `[1.21,1.21.1)` (`side = "CLIENT"`); marks `embeddium` incompatible.
- **Mixins (`7` registered configs in `neoforge.mods.toml`, `159` client mixins total, `0` common, `0` server):**
  - `mixins.iris.json` (`96`), `mixins.iris.compat.sodium.json` (`19`), `iris-batched-entity-rendering.mixins.json` (`18`), `mixins.iris.forge.json` (`11`), `mixins.iris.vertexformat.json` (`8`), `mixins.iris.compat.dh.json` (`4`), `mixins.iris.fantastic.json` (`3`).
  - The jar also ships `4` unregistered dev/fix/test mixin JSONs (`mixins.iris.bettermipmaps.json`, `mixins.iris.devenvironment.json`, `mixins.iris.fixes.maxfpscrash.json`, `mixins.iris.integrationtest.json`).
- **Pack override (`pack/config/iris.properties`):** Pins all `7` legacy Iris keys to defaults so shaders stay opt-in: `allowUnknownShaders=false`, `colorSpace=SRGB`, `disableUpdateMessage=false`, `enableDebugOptions=false`, `enableShaders=false`, `maxShadowRenderDistance=32`, `shaderPack=`. `pack/config/defaultoptions/keybindings.txt` also unbinds Iris shader reload (`R`) and toggle (`K`) (`docs/mods/configs.md:14`).
- **Doc drift:** `docs/audit_atm-10_phase1.md:100` still says Iris ships with no config, superseded by committed `pack/config/iris.properties`.

## Technical behaviour

- Parses and transforms GLSL shader packs via `glsl-transformer` and `jcpp`, disables Sodium's conflicting sky renderer option, and delegates newer settings (such as shadow distance) to Sodium's video-settings UI.
- `allowUnknownShaders=false` prevents unverified shader packs from misrendering alongside Colorwheel.

## Integrations

- **Sodium:** Paired with [Sodium](sodium.md); Iris disables Sodium's `mixin.features.render.world.sky`.
- **Colorwheel:** Required dependency of [Colorwheel](colorwheel.md) (`>= 1.8.0`).
- **Euphoria Patches & Iris Search:** Enhanced by [Euphoria Patches](euphoria-patches.md) and [Iris & Oculus Search](iris-search.md).

## Evidence

- `pack/mods/irisshaders.pw.toml` (`iris-neoforge-1.8.14-beta.1+mc1.21.1.jar`, sha1 `1bd129cf7bce65d6b1c0543045f0620c98a0f885`, CurseForge `455508` / `8242804`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and all `11` Iris mixin JSONs.
- `pack/config/iris.properties`.
