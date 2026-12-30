+++
path = "mods/patchouli.pw.toml"
kind = "library"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Patchouli

Patchouli (`patchouli`, `Patchouli-1.21.1-93-NEOFORGE.jar`, `both` sides, CC BY-NC-SA 3.0, author `Vazkii`) is the data-driven in-game guidebook library (`1` `item` TSV row, `92` lang keys).

## In this pack

- **Build:** `Patchouli-1.21.1-93-NEOFORGE.jar` (`sha1:5413bb9b8fc35ebe46b06b48bf9afafbd8471140`, CurseForge `306770` / file `7730942`, `side = "both"`, `pack/mods/patchouli.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.31-beta,)`) and `minecraft` (`[1.21.1,1.21.2)`).
- **Mixins (`patchouli_xplat.mixins.json`, `2` common, `8` client, `0` server):**
  - Common: `AccessorSmithingTransformRecipe`, `AccessorSmithingTrimRecipe`.
  - Client: `client.AccessorClientAdvancements`, `client.AccessorKeyMapping`, `client.AccessorMultiBufferSource`, `client.AccessorScreen`, `client.MixinClientAdvancements`, `client.MixinInventoryScreen`, `client.MixinLevelRenderer`, `client.MixinSystemReport`.
- **Pack overrides:** `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/` overrides `7` English Patchouli entries/categories across `animal_pen` (`animal_parrot.json`), `betternether` (`intro.json`, `welcome.json`), `industrialforegoing` (`addons.json`, `infinity_backpack.json`), `irons_spellbooks` (`late_game.json`), and [Twilight's Flavors & Delight](twilights-flavors-delight.md) (`twilight_rich_soil.json`) (see `docs/mods/load-fixes-inventory.md:278`).
- **Runtime config (`patchouli-client.toml`):** `disableAdvancementLocking = false`, `noAdvancementBooks = []`, `testingMode = false`, `inventoryButtonBook = ""`, `useShiftForQuickLookup = false`, `textOverflowMode = "RESIZE"`, `quickLookupTime = 10`.

## Lore and guidance

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Guide Book | `patchouli:guide_book` | `crafting_shaped` ×1, `crafting_shapeless` ×11 (`animal_pen:guide_book` +11); loot `modulargolems:golem_guide` |

## Technical behaviour

- **Command (`OpenBookCommand.java`, permission level `2`):** `/open-patchouli-book`.
- `pack.mcmeta` declares `pack_format = 32`. Matches `docs/mods/utility.md:38`.

## Integrations

- **Guidebook hosts/fixes:** `animal_pen`, `betternether`, `industrialforegoing`, `irons_spellbooks`, `modulargolems`, and [Twilight's Flavors & Delight](twilights-flavors-delight.md).

## Evidence

- `pack/mods/patchouli.pw.toml` (`Patchouli-1.21.1-93-NEOFORGE.jar`, sha1 `5413bb9b8fc35ebe46b06b48bf9afafbd8471140`, CurseForge `306770` / `7730942`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `OpenBookCommand.java`.
- Pack overrides: `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/`.
- Runtime config: `patchouli-client.toml`.
- Runtime inventory: `docs/mods/reference/data/patchouli.tsv` (`1` item).
