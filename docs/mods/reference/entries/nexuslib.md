+++
path = "mods/nexuslib.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# NexusLib

NexusLib (`nexuslib`, `nexuslib-neoforge-1.21.1-1.2.3.jar`, `both` sides, Custom license, author `Hecco`) is a shared library providing helper APIs for feature replacement, tool cladding/interactions, loot modification, wolf biome variant tags, and contributor capes. It is used in this pack by [subterrous](subterrous.md). It registers **0** items, blocks, entities, or recipes.

Required dependencies: `neoforge` `[21.1.243,)`, `minecraft` `[1.21.1, 1.22)`. Note `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Consumer:** Required/used by [subterrous](subterrous.md) for feature replacement and tool cladding.
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`nexuslib.mixins.json` 13 + `nexuslib.neoforge.mixins.json` 2):**
  - Worldgen & registries: `FeatureElementMixin` (`FeatureElement`), `RegistryDataLoaderMixin` (`RegistryDataLoader`), `ReloadableServerRegMixin` (`ReloadableServerRegistries`), `WolfVariantsMixin` (`WolfVariants`).
  - Loot hooks: `loot.LootBuilderMixin` (`LootTable.Builder`), `loot.LootPoolBuilderMixin` (`LootPool.Builder`), `loot.LootPoolMixin` (`LootPool`), `loot.LootTableMixin` (`LootTable`).
  - Gameplay blocks & tools: `AbstractFurnaceBlockEntityMixin` (`AbstractFurnaceBlockEntity`), `AxeItemMixin` (`AxeItem`), `HoeItemMixin` (`HoeItem`), `ShovelItemMixin` (`ShovelItem`), `PointedDripstoneBlockMixin` (`PointedDripstoneBlock`), `LiquidBlockMixin` (`LiquidBlock`), `FireBlockSetFlammableInvoker` (`FireBlock`).
- **Client mixins (`nexuslib.mixins.json` 10 + `nexuslib.neoforge.mixins.json` 2):**
  - Rendering & UI: `GameRendererMixin`, `GuiMixin`, `ItemInHandRendererMixin`, `ItemRendererMixin`, `ModelLoaderMixin` (`ModelBakery`), `ParticleEngineMixin`, `CloudParticleEngineMixin`, `TerrainParticleMixin`, `KeyboardHandlerMixin`, `MinecraftMixin`.
  - Contributor capes: `PlayerInfoMixin` (redirects `PlayerInfo.getSkin` via `NLCapeManager.fetchCape` with no remote HTTP references found in decompiled source) and `SkinCustomizationScreenMixin`.
- **Biome tags (`data/nexuslib/tags/worldgen/biome/`):** Ships 9 tags (`has_wolf_ashen_variant`, `has_wolf_black_variant`, `has_wolf_chestnut_variant`, `has_wolf_rusty_variant`, `has_wolf_snowy_variant`, `has_wolf_spotted_variant`, `has_wolf_striped_variant`, `has_wolf_woods_variant`, `overrides_wolf_variant`).
- **Lang:** 8 keys (contributor cape labels and cape button tooltip).

## Integrations

- **Downstream consumer:** [subterrous](subterrous.md).

## Needs a runtime test

- Keep an eye on `nexuslib`'s broad common/client mixins (`AbstractFurnaceBlockEntity`, `AxeItem`/`HoeItem`/`ShovelItem`, `LootTable`/`LootPool`, `GameRenderer`, `ItemRenderer`, `ParticleEngine`) if diagnosing conflicts with other rendering, loot, or tool mods.

## Evidence

- Jar metadata & data: `nexuslib-neoforge-1.21.1-1.2.3.jar` (`META-INF/neoforge.mods.toml`, `nexuslib.mixins.json`, `nexuslib.neoforge.mixins.json`, `data/nexuslib/tags/worldgen/biome/`).
- Decompiled source: `.cache/mod-reference/src/nexuslib/main/net/hecco/nexuslib/mixin/` (all 27 mixin classes; checked `PlayerInfoMixin.java` and grepped source for remote HTTP calls).
- Lang: `.cache/mod-reference/kit/lang/nexuslib.json` (8 keys).
