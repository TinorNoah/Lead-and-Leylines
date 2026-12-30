+++
path = "mods/ae2-crafting-tree.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data"]
checked = 2026-12-29
gaps = []
+++

# AE2: Crafting Tree

AE2: Crafting Tree (`ae2ct`, `ae2ct-1.21.1-1.1.1.jar`, `both` sides) adds a visual crafting-plan tree view inside AE2's craft confirmation screen. It registers no items, blocks, or entities (`0` TSV rows; `19` lang keys).

Required dependency: `ae2`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or server configs:** Client-side layout/display options live in `ae2ct-client.toml` (not committed in `pack/`).

### Problems found

- **Client screen mixin placed in `mixins` (common) array:** `ae2ct.mixins.json` registers `Ae2CraftConfirmScreen` (targeting `appeng.client.gui.me.crafting.CraftConfirmScreen`) under `mixins` instead of `client` (only safe because dedicated servers do not class-load `CraftConfirmScreen`).
- **Placeholder URLs:** `META-INF/neoforge.mods.toml` retains template `example.invalid` URLs.

## Technical behaviour

- **Mixins (`ae2ct.mixins.json`):** `2` in `mixins` (`0` in `client`):
  - `AE2CraftingPlanSummary` — injects into `CraftingPlanSummary.{fromJob,write,read}` to build and serialize the `RecipeHelper` tree payload from `CraftingPlan` (requiring the mod on both client and server).
  - `Ae2CraftConfirmScreen` — injects into `CraftConfirmScreen.<init>` to add a toolbar button (`Icon.CRAFT_HAMMER`, `ToolTipText.ShowTree`) switching to `CraftingTreeScreen`.
- **Lang:** 19 keys.

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).

## Needs a runtime test

- Confirm large autocrafting plans serialize cleanly without hitting packet limits in multiplayer.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/ae2-crafting-tree/main/com/neuvillette/ae2ct/mixin/`: `{AE2CraftingPlanSummary,Ae2CraftConfirmScreen}.java`.
- Jar metadata: `ae2ct-1.21.1-1.1.1.jar` (`ae2ct.mixins.json`).
