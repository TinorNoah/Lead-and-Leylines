+++
path = "mods/xaeros-world-map.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Xaero's World Map

Xaero's World Map (`xaeroworldmap`, `xaeroworldmap-neoforge-1.21.1-1.47.0.jar`, `client` side, All Rights Reserved, author `xaero96`) provides a self-writing fullscreen world map that integrates with [Xaero's Minimap](xaeros-minimap.md) (`0` TSV rows, `326` lang keys).

## In this pack

- **Build:** `xaeroworldmap-neoforge-1.21.1-1.47.0.jar` (`sha1:2936c9cb9dfbdab145fe6f1e8ae2c68915246a5f`, CurseForge `317780` / file `9067277`, `side = "client"`, `pack/mods/xaeros-world-map.pw.toml`).
- **Bundled jar-in-jar:** `META-INF/jarjar/xaerolib-neoforge-1.21.1-1.7.3.jar` (`xaero.lib`, range `[1.7.0,1.8)`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge`, `minecraft`, and `xaerolib` (`[1.0,)`). Optional: `openpartiesandclaims` (`[0.32.4,)`), [Xaero's Minimap](xaeros-minimap.md) (`xaerominimap` `[26.4.0,)`), `xaerobetterpvp` (`[26.4.0,)`).
- **Mixins (`2` configs):**
  - `xaeroworldmap.mixins.json`: `3` common (`MixinMinecraftServer`, `MixinPlayerList`, `MixinServerPlayer`) + `8` client (`MixinChatListener`, `MixinChunkDeltaUpdateS2CPacketAccessor`, `MixinClientPlayNetworkHandler`, `MixinClientWorld`, `MixinLevelStorageAccess`, `MixinMinecraftClient`, `MixinServerWorld`, `MixinWorldChunk`).
  - `xaeroworldmap.neoforge.mixins.json`: `2` client (`MixinForgeClientPacketListener`, `MixinForgeMinecraftClient`).
- **Pack overrides (via [Default Options](default-options.md)):** `pack/config/defaultoptions/keybindings.txt` binds `key_gui.xaero_open_map:key.keyboard.m` (`M` opens Xaero's World Map; `ftb-chunks-forge` map is moved to `F8`).

## Technical behaviour

- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 8`.
- **Doc drift (`docs/mods/utility.md:44`):** Still lists `xaeroworldmap-neoforge-1.21.1-1.46.0.jar`; the pack installs `1.47.0`.

## Integrations

- **Required / bundled:** `xaerolib` (`1.7.3`, bundled).
- **Optional:** [Xaero's Minimap](xaeros-minimap.md), `openpartiesandclaims`, `xaerobetterpvp`.
- **Icons:** Shares icon assets from [Icon Xaero's](icon-xaeros.md).

## Evidence

- `pack/mods/xaeros-world-map.pw.toml` (`xaeroworldmap-neoforge-1.21.1-1.47.0.jar`, sha1 `2936c9cb9dfbdab145fe6f1e8ae2c68915246a5f`, CurseForge `317780` / `9067277`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and mixin config lists from dossier.
- Pack keybind default: `pack/config/defaultoptions/keybindings.txt`.
