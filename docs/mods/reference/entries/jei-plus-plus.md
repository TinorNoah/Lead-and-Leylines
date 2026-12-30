+++
path = "mods/jei-plus-plus.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# JEI++(JEI Plus)

JEI++ (`jei_plus_plus`, `jei_plus_plus-1.1.2-1.21.1.jar`, `client` side, ARR license, author `lingmu0`) adds recipe trees, collapsible stack groups, creative tab bars, and bookmark/navigation improvements to JEI (`0` TSV rows, `93` lang keys).

## In this pack

- **Build:** `jei_plus_plus-1.1.2-1.21.1.jar` (`sha1:d7a641472b4673c1ae03b81e667d53b32042ae80`, CurseForge `1645653` / file `10079658`, `side = "client"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack/mods/jei-plus-plus.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.193,)`) and `minecraft` (`[1.21.1]`). Optional: `jei` (`[19.27.0,)`, `AFTER`, `CLIENT`).
- **Mixins (`jei_plus_plus.mixins.json`, `40` client, `0` common, `0` server):** Covers JEI navigation/bookmarks/recipe trees/ingredient grouping (`25`), AE2 pattern encoding (`3`), Refined Storage (`2`), Integrated Terminals (`3`), Beyond Dimensions (`2`), Sophisticated Storage (`1`), and vanilla container/inventory screens (`4`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`jei_plus_plus-client.toml`):** `preferRecipeBookmarkOnOutput = true`, `hideRecipeBookmarkButton = true`, `creativeTabBarEnabled = true`, `creativeTabPageNumberEnabled = true`, `pinnedCreativeTabs = []`, `recipeIngredientDirectoryEnabled = true`, `stackGroupingEnabled = true`, `recipeTreeEnabled = true`, `disabledRecipeTypes = []`, `automaticCraftingEnabled = true`, `ae2BatchEncodeMissingKey = "key.keyboard.left.shift"`, `ae2BatchEncodeAllKey = "key.keyboard.left.control"`, `nbtGroupingEnabled = true`, `tagGroupingEnabled = true`, `jsonGroupingEnabled = true`, `mixNamespaceGroups = true`, plus `44` `[defaultGroups]` suffix toggles all `true`.

## Technical behaviour

- `pack.mcmeta` declares `pack_format = 15`.
- Matches `docs/mods/content.md:87`.

## Integrations

- **Optional target:** `jei` (`[19.27.0,)`, `CLIENT`), plus client mixin integrations for AE2, Refined Storage, Integrated Terminals, Beyond Dimensions, and Sophisticated Storage.

## Evidence

- `pack/mods/jei-plus-plus.pw.toml` (`jei_plus_plus-1.1.2-1.21.1.jar`, sha1 `d7a641472b4673c1ae03b81e667d53b32042ae80`, CurseForge `1645653` / `10079658`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin list from dossier.
- Runtime config: `jei_plus_plus-client.toml`.
