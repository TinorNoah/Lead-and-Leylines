+++
path = "mods/selene.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Moonlight Lib

Moonlight Lib (`moonlight`) is a shared library mod by MehVahdJukaar that provides dynamic asset/datapack generation, wood/leaves block-set APIs, soft fluids, data-driven villager trades, custom map markers, a custom config screen, utility commands, and two internal helper entries. It is required by three installed content mods and ships bundled `codecui` and `sablecompanion` libraries.

## In this pack

- **Build:** `moonlight-1.21.1-3.9.7-neoforge.jar` (`sha1:54524dfe517241d70a1702b39c1da881cfc3cdc4`), side `both`, CurseForge project `499980` / file `10546788`.
- **Pack overrides:** None found under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- **Runtime configs (defaults, unchanged by the pack):**
  - Common (`moonlight-common.toml`, checked in both `.cache/mod-reference/server-config/` and the Prism instance `config/`): `multi_threaded_generation = true`, `extra_debug = false`, `extra_children_debug = false`, `faster_cache_search = true`, `global_datapacks_folder = "moonlight-global-datapacks"`.
  - Client (Prism instance `config/moonlight-client.toml`): `merge_dynamic_resource_packs = true`, `lazy_map_upload = true`, `maps_mipmap = 3` (range `0`–`4`), `consistent_entity_renderer_shading = "NO_GUI"`, `debug_renderers = false`, `tags_tooltips = "OFF"`, `custom_config_screen = true`, `convert_foreign_configs = "GENERIC_ONLY"`, `config_item_carousel = true`, `favourite_mods = []`, `mod_list_descending = false`, `show_all_mods_configs = true`.
- **Survival obtainability:** Neither of its two registered items has a recipe, loot table entry, or villager trade in the final runtime data; one is an internal placement proxy and the other is an operator-only structure-authoring block.
- **Global datapacks folder:** `CommonConfigs.GLOBAL_DATAPACKS_DIR` points to `moonlight-global-datapacks` relative to the game directory and registers it as a `PackType.SERVER_DATA` `FolderRepositorySource`, creating the directory if missing. The pack itself ships its datapacks via `pack/global_packs/` rather than this folder.

### Problems found

No pack-override or progression bugs were found in `pack/` for this entry. Minor upstream defects observed in `moonlight-1.21.1-3.9.7-neoforge.jar`:

- **Mismatched config translation key:** `ClientConfigs.java` defines `show_all_mods_configs` (plural `mods`), while `assets/moonlight/lang/en_us.json` defines `moonlight.configuration.config_screen.show_all_mod_configs` (singular `mod`) and its `.description` key, leaving that option without its lang entry in the config screen.
- **Stale config comment:** `ClientConfigs.java` documents `debug_renderers` as requiring `/supp debug`, whereas this jar registers `/moonlight debug_renderers` (alias `/mnl debug_renderers`, permission level `2`).
- **Hardcoded placeholder item name:** `BlockPlacerItem.getDescriptionId()` returns the literal string `"x"`. It is hidden from recipe viewers via `#c:hidden_from_recipe_viewers`, so players do not normally see it.
- **Zero-indexed dice command:** `/moonlight roll <dice>` (`IUsedToRollTheDice.java`) computes `r.nextInt(dice)`, returning `0` through `dice - 1` instead of `1` through `dice`.

## Items and gear

| Name | ID | Notes |
|---|---|---|
| x (Block Placer) | `moonlight:placeable_item` | `BlockPlacerItem` extending `BlockItem` with placeholder block `Blocks.VOID_AIR`. Internal helper that lets non-block items mimic placing a block, sound, or food properties (`mimicGetPlacementState`, `mimicUseOn`, `mimicPlace`). Tagged `#c:hidden_from_recipe_viewers`; not obtainable in survival (0 recipes, 0 loot tables). |
| Spawn Box Block | `moonlight:spawn_box` | `SpawnBoxBlock` (`GameMasterBlock`, properties copied from `minecraft:jigsaw`) paired with an `EPIC`-rarity `GameMasterBlockItem` and `SpawnBoxBlockEntity`. Placed in the Operator Utilities creative tab right after `minecraft:jigsaw` when the player has permissions. Right-clicking with game-master permission opens `SpawnBoxScreen` to configure `name`, `posX`/`posY`/`posZ` offset (clamped `-48` to `48`), `sizeX`/`sizeY`/`sizeZ` (clamped `0` to `48`), `showBB`, and `final_state` (default `"minecraft:air"`). During jigsaw generation, `JigsawPlacementMixin` attaches `SpawnBoxStructurePiece` regions (`spawn_boxes` codec field on `ISpawnBoxStructure`) and `JigsawReplacementProcessorMixin` replaces the block with `final_state` (or removes it when `minecraft:structure_void`). Tagged `#minecraft:dragon_immune`, `#minecraft:wither_immune`, and in runtime data `#integrated_superheroes:phase_blocking` and `#twilightforest:block_and_chain_never_breaks`. Not obtainable in survival (0 recipes, 0 loot tables). |

## Technical behaviour

- **Dynamic assets and datapacks:** Provides `DynamicResourcesInternals` and `DynamicClientResourceProvider` / `DynamicResourcePack`, triggered when a server pack contains `data/moonlight/moonlight/token.json`. On the client, `merge_dynamic_resource_packs = true` merges dynamic packs from dependent mods into a single `"Moonlight Dynamic Resources"` (`moonlight:merged_pack`) built-in pack. `faster_cache_search = true` enables tree-indexed cache lookups; `multi_threaded_generation = true` allows parallel asset generation.
- **Block sets and color sets:** Registers `WoodTypeRegistry` and `LeavesTypeRegistry` through `BlockSetAPI` so dependent mods can generate wood/leaves variants across installed mods. `BlocksColorInternal` loads 5 built-in color-set mappings under `data/moonlight/color_sets/` (`rune.json` for `quark:rune`, `sacks.json` for `suppsquared:sack`, `shard.json` for `quark:shard`, `stained_glass.json`, and `stained_glass_pane.json`).
- **Soft fluids:** `SoftFluidInternal` / `SoftFluidRegistry` load 17 built-in soft fluid JSONs under `data/moonlight/moonlight/soft_fluid/`: `beetroot_soup`, `dragon_breath`, `empty`, `experience`, `ghast_tear`, `honey`, `lava`, `magma_cream`, `milk`, `mushroom_stew`, `ominous_liquid`, `potion`, `powder_snow`, `rabbit_stew`, `slime`, `suspicious_stew`, and `water`. Syncs to joining players via `OnDatapackSyncEvent`. `Moonlight.registerBuiltinFluidBehavior` registers `DispenserHelper.FillFluidHolderBehavior` for empty and filled fluid containers declared by soft fluids.
- **Data-driven trades and maps:** `ItemListingManager` reloads `villager_trade` data and modifies villager and wandering trader pools at `EventPriority.LOWEST` in `VillagerTradesEvent` and `WandererTradesEvent`. `MapDataInternal` adds custom map markers (`data/moonlight/moonlight/map_marker/generic_structure.json`), the `moonlight:custom_map_decorations` data component, lazy map GPU upload (`lazy_map_upload = true`), and mipmapped map rendering (`maps_mipmap = 3`).
- **Registries, components, and loot/worldgen hooks (`MoonlightRegistry`):**
  - Custom registries: `moonlight:villager_trades` and `moonlight:world_saved_data_type` (synced to clients when marked syncable).
  - Data components: `moonlight:bottle_type` (`PotionBottleType`) and `moonlight:custom_map_decorations` (`MLMapDecorationsComponent`).
  - Placement modifiers: `moonlight:below_heightmaps` (`CaveFilter`) and `moonlight:height_range_filter` (`HeightRangeFilter`).
  - Structure pieces/elements: `moonlight:spawn_box` (`SpawnBoxStructurePiece` and `SpawnBoxPoolElement`).
  - Loot pool entries & conditions: `moonlight:optional_item`, `moonlight:config_item`, `moonlight:optional_block_state_property`, `moonlight:load_conditions` (and deprecated alias `moonlight:iconditions`), `moonlight:loot_table_id_pattern`.
  - Advancement trigger: `moonlight:grind_item` (`GrindItemTrigger`).
  - Villager schedule: `moonlight:custom_villager_schedule`.
- **Player death hook & capabilities:** On `PlayerEvent.Clone` (when `wasDeath` and `!keepInventory`), fires `IDropItemOnDeathEvent` so dependent mods can keep/modify items on death. `MoonlightForge.registerCapabilities` attaches NeoForge `ItemHandler.BLOCK` to `ItemDisplayTile` block entities registered by dependent mods.
- **Client UI, shaders, and external fetch:** Registers core shaders `moonlight:particle_translucent` and `moonlight:text_alpha_color`. Replaces config screens for tracked Moonlight configs and (when `custom_config_screen = true` and `convert_foreign_configs = "GENERIC_ONLY"`) mods without a custom screen with Moonlight's own config UI (`MoonlightConfigSelectScreen` / `NeoforgeConfigBridge`). On client init, `MoonlightHubInfo.fetchFromServer()` spawns a daemon thread (`"Moonlight Hub Fetcher"`) that fetches `https://raw.githubusercontent.com/MehVahdJukaar/Moonlight/1.21/supplementaries_team_info.json` for social/partner button URLs in the config hub.
- **Item tooltip helper:** When `tags_tooltips` is enabled (currently `"OFF"`), appends block and item tags under advanced tooltips (`F3+H`).
- **Vehicle input hook:** `MoonlightForgeClient.onInputUpdate` forwards movement input to vehicles implementing `IControllableVehicle`.
- **Commands:** Registered under `/moonlight` with redirect alias `/mnl`:
  - `/moonlight config [mod_id]` (no permission requirement — opens client config screen via packet)
  - `/moonlight roll <dice>` (permission `0` — rolls `0` to `dice - 1`)
  - `/moonlight back` (permission `2` — teleports to last recorded position in per-player history of up to `10` entries)
  - `/moonlight tpr [radius] [targets]` (permission `2` — random teleport)
  - `/moonlight dimension <dimension> ...` (permission `2` — dimension teleport)
  - `/moonlight add_map_marker <marker>` (permission `2` — adds a `MLMapDecorationType` marker to the held map)
  - `/moonlight registry <registry> list|search|dump` (permission `2`; `dump` requires `3`)
  - `/moonlight debug_renderers ...` (permission `2` — toggles `neighbors_update`, `navigation`, `goals_selector`, `structures`, `section_path`, `smart_cull`, `frustum`, `section_visibility`, `wireframe`, `water`, `heightmap`, `collision`, `support`, `light`, `world_gen_attempts`, `solid_faces`, `game_events`, `sky_light_sections`, `breeze`)
  - `/moonlight blockstate_stats` (permission `4` — writes block and blockstate counts to disk)
- **Built-in tags:** `data/c/tags/item/hidden_from_recipe_viewers.json` (`moonlight:placeable_item`), `data/minecraft/tags/block/dragon_immune.json` and `wither_immune.json` (`moonlight:spawn_box`), empty `data/minecraft/tags/block/mineable/shear.json`, and empty `data/moonlight/tags/item/non_recolorable.json`.
- **Mixins:**
  - `moonlight-common.mixins.json` (`MixinPlugin`): 41 common mixins (including block/item placement, cartography table, grindstone, loom, map data/packets, jigsaw placement/replacement/structure, chunk generator/map, level chunk, lightning, piston, villager, tag loader, world loader, `/teleport` & `/place structure`, accessors, and optional `compat.PistonReactQuarkMixin`) and 16 client mixins (cartography/loom screens, map renderer/instance, dynamic texture, lighting/entity shading, item-in-hand/third-person rendering, debug renderer, model parts, accessors).
  - `moonlight.mixins.json`: 10 common mixins (`BeeGoalMixin`, `ConditionHackMixin`, `ConfigTrackerMixin`, `ContextAwareReloadListenerAccessor`, `FireBlockMixin`, `HoldingPlayerMixin`, `MinecraftServerMixin`, `PistonStructureResolverMixin`, `SelfEntitySpawnDataMixin`, `SelfModFlowingFluidMixin`) and 7 client mixins (`ClientHooksMixin`, `ClientLanguagesMixin`, `ItemMixin`, `SelfCustomBakedModel`, `SelfCustomModelLoaderMixin`, `SelfExtraModelDataProvider`, `SelfModFluidRendererPropertiesMixin`).
- **Bundled JarJar libraries (`META-INF/jarjar/`):**
  - `codecui` (`1.21.1-1.4.13`, `codecui-neoforge-1.21.1-1.4.13.jar`, 124 classes): declarative schema and auto-generated editor GUI support for DataFixerUpper codecs, with mixins `codecui.mixins.json` and `codecui-codec.mixins.json`.
  - `sablecompanion` (`1.6.0`, `sable-companion-common-1.21.1-1.6.0.jar`, 14 classes): lightweight sub-level compatibility bridge for Sable.

## Integrations

- **Required by (installed mods scanning `META-INF/neoforge.mods.toml`):**
  - [amendments](amendments.md) (`moonlight` `[1.21.1-3.8.7,)`)
  - [mmmmmmmmmmmm](mmmmmmmmmmmm.md) (Target Dummy, `moonlight` `[1.21-3.2.3,)`)
  - [supplementaries](supplementaries.md) (`moonlight` `[1.21.1-3.9.0,)`)
- **Optional `CompatHandler` detections active in this pack:**
  - `modernfix` — `DynamicResourcePack` checks `ModernFixCompat.areLazyResourcesOn()`.
  - `configured` — `ConfigBuilderImpl` suppresses Moonlight's world-reload prompt handling when Configured is present.
  - `iris` — `CoreShaderContainer` checks `IrisCompat.isIrisShaderStuffActive()` (when `monocle` is absent).
  - `sable` — `SableCompat` and `MthUtils` route sub-level checks and collision sweeps through bundled `sablecompanion`.
  - `quark` — `compat.PistonReactQuarkMixin` (`@OptionalMixin("org.violetmoon.quark.api.IMagnetMoveAction")`) bridges `IPistonMotionReact` to Quark magnet movement; `data/moonlight/color_sets/{rune,shard}.json` also reference Quark runes and shards.
  - Detected in `CompatHandler` without direct references found in decompiled `selene/main/`: `yet_another_config_lib_v3` ([yacl](yacl.md)), `cloth-config` ([cloth-config](cloth-config.md)), `veil`.
- **Inactive `CompatHandler` checks (not installed):** `map_atlases`, `oculus`, `monocle`, `diagonalfences`, `polymer-core`, `frozenlib`, `wilderwild`, `breezy`.

## Needs a runtime test

- `MoonlightClient.MLDynamicClientResources.regenerateDynamicAssets` failed to decompile cleanly in Vineflower; bytecode shows it assigns `MoonlightClient.fixShade` from `consistent_entity_renderer_shading` and registers a `ResourceGenTask` whenever it is not `FALSE`, but the exact shading interaction of `NO_GUI` with installed Iris/entity renderers needs visual checking in-game.
- How Moonlight's `custom_config_screen = true`, `convert_foreign_configs = "GENERIC_ONLY"`, and `show_all_mods_configs = true` interact in the Mods menu alongside `configured`, `yacl`, and `cloth-config`.
- Whether any installed structure pack or mod actively uses `moonlight:spawn_box` pieces in generated structures.

## Evidence

- `pack/mods/selene.pw.toml`: CurseForge `499980` / `10546788`, `side = "both"`, `moonlight-1.21.1-3.9.7-neoforge.jar`, verified `sha1:54524dfe517241d70a1702b39c1da881cfc3cdc4` on `.cache/mod-files/54524dfe517241d70a1702b39c1da881cfc3cdc4`.
- Jar metadata inside archive: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF` (timestamp `2026-12-23T11:10:26.885506385`), `META-INF/jarjar/metadata.json`, nested `codecui-neoforge-1.21.1-1.4.13.jar` and `sable-companion-common-1.21.1-1.6.0.jar`, `moonlight-common.mixins.json`, `moonlight.mixins.json`.
- Data inside archive: `data/c/tags/item/hidden_from_recipe_viewers.json`, `data/minecraft/tags/block/{dragon_immune,wither_immune,mineable/shear}.json`, `data/moonlight/tags/item/non_recolorable.json`, `data/moonlight/color_sets/{rune,sacks,shard,stained_glass,stained_glass_pane}.json`, `data/moonlight/moonlight/token.json`, `data/moonlight/moonlight/map_marker/generic_structure.json`, and 17 files under `data/moonlight/moonlight/soft_fluid/`.
- Decompiled sources under `.cache/mod-reference/src/selene/main/` (593 Java files): `Moonlight.java`, `MoonlightClient.java`, `MoonlightRegistry.java`, `CommonConfigs.java`, `ClientConfigs.java`, `CompatHandler.java`, `MoonlightForge.java`, `MoonlightForgeClient.java`, `MoonlightHubInfo.java`, `BlockPlacerItem.java`, `SpawnBoxBlock.java`, `SpawnBoxBlockEntity.java`, `SpawnBoxPoolElement.java`, `SpawnBoxStructurePiece.java`, `MixinPlugin.java`, `JigsawPlacementMixin.java`, `JigsawReplacementProcessorMixin.java`, `compat/PistonReactQuarkMixin.java`, `core/commands/*.java`, plus `nested-codecui-neoforge-1.21.1-1.4.13/` (51 Java files) and `nested-sable-companion-common-1.21.1-1.6.0/` (12 Java files).
- Runtime data & configs: `docs/mods/reference/data/selene.tsv`, `python3 scripts/mod_reference.py show moonlight:placeable_item`, `python3 scripts/mod_reference.py show moonlight:spawn_box`, `.cache/mod-reference/kit/lang/selene.json`, `.cache/mod-reference/server-config/moonlight-common.toml`, Prism instance `config/moonlight-common.toml` and `config/moonlight-client.toml`.
- Pack & dependent scan: `rg -l 'moonlight|selene' pack/kubejs pack/global_packs pack/config` (no hits); `neoforge.mods.toml` scan across `LL-claude-test/.minecraft/mods/*.jar` for dependencies on `moonlight`/`codecui`/`sablecompanion` and for `CompatHandler` mod IDs.
