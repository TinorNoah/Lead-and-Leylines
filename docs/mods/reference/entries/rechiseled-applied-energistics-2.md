+++
path = "mods/rechiseled-applied-energistics-2.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Rechiseled: Applied Energistics 2

Rechiseled: Applied Energistics 2 (`rechiseledae`, `rechiseledae-1.0.1-neoforge-mc1.21.1.jar`, `both` sides, All rights reserved, author `SuperMartijn642`) adds **246** decorative variants of [applied-energistics-2](applied-energistics-2.md) blocks plus the **Chiseling Pattern Encoder** and **Chiseling Pattern** for autocrafting Rechiseled blocks on ME networks. It registers **248** runtime items (**1** empty-obtain item: `rechiseledae:chiseling_pattern`, encoded in-world by `ChiselingPatternEncoderBlockEntity`).

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `1.21.1`, `supermartijn642corelib` `>=1.1.20 <1.2.0` ([supermartijn642s-core-lib](supermartijn642s-core-lib.md)), `rechiseled` `>=1.2.0` ([rechiseled](rechiseled.md)), `ae2` `*` ([applied-energistics-2](applied-energistics-2.md)). `rechiseledae.mixins.json` is empty (`0` mixins). Uses `META-INF/accesstransformer.cfg`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No configs or mixins:** Zero config files and zero mixins.

## Technical behaviour

- **Pattern encoding (`ChiselingPatternEncoderBlockEntity`):** Encodes `rechiseledae:chiseling_pattern` directly in the encoder UI (explaining why it has no crafting recipe in runtime data).
- **Data footprint:** `248` loot tables, `10` `rechiseledae` block/item tags, `4` `chiseling_recipes`, `4` advancements, `2` recipes, `260` lang keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Certus quartz variants | `rechiseledae:certus_quartz_block_brick_bordered` | mined rechiseledae:certus_quartz_block_brick_bordered |
| Certus quartz variants | `rechiseledae:certus_quartz_block_brick_bordered_connecting` | mined rechiseledae:certus_quartz_block_brick_bordered_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_brick_bordered_slab` | mined rechiseledae:certus_quartz_block_brick_bordered_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_brick_bordered_slab_connecting` | mined rechiseledae:certus_quartz_block_brick_bordered_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_brick_bordered_stairs` | mined rechiseledae:certus_quartz_block_brick_bordered_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_brick_bordered_stairs_connecting` | mined rechiseledae:certus_quartz_block_brick_bordered_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_bricks_connecting` | mined rechiseledae:certus_quartz_block_bricks_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_bricks_slab_connecting` | mined rechiseledae:certus_quartz_block_bricks_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_bricks_stairs_connecting` | mined rechiseledae:certus_quartz_block_bricks_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_chiseled` | mined rechiseledae:certus_quartz_block_chiseled |
| Certus quartz variants | `rechiseledae:certus_quartz_block_chiseled_slab` | mined rechiseledae:certus_quartz_block_chiseled_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_chiseled_stairs` | mined rechiseledae:certus_quartz_block_chiseled_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized` | mined rechiseledae:certus_quartz_block_crystallized |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_bordered` | mined rechiseledae:certus_quartz_block_crystallized_bordered |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_bordered_connecting` | mined rechiseledae:certus_quartz_block_crystallized_bordered_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_bordered_slab` | mined rechiseledae:certus_quartz_block_crystallized_bordered_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_bordered_slab_connecting` | mined rechiseledae:certus_quartz_block_crystallized_bordered_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_bordered_stairs` | mined rechiseledae:certus_quartz_block_crystallized_bordered_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_bordered_stairs_connecting` | mined rechiseledae:certus_quartz_block_crystallized_bordered_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_polished` | mined rechiseledae:certus_quartz_block_crystallized_polished |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_polished_connecting` | mined rechiseledae:certus_quartz_block_crystallized_polished_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_polished_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/certus_quartz_block_crystallized_slab]; mined rechiseledae:certus_quartz_block_crystallized_polished_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_polished_slab_connecting` | mined rechiseledae:certus_quartz_block_crystallized_polished_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_polished_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/certus_quartz_block_crystallized_stairs]; mined rechiseledae:certus_quartz_block_crystallized_polished_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_polished_stairs_connecting` | mined rechiseledae:certus_quartz_block_crystallized_polished_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_slab` | mined rechiseledae:certus_quartz_block_crystallized_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_crystallized_stairs` | mined rechiseledae:certus_quartz_block_crystallized_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_connecting` | mined rechiseledae:certus_quartz_block_cut_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_pillar` | mined rechiseledae:certus_quartz_block_cut_pillar |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_pillar_connecting` | mined rechiseledae:certus_quartz_block_cut_pillar_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_pillar_slab` | mined rechiseledae:certus_quartz_block_cut_pillar_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_pillar_slab_connecting` | mined rechiseledae:certus_quartz_block_cut_pillar_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_pillar_stairs` | mined rechiseledae:certus_quartz_block_cut_pillar_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_pillar_stairs_connecting` | mined rechiseledae:certus_quartz_block_cut_pillar_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_slab_connecting` | mined rechiseledae:certus_quartz_block_cut_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_cut_stairs_connecting` | mined rechiseledae:certus_quartz_block_cut_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles` | mined rechiseledae:certus_quartz_block_diagonal_tiles |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_pillar` | mined rechiseledae:certus_quartz_block_diagonal_tiles_pillar |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_pillar_connecting` | mined rechiseledae:certus_quartz_block_diagonal_tiles_pillar_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_pillar_slab` | mined rechiseledae:certus_quartz_block_diagonal_tiles_pillar_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_pillar_slab_connecting` | mined rechiseledae:certus_quartz_block_diagonal_tiles_pillar_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_pillar_stairs` | mined rechiseledae:certus_quartz_block_diagonal_tiles_pillar_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_pillar_stairs_connecting` | mined rechiseledae:certus_quartz_block_diagonal_tiles_pillar_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_slab` | mined rechiseledae:certus_quartz_block_diagonal_tiles_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_diagonal_tiles_stairs` | mined rechiseledae:certus_quartz_block_diagonal_tiles_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_groovy_pillar` | mined rechiseledae:certus_quartz_block_groovy_pillar |
| Certus quartz variants | `rechiseledae:certus_quartz_block_groovy_pillar_connecting` | mined rechiseledae:certus_quartz_block_groovy_pillar_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_groovy_pillar_slab` | mined rechiseledae:certus_quartz_block_groovy_pillar_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_groovy_pillar_slab_connecting` | mined rechiseledae:certus_quartz_block_groovy_pillar_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_groovy_pillar_stairs` | mined rechiseledae:certus_quartz_block_groovy_pillar_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_groovy_pillar_stairs_connecting` | mined rechiseledae:certus_quartz_block_groovy_pillar_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pattern` | mined rechiseledae:certus_quartz_block_pattern |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pattern_connecting` | mined rechiseledae:certus_quartz_block_pattern_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pattern_slab` | mined rechiseledae:certus_quartz_block_pattern_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pattern_slab_connecting` | mined rechiseledae:certus_quartz_block_pattern_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pattern_stairs` | mined rechiseledae:certus_quartz_block_pattern_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pattern_stairs_connecting` | mined rechiseledae:certus_quartz_block_pattern_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_paving` | mined rechiseledae:certus_quartz_block_paving |
| Certus quartz variants | `rechiseledae:certus_quartz_block_paving_connecting` | mined rechiseledae:certus_quartz_block_paving_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_paving_slab` | mined rechiseledae:certus_quartz_block_paving_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_paving_slab_connecting` | mined rechiseledae:certus_quartz_block_paving_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_paving_stairs` | mined rechiseledae:certus_quartz_block_paving_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_paving_stairs_connecting` | mined rechiseledae:certus_quartz_block_paving_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pillar_connecting` | mined rechiseledae:certus_quartz_block_pillar_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pillar_slab_connecting` | mined rechiseledae:certus_quartz_block_pillar_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_pillar_stairs_connecting` | mined rechiseledae:certus_quartz_block_pillar_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_rotated_bricks` | mined rechiseledae:certus_quartz_block_rotated_bricks |
| Certus quartz variants | `rechiseledae:certus_quartz_block_rotated_bricks_connecting` | mined rechiseledae:certus_quartz_block_rotated_bricks_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_rotated_bricks_slab` | mined rechiseledae:certus_quartz_block_rotated_bricks_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_rotated_bricks_slab_connecting` | mined rechiseledae:certus_quartz_block_rotated_bricks_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_rotated_bricks_stairs` | mined rechiseledae:certus_quartz_block_rotated_bricks_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_rotated_bricks_stairs_connecting` | mined rechiseledae:certus_quartz_block_rotated_bricks_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_scales` | mined rechiseledae:certus_quartz_block_scales |
| Certus quartz variants | `rechiseledae:certus_quartz_block_scales_connecting` | mined rechiseledae:certus_quartz_block_scales_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_scales_slab` | mined rechiseledae:certus_quartz_block_scales_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_scales_slab_connecting` | mined rechiseledae:certus_quartz_block_scales_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_scales_stairs` | mined rechiseledae:certus_quartz_block_scales_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_scales_stairs_connecting` | mined rechiseledae:certus_quartz_block_scales_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_small_tiles` | mined rechiseledae:certus_quartz_block_small_tiles |
| Certus quartz variants | `rechiseledae:certus_quartz_block_small_tiles_connecting` | mined rechiseledae:certus_quartz_block_small_tiles_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_small_tiles_slab` | mined rechiseledae:certus_quartz_block_small_tiles_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_small_tiles_slab_connecting` | mined rechiseledae:certus_quartz_block_small_tiles_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_small_tiles_stairs` | mined rechiseledae:certus_quartz_block_small_tiles_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_small_tiles_stairs_connecting` | mined rechiseledae:certus_quartz_block_small_tiles_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_squares` | mined rechiseledae:certus_quartz_block_squares |
| Certus quartz variants | `rechiseledae:certus_quartz_block_squares_connecting` | mined rechiseledae:certus_quartz_block_squares_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_squares_slab` | mined rechiseledae:certus_quartz_block_squares_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_squares_slab_connecting` | mined rechiseledae:certus_quartz_block_squares_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_squares_stairs` | mined rechiseledae:certus_quartz_block_squares_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_squares_stairs_connecting` | mined rechiseledae:certus_quartz_block_squares_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_stripes` | mined rechiseledae:certus_quartz_block_stripes |
| Certus quartz variants | `rechiseledae:certus_quartz_block_stripes_connecting` | mined rechiseledae:certus_quartz_block_stripes_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_stripes_slab` | mined rechiseledae:certus_quartz_block_stripes_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_stripes_slab_connecting` | mined rechiseledae:certus_quartz_block_stripes_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_stripes_stairs` | mined rechiseledae:certus_quartz_block_stripes_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_stripes_stairs_connecting` | mined rechiseledae:certus_quartz_block_stripes_stairs_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_tiles` | mined rechiseledae:certus_quartz_block_tiles |
| Certus quartz variants | `rechiseledae:certus_quartz_block_tiles_connecting` | mined rechiseledae:certus_quartz_block_tiles_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_tiles_slab` | mined rechiseledae:certus_quartz_block_tiles_slab |
| Certus quartz variants | `rechiseledae:certus_quartz_block_tiles_slab_connecting` | mined rechiseledae:certus_quartz_block_tiles_slab_connecting |
| Certus quartz variants | `rechiseledae:certus_quartz_block_tiles_stairs` | mined rechiseledae:certus_quartz_block_tiles_stairs |
| Certus quartz variants | `rechiseledae:certus_quartz_block_tiles_stairs_connecting` | mined rechiseledae:certus_quartz_block_tiles_stairs_connecting |
| AE2 chiseling automation (2) | `rechiseledae:chiseling_pattern` | Encoded inside `rechiseledae:chiseling_pattern_encoder` (`ChiselingPatternEncoderBlockEntity.java:205`); no crafting recipe. |
| AE2 chiseling automation (2) | `rechiseledae:chiseling_pattern_encoder` | recipe crafting_shaped×1 [rechiseledae:chiseling_pattern_encoder] |
| Fluix variants | `rechiseledae:fluix_block_bricks` | mined rechiseledae:fluix_block_bricks |
| Fluix variants | `rechiseledae:fluix_block_bricks_connecting` | mined rechiseledae:fluix_block_bricks_connecting |
| Fluix variants | `rechiseledae:fluix_block_bricks_slab` | mined rechiseledae:fluix_block_bricks_slab |
| Fluix variants | `rechiseledae:fluix_block_bricks_slab_connecting` | mined rechiseledae:fluix_block_bricks_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_bricks_stairs` | mined rechiseledae:fluix_block_bricks_stairs |
| Fluix variants | `rechiseledae:fluix_block_bricks_stairs_connecting` | mined rechiseledae:fluix_block_bricks_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_checkerboard` | mined rechiseledae:fluix_block_checkerboard |
| Fluix variants | `rechiseledae:fluix_block_checkerboard_slab` | mined rechiseledae:fluix_block_checkerboard_slab |
| Fluix variants | `rechiseledae:fluix_block_checkerboard_stairs` | mined rechiseledae:fluix_block_checkerboard_stairs |
| Fluix variants | `rechiseledae:fluix_block_connecting_connecting` | mined rechiseledae:fluix_block_connecting_connecting |
| Fluix variants | `rechiseledae:fluix_block_connecting_slab_connecting` | mined rechiseledae:fluix_block_connecting_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_connecting_stairs_connecting` | mined rechiseledae:fluix_block_connecting_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_crushed` | mined rechiseledae:fluix_block_crushed |
| Fluix variants | `rechiseledae:fluix_block_crushed_connecting` | mined rechiseledae:fluix_block_crushed_connecting |
| Fluix variants | `rechiseledae:fluix_block_crushed_slab` | mined rechiseledae:fluix_block_crushed_slab |
| Fluix variants | `rechiseledae:fluix_block_crushed_slab_connecting` | mined rechiseledae:fluix_block_crushed_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_crushed_stairs` | mined rechiseledae:fluix_block_crushed_stairs |
| Fluix variants | `rechiseledae:fluix_block_crushed_stairs_connecting` | mined rechiseledae:fluix_block_crushed_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_enchanted` | mined rechiseledae:fluix_block_enchanted |
| Fluix variants | `rechiseledae:fluix_block_enchanted_connecting` | mined rechiseledae:fluix_block_enchanted_connecting |
| Fluix variants | `rechiseledae:fluix_block_enchanted_slab` | mined rechiseledae:fluix_block_enchanted_slab |
| Fluix variants | `rechiseledae:fluix_block_enchanted_slab_connecting` | mined rechiseledae:fluix_block_enchanted_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_enchanted_stairs` | mined rechiseledae:fluix_block_enchanted_stairs |
| Fluix variants | `rechiseledae:fluix_block_enchanted_stairs_connecting` | mined rechiseledae:fluix_block_enchanted_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished` | mined rechiseledae:fluix_block_polished |
| Fluix variants | `rechiseledae:fluix_block_polished_bordered` | mined rechiseledae:fluix_block_polished_bordered |
| Fluix variants | `rechiseledae:fluix_block_polished_bordered_connecting` | mined rechiseledae:fluix_block_polished_bordered_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_bordered_slab` | mined rechiseledae:fluix_block_polished_bordered_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_bordered_slab_connecting` | mined rechiseledae:fluix_block_polished_bordered_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_bordered_stairs` | mined rechiseledae:fluix_block_polished_bordered_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_bordered_stairs_connecting` | mined rechiseledae:fluix_block_polished_bordered_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_bricks` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_bricks]; mined rechiseledae:fluix_block_polished_bricks |
| Fluix variants | `rechiseledae:fluix_block_polished_bricks_connecting` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_bricks_connecting]; mined rechiseledae:fluix_block_polished_bricks_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_bricks_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_bricks_slab]; mined rechiseledae:fluix_block_polished_bricks_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_bricks_slab_connecting` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_bricks_slab_connecting]; mined rechiseledae:fluix_block_polished_bricks_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_bricks_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_bricks_stairs]; mined rechiseledae:fluix_block_polished_bricks_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_bricks_stairs_connecting` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_bricks_stairs_connecting]; mined rechiseledae:fluix_block_polished_bricks_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_checkerboard` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_checkerboard]; mined rechiseledae:fluix_block_polished_checkerboard |
| Fluix variants | `rechiseledae:fluix_block_polished_checkerboard_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_checkerboard_slab]; mined rechiseledae:fluix_block_polished_checkerboard_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_checkerboard_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_checkerboard_stairs]; mined rechiseledae:fluix_block_polished_checkerboard_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_connecting` | mined rechiseledae:fluix_block_polished_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_crushed` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_crushed]; mined rechiseledae:fluix_block_polished_crushed |
| Fluix variants | `rechiseledae:fluix_block_polished_crushed_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_crushed_slab]; mined rechiseledae:fluix_block_polished_crushed_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_crushed_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_crushed_stairs]; mined rechiseledae:fluix_block_polished_crushed_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_decorated` | mined rechiseledae:fluix_block_polished_decorated |
| Fluix variants | `rechiseledae:fluix_block_polished_decorated_slab` | mined rechiseledae:fluix_block_polished_decorated_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_decorated_stairs` | mined rechiseledae:fluix_block_polished_decorated_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_diagonal_tiles` | mined rechiseledae:fluix_block_polished_diagonal_tiles |
| Fluix variants | `rechiseledae:fluix_block_polished_diagonal_tiles_slab` | mined rechiseledae:fluix_block_polished_diagonal_tiles_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_diagonal_tiles_stairs` | mined rechiseledae:fluix_block_polished_diagonal_tiles_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_enchanted` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_enchanted]; mined rechiseledae:fluix_block_polished_enchanted |
| Fluix variants | `rechiseledae:fluix_block_polished_enchanted_connecting` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_enchanted_connecting]; mined rechiseledae:fluix_block_polished_enchanted_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_enchanted_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_enchanted_slab]; mined rechiseledae:fluix_block_polished_enchanted_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_enchanted_slab_connecting` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_enchanted_slab_connecting]; mined rechiseledae:fluix_block_polished_enchanted_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_enchanted_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_enchanted_stairs]; mined rechiseledae:fluix_block_polished_enchanted_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_enchanted_stairs_connecting` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_enchanted_stairs_connecting]; mined rechiseledae:fluix_block_polished_enchanted_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_slab` | mined rechiseledae:fluix_block_polished_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_slab_connecting` | mined rechiseledae:fluix_block_polished_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_smooth` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_smooth]; mined rechiseledae:fluix_block_polished_smooth |
| Fluix variants | `rechiseledae:fluix_block_polished_smooth_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_smooth_slab]; mined rechiseledae:fluix_block_polished_smooth_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_smooth_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_smooth_stairs]; mined rechiseledae:fluix_block_polished_smooth_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_squares` | mined rechiseledae:fluix_block_polished_squares |
| Fluix variants | `rechiseledae:fluix_block_polished_squares_slab` | mined rechiseledae:fluix_block_polished_squares_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_squares_stairs` | mined rechiseledae:fluix_block_polished_squares_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_stairs` | mined rechiseledae:fluix_block_polished_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_stairs_connecting` | mined rechiseledae:fluix_block_polished_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_swirling` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_swirling]; mined rechiseledae:fluix_block_polished_swirling |
| Fluix variants | `rechiseledae:fluix_block_polished_swirling_slab` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_swirling_slab]; mined rechiseledae:fluix_block_polished_swirling_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_swirling_stairs` | recipe create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/rechiseledae/fluix_block_swirling_stairs]; mined rechiseledae:fluix_block_polished_swirling_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_tiles` | mined rechiseledae:fluix_block_polished_tiles |
| Fluix variants | `rechiseledae:fluix_block_polished_tiles_connecting` | mined rechiseledae:fluix_block_polished_tiles_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_tiles_slab` | mined rechiseledae:fluix_block_polished_tiles_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_tiles_slab_connecting` | mined rechiseledae:fluix_block_polished_tiles_slab_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_tiles_stairs` | mined rechiseledae:fluix_block_polished_tiles_stairs |
| Fluix variants | `rechiseledae:fluix_block_polished_tiles_stairs_connecting` | mined rechiseledae:fluix_block_polished_tiles_stairs_connecting |
| Fluix variants | `rechiseledae:fluix_block_polished_woven` | mined rechiseledae:fluix_block_polished_woven |
| Fluix variants | `rechiseledae:fluix_block_polished_woven_slab` | mined rechiseledae:fluix_block_polished_woven_slab |
| Fluix variants | `rechiseledae:fluix_block_polished_woven_stairs` | mined rechiseledae:fluix_block_polished_woven_stairs |
| Fluix variants | `rechiseledae:fluix_block_smooth` | mined rechiseledae:fluix_block_smooth |
| Fluix variants | `rechiseledae:fluix_block_smooth_slab` | mined rechiseledae:fluix_block_smooth_slab |
| Fluix variants | `rechiseledae:fluix_block_smooth_stairs` | mined rechiseledae:fluix_block_smooth_stairs |
| Fluix variants | `rechiseledae:fluix_block_swirling` | mined rechiseledae:fluix_block_swirling |
| Fluix variants | `rechiseledae:fluix_block_swirling_slab` | mined rechiseledae:fluix_block_swirling_slab |
| Fluix variants | `rechiseledae:fluix_block_swirling_stairs` | mined rechiseledae:fluix_block_swirling_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered` | mined rechiseledae:sky_stone_block_bordered |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_connecting` | mined rechiseledae:sky_stone_block_bordered_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_diagonal_bricks` | mined rechiseledae:sky_stone_block_bordered_diagonal_bricks |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_diagonal_bricks_connecting` | mined rechiseledae:sky_stone_block_bordered_diagonal_bricks_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_diagonal_bricks_slab` | mined rechiseledae:sky_stone_block_bordered_diagonal_bricks_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_diagonal_bricks_slab_connecting` | mined rechiseledae:sky_stone_block_bordered_diagonal_bricks_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_diagonal_bricks_stairs` | mined rechiseledae:sky_stone_block_bordered_diagonal_bricks_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_diagonal_bricks_stairs_connecting` | mined rechiseledae:sky_stone_block_bordered_diagonal_bricks_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_slab` | mined rechiseledae:sky_stone_block_bordered_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_slab_connecting` | mined rechiseledae:sky_stone_block_bordered_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_squares` | mined rechiseledae:sky_stone_block_bordered_squares |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_squares_connecting` | mined rechiseledae:sky_stone_block_bordered_squares_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_squares_slab` | mined rechiseledae:sky_stone_block_bordered_squares_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_squares_slab_connecting` | mined rechiseledae:sky_stone_block_bordered_squares_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_squares_stairs` | mined rechiseledae:sky_stone_block_bordered_squares_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_squares_stairs_connecting` | mined rechiseledae:sky_stone_block_bordered_squares_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_stairs` | mined rechiseledae:sky_stone_block_bordered_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_bordered_stairs_connecting` | mined rechiseledae:sky_stone_block_bordered_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_pattern` | mined rechiseledae:sky_stone_block_brick_pattern |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_pattern_connecting` | mined rechiseledae:sky_stone_block_brick_pattern_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_pattern_slab` | mined rechiseledae:sky_stone_block_brick_pattern_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_pattern_slab_connecting` | mined rechiseledae:sky_stone_block_brick_pattern_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_pattern_stairs` | mined rechiseledae:sky_stone_block_brick_pattern_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_pattern_stairs_connecting` | mined rechiseledae:sky_stone_block_brick_pattern_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_paving` | mined rechiseledae:sky_stone_block_brick_paving |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_paving_connecting` | mined rechiseledae:sky_stone_block_brick_paving_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_paving_slab` | mined rechiseledae:sky_stone_block_brick_paving_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_paving_slab_connecting` | mined rechiseledae:sky_stone_block_brick_paving_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_paving_stairs` | mined rechiseledae:sky_stone_block_brick_paving_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_brick_paving_stairs_connecting` | mined rechiseledae:sky_stone_block_brick_paving_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bricks_connecting` | mined rechiseledae:sky_stone_block_bricks_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bricks_slab_connecting` | mined rechiseledae:sky_stone_block_bricks_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_bricks_stairs_connecting` | mined rechiseledae:sky_stone_block_bricks_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_connecting_connecting` | mined rechiseledae:sky_stone_block_connecting_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_connecting_slab_connecting` | mined rechiseledae:sky_stone_block_connecting_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_connecting_stairs_connecting` | mined rechiseledae:sky_stone_block_connecting_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_diagonal_bricks` | mined rechiseledae:sky_stone_block_diagonal_bricks |
| Sky stone variants | `rechiseledae:sky_stone_block_diagonal_bricks_slab` | mined rechiseledae:sky_stone_block_diagonal_bricks_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_diagonal_bricks_stairs` | mined rechiseledae:sky_stone_block_diagonal_bricks_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_rotated_bricks` | mined rechiseledae:sky_stone_block_rotated_bricks |
| Sky stone variants | `rechiseledae:sky_stone_block_rotated_bricks_connecting` | mined rechiseledae:sky_stone_block_rotated_bricks_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_rotated_bricks_slab` | mined rechiseledae:sky_stone_block_rotated_bricks_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_rotated_bricks_slab_connecting` | mined rechiseledae:sky_stone_block_rotated_bricks_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_rotated_bricks_stairs` | mined rechiseledae:sky_stone_block_rotated_bricks_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_rotated_bricks_stairs_connecting` | mined rechiseledae:sky_stone_block_rotated_bricks_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_small_bricks_connecting` | mined rechiseledae:sky_stone_block_small_bricks_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_small_bricks_slab_connecting` | mined rechiseledae:sky_stone_block_small_bricks_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_small_bricks_stairs_connecting` | mined rechiseledae:sky_stone_block_small_bricks_stairs_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_smooth` | mined rechiseledae:sky_stone_block_smooth |
| Sky stone variants | `rechiseledae:sky_stone_block_smooth_slab` | mined rechiseledae:sky_stone_block_smooth_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_smooth_stairs` | mined rechiseledae:sky_stone_block_smooth_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_squares` | mined rechiseledae:sky_stone_block_squares |
| Sky stone variants | `rechiseledae:sky_stone_block_squares_slab` | mined rechiseledae:sky_stone_block_squares_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_squares_stairs` | mined rechiseledae:sky_stone_block_squares_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_tiles` | mined rechiseledae:sky_stone_block_tiles |
| Sky stone variants | `rechiseledae:sky_stone_block_tiles_connecting` | mined rechiseledae:sky_stone_block_tiles_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_tiles_slab` | mined rechiseledae:sky_stone_block_tiles_slab |
| Sky stone variants | `rechiseledae:sky_stone_block_tiles_slab_connecting` | mined rechiseledae:sky_stone_block_tiles_slab_connecting |
| Sky stone variants | `rechiseledae:sky_stone_block_tiles_stairs` | mined rechiseledae:sky_stone_block_tiles_stairs |
| Sky stone variants | `rechiseledae:sky_stone_block_tiles_stairs_connecting` | mined rechiseledae:sky_stone_block_tiles_stairs_connecting |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [rechiseled](rechiseled.md), [supermartijn642s-core-lib](supermartijn642s-core-lib.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `rechiseledae-1.0.1-neoforge-mc1.21.1.jar` (`META-INF/neoforge.mods.toml`, `rechiseledae.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/rechiseled-applied-energistics-2/main/com/supermartijn642/rechiseled/ae/chiseling_pattern/ChiselingPatternEncoderBlockEntity.java`.
- Runtime data: `docs/mods/reference/data/rechiseled-applied-energistics-2.tsv` (248 rows).
