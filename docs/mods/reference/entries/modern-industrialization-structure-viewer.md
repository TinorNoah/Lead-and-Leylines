+++
path = "mods/modern-industrialization-structure-viewer.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Modern Industrialization Structure Viewer

Modern Industrialization Structure Viewer (`miviewer`, `miviewer-1.1.5.jar`, `both` sides, MIT, author `KuDikan`) adds interactive 3D multiblock preview categories in [jei](jei.md) for every [modern-industrialization](modern-industrialization.md) multiblock registered in `ReiMachineRecipes.multiblockShapes`, rendered using [ldlib](ldlib.md) (`lowdraglib2`) `ModularUI` scenes. It registers **0** items, blocks, entities, recipes, or lang keys.

Required dependencies declared in `META-INF/neoforge.mods.toml`: `neoforge` `[4,)` loader, `minecraft` `[1.21.1,1.21.2)`, `modern_industrialization` `[2.4.0,)` (declared with legacy `mandatory = true` rather than `type = "required"`). It directly imports `com.lowdragmc.lowdraglib2.*` ([ldlib](ldlib.md)) and `mezz.jei.api.*` ([jei](jei.md)) without declaring either in `META-INF/neoforge.mods.toml`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Empty/unregistered config:** `MiViewerConfig.java` builds an empty `ModConfigSpec` that `MiViewer` never registers.
- **Global `Vec3i.hashCode()` overwrite:** `miviewer.mixins.json` registers `Vec3iMixin` as a **common** mixin (`mixins`, not `client`), using `@Overwrite` on `net.minecraft.core.Vec3i.hashCode()` with `PhiMix.mix(PhiMix.mix(x) + y) + z` (`PHI = -1640531527`) across both client and server.
- **Access transformer:** `META-INF/accesstransformer.cfg` widens `GuiGraphics.renderItem(LivingEntity, Level, ItemStack, int, int, int, int)` to `public`.
- **Entrypoints:** Both `MiViewer` and `MiViewerClient` are empty `@Mod("miviewer")` constructors; all functionality runs via the `@JeiPlugin` `ViewerJeiPlugin`.

## Technical behaviour

- **JEI plugin (`ViewerJeiPlugin`):** Registers one `MultiblockViewerCategory` (`200×180`, recipe type `<machine_ns>:multiblock_preview/<machine_path>`, plugin UID `modern_industrialization:structure_viewer`) per unique entry in `ReiMachineRecipes.multiblockShapes`, sets the machine's item as the recipe catalyst, and displays title `Preview: <Block name>`.
- **3D preview scene (`MultiblockScene` & `MultiblockRecipe`):**
  - Builds a `TrackedDummyWorld` from `shapeTemplate().simpleMembers` with negated X coordinates (`new BlockPos(-pos.getX(), pos.getY(), pos.getZ())`), placing the machine controller at `BlockPos.ZERO` and setting `shapeValid.shapeValid = true`.
  - Tallies block items (`+1` each) and fluid blocks (`+1000` mB each) into a scrollable `ModularUI` side panel marked as `IngredientIO.INPUT`, alongside a cached, non-ticking `Scene` (`useOrtho(false)`, right-click remapped to middle-click pan).
  - Hover tooltips display the block name and, when `shapeTemplate().hatchFlags` defines allowed hatches at that offset, list `MIText.AcceptsHatches` followed by each `HatchType` description.
- **Unused helper methods:** `MultiblockScene.getAllowedHatches`, `MultiblockScene.getAllHatches` (which scans `BuiltInRegistries.BLOCK` in parallel instantiating `MachineBlock` block entities), `MultiblockScene.tick`, and `MiViewerConfig` exist in the jar.
- **Lang:** 0 keys.

## Integrations

- **Required dependency:** [modern-industrialization](modern-industrialization.md) (`ReiMachineRecipes.multiblockShapes`, `MachineBlock`, `MultiblockMachineBlockEntity`, `HatchFlags`, `MIText`).
- **Undeclared runtime dependencies:** [jei](jei.md) (`@JeiPlugin`, `ModularUIRecipeCategory`) and [ldlib](ldlib.md) (`lowdraglib2` `TrackedDummyWorld`, `Scene`, `ModularUI`).

## Needs a runtime test

- Confirm in-game JEI multiblock previews render properly for MI multiblocks (and check hatch hover tooltips) on the client.
- Watch for any mixin conflict or subtle hash-order difference caused by `Vec3iMixin`'s common `@Overwrite` of `Vec3i.hashCode()`.

## Evidence

- Jar metadata: `miviewer-1.1.5.jar` (`META-INF/neoforge.mods.toml`, `miviewer.mixins.json`, `META-INF/accesstransformer.cfg`).
- Decompiled source: `.cache/mod-reference/src/modern-industrialization-structure-viewer/main/icu/kudikan/miviewer/` (`MiViewer.java`, `MiViewerClient.java`, `MiViewerConfig.java`, `mixin/Vec3iMixin.java`, `util/PhiMix.java`, `compat/jei/ViewerJeiPlugin.java`, `compat/jei/MultiblockViewerCategory.java`, `compat/xei/MultiblockRecipe.java`, `compat/xei/MultiblockScene.java`).
