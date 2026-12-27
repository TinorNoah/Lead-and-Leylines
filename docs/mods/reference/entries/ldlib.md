+++
path = "mods/ldlib.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-27
gaps = []
+++

# LDLib

LDLib2 (mod ID `ldlib2`, "LowDragLib2", by KilaBash) is a UI, rendering, and data-sync toolkit for other mods. In this pack it draws the multiblock previews that [Modern Industrialization Structure Viewer](modern-industrialization-structure-viewer.md) adds to JEI. It has no gameplay: no items, creatures, places, or recipes. Players see it only through those previews.

## In this pack

- Two mods hold it in place:
  - [Modern Industrialization Structure Viewer](modern-industrialization-structure-viewer.md) builds its JEI category on LDLib2 classes but does not list `ldlib2` in its metadata, so NeoForge will not warn if this mod is removed.
  - [OmniSequence: Transfinite](omnisequence-transfinite.md) lists it as required (2.2.18 or newer) on both sides, so the pack does not start without it. Its code only touches LDLib2 in one helper, `ResponsiveContainerScreen.addResponsiveModularWidget`, which nothing calls.
- The only registered block is `ldlib2:renderer_block`: an invisible-by-default technical block (hardness 2) that draws whatever renderer code assigns to it. It has no item, recipe, loot, or creative tab entry, and no installed mod uses it. Only `/setblock` can place it.
- The test blocks and items, the "LDLib2 Dev Tab", and the `ldlib2_menu_test`, `ldlib2_screen_test`, `ldlib2_autotest`, and `ldlib2_font` commands named in its language file and code exist only in a development launch. The bundled structure `ldlib2:empty` is an empty template for its automated tests.
- Nothing under `pack/` configures or scripts it. The one config file is client-side, `config/ldlib2-client.toml`, at defaults: font mode `AUTO`, atlas 1024, `uiBatching` on. It affects LDLib2 screens only.
- On start it creates `ldlib2/assets/ldlib2/` in the game folder, on client and server.

## Technical behaviour

### Commands

| Command | Who can run it | What it does |
|---|---|---|
| `/ldlib2_utils copy_block_tag <pos>` | **Anyone.** The code sets no permission level. | Prints the full saved data of the block entity at any loaded position, with a copy button. No distance check. A closed container shows its contents; an unopened loot chest shows its `LootTable` and, if set, its seed. |
| `/ldlib2_utils copy_entity_tag <entity>` | **Anyone.** Without operator rights the target must be a player name or UUID, because vanilla blocks `@` selectors. | Prints the entity's full saved data. For a player that includes position, inventory, and ender chest. |
| `/ldlib2_ui_editor` | Anyone, but only in singleplayer or a LAN world | Opens a full visual UI editor that saves projects under `ldlib2/assets/` |
| `/ldlib2_client reload_shader` | Anyone, client only | Reloads LDLib2 shaders |

The two `ldlib2_utils` commands let any player on a server find stashes and read other players' inventories. Output is also sent to operators as an admin message. [FTB Ranks](ftb-ranks-forge.md) lists nodes for them (`command.ldlib2_utils` and below), but the default ranks file does not restrict them.

### Loose-file packs

LDLib2 adds the game folder's `ldlib2/` directory as an extra pack on top of every other pack:

- `ldlib2/assets/<namespace>/...` acts as a resource pack that beats every other one, forced packs included (`ReloadableResourceManagerMixin`).
- `ldlib2/data/<namespace>/...` acts as a datapack when a world loads (`PackConfigMixin`). `/reload` builds its pack list by another path that this mixin does not touch, so by the code those files stop applying after a `/reload`.

The pack ships neither folder. A stray file there would override pack content without showing up in any pack list.

### What the mixins change

| Area | Targets | Effect | Active here |
|---|---|---|---|
| OBJ models | NeoForge `ObjModel$ModelMesh` | NeoForge draws only the first four corners of a face. This adds the rest of any face with five or more, for every mod's OBJ models. | Yes |
| Particles | `ParticleEngine.tick` | Drops empty particle queues at the end of each tick | Yes. [AsyncParticles](asyncparticles.md) replaces `tick` first, and this runs after its version. |
| Menus | `MenuType`, `ServerPlayer.openMenu`, `InventoryMenu`, `AbstractContainerMenu` | Posts `ContainerMenuEvent.Create` for every menu, so a mod can attach an LDLib2 UI to it, and syncs that UI | Event fires; no installed mod listens |
| Screens and input | `Screen`, `AbstractContainerScreen`, `ContainerEventHandler`, `MouseHandler`, `KeyboardHandler`, `ClipboardManager`, `GuiGraphics` | Routes clicks, drags, keys, and slot drawing to an attached LDLib2 UI. The input blocks are for its automated tests. | Only on LDLib2 screens |
| Draw batching | `GlStateManager`, `RenderType`, `BufferUploader`, `VertexBuffer`, `TextureManager`, `ShaderInstance.apply` | Merges the draw calls of an LDLib2 UI frame. Outside such a frame the hooks only track OpenGL state. | Previews only |
| Shaders | `Program`, `Program.Type`, `ShaderInstance`, `ProgramManager`, `GameRenderer` | Adds geometry shaders and compile-time defines for LDLib2 shaders. Lines take their screen size from the current viewport. | Yes, no visible change expected |
| Block and item renderers | `ItemRenderer`, `ItemModelShaper`, `BlockModelShaper`, `ModelBakery`, `BlockStateModelLoader`, `BlockRenderDispatcher`, `BlockEntityRenderDispatcher`, `LevelRenderer`, `SpriteSourceList` | Lets a block or item supply its own renderer | Only for `ldlib2:renderer_block` |
| Block entity sync | `BlockEntity`, `FluidTank` | Automatic saving and syncing of annotated fields | No installed block entity uses it |
| Registries | `WorldLoader`, `ReloadableServerResources` | Keeps a reference to the registries and resource manager while data loads | Yes, internal |
| EMI | `RecipeScreen` | Mouse and key input for LDLib2 widgets in EMI | No, EMI is not installed |

### Client start cost

On the first resource load it walks the assets of every mod jar once, looking for UI files. Local logs show 748 namespaces in 1.7 s and 747 in 3.3 s, on a background worker thread.

### Bundled libraries

Taffy 1.1.5 and Yoga 1.0.0 (layout engines) load from this jar. Its Kotlin 2.1.20 does not: the newer 2.4.21 from [Kotlin for Forge](kotlin-for-forge.md) wins, and LDLib2 runs on that.

## Integrations

| Mod | Link |
|---|---|
| [Modern Industrialization Structure Viewer](modern-industrialization-structure-viewer.md) | Uses the scene, item slot, fluid slot, and JEI category classes for its "Preview:" pages of [Modern Industrialization](modern-industrialization.md) multiblocks |
| [OmniSequence: Transfinite](omnisequence-transfinite.md) | Required by metadata, unused in practice (see above) |
| [KubeJS](kubejs.md) | Pack scripts can build custom screens. `LDLib2UIFactory.openPlayerUI`, `openHeldItemUI`, and `openBlockUI` open one by ID, and the `LDLib2UI.player`, `.item`, and `.block` events build it. The event runs in server scripts and again in client scripts, and both sides must build the UI. About 80 UI classes are bound as globals (`UI`, `ModularUI`, `Button`, `ItemSlot`, `Scene`, `ProgressBar`, and so on). The pack's scripts use none of this today; it is available for things like dialogue or terminal screens. |
| [JEI](jei.md) | Drag-and-drop ghost ingredients and recipe layouts for LDLib2 UIs. REI and EMI support is present but idle. |
| [AE2 Utility](ae2-utility.md) | Looks up an LDLib2 class by name only to read NeoECO AE multiblocks. That mod is not installed, so the path never runs. |
| [ModernFix](modernfix.md) | Its LDLib patch targets the old `lowdraglib` package, not this version, so it does nothing here |

## Needs a runtime test

- That a non-operator can run both `ldlib2_utils` commands on the dedicated server.
- That files in `ldlib2/data/` load with the world and drop out after `/reload`.
- What JEI does with the structure viewer if LDLib2 is missing.

## Evidence

- Jar `ldlib2-neoforge-1.21.1-2.2.52-all.jar`, sha1 matches `pack/mods/ldlib.pw.toml`.
- Registration and development gates: `CommonProxy`, `LDLib2Registries`, `CommonListeners`, `Platform.isDevEnv`. The runtime registry dump holds one block, one block entity type, and six menu types under `ldlib2`, and no items.
- Commands: `ServerCommands.createServerCommands`, `client/ClientCommands`. Selector rule: vanilla `EntitySelectorParser.allowSelectors` and `EntitySelector.checkPermissions`. Player and chest data keys: vanilla `Player.addAdditionalSaveData`, `RandomizableContainer`.
- Loose packs: `CustomResourcePack`, `PackConfigMixin`, `ReloadableResourceManagerMixin`. `MinecraftServer` creates its own `MultiPackResourceManager` for `/reload` instead of calling `WorldLoader.PackConfig` (vanilla bytecode).
- Mixins: `ldlib2.mixins.json`, `LDLib2MixinPlugin`, and each class under `core/mixins`.
- KubeJS: `LDLibKubeJSPlugin`, `LDKJSMenuTypes`, `UIEvents`, `UIEventJS`.
- Users: a scan of all installed jars, and jars bundled inside them, for `lowdraglib2` and `ldlib2` found only `miviewer`, `omnisequence-transfinite`, and `ae2utility`.
- Asset walk: `PackAssets.walkJars` and the client logs of the two local instances.
