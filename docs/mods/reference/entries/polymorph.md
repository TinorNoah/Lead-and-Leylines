+++
path = "mods/polymorph.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Polymorph

Polymorph (`polymorph`, `polymorph-neoforge-1.2.0+1.21.1.jar`, `both` sides, LGPL-3.0-or-later, author `Illusive Soulworks`) adds a result selector to crafting, smithing, and smelting GUIs when multiple recipes conflict (`0` TSV rows, `0` configs, `3` lang keys).

## In this pack

- **Build:** `polymorph-neoforge-1.2.0+1.21.1.jar` (`sha1:fa6c5fa8a21229c85d564b47c73df7160b3bd4df`, CurseForge `388800` / file `8849478`, `side = "both"`, `pack/mods/polymorph.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.67,)`) and `minecraft` (`[1.21, 1.22)`). Optional: `jei` (`[19.52.0.421,)`).
- **Mixins (`3` configs — `18` common, `1` client, `0` server):**
  - `polymorph.mixins.json`: `15` common (`AccessorAbstractFurnaceBlockEntity`, `AccessorCrafterMenu`, `AccessorCraftingMenu`, `AccessorInventoryMenu`, `AccessorSmithingTransformRecipe`, `AccessorSmithingTrimRecipe`, `MixinCrafterMenu`, `MixinCraftingMenu`, `MixinLevelChunk`, `MixinPolymorphApi`, `MixinPolymorphWidgets`, `MixinRecipeCache`, `MixinRecipeManager`, `MixinServerLevel`, `MixinSmithingMenu`) + `1` client (`AccessorSmithingScreen`).
  - `polymorph-compatibility.mixins.json`: `1` common (`emi.MixinEmiRecipeFiller`).
  - `polymorph-compatibility.neoforge.mixins.json`: `2` common (`fastbench.MixinFastBenchUtil`, `roughlyenoughitems.MixinInternalWidgets`).
- **Pack overrides / configs:** None.

## Technical behaviour

- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 10`.
- **Undeclared compat mixin:** Targets `fastbench` (`dev.shadowsoffire.fastbench.net.RecipePayload`, noted in `docs/mods/datapack-consolidation.md:278–279`).

## Integrations

- **Optional declared:** `jei` (`[19.52.0.421,)`, satisfied by installed `19.57` per `docs/mods/utility.md:20,77`).
- **Consumers / compat mixins:** Hard-required by `ars_polymorphia` (`docs/mods/datapack-consolidation.md:281–282`); optional mixin targets for `fastbench`, `emi`, and `roughlyenoughitems`.

## Evidence

- `pack/mods/polymorph.pw.toml` (`polymorph-neoforge-1.2.0+1.21.1.jar`, sha1 `fa6c5fa8a21229c85d564b47c73df7160b3bd4df`, CurseForge `388800` / `8849478`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin config lists from dossier.
