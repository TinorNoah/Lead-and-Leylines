+++
path = "mods/client-tweaks.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Client Tweaks

Client Tweaks (`clienttweaks`, `clienttweaks-neoforge-1.21.1-21.1.16.jar`, `client` side, All Rights Reserved, author `BlayTheNinth`) provides optional client quality-of-life toggles covering mobility, recipe book, UI sliders, rendering, creative mode, mining safety, offhand torches, building hitboxes, and block interactions. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `clienttweaks-neoforge-1.21.1-21.1.16.jar` (`side = "client"`, `pack/mods/client-tweaks.pw.toml`).
- **Existing docs:** Matches `docs/mods/performance.md:75` (`21.1.16`, `client`, fixed from `"both"`).
- **Stale doc note:** `docs/mods/utility.md:102` still lists `clienttweaks-neoforge-1.21.1-21.1.15.jar`, side `both`, and "Required on the server".
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives on the client at `config/clienttweaks-common.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21-beta,)`, `minecraft` `[1.21,)`, `balm` `[21.0.47,)` ([balm](balm.md)), all declared `side = "BOTH"` upstream. Sets `displayTest = "NONE"`. No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_17`, `defaultRequire = 1`):**
  - `clienttweaks.mixins.json`: `0` common, `0` server, `12` client (`BlockStateBaseMixin`, `CreativeModeInventoryScreenMixin`, `RecipeBookComponentMixin`, `AxeItemAccessor`, `ShovelItemMixin`, `MultiPlayerGameModeMixin`, `CreativeModeInventoryScreenAccessor`, `ItemInHandRendererAccessor`, `LivingEntityMixin`, `LocalPlayerMixin`, `LivingEntityAccessor`, `RecipeBookComponentAccessor`).
  - `clienttweaks.neoforge.mixins.json`: empty (`0` mixins).
- **Runtime config defaults (`clienttweaks-common.toml`):**
  - **Enabled by default (`true`):** `clearRecipeBookOnRightClick`, `navigateToGhostIngredients`, `retainRecipeBookSearch`, `masterVolumeSlider`, `musicVolumeSlider`, `hideShieldUnlessHoldingWeapon`, `creativeBreakingSupport`, `clearCreativeMenuSearchOnRightClick`, `retainCreativeMenuSearch`, `noOffhandTorchWithBlock`, `noOffhandTorchWithFood`, `paneBuildingSupport`, `chainBuildingSupport`, `disablePavingWithBlockInOffhand`, `noOffhandFireworksWithElytra`.
  - **Disabled by default (`false`):** `autoClimbLadder`, `disableStepAssist`, `reactiveSprintKey`, `noRecipeBookShifting`, `disableDoubleClickStacking`, `hideShieldUnlessBlocking`, `hideOffhandItem`, `hideEmptyMainHand`, `hideHands`, `hideOwnParticleEffects`, `doNotUseLastMending`, `preventAccidentalMining`, `doNotUseLastTorch`, `noOffhandTorchAtAll`, `noOffhandTorchWithEmptyHand`, `offhandTorchWithToolOnly`, `disableLogStripping`, `logStrippingRequiresShift`, `noOffhandUseWithFood`, `berryPlacementRequiresShift`.
  - **Default compat lists (`[customization]`):** `foodItems = ["supplementaries:lunch_basket"]`, `fragileBlocks` (amethyst buds, `budding_amethyst`, `suspicious_sand`, `suspicious_gravel`), `torchItems` (`minecraft:torch`, `soul_torch`, `tconstruct:stone_torch`), `torchTools` (vanilla pickaxes + `tconstruct:pickaxe`/`hammer`), `shieldWeapons` (`tetra:modular_sword`), and `paneBuildingSupportBlocks` (Oreganized crystal glass panes and lead bars).

## Integrations

- **Required dependency:** [balm](balm.md).
- **Item compat defaults:** References `supplementaries:lunch_basket` ([supplementaries](supplementaries.md)) in `foodItems`.

## Evidence

- `pack/mods/client-tweaks.pw.toml` (`clienttweaks-neoforge-1.21.1-21.1.16.jar`, sha1 `3205a1cad0acdb528ed58fe7db4840de5fb0cdb3`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `clienttweaks.mixins.json`, `clienttweaks.neoforge.mixins.json`.
- Client runtime config `clienttweaks-common.toml`.
- `docs/mods/performance.md:75`, `docs/mods/utility.md:102`.
