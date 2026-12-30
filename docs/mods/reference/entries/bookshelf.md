+++
path = "mods/bookshelf.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Bookshelf

Bookshelf (`bookshelf`, `bookshelf-neoforge-1.21.1-21.1.81.jar`, `both` sides, `LGPL 2.1`, author `Darkhax`) is a shared library supplying frameworks, utilities, and data helpers for Darkhax's mods (`0` TSV rows, `13` data files, `5` asset files, `208` lang keys including `85` tooltip/description/message/advancement keys, `158` decompiled source files).

## In this pack

- **Build:** `bookshelf-neoforge-1.21.1-21.1.81.jar` (`sha1:efc4cda6da4dd879f24d057ed0a6413764c9ba40`, CurseForge `228525` / file `7606240`, `side = "both"`, `pack/mods/bookshelf.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "bookshelf"`, `version = "21.1.81"`, `pack_format = 8` (`"Bookshelf"`).
- **Dependencies:** Requires `neoforge` (`[21.1.209,)`, `BOTH`) and `minecraft` (`[1.21.1, 1.22)`, `BOTH`).
- **Mixins (`27` common, `8` client, `0` server across `2` configs, `defaultRequire = 1`):**
  - `bookshelf.mixins.json` (`JAVA_18`): `27` common (`access.*` and `patch.*` mixins covering blocks, entities, loot, recipes, potions, advancements, and resource reload), `7` client (`access.block.*`, `access.client.*`, `patch.client.MixinClientPacketListener`, `patch.locale.MixinClientLanguage`).
  - `bookshelf.neoforge.mixins.json` (`JAVA_21`): `1` client (`access.gui.screen.AccessorMenuScreens`).
- **Jar data (`13` files):** `data/bookshelf/damage_type/fake_player.json`, `data/bookshelf/tags/damage_type/fake_player.json`, and `11` vanilla creative-tab item tags under `data/bookshelf/tags/item/creative_tab/minecraft/`.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Provides common loot, codec, criterion, packet, and accessor primitives; commonly paired with `prickle` by Darkhax's 1.21.1 NeoForge mods.

## Integrations

- **Used by:** [Botany Pots](botany-pots.md), [Botany Trees](botany-trees.md), [Enchantment Descriptions](enchantment-descriptions.md), and `attributefix`.

## Evidence

- `pack/mods/bookshelf.pw.toml` (`bookshelf-neoforge-1.21.1-21.1.81.jar`, sha1 `efc4cda6da4dd879f24d057ed0a6413764c9ba40`, CurseForge `228525` / `7606240`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `bookshelf.mixins.json`, and `bookshelf.neoforge.mixins.json`.
