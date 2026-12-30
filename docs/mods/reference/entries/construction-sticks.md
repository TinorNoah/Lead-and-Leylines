+++
path = "mods/construction-sticks.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Construction Sticks

Construction Sticks (`constructionstick`, `ConstructionSticks-1.21.1-1.5.1.jar`, `both` sides, MIT License, authors `Mrbysco`, `ShyNieke`) adds five tiered building sticks (Wooden, Copper, Iron, Diamond, Netherite) that place up to `1,024` blocks at once, plus **5** smithing upgrade templates (**Angel**, **Battery**, **Destruction**, **Replacement**, **Unbreakable**). It registers **10** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.1,)`, `minecraft` `[1.21,1.22)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **`leylines_patches` AE2 bridge (`AppliedSticksAE2`):** When both `ae2` and `constructionstick` are loaded, `leylines_patches` registers `GridLinkables` and `AppliedSticksAE2.HandlerAE2` on `ConstructionStick.containerManager`, letting sticks linked via `AEComponents.WIRELESS_LINK_TARGET` pull blocks directly from a loaded [applied-energistics-2](applied-energistics-2.md) `IWirelessAccessPoint`.
- **Default config (`.cache/mod-reference/server-config/constructionstick-startup.toml`, no pack override):**
  - Tiers (`durability` / `limit` / `angel` / `destruction` / `batteryStorage` at `10` FE/block): Wooden `59`/`3`/`1`/`1`/`5,000`, Copper `131`/`9`/`2`/`3`/`10,000`, Iron `250`/`27`/`4`/`9`/`25,000`, Diamond `1,561`/`128`/`8`/`25`/`100,000`, Netherite `2,031`/`1,024`/`16`/`81`/`200,000`. All `upgradeable = true`.
  - `[misc]`: `MaxRange = 100`, `UndoHistory = 3`, `AngelFalling = false`, `SimilarBlocks` groups dirt/grass/podzol/mycelium/farmland/path/rooted dirt.
  - `[blockentity]`: `BEWhitelist = false`, `BEList = ["chiselsandbits", "mekanism", "waystones"]`.

## Technical behaviour

- **Smithing upgrades:** Every stick combines with any of the 5 templates via `constructionstick:smithing_upgrade`.
- **Data footprint:** `47` advancements, `37` recipes, `3` block tags, `2` item tags, `142` lang keys (`69` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Construction sticks (5) | `constructionstick:wooden_stick` | Stickiest Stick; durability `59`, limit `3`, battery `5k` FE (`crafting_shaped`, `smithing_upgrade`). |
| Construction sticks (5) | `constructionstick:copper_stick` | Durability `131`, limit `9`, battery `10k` FE (`crafting_shaped`, `smithing_upgrade`). |
| Construction sticks (5) | `constructionstick:iron_stick` | Durability `250`, limit `27`, battery `25k` FE (`crafting_shaped`, `smithing_upgrade`). |
| Construction sticks (5) | `constructionstick:diamond_stick` | Durability `1,561`, limit `128`, battery `100k` FE (`crafting_shaped`, `smithing_upgrade`). |
| Construction sticks (5) | `constructionstick:netherite_stick` | Durability `2,031`, limit `1,024`, battery `200k` FE (`crafting_shaped`, `smithing_upgrade`). |
| Upgrade templates (5) | `constructionstick:template_angel` | Enables mid-air placement (`1–16` blocks; `crafting_shaped`). |
| Upgrade templates (5) | `constructionstick:template_battery` | Enables FE battery mode (`crafting_shaped`). |
| Upgrade templates (5) | `constructionstick:template_destruction` | Enables area breaking (`1–81` blocks; `crafting_shaped`). |
| Upgrade templates (5) | `constructionstick:template_replacement` | Enables block replacement mode (`crafting_shaped`). |
| Upgrade templates (5) | `constructionstick:template_unbreakable` | Makes sticks unbreakable (`crafting_shaped`). |

## Integrations

- **Pack patch:** [leylines-patches](leylines-patches.md) adds wireless [applied-energistics-2](applied-energistics-2.md) ME pull support via `AppliedSticksAE2`.

## Needs a runtime test

- Confirm AE2 wireless-linked stick placement pulls blocks reliably on both client and server (`AppliedSticksAE2`).

## Evidence

- Jar metadata: `ConstructionSticks-1.21.1-1.5.1.jar` (`META-INF/neoforge.mods.toml`).
- Patch source: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/appliedsticks/AppliedSticksAE2.java`.
- Config defaults: `.cache/mod-reference/server-config/constructionstick-startup.toml`.
- Runtime data: `docs/mods/reference/data/construction-sticks.tsv` (10 rows).
