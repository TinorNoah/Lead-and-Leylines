+++
path = "mods/another-config-manager.pw.toml"
kind = "client"
status = "verified"
evidence = ["source", "config"]
checked = 2026-12-29
gaps = []
+++

# Another Config Manager

Another Config Manager (`another_config_manager`, `another_config_manager-1.1.0.0.0-neoforge-1.21.1.jar`, `both` sides, MIT license, authors `Unfamily, Iskandert`) provides an in-game browser and editor for NeoForge `ModConfigSpec` config trees, including CSV table and HSV color editors. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `another_config_manager-1.1.0.0.0-neoforge-1.21.1.jar` (`side = "both"`, `pack/mods/another-config-manager.pw.toml`).
- **Why `both`:** `docs/mods/rules.md:60` notes it is required on servers by Iskandert's Library / Replication AE2 Bridge.
- **Stale doc note:** `docs/mods/utility.md:126` still lists `another_config_manager-1.0.0.0.0-neoforge-1.21.1.jar` and side `client` instead of `1.1.0.0.0` and `both`.
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `another_config_manager-common.toml` (`csv_manager = []`, `color_manager = []`, `replace_mods_button = false`).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.252,)`, `minecraft` `[1.21.1]`. No other mod dependencies, no bundled JarJar libraries, and no access transformer.
- **Mixins (`another_config_manager.mixins.json`):** `0` common, `0` server, `1` client (`ModListScreenMixin`). Injects at `HEAD` of `ModListScreen.init` (`remap = false`) and redirects the Mods button to `ConfigModBrowserScreen` only when `replace_mods_button = true`.
- **Config screen factories (`ConfigScreenFactoryBootstrap`):** During `FMLClientSetupEvent`, registers ACM's config screen factory for mods that have `ModConfig` specs and are either claimed by ACM or lack an existing `IConfigScreenFactory` (skipping unclaimed mods if `configured` is loaded).
- **Client command (`ConfigOpenerCommand` via `AcmCommandBootstrap`):** `/another_config_manager config [modId]` (requires permission level `2`) opens the ACM mod browser or a specific mod's config editor regardless of `replace_mods_button`.
- **Common config (`AcmConfig.java`, `another_config_manager-common.toml`):**
  - `csv_manager = []` — override strings for `CsvRuleRegistry`.
  - `color_manager = []` — override strings for `ColorRuleRegistry`.
  - `replace_mods_button = false` — when `true`, replaces the NeoForge Mods button with the ACM browser.
- **Hooks:** `CsvBindingsConfigHooks` reloads `CsvRuleRegistry` and `ColorRuleRegistry` on `ModConfigEvent.Loading` and `Reloading`.

## Evidence

- `pack/mods/another-config-manager.pw.toml` (`another_config_manager-1.1.0.0.0-neoforge-1.21.1.jar`, sha1 `1ebb9a9c857e66159046c4d15d2bc0edb612c88d`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `another_config_manager.mixins.json`.
- Decompiled source (`37` files): `AnotherConfigManager.java`, `AcmConfig.java`, `ModListScreenMixin.java`, `AcmCommandBootstrap.java`, `ConfigOpenerCommand.java`, `ConfigScreenFactoryBootstrap.java`, `CsvBindingsConfigHooks.java`.
- Runtime config: `another_config_manager-common.toml`.
- `docs/mods/rules.md:60`, `docs/mods/utility.md:126`.
