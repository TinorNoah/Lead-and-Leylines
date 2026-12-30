+++
path = "mods/inventory-essentials.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Inventory Essentials

Inventory Essentials (`inventoryessentials`, `inventoryessentials-neoforge-1.21.1-21.1.20.jar`, `client` side, All Rights Reserved, author `BlayTheNinth`) adds lightweight inventory convenience features. In this pack it is kept specifically for hotbar auto-refill (broken tools and depleted block stacks) and `Space+Click` armor-set swaps while disabling container clicks that collide with Mouse Tweaks and More Mouse Tweaks. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `inventoryessentials-neoforge-1.21.1-21.1.20.jar` (`side = "client"`, `pack/mods/inventory-essentials.pw.toml`).
- **Existing docs:** Matches `docs/mods/rules.md:61,70`, `docs/mods/configs.md:26`, and `docs/mods/utility.md:120`.
- **Shipped config (`pack/config/inventoryessentials-common.toml`):**
  - Disabled to avoid collisions: `enableShiftDrag = false` (collided with Mouse Tweaks `LMBTweakWithoutItem`) and `enableBulkTransfer = false` (collided with More Mouse Tweaks `Shift+Ctrl+LMB`).
  - Active settings: `enableToolRefill = true`, `enableStackRefill = true`, `bulkTransferArmorSets = true`, `enableBulkTransferAll = true`, `enableBulkTransferSingle = true`, `enableSingleTransfer = true`, `enableBulkDrop = true`, `allowBulkTransferAllOnEmptySlot = false`, `inventorySorting = "CREATIVE"`, `forceClientImplementation = false`.
- **Keybind override:** Middle-click sorting is unbound in `pack/config/defaultoptions/keybindings.txt` via [default-options](default-options.md).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21-beta,)`, `minecraft` `[1.21,)`, `balm` `[21.0.48,)` ([balm](balm.md)), all declared `side = "BOTH"` upstream. Sets `displayTest = "NONE"`. No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_17`, `defaultRequire = 1`, refmap `inventoryessentials.refmap.json`):**
  - `inventoryessentials.mixins.json`: `0` common, `0` server, `6` client (`AbstractContainerMenuAccessor`, `AbstractContainerScreenAccessor`, `ClientPacketListenerMixin`, `CreativeModeInventoryScreenAccessor`, `MultiPlayerGameModeMixin`, `SlotWrapperAccessor`).
  - `inventoryessentials.neoforge.mixins.json`: empty (`0` mixins).

## Integrations

- **Required dependency:** [balm](balm.md).
- **Coordinated with:** [default-options](default-options.md) (unbinds middle-click sort), [mouse-tweaks](mouse-tweaks.md), and More Mouse Tweaks (own container drag/bulk click interactions).

## Evidence

- `pack/mods/inventory-essentials.pw.toml` (`inventoryessentials-neoforge-1.21.1-21.1.20.jar`, sha1 `7a3d6c52ae45491581a97bf09053cd0bd14d4a82`, `side = "client"`).
- `pack/config/inventoryessentials-common.toml`.
- `META-INF/neoforge.mods.toml`, `inventoryessentials.mixins.json`, `inventoryessentials.neoforge.mixins.json`.
- `docs/mods/rules.md:61,70`, `docs/mods/configs.md:26`, `docs/mods/utility.md:120`.
