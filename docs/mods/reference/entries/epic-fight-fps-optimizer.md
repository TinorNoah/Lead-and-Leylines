+++
path = "mods/epic-fight-fps-optimizer.pw.toml"
kind = "performance"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Epic Fight FPS Optimizer

Epic Fight FPS Optimizer (`epicfightoptimizer`, `EpicFight-FPS-Optimizer-1.21.1-NeoForge-v1.0.3.jar`, `client` side, All Rights Reserved, author `Lord yelbegen`) reduces Epic Fight client-side rendering cost by falling back to vanilla models at distance, behind the camera, or behind opaque blocks while culling trails and afterimages. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `EpicFight-FPS-Optimizer-1.21.1-NeoForge-v1.0.3.jar` (`side = "client"`, `pack/mods/epic-fight-fps-optimizer.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:61`.
- **Pack overrides:** None under `pack/config/`. Generated client runtime config lives at `config/epicfightoptimizer-client.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** `displayTest = "IGNORE_SERVER_VERSION"`. Required `neoforge` `[21.1.250,)`, `minecraft` `[1.21.1,)`, `epicfight` `[21.17.3.1,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)); optional `configured` `[2.6.3,)`. All `side = "CLIENT"`. No access transformer and no nested JarJar libraries.
- **Mixins (`mixins.epicfightoptimizer.json`, `JAVA_21`, `defaultRequire = 1`):** `0` common, `0` server, `7` client (`AdrenalineAfterimageProviderMixin`, `AnimationTrailProviderMixin`, `LivingEntityPatchMixin`, `PatchedEntityRendererMixin`, `ProjectileTrailProviderMixin`, `RenderEngineEventsMixin`, `WhiteAfterimageProviderMixin`).
- **Client runtime config defaults (`epicfightoptimizer-client.toml`):** `enabled = true`; `[entity_rendering]`: `useVanillaModelsAtDistance = true`, `vanillaModelDistance = 32.0`, `useVanillaModelsBehindCamera = true`, `useVanillaModelsBehindWalls = true`, `visibilityCheckIntervalTicks = 1`, `visibilityBoundsExpansion = 0.5`, `visibilityTransparentBlocks = []`, `optimizeMobs = true`.

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).

## Evidence

- `pack/mods/epic-fight-fps-optimizer.pw.toml` (`EpicFight-FPS-Optimizer-1.21.1-NeoForge-v1.0.3.jar`, sha1 `5b71aeae17cec879a828cd7962ec098cc3cbf27f`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `mixins.epicfightoptimizer.json`.
- Client runtime config `epicfightoptimizer-client.toml`.
- `docs/mods/content.md:61`.
