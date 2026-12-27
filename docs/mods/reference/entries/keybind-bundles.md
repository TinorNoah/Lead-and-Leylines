+++
path = "mods/keybind-bundles.pw.toml"
kind = "client"
status = "verified"
evidence = ["code", "config"]
checked = 2026-12-26
gaps = []
+++

# KeyBind Bundles

Client-only. Lets a player group several key bindings under one key. Pressing that key opens a radial menu, and clicking a segment fires the chosen binding. It adds no items, blocks, recipes, or world content, and the server never sees it. Players notice it only if they build a bundle.

## In this pack

- The pack ships no bundles. Bundles are stored in `keybind_bundles.json` in the game folder (not under `config/`), one file for all worlds, and no such file exists under `pack/`. Every player starts with an empty list.
- There is no pack override. The generated `config/keybindbundles-client.toml` holds the four defaults listed below.
- `pack/config/defaultoptions/keybindings.txt` does not set either of the mod's keys, so its own defaults apply: Left Alt for the menu modifier, and unbound for the screen shortcut.
- **The bundle editor is one step deeper here than upstream.** [Key Atlas](key-atlas.md) replaces the vanilla Key Binds screen before it opens, and Key Atlas has no bundle buttons. The player has to press **Classic list** in Key Atlas, which opens the [Controlling](controlling.md) list. "Add key bundle", "Edit", and "Select" exist only in that list. The same happens inside the editor: "Add Entry" lands on Key Atlas first, and "Classic list" must be pressed again to reach the "Select" buttons.
- Left Alt is shared. The pack also puts ParCool's dodge, breakfall, and horizontal wall run on it, and other mods default to it. NeoForge fires every binding on a pressed key, so holding Left Alt for a menu can also trigger those.

## Technical behaviour

### Keys

| Name | Binding ID | Default | What it does |
|---|---|---|---|
| Open Bundle radial menu | `key.keybindbundles.open_radial_menu` | Left Alt | A modifier, does nothing alone. Held while pressing a bundle key, it forces the menu open even if the bundle has a bookmark |
| Open Key Bindings Screen | `key.keybindbundles.open_screen` | unbound | Opens the Key Binds screen from the game on key release. Here that is Key Atlas |
| Key bundle NAME | `key.keybindbundles.bundle_<uuid>` | unbound | One per bundle the player creates. Must be bound by hand |

The mod sorts its own category to the top of the list.

### Making a bundle

1. Options, Controls, Key Binds, **Classic list**, then "Add key bundle" in the KeyBind Bundles category. Type a name.
2. Bind the new bundle key, then press "Edit" beside it.
3. "Add Entry" opens the key list in select mode, where each row shows "Select". Bundle keys are hidden in this mode, so bundles cannot be nested.
4. In the editor: left click edits an entry's title and item icon, Shift + left click removes it, right click moves it clockwise, Shift + right click moves it counterclockwise. The cross in the bottom right corner deletes the bundle after a confirmation.

The icon can be any registered item ID, with autocomplete. An icon whose item no longer exists falls back to none. An entry whose binding belongs to a removed mod stays in the menu and does nothing.

### Using a bundle

- Pressing the bundle key opens the ring and frees the cursor, so the camera stops turning. The menu closes when the key is released.
- Left click a segment to press that binding. It stays held until the mouse button is released. Clicks count between 10 and 100 GUI pixels from the centre.
- Space, Enter, or numpad Enter on a hovered segment closes the menu and holds the binding for as long as that key stays down. Space therefore does not jump while a menu is open.
- Right click a segment to bookmark it (red). From then on the bundle key fires the bookmarked binding directly, held for as long as the key is held. Hold Left Alt with the bundle key to see the menu again. Right click the bookmark to clear it.
- Opening any screen closes the menu.

The bookmark is stored as a position, not as an entry. Removing an entry before it, or moving entries around, silently leaves the bookmark on a different binding.

### Config: `config/keybindbundles-client.toml`

| Option | Here | Effect |
|---|---|---|
| `toggleMenu` | false | true: one press opens the menu, and it stays until a second press, a pick, or a screen |
| `triggerKeymappingOnRelease` | false | true: releasing the bundle key fires the hovered segment without a click. The cursor may be outside the ring |
| `clipMouseToMenu` | false | true: keeps the cursor within 110 GUI pixels of the centre |
| `ignoreInvalidKeyChecks` | false | true: `InputConstants.isKeyDown` returns false for key codes of 0 or less and logs the calling class once |

### How it fires another mod's key

The chosen binding is given a fake key code (22745) for the duration of the press. The mod then marks it down, raises its click count, and posts a normal NeoForge key input event with that code. `InputConstants.isKeyDown(22745)` always answers true. Bindings work whether a mod reads `isDown`, `consumeClick`, or the input event. Fullscreen and screenshot are special-cased. If options are saved during a press, the real key is written, so a binding is not lost.

| Mixin | Target | Effect |
|---|---|---|
| `KeyMappingMixin` | `KeyMapping` | Temporary key swap, safe saving, mod category first |
| `InputConstantsMixin` | `InputConstants.isKeyDown` | Fake key reads as down; optional invalid-code guard |
| `KeyboardHandlerMixin` | `KeyboardHandler.keyPress` | Space and Enter activate a segment |
| `ClientLanguageMixin` | `ClientLanguage` | Gives `bundle_<uuid>` keys a readable name in any key list |
| `KeyBindsListMixin`, `KeyEntryMixin` | vanilla Key Binds list, and Controlling's list | "Add key bundle", "Edit", "Select" |
| `NewKeyEntryMixin` | Controlling's `KeyEntry` | Same buttons in Controlling |

## Integrations

- [Controlling](controlling.md): built-in support, and the only screen in this pack where bundles can be created or edited.
- [Key Atlas](key-atlas.md): intercepts the Key Binds screen first, see above. It lists bundle keys like any other binding.
- [KeybindsPurger](keybindspurger.md): its "purge all" and "purge non-vanilla" buttons also unbind bundle keys and the Left Alt modifier. The bundles themselves survive.
- [Default Options](default-options.md): could set the two fixed keys. It cannot ship bundles through `keybindings.txt`.

## Needs a runtime test

- The full path through Key Atlas, Classic list, and Controlling for "Add Entry", including returning to the editor with the new entry shown.
- A bundled binding that has its own Ctrl, Shift, or Alt modifier. The click count is raised, but NeoForge's `isDown()` still checks the modifier, so held actions may not respond.
- Whether Left Alt plus a bundle key also dodges with ParCool.
- A hand-edited `keybind_bundles.json` with broken JSON. The loader catches only I/O errors, so a syntax error may surface as a client setup failure.

## Evidence

- Build `keybindbundles-1.5.0.jar`, SHA-1 matches packwiz.
- `ModKeyBindBundles` (keys, events), `KeyBindBundleManager` (storage, `RadialKeyMapping.onClick`), `KeyMappingUtil` (`press`, `pressHeld`, `release`), `KeybindSelectionOverlay` (clicks, close), `KeyBundleModificationScreen` (editor, bookmark handling), `KeyBindListModification`, `KBClientConfig`.
- Key Atlas interception: `com.justjosh99.keyatlas.mixin.GuiMixin` cancels `Minecraft.setScreen` for a plain `KeyBindsScreen`, and `KeyAtlasScreen.openClassic` lets the next one through. Controlling then swaps it in `ClientEventHandler.openGui`.
- NeoForge 21.1.268: `KeyMapping.set` and `click` loop over every mapping on the key. `ClientModLoader.finishModLoading` reloads options after mods load, which is when saved bundle keys are read back.
- `pack/config/defaultoptions/keybindings.txt`; generated `keybindbundles-client.toml` and `options.txt` from the local client instance.
