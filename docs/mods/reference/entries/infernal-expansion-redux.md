+++
path = "mods/infernal-expansion-redux.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# infernal-expansion-redux

Infernal Expansion Redux (`infernalexp`, `infernalexp-neoforge-1.21.1-0.3.22.jar`, `both` sides) adds 2 Nether biomes (`delta_shores`, `glowstone_canyon`), 1 structure (`heaven_portal`), 5 Nether creatures (`blindsight`, `glowsilk_moth`, `glowsquito`, `voline`, `warpbeetle`), 4 tongue-whip enchantments, 2 effects (`luminous`, `warped`), 6 special blocks, and 93 items/blocks (luminous wood, dullstone, dimstone, glowsilk bow, blindsight tongue whip, mob buckets).

Required dependencies: `lithostitched`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `infernalexp` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default config (`.cache/mod-reference/server-config/infernalexp.json`):** `geyserSteamHeight = 8`, `volineTurnIntoGeyser = true`, `volineMagmaCreamAmount = 3`, `luminousFungusActivateDistance = 4.0`, `glowsilkBowSpeed = 1.0`, `glowsquitoBlockSucking = true`, `blindsightExtinguishFire = true`, `blindsightEatBabyMobs = true`, `enablePlantedQuartz = true`, `enableBuriedBone = true`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/infernalexp/{structure_toggle_config,structure_placement_config}.json5` enable `heaven_portal` (`8/4` pre-Structurify; runtime `16/8`).

### Problems found

- **Vanilla sign loot overrides:** Ships `data/minecraft/loot_table/blocks/crimson_{hanging_,}sign.json`.
- **33 common + 5 client mixins:** Includes `MultiPackResourceManagerMixin` (virtual resource generation), `RuinedPortalStructureMixin` (blocks ruined portals in `glowstone_canyon`), `StriderMixin` (bucketing), `AnvilMenuMixin`, `BoneMealItemMixin`, `GlowstoneFeatureMixin`, `LivingEntityMixin`, and `registry.FireBlockMixin`.
- **`basalt_iron_ore` empty obtain:** `infernalexp:basalt_iron_ore` and `tab_icon` show empty `obtain` in `infernal-expansion-redux.tsv`.

## Technical behaviour

- **Key mixins (`infernalexp.mixins.json`):** `RuinedPortalStructureMixin` suppresses ruined portals in `glowstone_canyon`; `GlowstoneFeatureMixin` lets glowstone hang under dullstone; `StriderMixin` implements `IBucketable` for `strider_bucket`; `FireBlockMixin` hooks custom ignite odds; `MultiPackResourceManagerMixin` synthesizes missing dynamic resources.
- **Mob interactions:** `blindsight` eats baby mobs and extinguishes fire; `voline` turns into a geyser and sleeps when fed magma cream; `glowsquito` sucks blocks.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Delta Shores | `infernalexp:delta_shores` | Biome (temp `2`) | Nether biome (also in `quantum_quarry_nether`). |
| Glowstone Canyon | `infernalexp:glowstone_canyon` | Biome (temp `2`) | Nether biome (also in `quantum_quarry_nether`). |
| Heaven Portal | `infernalexp:heaven_portal` | `surface_structures`, spacing `16/8` | Single structure. |

## Creatures and NPCs

| Name | ID | Stats | Spawn |
| --- | --- | --- | --- |
| Blindsight | `infernalexp:blindsight` | 24 HP, 4 dmg | `glowstone_canyon` |
| Voline | `infernalexp:voline` | 20 HP, 1 dmg | `nether_wastes` |
| Glowsquito | `infernalexp:glowsquito` | 10 HP, 2 dmg | `glowstone_canyon` |
| Warpbeetle | `infernalexp:warpbeetle` | 10 HP, 2 dmg | `warped_forest` |
| Glowsilk Moth | `infernalexp:glowsilk_moth` | 6 HP | `delta_shores` (+2 biomes) |

Helper / projectile entities (`entity-other`): `infernalexp:{glowsilk_arrow,throwable_fire_charge,throwable_magma_cream}`.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Luminous | `infernalexp:luminous` | Status effect. |
| Warped | `infernalexp:warped` | Status effect. |
| Disarming | `infernalexp:disarming` | Enchantment (max III, `#infernalexp:enchantable/tongue_whip`). |
| Illuminating | `infernalexp:illuminating` | Enchantment (max II, `#infernalexp:enchantable/tongue_whip`). |
| Lashing | `infernalexp:lashing` | Enchantment (max V, `#infernalexp:enchantable/tongue_whip`). |
| Leaping | `infernalexp:leaping` | Enchantment (max I, `#infernalexp:enchantable/tongue_whip`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `infernalexp:{buried_bone,glowlight_fire,glowlight_wall_torch,luminous_wall_hanging_sign,luminous_wall_sign,planted_quartz}` | 6 block entries. |
| Mob spawn eggs | `infernalexp:*_spawn_egg` | All 5 creative spawn eggs. |
| Items (1) | `infernalexp:{basalt_iron_ore,basalt_sand,basalt_slab,basalt_stairs,basalt_wall,blindsight_tongue,blindsight_tongue_stew,blindsight_tongue_whip,chiseled_polished_basalt,chiseled_shimmer_stone_bricks,cracked_polished_basalt_bricks,crimson_fungus_cap,dimstone,dullrocks,dullstone,dullstone_button,dullstone_pressure_plate,dullthorns}` | 93 items total incl. eggs; full details in `infernal-expansion-redux.tsv`. |
| Items (2) | `infernalexp:{dullthorns_block,glimmer_gravel,glowcoke,glowlight_campfire,glowlight_glass,glowlight_glass_pane,glowlight_lantern,glowlight_torch,glowsilk_bow,glowsilk_cocoon,glowsilk_moth_bottle,glowsilk_string,hollowblight,hollowbright,hollowlight,hollownight,luminous_door,luminous_fungus}` | 93 items total incl. eggs; full details in `infernal-expansion-redux.tsv`. |
| Items (3) | `infernalexp:{luminous_fungus_cap,luminous_hanging_sign,luminous_hyphae,luminous_planks,luminous_planks_button,luminous_planks_fence,luminous_planks_fence_gate,luminous_planks_pressure_plate,luminous_planks_slab,luminous_planks_stairs,luminous_sign,luminous_stem,luminous_trapdoor,luminous_wart_block,magma_cube_bucket,music_disc_flush,phosphor_hollowlight,phosphor_shroomlight_tear}` | 93 items total incl. eggs; full details in `infernal-expansion-redux.tsv`. |
| Items (4) | `infernalexp:{polished_basalt_bricks,polished_basalt_bricks_slab,polished_basalt_bricks_stairs,polished_basalt_bricks_wall,polished_basalt_slab,polished_basalt_stairs,polished_basalt_wall,polished_dimstone,polished_dullstone,polished_glowstone,quartz_glass,quartz_glass_pane,shimmer_sand,shimmer_stone,shimmer_stone_bricks,shimmer_stone_bricks_slab,shimmer_stone_bricks_stairs,shimmer_stone_bricks_wall}` | 93 items total incl. eggs; full details in `infernal-expansion-redux.tsv`. |
| Items (5) | `infernalexp:{shimmer_stone_slab,shimmer_stone_stairs,shimmer_stone_wall,shroomblight_tear,shroombright_tear,shroomlight_tear,shroomnight_tear,strider_bucket,stripped_luminous_hyphae,stripped_luminous_stem,tab_icon,volatile_geyser,voline_bucket,warped_fungus_cap,warped_shell,waxed_glowstone}` | 93 items total incl. eggs; full details in `infernal-expansion-redux.tsv`. |

## Integrations

- **Dependencies:** `lithostitched`.
- **Stacks with:** [betternether-neoforge](betternether-neoforge.md), [jadens-nether-expansion](jadens-nether-expansion.md) (`docs/mods/nether.md`).
- **Soft tags:** `netherexp:tags/block`, `toughasnails:tags/`.

## Needs a runtime test

- Confirm Nether biome blending alongside BetterNether and Jaden's Nether Expansion.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/infernal-expansion-redux/main/`: `AnvilMenuMixin.java`, `BoneMealItemMixin.java`, `GlowstoneFeatureMixin.java`, `LivingEntityMixin.java`, `RuinedPortalStructureMixin.java`, `StriderMixin.java`, `MultiPackResourceManagerMixin.java`, `registry/FireBlockMixin.java`.
- Jar data: `infernalexp-neoforge-1.21.1-0.3.22.jar` (`data/minecraft/loot_table/blocks/crimson_*sign.json`).
- Configs: `.cache/mod-reference/server-config/infernalexp.json`, `cristellib/infernalexp/*.json5`.
- Runtime data: `docs/mods/reference/data/infernal-expansion-redux.tsv`.
