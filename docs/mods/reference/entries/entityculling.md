+++
path = "mods/entityculling.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Entity Culling

Entity Culling (`entityculling`, `entityculling-neoforge-1.12.3-mc1.21.1.jar`, `client` side, `tr7zw Protective License`, author `tr7zw`) uses asynchronous path-tracing to skip rendering and ticking occluded entities and block entities (`0` TSV rows, `80` outer jar files, `0` data, `21` assets, `44` main decompiled Java files).

## In this pack

- **Build:** `entityculling-neoforge-1.12.3-mc1.21.1.jar` (`sha1:70b0e98f8f44c7b2d00d9249a2c88b07ae2cf604`, direct ForgeCDN URL `files/10144/400/entityculling-neoforge-1.12.3-mc1.21.1.jar` with no `[update]` table in `pack/mods/entityculling.pw.toml`, `side = "client"`).
- **Metadata (`META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, `pack.mcmeta`):** `modId = "entityculling"`, `version = "1.12.3"`, `displayName = "EntityCulling"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack_format = 34`.
- **Bundled jar-in-jar:** `TRansition 1.0.29-1.21.1-neoforge-SNAPSHOT` (`454` decompiled files) and `TRender 1.0.18-1.21.1-neoforge-SNAPSHOT` (`104` decompiled files).
- **Dependencies:** Requires `minecraft` `[1.21.1]` and `neoforge` `[20.2,)`.
- **Mixins (`entityculling.mixins.json`, `required: true`, `defaultRequire = 1`):** `12` client (`BlockEntityRenderDispatcherMixin`, `WorldRendererMixin`, `EntityRendererMixin`, `CullableMixin`, `DebugHudMixin`, `ClientWorldMixin`, `DebugScreenEntriesAccessor`, `LivingEntityRendererAccessor`, `DisplayAccessor`, `LevelChunkSectionMixin`, `LivingEntityAccessor`, `ShulkerAccessor`), `0` common, `0` server.
- **Pack first-launch default (`pack/config/defaultoptions/extra/config/entityculling.json`):** `configVersion: 9`, `safeMode: true`, `renderNametagsThroughWalls: true`, `tracingDistance: 128`, `sleepDelay: 10`, `hitboxLimit: 50`, `captureRate: 5`, `tickCulling: true`, `blockEntityFrustumCulling: true`, `solidLeaves: false`, `skipEntityCulling: false`, `skipBlockEntityCulling: false`, `forceDisplayCulling: false`, `disableF3: false`, `debugMode: false`, plus `7` `blockEntityWhitelist` entries (including `create:rope_pulley`, `create:hose_pulley`, `minecraft:beacon`, `betterend:eternal_pedestal`), `3` `entityWhitelist` entries, and `45` `tickCullingWhitelist` entries (including `create:contraption`, `create:gantry_contraption`, `createbigcannons:cannon_carriage`, vanilla boats, and display entities).
- **Doc drift:** `docs/mods/performance.md:39` still lists `entityculling-neoforge-1.11.3-mc1.21.1.jar`, whereas the installed jar is `1.12.3`.

## Technical behaviour

- Performs async ray/path-tracing from the camera across chunks to flag occluded entities and block entities as culled before rendering, while honoring whitelists for large/animated or cutscene entities.

## Evidence

- `pack/mods/entityculling.pw.toml` (`entityculling-neoforge-1.12.3-mc1.21.1.jar`, sha1 `70b0e98f8f44c7b2d00d9249a2c88b07ae2cf604`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, and `entityculling.mixins.json`.
- `pack/config/defaultoptions/extra/config/entityculling.json`.
