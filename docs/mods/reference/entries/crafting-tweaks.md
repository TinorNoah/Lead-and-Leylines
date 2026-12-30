+++
path = "mods/crafting-tweaks.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Crafting Tweaks

Crafting Tweaks (`craftingtweaks`, `craftingtweaks-neoforge-1.21.1-21.1.11.jar`, `both` sides, All Rights Reserved, author `BlayTheNinth`) adds rotate, balance, clear, and (de)compress controls to supported crafting grids (`0` TSV rows, `40` lang keys, `0` active mixins).

## In this pack

- **Build:** `craftingtweaks-neoforge-1.21.1-21.1.11.jar` (`sha1:b6252039445978a742f439fc398f2a198b86bd4e`, CurseForge `233071` / file `8697050`, `side = "both"`, `displayTest = "NONE"`, `pack/mods/crafting-tweaks.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21-beta,)`), `minecraft` (`[1.21,)`), and `balm` (`[21.0.48,)`).
- **Mixins:** Both `craftingtweaks.mixins.json` and `craftingtweaks.neoforge.mixins.json` are empty (`0` mixins).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`craftingtweaks-common.toml`):**
  - `[common]`: `compressRequiresCraftingGrid = true`, `compressDenylist = ["minecraft:sandstone", "minecraft:iron_trapdoor"]`.
  - `[client]`: `rightClickCraftsStack = true`, `hideVanillaCraftingGuide = false`, `vanillaCraftingGuideOffsetX = -25`, `vanillaCraftingGuideOffsetY = 5`, `mode = "DEFAULT"`, `disabledAddons = []`.

## Technical behaviour

- **Metadata & docs:** `pack.mcmeta` ships legacy `pack_format = 18`. Matches `docs/mods/utility.md:56`.

## Integrations

- **Required library:** `balm` (`[21.0.48,)`).

## Evidence

- `pack/mods/crafting-tweaks.pw.toml` (`craftingtweaks-neoforge-1.21.1-21.1.11.jar`, sha1 `b6252039445978a742f439fc398f2a198b86bd4e`, CurseForge `233071` / `8697050`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin config lists from dossier.
- Runtime config: `craftingtweaks-common.toml`.
