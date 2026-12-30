+++
path = "mods/unusual-end.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# unusual-end

Unusual End (`unusualend`, `unusualend-2.3.1b.jar`, `both` sides) expands The End with 2 biomes (`gloopstone_lands`, `warped_reef`), 10 structures, 18 living entities (incl. the 500 HP Endstone Golem and EnderBlob Queen [In Dev] bosses), 9 effects, 8 enchantments, Curios relics/spirit masks, Teleportation Anchors, and 300 items/blocks.

Required dependencies: `blueprint`. Registers Wandering Trader offers (`UnusualEndForgeEvents.java:142`).

## In this pack

- **`lead-leylines-load-fixes` overrides:**
  - Fixes **13** Farmer's Delight / cutting recipes under `data/unusualend/recipe/` (`blob_stew_farmer_delight`, `carved_squash_farmer_delight`, `chorus_juice_farming_delight`, `chorus_{petals,planks,slab,stairs}_via_cutting`, `chorus_tea_farming_delight`, `ender_stew_farming_delight`, `small_squash_farmer_delight`, `stripped_chorus_cane_block_compa`, `warped_squash_farmer_delight`, `warped_stew_farming_delight`).
  - Fixes `data/blueprint/tags/trim_material/generates_overrides.json` to reference the 4 real trim material IDs (`citrine_material`, `pearlescent_material`, `prismatic_material`, `shiny_material`) instead of plain item IDs.
- **`lead-leylines-orphan-loot` overrides:** Empties `data/unusualend/loot_table/blocks/{celestial_fluid,warped_endstone_sprouts}.json`.
- **Default config (`.cache/mod-reference/server-config/unusualend-common.toml`):** `Endermite Infestation Probability = 8.0`, `Frequent Endermite Infestation Probability = 20.0`, `Chorus Helmet Trigger Probability = 20.0` (`8.0` max dodged), `Void Totem Altitude = -1.0`, `Can Everlasting be obtained = true`, `Prismatic Mirror = 6000`t cd, `Totem of the Void = 120`t cd, `Mirror requiere Anchor = true`, `Totems requiere Anchor = false`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/unusualend/{structure_toggle_config,structure_placement_config}.json5` enable all 10 structures.
- **Client asset issues:** `docs/mods/known-client-asset-issues.md:31` documents 24 errors across 12 broken model references (11 `minecraft:` refs + `unusualend:block/cracked_small_eggs`).

### Problems found

- **Vanilla Endermite loot table override:** Ships `data/minecraft/loot_table/entities/endermite.json` (the other 5 tables under `data/minecraft/loot_table/` are custom Unusual End names).
- **Incomplete / dev boss:** `unusualend:enderblob_queen` is literally named `EnderBlob Queen [In Dev]`.
- **Broken model refs (client):** Logged in `docs/mods/known-client-asset-issues.md:31`.
- **No Armageddon tier lock:** Unusual End weapons/armor/relics are not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.

## Technical behaviour

- **3 common mixins (`mixins.unusualend.json`):** `ChorusFlowerBlockMixin` & `ChorusPlantBlockMixin` (let chorus survive on Unusual End blocks), `ItemEntityMixin` (implements `unusualend:everlasting` preventing item despawn).
- **Curios (`data/curios/tags/item/`):** `bracelet` (`citrine_amulet`), `charm` (`blazing_orb`, `golem_orb`, `withering_orb`, `shulker_orb`, `void_totem`), `head` (spirit masks incl. `spirit_{smile,malice,grim,mania,twist,vice}_helmet`).
- **Wandering Trader:** `UnusualEndForgeEvents.registerWanderingTrades` hooks `WandererTradesEvent`.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Gloopstone Lands | `unusualend:gloopstone_lands` | Biome | In `minecraft:the_end` & `quantum_quarry_end`. |
| Warped Reef | `unusualend:warped_reef` | Biome (temp `0.5`) | In `minecraft:the_end` & `quantum_quarry_end`. |
| Ancient End Tower | `unusualend:ancient_end_tower` | minecraft:jigsaw, surface_structures | ancient_end_tower spacing 68/66; 1 biomes: minecraft:end_highlands |
| Chorus Cane | `unusualend:chorus_cane` | minecraft:jigsaw, surface_structures | chorus_cane spacing 14/10; 1 biomes: minecraft:end_highlands |
| End House | `unusualend:end_house` | minecraft:jigsaw, surface_structures | end_house spacing 60/58; 1 biomes: minecraft:end_highlands |
| Firefly Nest | `unusualend:firefly_nest` | minecraft:jigsaw, surface_structures | firefly_nest spacing 30/10; 1 biomes: minecraft:end_highlands |
| Flying End Ship | `unusualend:flying_end_ship` | minecraft:jigsaw, surface_structures | flying_end_ship spacing 80/70; 1 biomes: minecraft:small_end_islands |
| Gloopy Nest | `unusualend:gloopy_nest` | unusualend:void_limited_jigsaw, surface_structures | gloopy_nest spacing 8/6; 1 biomes: gloopstone_lands |
| Small Gloopy Ruins | `unusualend:small_gloopy_ruins` | unusualend:void_limited_jigsaw, surface_structures | small_gloopy_ruins spacing 6/4; 1 biomes: gloopstone_lands |
| Wanderer Island | `unusualend:wanderer_island` | minecraft:jigsaw, surface_structures | wanderer_island spacing 80/70; 1 biomes: minecraft:small_end_islands |
| Warped Flying End Ship | `unusualend:warped_flying_end_ship` | minecraft:jigsaw, surface_structures | warped_flying_end_ship spacing 22/20; 1 biomes: warped_reef |
| Warped Station | `unusualend:warped_station` | minecraft:jigsaw, fluid_springs | warped_station spacing 14/8; 1 biomes: warped_reef |

## Bosses, raids and events

| Name | ID | Stats | Notes |
| --- | --- | --- | --- |
| Endstone Golem | `unusualend:endstone_golem` | 500 HP, 8 dmg, 20 armor | Boss encounter. |
| EnderBlob Queen [In Dev] | `unusualend:enderblob_queen` | 500 HP, 10 dmg, 30 armor | Marked `[In Dev]` in lang. |
| Ender Trapper | `unusualend:endstone_trapper` | 100 HP, 4 dmg, 3 armor | Miniboss / heavy mob. |

## Creatures and NPCs

| Name | ID | Stats | Spawn / placement |
| --- | --- | --- | --- |
| Structure Updater | `unusualend:block_updater` | monster, health 10, damage 3 | placed in updater |
| Bluk | `unusualend:bluk` | monster, health 4, damage 1, armor 10 | spawns in 1 biomes: warped_reef; structure spawns warped_flying_end_ship |
| Bolok | `unusualend:bolok` | monster, health 6, damage 1, armor 20 | spawns in 1 biomes: warped_reef; structure spawns warped_flying_end_ship; placed in warped... |
| Dragling | `unusualend:dragling` | monster, health 15, damage 3, armor 0.5 | placed in end_house, end_house_04, end_house_05 (+7) |
| Enderblob | `unusualend:ender_blob` | monster, health 24, damage 4 | spawns in 1 biomes: gloopstone_lands |
| Flampyr | `unusualend:ender_firefly` | monster, health 40 | placed in firefly_nest |
| Enderbulb | `unusualend:enderbulb` | monster, health 48, damage 4, armor 4 | spawns in 1 biomes: gloopstone_lands |
| Glub | `unusualend:glub` | monster, health 20, damage 1, armor 8 | spawns in 1 biomes: warped_reef; placed in warped_station |
| Small Enderbulb | `unusualend:small_enderbulb` | monster, health 12, damage 3 | spawns in 1 biomes: gloopstone_lands; placed in gloopy_citadel |
| Spunkler | `unusualend:spunkler` | monster, health 30, armor 10 | spawns in 1 biomes: warped_reef; structure spawns warped_flying_end_ship; placed in warped... |
| Tamed Dragling | `unusualend:summoned_dragling` | monster, health 20, damage 3, armor 1 | Summoned / structure |
| Undead Enderling | `unusualend:undead_enderling` | monster, health 30, damage 4 | spawns in 4 biomes: minecraft:end_barrens, minecraft:end_midlands, minecraft:small_end_isl... |
| Void Explosive | `unusualend:void_bomb` | monster, health 80, damage 1, armor 80 | Summoned / structure |
| Void Crack | `unusualend:void_crack` | monster, health 10 | placed in gloopstone_nest, gloopy_citadel |
| Warped Balloon | `unusualend:warped_balloon` | monster, health 10 | Summoned / structure |

Helper / projectile entities (`entity-other`): `unusualend:{benevolent_leeching_charge_projectile,bond_leeching_charge_projectile,leeching_charge_projectile,phantom_arrow_projectile,shiny_grenade_projectile,void_arrow_projectile,wandering_pearl_projectile,warped_balloon_proj}`.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Breach Linked | `unusualend:breach_linked` | Status effect. |
| Crystallization | `unusualend:crystallization` | Status effect. |
| Disruption | `unusualend:disruption` | Status effect. |
| Ender Infection | `unusualend:ender_infection` | Status effect. |
| Heaviness | `unusualend:heaviness` | Status effect. |
| Serenity | `unusualend:serenity` | Status effect. |
| Spectral Stride | `unusualend:spectral_stride` | Status effect. |
| Swift Strikes | `unusualend:swift_strikes` | Status effect. |
| Warped Tenacity | `unusualend:warped_tenacity` | Status effect. |
| Arcane Recovery | `unusualend:arcane_recovery` | max level 3 (on #unusualend:arcane_enchantable). |
| Benevolence | `unusualend:benevolence` | max level 1 (on #unusualend:leeching_wand_enchantable). |
| Bolok's Fury | `unusualend:boloks_fury` | max level 3 (on #unusualend:bolok_enchantable). |
| Bolok's Head | `unusualend:boloks_head` | max level 3 (on #minecraft:enchantable/head_armor). |
| Bolok's Wings | `unusualend:boloks_wings` | max level 3 (on #unusualend:elytra_enchantable). |
| Bonding | `unusualend:bonding` | max level 1 (on #unusualend:leeching_wand_enchantable). |
| Everlasting | `unusualend:everlasting` | max level 1 (on #minecraft:enchantable/armor). |
| Joust | `unusualend:joust` | max level 2 (on #unusualend:spear_enchantable). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Mob spawn eggs | `unusualend:*_spawn_egg` | All 12 creative spawn eggs. |
| Items (1) | `unusualend:{ancient_armor_trim_smithing_template,ancient_encased_end_stone,ancient_encased_purpur,ancient_podium,ancient_shard,ancient_shortbow,ancient_sword,blazing_orb,blob_stew,blooming_chorus_cane,bluk_au_chocolat,bluk_bucket,bluk_skewer,bolok_bucket,bolok_fin,bolok_research_notes,bolok_scale,bolok_scale_block}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (2) | `unusualend:{bouncy_dagger,bouncy_gloopslate,bouncy_gloopstone,budding_citrine,building_inhibitor,carved_warped_squash,central_pedestal,charged_gloopstone,chiseled_endstone_builder,chiseled_endstone_dragon,chiseled_endstone_friendship,chiseled_endstone_scared,chiseled_endstone_us,chiseled_endstone_work,chiseled_glass,chiseled_glass_pane,chiseled_gloopstone_bricks,chiseled_gneiss_brick}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (3) | `unusualend:{chiseled_polished_gloopslate,chiseled_polished_purpur_tiles,chiseled_polished_warped_stone,chorus_cane,chorus_cane_block,chorus_cane_flower,chorus_flute,chorus_fungus,chorus_helmet,chorus_juice,chorus_nest_fence_gate,chorus_nest_mosaic,chorus_nest_mosaic_fence,chorus_nest_mosaic_slab,chorus_nest_mosaic_stairs,chorus_nest_planks,chorus_nest_planks_door,chorus_nest_slab}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (4) | `unusualend:{chorus_nest_stairs,chorus_nest_trapdoor,chorus_petal,chorus_petals_block,chorus_pie,chorus_roots,chorus_tea,citrine_amulet,citrine_block,citrine_bud,citrine_candle,citrine_chunk,citrine_cluster,citrine_gum,citrine_pillar,citrine_totem,condensed_citrine_block,cooked_bluk}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (5) | `unusualend:{cooked_bolok_fin,cracked_endermite_eggs,cracked_lens_hardglass,creative_health_boost,creative_serenity,creative_swift_strikes,crystal_catalyst,crystal_flower,crystal_torch,disc_fragment_flying_ships,dragling_plush,dragon_lamp,dripping_gloopstone,end_blob,end_blob_jelly,ender_firefly_egg,ender_stew,enderblob_block}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (6) | `unusualend:{enderblob_moult,enderblob_moult_block,enderblob_moult_brick_slab,enderblob_moult_brick_stairs,enderblob_moult_bricks,enderblob_moult_wall,enderblob_shield,enderbulb_lens,enderfirefly_bucket,enderling_scrap,endermite_eggs,endstone_pillar,endstone_sprouts,endstone_tiles,fading_block,firefly_bulb,floating_pouch,flower_pot_cane}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (7) | `unusualend:{flower_pot_chorus_fungus,flower_pot_chorus_roots,flower_pot_crystal_flower,flower_pot_gloopy_bush,flower_pot_gloopy_tendrils,flower_pot_purpur_grass,flower_pot_shiny_spirea,flower_pot_warped_bush,flowering_gloopy_pile,flowering_purpur_grass,gloopilon_bulb,gloopilon_seeds,gloopilon_slice,gloopilon_stem,gloopslate,gloopslate_bricks,gloopslate_bricks_slab,gloopslate_bricks_stairs}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (8) | `unusualend:{gloopslate_pedestral,gloopstone,gloopstone_brick_slab,gloopstone_brick_stairs,gloopstone_brick_wall,gloopstone_bricks,gloopstone_lamp,gloopstone_lantern,gloopstone_tiles,gloopy_bush,gloopy_endstone,gloopy_tendrils,gloopy_urn,glub_bucket,gneiss,gneiss_brick_slab,gneiss_brick_stairs,gneiss_brick_wall}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (9) | `unusualend:{gneiss_bricks,gneiss_pile,gneiss_pillar,golem_altar,golem_orb,grown_warped_bush,healing_lantern,infested_end_stone,infused_end_stone_tiles,infuser_infos,large_citrine_bud,leeching_wand,lens_hardglass,lurker_sludge,lurker_spine,music_disc_endstone_golem_theme,music_disc_flying_ships,music_disc_queen}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (10) | `unusualend:{pearlescent_axe,pearlescent_block,pearlescent_hoe,pearlescent_infuser,pearlescent_ingot,pearlescent_pickaxe,pearlescent_ring,pearlescent_shovel,pearlescent_sword,pearlescent_upgrade_smithing_template,phantom_arrow,phantom_membrane_block,polished_citrine,polished_citrine_tiles,polished_gloopslate,polished_gloopslate_slab,polished_gloopslate_stairs,polished_gloopstone}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (11) | `unusualend:{polished_gloopstone_slab,polished_gloopstone_stairs,polished_gneiss,polished_gneiss_slab,polished_gneiss_stairs,polished_purpur,polished_purpur_brick_slab,polished_purpur_brick_stairs,polished_purpur_bricks,polished_purpur_slab,polished_purpur_stairs,polished_purpur_tiles,polished_purpur_tiles_lantern,polished_purpur_tiles_slab,polished_purpur_tiles_stairs,polished_raw_purpur_brick_wall,polished_warped_stone,polished_warped_stone_slab}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (12) | `unusualend:{polished_warped_stone_stairs,prismalite_block,prismalite_gem,prismalite_shard,prismalitic_gloopslate,prismatic_gum,prismatic_mirror,prismatic_pearl,prismatic_pearl_display,purpur_embedded_end_stone,purpur_grass,purpur_tank,raw_bluk,raw_purpur_block,raw_purpur_block_slab,raw_purpur_block_stairs,raw_purpur_wall,rooted_raw_purpur}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (13) | `unusualend:{scale_horse_armor,shiny_charge,shiny_crystal,shiny_crystal_block,shiny_crystal_bricks,shiny_crystal_tile_stairs,shiny_crystal_tiles,shiny_crystal_tiles_slab,shiny_gloopstone,shiny_gum,shiny_spirea,shulker_orb,shulker_shooter,small_warped_algae,small_warped_squash,spectral_block,spectral_cloth,spectral_leggings}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (14) | `unusualend:{spirit_grim_helmet,spirit_malice_helmet,spirit_mania_helmet,spirit_smile_helmet,spirit_twist_helmet,spirit_vice_helmet,squash_o_lantern,stabilised_void,stripped_chorus_cane_block,stripped_chorus_nest_planks,stripped_chorus_nest_slab,stripped_chorus_nest_stairs,teleportation_anchor,void_explosive,void_mirror,void_particles_block,void_rune,void_totem}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (15) | `unusualend:{wandering_pearl,wandering_stew,warped_algae,warped_anchor,warped_balloon,warped_berries,warped_boots,warped_bubble,warped_bush,warped_chest,warped_chestplate,warped_end_stone,warped_infusion,warped_lamp,warped_lantern,warped_moss,warped_potion,warped_spear}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |
| Items (16) | `unusualend:{warped_spores,warped_sprouts,warped_squash,warped_squash_wedge,warped_stew,warped_stone,warped_stone_brick_wall,warped_stone_bricks,warped_stone_bricks_slab,warped_stone_bricks_stairs,warped_stone_embedded_citrine,warped_stone_pillar,warped_stone_tiles,warped_stone_tiles_slab,warped_stone_tiles_stairs,warping_waystone,weak_end_stone_bricks,withering_orb}` | 300 items total incl. eggs; full details in `unusual-end.tsv`. |

## Integrations

- **Dependencies:** `blueprint`.
- **Stacks with:** [betterend-neoforge](betterend-neoforge.md), `nullscape`.
- **Pack overrides:** `lead-leylines-load-fixes` (13 recipes + Blueprint trim tag) and `lead-leylines-orphan-loot` (2 block loot tables).

## Needs a runtime test

- Confirm whether `unusualend`'s `data/minecraft/loot_table/entities/endermite.json` override drops cleanly alongside other mods.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/unusual-end/main/`: `ChorusFlowerBlockMixin.java`, `ChorusPlantBlockMixin.java`, `ItemEntityMixin.java`, `UnusualEndForgeEvents.java`.
- Configs & pack files: `.cache/mod-reference/server-config/unusualend-common.toml`, `cristellib/unusualend/*.json5`, `pack/global_packs/required_data/lead-leylines-load-fixes/**`, `pack/global_packs/required_data/lead-leylines-orphan-loot/**`, `docs/mods/known-client-asset-issues.md:31`.
- Jar data: `unusualend-2.3.1b.jar` (`data/minecraft/loot_table/*`, `data/curios/tags/item/*`).
- Runtime data: `docs/mods/reference/data/unusual-end.tsv`.
