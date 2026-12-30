+++
path = "mods/enchantment-descriptions.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Enchantment Descriptions

Enchantment Descriptions (`enchdesc`, `enchdesc-neoforge-1.21.1-21.1.11.jar`, `client` only, `LGPL 2.1`, author `Darkhax`) displays short effect descriptions for enchantments in tooltips (`0` TSV rows, `0` data files, `25` asset files, `182` lang keys including `168` tooltip/description/message/advancement keys, `7` decompiled source files).

## In this pack

- **Build:** `enchdesc-neoforge-1.21.1-21.1.11.jar` (`sha1:4d453df785ac21e0e7389cba949f4fa460c3e267`, CurseForge `250419` / file `8693034`, `side = "client"`, `pack/mods/enchantment-descriptions.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "enchdesc"`, `version = "21.1.11"`, `pack_format = 8` (`"EnchantmentDescriptions"`).
- **Dependencies:** Requires `neoforge` (`[21.1.233,)`, `BOTH`), `minecraft` (`[1.21.1, 1.22)`, `BOTH`), `bookshelf` (`[21.1, 21.2)`, `BOTH`), and `prickle` (`[21.1, 21.2)`, `BOTH`).
- **Mixins (`0` common, `2` client, `0` server across `2` configs):**
  - `enchdesc.mixins.json` (`JAVA_18`, `defaultRequire = 1`): client `patch.MixinItemEnchants`, `patch.MixinItemStack`.
  - `enchdesc.neoforge.mixins.json` (`JAVA_21`): empty.
- **Pack overrides:** None directly for `enchdesc`. However, `pack/config/apotheosis/apothic_enchanting.cfg:16` sets `B:"Enable Inlined Enchantment Descriptions"=true` so inline enchantment descriptions show on enchanted items (`docs/mods/configs.md:33`, `docs/mods/utility.md:92`).
- **Runtime config (`config/enchdesc.json`):** `enabled = true`, `only_on_books = false`, `only_in_enchanting_table = false`, `require_keybind = false`, `prefix = ""`, `suffix = ""`, `style = {"color": "dark_gray"}`.

## Technical behaviour

- Provides translations and tooltip rendering hooks for vanilla and supported modded enchantments, with inline display on enchanted gear enabled via [Apothic Enchanting](apothic-enchanting.md)'s config override.

## Integrations

- **Required:** `bookshelf` (`[21.1, 21.2)`), `prickle` (`[21.1, 21.2)`).
- **Paired config:** [Apothic Enchanting](apothic-enchanting.md) (`pack/config/apotheosis/apothic_enchanting.cfg`).

## Evidence

- `pack/mods/enchantment-descriptions.pw.toml` (`enchdesc-neoforge-1.21.1-21.1.11.jar`, sha1 `4d453df785ac21e0e7389cba949f4fa460c3e267`, CurseForge `250419` / `8693034`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `enchdesc.mixins.json`, and `enchdesc.neoforge.mixins.json`.
- `pack/config/apotheosis/apothic_enchanting.cfg:16` and runtime `config/enchdesc.json`.
