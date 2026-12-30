+++
path = "mods/sound-physics-remastered.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Sound Physics Remastered

Sound Physics Remastered (`sound_physics_remastered`, `sound-physics-remastered-neoforge-1.21.1-1.5.5.jar`, `client` side, GPL license, authors `Sonic Ether, vlad2305m, Max Henkel`) simulates realistic sound attenuation, reverberation, and occlusion through blocks. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `sound-physics-remastered-neoforge-1.21.1-1.5.5.jar` (`side = "client"`, `pack/mods/sound-physics-remastered.pw.toml`).
- **Stale doc note:** `docs/mods/utility.md:113` still lists `sound-physics-remastered-neoforge-1.21.1-1.5.1.jar` and notes *"Alpha file"* instead of `1.5.5`.
- **Client-only side caveat:** Because the pack ships this mod `side = "client"`, config options noted as server-side (`attenuation_factor`, `sound_distance_allowance`) only take effect in singleplayer and not on the dedicated server.
- **Pack overrides:** None under `pack/config/`. Generated client runtime configs live under `config/sound_physics_remastered/`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.0-beta,)` and `minecraft` `[1.21,1.21.1]`. Optional: `cloth_config` `[15.0.127,)` ([cloth-config](cloth-config.md)) and `voicechat` `[1.21-2.4.11,)`. Sets `displayTest = "IGNORE_ALL_VERSION"`. Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`sound_physics_remastered.mixins.json`, `JAVA_17`, `defaultRequire = 1`, refmap `sound_physics_remastered.refmap.json`):** `2` common (`EntityMixin`, `SoundEventMixin`), `9` client (`SoundSystemMixin`, `SourceMixin`, `DebugRendererMixin`, `LibraryMixin`, `ChannelAccessor`, `ClientLevelMixin`, `LocalPlayerMixin`, `MinecraftMixin`, `ClientPacketListenerMixin`), `0` server.
- **Client runtime configs (`config/sound_physics_remastered/`):**
  - `soundphysics.properties`: `enabled=true`, `attenuation_factor=1.0`, `reverb_attenuation_distance=0.0`, `reverb_gain=1.0`, `reverb_brightness=1.0`, `reverb_distance=1.5`, `block_absorption=1.0`, `occlusion_variation=0.35`, `default_block_reflectivity=0.5`, `default_block_occlusion_factor=1.0`, `sound_distance_allowance=4.0`.
  - Per-sound-type tables: `occlusion.properties` and `reflectivity.properties`.

## Integrations

- **Optional config UI:** [cloth-config](cloth-config.md).
- **Audio stack:** Works alongside [ambientsounds](ambientsounds.md) and [sound](sound.md).

## Evidence

- `pack/mods/sound-physics-remastered.pw.toml` (`sound-physics-remastered-neoforge-1.21.1-1.5.5.jar`, sha1 `e6e44dad18ace04a0fe7579a54af65a983a9b7bb`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `sound_physics_remastered.mixins.json`, `META-INF/accesstransformer.cfg`.
- Client runtime configs: `config/sound_physics_remastered/{soundphysics,occlusion,reflectivity}.properties`.
- `docs/mods/utility.md:113`.
