+++
path = "mods/supermartijn642s-core-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data"]
checked = 2026-12-30
gaps = []
+++

# SuperMartijn642's Core Lib

SuperMartijn642's Core Lib (`supermartijn642corelib`, `supermartijn642corelib-1.1.29.1-neoforge-mc1.21.jar`, `both` sides, All rights reserved, author `SuperMartijn642`) is a shared GUI, rendering, networking, registration, and datagen helper library used by SuperMartijn642's mods. It registers no gameplay items, blocks, entities, or configs; players see only its scrollbar narration key (`supermartijn642corelib.widgets.scrollbar.narration`) through dependent mods' screens.

Required dependencies: `neoforge` `[21.0.102-beta,)`, `minecraft` `[1.21,1.21.2)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Generated runtime configs:** None.
- **Without it:** [rechiseled](rechiseled.md), [rechiseled-applied-energistics-2](rechiseled-applied-energistics-2.md), [rechiseled-create](rechiseled-create.md), and `trash-cans` fail dependency checks and will not load.

## Technical behaviour

- **Registration (`CoreLib.java`):** Registers recipe type `supermartijn642corelib:dummy`, recipe serializer `supermartijn642corelib:conditional`, resource condition serializers (`mod_loaded`, `not`, `or`, `and`, `tag_populated`), custom tag entry serializer `namespace`, and data component type `supermartijn642corelib:tile_data`. Gathers `@RegistryEntryAcceptor` annotated fields on `FMLConstructModEvent` and sorts/adds items to creative tabs via `addItemToCreativeGroup`.
- **Mixins (`supermartijn642corelib.mixins.json`):** `8` common mixins, `10` client mixins (`3` dev-only, `7` active in production), `0` server mixins. `CoreLibMixinPlugin` gates `com.supermartijn642.core.mixin.dev.*` (`DataGeneratorConfigMixin`, `DataGeneratorMixin`, `DatagenModLoaderAccessor`) behind `!FMLEnvironment.production`, so they do not apply in this pack.
  - **Common (`8`):** `HolderReferenceMixin` and `MappedRegistryMixin` (support registry overrides via `CoreLibHolderReference` / `CoreLibMappedRegistry`), `BlockPropertiesAccessor` (exposes `BlockBehaviour$Properties` fields), `GameDataMixin` (captures `RegisterEvent` in `postRegisterEvents` for `RegistryEntryAcceptor`), `RecipeManagerMixin` (handles `ConditionalRecipeSerializer` during `apply` / `fromJson`), `SkullBlockEntityMixin` (stores `Services` in `CoreLib.services`), `TagLoaderMixin` and `TagManagerMixin` (attach the active `Registry<?>` to `TagEntryAdapter` entries during tag loading).
  - **Client, active in production (`7`):** `AbstractContainerScreenMixin` (overrides slot hover bounds for `CustomSlot`), `ClientHooksMixin` (tracks `guiGraphics.bufferSource` in `ScreenUtils.bufferSourceOverwrite` around `drawScreen`), `GameRendererMixin` (applies pending `CursorTypes` after `GuiGraphics#flush`), `LevelRendererMixin` (fires `RenderWorldEvent` before clouds render), `PlayerSkinMixin` (stores `PlayerProfileCache.Skin`), `SpriteSourceListMixin` (appends sprites registered via `ClientRegistrationHandler`), `VariantSimpleModelStateMixin` (reads `supermartijn642corelib:z` blockstate variant rotation).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Widens fields/methods on `AbstractContainerMenu`, `AbstractContainerScreen`, `BlockBehaviour`/`Properties`, `CreativeModeTab`, `DataGenerator`, `GameProfileCache`, `GameRenderer`, `GuiGraphics`, `HashCache`, `Holder$Reference`, `RecipeManager`, `RenderType`, `Screen`, `Slot`, and `TagEntry`.
- **Data files (`7`):** Empty placeholder block tag files (`"replace": false, "values": []`) for `minecraft:mineable/{axe,hoe,pickaxe,shovel}` and `minecraft:needs_{stone,iron,diamond}_tool`.
- **Metadata note:** `META-INF/neoforge.mods.toml` retains an outdated upstream description mentioning Minecraft 1.12–1.16.
- **Code footprint:** `226` class files (`139` decompiled Java files); `1` lang key.

## Integrations

- **Required by:** [rechiseled](rechiseled.md) (`[1.1.20,1.2.0)`, `BOTH`), [rechiseled-applied-energistics-2](rechiseled-applied-energistics-2.md) (`>=1.1.20 <1.2.0`, `BOTH`), [rechiseled-create](rechiseled-create.md) (`>=1.1.20 <1.2.0`, `BOTH`), `trash-cans` (`[1.1.24,1.2.0)`, `BOTH`).

## Needs a runtime test

- None (shared library).

## Evidence

- Packwiz metadata: `pack/mods/supermartijn642s-core-lib.pw.toml` (`supermartijn642corelib-1.1.29.1-neoforge-mc1.21.jar`, `sha1:9303fe24878856589660173e2696396494ec64a2`, CurseForge project `454372` / file `10459774`).
- Jar metadata & data: `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, `supermartijn642corelib.mixins.json`, `data/minecraft/tags/block/`.
- Decompiled source: `.cache/mod-reference/src/supermartijn642s-core-lib/main/com/supermartijn642/core/` (`CoreLib.java`, `mixin/CoreLibMixinPlugin.java`, and mixin classes listed above).
- Lang: `.cache/mod-reference/kit/lang/supermartijn642s-core-lib.json`.
- Dependent scan: `META-INF/neoforge.mods.toml` across `676` installed mod jars.
