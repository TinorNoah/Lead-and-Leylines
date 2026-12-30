+++
path = "mods/default-options.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Default Options

Default Options (`defaultoptions`, `defaultoptions-neoforge-1.21.1-21.1.8.jar`, `client` side, All Rights Reserved, author `BlayTheNinth`) ships pack default `options.txt` values, keybinds, and extra client mod configs without overwriting players' customized settings. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `defaultoptions-neoforge-1.21.1-21.1.8.jar` (`side = "client"`, `pack/mods/default-options.pw.toml`).
- **Existing docs:** Matches `docs/mods/utility.md:71` (`21.1.8`, `client`) and `docs/mods/configs.md:14`.
- **Shipped defaults (`9` files under `pack/config/defaultoptions/`):**
  - `pack/config/defaultoptions/options.txt`: `renderDistance:12`, `simulationDistance:8`, `mipmapLevels:4`, `maxFps:120`, `enableVsync:true`, `entityDistanceScaling:1.0`, `darkMojangStudiosBackground:false`.
  - `pack/config/defaultoptions/keybindings.txt` (`32` entries): resolves keybind conflicts across Xaero, FTB Chunks/Ultimine, Epic Fight, ParCool, TaCZ, Point Blank, Ars Nouveau, Sophisticated Backpacks, Iris, Tooltip Overhaul, and unbinds Inventory Essentials' middle-click sort.
  - `pack/config/defaultoptions/extra/config/` (`7` seeded client configs): `entityculling.json`, `jei/client/default/jei-client.ini`, `moreculling.toml`, `sodium-options.json`, `xaero/minimap/profiles/default.cfg`, `xaero/minimap/profiles/info_display_config/default.cfg.txt`, and `xaerohud.txt`.
- **Client runtime config (`defaultoptions-common.toml`):** `defaultDifficulty = "NORMAL"`, `defaultResourcePacks = []`, `lockDifficulty = false`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21-beta,)`, `minecraft` `[1.21,)`, `balm` `[21.0.39,)` ([balm](balm.md)), all declared `side = "BOTH"` upstream. Sets `displayTest = "NONE"`. No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_17`, `defaultRequire = 1`, refmap `defaultoptions.refmap.json`):**
  - `defaultoptions.mixins.json`: `0` common, `0` server, `4` client (`GameConfigMixin`, `KeyMappingAccessor`, `KeyMappingMixin`, `OptionsMixin`).
  - `defaultoptions.neoforge.mixins.json`: `0` common, `0` server, `3` client (`NeoForgeKeyMappingAccessor`, `NeoForgeKeyMappingMixin`, `NeoForgeOptionsMixin`).

## Integrations

- **Required dependency:** [balm](balm.md).
- **Coordinated configs:** Seeds initial keybinds/options for [inventory-essentials](inventory-essentials.md) and the extra client mod configs listed above.

## Evidence

- `pack/mods/default-options.pw.toml` (`defaultoptions-neoforge-1.21.1-21.1.8.jar`, sha1 `d682687ec41236092c5206a21e2ed34bdb7f6b79`, `side = "client"`).
- `pack/config/defaultoptions/` (`options.txt`, `keybindings.txt`, `extra/config/`).
- `META-INF/neoforge.mods.toml`, `defaultoptions.mixins.json`, `defaultoptions.neoforge.mixins.json`.
- Client runtime config `defaultoptions-common.toml`.
- `docs/mods/configs.md:14`, `docs/mods/utility.md:71`.
