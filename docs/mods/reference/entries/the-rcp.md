+++
path = "resourcepacks/the-rcp.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-29
gaps = []
+++

# The Rename Compat Project

The Rename Compat Project (`The-RCP.zip`, `client` side) is a client-only language and guidebook resource pack standardizing item and block names across modded ecosystems. It adds no gameplay blocks, items, entities, or world data of its own, though `21` renamed items/blocks are attributed to it in `docs/mods/reference/data/the-rcp.tsv`.

## In this pack

- **Build:** `The-RCP.zip` (`side = "client"`, `pack/resourcepacks/the-rcp.pw.toml`, downloaded via direct URL because `allowModDistribution = false` per `docs/mods/rules.md:55`).
- **Force-enabled:** Listed in `pack/config/global_packs.toml` under `[resourcepacks].required` as `"resourcepacks/The-RCP.zip"`.
- **Pack-format & stale doc mismatch:** `pack.mcmeta` declares `"pack_format": 42` (Minecraft 1.21.2) with no `supported_formats` range covering 1.21.1 (`format 34`). `docs/mods/utility.md:144` still lists it as *Dropped* for that reason, even though it is currently installed and force-enabled via Global Packs.

## Items and gear

The pack itself ships only localization and guidebook text (`1,247` zip entries across `368` asset namespaces, `172,682` lang keys, `91` non-lang guidebook `.txt` files including Alex's Caves and Forestcraft). The `21` rows below (`5` `block`, `16` `item`) are the entries in `docs/mods/reference/data/the-rcp.tsv` whose display names are overridden by this pack.

| Name | ID | Notes |
| --- | --- | --- |
| Gray Brick | `caverns_and_chasms:gray_brick` | block (hardness 2) |
| Spinel Torch | `caverns_and_chasms:spinel_wall_torch` | block (hardness 0) |
| Turquoise Torch | `caverns_and_chasms:turquoise_wall_torch` | block (hardness 0) |
| Wolfram Ingot | `caverns_and_chasms:wolfram_ingot` | block (hardness 3) |
| Zirconia Torch | `caverns_and_chasms:zirconia_wall_torch` | block (hardness 0) |
| Rootwood Pickets | `bountifulfares:rootwood_pickets` | item (mined) |
| Rootwood Trellis | `bountifulfares:rootwood_trellis` | item (mined) |
| Virid Pickets | `bountifulfares:virid_pickets` | item (mined) |
| Virid Trellis | `bountifulfares:virid_trellis` | item (mined) |
| Chiseled Wolfram Plated Bricks | `caverns_and_chasms:chiseled_wolfram_bricks` | item (mined) |
| Spinel Torch | `caverns_and_chasms:spinel_torch` | item (mined) |
| Turquoise Torch | `caverns_and_chasms:turquoise_torch` | item (mined) |
| Wolfram Plated Brick Slab | `caverns_and_chasms:wolfram_brick_slab` | item (mined) |
| Wolfram Plated Brick Stairs | `caverns_and_chasms:wolfram_brick_stairs` | item (mined) |
| Wolfram Plated Brick Wall | `caverns_and_chasms:wolfram_brick_wall` | item (mined) |
| Wolfram Plated Bricks | `caverns_and_chasms:wolfram_bricks` | item (mined) |
| Zirconia Torch | `caverns_and_chasms:zirconia_torch` | item (mined) |
| Rootwood Bookshelf | `nomansland:rootwood_bookshelf` | item (mined) |
| Trimmed Rootwood Planks | `nomansland:trimmed_rootwood_planks` | item (mined) |
| Trimmed Virid Planks | `nomansland:trimmed_virid_planks` | item (mined) |
| Virid Bookshelf | `nomansland:virid_bookshelf` | item (mined) |

## Technical behaviour

- **`pack.mcmeta`:** `pack_format = 42`, description *"Rename Compat Project"*, no `supported_formats` range.
- **Contents:** `1,247` zip entries across `368` asset namespaces (`assets/*/lang/en_us.json` plus `91` non-lang guidebook `.txt` files).

## Needs a runtime test

- Verify on a 1.21.1 client whether Global Packs loads `The-RCP.zip` cleanly despite `pack_format = 42` without compatibility warnings or skipped lang overrides.

## Evidence

- `pack/resourcepacks/the-rcp.pw.toml` (`The-RCP.zip`, sha1 `e9f13f3406785e8bd5481c9f7b5b5469af378842`, `side = "client"`).
- `pack/config/global_packs.toml`.
- `The-RCP.zip` (`pack.mcmeta`, `1,247` entries across `368` namespaces, `91` non-lang `.txt` files).
- Runtime inventory: `docs/mods/reference/data/the-rcp.tsv` (`21` rows).
- `docs/mods/rules.md:55`, `docs/mods/utility.md:144`.
