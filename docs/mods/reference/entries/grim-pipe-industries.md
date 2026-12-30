+++
path = "mods/grim-pipe-industries.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Grim Pipe Industries

Grim Pipe Industries (`grimpipes`, `grimpipes-1.5.1.jar`, `both` sides, `All Rights Reserved (see LICENSE)`, author(s) `xTri6`) adds Grim-styled pipes and logistics items (`15` TSV rows, `251` jar entries, `30` data, `90` assets).

## In this pack

- **Build:** `grimpipes-1.5.1.jar` (`sha1:0bdac274287c3dd960a4c460eac992f553c79738`, CurseForge `1733568` / file `9300153`, `side = "both"`, `pack/mods/grim-pipe-industries.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "grimpipes"`, `version = "1.5.1"`, `displayName = "Grim Pipe Industries"`.
- **Declared non-loader dependencies:** `mekanism` (optional, `[10.7,)`), `grimsoul` (optional, `*`).
- **Mixins:** None.
- **Runtime config:** `config/grimpipes-common.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Reaper Pipe | `grimpipes:reaper_pipe` | hardness 0.6 |
| Reaper Chemical Pipe | `grimpipes:chemical_pipe` | Obtain: recipe crafting_shaped×1 [grimpipes:chemical_pipe] |
| Reaper Energy Pipe | `grimpipes:energy_pipe` | Obtain: recipe crafting_shaped×1 [grimpipes:energy_pipe]; Used in: 1: grimpipes:omni_pipe |
| Reaper Field Guide | `grimpipes:field_guide` | Obtain: recipe crafting_shapeless×1 [grimpipes:field_guide] |
| Reaper Fluid Pipe | `grimpipes:fluid_pipe` | Obtain: recipe crafting_shaped×1 [grimpipes:fluid_pipe]; Used in: 1: grimpipes:omni_pipe |
| Reaper Item Pipe | `grimpipes:item_pipe` | Obtain: recipe crafting_shaped×1 [grimpipes:item_pipe]; Used in: 2: grimpipes:field_guide, grimpipes:omni_pipe |
| Reaper Omni Pipe | `grimpipes:omni_pipe` | Obtain: recipe crafting_shaped×1 [grimpipes:omni_pipe] |
| Reaper Imprint | `grimpipes:reaper_imprint` | Obtain: recipe crafting_shapeless×1 [grimpipes:reaper_imprint] |
| Reaper Wrench | `grimpipes:reaper_wrench` | Obtain: recipe crafting_shaped×1 [grimpipes:reaper_wrench] |
| Restless Pipe Upgrade | `grimpipes:restless_upgrade` | Obtain: recipe crafting_shaped×1 [grimpipes:restless_upgrade]; Used in: 1: grimpipes:wraithbound_upgrade |
| Soul Link | `grimpipes:soul_link` | Obtain: recipe crafting_shaped×2 [grimpipes:soul_link (+1)] |
| Soulforged Pipe Upgrade | `grimpipes:soulforged_upgrade` | Obtain: recipe crafting_shaped×2 [grimpipes:soulforged_upgrade (+1)] |
| Reaper Tag Filter | `grimpipes:tag_filter` | Obtain: recipe crafting_shapeless×1 [grimpipes:tag_filter] |
| Whispering Pipe Upgrade | `grimpipes:whispering_upgrade` | Obtain: recipe crafting_shaped×1 [grimpipes:whispering_upgrade]; Used in: 1: grimpipes:restless_upgrade |
| Wraithbound Pipe Upgrade | `grimpipes:wraithbound_upgrade` | Obtain: recipe crafting_shaped×1 [grimpipes:wraithbound_upgrade]; Used in: 2: grimpipes:soulforged_upgrade, grimpipes:soulforged_upgrade_from_grim_soul |

## Evidence

- `pack/mods/grim-pipe-industries.pw.toml` (`grimpipes-1.5.1.jar`, sha1 `0bdac274287c3dd960a4c460eac992f553c79738`, CurseForge `1733568` / file `9300153`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/grim-pipe-industries.tsv` (`15` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/grimpipes-common.toml`.
