+++
path = "mods/guideme.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# GuideME

In-game Markdown/MDX guidebook library (version `21.1.22`, `side = "both"`) by `shartte`. Mods register static guides via Java API or data-driven JSON files under `assets/<namespace>/guideme_guides/*.json`; players open them through mod-provided items, GUI help buttons, commands, or holding the item-lookup hotkey (`G` by default).

## In this pack

- Required on both client and server by 7 installed mods (`applied-energistics-2`, `applied-flux`, `ex-pattern-provider`, `extended-industrialization`, `little-big-redstone`, `modern-industrialization`, `solar-industrialization`) and optionally used by several more (see `## Integrations`). Removing it breaks game startup.
- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` configure, script, or override `guideme` (including `pack/config/ftbquests/`).
- No crafting recipe, loot table, or creative tab entry in the pack hands out `guideme:guide` directly; the `guideme:guide` item is only created with a `guideme:guide_id` data component via `/guideme give` or `Guides.createGuideItem(ResourceLocation)`. Mods that ship their own book items (such as Applied Energistics 2 and Modern Industrialization) call `GuidesCommon.openGuide(...)` from their own items.
- The local instance config `config/guideme.toml` matches the code defaults:
  - `[guides]`: `ignoreTranslatedGuides = false`, `hideMissingRecipeErrors = false`
  - `[gui]`: `adaptiveScaling = true`, `fullWidthLayout = true`
  - `[debug]`: `showDebugGuiOverlays = false`

### Problems found

- **Upstream tooltip format bug:** `GuideMEClientProxy.addGuideTooltip` calls `GuidebookText.ItemInvalidGuideId.text()` without passing `guideId`, even though `guideme.guidebook.ItemInvalidGuideId` is `"Invalid guide id set: %s"`. Hovering a `guideme:guide` with an unknown ID renders a literal `%s`.
- **Upstream command message/stub issues:** `GuideCommand.giveGuide` sends translation key `commands.give.success.single` for both single and multiple player targets (`GuideCommand.java:85`). `GuideClientCommand` registers `/guidemec <guide> export` as an empty no-op that returns `0` (`GuideClientCommand.java:21-23`).
- **Minor catalog doc drift (not a gameplay bug):** `docs/installed/catalog.toml:1353` describes GuideME as used by AE2, Modern Industrialization, and Little Big Redstone only; in this build it is also a required dependency of Applied Flux, ExtendedAE, Extended Industrialization, and Solar Industrialization, plus optional/data-driven guides listed below.
- **Ignored JSON key in dependent pack:** `assets/logisticsnetworks/guideme_guides/guide.json` sets `"initial_page": "index.md"`, which `DataDrivenGuide.CODEC` does not declare or read. It is harmless here because `GuideBuilder` already defaults `startPage` to `<namespace>:index.md`.

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Guide | `guideme:guide` | `guideme.internal.item.GuideItem`. Generic guidebook item with no crafting recipe, loot source, or creative tab registration. Stores the target guide in data component `guideme:guide_id`. Display name, tooltip lines, and baked item model are delegated to the referenced guide's `GuideItemSettings` via model loader `guideme:guide_item_dispatcher` (falling back to `guideme:item/guide_base`). Right-clicking with no `guideme:guide_id` sends `"No guide id set"`; right-clicking with an unknown ID sends `"Invalid guide id set: <id>"`. |

## Technical behaviour

- **Registered objects (common / server + client):**
  - Item: `guideme:guide` (`GuideItem`).
  - Data component: `guideme:guide_id` (`ResourceLocation`, persistent and network-synchronized).
  - Command argument types: `guideme:guide_id` (`GuideIdArgument`), `guideme:page_anchor` (`PageAnchorArgument`).
  - Network payload: `guideme:open_guide` (`OpenGuideRequest`, play-to-client, carries `guideId` and optional `PageAnchor`).
- **Client-only registrations (`GuideMEClient`):**
  - Sound event: `guideme:guide.click` (absent from the dedicated-server `all_registries.json` because it is only registered on `Dist.CLIENT`).
  - Client config: `guideme.toml` (`ModConfig.Type.CLIENT`) plus NeoForge `IConfigScreenFactory`.
  - Model loader: `guideme:guide_item_dispatcher` (`GuideItemDispatchModelLoader`, `GuideItemDispatchUnbakedModel`, `GuideItemDispatchModel`).
  - Key mapping: `key.guideme.guide` (`"Open Guide for Items"`, category `key.guideme.category`, GUI conflict context, GLFW key `71` / `G`). Holding `G` for 10 ticks while hovering an item indexed in any guide opens that guide page (or navigates inside an already-open `GuideUiHost`).
  - Resource reload listener: `GuideReloadListener` loads data-driven guides from `assets/<ns>/guideme_guides/*.json` (`DataDrivenGuide.CODEC`: `item_settings`, `default_language`, `custom_colors`) and compiles `.md` pages for both data-driven and static guides. Resource-pack data-driven guides can override static guides with the same ID (`GuideRegistry.rebuildGuides`).
- **Commands:**
  - Server/common (`/guideme`, requires permission level 2): `open <targets> <guide> [<page>]` (sends `OpenGuideRequest` packet) and `give <targets> <guide>` (gives `Guides.createGuideItem(guideId)`).
  - Client-only (`/guidemec`): `<guide> open [<page>]` (opens locally; remembers last history page when no anchor is given) and `<guide> export` (no-op stub).
  - Client-registered singleplayer structure helpers (`/guideme`, permission level 2, require integrated server): `placeallstructures <origin> [<guide>]`, `importstructure <origin>`, `exportstructure <origin> <sizeX> <sizeY> <sizeZ>`.
- **MDX / search / rendering:**
  - Parses Markdown/MDX guide pages with built-in tags including `CommandLink` (client-executes `/...` commands via `player.connection.sendCommand`, optionally closing the guide screen first).
  - Indexes pages incrementally on client ticks (budgeted at 5 ms/tick) using shaded Apache Lucene (`ByteBuffersDirectory`, language-specific analyzers with English fallback) and returns up to 25 highlighted results per search.
  - Shaded libraries under `guideme.internal.shaded`: `flatbuffers`, `lucene`, `methvin`, `snakeyaml`, `snowball`.
  - Optional client mixin `guideme.optional.mixins.json` (`required: false`): `LuceneVectorizationMixin` forces `VectorizationProvider.getUpperJavaFeatureVersion()` to return `17` on the shaded Lucene classes.
  - Access transformer (`META-INF/accesstransformer.cfg`) widens visibility on `Font.getFontSet`, `LoadingOverlay.reload`, smithing recipe fields, `RenderType`/`RenderStateShard` state introspection, animated sprite internals, `TextureAtlas`, `RecipeManager.byType`, `GuiGraphics`, and `Screen.deferredTooltipRendering`.
  - Startup system properties (`GuideOnStartup`): `guideme.validateAtStartup` (comma-separated guide IDs) and `guideme.showOnStartup` (`<guideId>[!<anchor>]`).

## Integrations

Mods in this pack with a declared `neoforge.mods.toml` dependency on `guideme`:

- **Required:** [Applied Energistics 2](applied-energistics-2.md) (`ae2:guide`, `>=21.1.1`), [Applied Flux](applied-flux.md) (`*`), [ExtendedAE](ex-pattern-provider.md) (`*`), [Extended Industrialization](extended-industrialization.md) (`extended_industrialization:guide`, `[21.1.13, 21.2)`), [Little Big Redstone](little-big-redstone.md) (`little_big_redstone:guide`, `[21.1.19, 21.2)`), [Modern Industrialization](modern-industrialization.md) (`modern_industrialization:book`, folder `mi_guidebook`, `[21.1.19, 21.2)`), [Solar Industrialization](solar-industrialization.md) (`solar_industrialization:guidebook`, folder `si_guidebook`, `>=21.1`).
- **Optional:** [Industrialization Overdrive](industrialization-overdrive.md) (`industrialization_overdrive:guide`, `[21.1.22, 22-)`), `logistics-network` (client-only dep, data-driven `assets/logisticsnetworks/guideme_guides/guide.json`, `GuideMeCompat`), `replication-ae2-bridge` (client-only dep, data-driven `assets/rep_ae2_bridge/guideme_guides/guide.json`, `AddonGuideHelp`), [Tesseract API (NeoForge)](tesseract-api-neoforge.md) (`[21.1.13, 21.2)`, extra GuideME tag compilers).

Other installed mods referencing GuideME API, data-driven guides, or guide folders:

- **Data-driven guides (no `neoforge.mods.toml` dep):** [Applied Oritech](applied-oritech.md) (`assets/applied_oritech/guideme_guides/guide.json`), [Ecliptic Seasons](ecliptic-seasons.md) (`assets/eclipticseasons/guideme_guides/seasons_chronicle.json`).
- **Static API guide registration:** [Replication](replication.md) (`replication:main` when `guideme` is loaded).
- **Addon pages contributed into AE2/MI guides:** [AE2 Network Analyser](ae2-network-analyser.md), [Applied Create](applied-create.md), [Applied Energistics 2 Wireless Terminals](applied-energistics-2-wireless-terminals.md), [Applied Soul](applied-soul.md), [Crazy AE](crazyae.md), [ME Requester](merequester.md), [Modern Industrialization AE2 Pattern Provider](modern-industrialization-ae2-pattern-provider.md), [Not Enough Patterns](not-enough-patterns.md), [OmniSequence: Transfinite](omnisequence-transfinite.md), [Schematic Energistics](schematic-energistics.md), [UFO FUTURE](ufo-future.md) (plus [AE2AddonLib](ae2addonlib.md) referencing `guideme/` in `LibText`).
- **Compatibility and leak fixes:** [FTB XMod Compat](ftb-xmod-compat.md) registers `"guideme"` in FTB Quests' `DocsModRegistry` (`GuideMECompat.java`). `alltheleaks` applies `LytSlotMixin` to copy `Ingredient.getItems()` arrays inside `guideme.document.block.LytSlot.<init>(Ingredient)` so slot display does not share mutable stacks.

## Needs a runtime test

- Confirm that hovering an item indexed by multiple GuideME guides opens the intended guide when holding `G` (code picks `guidebookPages.getFirst()` in `GuideRegistry.getAll()` iteration order, which is backed by an unordered `Map.copyOf`).
- Confirm that `logistics-network` and `replication-ae2-bridge` buttons open their data-driven guides cleanly on the client and that `applied-oritech` and `ecliptic-seasons` data-driven guides load without parse errors.
- Confirm that `/guideme give @s guideme:guide` displays the raw `%s` tooltip bug when given an invalid `guideme:guide_id` component.

## Evidence

- Packwiz metadata: `pack/mods/guideme.pw.toml` (`name = "GuideME"`, `filename = "guideme-21.1.22.jar"`, `side = "both"`, `sha1:eb2f531c91566a0f119b4b3a3acd927b48b6b27e`, CurseForge project `1173950`, file `9366366`). Archive SHA-1 verified on `.cache/mod-files/eb2f531c91566a0f119b4b3a3acd927b48b6b27e`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `guideme.optional.mixins.json`, `assets/guideme/sounds.json`, `assets/guideme/lang/en_us.json`, `assets/guideme/models/item/guide.json`, `assets/guideme/models/item/guide_base.json`.
- Decompiled source (`.cache/mod-reference/src/guideme/main/`): `guideme/Guides.java`, `guideme/GuidesCommon.java`, `guideme/GuideBuilder.java`, `guideme/GuideItemSettings.java`, `guideme/internal/GuideME.java`, `guideme/internal/GuideMEClient.java`, `guideme/internal/GuideMEClientProxy.java`, `guideme/internal/GuideMEServerProxy.java`, `guideme/internal/GuideRegistry.java`, `guideme/internal/GuideReloadListener.java`, `guideme/internal/GuideOnStartup.java`, `guideme/internal/GuidebookText.java`, `guideme/internal/item/GuideItem.java`, `guideme/internal/item/GuideItemDispatchModel.java`, `guideme/internal/item/GuideItemDispatchUnbakedModel.java`, `guideme/internal/datadriven/DataDrivenGuide.java`, `guideme/internal/hotkey/OpenGuideHotkey.java`, `guideme/internal/command/GuideCommand.java`, `guideme/internal/command/GuideClientCommand.java`, `guideme/internal/command/StructureCommands.java`, `guideme/internal/network/OpenGuideRequest.java`, `guideme/internal/search/GuideSearch.java`, `guideme/internal/hooks/mixins/LuceneVectorizationMixin.java`, `guideme/compiler/tags/CommandLinkCompiler.java`.
- TSV and runtime data: `docs/mods/reference/data/guideme.tsv`, `python3 scripts/mod_reference.py show guideme:guide`, `.cache/mod-reference/runtime/all_registries.json`, `.cache/mod-reference/runtime/items.json`.
- Configs and pack scan: Prism instance `config/guideme.toml`, `rg -l 'guideme' pack/kubejs pack/global_packs pack/config`, `docs/installed/catalog.toml:1353`, cross-jar scan of `pack/mods/*.pw.toml` archives in `.cache/mod-files/`.
- Dependent/compat source checked: `ftb-xmod-compat` (`GuideMECompat.java`), `alltheleaks` (`LytSlotMixin.java`), `modern-industrialization` (`MIGuide.java`), `applied-energistics-2` (`GuideItem.java`, `AppEngClient.java`), `extended-industrialization` (`EI.java`), `industrialization-overdrive` (`IO.java`), `little-big-redstone` (`LBRGuide.java`), `solar-industrialization` (`SolarGuide.java`), `replication` (`Replication.java`), and `guideme_guides/*.json` inside `applied-oritech`, `ecliptic-seasons`, `logistics-network`, and `replication-ae2-bridge`.
- Upstream links (from `neoforge.mods.toml`): https://github.com/AppliedEnergistics/GuideME/ and https://github.com/AppliedEnergistics/GuideME/issues.
