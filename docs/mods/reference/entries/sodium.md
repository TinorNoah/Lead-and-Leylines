+++
path = "mods/sodium.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Sodium

Sodium (`sodium`, `sodium-neoforge-0.8.15-mc1.21.1.jar`, `client` side, `Polyform-Shield-1.0.0`, authors `JellySquid (jellysquid3), IMS212`) is the pack's primary client chunk-meshing and rendering engine (`0` TSV rows, `84` outer jar files, `0` data, `0` assets, `50` outer + `585` nested mod decompiled Java files).

## In this pack

- **Build:** `sodium-neoforge-0.8.15-mc1.21.1.jar` (`sha1:68c5a80d9b4d9a11ff585862cc2ad4b5d44f1d2e`, CurseForge `394468` / file `10139633`, `side = "client"`, `pack/mods/sodium.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "sodium"`, `version = "0.8.15+mc1.21.1"`, `displayName = "Sodium"`, `provides = ["indium"]`, `"fabric-renderer-api-v1:contains_renderer" = true`.
- **Bundled jar-in-jar (`5` jars):** inner mod jar `net.caffeinemc.sodium-neoforge-0.8.15+mc1.21.1-mod.jar` (`585` decompiled files) plus `fabric-api-base 0.4.42+d1308ded19`, `fabric-block-view-api-v2 1.0.10+9afaaf8c19`, `fabric-renderer-api-v1 3.4.1+9125b6dc19`, and `fabric-rendering-data-attachment-v1 0.3.48+73761d2e19`.
- **Dependencies & incompatibilities:** Requires `minecraft` `1.21.1` and `neoforge` `[21.1.262,)` (`CLIENT`). Declares incompatible: `embeddium`, `iris (,1.8.13)`, `iceberg (,1.3.3)`, `veil (,4.5.3)`, and `simplebedrockmodel (,2.6.4)`.
- **Mixins (inside nested mod jar, `required: true`):** `99` client mixins (`0` common, `0` server):
  - `sodium-common.mixins.json`: `85` client (plugin `net.caffeinemc.mods.sodium.mixin.SodiumMixinPlugin`).
  - `sodium-neoforge.mixins.json`: `14` client.
- **Pack first-launch default (`pack/config/defaultoptions/extra/config/sodium-options.json`):** `weather_quality: "DEFAULT"`, `leaves_quality: "DEFAULT"`, `enable_vignette: true`, `use_closest_point_entity_sort: false`, `enable_memory_tracing: false`, `use_advanced_staging_buffers: true`, `cpu_render_ahead_limit: 3`, `chunk_builder_threads: 0`, `chunk_build_defer_mode: "ALWAYS"`, `animate_only_visible_textures: true`, `use_entity_culling: true`, `use_fog_occlusion: true`, `use_block_face_culling: true`, `quad_splitting_mode: "SAFE"`, `terrain_sorting_enabled: true`.
- **Doc drift:** `docs/mods/performance.md:40`, `docs/mods/configs.md:21`, and `docs/audit/audit.md:69` still mention `0.8.14-beta.2`, whereas the installed jar is `0.8.15+mc1.21.1`.

## Technical behaviour

- Replaces vanilla's chunk mesh builder, occlusion/fog/face culling, and rendering pipeline with multi-threaded vertex construction and modern OpenGL staging buffers, while exposing the Fabric Renderer API and Sodium config API for companion mods.

## Integrations

- **Required by:** [Sodium Extra](sodium-extra.md) (exact `0.8.15+mc1.21.1`), [Flerovium](flerovium.md), and [GeckolibBetterFPS](geckolibbetterfps.md).
- **Iris Shaders:** Paired with [Iris Shaders](irisshaders.md), which disables Sodium's `mixin.features.render.world.sky` via `[mods."sodium:options"]`.
- **MoreCulling:** Registers its video-settings page via Sodium's `config_api_user` ([MoreCulling](moreculling.md)).

## Evidence

- `pack/mods/sodium.pw.toml` (`sodium-neoforge-0.8.15-mc1.21.1.jar`, sha1 `68c5a80d9b4d9a11ff585862cc2ad4b5d44f1d2e`, CurseForge `394468` / `10139633`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and nested `sodium-*.mixins.json`.
- `pack/config/defaultoptions/extra/config/sodium-options.json`.
