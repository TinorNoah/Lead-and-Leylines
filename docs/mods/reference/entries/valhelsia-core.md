+++
path = "mods/valhelsia-core.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# Valhelsia Core

Valhelsia Core (`valhelsia_core`, `valhelsia_core-neoforge-1.21.1-1.1.6.jar`, `both` sides) is a shared library mod required by [Forbidden and Arcanus](forbidden-arcanus.md). It adds no items, blocks, entities, recipes, lang keys, or config files; it provides registry helpers, container/menu base classes, datagen utilities, four mixins, and seven codec/serializer registrations (three item sub-predicates, two loot conditions, one structure processor, and one NeoForge biome modifier serializer).

## In this pack

- Required dependency of [Forbidden and Arcanus](forbidden-arcanus.md) (declared `valhelsia_core >= 1.1.4`, `ordering="BEFORE"`, `side="BOTH"`). No other installed mod declares a dependency on it in `docs/mods/jar-metadata.json`.
- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference, configure, or override `valhelsia_core`. No generated config exists in `.cache/mod-reference/server-config/` or the local Prism instance.
- `id_count = 0`: no player-facing items, blocks, mobs, or translations.
- Removing this mod prevents [Forbidden and Arcanus](forbidden-arcanus.md) from loading.

## Technical behaviour

- **Bootstrap and lifecycle.** `ValhelsiaCore.init()` and `ValhelsiaCoreForge` register `ModDefinition` entries (`valhelsia_core` and `valhelsia_core-forge`) into `ValhelsiaCore.VALHELSIA_MODS`. `CommonSetup.setup` is empty; `ClientSetup.onClientSetup` applies `BlockRegistryEntry` render layers via `ItemBlockRenderTypes.setRenderLayer`, and `ClientEvents` forwards `RegisterRenderers`, `RegisterMenuScreensEvent`, and `CreateSkullModels` to each mod's `ForgeClientSetupHelper`.
- **Registered serializers and codecs (7 entries across 4 registries).** Collected automatically by `RegistryManager.register()` via `ModRegistryCollector` and `ModForgeRegistryCollector`:
  - `Registries.ITEM_SUB_PREDICATE_TYPE` (`ValhelsiaItemSubPredicates`):
    - `valhelsia_core:any_of` (`ItemAnyOfPredicate`) — matches if any nested item sub-predicate matches.
    - `valhelsia_core:all_of` (`ItemAllOfPredicate`) — matches if all nested item sub-predicates match.
    - `valhelsia_core:has_component` (`ItemHasComponentPredicate`) — matches if an `ItemStack` has the given `DataComponentType`.
  - `Registries.LOOT_CONDITION_TYPE` (`ValhelsiaLootConditions`):
    - `valhelsia_core:date` (`DateCondition`) — checks the server `Calendar` month and day range (`month`, `start_day`, `end_day`).
    - `valhelsia_core:entity_tag` (`EntityTagCondition`) — tests whether `LootContextParams.THIS_ENTITY` belongs to a given entity type `tag`.
  - `Registries.STRUCTURE_PROCESSOR` (`ValhelsiaStructureProcessors`):
    - `valhelsia_core:remove_water` (`RemoveWaterProcessor`) — for non-waterlogged waterloggable blocks inside a structure template, clears water in the block's own cell and replaces adjacent water blocks (that are not waterlogged) with `minecraft:stone`.
  - `NeoForgeRegistries.Keys.BIOME_MODIFIER_SERIALIZERS` (`ValhelsiaBiomeModifiers`):
    - `valhelsia_core:add_nether_spawns` (`AddNetherSpawnsBiomeModifier`) — adds `MobSpawnSettings.SpawnerData` entries along with `addMobCharge(type, charge, energyBudget)` during `Phase.ADD`.
- **Unused pack-side registrations.** `valhelsia_core:date`, `valhelsia_core:entity_tag`, `valhelsia_core:remove_water`, and `valhelsia_core:add_nether_spawns` are not referenced in `pack/` or in Forbidden and Arcanus's JAR JSON files.
- **Mixins** (`valhelsia_core-common.mixins.json` and `valhelsia_core.mixins.json`, both common-only, `client=[]`):
  - `FlintAndSteelItemMixin` — `@Inject(HEAD, cancellable=true)` on `FlintAndSteelItem.useOn`: loops through `FlintAndSteelHelper.getUses()`, plays optional sound/effect, replaces the block state, hurts the item, and sets the return value (without breaking out of the loop early).
  - `ThrownPotionMixin` — `@Inject(RETURN)` on `ThrownPotion.dowseFire`: checks `FireExtinguishHelper.getExtinguishFireEffects()` predicates and replaces matching block states with optional extinguish callbacks.
  - `ItemStackHandlerMixin` — implements `ItemStackListGetter` on NeoForge's `ItemStackHandler` to expose the protected `stacks` list; consumed by `ValhelsiaContainerBlockEntity.getStacks()`.
  - `ModelProviderMixin` — redirects `ModelProvider.run` calls to delegate blockstate/item model generation to `ValhelsiaModelProvider` subclasses; also unconditionally redirects `List.isEmpty()` in `ModelProvider.run` to `true` (only executes during datagen).
- **Access transformer** (`META-INF/accesstransformer.cfg`): widens 18 vanilla members (primarily datagen providers/builders, `FireBlock.setFlammable`, `BlockBehaviour$Properties`, `Ingredient` constructors/factories, `BlockEntityType$BlockEntitySupplier`, and `MenuScreens$ScreenConstructor`).
- **Other JAR metadata notes.** Contains no `assets/`, `data/`, or `META-INF/jarjar/` entries (only 7 non-class files total). `neoforge.mods.toml` lists empty description/placeholder comments and `pack.mcmeta` retains legacy `pack_format: 13` / `forge:server_data_pack_format: 12`, neither of which affects runtime because no resources or data packs are bundled.

## Integrations

- **[Forbidden and Arcanus](forbidden-arcanus.md):** sole installed consumer. Uses `valhelsia_core` for its mod/event/registry bootstrap (`ValhelsiaForgeEventHandler`, `RegistryManager`, `RegistryEntry`, `BlockRegistryHelper`, `ItemRegistryHelper`, `EntityRegistryHelper`, `DatapackRegistryHelper`), `ClientSetupHelper`, `ValhelsiaContainerBlockEntity` / `MenuCreationContext` (e.g., `HephaestusForgeBlockEntity`, `ResearchDeskBlockEntity`), `VoxelShapeHelper`, `CreativeTabFactory`, `SimpleCounter`, and datagen providers. In runtime data JSON, its three item modifiers (`demolishing.json`, `eternal.json`, `fiery.json`) use `valhelsia_core:any_of`, `valhelsia_core:all_of`, and `valhelsia_core:has_component`.
- **Unused library helpers:** No references to `FlintAndSteelHelper`, `FireExtinguishHelper`, `TradeHelper`, `RemoveWaterProcessor`, `AddNetherSpawnsBiomeModifier`, `DateCondition`, or `EntityTagCondition` were found in Forbidden and Arcanus's decompiled source.

## Evidence

- `pack/mods/valhelsia-core.pw.toml` (`valhelsia_core-neoforge-1.21.1-1.1.6.jar`, `sha1:c2c2f5fbd7d8b7b1156f9aec6753474d33a5255a`, CurseForge project `416935` / file `9616554`, `side = "both"`).
- Archive inspection of `.cache/mod-files/c2c2f5fbd7d8b7b1156f9aec6753474d33a5255a` (172 entries, 7 non-class files): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `pack.mcmeta`, `valhelsia_core-common.mixins.json`, `valhelsia_core.mixins.json`.
- Decompiled source under `.cache/mod-reference/src/valhelsia-core/main/` (101 files): `ValhelsiaCore.java`, `core/neoforge/ValhelsiaCoreForge.java`, `core/ModDefinition.java`, `core/ValhelsiaEventHandler.java`, `core/neoforge/ValhelsiaForgeEventHandler.java`, `common/CommonSetup.java`, `client/ClientSetup.java`, `client/event/ClientEvents.java`, `core/mixin/FlintAndSteelItemMixin.java`, `core/mixin/ThrownPotionMixin.java`, `core/mixin/neoforge/ItemStackHandlerMixin.java`, `core/mixin/neoforge/ModelProviderMixin.java`, `core/registry/ModRegistryCollector.java`, `core/registry/neoforge/ModForgeRegistryCollector.java`, `core/registry/ValhelsiaItemSubPredicates.java`, `core/registry/ValhelsiaLootConditions.java`, `core/registry/ValhelsiaStructureProcessors.java`, `core/registry/neoforge/ValhelsiaBiomeModifiers.java`, `api/common/registry/RegistryManager.java`, `api/common/block/entity/neoforge/ValhelsiaContainerBlockEntity.java`, `api/common/item/predicate/{ItemAnyOfPredicate,ItemAllOfPredicate,ItemHasComponentPredicate}.java`, `api/common/loot/condition/{DateCondition,EntityTagCondition}.java`, `api/common/world/structure/processor/RemoveWaterProcessor.java`, `api/common/world/neoforge/AddNetherSpawnsBiomeModifier.java`, `api/common/helper/neoforge/TradeHelper.java`.
- Consumer verification: `pack/mods/forbidden-arcanus.pw.toml` archive (`sha1:7abec512fc48cf996f54444a0af6f740ef209856`) `META-INF/neoforge.mods.toml` and `data/forbidden_arcanus/forbidden_arcanus/item_modifier/{demolishing,eternal,fiery}.json`; `.cache/mod-reference/src/forbidden-arcanus/`; `docs/mods/jar-metadata.json`.
- Config/override scan: `rg` across `pack/kubejs/`, `pack/global_packs/`, `pack/config/`, `.cache/mod-reference/server-config/`, and local Prism instance `config/` (no hits).
