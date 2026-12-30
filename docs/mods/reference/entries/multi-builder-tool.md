+++
path = "mods/multi-builder-tool.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Multi Builder Tool

Multi Builder Tool (`mbtool`, `MultiBuilderTool-1.21.1-1.1.33.jar`, `both` sides, MIT, author `igentuman`) adds an FE-powered tool that builds entire multiblocks in one click using **90** bundled `mbtool_structures`, with optional [applied-energistics-2](applied-energistics-2.md) wireless crafting/pull integration and FTB Quests preview hooks. It registers **2** runtime items (**1** empty-obtain internal item: `mbtool:structure_request`).

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.1,)`. Optional dependencies: `ftbquests` `[2101.1.36,)`, `ftblibrary` `[2101.1.37,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/content.md:93` still lists `1.1.29` while the installed jar is `1.1.33`.
- **Default config (`.cache/mod-reference/server-config/mbtool-common.toml`, no pack override):**
  - `["Energy Settings"]`: `maxEnergy = 10,000,000` FE, `energyTransferRate = 100,000` FE/t, `energyPerBlock = 100` FE.
  - `["Integration Settings"]`: `ae2Integration = true`.
  - `["Block Replacement Settings"]`: `blockEquivalencySets` defaults to Mekanism mechanical pipes (`basic`/`advanced`/`elite`/`ultimate`).

## Technical behaviour

- **Mixins (`mbtool.mixins.json`, 3 common + 4 client):**
  - AE2 crafting CPU hooks (`require = 0`): `CraftingCPUClusterMixin` (`CraftingCPUCluster.submitJob`, prevents duplicate structure requests via `StructureCraftingManager`) and `CraftingCpuLogicMixin` (`CraftingCpuLogic.finishJob`, tracks completion via `CraftingJobTracker`).
  - FTB Quests previews: common `ftbquests.PreviewIconMixin` + client `DescriptionEditorMixin`, `QuestPreviewMixin`, `ChapterPreviewMenuMixin`, `ChapterPreviewConfigMixin`.
- **Data footprint:** `90` bundled `mbtool_structures`, `2` recipes, `226` lang keys (`68` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Builder tool (1) | `mbtool:mbtool` | `10M` FE buffer, `100` FE/block, builds multiblocks in one click (`crafting_shaped`). |
| Internal request item (1) | `mbtool:structure_request` | Structure Materials virtual request item for AE2 crafting integration (no recipe/loot). |

## Integrations

- **AE2 crafting overlap:** Shares `CraftingCPUCluster` / `CraftingCpuLogic` mixin targets with [raishxcore](raishxcore.md), [applied-enhancements](applied-enhancements.md), [crazyae](crazyae.md), and [not-enough-patterns](not-enough-patterns.md).
- **Optional dependencies (installed):** FTB Quests / FTB Library previews.

## Needs a runtime test

- Confirm `mbtool`'s `CraftingCPUClusterMixin` / `CraftingCpuLogicMixin` (`require = 0`) cooperate cleanly with [raishxcore](raishxcore.md), [applied-enhancements](applied-enhancements.md), [crazyae](crazyae.md), and [not-enough-patterns](not-enough-patterns.md) when submitting and finishing AE2 crafting jobs.

## Evidence

- Jar metadata: `MultiBuilderTool-1.21.1-1.1.33.jar` (`META-INF/neoforge.mods.toml`, `mbtool.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/multi-builder-tool/main/igentuman/mbtool/mixin/` (`CraftingCPUClusterMixin.java`, `CraftingCpuLogicMixin.java`).
- Config defaults: `.cache/mod-reference/server-config/mbtool-common.toml`.
- Runtime data: `docs/mods/reference/data/multi-builder-tool.tsv` (2 rows).
