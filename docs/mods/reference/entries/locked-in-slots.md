+++
path = "mods/locked-in-slots.pw.toml"
kind = "client"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-26
gaps = []
+++

# Locked In Slots

Client-only. A player can lock slots of their own inventory so that the item in them is not moved or dropped by accident. Locked slots show a padlock. It adds no items or world content, and the server does not know about the locks.

## In this pack

- **It does nothing until the player binds a key.** "Lock Slot" is unbound by default, and `pack/config/defaultoptions/keybindings.txt` does not set it. Without a binding there is no other way to lock a slot in the game.
- The key must be a keyboard key. The code ignores a mouse button here.
- There is no pack override. The generated `config/lockedinslots-client.toml` holds the mod's defaults.
- Locks are kept per world in the hidden file `config/.lockedinslots`. Deleting the config folder deletes them.
- **Locks are lost after a restart on any server whose address includes a port.** See Storage below.
- Protection is partial. Several of this pack's own inventory mods move items out of locked slots, see Integrations.

## Technical behaviour

### Locking

| Name | Binding ID | Default |
|---|---|---|
| Lock Slot | `key.lock_slot` | unbound, works in container screens only |

Hover a slot of your own inventory in any container screen and hold the key for 12 ticks (0.6 seconds). A green ring fills, a click sounds, and the lock flips. The same action unlocks. A locked slot's tooltip reads "Hold KEY to Unlock Slot".

Any slot of the player inventory can be locked: hotbar, main, armour, and offhand. Empty slots can be locked too. Chest slots, machine slots, and Curios slots cannot, because the code accepts only the vanilla player inventory.

### What a lock blocks

| Action | Blocked |
|---|---|
| Click, drag, or scroll on a locked slot that holds an item | Yes, also with Shift, Ctrl, or Alt held |
| Clicking it while carrying a matching stack | No, so stacks can be topped up |
| Drop key or swap-offhand key over a locked slot in a screen | Yes |
| Number key 1 to 9 for a locked hotbar slot that holds an item | Yes, wherever the cursor is |
| Number key for an unlocked hotbar slot while hovering a locked slot | **No. The locked item is swapped out** |
| Drop key in the world with a locked hotbar slot selected | Yes |
| Swap-offhand key in the world | No |
| Putting an item into an empty locked slot, or picking one up into it | No |
| Double-click to gather, or Shift + double-click to move all of a type | No by default. The server picks the slots. `prevent_double_click_actions_for_locked_items` blocks the whole gesture instead |
| Placing blocks, eating, durability loss, death | No |

### Storage

The file has one line per world: `<world key>:<slot numbers>`. The world key is the level name and seed in singleplayer, or the server list name and address in multiplayer. So renaming a server in the list, or typing its address differently, starts with no locks.

The loader splits each line at the first colon. A server key such as `Name-host:25565` therefore reads back as `Name-host`, which no longer matches, and the log shows "Invalid integer value for entry". Locks on such a server work for the session and are gone after the game restarts. The same happens for any world or server name with a colon in it.

### Config: `config/lockedinslots-client.toml`

| Option | Here | Effect |
|---|---|---|
| `allow_locking_all_slots` | true | false: hotbar only |
| `slot_must_not_be_empty` | false | true: only filled slots can be locked |
| `item_must_not_be_stackable` | false | true: only slots with unstackable items, such as tools and armour |
| `trigger_lock_ticks` | 12 | Hold time, 1 to 72000 |
| `trigger_lock_offset_x`, `trigger_lock_offset_y` | -8, -4 | Position of the ring from the cursor |
| `gui_hotbar_overlay_alpha` | 0.6 | Padlock opacity on the hotbar. 0 hides it |
| `unlock_slot_hint` | true | Tooltip line on locked slots |
| `prevent_double_click_actions_for_locked_items` | false | See the table above |

### Mixins

| Mixin | Target | Effect |
|---|---|---|
| `AbstractContainerScreenMixin` | `AbstractContainerScreen.renderSlot` | Draws the padlock behind the item, or as the empty-slot icon |
| `GuiMixin` | `Gui.renderItemHotbar` | Draws the padlock on locked hotbar slots, right after the hotbar background |

The blocking itself uses screen events, not mixins.

## Integrations

- [Puzzles Lib](puzzles-lib.md): required. Supplies the events, config, and key registration.
- [Sophisticated Inventory Interactions](sophisticated-inventory-interactions.md): sorting the player inventory (middle click, or its button) runs on the server over main slots 9 to 35 and ignores locks. Locked main slots get reshuffled. Hotbar, armour, and offhand are not sorted.
- [Inventory Essentials](inventory-essentials.md): tool and block-stack refill are on in this pack. They take the replacement from the first matching main slot, locked or not. Its space-click "move all" clicks slots by code and does not check locks either.
- [TrashSlot](trashslot.md): the Delete key over a locked slot still trashes the item, and Shift + Delete trashes all of that type. Locked In Slots lets that key through.
- [Mouse Tweaks](mouse-tweaks.md) and [More Mouse Tweaks](moremousetweaks.md): both click slots by code as well, see below.

Safest use here: lock the hotbar, armour, and offhand. For main slots, a lock stops stray clicks but not sorting or refills.

## Needs a runtime test

- Order of events with Mouse Tweaks. Both mods listen for the same mouse events at normal priority, so whether a drag or scroll over a locked slot is stopped depends on load order.
- The lost locks on a server with a port in its address. Read from the code, not reproduced.
- Swapping a locked item out with a number key. Read from the code, not reproduced.

## Evidence

- Build `LockedInSlots-v21.1.0-1.21.1-NeoForge.jar`, SHA-1 matches packwiz.
- `NoSlotInteractionHandler` (`onBeforeKeyPress`, `onBeforeMouseClick`, `isHoveringLockedSlot`, `onStartClientTick`), `TriggerLockRenderHandler` (`isLockableSlot`, `isKeyDown`), `WorldSlotsStorage` (`WORLD_ENTRY_SPLITTER`, `getCurrentWorldKey`), `ClientConfig`.
- Puzzles Lib `KeyMappingHelper.registerUnboundKeyMapping`; its screen events cancel NeoForge's `ScreenEvent` Pre events.
- Sort: `ContainerActionExecutor.sortRegion` and `SlotRegionClassifier.classify`. Refill: `ToolRefillHandler` and `StackRefillHandler.findReplacementSlot`, with `pack/config/inventoryessentials-common.toml`. Trash: `TrashSlotGuiHandler.runKeyBindings`, `DefaultDeletionProvider.deleteContainerItem`.
- Both mixins appear as applied in the local client's debug log of 2026-12-25.
