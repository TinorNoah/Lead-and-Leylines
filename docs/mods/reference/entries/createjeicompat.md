+++
path = "mods/createjeicompat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Create JEI Compat

Create JEI Compat (`createjeicompat`, `createjeicompat-1.0.3.jar`, `client` side, MIT License, author `Starion`) paginates [Create](create.md) sequenced-assembly recipes (`6` steps per page) in JEI, with optional EMI support via JEmi (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `createjeicompat-1.0.3.jar` (`sha1:3435d67651913cf2105a4994d9a6af2873df37ac`, CurseForge `1422344` / file `8534122`, `side = "client"`, `pack/mods/createjeicompat.pw.toml`).
- **Dependencies:** Requires `neoforge` (`[21.1.73,)`), `minecraft` (`[1.21.1]`), [Create](create.md) (`[6.0.0,)`), and `jei` (`[19.0.0,)`, `CLIENT`). Optional: `emi` (`[1.1.0,)`, `CLIENT`).
- **Mixins (`createjeicompat.mixins.json`, `0` common, `3` client, `0` server, `defaultRequire = 0`, gated by `CreateJeiCompatMixinPlugin` requiring `jei`):**
  - `SequencedAssemblyCategoryMixin` — paginates Create's `SequencedAssemblyCategory` rendering and controls.
  - `RecipesGuiMixin` — intercepts mouse scrolling over multi-page `SequencedAssemblyRecipe` layouts in JEI's `RecipesGui` (using reflection on `RecipeGuiLayouts.recipeLayoutsWithButtons`, `cachedRecipeLayoutsWithButtons`, and `RecipesGui.updateLayout`).
  - `CreateJeiRecipeHeightMixin` — `@ModifyArg` on `CreateJEI.loadCategories` (`priority = 2100`) adding `+1` pixel to `emptyBackground` height.
- **Pack overrides:** None under `pack/`.
- **Runtime config:** `createjeicompat-client.toml`: `[client].showPageArrows = false` (hides clickable `<` `>` arrows next to the `1/N` label; mouse wheel and arrow keys still switch pages).

## Technical behaviour

- `SequencedAssemblyPageManager` tracks per-recipe pages in a `WeakHashMap<SequencedAssemblyRecipe, Integer>` with `STEPS_PER_PAGE = 6`.
- `CreateJeiCompatMod` registers `JeiScrollHandler` when `jei` is loaded and `EmiScrollHandler` when `emi` is loaded.
- The jar ships an empty legacy plural directory entry (`data/create/recipes/`, `0` files) with no actual data files.
- `docs/mods/utility.md:28` matches the installed version and side (`1.0.3`, `client`, paginated sequenced-assembly recipes).

## Integrations

- **Required:** [Create](create.md) (`[6.0.0,)`) and `jei` (`[19.0.0,)`, `CLIENT`).
- **Optional:** `emi` (`[1.1.0,)`, `CLIENT`, wrapped via JEmi).

## Evidence

- `pack/mods/createjeicompat.pw.toml` (`createjeicompat-1.0.3.jar`, sha1 `3435d67651913cf2105a4994d9a6af2873df37ac`, CurseForge `1422344` / `8534122`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `createjeicompat.mixins.json`, and decompiled sources under `.cache/mod-reference/src/createjeicompat/main/`.
- Runtime config: `createjeicompat-client.toml`.
