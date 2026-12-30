+++
path = "mods/yacl.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# YetAnotherConfigLib

YetAnotherConfigLib (`yet_another_config_lib_v3`, `yet_another_config_lib_v3-3.8.2+1.21.1-neoforge.jar`, `both` sides, LGPL-3.0-or-later, author `isXander`) is a builder-based configuration library and GUI framework. It registers no gameplay items, blocks, entities, or data files (`0` TSV rows); players see its screens and controls only when opening config menus of dependent mods.

Required dependencies: `neoforge` (no version range specified), `minecraft` `[1.21,1.21.1]`.

## In this pack

- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Generated runtime configs (all defaults in `.cache/mod-reference/server-config/yacl.json5` and Prism `config/yacl.json5`):**
  - `showColorPickerIndicator = true` (shows the flashing color-picker hint until first use).
  - `preloadComplexImageFormats = false` (loads `.webp` and `.gif` images on demand rather than during resource reload).
- **Side note:** `pack/mods/yacl.pw.toml` sets `side = "both"`, while every dependent mod in this pack declares `yet_another_config_lib_v3` on `side = "CLIENT"` only. Installing it on both sides is harmless but unnecessary for the current mod list's client-only dependency declarations.
- **Without it:** [bridging-mod](bridging-mod.md), [critters-and-companions](critters-and-companions.md), [sound](sound.md), and `structurify` fail client dependency checks; `variants-and-ventures` loses its optional YACL config screen.

## Technical behaviour

- **Entrypoint (`PlatformEntrypoint.java`):** Loads `yacl.json5` via `YACLConfig.HANDLER.load()` and registers `YACLImageReloadListener` on `RegisterClientReloadListenersEvent`.
- **Mixins (`yacl.mixins.json`, referenced by `META-INF/neoforge.mods.toml`):** `0` common, `6` client, `0` server:
  - `AbstractSelectionListAccessor` and `AbstractSelectionListMixin` (wraps `AbstractSelectionList#children` field access in `nextEntry` to call `children()`).
  - `GuiGraphicsMixin` (implements `GuiRenderStateSink` to expose `bufferSource`).
  - `MinecraftMixin` (injects into `destroy` before `close()` to call `ImageRendererManager.closeAll()`).
  - `OptionInstanceAccessor` and `TabNavigationBarAccessor` (expose internal fields for YACL widgets).
- **Unused Fabric mixin config & metadata quirks:** The jar also ships `yacl-fabric.mixins.json` (`ContainerEventHandlerMixin`), which is **not** listed in `META-INF/neoforge.mods.toml` and is not loaded on NeoForge. `pack.mcmeta` contains an uninterpolated `"description": "${name}"` and `"pack_format": 14`, and `issueTrackerURL` is commented out.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Widens members on `AbstractSelectionList`, `AbstractSelectionList$Entry`, `TabNavigationBar`, `Tooltip`, `RenderType$CompositeState$CompositeStateBuilder`, and `GuiGraphics$ScissorStack`.
- **Bundled JarJar libraries (`8`, `META-INF/jarjar/metadata.json`):**
  - TwelveMonkeys `3.12.0`: `common-image`, `common-io`, `common-lang`, `imageio-core`, `imageio-metadata`, `imageio-webp` (`.webp` image support in config screens).
  - QuiltMC Parsers `0.2.1`: `gson`, `json` (JSON5/JSONC config serialization).
- **Code footprint:** `355` class files (`266` decompiled main Java files); `26` lang keys (generic widget, list, save/undo/cancel, and restart-prompt strings); `0` data files.

## Integrations

- **Required by (`CLIENT` side):** [bridging-mod](bridging-mod.md) (`[3.6.2+1.21,)`), [critters-and-companions](critters-and-companions.md) (`[3.6.1+1.21,)`), [sound](sound.md) (`[*,)`), `structurify` (`[3.8.1+1.21.1,)`).
- **Optional for (`CLIENT` side):** `variants-and-ventures` (`*`, builds `VariantsAndVenturesConfigScreen` using YACL).

## Needs a runtime test

- Confirm whether any dependent mod triggers `yacl` config code on a dedicated server (none of their `neoforge.mods.toml` entries require it server-side).

## Evidence

- Packwiz metadata: `pack/mods/yacl.pw.toml` (`yet_another_config_lib_v3-3.8.2+1.21.1-neoforge.jar`, `sha1:fe270c9f6e0a8142cf316944087f5109cef08bbb`, CurseForge project `667299` / file `7437845`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, `yacl.mixins.json`, `yacl-fabric.mixins.json`.
- Decompiled source: `.cache/mod-reference/src/yacl/main/dev/isxander/yacl3/` (`platform/PlatformEntrypoint.java`, `platform/YACLConfig.java`, `mixin/{MinecraftMixin,AbstractSelectionListMixin,GuiGraphicsMixin,OptionInstanceAccessor,TabNavigationBarAccessor}.java`).
- Configs: `.cache/mod-reference/server-config/yacl.json5` and Prism `config/yacl.json5`.
- Dependent scan: `META-INF/neoforge.mods.toml` across `676` installed mod jars; `variants-and-ventures` screen reference verified in `.cache/mod-reference/src/variants-and-ventures/main/com/faboslav/variantsandventures/common/config/client/gui/VariantsAndVenturesConfigScreen.java`.
