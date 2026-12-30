+++
path = "mods/building-gadgets.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Building Gadgets

Building Gadgets 2 (`buildinggadgets2`, `buildinggadgets2-21.1.1.jar`, `both` sides, MIT, author `Direwolf20`) adds five FE-powered construction tools (**Building**, **Exchanging**, **Copy Paste**, **Cut Paste**, and **Destruction** gadgets), the **Template Manager**, and blueprint items (**Template** and **Redprint**). It registers **9** runtime rows (**1** internal block `render_block` + **8** items; **2** empty-obtain rows: `buildinggadgets2:redprint`, `buildinggadgets2:template`).

Required dependencies: `neoforge` `[21.0,)`, `minecraft` `[1.21,1.22)`. Uses `META-INF/accesstransformer.cfg`. Ships `0` mixins. Note `META-INF/neoforge.mods.toml` retains `logoFile="examplemod.png"` and `credits="The NeoForge team..."`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Version pin (`docs/mods/rules.md:54`):** Pinned at `21.1.1` alongside [logistics-network](logistics-network.md) `1.18.0`.
- **Stale doc note:** `docs/mods/content.md:47` still lists `1.3.9` while the installed jar is `21.1.1`.
- **Default config (`.cache/mod-reference/server-config/buildinggadgets2-common.toml`, no pack override):**
  - `[general]`: `rayTraceRange = 32`.
  - `[power]`: Building `500,000` FE (`50`/block), Exchanging `500,000` FE (`100`/block), Copy-Paste `1,000,000` FE (`50`/block paste, copy free), Destruction `2,000,000` FE (`50`/block), Cut-Paste `5,000,000` FE (`50`/block checked on cut, charged on paste).

## Technical behaviour

- **Recipes:** Ships `7` recipe JSONs (`gadget_building`, `gadget_copy_paste`, `gadget_cut_paste`, `gadget_destruction`, `gadget_exchanging`, `my_book_recipe_shapeless`, `template_manager`). `template` and `redprint` have no direct crafting recipe (created/encoded via the Template Manager or gadgets).
- **Guidebook:** Ships `59` Patchouli guide files under `assets/buildinggadgets2/patchouli_books/buildinggadgets2book/`.
- **Lang:** 112 keys (`32` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Technical block (1) | `buildinggadgets2:render_block` | Internal preview/render block (`hardness 20`, labeled `DO NOT USE`). |
| Construction gadgets (5) | `buildinggadgets2:gadget_building` | `500,000` FE (`50`/block, range `32`). Shaped. |
| Construction gadgets (5) | `buildinggadgets2:gadget_exchanging` | `500,000` FE (`100`/block, range `32`). Shaped. |
| Construction gadgets (5) | `buildinggadgets2:gadget_copy_paste` | `1,000,000` FE (`50`/block paste, copy free). Shaped. |
| Construction gadgets (5) | `buildinggadgets2:gadget_cut_paste` | `5,000,000` FE (`50`/block). Shaped. |
| Construction gadgets (5) | `buildinggadgets2:gadget_destruction` | `2,000,000` FE (`50`/block). Shaped. |
| Template system (3) | `buildinggadgets2:template_manager` | Block workstation for saving/exporting blueprints. Shaped + mined. |
| Template system (3) | `buildinggadgets2:template` | Blueprint item (no direct recipe/loot; created via Template Manager). |
| Template system (3) | `buildinggadgets2:redprint` | Redprint blueprint item (no direct recipe/loot; created via Template Manager). |

## Integrations

- **Pinned pair:** [logistics-network](logistics-network.md) `1.18.0` (`docs/mods/rules.md:54`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `buildinggadgets2-21.1.1.jar` (`META-INF/neoforge.mods.toml`, `data/buildinggadgets2/recipe/`).
- Config defaults: `.cache/mod-reference/server-config/buildinggadgets2-common.toml`.
- Runtime data: `docs/mods/reference/data/building-gadgets.tsv` (9 rows).
