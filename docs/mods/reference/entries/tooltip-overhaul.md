+++
path = "mods/tooltip-overhaul.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Tooltip Overhaul

Tooltip Overhaul (`tooltipoverhaul`, `tooltipoverhaul-neoforge-1.21.1-2.2.0.jar`, `client` only, `GNU GPLv3`, authors `Xylonity, ModderG`) replaces item tooltips with styled, framed panels (`0` TSV rows, `0` data files, `60` asset files, `577` lang keys, `224` decompiled source files).

## In this pack

- **Build:** `tooltipoverhaul-neoforge-1.21.1-2.2.0.jar` (`sha1:770f2919a3100ad0e749f8b051b5aacc665e2ed2`, CurseForge `1327508` / file `10264988`, `side = "client"`, `pack/mods/tooltip-overhaul.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "tooltipoverhaul"`, `version = "2.2.0"`, `pack_format = 8` (`"Tooltip overhaul"`).
- **Dependencies:** Requires `neoforge` (`[21.1.224,)`, `BOTH`) and `minecraft` (`[1.21.1, 1.22)`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `Checkbox.<init>`.
- **Mixins (`0` common, `15` client, `0` server across `2` configs, `JAVA_21`, `defaultRequire = 1`):**
  - `tooltipoverhaul.mixins.json`: `AbstractContainerScreenMixin`, `BypassHoverGuiCullingMixin`, `ClientTextTooltipAccessor`, `EditBoxScrollFixMixin`, `GuiGraphicsItemMixin`, `GuiGraphicsItemTooltipMixin`, `GuiGraphicsMixin`, `ItemRendererCacheMixin`, `KeyMappingAccessor`, `KeyboardHandlerMixin`, `MinecraftMixin`, `MouseHandlerMixin`, `ScreenRecorderMixin`, `ScreenTooltipLinesMixin`.
  - `tooltipoverhaul.neoforge.mixins.json`: `GuiGraphicsAccessor`.
- **Pack overrides (`pack/config/tooltipoverhaul/`):**
  - `tooltipoverhaul.toml`: `[general]` `ALWAYS_SHOW_COMPARISON = false`.
  - `custom_frames.json`: `85` frame rules (type/material tags priority 100, content-mod namespaces priority 50, rarity priority 10 per `docs/mods/configs.md:12`).
  - Coordinated with [Default Options](default-options.md) (`pack/config/defaultoptions/keybindings.txt:1` unbinds `key_tooltipoverhaul.binds.compare_bind`) so [Equipment Compare](equipment-compare.md) owns shift-compare without stacking.

## Technical behaviour

- **Pack role (`docs/mods/rules.md:18`):** Sole tooltip-frame skin in the pack (Legendary Tooltips and Simply Tooltips are excluded).
- **Doc drift (`docs/mods/utility.md:65`):** Still lists `tooltipoverhaul-neoforge-1.21.1-2.0.6.jar`; the pack installs `2.2.0`.
- **Server-zip audit note (`docs/audit_atm-10_phase3.md:34,60`):** Both files under `pack/config/tooltipoverhaul/` ship in the server zip even though the mod is `side = "client"` (ignored by dedicated servers).
- **Metadata hygiene:** Retains commented `change.me.*` placeholder URLs in `META-INF/neoforge.mods.toml`.

## Integrations

- Coexists with [Equipment Compare](equipment-compare.md), [TagTooltips](tagtooltips.md), and [Better Advanced Tooltips](better-advanced-tooltips.md).

## Evidence

- `pack/mods/tooltip-overhaul.pw.toml` (`tooltipoverhaul-neoforge-1.21.1-2.2.0.jar`, sha1 `770f2919a3100ad0e749f8b051b5aacc665e2ed2`, CurseForge `1327508` / `10264988`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `tooltipoverhaul.mixins.json`, and `tooltipoverhaul.neoforge.mixins.json`.
- `pack/config/tooltipoverhaul/tooltipoverhaul.toml`, `pack/config/tooltipoverhaul/custom_frames.json` (`85` rules), and `pack/config/defaultoptions/keybindings.txt:1`.
