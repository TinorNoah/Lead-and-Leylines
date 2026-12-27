+++
path = "mods/keybindspurger.pw.toml"
kind = "client"
status = "verified"
evidence = ["code"]
checked = 2026-12-26
gaps = []
+++

# KeybindsPurger

Client-only. Adds four kinds of small button to the key binding list that unbind or reset many keys at once. It has no keys, no config, no items, and no server part. Players see it only on that one screen.

## In this pack

- The buttons are not on the first Key Binds screen. [Key Atlas](key-atlas.md) replaces it, so the player must press **Classic list** there to reach the [Controlling](controlling.md) list, where the buttons are.
- `docs/installed/catalog.toml` says it "Clears conflicting keybinds". It does not look at conflicts at all. It clears every binding in the chosen scope, conflicting or not. To find or fix conflicts, use Key Atlas or Controlling's conflict filter.
- There is no pack override, and the mod writes no config file.
- "Reset" goes back to the pack's keys, not the mods' own. [Default Options](default-options.md) overwrites each binding's stored default with the value from `pack/config/defaultoptions/keybindings.txt`, and this mod resets to that stored default.

## Technical behaviour

| Button | Where | Effect |
|---|---|---|
| `x` | Left edge of each category header | Unbinds every key listed under that header |
| `r` | Beside `x` | Resets every key listed under that header to its default key and modifier |
| `A` | Bottom left corner, upper of the two | Unbinds everything, including movement, attack, use, inventory, and chat |
| `M` | Bottom left corner, lower | Unbinds everything except a fixed list of 35 names: the 34 vanilla bindings and Fabric's Mod Menu key, which is not in this pack |

- **There is no confirmation and no undo.** Changes apply at once and are saved to `options.txt` when the screen closes. The way back from `A` or `M` is Controlling's "Reset Keys" (press twice), or `r` on each category. Either one loses the player's own custom keys.
- `M` is drastic here. The local client's `options.txt` lists 681 bindings, so it clears roughly 650, among them the backpack, map, combat, gun, and spell keys.
- `x` and `r` act on the rows currently shown under the header. A search or filter narrows what they touch. Controlling's sort modes remove the headers, and the `x` and `r` buttons with them.

`MixinManager` checks for Controlling at startup and applies only one pair of mixins:

| Mixin | Target | Applied here |
|---|---|---|
| `CCKeyBindsScreenMixin` | Controlling `NewKeyBindsScreen` (`A`, `M`) | yes |
| `CCKeyBindsListCategoryEntryMixin` | Controlling `NewKeyBindsList.CategoryEntry` (`x`, `r`) | yes |
| `KeyBindsScreenMixin`, `KeyBindsListCategoryEntryMixin` | The vanilla versions of the same classes | no, because Controlling is installed |

## Integrations

- [Controlling](controlling.md): hosts all the buttons in this pack.
- [Key Atlas](key-atlas.md): hides them behind "Classic list".
- [Default Options](default-options.md): decides what `r` resets to.
- [KeyBind Bundles](keybind-bundles.md): `A` and `M` also unbind bundle keys and the menu modifier. Bundle contents are stored elsewhere and are not touched.

## Needs a runtime test

- **Invisible live buttons.** Each category's `x` and `r` are registered on the screen as soon as the list is built, at position 0, 0, and are moved only while their row is drawn. By the code, a click in the top left 12 by 12 pixels hits the `x` of the first category that has not been scrolled into view, and buttons of rows that scrolled away stay clickable at their last position in the left 24 pixels. Either would silently unbind a whole category. Not confirmed in play.
- That the category mixin applies cleanly next to those of KeyBind Bundles. A client debug log from 2026-12-25 shows `CCKeyBindsScreenMixin` applied without error, but the list classes were never loaded in that session, so nobody had opened the list.

## Evidence

- Build `KeybindsPurger-1.4.0-neoforge-1.21.1.jar`, SHA-1 matches packwiz.
- `Utils.clearKeyMapping` and `resetKeyMapping`, `Constants.VANILLA_KEYBINDS`, `MixinManager.shouldApplyMixin`, and the four mixin classes.
- `KeyMappingDefaultsHandler.loadDefaults` in Default Options (`setDefaultKey`); `SortOrder.sort` in Controlling (drops rows that are not keys).
- Minecraft 1.21.1: `AbstractSelectionList.renderListItems` draws only rows in view, `ContainerEventHandler.mouseClicked` offers a click to every registered child, and `OptionsSubScreen.removed` saves options.
