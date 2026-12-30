+++
path = "mods/moreculling.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# MoreCulling

MoreCulling (`moreculling`, `moreculling-neoforge-1.21.1-1.0.11.jar`, `client` side, `GPL-3.0-only`, authors `FX - PR0CESS, 1Foxy2`) adds extra blockstate, cloud, rain, sign-text, painting, beacon-beam, and item-frame culling with a Sodium config panel (`0` TSV rows, `157` outer jar files, `0` data, `18` assets, `117` main decompiled Java files).

## In this pack

- **Build:** `moreculling-neoforge-1.21.1-1.0.11.jar` (`sha1:ea5ea2c826af8d8d4682d6cd867acb8e8ea983e7`, CurseForge `630104` / file `9398803`, `side = "client"`, `pack/mods/moreculling.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "moreculling"`, `version = "1.0.11"`, `displayName = "More Culling"`, `16`-line access transformer. Registers Sodium config UI via `[modproperties.moreculling] "sodium:config_api_user" = "ca.fxco.moreculling.config.sodium.MoreCullingSodiumConfigBuilder"`.
- **Bundled jar-in-jar:** `mixinsquared-neoforge 0.2.0` (`3` files) and `conditional-mixin-neoforge 0.6.3` (`16` files; listed twice in `META-INF/jarjar/metadata.json`).
- **Mixins (`ca.fxco.moreculling.config.MixinConfigPlugin`, `required: true`, `defaultRequire = 1`):** `54` client mixins (`0` common, `0` server):
  - `moreculling.mixins.json`: `50` client.
  - `moreculling.neoforge.mixins.json`: `4` client (`models.BakedModelWrapper_compatMixin`, `models.ForwardingBakedModel_compatMixin`, `renderers.ItemRenderer_neoforgeFaceCullingMixin`, `compat.TFCLeavesBlockMixin`).
- **Pack first-launch default (`pack/config/defaultoptions/extra/config/moreculling.toml`):** `version = 1`, `enableSodiumMenu = true`, `cloudCulling = true`, `signTextCulling = true`, `rainCulling = true`, `useBlockStateCulling = true`, `useCustomItemFrameRenderer = true`, `itemFrameMapCulling = true`, `useItemFrameLOD = true`, `itemFrameLODRange = 16`, `useItemFrame3FaceCulling = true`, `itemFrame3FaceCullingRange = 2.0`, `paintingCulling = true`, `leavesCullingMode = "DEFAULT"`, `leavesCullingAmount = 2`, `includeMangroveRoots = false`, `endGatewayCulling = false`, `beaconBeamCulling = true`, `useOnModdedBlocksByDefault = true`, `[modCompatibility] minecraft = true`.

## Technical behaviour

- `leavesCullingMode` stays `"DEFAULT"` deliberately because `"FAST"` culls Ecliptic Seasons' winter snowy-leaf overlays between touching leaves (`docs/mods/configs.md:21`).
- `useCustomItemFrameRenderer = true` stays compatible with FastItemFrames, which only skips empty frames.

## Integrations

- **Sodium / Entity Culling:** Integrates into [Sodium](sodium.md)'s video menu and pairs with [Entity Culling](entityculling.md).
- **ModernFix:** `docs/audit/audit.md:122,132` documents a client resource-reload slowdown where MoreCulling interacts with [ModernFix](modernfix.md)'s `dynamic_resources`.

## Evidence

- `pack/mods/moreculling.pw.toml` (`moreculling-neoforge-1.21.1-1.0.11.jar`, sha1 `ea5ea2c826af8d8d4682d6cd867acb8e8ea983e7`, CurseForge `630104` / `9398803`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and `moreculling*.mixins.json`.
- `pack/config/defaultoptions/extra/config/moreculling.toml`.
