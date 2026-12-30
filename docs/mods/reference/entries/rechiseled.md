+++
path = "mods/rechiseled.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Rechiseled

Rechiseled (`rechiseled`, `rechiseled-1.3.0-neoforge-mc1.21.jar`, `both` sides, All rights reserved, author `SuperMartijn642`) adds the handheld chiseling tool (`rechiseled:chisel`) and **4,047** decorative building blocks, slabs, stairs, and connected-texture variants across **52** vanilla material families (**4,048** item rows total, `0` empty-obtain rows).

## In this pack

- **Build:** `rechiseled-1.3.0-neoforge-mc1.21.jar` (`both` sides; `pack/mods/rechiseled.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config file.
- **Role:** Primary decorative chiseling mod paired with [chipped](chipped.md), as noted in `docs/mods/rules.md:32`.
- **Addon bridges installed:** [rechiseled-applied-energistics-2](rechiseled-applied-energistics-2.md) (AE2 chiseling pattern encoding), [rechiseled-chipped](rechiseled-chipped.md) (cross-mod chiseling recipes), and [rechiseled-create](rechiseled-create.md) (Create mechanical chisel and Create block variants).

## Items and gear

### Tools

- `rechiseled:chisel` — **Chisel** (`crafting_shaped`: 1 `c:ingots/iron` + 1 `c:rods/wooden`). Opens the chiseling screen to swap between any blocks in the same `data/rechiseled/chiseling_recipes/` group, including connecting/non-connecting toggles. Equippable in the Curios `belt` slot via `data/curios/tags/item/belt.json` and `data/rechiseled/curios/entities/slots.json`. Used by `rechiseledae:chiseling_pattern_encoder` and `rechiseledcreate:mechanical_chisel`.

### Decorative block families (4047 items)

Across the 52 material families below there are **705** base block patterns, **705** slabs, **705** stairs, and **1932** `_connecting` connected-texture variants (`4,047` block items total; `0` empty-obtain rows). Copper variants have matching waxing/oxidation data maps (`data/neoforge/data_maps/block/waxables.json` and `oxidizables.json`) plus honeycomb waxing recipes (`241` recipe JSONs total, including `rechiseled:chisel`).

| Material family | Pattern | Count | Connecting | Slabs | Stairs | Example variants |
| --- | --- | --- | --- | --- | --- | --- |
| Acacia Planks | `rechiseled:acacia_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Amethyst Block | `rechiseled:amethyst_block_*` | 63 | 27 | 12 | 12 | `beams`, `bordered_diagonal_tiles`, `bricks`, `cut` |
| Andesite | `rechiseled:andesite_*` | 63 | 33 | 10 | 10 | `brick_pattern`, `brick_paving`, `bricks`, `diagonal_bricks` |
| Bamboo Planks | `rechiseled:bamboo_planks_*` | 108 | 54 | 18 | 18 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Basalt | `rechiseled:basalt_*` | 51 | 24 | 9 | 9 | `beams`, `bordered`, `bordered_polished`, `bricks` |
| Birch Planks | `rechiseled:birch_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Blackstone | `rechiseled:blackstone_*` | 33 | 18 | 5 | 5 | `brick_pattern`, `brick_paving`, `diagonal_bricks`, `rotated_bricks` |
| Blue Ice | `rechiseled:blue_ice_*` | 51 | 21 | 10 | 10 | `bordered`, `bricks`, `chiseled`, `cone` |
| Bone Block | `rechiseled:bone_block_*` | 57 | 21 | 12 | 12 | `bordered`, `bundled`, `chiseled`, `cracked` |
| Cherry Planks | `rechiseled:cherry_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Coal Block | `rechiseled:coal_block_*` | 63 | 30 | 11 | 11 | `carved`, `chiseled`, `circles`, `compacted` |
| Cobbled Deepslate | `rechiseled:cobbled_deepslate_*` | 84 | 42 | 14 | 14 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Cobblestone | `rechiseled:cobblestone_*` | 105 | 48 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `chiseled_border` |
| Copper Block | `rechiseled:copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Crimson Planks | `rechiseled:crimson_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Dark Oak Planks | `rechiseled:dark_oak_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Dark Prismarine | `rechiseled:dark_prismarine_*` | 72 | 36 | 12 | 12 | `beams`, `brick_paving`, `bricks`, `dotted` |
| Diamond Block | `rechiseled:diamond_block_*` | 60 | 27 | 11 | 11 | `chiseled`, `chiseled_cubes`, `diagonal_tiles`, `grid` |
| Diorite | `rechiseled:diorite_*` | 63 | 33 | 10 | 10 | `brick_pattern`, `brick_paving`, `bricks`, `diagonal_bricks` |
| Dirt | `rechiseled:dirt_*` | 81 | 36 | 15 | 15 | `blobs`, `bricks`, `chunks`, `clumps` |
| Emerald Block | `rechiseled:emerald_block_*` | 75 | 33 | 14 | 14 | `bordered_crosses`, `bordered_plating`, `chiseled`, `clovers` |
| End Stone | `rechiseled:end_stone_*` | 90 | 45 | 15 | 15 | `blobs`, `brick_pattern`, `brick_paving`, `chiseled` |
| Exposed Copper Block | `rechiseled:exposed_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Glowstone | `rechiseled:glowstone_*` | 54 | 27 | 9 | 9 | `brick_pattern`, `brick_paving`, `bricks`, `crushed` |
| Gold Block | `rechiseled:gold_block_*` | 63 | 30 | 11 | 11 | `beams`, `bordered`, `lines`, `pattern` |
| Granite | `rechiseled:granite_*` | 63 | 33 | 10 | 10 | `brick_pattern`, `brick_paving`, `bricks`, `diagonal_bricks` |
| Iron Block | `rechiseled:iron_block_*` | 78 | 33 | 15 | 15 | `bordered`, `chiseled`, `framed`, `gears` |
| Jungle Planks | `rechiseled:jungle_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Lapis Block | `rechiseled:lapis_block_*` | 93 | 42 | 17 | 17 | `bordered`, `chiseled`, `cobbled`, `crushed` |
| Mangrove Planks | `rechiseled:mangrove_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Mossy | `rechiseled:mossy_*` | 48 | 24 | 8 | 8 | `cobblestone_beams`, `cobblestone_dented`, `cobblestone_inverted_dented`, `cobblestone_paving` |
| Nether Bricks | `rechiseled:nether_bricks_*` | 72 | 36 | 12 | 12 | `beams`, `brick_pattern`, `brick_paving`, `chiseled_squares` |
| Netherite Block | `rechiseled:netherite_block_*` | 66 | 30 | 12 | 12 | `beams`, `bricks`, `chiseled`, `compacted` |
| Netherrack | `rechiseled:netherrack_*` | 54 | 27 | 9 | 9 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Oak Planks | `rechiseled:oak_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Obsidian | `rechiseled:obsidian_*` | 87 | 39 | 16 | 16 | `bordered`, `brick_pattern`, `brick_paving`, `bricks` |
| Oxidized Copper Block | `rechiseled:oxidized_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Prismarine | `rechiseled:prismarine_*` | 108 | 54 | 18 | 18 | `bricks_beams`, `bricks_brick_pattern`, `bricks_brick_paving`, `bricks_bricks` |
| Purpur | `rechiseled:purpur_*` | 105 | 54 | 17 | 17 | `brick_pattern`, `brick_paving`, `bricks`, `diagonal_bricks` |
| Quartz | `rechiseled:quartz_*` | 84 | 42 | 14 | 14 | `block_bordered`, `block_brick_paving`, `block_chiseled_pillar`, `block_chiseled_squares` |
| Red Nether Bricks | `rechiseled:red_nether_bricks_*` | 72 | 36 | 12 | 12 | `beams`, `brick_pattern`, `brick_paving`, `chiseled_squares` |
| Red Sandstone | `rechiseled:red_sandstone_*` | 48 | 24 | 8 | 8 | `brick_pattern`, `brick_paving`, `bricks`, `diagonal_bricks` |
| Redstone Block | `rechiseled:redstone_block_*` | 81 | 36 | 15 | 15 | `bordered`, `brick_bordered`, `bricks`, `chiseled_clovers` |
| Sandstone | `rechiseled:sandstone_*` | 48 | 24 | 8 | 8 | `brick_pattern`, `brick_paving`, `bricks`, `diagonal_bricks` |
| Spruce Planks | `rechiseled:spruce_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Stone | `rechiseled:stone_*` | 114 | 57 | 19 | 19 | `big_tiles`, `bordered`, `brick_pattern`, `brick_paving` |
| Warped Planks | `rechiseled:warped_planks_*` | 111 | 54 | 19 | 19 | `beams`, `brick_pattern`, `brick_paving`, `bricks` |
| Waxed Copper Block | `rechiseled:waxed_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Waxed Exposed Copper Block | `rechiseled:waxed_exposed_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Waxed Oxidized Copper Block | `rechiseled:waxed_oxidized_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Waxed Weathered Copper Block | `rechiseled:waxed_weathered_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |
| Weathered Copper Block | `rechiseled:weathered_copper_block_*` | 60 | 27 | 11 | 11 | `bars`, `circles`, `cone`, `gears` |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.78-beta,)`, `minecraft` `[1.21,1.21.2)`, `supermartijn642corelib` `[1.1.20,1.2.0)` ([supermartijn642s-core-lib](supermartijn642s-core-lib.md)), `supermartijn642configlib` `[1.1.6,)` ([supermartijn642s-config-lib](supermartijn642s-config-lib.md)), and client-side `fusion` `[1.2.12,)` ([fusion-connected-textures](fusion-connected-textures.md)). Optional: `curios` (`*`).
- **Mixins (`rechiseled.mixins.json`, `JAVA_17`, `defaultRequire = 1`):**
  - Common (`5`): `MinecraftServerMixin`, `PlayerListMixin`, `ReloadableServerResourcesMixin`, `ServerPlayerGameModeMixin`, `BushBlockMixin`.
  - Client (`2`): `MinecraftMixin`, `MultiPlayerGameModeMixin`.
  - Server (`1`): `ServerMainMixin`.
- **Access transformer & bundling:** Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Data footprint:** `51` `chiseling_recipes` JSONs, `241` `recipe` JSONs, `241` `advancement` JSONs, `4,047` `loot_table` JSONs, `154` block tags + `154` item tags under `rechiseled`, `15` `minecraft/tags/block`, `18` `domum_ornamentum/tags/block`, `2` `rechiseled/vs_mass`, and `2` NeoForge block data maps (`oxidizables.json`, `waxables.json`).

## Integrations

- **Required dependencies:** [fusion-connected-textures](fusion-connected-textures.md), [supermartijn642s-config-lib](supermartijn642s-config-lib.md), [supermartijn642s-core-lib](supermartijn642s-core-lib.md).
- **Optional / compat:** Curios `belt` slot for `rechiseled:chisel`; Domum Ornamentum block tags (`18`); Valkyrien Skies mass files (`2`).
- **Pack addons:** [rechiseled-applied-energistics-2](rechiseled-applied-energistics-2.md), [rechiseled-chipped](rechiseled-chipped.md), [rechiseled-create](rechiseled-create.md).

## Evidence

- `pack/mods/rechiseled.pw.toml` (`rechiseled-1.3.0-neoforge-mc1.21.jar`, sha1 `a8d379d12e783f87338a79e76223da48efcc34a3`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `rechiseled.mixins.json`, `data/rechiseled/recipe/chisel.json`, `data/curios/tags/item/belt.json`, `data/rechiseled/curios/entities/slots.json`, `data/neoforge/data_maps/block/{oxidizables,waxables}.json`.
- Runtime inventory: `docs/mods/reference/data/rechiseled.tsv` (`4,048` item rows, `0` empty-obtain).
- `docs/mods/rules.md:32`.
