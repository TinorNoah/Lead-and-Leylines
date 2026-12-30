+++
path = "mods/resourceful-config.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Resourceful Config

Resourceful Config (`resourcefulconfig`, `resourcefulconfig-neoforge-1.21-3.0.11.jar`, `both` sides, MIT, Team Resourceful, display name `Resourcefulconfig`) is a cross-platform config library that builds file-backed configs, in-game config screens, and an optional web config UI. It registers no items, blocks, entities, or gameplay commands.

Required dependencies: `neoforge` `[20.5,)`, `minecraft` `[1.20.5,)`.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Generated runtime config (`resourceful-config-web.json`):** Present in both `.cache/mod-reference/server-config/` and Prism `config/` with `"enabled": false`, `"port": 7903`, and an auto-generated password validator (value omitted). Because `enabled` is `false`, the embedded web server does not listen.
- **Why it is installed:** Required dependency for `creeper-overhaul`, `enderman-overhaul`, `structure-layout-optimizer`, and [tempad](tempad.md).

### Problems found

- **Minor doc version drift:** `docs/mods/performance.md:49` lists `structure_layout_optimizer-neoforge-1.0.13.jar`, while the installed jar is `structure_layout_optimizer-neoforge-1.0.14.jar`.
- **Upstream lang typo:** `assets/resourcefulconfig/lang/en_us.json` key `rconfig.server.desc` reads `"Properties that can be can update real-time."` (duplicated word `"can"`).

## Technical behaviour

- **Entrypoint (`ResourcefulConfigNeoForge`):**
  - Calls `WebServer.start()` (controlled by `resourceful-config-web.json`).
  - On dedicated servers, calls `CompatabilityLayers.initServer()`, exposing `DedicatedServerConfig` (`minecraft/dedicated_server`) for live-editable server properties: `pvp`, `allow-flight`, `motd`, `white-list`, `enforce-whitelist`, and `max-players`.
  - On clients (`ResourcefulConfigNeoForgeClient`), registers an `IConfigScreenFactory` for `resourcefulconfig` itself and, on `FMLLoadCompleteEvent`, registers one for every mod ID in `Configurations.INSTANCE` that does not already define its own factory.
- **Mixins (`resourcefulconfig.mixins.json`, 3 common, 1 client, 0 server):**
  - `common.DedicatedServerAccessor`, `common.PlayerListAccessor`, `common.SettingsAccessor`: accessors supporting `DedicatedServerConfig` live property updates (e.g., `setMaxPlayers`).
  - `client.MinecraftMixin`: injects after `Screen.removed()` inside `Minecraft.setScreen` to invoke `CloseableScreen.onClosed(screen)` when leaving a Resourceful Config screen.
- **Config API & SPI:** Uses `META-INF/services/com.teamresourceful.resourcefulconfig.api.loader.ConfigParser` (`JavaConfigParser`), supports JSONC (`common/jsonc/`), and includes client widgets for booleans, numbers, ranges, strings, multiline strings, dropdowns, draggable lists, HSB color pickers with eyedropper/presets, keybinds, and search.
- **Assets:** 35 files under `assets/resourcefulconfig/` (2 lang files `en_us.json` and `cs_cz.json`, 28 lang keys; GUI sprites and icons). No `data/` files.
- **Code footprint:** 139 decompiled Java files.

## Integrations

- **Required dependents (4):** `creeper-overhaul` (`[3.0.0,)`), `enderman-overhaul` (`[3.0.7,)`), `structure-layout-optimizer` (`*`), and [tempad](tempad.md) (`[3.0.0,)`).

## Needs a runtime test

- None.

## Evidence

- Pack entry: `pack/mods/resourceful-config.pw.toml` (`resourcefulconfig-neoforge-1.21-3.0.11.jar`, `sha1:6bf2b6ea9c071c00a2abcdc552667fb6f7d21031`, CurseForge project `714059`, file `6467772`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/services/com.teamresourceful.resourcefulconfig.api.loader.ConfigParser`, `resourcefulconfig.mixins.json`, `assets/resourcefulconfig/lang/en_us.json`.
- Configs: `.cache/mod-reference/server-config/resourceful-config-web.json` and Prism `config/resourceful-config-web.json`.
- Decompiled source: `.cache/mod-reference/src/resourceful-config/main/com/teamresourceful/resourcefulconfig/neoforge/{ResourcefulConfigNeoForge,ResourcefulConfigNeoForgeClient}.java`, `common/compat/minecraft/DedicatedServerConfig.java`, and `mixins/client/MinecraftMixin.java`.
- Cross-jar dependency scan: `META-INF/neoforge.mods.toml` across 678 installed jars.
