+++
path = "mods/modonomicon.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Modonomicon

Modonomicon (`modonomicon`, `modonomicon-1.21.1-neoforge-1.124.0.jar`, `both` sides) is a data-driven in-game documentation book framework by Kli Kli providing progress-tracked guidebooks, multiblock previews, markdown formatting, and bookmark/search GUIs. It registers 6 items (1 generic book item and 5 model/icon helper items), 2 data components, 1 sound (`modonomicon:turn_page`), 1 creative tab (`modonomicon:modonomicon`), and `/modonomicon` commands, and bundles no gameplay books of its own (only `demo`/`demo_leaflet` translation keys).

## Lore and guidance

Modonomicon registers 6 items (`ItemRegistry.java`). None have crafting recipes, loot table entries, or trades in the final pack runtime data; the pack's books all disable `generate_book_item` and use custom book items from their owning mods instead.

| Name | ID | Notes |
| --- | --- | --- |
| Modonomicon | `modonomicon:modonomicon` | `ModonomiconItem`, stacks to 1; reads `modonomicon:book_id` (`ResourceLocation`) and `modonomicon:book_open` (`Boolean`) data components, uses custom geometry loader `modonomicon:book_model_loader` to resolve the book's model, displays the target book's translated name/tooltip, opens `BookGuiManager` on right-click, and is tagged in `#minecraft:bookshelf_books` and `#minecraft:lectern_books`. |
| Leaflet model item | `modonomicon:leaflet` | Plain `Item` (stacks to 1), no `en_us.json` key; default model reference used by `LeafletSubProvider` and `DemoLeaflet`. |
| Blue book model item | `modonomicon:modonomicon_blue` | Plain `Item`, no `en_us.json` key; generated item model/texture (`assets/modonomicon/models/item/modonomicon_blue.json`) for book/category icons or custom models. |
| Green book model item | `modonomicon:modonomicon_green` | Plain `Item`, no `en_us.json` key; generated item model/texture for book/category icons or custom models. |
| Purple book model item | `modonomicon:modonomicon_purple` | Plain `Item`, no `en_us.json` key; default book/category model and icon constant (`BookCategoryModel`), creative tab icon, and the model referenced by `neovitae:guide`. |
| Red book model item | `modonomicon:modonomicon_red` | Plain `Item`, no `en_us.json` key; generated item model/texture for book/category icons or custom models. |

## In this pack

- **Side:** `both` (`pack/mods/modonomicon.pw.toml`).
- **Pack overrides/configs:** No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference or override `modonomicon`.
- **Dependent mods in this pack** (verified by scanning `pack/mods/*.pw.toml` jar archives):
  - [Neo Vitae](neovitae.md) (`neovitae.pw.toml`, required dep in `neoforge.mods.toml`): defines book `neovitae:guide` (`237` files under `data/*/modonomicon/books/`, `1` under `data/*/modonomicon/multiblocks/`), `generate_book_item: false`, `custom_book_item: "neovitae:guide_book"`, `model: "modonomicon:modonomicon_purple"`.
  - [Spectrum](spectrum.md) (`spectrum.pw.toml`, required dep in `neoforge.mods.toml`): defines book `spectrum:guidebook` (`453` files under `data/*/modonomicon/books/`, `23` under `data/*/modonomicon/multiblocks/`), `generate_book_item: false`, `custom_book_item: "spectrum:guidebook"`, `model: "spectrum:guidebook"`.
  - [Blood Magic Addon](bmaddon.md) (`bmaddon.pw.toml`): injects 7 files (`1` category `bmaddon_me_automation.json` and 6 entries) into `data/neovitae/modonomicon/books/guide/`.
- **Runtime client config** (`config/modonomicon-client.toml`, no server/common config registered):
  - `[qol].enableSmoothZoom = true`
  - `[qol].storeLastOpenPageWhenClosingEntry = false`
  - `[qol].fontFallbackLocales = ["zh_cn", "ja_jp", "ko_kr"]`

### Problems found

- **Misplaced block tag file in mod jar:** `data/modonomicon/blocks/bedrock.json` is not under `data/modonomicon/tags/block/bedrock.json`, even though `TagMatcher.java` falls back to `TagKey.create(Registries.BLOCK, Modonomicon.loc("bedrock"))` (`#modonomicon:bedrock`) when a multiblock tag fails to parse.
- **Unimplemented Patchouli bridge:** `neoforge.mods.toml` declares optional dependency `patchouli` with `versionRange` set to an unreplaced placeholder string, and `ModonomiconPatchouliIntegration.PatchouliHelper.openEntry(...)` is an empty method body, so calling it with [Patchouli](patchouli.md) installed does nothing.
- **Doc drift in pack catalog/manifest:** `docs/installed/catalog.toml` and `docs/mods/manifest.md` describe Modonomicon only as `"In-game book Spectrum uses."`, omitting [Neo Vitae](neovitae.md) and [Blood Magic Addon](bmaddon.md).
- **Missing translation keys on helper items:** `modonomicon:leaflet` and `modonomicon:modonomicon_{blue,green,purple,red}` have no `item.modonomicon.*` entries in `assets/modonomicon/lang/en_us.json` (only `item.modonomicon.modonomicon` is localized).
- **Manifest version mismatch (upstream jar metadata):** `META-INF/neoforge.mods.toml` reports `version = "1.124.0"` while `META-INF/MANIFEST.MF` reports `Implementation-Version: 1.110.0`.

## Technical behaviour

- **Metadata & bundled libraries:** `modId = "modonomicon"`, `version = "1.124.0"`, license `MIT AND CC-BY-4.0`, `pack_format = 34`, required dep `neoforge [21.1.0,)`, optional deps `jei [19.8.2.0,)` and `patchouli` (unreplaced placeholder range). Bundles 3 JarJar libraries under `META-INF/jarjar/`: `org.commonmark:commonmark:0.33.0`, `commonmark-ext-gfm-strikethrough:0.33.0`, and `commonmark-ext-ins:0.33.0`.
- **Mixins & access transformer:** `modonomicon.mixins.json` defines empty `mixins`, `client`, and `server` arrays. `META-INF/accesstransformer.cfg` widens fields/methods on `MultiBufferSource$BufferSource`, `Screen.narratables`, `ClientAdvancements.progress`, `SmithingTransformRecipe`, `SmithingTrimRecipe`, `LegacyUpgradeRecipe`, `GuiGraphics.flushIfUnmanaged()`, `AbstractWidget.render(...)`, `RenderStateShard.name`, and `ServerCommonPacketListenerImpl.connection`.
- **Data loaders (`LoaderRegistry.java`):**
  - Data paths: `modonomicon/books` (`BookDataManager`) and `modonomicon/multiblocks` (`MultiblockDataManager`), synced to clients via `SyncBookDataMessage` and `SyncMultiblockDataMessage`.
  - Entry types: `content`, `category_link`, `entry_link`.
  - Page types: `text`, `multiblock`, `crafting_recipe`, `smelting_recipe`, `smoking_recipe`, `campfire_cooking_recipe`, `blasting_recipe`, `stonecutting_recipe`, `smithing_recipe`, `spotlight`, `empty`, `entity`, `image`.
  - Conditions: `none`, `advancement`, `entry_unlocked`, `entry_read`, `or`, `and`, `not`, `true`, `false`, `mod_loaded`, `category_has_visible_entries`.
  - Multiblock types: `dense`, `sparse`. State matchers: `any`, `block`, `blockstate`, `blockstate_property`, `display_only`, `predicate`, `tag`. Built-in predicates: `air`, `modonomicon:non_solid`.
- **Data components & tags:** Registers `modonomicon:book_id` (`ResourceLocation`) and `modonomicon:book_open` (`Boolean`). Adds `modonomicon:modonomicon` to `data/minecraft/tags/item/bookshelf_books.json` and `data/minecraft/tags/item/lectern_books.json`.
- **Lectern & multiblock preview:** `LecternIntegration` handles right-clicking lecterns to place books carrying `modonomicon:book_id`, open them via `OpenBookOnClientMessage`, or shift-right-click to retrieve them. Client-side `MultiblockPreviewRenderer` anchors previews on block right-click, renders during `Stage.AFTER_TRIPWIRE_BLOCKS`, and registers the `modonomicon:multiblock_hud` overlay below `VanillaGuiLayers.BOSS_OVERLAY`.
- **Progression & commands (`CommandRegistry.java`):** Tracks unlock/read states server-side via `BookUnlockStateManager` (updating on player login and advancement grant/revoke events) and visual state/bookmarks via `BookVisualStateManager`. Registers server commands `/modonomicon reset <book>` (perm 1), `/modonomicon save_progress <book>` (perm 1, copies Base64 unlock code to clipboard), `/modonomicon reload` (perm 2), and client command `/modonomicon load_progress` (perm 1, reads clipboard Base64 code).
- **Networking (`Networking.java`):** Registers 13 play-to-server and 8 play-to-client payloads under namespace `modonomicon` covering read state, command links, bookmarks, book/category/entry UI state, advancement requests, resource reloads, unlock codes, book/multiblock data sync, and opening books on client.
- **Creative tab:** `CreativeModeTabRegistry` populates `modonomicon:modonomicon` (and each book's configured tab) only for books with `generateBookItem() == true`. Because both `neovitae:guide` and `spectrum:guidebook` set `generate_book_item: false`, the Modonomicon tab receives no auto-generated book items in this pack.

## Integrations

- **[JEI](jei.md) (`jei.pw.toml`, installed):** `ModonomiconJeiIntegrationImpl` registers an `ISubtypeRegistration` interpreter on `modonomicon:modonomicon` keyed by `modonomicon:book_id`, and supports clicking/shift-clicking item links in book pages to show JEI recipes or usages.
- **[Patchouli](patchouli.md) (`patchouli.pw.toml`, installed):** Listed as optional dependency with `versionRange` set to an unreplaced placeholder string, but `ModonomiconPatchouliIntegration.PatchouliHelper.openEntry` is an empty stub.
- **Vanilla lectern / chiseled bookshelf:** Supported via `#minecraft:lectern_books`, `#minecraft:bookshelf_books`, and `LecternIntegration`.
- **Book providers in this pack:** [Neo Vitae](neovitae.md) (`neovitae:guide`), [Blood Magic Addon](bmaddon.md) (`bmaddon_me_automation` category in `neovitae:guide`), and [Spectrum](spectrum.md) (`spectrum:guidebook`).

## Needs a runtime test

- Confirm whether any book in this pack (`neovitae:guide`, `spectrum:guidebook`) triggers a `TagMatcher` parse fallback that hits the misplaced `data/modonomicon/blocks/bedrock.json` path (default display still falls back to `Blocks.BEDROCK`, while the predicate matches an empty `#modonomicon:bedrock` tag).
- Confirm client rendering of `modonomicon:modonomicon` items carrying `modonomicon:book_id` if spawned via `/give` and placed on a lectern, plus JEI item-link recipe/usage click handling inside `neovitae:guide` and `spectrum:guidebook`.

## Evidence

- `pack/mods/modonomicon.pw.toml` — `modonomicon-1.21.1-neoforge-1.124.0.jar`, `sha1:be8099abc5e0c30c099304f73cd23ac2e66cfee8`, side `both`, CurseForge project `538392` / file `10545741`.
- Jar metadata inspected from `.cache/mod-files/be8099abc5e0c30c099304f73cd23ac2e66cfee8`: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/metadata.json`, `modonomicon.mixins.json`, `pack.mcmeta`, `assets/modonomicon/lang/en_us.json`, `assets/modonomicon/sounds.json`, `assets/modonomicon/models/item/*.json`, `data/minecraft/tags/item/{bookshelf_books,lectern_books}.json`, `data/modonomicon/blocks/bedrock.json`.
- Decompiled source inspected under `.cache/mod-reference/src/modonomicon/main/com/klikli_dev/modonomicon/`: `Modonomicon.java`, `ModonomiconNeo.java`, `api/ModonomiconConstants.java`, `registry/{ItemRegistry,DataComponentRegistry,CreativeModeTabRegistry,CommandRegistry}.java`, `item/ModonomiconItem.java`, `data/{LoaderRegistry,BookDataManager,MultiblockDataManager}.java`, `multiblock/matcher/TagMatcher.java`, `client/BookModelLoader.java`, `config/ClientConfig.java`, `integration/{LecternIntegration,NeoPatchouliHelper,ModonomiconPatchouliIntegration}.java`, `integration/jei/ModonomiconJeiIntegrationImpl.java`, `command/{LoadUnlocksCommand,ReloadBooksCommand,ResetBookUnlocksCommand,SaveUnlocksCommand}.java`, `network/Networking.java`.
- Pack-wide archive scan across `pack/mods/*.pw.toml` against `.cache/mod-files/` for `neoforge.mods.toml` references and `data/*/modonomicon/` paths (`neovitae.pw.toml`, `spectrum.pw.toml`, `bmaddon.pw.toml`), plus inspection of `data/neovitae/modonomicon/books/guide/book.json` and `data/spectrum/modonomicon/books/guidebook/book.json`.
- Pack override search across `pack/kubejs/`, `pack/global_packs/`, and `pack/config/` (none found); runtime config inspected at `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/config/modonomicon-client.toml`.
- Inventory and runtime data checked via `docs/mods/reference/data/modonomicon.tsv`, `.cache/mod-reference/kit/dossier/modonomicon.md`, and `python3 scripts/mod_reference.py show modonomicon`.
