+++
path = "mods/raishxcore.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data", "config"]
checked = 2026-12-29
gaps = []
+++

# RaishxCore

RaishxCore (`raishxcore`, `raishxcore-0.2.3.jar`, `both` sides, LGPL-3.0-or-later, author `Raishxn`) is the shared library required by [ufo-future](ufo-future.md). It provides AE2-oriented multiblock foundations, exact high-scale amounts, shared crafting CPU pools, GUI widgets, and **its own global AE2 crafting planner replacement** (enabled by default). It registers `0` gameplay items/blocks.

Required dependencies: `neoforge` `[21.1.216,)`, `minecraft` `[1.21.1]`, `ae2` `[19.2.17,20)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Global planner replacement (`.cache/mod-reference/server-config/raishxcore/core.toml`, all defaults):**
  - **`planner.enabled = true`** — replaces AE2's built-in crafting planner globally on every ME grid (with circuit-breaker fallback to AE2 after `3` consecutive failures for `10,000` ms).
  - `[planner]`: `workers = 2`, `queueCapacity = 32`, `timeoutMillis = 2000`, `exactSearchChoiceLimit = 8`, `maxOperations = 10000000`, `maxDepth = 100000`, `checkpointInterval = 128`, `maxInFlightPerGrid = 4`.
  - `[planner.snapshot]`: `timeoutMillis = 50`, `maxEdges = 100000`, `maxKeys = 25000`, `maxEstimatedBytes = 67108864`, `cacheEntries = 16`, `cacheBytes = 134217728`, `sliceMillis = 2`, `sliceEdges = 512`, `tickBudgetMillis = 4`, `maxPendingCaptures = 8`.
  - `[planner.circuitBreaker]`: `failureThreshold = 3`, `cooldownMillis = 10000`.
  - `[planner.missingWeights]`: `multiplier = 1`, `overrides = []`.
- **Multi-mod planner overlap:** Four mods in this pack hook AE2's `CraftingService` / crafting planner / `CraftConfirmScreen`: `raishxcore` (global default planner), [applied-enhancements](applied-enhancements.md) (AELIS on Omni Computation Core grids + `83` mixins), [crazyae](crazyae.md) (`10` crafting/CPU mixins), and [not-enough-patterns](not-enough-patterns.md) (`CraftingCpuLogicMixin`, `PathingServiceMixin`).

## Technical behaviour

- **Mixins (`raishxcore.mixins.json`):** `4` common + `1` client (`0` server):
  - `CoreCraftingPlannerServiceMixin` (`CraftingService`) — intercepts crafting calculations to route them through `PlannerGridService` / `Ae2PlannerBridge` when `planner.enabled = true`.
  - `SharedCraftingCpuServiceMixin` (`CraftingService`) — adds `SharedCraftingCpuPool` / `SharedCraftingCpuPoolProvider` support.
  - `CraftingPatternRevisionMixin` (`NetworkCraftingProviders`) — increments a monotonic `patternRevision` counter on `setLastModifiedOnTick` for snapshot cache invalidation.
  - `CoreCraftConfirmMenuMixin` (`CraftConfirmMenu`) — tracks and syncs `PlanningOrigin` (`@GuiSync(127)`).
  - `client.CoreCraftConfirmScreenMixin` (`CraftConfirmScreen`) — prepends the `gui.raishxcore.craft_confirm.raishx_planner` badge when a plan came from RaishxCore.
- **Lang:** 2 keys (`1` tooltip/description/message/advancement key).

## Integrations

- **Required by:** [ufo-future](ufo-future.md).
- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Potential mixin/planner overlap:** [applied-enhancements](applied-enhancements.md), [crazyae](crazyae.md), [not-enough-patterns](not-enough-patterns.md).

## Needs a runtime test

- Verify autocrafting plan calculation, Craft Confirm UI badges, and circuit-breaker behavior with `raishxcore`, [applied-enhancements](applied-enhancements.md) (AELIS), [crazyae](crazyae.md), and [not-enough-patterns](not-enough-patterns.md) all active together.

## Evidence

- Jar metadata: `raishxcore-0.2.3.jar` (`META-INF/neoforge.mods.toml`, `raishxcore.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/raishxcore/main/com/raishxn/ufocore/mixin/` (all 5 mixins).
- Config: `.cache/mod-reference/server-config/raishxcore/core.toml`.
