+++
path = "mods/better-modlist-neoforge.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Better Modlist

Better Modlist (`mod_menu`, `better_modlist-21.1.5.jar`, `client` side, MIT license, authors `foxy, Prospector, haykam821, TerraformersMC`) is an unofficial NeoForge port of Fabric Mod Menu that replaces and enhances NeoForge's Mods screen. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `better_modlist-21.1.5.jar` (`side = "client"`, `pack/mods/better-modlist-neoforge.pw.toml`).
- **Stale doc note:** `docs/mods/utility.md:100` still lists `better_modlist-21.1.1.jar` instead of `21.1.5`.
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives on the client at `config/mod_menu-client.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.181,)` and `minecraft` `[1.21,1.21.1)` (exclusive upper bound in metadata), `side = "CLIENT"`. Optional: `connector` `[1,)` (`AFTER`).
- **Bundled JarJar library & AT:** Bundles `META-INF/jarjar/TextPlaceholderAPI-neoforge-e1a427d5b9.jar` (`placeholder_api`). Uses `META-INF/accesstransformer.cfg`.
- **Mixins (`mod_menu.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `0` common, `0` server, `4` client (`AccessorGridLayout`, `MixinBrandingControl`, `MixinPauseScreen`, `MixinTitleScreen`).
- **Runtime config defaults (`mod_menu-client.toml`):**
  - `[main]`: `sorting = "ASCENDING"`, `compact_list = false`, `mods_button_style = "CLASSIC"`, `game_menu_button_style = "REPLACE"`, `mod_count_location = "TITLE_SCREEN"`, `easter_eggs = true`, `random_java_colors = false`, `translate_names = true`, `translate_descriptions = true`, `quick_configure = true`, `modify_title_screen = true`, `modify_game_menu = true`, `config_mode = false`, `editor_mode = false`, `disable_drag_and_drop = false`, `use_catalogue_icon = true`, `always_use_square_icon = false`, `dummy_animation_interval = 20`, `dummy_animation_fade = 5`.
  - `[hide]`: `show_libraries = false`, `hide_mod_links = false`, `hide_mod_license = false`, `hide_badges = false`, `hide_badge = []`, `hide_mod_credits = false`, `hide_config_buttons = false`, `hide_screen_top = false`, `hidden_mods = []`, `hidden_configs = []`.
  - `[count]`: `count_hidden_mods = true`, `count_children = true`, `count_libraries = true`.
  - Top-level: `mod_badges = []`, `mod_parents = []`.

## Integrations

- **Coexists with:** [another-config-manager](another-config-manager.md) (whose `replace_mods_button` defaults to `false`, leaving Better Modlist's Mods screen active unless changed).

## Evidence

- `pack/mods/better-modlist-neoforge.pw.toml` (`better_modlist-21.1.5.jar`, sha1 `f562b7e1a05deb3b8bb8e1bd7958fc1dbd99b626`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `mod_menu.mixins.json`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/TextPlaceholderAPI-neoforge-e1a427d5b9.jar`.
- Client runtime config `mod_menu-client.toml`.
- `docs/mods/utility.md:100`.
