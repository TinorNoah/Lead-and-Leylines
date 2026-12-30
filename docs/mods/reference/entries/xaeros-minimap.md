+++
path = "mods/xaeros-minimap.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Xaero's Minimap

Xaero's Minimap (`xaerominimap`, `xaerominimap-neoforge-1.21.1-26.6.0.jar`, `client` side, All Rights Reserved, author `xaero96`) provides a vanilla-styled HUD minimap, entity radar, waypoints, and deathpoints (`0` TSV rows, `724` lang keys).

## In this pack

- **Build:** `xaerominimap-neoforge-1.21.1-26.6.0.jar` (`sha1:551e8e2aa3498b506cc949a74606cdc0380e5e00`, CurseForge `263420` / file `9067173`, `side = "client"`, `pack/mods/xaeros-minimap.pw.toml`).
- **Bundled jar-in-jar:** `META-INF/jarjar/xaerolib-neoforge-1.21.1-1.7.3.jar` (`xaero.lib`, range `[1.7.0,1.8)`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.110-beta,21.2.0)`), `minecraft` (`1.21.1`). Optional: `openpartiesandclaims` (`[0.32.4,)`), [Xaero's World Map](xaeros-world-map.md) (`xaeroworldmap` `[1.44.0,)`).
- **Mixins (`4` configs):**
  - `xaerohud.mixins.json`: `3` common (`MixinMinecraftServer`, `MixinPlayerList`, `MixinServerPlayer`) + `20` client (`MixinAbstractClientPlayerEntity`, `MixinAnimalModel`, `immediatelyfast.MixinBatchableBufferSource`, `MixinBufferSource`, `MixinChatListener`, `MixinChunkDeltaUpdateS2CPacket`, `MixinClientPlayerEntity`, `MixinClientPlayNetworkHandler`, `MixinClientWorld`, `MixinCompositeEntityModel`, `MixinDragonEntityModel`, `MixinLevelStorageAccess`, `MixinLlamaEntityModel`, `MixinLocalPlayer`, `MixinMinecraftClient`, `MixinModelPart`, `MixinRabbitEntityModel`, `MixinSinglePartEntityModel`, `MixinWorldChunk`, `waystones.MixinPlayerWaystoneManager`).
  - `xaerohud.neoforge.mixins.json`: `1` client (`MixinNeoforgeToggleKeyMapping`).
  - `xaerominimap.mixins.json` and `xaerominimap.neoforge.mixins.json`: empty (`0` mixins).
- **Pack overrides (via [Default Options](default-options.md)):**
  - `pack/config/defaultoptions/extra/config/xaerohud.txt`: anchors `xaerominimap:minimap` top-right (`x=0;y=0;fromRight=true;fromBottom=false`).
  - `pack/config/defaultoptions/extra/config/xaero/minimap/profiles/default.cfg`: `display_minimap = true`, `display_radar = true`, `waypoints_in_world = true`, `waypoints_on_minimap = true`, `deathpoints = true`, `old_deathpoints = true`, `delete_reached_deathpoints = true`.
  - `pack/config/defaultoptions/extra/config/xaero/minimap/profiles/info_display_config/default.cfg.txt`: enables `coords:true`, `biome:true`, `highlights:true`, `light_overlay_indicator:true`, `manual_cave_mode_indicator:true`, `custom_sub_world:true`, `season:true`.
  - `pack/config/defaultoptions/keybindings.txt`: binds `key_gui.xaero_new_waypoint:key.keyboard.f10` (keeps `B` for backpacks).

## Technical behaviour

- **Dependency table typo:** `META-INF/neoforge.mods.toml` declares the required `xaerolib` `[1.0,)` dependency under `[[dependencies.xaerobetterpvp]]` instead of `[[dependencies.xaerominimap]]`.
- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 8`.
- **Doc drift (`docs/mods/utility.md:43`):** Still lists `xaerominimap-neoforge-1.21.1-26.5.0.jar`; the pack installs `26.6.0`.

## Integrations

- **Optional / bundled:** `xaerolib` (`1.7.3`, bundled), [Xaero's World Map](xaeros-world-map.md), `openpartiesandclaims`, plus client mixin hooks for `immediatelyfast` and [Waystones](waystones.md).
- **Icons:** Paired with [Icon Xaero's](icon-xaeros.md) (`Icon-Xaero-s-1.23.zip`).

## Evidence

- `pack/mods/xaeros-minimap.pw.toml` (`xaerominimap-neoforge-1.21.1-26.6.0.jar`, sha1 `551e8e2aa3498b506cc949a74606cdc0380e5e00`, CurseForge `263420` / `9067173`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and mixin config lists from dossier.
- Pack defaults: `pack/config/defaultoptions/extra/config/xaerohud.txt`, `pack/config/defaultoptions/extra/config/xaero/minimap/profiles/`, `pack/config/defaultoptions/keybindings.txt`.
