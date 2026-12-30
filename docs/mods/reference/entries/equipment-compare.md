+++
path = "mods/equipment-compare.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Equipment Compare [Neo/Forge]

Equipment Compare (`equipmentcompare`, `EquipmentCompare-1.21.1-neoforge-1.3.13.jar`, `client` only, `CC BY-NC-ND 4.0`, author `Grend`) adds side-by-side comparison tooltips for equipped gear while hovering over armor or tools (`0` TSV rows, `0` data files, `7` asset files, `2` lang keys, `11` decompiled source files).

## In this pack

- **Build:** `EquipmentCompare-1.21.1-neoforge-1.3.13.jar` (`sha1:fff2c71ff62d7c74bf9e73754536706cdf4893d1`, CurseForge `502561` / file `6375501`, `side = "client"`, `pack/mods/equipment-compare.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "equipmentcompare"`, `version = "1.3.13"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`), `minecraft` (`[1.21.1]`, `BOTH`), and `iceberg` (`[1.3.0,)`, `AFTER`, `BOTH`). Optional: `curios` (`[9.3.0,)`, `BOTH`, installed), `legendarytooltips` (`[1.5.2,)`, `BOTH`, not installed).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `AbstractContainerScreen.hoveredSlot` and `KeyMapping.key`.
- **Mixins (`equipmentcompare.mixins.json`, `JAVA_17`, `defaultRequire = 1`):** `0` common, `4` client (`AnvilScreenMixin`, `GuiGraphicsEarlyMixin`, `GuiGraphicsMixin`, `ScreenMixin`), `0` server.
- **Pack overrides:** None directly for `equipmentcompare`. Coordinated via [Default Options](default-options.md) (`pack/config/defaultoptions/keybindings.txt:1` unbinds `tooltipoverhaul`'s compare key) and `pack/config/tooltipoverhaul/tooltipoverhaul.toml` (`ALWAYS_SHOW_COMPARISON = false`) so shift-compare tooltips do not stack (`docs/mods/configs.md:12`, `docs/mods/utility.md:63`).
- **Runtime config (`config/equipmentcompare.toml`):**
  - `[client.visual_options]`: `max_comparisons = 3`, `override_badge_text = false`, `badge_text = "Equipped"`, default ARGB badge colors.
  - `[client.control_options]`: `default_on = false`, `strict = false`, `blacklist = []`, `compare_accessories = false`.

## Technical behaviour

- Comparisons are shown on demand rather than by default (`default_on = false`), and `compare_accessories = false` limits comparisons to held items and armor even with [Curios API](curios.md) installed.

## Integrations

- **Required:** [Iceberg](iceberg.md).
- **Optional:** [Curios API](curios.md) (installed, accessory comparison disabled in config), `legendarytooltips` (not installed).
- **Coordinated with:** `tooltipoverhaul` (compare key unbound via [Default Options](default-options.md)).

## Evidence

- `pack/mods/equipment-compare.pw.toml` (`EquipmentCompare-1.21.1-neoforge-1.3.13.jar`, sha1 `fff2c71ff62d7c74bf9e73754536706cdf4893d1`, CurseForge `502561` / `6375501`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, and `equipmentcompare.mixins.json`.
- `pack/config/defaultoptions/keybindings.txt:1` and runtime `config/equipmentcompare.toml`.
