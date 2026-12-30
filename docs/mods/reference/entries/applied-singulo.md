+++
path = "mods/applied-singulo.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Singulo

Applied Singulo (`applied_singulo`, `Applied-Singulo-0.2.8-1.21.1N.jar`, `both` sides, All Rights Reserved, author `Genichi Maruo`) bridges [singulo](singulo.md) android autocrafting with [applied-energistics-2](applied-energistics-2.md) ME networks. It provides an **Android ME Interface** (block and cable panel), an **Android Status Emitter**, and an **Android Order Monitor** so AE2 can request Singulo Recipe Rack recipes using privately escrowed materials, returning completed outputs back to the ME network. It registers **5** runtime items (`1` empty-obtain row: `applied_singulo:android_recipe_pattern`, an internal virtual pattern item excluded from the creative tab).

Required dependencies: `neoforge` `[21.1.256,)`, `minecraft` `[1.21.1]`, `singulo` `[0.30.0,0.31.0)`, `ae2` `[19.2.19,20.0.0)`. Note `docs/mods/rules.md:55` lists Applied Singulo as `allowModDistribution = false` (CurseForge/Modrinth redistribution restriction). Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Distribution note:** Listed in `docs/mods/rules.md:55` as `allowModDistribution = false` (jar is sourced from `.cache/mod-files/Applied-Singulo-0.2.8-1.21.1N.jar` in local cache).
- **No mixins or configs:** Zero mixin configs and zero config files in the jar.

## Technical behaviour

- **Order escrow & Work Console linking (`AndroidInterfaceLogic`, `AndroidOrderQueue`, `OrphanedEscrows`, `SinguloLinks`):**
  - Right-click the Android ME Interface with a Singulo Work Location Card pointing to an owned Work Console to link it.
  - Shares both single-step and whole-chain Recipe Rack recipes with AE2 autocrafting; batches ingredients from AE2 into private escrow before dispatching android orders, and holds finished products safely if the ME network is full or offline.
  - Includes keep-in-stock slots (requiring an AE2 crafting CPU) and a Shift-click **Cancel all** control returning materials to ME.
- **Virtual pattern item (`ModContent.ANDROID_RECIPE_PATTERN`):** Registered with `stacksTo(1)` and intentionally omitted from the creative tab (`TAB`), acting as the backing item for `AndroidRecipePattern`.
- **Commands (`AndroidOrderCommands`):** Registers `/appliedsingulo` subcommands: `submit <console> <request> <batches>` (`1..4096`), `status <console> <request>`, `cancel <console> <request>`, `acknowledge <console> <request>`, `snapshot <console>`, and `interface <interface> status|cancel`.
- **Tags:** `#minecraft:mineable/pickaxe` includes `applied_singulo:android_me_interface`.
- **Lang:** 73 keys (8 tooltip/description/message keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| AE2 / Singulo interface (2) | `applied_singulo:android_me_interface` | Full-block Android ME Interface; exposes Singulo Recipe Rack recipes to AE2 (`crafting_shaped`, `crafting_shapeless`, mined). |
| AE2 / Singulo interface (2) | `applied_singulo:android_me_interface_panel` | Cable-bus panel form of `android_me_interface` (convertible back and forth via shapeless recipes). |
| AE2 cable parts (2) | `applied_singulo:android_order_monitor` | AE2 part showing crafting/batching order counts (`crafting_shapeless`). |
| AE2 cable parts (2) | `applied_singulo:android_status_emitter` | AE2 redstone level emitter for android order states (busy/idle/stuck; `crafting_shapeless`). |
| Internal pattern item (1) | `applied_singulo:android_recipe_pattern` | Virtual backing item for `AndroidRecipePattern` (`stacksTo(1)`, omitted from creative tab; no recipe/loot). |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md) and [singulo](singulo.md).

## Needs a runtime test

- Confirm `singulo` Work Console linking, escrow batching, and AE2 autocrafting completion/cancellation work cleanly with the pinned `singulo` `0.30.x` and `ae2` `19.2.x` builds.

## Evidence

- Jar metadata & data: `Applied-Singulo-0.2.8-1.21.1N.jar` (`META-INF/neoforge.mods.toml`, `data/applied_singulo/recipe/`, `data/applied_singulo/loot_table/`, `data/minecraft/tags/block/mineable/pickaxe.json`).
- Decompiled source: `.cache/mod-reference/src/applied-singulo/main/io/github/genichimaruo/appliedsingulo/` (`registry/ModContent.java`, `integration/AndroidOrderCommands.java`).
- Runtime data: `docs/mods/reference/data/applied-singulo.tsv` (5 rows).
