+++
path = "mods/worldweaver-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "pack-override", "data"]
checked = 2026-12-30
gaps = []
+++

# WorldWeaver: New Dawn

WorldWeaver: New Dawn (`wover`, `worldweaver-21.0.37.jar`, `both` sides, MIT, authors `Quiqueck, Raijin2312`) is a NeoForge world-generation, registry, biome, surface, structure, feature, preset, and event library used by the BetterX New Dawn suite. It registers no gameplay items or blocks (`0` TSV rows), but it adds BetterX world presets (`wover:{normal,large,amplified,superflat}`), optional update/welcome UI on clients, and server/client world-preset defaults.

Required dependencies: `neoforge` `[21.1.176,)`, `minecraft` `[1.21.1]`, `wunderlib` `[21.0.8,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack override (`pack/config/wover/client.json`, identical in server and Prism configs):**
  - `internal.did_present_welcome_screen = true` (default `false` — skips the BetterX welcome screen).
  - `general.check_for_new_versions = false` (default `true` — disables remote update checks).
  - `general.prefere_modrinth = false` (matches default `false`).
  - `general.force_betterx_world_type = false` (default `true` — keeps BetterX from forcing itself as the default client world creation preset).
  - `loading.disable_experimental_warning = true` (default `false` — skips the experimental-settings dialog when loading an existing world).
  - `create_version` / `modify_version` are `"21.0.25"` from an earlier pack version; the installed build is `21.0.37`.
- **Unoverridden generated runtime configs (`.cache/mod-reference/server-config/wover/` and Prism `config/wover/`):**
  - `wover/main.json` (`MainConfig.java`, all defaults): `log.verbose = true`, `server.force_default_world_preset = true`.
  - `wover/cached.json`: `version.last_check_date = "never"`, `version.last_json = "{}"`.
- **Pack patch:** [leylines-patches](leylines-patches.md) applies `WoverNumericProviderRaceMixin` against `org.betterx.wover.surface.api.noise.NumericProviderRegistry` to wrap its static `MappedRegistry` with a `synchronized register(...)` method, preventing concurrent registration races during startup.
- **Without it:** [bclib-neoforge](bclib-neoforge.md), [betterend-neoforge](betterend-neoforge.md), and [betternether-neoforge](betternether-neoforge.md) fail dependency checks and will not load.

### Problems found

- **Dedicated servers still force the BetterX default world preset:** `docs/mods/configs.md` and `docs/mods/rules.md` state that the BetterX world type is not forced, and `pack/config/wover/client.json` sets `general.force_betterx_world_type = false`. However, `pack/config/wover/main.json` is not shipped under `pack/config/`, so `MainConfig.java` leaves `server.force_default_world_preset = true` (and `log.verbose = true`). On a dedicated server (`!ModCore.isClient()`), `LibWoverWorldGenerator.java` calls `WorldPresetManager.suggestDefault(WorldPresets.WOVER_WORLD, 2000)` (`wover:normal`), and `DedicatedServerPropertiesMixin#wover_defaultPreset(String)` replaces the `level-type` argument passed to `DedicatedServerProperties$WorldDimensionData` with `wover:normal`. In addition, the second `@ModifyArg` hook `wover_defaultPreset(Properties)` fills a missing `level-type` property with `WorldPresetsManagerImpl.getDefault()` unconditionally without checking `forceDefaultWorldPresetOnServer`.

## Technical behaviour

- **Entrypoint (`Wover.java`):** Initializes `17` modular sub-libraries (`LibWoverCommon`, `Core`, `Math`, `Datagen`, `Events`, `Ui`, `Tag`, `Item`, `Block`, `Recipe`, `WorldPreset`, `Surface`, `Structure`, `Feature`, `Biome`, `WorldGenerator`, `Pottable`), registers `DatapackRegistryEntrypoint` service providers (`META-INF/services/org.betterx.wover.core.api.registry.DatapackRegistryEntrypoint`, `6` implementations), and hooks `terra_diffusion` feature-index rebuilding on `LevelEvent.Load` if `terra_diffusion` is present (not installed in this pack).
- **Built-in compatibility hooks:**
  - `NetherDescentCompat` activates only when `netherdescent` is loaded without `netherdescent_wover` (neither is installed in this pack).
  - `LibWoverWorldGenerator` registers `wover:normal`, `wover:large`, `wover:amplified`, and `wover:superflat` world presets (`PresetRegistryImpl`, plus legacy key `bclib:legacy_17`).
- **Mixins (`25` config files in `META-INF/neoforge.mods.toml`, `16` non-empty):** `47` common mixins, `10` client mixins, `0` server mixins:
  - `wover.biome.mixins.common.json` (`4` common): `BiomeGenerationSettingsAccessor`, `ChunkGeneratorAccessor`, `HolderSetNamedAccessor`, `NoiseBasedChunkGeneratorMixin`.
  - `wover.block.mixins.common.json` (`2` common): `ModelProviderMixin`, `BlockAccessorMixin`.
  - `wover.common.mixins.common.json` (`1` common): `BiomeSourceAccessor`.
  - `wover.core.mixins.common.json` (`4` common): `registry.MappedRegistryMixin`, `registry.RegistryDataLoaderMixin`, `registry.RegistryDataLoaderMixinEarly`, `registry.VanillaRegistriesMixin`.
  - `wover.event.mixins.common.json` (`11` common): server/resources/world-folder/world-registry lifecycle hooks.
  - `wover.event.mixins.client.json` (`7` client): experimental warning skip (`WorldOpenFlowsMixin`), world-creation/folder/registry hooks, startup screen (`MinecraftMixin`).
  - `wover.generator.mixins.common.json` (`9` common): biome source & chunk generator hooks plus `compat.NetherDescentServerEventsMixin`.
  - `wover.generator.mixins.client.json` (`1` client): `WorldListEntryMixin`.
  - `wover.item.mixins.common.json` (`4` common): `item_stack_setup` mixins on recipes, `ItemInput`, and loot functions.
  - `wover.poi.mixins.common.json` (`2` common): `PoiTypeMixin`, `PoiManagerMixin`.
  - `wover.potion.mixins.common.json` (`1` common): `PotionBrewingMixin`.
  - `wover.preset.mixins.common.json` (`3` common): `DedicatedServerPropertiesMixin`, `WorldDimensionDataMixin`, `WorldPresetAccessor`.
  - `wover.preset.mixins.client.json` (`2` client): `CreateWorldScreenMixin`, `WorldCreationUIStateMixin`.
  - `wover.recipe.mixins.common.json` (`2` common): `RecipeManagerMixin`, `ServerAdvancementManagerMixin`.
  - `wover.surface.mixins.common.json` (`3` common): `NoiseBasedChunkGeneratorMixin`, `NoiseGeneratorSettingsMixin`, `SurfaceRulesContextAccessor`.
  - `wover.tag.mixins.common.json` (`1` common): `TagLoaderMixin`.
  - Empty mixin configs (`9`): `wover.common.mixins.client.json`, `wover.datagen.mixins.common.json`, `wover.feature.mixins.common.json`, `wover.item.mixins.client.json`, `wover.math.mixins.common.json`, `wover.recipe.mixins.client.json`, `wover.structure.mixins.common.json`, `wover.ui.mixins.client.json`, `wover.ui.mixins.common.json`.
- **Data files (`1`):** `data/wover/worldgen/noise_settings/amplified_nether.json` (`min_y: 0`, `height: 256`, `netherrack` / `lava`).
- **Code footprint:** `802` class files; `59` lang keys (config labels, world preset names, welcome/update screen text). Ships `META-INF/accesstransformer.cfg`.

## Integrations

- **Required dependency:** [wunderlib-neoforge](wunderlib-neoforge.md) (`[21.0.8,)`, `BOTH`).
- **Required by:** [bclib-neoforge](bclib-neoforge.md) (`[21.0,)`, `BOTH`), [betterend-neoforge](betterend-neoforge.md) (`[21.0.35,)`, `BOTH`), [betternether-neoforge](betternether-neoforge.md) (`[21.0.14,)`, `BOTH`).
- **Patched by:** [leylines-patches](leylines-patches.md) (`WoverNumericProviderRaceMixin`).

## Needs a runtime test

- Confirm what `level-type` a fresh dedicated server writes and uses when creating a world with default `wover/main.json` (`server.force_default_world_preset = true`).

## Evidence

- Packwiz metadata: `pack/mods/worldweaver-neoforge.pw.toml` (`worldweaver-21.0.37.jar`, `sha1:66d66327379a911099df1ba82ea00438cc221499`, CurseForge project `1422284` / file `10288674`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, `META-INF/services/org.betterx.wover.core.api.registry.DatapackRegistryEntrypoint`, all `25` `wover.*.mixins.*.json` files, `data/wover/worldgen/noise_settings/amplified_nether.json`.
- Decompiled source: `.cache/mod-reference/src/worldweaver-neoforge/main/org/betterx/wover/` (`entrypoint/Wover.java`, `entrypoint/LibWoverWorldGenerator.java`, `config/api/MainConfig.java`, `config/api/client/ClientConfig.java`, `preset/impl/WorldPresetsManagerImpl.java`, `preset/mixin/DedicatedServerPropertiesMixin.java`, `generator/impl/preset/PresetRegistryImpl.java`, `generator/impl/compat/NetherDescentCompat.java`, `surface/api/noise/NumericProviderRegistry.java`).
- Pack patch source: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/WoverNumericProviderRaceMixin.java`.
- Configs: `pack/config/wover/client.json`, `.cache/mod-reference/server-config/wover/{main,cached,client}.json`, and Prism `config/wover/{main,cached,client}.json`.
- Dependent scan: `META-INF/neoforge.mods.toml` across `676` installed mod jars.
