+++
path = "mods/visual-workbench.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Visual Workbench

Visual Workbench (`visualworkbench`, `VisualWorkbench-v21.1.2-1.21.1-NeoForge.jar`, `both` sides, MPL-2.0, author `Fuzs`) keeps items inside crafting tables and renders them on top (`51` `block` TSV rows, `1` lang key, `0` active mixins).

## In this pack

- **Build:** `VisualWorkbench-v21.1.2-1.21.1-NeoForge.jar` (`sha1:dd5b71bff42ce3f845afc9c3640d4f4f63ccdb1b`, CurseForge `500273` / file `8793655`, `side = "both"`, `displayTest = "MATCH_VERSION"`, `pack/mods/visual-workbench.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.21,)`), `minecraft` (`[1.21.1]`), and `puzzleslib` (`[21.1.48,)`).
- **Mixins:** Both `visualworkbench.common.mixins.json` and `visualworkbench.neoforge.mixins.json` are empty (`0` mixins).
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `visualworkbench-server.toml`: `convert_vanilla_workbench_when_interacting = true`.
  - `visualworkbench-client.toml`: `rotate_ingredients = "CLOSEST_PLAYER"`, `flat_rendering = false`, `render_result = true`.

## Resources, machines and logistics

Replaces `51` crafting/utility tables across `betterend` (`10`), `betternether` (`13`), `biomeswevegone` (`25`), and `minecraft` (`3`: `crafting_table`, `fletching_table`, `smithing_table`).

| Name | ID | Stats |
| --- | --- | --- |
| Dragon Tree Crafting Table | `visualworkbench:betterend/dragon_tree_crafting_table` | hardness 2 |
| Endlotus Crafting Table | `visualworkbench:betterend/end_lotus_crafting_table` | hardness 2 |
| Helix Tree Crafting Table | `visualworkbench:betterend/helix_tree_crafting_table` | hardness 2 |
| Jellyshroom Crafting Table | `visualworkbench:betterend/jellyshroom_crafting_table` | hardness 2 |
| Lacugrove Crafting Table | `visualworkbench:betterend/lacugrove_crafting_table` | hardness 2 |
| Lucernia Crafting Table | `visualworkbench:betterend/lucernia_crafting_table` | hardness 2 |
| Mossy Glowshroom Crafting Table | `visualworkbench:betterend/mossy_glowshroom_crafting_table` | hardness 2 |
| Pythadendron Crafting Table | `visualworkbench:betterend/pythadendron_crafting_table` | hardness 2 |
| Tenanea Crafting Table | `visualworkbench:betterend/tenanea_crafting_table` | hardness 2 |
| Umbrella Tree Crafting Table | `visualworkbench:betterend/umbrella_tree_crafting_table` | hardness 2 |
| Anchor Tree Crafting Table | `visualworkbench:betternether/anchor_tree_crafting_table` | hardness 2 |
| Crimson Crafting Table | `visualworkbench:betternether/crimson_crafting_table` | hardness 2 |
| Gloomwood Crafting Table | `visualworkbench:betternether/gloomwood_crafting_table` | hardness 2 |
| Dark Gloomwood Crafting Table | `visualworkbench:betternether/gloomwood_dark_crafting_table` | hardness 2 |
| Mushroom Fir Crafting Table | `visualworkbench:betternether/mushroom_fir_crafting_table` | hardness 2 |
| Mushroom Crafting Table | `visualworkbench:betternether/nether_mushroom_crafting_table` | hardness 2 |
| Reeds Crafting Table | `visualworkbench:betternether/nether_reed_crafting_table` | hardness 1 |
| Nether Sakura Crafting Table | `visualworkbench:betternether/nether_sakura_crafting_table` | hardness 2 |
| Rubeus Crafting Table | `visualworkbench:betternether/rubeus_crafting_table` | hardness 2 |
| Stalagnate Crafting Table | `visualworkbench:betternether/stalagnate_crafting_table` | hardness 2 |
| Warped Crafting Table | `visualworkbench:betternether/warped_crafting_table` | hardness 2 |
| Wart Crafting Table | `visualworkbench:betternether/wart_crafting_table` | hardness 2 |
| Nether Willow Crafting Table | `visualworkbench:betternether/willow_crafting_table` | hardness 2 |
| Aspen Crafting Table | `visualworkbench:biomeswevegone/aspen_crafting_table` | hardness 2.5 |
| Baobab Crafting Table | `visualworkbench:biomeswevegone/baobab_crafting_table` | hardness 2.5 |
| Blue Enchanted Crafting Table | `visualworkbench:biomeswevegone/blue_enchanted_crafting_table` | hardness 2.5 |
| Cika Crafting Table | `visualworkbench:biomeswevegone/cika_crafting_table` | hardness 2.5 |
| Cypress Crafting Table | `visualworkbench:biomeswevegone/cypress_crafting_table` | hardness 2.5 |
| Ebony Crafting Table | `visualworkbench:biomeswevegone/ebony_crafting_table` | hardness 2.5 |
| Fir Crafting Table | `visualworkbench:biomeswevegone/fir_crafting_table` | hardness 2.5 |
| Florus Crafting Table | `visualworkbench:biomeswevegone/florus_crafting_table` | hardness 2.5 |
| Green Enchanted Crafting Table | `visualworkbench:biomeswevegone/green_enchanted_crafting_table` | hardness 2.5 |
| Holly Crafting Table | `visualworkbench:biomeswevegone/holly_crafting_table` | hardness 2.5 |
| Ironwood Crafting Table | `visualworkbench:biomeswevegone/ironwood_crafting_table` | hardness 2.5 |
| Jacaranda Crafting Table | `visualworkbench:biomeswevegone/jacaranda_crafting_table` | hardness 2.5 |
| Mahogany Crafting Table | `visualworkbench:biomeswevegone/mahogany_crafting_table` | hardness 2.5 |
| Maple Crafting Table | `visualworkbench:biomeswevegone/maple_crafting_table` | hardness 2.5 |
| Palm Crafting Table | `visualworkbench:biomeswevegone/palm_crafting_table` | hardness 2.5 |
| Pine Crafting Table | `visualworkbench:biomeswevegone/pine_crafting_table` | hardness 2.5 |
| Rainbow Eucalyptus Crafting Table | `visualworkbench:biomeswevegone/rainbow_eucalyptus_crafting_table` | hardness 2.5 |
| Redwood Crafting Table | `visualworkbench:biomeswevegone/redwood_crafting_table` | hardness 2.5 |
| Sakura Crafting Table | `visualworkbench:biomeswevegone/sakura_crafting_table` | hardness 2.5 |
| Skyris Crafting Table | `visualworkbench:biomeswevegone/skyris_crafting_table` | hardness 2.5 |
| Spirit Crafting Table | `visualworkbench:biomeswevegone/spirit_crafting_table` | hardness 2.5 |
| White Mangrove Crafting Table | `visualworkbench:biomeswevegone/white_mangrove_crafting_table` | hardness 2.5 |
| Willow Crafting Table | `visualworkbench:biomeswevegone/willow_crafting_table` | hardness 2.5 |
| Witch Hazel Crafting Table | `visualworkbench:biomeswevegone/witch_hazel_crafting_table` | hardness 2.5 |
| Zelkova Crafting Table | `visualworkbench:biomeswevegone/zelkova_crafting_table` | hardness 2.5 |
| Crafting Table | `visualworkbench:minecraft/crafting_table` | hardness 2.5 |
| Fletching Table | `visualworkbench:minecraft/fletching_table` | hardness 2.5 |
| Smithing Table | `visualworkbench:minecraft/smithing_table` | hardness 2.5 |

## Technical behaviour

- `pack.mcmeta` declares `pack_format = 34`.
- Runs alongside `FastWorkbench 9.1.3` (`docs/mods/performance.md:25`, `docs/mods/utility.md:99`).

## Integrations

- **Required library:** `puzzleslib` (`[21.1.48,)`).
- **Table wrappers:** `betterend`, `betternether`, `biomeswevegone`, `minecraft`.

## Evidence

- `pack/mods/visual-workbench.pw.toml` (`VisualWorkbench-v21.1.2-1.21.1-NeoForge.jar`, sha1 `dd5b71bff42ce3f845afc9c3640d4f4f63ccdb1b`, CurseForge `500273` / `8793655`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin config lists from dossier.
- Runtime configs: `visualworkbench-{server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/visual-workbench.tsv` (`51` blocks).
