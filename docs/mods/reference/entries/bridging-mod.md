+++
path = "mods/bridging-mod.pw.toml"
kind = "client"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Bridging Mod

Bridging Mod (`bridgingmod`, `BridgingMod-2.6.2+1.21.1.neoforge-release.jar`, `client` side, MIT, author `CG360`) adds Bedrock/Quark-style reacharound bridging assist, crosshair hints, and outline rendering. It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.1,)`, `minecraft` `[1.21.1,)`, `yet_another_config_lib_v3` `[3.6.2+1.21,)` (declared with legacy `mandatory = true`, `side = "CLIENT"`). Optional dependency: `dynamiccrosshair` `[9.3,)`. `displayTest = "IGNORE_ALL_VERSION"`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default client config (`bridgingmod.json` in Prism instance config, no pack override):**
  - `enableBridgingAssist = true`, **`onlyBridgeWhenCrouched = false`** (assists even while standing upright, unlike the catalog blurb "while sneaking").
  - `minBridgeDistance = 20.0`, `minBridgeDistanceHorizontal = 1.0`, `minBridgeDistanceVertical = 0.1`, `delayPostBridging = 4`.
  - `supportedBridgeAxes = "BOTH"`, `supportedBridgeAxesWhenCrouched = "FALLBACK"`, `bridgingAdjacency = "CORNERS"`, `bridgingSnapStrength = 1.0`.
  - `skipTorchBridging = true`, `enableSlabAssist = true`, `enableNonSolidReplace = true`.
  - Visuals: `showCrosshair = true`, `showOutline = false`, `showDebugHighlight = true`, `perspectiveLock = "LET_BRIDGING_MOD_DECIDE"`.

## Technical behaviour

- **Client mixins (`bridgingmod.mixins.json`, 0 common, 3 client):** `CrosshairRenderingMixin`, `MinecraftClientMixin`, `OutlineRendererMixin`.
- **Lang:** 96 keys (`48` tooltip/description/message/advancement keys).

## Integrations

- **Required dependency:** [yacl](yacl.md) (`yet_another_config_lib_v3`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `BridgingMod-2.6.2+1.21.1.neoforge-release.jar` (`META-INF/neoforge.mods.toml`, `bridgingmod.mixins.json`).
- Config defaults: `bridgingmod.json` (Prism instance config).
