+++
path = "mods/jade-addons.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# Jade Addons (Neo/Forge)

Jade Addons (`jadeaddons`, `JadeAddons-1.21.1-NeoForge-6.1.2.jar`, `both` sides, All Rights Reserved, author `Snownee`) adds extra mod-compatibility tooltip providers for Jade (`0` TSV rows, `0` data files, `28` asset files, `41` lang keys, `30` decompiled source files).

## In this pack

- **Build:** `JadeAddons-1.21.1-NeoForge-6.1.2.jar` (`sha1:479b327078f8f0091e2413675d1236c931f68cf4`, CurseForge `583345` / file `9056575`, `side = "both"`, `pack/mods/jade-addons.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "jadeaddons"`, `Implementation-Version = 6.1.2+neoforge`, `pack_format = 9` (`"Jade Addons Resources"`).
- **Dependencies:** Requires `jade` (`[15.10,)`).
- **Mixins (`jadeaddons.mixins.json`, `defaultRequire = 0`, `1` common, `2` client, `0` server):**
  - Common: `create.BacktankBlockEntityAccess`.
  - Client: `create.BlueprintOverlayRendererAccess`, `create.FilterItemAccess`.
- **Pack overrides / runtime configs:** None under `pack/` and no standalone config file; registers `equipment_requirement` under Jade's `config/jade/plugins.json`.

## Technical behaviour

- **Decompiled plugins (`30` source files):**
  - `CreatePlugin` (`12` providers): backtank, blaze burner, contraption exact block, contraption fluid storage, contraption item storage, crafting blueprint, filter, goggles, hide boiler handler, package, placard, and tablecloth.
  - `LootrPlugin`: block, entity, and inventory info providers (`LootrBlockInfoProvider`, `LootrEntityInfoProvider`, `LootrInventoryProvider`, `LootrInfoProvider`).
  - `OritechPlugin`: Oritech integration.
  - `GeneralPlugin`: general providers (`TargetModifierLoader`, `equipment_requirement`).
  - `ComputerCraftPlugin` (`ComputerIdProvider`) and `EnderIOPlugin`: present in jar, dormant in this pack.
- **Doc drift (`docs/mods/utility.md:19`):** Still lists `JadeAddons-1.21.1-NeoForge-6.1.1.jar`; the pack installs `6.1.2`.

## Integrations

- **Required:** [Jade](jade.md).
- **Active targets:** [Create](create.md), `lootr`, `oritech`.
- **Dormant targets (not installed):** `computercraft`, `enderio`.

## Evidence

- `pack/mods/jade-addons.pw.toml` (`JadeAddons-1.21.1-NeoForge-6.1.2.jar`, sha1 `479b327078f8f0091e2413675d1236c931f68cf4`, CurseForge `583345` / `9056575`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, and `jadeaddons.mixins.json`.
- Decompiled source list under `.cache/mod-reference/src/jade-addons/main` (`30` files).
- Runtime `config/jade/plugins.json` (`jadeaddons` entry).
