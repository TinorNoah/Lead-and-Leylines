+++
path = "mods/dynamic-fps.pw.toml"
kind = "performance"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Dynamic FPS

Dynamic FPS (`dynamic_fps`, `dynamic-fps-3.11.4+minecraft-1.21.0-neoforge.jar`, `client` side, MIT license, authors `juliand665 & LostLuma`) throttles frame rate, rendering, and audio when Minecraft is unfocused, minimized, or idle. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `dynamic-fps-3.11.4+minecraft-1.21.0-neoforge.jar` (`side = "client"`, `pack/mods/dynamic-fps.pw.toml`).
- **Existing docs:** Matches `docs/mods/performance.md:37` (`client`, lowers FPS when unfocused) and `docs/mods/deferred.md:48` (Idle Boost deferred in favor of Dynamic FPS).
- **Pack overrides:** None under `pack/config/`. Generated client runtime config `config/dynamic_fps.json` defaults to `{}` (sparse overrides).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `minecraft` `[1.21.0,1.21.1]` (`side = "CLIENT"`), `displayTest = "IGNORE_ALL_VERSION"`. Uses `META-INF/accesstransformer.cfg`.
- **Bundled library:** Embeds `META-INF/jars/battery-2.0.0.jar` for battery status detection.
- **Mixins:**
  - `dynamic_fps-common.mixins.json`: `0` common, `0` server, `10` client (`DebugScreenOverlayMixin`, `GameRendererMixin`, `GuiMixin`, `LoadingOverlayMixin`, `MinecraftMixin`, `OptionsMixin`, `SoundEngineMixin`, `ToastComponentMixin`, `WindowMixin`, `bugfix.BlockableEventLoopMixin`).
  - `dynamic_fps.mixins.json`: empty (`0` mixins).

## Evidence

- `pack/mods/dynamic-fps.pw.toml` (`dynamic-fps-3.11.4+minecraft-1.21.0-neoforge.jar`, sha1 `35b17e95b2b65930116ccc83e0cc358ac1bfcf9e`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `dynamic_fps-common.mixins.json`, `dynamic_fps.mixins.json`, `META-INF/accesstransformer.cfg`, `META-INF/jars/battery-2.0.0.jar`.
- Client runtime config `dynamic_fps.json` (`{}`).
- `docs/mods/performance.md:37`, `docs/mods/deferred.md:48`.
