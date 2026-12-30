+++
path = "mods/spectrumjei.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# SpectrumJEI

Client-only [JEI](jei.md) integration addon for [Spectrum](spectrum.md). It registers 23 advancement-gated Spectrum recipe categories, a gated vanilla crafting extension, item subtype interpreters, pedestal/tablet/machine recipe transfer handlers, catalysts, clickable screen areas, and ghost-ingredient filter targets, and bundles `fractaljei` and `jeidrawables` via JarJar.

Registers no blocks, items, entities, recipes, or config files (`0` TSV IDs, `0` lang keys).

## In this pack

- Installed on `client` side alongside [Spectrum](spectrum.md) (`spectrum-1.13.1-1.21.1-neo.jar`) and [JEI](jei.md) (`jei-1.21.1-neoforge-19.76.1.484.jar`).
- Neither `rei_plugin_compatibilities` nor `emi` is installed, so `SpectrumJEI.checkDisabled()` returns `false` and the full plugin registers.
- `spectrum-startup.toml` keeps `vanilla_recipe_crafting_time_ticks = 40` (`> 0`), so `SpectrumConfig.CONFIG.canPedestalCraftVanillaRecipes()` is `true`; SpectrumJEI therefore adds pedestals as vanilla `CRAFTING` catalysts and includes vanilla `CRAFTING` in the pedestal recipe click area.
- No files in `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `spectrumjei`.
- Stale doc reference: `docs/mods/utility.md:31` still lists `SpectrumJEI-21.1.11.1+neoforge.jar` (the pack ships `SpectrumJEI-21.1.12.1-neoforge.jar`).

## Technical behaviour

- **JEI plugin (`thelm.spectrumjei.SpectrumJEI`, UID `spectrumjei:spectrum`):**
  - **23 recipe categories** (all inherit `AbstractUnlockableRecipeCategory`, gating visibility via [Revelationary](revelationary.md)'s `AdvancementHelper.hasAdvancementClient`; locked or secret recipes register their inputs/outputs as invisible ingredients and render locked/secret/hint text):
    - Pedestal tiers (`4`): `spectrum:pedestal_basic`, `spectrum:pedestal_simple`, `spectrum:pedestal_advanced`, `spectrum:pedestal_complex`.
    - Core crafting/magic (`4`): `spectrum:anvil_crushing`, `spectrum:fusion_shrine`, `spectrum:enchanter`, `spectrum:enchantment_upgrade`.
    - Potion Workshop (`3`): `spectrum:potion_workshop_brewing`, `spectrum:potion_workshop_crafting`, `spectrum:potion_workshop_reacting` (`DescriptiveGatedRecipeCategory`).
    - Fluid conversions (`3`): `spectrum:liquid_crystal_converting`, `spectrum:midnight_solution_converting`, `spectrum:dragonrot_converting`.
    - Other machines/processes (`6`): `spectrum:spirit_instiller`, `spectrum:ink_converting`, `spectrum:crystallarieum`, `spectrum:cinderhearth`, `spectrum:titration_barrel`, `spectrum:primordial_fire_burning`.
    - World/block conversions (`3`): `spectrum:natures_staff` (gated on `UNLOCK_NATURES_STAFF`), `spectrum:heating` and `spectrum:freezing` (chance-based, gated on `UNLOCK_IDOLS`).
  - **Gated vanilla crafting:** Registers `GatedCraftingRecipeCategoryExtension` for `GatedCraftingRecipe` on JEI's vanilla `CRAFTING` category. Client mixin `CraftingRecipeCategoryMixin` (`require = 0`) cancels `CraftingRecipeCategory.createRecipeExtras` at `addRecipeArrowWidget` when a gated recipe is not visible so the crafting arrow does not overlap the locked/secret text.
  - **Item subtype interpreters:**
    - `ExperienceStorageItemSubtypeInterpreter`: `spectrum:knowledge_gem` (keyed by max capacity and full state).
    - `UnstableItemSubtypeInterpreter`: `spectrum:midnight_aberration` (keyed by `SpectrumDataComponentTypes.STABLE`).
    - `MemoryItemSubtypeInterpreter`: `spectrum:memory` (keyed by `DataComponents.ENTITY_DATA` tag `id`).
    - `InkStorageItemSubtypeInterpreter`: `ink_flask`, `ink_assortment`, `pigment_palette`, `artists_palette`, `shieldgrasp_amulet`, `heartsingers_reward`, `gloves_of_dawns_grasp`, `ring_of_pursuit`, `ring_of_denser_steps`, `ring_of_aerial_grace`, `laurels_of_serenity` (keyed by list of stored `InkColor`s with amount `> 0`).
  - **Recipe transfer handlers:**
    - `PedestalRecipeTransferHandler` for the 4 pedestal tiers (checks `GatedRecipeTransferInfo` visibility and pedestal tier ≥ recipe tier) plus vanilla `CRAFTING` transfer on `PedestalScreenHandler` (recipe slots `0..8`, inventory `16..51`).
    - `CraftingTabletRecipeTransferHandler` for the 4 pedestal tiers (defaults empty tablet tier to `BASIC`) plus vanilla `CRAFTING` transfer on `CraftingTabletScreenHandler` (recipe slots `0..8`, inventory `15..50`).
    - `GatedRecipeTransferInfo` for `PotionWorkshopScreenHandler` (`POTION_WORKSHOP_BREWING`, `POTION_WORKSHOP_CRAFTING`, slots `0..8`, inv `21..56`) and `CinderhearthScreenHandler` (`CINDERHEARTH`, slot `2`, inv `11..46`), plus vanilla `BLASTING` transfer on `CinderhearthScreenHandler`.
  - **Catalysts:** Registers workstations/items for all 23 categories, including `FABRICATION_CHEST` and `CRAFTING_TABLET` for vanilla `CRAFTING`, vanilla `ANVIL` + `BEDROCK_ANVIL` + `STRATINE_FLOATBLOCK`/`PALTAERIA_FLOATBLOCK` for `ANVIL_CRUSHING`, `FUSION_SHRINE_BASALT`/`FUSION_SHRINE_CALCITE` for `FUSION_SHRINE`, `COLOR_PICKER` for `INK_CONVERTING`, `BLAZE_IDOL` for `HEATING`, `POLAR_BEAR_IDOL` for `FREEZING`, `DOOMBLOOM_SEED`/`PRIMORDIAL_LIGHTER`/`INCANDESCENT_AMALGAM`/`PIPE_BOMB` for `PRIMORDIAL_FIRE_BURNING`, and the three fluid buckets for fluid conversions. Pedestals are also registered as vanilla `CRAFTING` catalysts when `canPedestalCraftVanillaRecipes()` is true.
  - **GUI handlers:**
    - `PedestalRecipeClickAreaHandler` and `CraftingTabletRecipeClickAreaHandler` (click area `89, 37, 22, 16`).
    - Static recipe click areas on `PotionWorkshopScreen` (`28, 41, 12, 42`) and `CinderhearthScreen` (`35, 31, 22, 16`).
    - `OverlayHidingExtraAreaHandler` on `QuickNavigationGridScreen` (covers full screen to suppress the JEI overlay).
    - `ShadowSlotGhostIngredientHandler` on `BlackHoleChestScreen` and `FilteringScreen` (accepts dragged JEI `ItemStack`s into `ShadowSlot` `FilterInventory` slots).
  - **Self-disable guard:** `checkDisabled()` logs a warning and skips all registration if `rei_plugin_compatibilities` or `emi` is loaded.
- **Bundled JarJar mods (`META-INF/jarjar/metadata.json`):**
  - `fractaljei` (`FractalJEI-NeoForge-2.0.3.jar`, v`2.0.3`, MIT, `javafml`): Client mixin `ItemStackListFactoryMixin` wraps `CreativeModeTab.buildContents` and `getDisplayItems` inside JEI's `ItemStackListFactory` so child sub-tabs of Fractal `ICreativeTabParent` tabs are included in the JEI ingredient list (catching per-subgroup errors and logging missing subgroups). Requires `jei` and `fractal` (`1.8.2+1.21.1-neoforge`, bundled inside `spectrum-1.13.1-1.21.1-neo.jar`).
  - `jeidrawables` (`JEIDrawables-NeoForge-21.1.7.jar`, v`21.1.7`, MIT, `lowcodefml`): Registers JEI plugin `jeidrawables:plugin`, providing reusable animated/layered/scaled drawables and a liquid-fraction tooltip callback. Client mixins: `AbstractContainerScreenAccessor`, `ScreenAccessor`.
- **Localization:** Ships no lang file (`assets/` absent); reuses Spectrum's `container.spectrum.rei.*`, `block.spectrum.*`, `multiblock.spectrum.*`, and `item.spectrum.*` keys.

## Integrations

- **Required dependencies:** [JEI](jei.md) (`[19.54,)`), [Spectrum](spectrum.md) (`[1.12.3,)`), and bundled `jeidrawables`.
- **Uses:** [Revelationary](revelationary.md) (`AdvancementHelper.hasAdvancementClient` for recipe visibility/transfer gating).
- **Bundled sub-mods:** `fractaljei` (`2.0.3`, pairs with Spectrum's bundled `Fractal` `1.8.2+1.21.1-neoforge`) and `jeidrawables` (`21.1.7`).
- **Discouraged/self-disabled with:** `rei_plugin_compatibilities` and `emi` (neither is installed in this pack).

## Needs a runtime test

- Dedicated-server smoke tests never load `spectrumjei` (`side = "client"`), `CraftingRecipeCategoryMixin`, `fractaljei`'s `ItemStackListFactoryMixin`, or `jeidrawables`' accessors.
- Verify in-client that locked/secret Spectrum recipes render text without overlapping arrows, that `QuickNavigationGridScreen` hides the JEI overlay cleanly, that ghost-ingredient dragging works in `BlackHoleChestScreen`/`FilteringScreen`, and that Fractal sub-tab items from Spectrum appear in the JEI list without errors.

## Evidence

- Packwiz entry: `pack/mods/spectrumjei.pw.toml` (`SpectrumJEI-21.1.12.1-neoforge.jar`, side `client`, `sha1:465e3c069492f97a27f26fc04f64238ff5f457cc`, CurseForge project `1258607` / file `10067779`).
- Archive verified on disk (156,909 bytes, 61 zip entries, SHA-1 confirmed): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/jarjar/metadata.json`, `spectrumjei.mixins.json`, `pack.mcmeta`, and nested jars `FractalJEI-NeoForge-2.0.3.jar` and `JEIDrawables-NeoForge-21.1.7.jar` (each inspected for `META-INF/neoforge.mods.toml` and mixin configs). No `META-INF/accesstransformer.cfg` or `assets/`.
- Decompiled source inspected under `.cache/mod-reference/src/spectrumjei/` (`main`: `SpectrumJEI.java`, `CraftingRecipeCategoryMixin.java`, `AbstractGatedRecipeCategory.java`, `AbstractUnlockableRecipeCategory.java`, `GatedCraftingRecipeCategoryExtension.java`, `BlockConversionRecipeCategory.java`, `BlockConversionWithChanceRecipeCategory.java`, `DescriptiveGatedRecipeCategory.java`, `PedestalRecipeCategory.java`, all 3 transfer handlers, all 4 subtype interpreters, all 4 GUI handlers; `nested-FractalJEI-NeoForge-2.0.3`: `ItemStackListFactoryMixin.java`; `nested-JEIDrawables-NeoForge-21.1.7`: `JEIDrawables.java`).
- Cross-checked `pack/mods/spectrum.pw.toml`, `pack/mods/jei.pw.toml`, Spectrum's `META-INF/jarjar/metadata.json` (`Fractal` `1.8.2+1.21.1-neoforge`), `.cache/mod-reference/server-config/spectrum-startup.toml:50-52`, `SpectrumConfig.java`, and `docs/mods/utility.md:31`.
