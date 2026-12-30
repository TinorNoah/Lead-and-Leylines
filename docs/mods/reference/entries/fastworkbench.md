+++
path = "mods/fastworkbench.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# FastWorkbench

FastWorkbench (`fastbench`, `FastWorkbench-1.21.1-9.1.3.jar`, `both` sides, `MIT License`, author `Shadows_of_Fire`) caches crafting results and pools grid updates on crafting tables, player inventory crafting, and backpack menus (`0` TSV rows, `0` data files, `2` asset files, `14` decompiled Java files).

## In this pack

- **Build:** `FastWorkbench-1.21.1-9.1.3.jar` (`sha1:7343b63ded70c0546811c768118d16d3a86418ee`, CurseForge `288885` / file `6751534`, `side = "both"`, `pack/mods/fastworkbench.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "fastbench"`, `version = "9.1.3"`, `displayName = "Fast Workbench"`, `13`-line access transformer.
- **Dependencies:** Requires `minecraft` `[1.21.1,)`, `neoforge` `[21.1.187,)`, and `placebo` `[9.9.0,)` (`ordering = "AFTER"`).
- **Mixins (`fastbench.mixins.json`, `required: true`):** `4` common (`AbstractContainerMenuInvoker`, `MixinBackpackMenu`, `MixinCraftingMenu`, `MixinInventoryMenu`) + `1` client (`client.MixinCraftingScreen`) = `5` mixins (`0` server).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/fastbench.cfg`):** Runs Placebo defaults: `Remove Recipe Book Button = true`, `Disable tooltip on crafting table = false`, `Grid Update Interval = 1` tick.

## Technical behaviour

- Caches the last matched crafting recipe and squashes duplicate pooled crafting-grid updates occurring within `Grid Update Interval` (`1` tick).
- Removes the vanilla recipe-book button in crafting menus (`Remove Recipe Book Button = true`).

## Integrations

- **Polymorph:** `docs/mods/datapack-consolidation.md:279` records that `dev.shadowsoffire.fastbench.net.RecipePayload` must not be repackaged because Polymorph integrates against that payload class.
- **Visual Workbench / Placebo:** Coexists with Visual Workbench; requires Placebo (`docs/mods/performance.md:25,28`).

## Evidence

- `pack/mods/fastworkbench.pw.toml` (`FastWorkbench-1.21.1-9.1.3.jar`, sha1 `7343b63ded70c0546811c768118d16d3a86418ee`, CurseForge `288885` / `6751534`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `fastbench.mixins.json`, and runtime `.cache/mod-reference/server-config/fastbench.cfg`.
- Pack notes in `docs/mods/performance.md:25` and `docs/mods/datapack-consolidation.md:279`.
