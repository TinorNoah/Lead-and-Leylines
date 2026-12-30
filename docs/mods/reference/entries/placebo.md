+++
path = "mods/placebo.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Placebo

Placebo (`placebo`, `Placebo-1.21.1-9.9.4.jar`, `both` sides, MIT, author `Shadows_of_Fire`) is the shared core library for the Apotheosis/Apothic suite, Gateways to Eternity, Toast Control, and the Fast* mods. It registers no items, blocks, entities, or biomes, but provides dynamic data registries, a loot pool entry type, admin commands, mixins, and optional client supporter cosmetics.

Required dependencies: `minecraft` `[1.21.1,)`, `neoforge` `[21.1.187,)`.

## In this pack

- **Pack overrides:** None under `pack/` (no shipped `placebo.cfg`, KubeJS script, or quest references).
- **Generated runtime config (`placebo.cfg`):** Identical in `.cache/mod-reference/server-config/placebo.cfg` and the Prism instance config:
  - `wandering_trader."Clear Generic Trades" = false`
  - `wandering_trader."Clear Rare Trades" = false`
- **Supporter cosmetics:** On client setup, `TrailsManager` and `WingsManager` spawn background threads fetching `PatreonTrails.txt` and `PatreonWings.txt` from `https://raw.githubusercontent.com/Shadows-of-Fire/Placebo/1.16/` and register two keybindings (`placebo.toggleTrails` on GLFW key `329`, `placebo.toggleWings` on GLFW key `328`). The jar bundles 17 wing textures under `assets/placebo/textures/wings/` and adds `WingLayer` to player skin renderers.

### Problems found

- **Stale `invasiveopts` claim in `docs/mods/performance.md:68`:** The doc states `invasiveopts-1.0.27.jar` has active mixins fixing hot-path bugs in Placebo. In the installed `invasiveopts-1.0.27.jar`, both Placebo mixins (`DynamicHolderMixin` and `CachedObjectMixin`) carry `@Condition(value = "placebo", versionPredicates = {"<=9.9.1"})`, so neither applies to Placebo `9.9.4`. Placebo `9.9.4` still performs eager string concatenation in `DynamicHolder.get()` (`"Trying to access unbound value: " + this.id`) and stream allocation in `CachedObject.hashComponents(...)`.

## Technical behaviour

- **Registered game hooks (`Placebo.java`):**
  - Loot pool entry type `placebo:stack_entry` (`StackLootEntry.TYPE`).
  - Dynamic registries: `gear_sets` (`GearSetRegistry`), `wanderer_trades` (`WandererTradesRegistry`, listens to `WandererTradesEvent` and honours `placebo.cfg`), and `brewing_mixes` (`MixRegistry`, mutates `PotionBrewing.potionMixes`/`containerMixes` on `ServerAboutToStartEvent` and reload).
  - Custom `TextColor`: replaces `TextColor.NAMED_COLORS` with a mutable `HashMap` and registers `GradientColor.RAINBOW`.
  - Network payloads: `ButtonClickPayload`, `PatreonDisablePayload`, and `ReloadListenerPayloads.{Start,Content,End}`.
  - Resource reload event bridge: posts `ResourceReloadEvent` on server and client resource reloads.
- **Commands (`PlaceboCommand.java`):**
  - `/placebo serialize_loot_table <loot_table>` (permission level `2`): encodes a loaded loot table to `datagen/<namespace>/loot_table/<path>.json`.
  - `/placebo hand`: prints the held item encoded with `OptionalStackCodec`.
  - `/placebo get_dimension_type`: prints the current level's `DimensionType` registry key.
- **Client tooltip scrolling (`PlaceboClient.java`):** Supports Shift + mouse-wheel scrolling for items implementing `SpecialTooltipItem`.
- **Mixins (`placebo.mixins.json`, 4 common, 2 client):**
  - `AnvilBlockMixin`: posts `AnvilLandEvent` at the tail of `AnvilBlock.onLand`.
  - `DataProviderMixin`: overwrites `DataProvider.saveStable` to use `FieldOrderingFactory`.
  - `HashCacheMixin`: skips `META-INF/coremods.json`, `META-INF/neoforge.mods.toml`, and `*.mixins.json` during stale-file purging.
  - `ItemStackMixin`: implements `CachedObject.CachedObjectSource` with a lazily allocated `ConcurrentHashMap`.
  - `client.AbstractContainerScreenMixin`: marks `AbstractContainerScreen` with `DrawsOnLeft`.
  - `client.ChatComponentMixin`: unescapes `"\\\\n"` to `"\n"` in `logChatMessage`.
- **Access transformer (`META-INF/accesstransformer.cfg`, 16 entries):** Opens fields/constructors/methods on `RecipeManager`, `LootPool$Builder`, `StateHolder`, `StateDefinition`, `TextColor`, `AbstractContainerMenu`, `PotionBrewing`, and `Screen`.
- **Assets:** `assets/minecraft/atlases/blocks.json`, 9 lang files (`en_us.json` has 6 keys: keybind category/names and 3 command messages), and 17 wing textures (`angel` through `white_dragon`).

## Integrations

- **Required dependents (12):** [apotheosis](apotheosis.md) (`[9.9.4,)`), `apotheosis-balance-configurator` (`[9.9.1,)`), `apotheosis-no-flight` (`[9.9.1,)`), `apothic-attributes` (`[9.9.0,)`), `apothic-compats` (`[9.6.1,)`), [apothic-enchanting](apothic-enchanting.md) (`[9.9.0,)`), `apothic-spawners` (`[9.9.0,)`), `fastfurnace` (`[9.9.0,)`), `fastsuite` (`[9.9.0,)`), `fastworkbench` (`[9.9.0,)`), [gateways-to-eternity](gateways-to-eternity.md) (`[9.9.1,)`), and [toast-control](toast-control.md) (`[9.9.0,)`).
- **Version-gated mixin consumer:** `invasive-optimizations` (`invasiveopts-1.0.27.jar`) targets `placebo <=9.9.1` and does not apply on `9.9.4` (see Problems found).

## Needs a runtime test

- Confirm whether `TrailsManager` / `WingsManager` GitHub fetches succeed or log errors in offline/firewalled environments (non-fatal background threads).

## Evidence

- Pack entry: `pack/mods/placebo.pw.toml` (`Placebo-1.21.1-9.9.4.jar`, `sha1:007d52a42020a331d5272495f6d676e0ad1a2c13`, CurseForge project `283644`, file `9153039`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `placebo.mixins.json`, `assets/placebo/lang/en_us.json`, asset listing.
- Configs: `.cache/mod-reference/server-config/placebo.cfg` and Prism `config/placebo.cfg`.
- Decompiled source: `.cache/mod-reference/src/placebo/main/dev/shadowsoffire/placebo/{Placebo,PlaceboClient,PlaceboConfig}.java`, `commands/{PlaceboCommand,SerializeLootTableCommand,HandToJsonCommand,GetDimensionTypeCommand}.java`, `patreon/{TrailsManager,WingsManager}.java`, `systems/{gear/GearSetRegistry,mixes/MixRegistry,wanderer/WandererTradesRegistry}.java`, `reload/DynamicHolder.java`, `util/CachedObject.java`, and all 6 mixin classes under `mixin/`.
- Cross-mod check: `.cache/mod-reference/src/invasive*/main/dev/qther/invasiveopts/mixin/placebo/*/*.java` (`DynamicHolderMixin`, `CachedObjectMixin`) and `META-INF/neoforge.mods.toml` across 678 installed jars.
