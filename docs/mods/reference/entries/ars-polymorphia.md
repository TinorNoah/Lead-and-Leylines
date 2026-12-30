+++
path = "mods/ars-polymorphia.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Polymorphia

Adds Polymorph crafting-output selection to Ars Nouveau's Storage Lectern crafting terminal so players can switch between conflicting crafting recipes inside the lectern UI.

## In this pack

- Shipped as `ars_polymorphia-1.0.4.jar` (`side = "both"`, required by [ars-nouveau](ars-nouveau.md) and [polymorph](polymorph.md)).
- No pack configs, KubeJS scripts, or datapack overrides reference `ars_polymorphia`.
- No items, blocks, entities, advancements, or recipes are registered in the pack (`recipes.json` contains zero `ars_polymorphia:*` entries; the two barrier-to-boat/door test recipes in `ArsPolymorphia.java` only register when `-Ddevenv=true`).
- Per `docs/mods/datapack-consolidation.md`, `polymorph` stays in the pack because `ars_polymorphia` hard-requires it.

## Technical behaviour

- **Client widget (`Widgets`, `CraftingTerminalWidget`)**: registers a `PlayerRecipesWidget` subclass for Ars Nouveau's `CraftingTerminalScreen`, anchored to `CraftingTerminalMenu.getCraftingResultSlot()` and offset `-2` px vertically (`getYPos()`). Uses six GUI sprite textures under `assets/ars_polymorphia/textures/gui/sprites/`: `output_button`, `output_button_highlighted`, `current_output`, `current_output_highlighted`, `selector_button`, and `selector_button_highlighted`.
- **Network payload (`APNetworking`, `PacketResetCraftingResult`)**: registers protocol version `"1"` with one serverbound unit-codec payload, `ars_polymorphia:reset_crafting_result`. On receipt, if the player has `CraftingTerminalMenu` open and its `CraftingLecternTile` is non-null, it queries `PolymorphApi.getInstance().getRecipeManager().getPlayerRecipe(...)` for `RecipeType.CRAFTING` on the lectern's per-player crafting matrix, selects the returned recipe in `IPlayerRecipeData`, invokes `onCraftingMatrixChanged(player.getUUID())`, and calls `menu.broadcastChanges()`. (`APNetworking.handle` includes a client branch referencing `ClientMessageHandler`, though no clientbound payload is registered.)
- **Mixins (`ars_polymorphia.mixins.json`)**:
  - `CraftingLecternTileAccessor` (common): `@Invoker` for `onCraftingMatrixChanged(UUID)`.
  - `CraftingTerminalMenuAccessor` (common): `@Accessor` for `craftingResultSlot` and `te`.
  - `CraftingLecternTileMixin` (common): injects at `HEAD` of `onCraftingMatrixChanged` to gather all matching `RecipeType.CRAFTING` recipes with non-empty results from the server `RecipeManager` and send both `SPacketRecipesList` and `SPacketPlayerRecipeSync` to the player using the player's currently selected Polymorph recipe ID; wraps `RecipeManager.getRecipeFor` in both `craft` and `updateCraftResult` to return the player's selected Polymorph recipe when its type matches and it still matches the input.
  - `CraftingTerminalScreenMixin` (client): injects at `RETURN` of `init` to call `RecipesWidget.create((CraftingTerminalScreen)this)` and immediately send `PacketResetCraftingResult.INSTANCE` to the server.
- **Recipe selection flow**: `CraftingTerminalWidget.selectRecipe(ResourceLocation)` calls `super.selectRecipe(id)` and, if the recipe exists in the client `RecipeManager`, sends `PacketResetCraftingResult.INSTANCE` so the lectern updates its crafting result slot immediately.

## Integrations

- [ars-nouveau](ars-nouveau.md) (`[5.13.4,)`, required): targets `CraftingLecternTile`, `CraftingTerminalMenu`, and `CraftingTerminalScreen`.
- [polymorph](polymorph.md) (`[1.0.7,)`, required): uses `PolymorphApi`, `PolymorphWidgets`, `PlayerRecipesWidget`, `RecipesWidget`, `SPacketRecipesList`, and `SPacketPlayerRecipeSync`.

## Needs a runtime test

- Verify in a live client and dedicated server that opening a Storage Lectern crafting terminal with conflicting recipes shows the Polymorph selector button at the right offset, updates the preview slot when switched, and crafts the selected output (including shift-click crafting and multiple players sharing one lectern).

## Evidence

- `pack/mods/ars-polymorphia.pw.toml`: `ars_polymorphia-1.0.4.jar`, `side = "both"`, `sha1:a846a4945c0a0b4cecf171f7d1b352d8a69f43c5`, CurseForge project `1197614` / file `9433369`.
- Jar metadata (`.cache/mod-files/a846a4945c0a0b4cecf171f7d1b352d8a69f43c5`): `META-INF/neoforge.mods.toml` (`modId = "ars_polymorphia"`, `version = "1.0.4"`, `license = "GNU LGPL 3.0"`, author `Qther`, repo `https://github.com/Vonr/Ars-Polymorphia`), `ars_polymorphia.mixins.json`, 6 sprite PNGs under `assets/ars_polymorphia/textures/gui/sprites/`.
- Decompiled source (`.cache/mod-reference/src/ars-polymorphia/main/`, 9 files): `ArsPolymorphia.java`, `APNetworking.java`, `PacketResetCraftingResult.java`, `CraftingTerminalWidget.java`, `Widgets.java`, and all 4 mixin classes.
- Runtime dump: `.cache/mod-reference/runtime/all_registries.json` and `recipes.json` (0 registered objects or recipes).
- Pack search: `rg` across `pack/kubejs`, `pack/global_packs`, and `pack/config` returned no matches; `docs/mods/datapack-consolidation.md` line 282 notes the hard dependency on Polymorph.
