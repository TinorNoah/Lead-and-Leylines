+++
path = "mods/puzzles-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Puzzles Lib

Puzzles Lib (`puzzleslib`, `puzzleslib-v21.1.66-mc1.21.1+neoforge.jar`, `both` sides, MPL-2.0, author `Fuzs`) is Fuzs's shared multi-loader abstraction library covering events, networking, configs, registries, data generation, attachments, capabilities, and UI helpers. It registers no items, blocks, entities, assets, lang keys, or config files of its own.

Required dependencies: `minecraft` `[1.21.1,1.21.2)`, `neoforge` `[21.1.21,)`.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Generated configs:** None under `.cache/mod-reference/server-config/` or Prism `config/`.
- **Why it is installed:** Required dependency for 10 installed Fuzs mods (see Integrations). Removing it prevents them from loading.

## Technical behaviour

- **Entrypoint (`PuzzlesLibMod`):** Constructs an optional `puzzleslib` `NetworkHandler` carrying `ClientboundEntityCapabilityMessage` and registers platform event handlers via `ProxyImpl.get().registerEventHandlers()`.
- **Common mixins (`puzzleslib.common.mixins.json`, 8 declared; 2 active in production):** `MixinConfigPluginImpl` gates 6 mixins behind `ModLoaderEnvironment.isDevelopmentEnvironment("puzzleslib")` (`DataCommandsMixin`, `EnchantCommandMixin`, `client.ClientSuggestionProviderMixin`, `client.EditBoxMixin`, `server.DedicatedServerSettingsMixin`, `server.EulaMixin`). Only 2 apply in production:
  - `AbstractMinecartMixin`: delegates `AbstractMinecart.createMinecart` to `MinecartTypeRegistryImpl.createMinecartForType(...)` for custom minecart types.
  - `client.ModelBakeryMixin`: passes the `BlockStateModelLoader` instance created in `ModelBakery.<init>` to `ModelLoadingHelper.setModelLoader(...)`.
- **NeoForge mixins (`puzzleslib.neoforge.mixins.json`, 12 declared; 10 active in production):** `MixinConfigPluginNeoForgeImpl` gates `AbstractPackResourcesNeoForgeMixin` and `DatagenModLoaderNeoForgeMixin` to dev environments only. The 10 active mixins are:
  - `EnchantedCountIncreaseFunctionNeoForgeMixin`, `EnchantmentHelperNeoForgeMixin`, and `LootItemRandomChanceWithEnchantedBonusConditionNeoForgeMixin`: route loot/drop enchantment levels through `ComputeEnchantedLootBonusEvent`.
  - `MenuProviderWithDataNeoForgeMixin`: adds default `writeClientSideData` delegating to `MenuTypeWithData.encodeMenuData`.
  - `TagsProviderNeoForgeMixin`: implements `FileHelperDataProvider` to expose/replace `existingFileHelper`.
  - 5 accessors: `BiomeSpecialEffectsBuilderNeoForgeAccessor`, `MobSpawnSettingsBuilderNeoForgeAccessor`, `NewRegistryEventNeoForgeAccessor`, `client.accessor.BlockColorsNeoForgeAccessor`, and `client.accessor.ItemColorsNeoForgeAccessor`.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens client GUI/input/screen internals (`KeyMapping`, `Gui`, `GuiGraphics`, `AbstractSelectionList`, `Screen`, `AbstractContainerScreen`, `AbstractFurnaceScreen`, `CrafterScreen`, `CraftingScreen`, `CreativeModeInventoryScreen`, etc.).
- **SPI services (`META-INF/services/`):** `ModLoaderEnvironment`, `ClientProxyImpl`, and `ProxyImpl`.
- **Assets / data / lang:** None (`0` files).
- **Code footprint:** 685 decompiled Java files under `fuzs.puzzleslib.{api,impl,mixin,neoforge}`.

## Integrations

- **Required dependents (10):** [eternal-nether](eternal-nether.md) (`[21.1.27,)`), [fast-item-frames](fast-item-frames.md) (`[21.1.7,)`), [illager-invasion](illager-invasion.md) (`[21.1.7,)`), [let-me-sleep](let-me-sleep.md) (`[21.1.48,)`), [locked-in-slots](locked-in-slots.md) (`[21.1.48,)`), `magnum-torch` (`[21.1.36,)`), [mutant-monsters](mutant-monsters.md) (`[21.1.10,)`), [open-together](open-together.md) (`[21.1.48,)`), `sea-life` (`[21.1.44,)`), and [visual-workbench](visual-workbench.md) (`[21.1.48,)`).

## Needs a runtime test

- None.

## Evidence

- Pack entry: `pack/mods/puzzles-lib.pw.toml` (`puzzleslib-v21.1.66-mc1.21.1+neoforge.jar`, `sha1:fd584167f1277aef5411a98a22390c65cabe6e07`, CurseForge project `495476`, file `9331322`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/services/*`, `pack.mcmeta`, `puzzleslib.common.mixins.json`, `puzzleslib.neoforge.mixins.json`.
- Decompiled source: `.cache/mod-reference/src/puzzles-lib/main/fuzs/puzzleslib/impl/PuzzlesLibMod.java`, `mixin/{MixinConfigPluginImpl,AbstractMinecartMixin,client/ModelBakeryMixin}.java`, and `neoforge/mixin/{MixinConfigPluginNeoForgeImpl,EnchantedCountIncreaseFunctionNeoForgeMixin,EnchantmentHelperNeoForgeMixin,LootItemRandomChanceWithEnchantedBonusConditionNeoForgeMixin,MenuProviderWithDataNeoForgeMixin,TagsProviderNeoForgeMixin}.java`.
- Cross-jar dependency scan: `META-INF/neoforge.mods.toml` across 678 installed jars.
