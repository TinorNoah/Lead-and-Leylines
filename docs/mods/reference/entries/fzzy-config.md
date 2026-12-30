+++
path = "mods/fzzy-config.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# Fzzy Config

Fzzy Config (`fzzy_config`, `fzzy_config-0.7.7+fix1+1.21+neoforge.jar`, `both` sides, license `TDL-M`, author `fzzyhmstrs`) is a Kotlin-based configuration library that provides automatic GUI config screens, validation, multi-format file persistence, and client-server config synchronization. Players only encounter it indirectly through config screens opened for dependent mods.

## In this pack

- **Build:** `fzzy_config-0.7.7+fix1+1.21+neoforge.jar` (`sha1:aa04a2ddbce2f50b21d667d2f3e589f9e043e472`, CurseForge `1005914` / file `9326327`, `side = "both"`, `2,392,720` bytes, `pack/mods/fzzy-config.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "fzzy_config"`, `version = "0.7.7+fix1+1.21+neoforge"`, `displayName = "Fzzy Config"`, `modLoader = "javafml"` `[1,)`, `0` mixins, `0` access transformers, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.0.0-beta,)`, `BOTH`), `minecraft` (`[1.21,)`, `BOTH`), and `kotlinforforge` (`[5.3.0,)`, `BOTH`; pack ships `kotlinforforge-5.13.0-all.jar`).
- **Bundled JarJar libraries (`META-INF/jarjar/metadata.json`):** `net.peanuuutz.tomlkt:tomlkt-jvm:0.3.7` (`META-INF/jars/tomlkt-jvm-0.3.7.jar`) and `blue.endless:jankson:1.2.3` (`META-INF/jars/jankson-1.2.3.jar`).
- **Pack overrides / server configs:** None under `pack/` and none generated in `.cache/mod-reference/server-config/`.
- **Client runtime config:** The Prism client generates `config/fzzy_config/keybinds.toml` (version `1`), controlled by `KeybindsConfig` (`RegisterType.CLIENT`, no GUI screen). It stores GUI navigation/editing shortcuts (`Page Up`/`Page Down`, `Home`/`End`, `Ctrl+C`/`V`/`X`/`S`/`Z`/`E`, `Ctrl+F` or `F3` to focus search, `Backspace` for back, `F1` for info, `Shift+Escape` for full exit, `Shift+F10`/`Menu`/Right-click for context menu, and `Enter`/`Keypad Enter` to act). Comments in the generated file note that `cut` and `act` are not currently used.
- **Content:** Library only — `0` TSV rows (`data/fzzy-config.tsv` absent) and no blocks, items, entities, recipes, or worldgen.

### Problems found

- **Doc drift (`docs/mods/performance.md:48`):** Still lists `fzzy_config-0.7.7+1.21+neoforge.jar` and only names Subtle Effects as a dependent; the pack installs `0.7.7+fix1+1.21+neoforge.jar` and four installed mods declare `fzzy_config` as a required dependency.
- **Upstream command/lang quirks (verified in jar, low impact):**
  - In `PlatformUtils.registerCommands`, the `list` subcommand is attached under `/configure_update <id> list` rather than `/configure_update list`, so listing quarantined updates requires supplying a string `<id>` argument.
  - In `assets/fzzy_config/lang/en_us.json`, `fc.command.rejected` reads `"Update Accepted: %s"`, and `fc.validated_field.expression.min.tip` / `max.tip` swap `"Max"` and `"Min"`.

## Technical behaviour

- **Entrypoints:** `FzzyConfigNeoForge` (`@Mod("fzzy_config")`) registers `NetworkEvents` listeners on `NeoForge.EVENT_BUS` (`OnDatapackSyncEvent`, `ServerStartedEvent`, `GameShuttingDownEvent`) and the mod bus (`RegisterPayloadHandlersEvent`, `RegisterConfigurationTasksEvent`), plus `RegistryBuilderImpl.registerRegistries`, `NetworkApiImpl.onRegister`, and `PlatformUtils.registerCommands`. `FzzyConfigNeoForgeClient` (`dist = [Dist.CLIENT]`) is an empty marker class.
- **Config API:** `ConfigApi` and `ConfigApiJava` support `RegisterType` (`BOTH`, `SERVER`, `CLIENT`), `SaveType` (`OVERWRITE`, `SEPARATE`), and four `FileType` backends (`.toml`, `.json`, `.json5`, `.jsonc`) backed by the bundled `tomlkt` and `jankson` jars. `PlatformUtils.customScopes()` reads `modProperties.fzzy_config` to group mod configs under a custom GUI scope.
- **Networking (`NetworkEvents.registerPayloads`):** Registers an optional payload channel `fzzy_config` with six payload types: `ConfigSyncS2CCustomPayload` (configuration and play S2C), `ConfigPermissionsS2CCustomPayload` (S2C), `ConfigUpdateS2CCustomPayload` (S2C), `ConfigUpdateC2SCustomPayload` (C2S), `SettingForwardCustomPayload` (bidirectional), and `DynamicIdsS2CCustomPayload` (S2C). A login `ConfigurationTask` pushes synced configs during configuration, and `OnDatapackSyncEvent` resyncs on join/reload.
- **Admin command:** `/configure_update <id> {list|inspect|accept|reject}` (requires permission level `3`) manages quarantined client-submitted server config updates stored in `SyncedConfigRegistry`.
- **Localization:** `assets/fzzy_config/lang/en_us.json` holds `287` UI strings covering config widgets, validation messages, expression editor tooltips, search filters, keybind labels, and restart/reload prompts.

## Integrations

Dependency declarations verified from installed jars' `META-INF/neoforge.mods.toml`:

- **Required runtime:** [kotlin-for-forge](kotlin-for-forge.md) (`kotlinforforge`, `[5.3.0,)`, `BOTH`; pack ships `5.13.0`).
- **Required by (4 installed mods):**
  - [Simply Swords](simply-swords.md) (`simplyswords`): `[0.6.6,)`, `BOTH`.
  - `simplymore` (`simply-more`): `[0.6.6,)`, `BOTH`.
  - `simplytooltips` (`simply-tooltips`): `[0.6.6,)`, `BOTH`.
  - `subtle_effects` (`subtle-effects`): `[0.7.7+1.21,)`, `CLIENT` (also sets `[modProperties] fzzy_config = "subtle_effects"`).

Four menu/UI jars (`drippy-loading-screen`, `fancymenu`, `konkrete`, `melody`) were absent from `.cache/mod-files/` and the `LL-claude-test` mods folder during the scan, so their TOMLs were not checked.

## Evidence

- `pack/mods/fzzy-config.pw.toml` (`fzzy_config-0.7.7+fix1+1.21+neoforge.jar`, `sha1:aa04a2ddbce2f50b21d667d2f3e589f9e043e472`, CurseForge `1005914` / `9326327`, `side = "both"`).
- Archive metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/jarjar/metadata.json`, `assets/fzzy_config/lang/en_us.json` (`287` keys).
- Decompiled source under `.cache/mod-reference/src/fzzy-config/main/` (`272` `.java` files, plus bundled `nested-jankson-1.2.3/` and `nested-tomlkt-jvm-0.3.7/`): `FzzyConfigNeoForge.java`, `FzzyConfigNeoForgeClient.java`, `FC.java`, `FCC.java`, `api/{ConfigApi,ConfigApiJava,FileType,RegisterType,SaveType}.java`, `impl/config/KeybindsConfig.java`, `networking/NetworkEvents.java`, `registry/SyncedConfigRegistry.java`, `util/platform/impl/{PlatformUtils,RegistryBuilderImpl}.java`.
- Runtime client config: `PrismLauncher/instances/Lead and Leylines/.minecraft/config/fzzy_config/keybinds.toml`.
- Existing doc checked: `docs/mods/performance.md:48`.
- Upstream issue tracker (from `neoforge.mods.toml`): https://github.com/fzzyhmstrs/fconfig/issues
