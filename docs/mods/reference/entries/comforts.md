+++
path = "mods/comforts.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Comforts

Comforts (`comforts`, `comforts-neoforge-9.0.5+1.21.1.jar`, `both` sides, LGPL-3.0-or-later, author `Illusive Soulworks`) adds `16` colored sleeping bags and `16` colored hammocks (plus rope and nail) that skip night or day without resetting spawn (`33` `item` TSV rows, `0` empty-obtain; `83` lang keys).

## In this pack

- **Build:** `comforts-neoforge-9.0.5+1.21.1.jar` (`sha1:21d6bee3821d62fe3356c51fb1d697871a3087ff`, CurseForge `276951` / file `7515858`, `side = "both"`, `pack/mods/comforts.pw.toml`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `META-INF/jarjar/spectrelib-neoforge-0.17.2+1.21.jar` (`spectrelib` `0.17.2+1.21`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.143,)`) and `minecraft` (`[1.21, 1.22)`).
- **Mixins (`comforts.mixins.json`, `3` common, `0` client, `0` server):** `AccessorPlayer`, `MixinServerSleepStatus`, `MixinSleepStatus`.
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `comforts-common.toml`: `enableHammockRecipes = true`, `enableSleepingBagRecipes = true`.
  - `comforts-server.toml`: `autoUse = true`, `restrictSleeping = false`, `restMultiplier = 2.0`, `hammockUse = "DAY"`, `sleepingBagUse = "NIGHT"`, `daySleepingPercentage = -1`, `dayWakeTimeOffset = 0`, `nightWakeTimeOffset = 0`, `hammocksStopPhantoms = true`, `sleepingBagsStopPhantoms = true`, `sleepingBagBreakChance = 0`, `sleepingBagBreakChanceLuckMultiplier = 0.0`, `sleepingBagEffects = []`.

## Items and gear

All `33` items are crafted (`crafting_shaped` / `crafting_shapeless`) and recovered when mined.

| Name | ID | Notes |
| --- | --- | --- |
| Rope and Nail | `comforts:rope_and_nail` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Black Hammock Cloth | `comforts:hammock_black` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Blue Hammock Cloth | `comforts:hammock_blue` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Brown Hammock Cloth | `comforts:hammock_brown` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Cyan Hammock Cloth | `comforts:hammock_cyan` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Gray Hammock Cloth | `comforts:hammock_gray` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Green Hammock Cloth | `comforts:hammock_green` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Light Blue Hammock Cloth | `comforts:hammock_light_blue` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Light Gray Hammock Cloth | `comforts:hammock_light_gray` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Lime Hammock Cloth | `comforts:hammock_lime` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Magenta Hammock Cloth | `comforts:hammock_magenta` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Orange Hammock Cloth | `comforts:hammock_orange` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Pink Hammock Cloth | `comforts:hammock_pink` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Purple Hammock Cloth | `comforts:hammock_purple` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Red Hammock Cloth | `comforts:hammock_red` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| White Hammock Cloth | `comforts:hammock_white` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Yellow Hammock Cloth | `comforts:hammock_yellow` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Black Sleeping Bag | `comforts:sleeping_bag_black` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Blue Sleeping Bag | `comforts:sleeping_bag_blue` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Brown Sleeping Bag | `comforts:sleeping_bag_brown` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Cyan Sleeping Bag | `comforts:sleeping_bag_cyan` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Gray Sleeping Bag | `comforts:sleeping_bag_gray` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Green Sleeping Bag | `comforts:sleeping_bag_green` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Light Blue Sleeping Bag | `comforts:sleeping_bag_light_blue` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Light Gray Sleeping Bag | `comforts:sleeping_bag_light_gray` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Lime Sleeping Bag | `comforts:sleeping_bag_lime` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Magenta Sleeping Bag | `comforts:sleeping_bag_magenta` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Orange Sleeping Bag | `comforts:sleeping_bag_orange` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Pink Sleeping Bag | `comforts:sleeping_bag_pink` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Purple Sleeping Bag | `comforts:sleeping_bag_purple` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Red Sleeping Bag | `comforts:sleeping_bag_red` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| White Sleeping Bag | `comforts:sleeping_bag_white` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |
| Yellow Sleeping Bag | `comforts:sleeping_bag_yellow` | `crafting_shaped` ×1, `crafting_shapeless` ×1; mined |

## Technical behaviour

- **Metadata & docs:** `pack.mcmeta` ships legacy `pack_format = 10`. Matches `docs/mods/content.md:46`.

## Integrations

- **Bundled:** `spectrelib` (`0.17.2+1.21`).

## Evidence

- `pack/mods/comforts.pw.toml` (`comforts-neoforge-9.0.5+1.21.1.jar`, sha1 `21d6bee3821d62fe3356c51fb1d697871a3087ff`, CurseForge `276951` / `7515858`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `pack.mcmeta`, and dossier mixin list.
- Runtime configs: `comforts-{common,server}.toml`.
- Runtime inventory: `docs/mods/reference/data/comforts.tsv` (`33` items).
