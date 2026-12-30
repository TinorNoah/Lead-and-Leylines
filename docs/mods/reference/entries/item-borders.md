+++
path = "mods/item-borders.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Item Borders [Neo/Forge]

Item Borders (`itemborders`, `ItemBorders-1.21-neoforge-1.2.5.jar`, `client` only, `CC BY-NC-ND 4.0`, author `Grend`) draws rarity-colored borders around items in inventory slots and the hotbar (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `8` decompiled source files).

## In this pack

- **Build:** `ItemBorders-1.21-neoforge-1.2.5.jar` (`sha1:b5ae56007c0bbb86b9a05f9f12b522ed485d7884`, CurseForge `513769` / file `5591010`, `side = "client"`, `pack/mods/item-borders.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "itemborders"`, `version = "1.2.5"`, `pack_format = 8`.
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`), `minecraft` (`[1.21.0,)`, `BOTH`), `iceberg` (`[1.2.1,)`, `AFTER`, `BOTH`), and `prism` (`[1.0.7,)`, `BOTH`). Optional: `legendarytooltips` (`[1.4.7,)`, `BOTH`, not installed).
- **Mixins (`0` common, `2` client, `0` server across `2` configs, `JAVA_17`, `defaultRequire = 1`):**
  - `itemborders.mixins.json`: `GuiMixin`.
  - `itemborders.neoforge.mixins.json`: `AbstractContainerScreenMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/itemborders.toml`, `[client.options]`):** `hotbar = true`, `show_for_common = false`, `square_corners = true`, `full_border = false`, `over_items = false`, `extra_glow = false`, `auto_borders = true`, `legendary_tooltips_sync = false`, `manual_borders = {}`.

## Technical behaviour

- **Metadata quirk:** `pack.mcmeta` ships a copy-pasted `"Merchant Markers resources"` description string.

## Integrations

- **Required:** [Iceberg](iceberg.md), [Prism](prism-lib.md).
- **Optional:** `legendarytooltips` (not installed).

## Evidence

- `pack/mods/item-borders.pw.toml` (`ItemBorders-1.21-neoforge-1.2.5.jar`, sha1 `b5ae56007c0bbb86b9a05f9f12b522ed485d7884`, CurseForge `513769` / `5591010`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `itemborders.mixins.json`, and `itemborders.neoforge.mixins.json`.
- Runtime `config/itemborders.toml`.
