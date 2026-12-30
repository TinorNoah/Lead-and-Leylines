+++
path = "mods/iris-search.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Iris & Oculus Search

Iris & Oculus Search (`iris_search`, `IrisSearch-1.9.0-neoforge.jar`, `client` side, `LGPL-3.0`, author `SpacEagle17`) adds a search bar to Iris shader-pack selection and option screens (`0` TSV rows, `69` jar files, `0` data, `14` assets, `38` decompiled Java files).

## In this pack

- **Build:** `IrisSearch-1.9.0-neoforge.jar` (`sha1:0528c6931d9c46ef1bc2f3c130f458e9f32b53f7`, CurseForge `1583035` / file `10161064`, `side = "client"`, `pack/mods/iris-search.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "iris_search"`, `version = "1.9.0-neoforge"`, `displayName = "IrisSearch"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack_format = 15`.
- **Dependencies:** Requires `neoforge` `[21.0,)` and `minecraft` `[1.21.0,)`.
- **Mixins (`iris_search.mixins.json`, `required: true`, plugin `com.spaceagle17.irissearch.neoforge.mixin.IrisSearchMixinPlugin`):** `5` common (`BaseOptionElementWidgetMixin`, `ElementRowEntryMixin`, `NavigationControllerMixin`, `OptionMenuContainerMixin`, `SliderElementWidgetMixin`) + `5` client (`ScreenAccessor`, `ShaderPackOptionListHeaderEntryMixin`, `ShaderPackOptionListMixin`, `ShaderPackScreenMixin`, `ShaderPackSelectionListMixin`) = `10` mixins (`0` server).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Hooks Iris's shader-pack list, option-menu containers, headers, and slider/option widgets to filter packs and settings by search query.

## Integrations

- **Iris Shaders:** UI enhancement for [Iris Shaders](irisshaders.md).

## Evidence

- `pack/mods/iris-search.pw.toml` (`IrisSearch-1.9.0-neoforge.jar`, sha1 `0528c6931d9c46ef1bc2f3c130f458e9f32b53f7`, CurseForge `1583035` / `10161064`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `iris_search.mixins.json`.
