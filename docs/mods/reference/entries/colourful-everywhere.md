+++
path = "mods/colourful-everywhere.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Colourful Everywhere

Colourful Everywhere (`colourfuleverywhere`, `colourfuleverywhere-1.21-1.3.6.jar`, `client` side, MIT license, authors `Buuz135, amethystcutie`) is a fork of Dark Mode Everywhere that recolors GUI textures and text using custom shader presets. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `colourfuleverywhere-1.21-1.3.6.jar` (`side = "client"`, `pack/mods/colourful-everywhere.pw.toml`).
- **Pack config (`pack/config/colourfuleverywhere-client.toml`):** Sets `["Main Menu Button"].SHOW = false` to hide the dark-mode toggle button on the title screen while leaving the inventory button enabled.
- **Existing docs:** Matches `docs/mods/utility.md:97`, `docs/mods/rules.md:12` (chosen GUI restyler instead of OptiGUI / Colourful Containers), and `docs/mods/deferred.md:118` (conflicts with Shrimp's Immersive Interfaces).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.143,)` and `minecraft` `[1.21,1.21.1)` (exclusive upper bound in metadata). No access transformer and no nested JarJar libraries. Metadata still retains commented `example.invalid` placeholder URLs.
- **Mixins (`colourfuleverywhere.mixins.json`, `JAVA_8`, refmap `darkmodeeverywhere.refmap.json`, `defaultRequire = 1`):** `0` common, `0` server, `3` client (`FontMixin`, `GameRenderMixin`, `VertexBufferMixin`).
- **Client runtime configs:**
  - `colourfuleverywhere-client.toml`: `PRESETS = ["Pink|ffc5da|ff6da2|ff6da2"]`, `METHOD_SHADER_DUMP = false`, `METHOD_SHADER_BLACKLIST` (`32` default render-method substrings, including JEI `FluidTankRenderer:drawTextureWithMasking`, AppleSkin `HUDOverlayHandler`, Chat Heads `renderChatHead`, vanilla overlays/crosshair/hotbar/logo), `["Inventory Button"]` (`X = 32`, `Y = 2`, `SHOW = true`).
  - `colourfuleverywhere_shaders.json`: `version: 2`, `selectedShaderIndex: 0`, ships the `Pink` preset using `colourfuleverywhere:dark_position_tex` and `colourfuleverywhere:dark_position_tex_color` (`lightColour: 16762330`, `darkColour: 16739746`).

## Integrations

- **Default shader blacklist entries:** Explicitly excludes JEI fluid tank rendering, AppleSkin ([appleskin](appleskin.md)) HUD overlays, and Chat Heads from GUI recoloring.

## Evidence

- `pack/mods/colourful-everywhere.pw.toml` (`colourfuleverywhere-1.21-1.3.6.jar`, sha1 `619b61b11fd6f49d255cf0f970a90f02345855dd`, `side = "client"`).
- `pack/config/colourfuleverywhere-client.toml`.
- `META-INF/neoforge.mods.toml`, `colourfuleverywhere.mixins.json`.
- Client runtime configs `colourfuleverywhere-client.toml` and `colourfuleverywhere_shaders.json`.
- `docs/mods/utility.md:97`, `docs/mods/rules.md:12`, `docs/mods/deferred.md:118`.
