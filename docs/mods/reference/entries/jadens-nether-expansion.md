+++
path = "mods/jadens-nether-expansion.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# jadens-nether-expansion

Jaden's Nether Expansion (`netherexp`, `Jadens-Nether-Expansion-2.4.1.jar`, `both` sides) overhauls The Nether with `netherexp:black_ice_glaciers`, 4 structures (`chapel`, `devils_misfortune`, `mega_fossil`, `mega_fossil_campsite`), 8 living entities (incl. Stampede, Banshee, Vessel, Apparition, Ecto Slab, Carcass), 21 antidotes, 27 status effects, 4 shotgun enchantments, 16 special blocks, and 253 items/blocks. Bundles `biolith`.

Required dependencies: `elysium_api`, `lodestone`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **`lead-leylines-load-fixes` overrides (9 `netherexp` files + 2 Delight files):**
  - Advancements: `advancement/nether/soul_sand_valley/big_brain_time.json`, `advancement/recipes/misc/warphopper_fur_paper.json`.
  - Recipes: `cooking/iron_nugget_from_iron_scrap{,_blasting}.json`, `igneous_reeds_orange_dye.json`, `stonecutting/from_pale_soul_slate/indented.json`, `warphopper_fur_paper.json` (plus `jadensnetherexpansiondelight/recipe/{blue,red}_scale_fungus_roll.json`).
  - Tags: `tags/block/fossil_ore_convertible.json`, `tags/worldgen/biome/soul_has_feature/ecto_soul_sand.json`.
- **Default startup config (`netherexp-startup.toml`):** `enableJNESplashTexts = true`, `redSplashText = true`, `profanity = "CENSORED"`, `developerMode = false`.
- **Default common config (`netherexp-common.toml`):** `netherWorldGenOverhaul = true` (notes Amplified Nether overrides it if installed), `improvedNetherBiomeSource = true` (BETA `MosaicBiomeSource`), `removeSoulSpeedEnchantment = true`, `stackablePotions = true` (stack to `16`), `tweakObtainingTearsMusicDisc = true`, `ectoplasmFreezes = true`, `ectoplasmRustsNetherite = true`, `silverParanormalDamageMultiplier = 1.8`, `blackIceGlaciers = true`, `brazierChestRefillCooldown = 3600`s, `ciergeOfTreacheryCompletionCooldown = 1800`s.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/netherexp/{structure_toggle_config,structure_placement_config}.json5` enable `chapel`, `devils_misfortune`, `mega_fossil`, `mega_fossil_campsite`, and `sanctum`.

### Problems found

- **Global vanilla gameplay overrides:** `removeSoulSpeedEnchantment = true` strips Soul Speed everywhere; `stackablePotions = true` stacks potions to 16; `ectoplasmRustsNetherite = true` damages/rusts Netherite in ectoplasm; `tweakObtainingTearsMusicDisc = true` changes the Tears music disc source to Overworld Ghast kills.
- **Vanilla recipe overrides:** Ships `data/minecraft/recipe/magma_block.json` and `data/minecraft/recipe/red_nether_bricks.json`.
- **No Armageddon tier lock:** JNE shotguns and weapons are not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **BETA biome source:** `improvedNetherBiomeSource = true` enables Elysium API's Voronoi `MosaicBiomeSource` (noted BETA in config comment).

## Technical behaviour

- **Mixins (`netherexp.mixins.json`, 21 common + 11 client):** Portal particles/glow (`NetherPortalBlockMixin`, `PortalForcerMixin`), Nether cave carving (`NetherWorldCarverMixin`), soul-sand slowness bypass (`LivingEntityMixin`), crossbow/potion tweaks (`CrossbowItemMixin`, `PotionItemMixin`), plus client fog/particle/fire/splash renderers.
- **Global loot modifiers (`data/neoforge/loot_modifiers/global_loot_modifiers.json`):** `rift_armor_trim_smithing_template` (ruined portals), `porkchop_to_hogham`, and `cooked_porkchop_to_cooked_hogham`.
- **Apparition possession:** Apparitions (`24` HP) can possess mobs/gargoyles; defeated possessed mobs unleash apparitions back into the world.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Black Ice Glaciers | `netherexp:black_ice_glaciers` | Biome (temp `2`) | Sub-biome of Soul Sand Valley; also in `quantum_quarry_nether`. |
| Chapel | `netherexp:chapel` | elysium_api:multilayered_jigsaw, underground_structures | chapel spacing 60/20; 8 biomes: minecraft:crimson_forest, minecraft:nether_wastes, minecra... |
| Devils Misfortune | `netherexp:devils_misfortune` | elysium_api:multilayered_jigsaw, underground_structures | devils_ruins spacing 60/16; 1 biomes: minecraft:nether_wastes |
| Mega Fossil | `netherexp:mega_fossil` | elysium_api:multilayered_jigsaw, underground_structures | mega_fossils spacing 6/2; 2 biomes: minecraft:soul_sand_valley, black_ice_glaciers |
| Mega Fossil Campsite | `netherexp:mega_fossil_campsite` | elysium_api:multilayered_jigsaw, underground_structures | mega_fossils spacing 6/2; 2 biomes: minecraft:soul_sand_valley, black_ice_glaciers |

## Creatures and NPCs

| Name | ID | Stats | Spawn / placement |
| --- | --- | --- | --- |
| Antidote | `netherexp:antidote` | misc | placed in sanctum/church_center |
| Apparition | `netherexp:apparition` | monster, health 24, damage 4 | spawns in 2 biomes: minecraft:soul_sand_valley, black_ice_glaciers; placed in sanctum/aren... |
| Banshee | `netherexp:banshee` | monster, health 20, damage 6 | placed in sanctum/arena/bland_adventure, sanctum/arena/bland_apocalypse, sanctum/arena/bla... |
| Carcass | `netherexp:carcass` | misc, health 30, damage 5 | placed in sanctum/arena/bland_adventure, sanctum/arena/bland_apocalypse, sanctum/arena/bla... |
| Ecto Slab | `netherexp:ecto_slab` | monster, health 15, damage 4 | spawns in 2 biomes: minecraft:soul_sand_valley, black_ice_glaciers; placed in sanctum/aren... |
| Stampede | `netherexp:stampede` | monster, health 80, damage 8 | spawns in 2 biomes: minecraft:soul_sand_valley, black_ice_glaciers |
| Vessel | `netherexp:vessel` | monster, health 24, damage 2 | spawns in 2 biomes: minecraft:soul_sand_valley, black_ice_glaciers; structure spawns mega_... |
| Wisp | `netherexp:wisp` | ambient, health 2, damage 2 | Special / spawned |

Helper / projectile entities (`entity-other`): `netherexp:{antidote_effect_cloud,black_icicle,phasmo_arrow,phasmo_pellet,portal_glow,shotgun_pellet,slug_pellet,will_o_wisp}`.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Counterforce | `netherexp:counterforce` | max level 1 (on #netherexp:enchantable/shotgun). |
| Longshot | `netherexp:longshot` | max level 2 (on #netherexp:enchantable/shotgun). |
| Recoil | `netherexp:recoil` | max level 3 (on #netherexp:enchantable/shotgun). |
| Volley | `netherexp:volley` | max level 4 (on #netherexp:enchantable/shotgun). |
| Status effects (1) | `netherexp:{absorption_immunity,betrayed,darkness_immunity,fire_resistance_immunity,haste_immunity,hunger_immunity,infested_immunity,invisibility_immunity,jump_boost_immunity,levitation_immunity,luck_immunity,mining_fatigue_immunity,oozing_deterrent,poison_immunity,regeneration_immunity}` | 27 status effects (`netherexp`). |
| Status effects (2) | `netherexp:{resistance_immunity,slow_falling_immunity,slowness_immunity,soul_speed,speed_immunity,strength_immunity,unluck_immunity,water_breathing_immunity,weakness_immunity,weaving_deterrent,wind_charged_deterrent,wither_immunity}` | 27 status effects (`netherexp`). |
| Antidotes (1) | `netherexp:{absorption,awkward,darkness,decay,fire_resistance,haste,hunger,invisibility,leaping,levitation,mining_fatigue,poison,regeneration,resistance}` | 21 `netherexp:antidote` registry entries. |
| Antidotes (2) | `netherexp:{slow_falling,slowness,strength,swiftness,trial_traps,water_breathing,weakness}` | 21 `netherexp:antidote` registry entries. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `netherexp:{cerebrage_skull,claret_wall_hanging_sign,claret_wall_sign,ectoplasm,ectoplasm_cauldron,haze_block,potted_crimson_sporeshroom,potted_soul_swirls,potted_soul_torchflower,potted_warped_sporeshroom,sorrowsquash_stem,sorrowsquash_stem_plant,soul_torchflower_crop,tethered_bone_block,treacherous_fire,treacherous_wall_torch}` | 16 block entries (`jadens-nether-expansion.tsv`). |
| Mob spawn eggs | `netherexp:*_spawn_egg` | All 7 creative spawn eggs. |
| Items (1) | `netherexp:{antidote,banshee_powder,banshee_rod,basalt_slab,basalt_stairs,basalt_wall,basaltic_geyser,black_ice,black_icicle,black_stained_redstone_lamp,blank_shotgun_shell,blotted_netherrack,blue_mixed_nether_bricks,blue_nether_brick_slab,blue_nether_brick_stairs,blue_nether_brick_wall,blue_nether_bricks,blue_stained_redstone_lamp}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (2) | `netherexp:{bone_fence,bone_pike,botanical_pottery_sherd,brazier_chest,brown_stained_redstone_lamp,burning_skull_block,burning_wither_skull_block,carved_sorrowsquash,cerebrage,cerebrage_claret_hyphae,cerebrage_claret_stem,cerebrage_kale,cerebrage_seeds,chiseled_quartz_pillar,chiseled_soul_slate_bricks,chiseled_soul_slate_tiles,cierge_of_treachery,cirripedia_gargoyle_statue}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (3) | `netherexp:{claret_button,claret_door,claret_fence,claret_fence_gate,claret_hanging_sign,claret_planks,claret_pressure_plate,claret_sign,claret_slab,claret_stairs,claret_trapdoor,cooked_hogham,cracked_quartz_bricks,cracked_soul_slate_bricks,crimson_nylium_path,crimson_sporeshroom,crimson_sprouts,cut_netherite_block}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (4) | `netherexp:{cut_netherite_pillar,cut_netherite_slab,cut_netherite_stairs,cyan_stained_redstone_lamp,damp_siltmarram,deception_pottery_sherd,discernment_glass,drifting_souls,dry_siltmarram,ecto_soul_sand,ectoplasm_bucket,eldritch_pottery_sherd,etched_soul_slate_bricks,etched_soul_slate_tiles,firearm_pottery_sherd,fossil_fuel,fossil_fuel_ore,fossil_ore}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (5) | `netherexp:{ghoul_gargoyle_statue,ghoul_o_lantern,glowcheese,gray_stained_redstone_lamp,green_stained_redstone_lamp,grenade_antidote,hogham,inscribed_panel,light_blue_stained_redstone_lamp,light_gray_stained_redstone_lamp,lightspores,lime_stained_redstone_lamp,magenta_stained_redstone_lamp,magma_cream_block,marionette_pottery_sherd,moist_siltmarram,music_disc_buckshot_wonderland,music_disc_cricket}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (6) | `netherexp:{nether_brick_pillar,nether_pizza,nether_pizza_slice,nether_wart_beard,netherite_grate,netherite_plated_block,netherite_plating,netherrack_brick_slab,netherrack_brick_stairs,netherrack_brick_wall,netherrack_bricks,netherrack_pillar,netherrack_tiles,nightspores,obfuscated_gargoyle_statue,occult_gargoyle_statue,ochre_frogmist,orange_stained_redstone_lamp}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (7) | `netherexp:{ossified_gargoyle_statue,pale_soul_slate,pearlescent_frogmist,petrified_swirls,phase_gargoyle_statue,phasmo_arrow,phasmo_shard,phasmo_shotgun_shell,phasmo_slab,pink_stained_redstone_lamp,polished_basalt_brick_slab,polished_basalt_brick_stairs,polished_basalt_brick_wall,polished_basalt_bricks,polished_basalt_slab,polished_basalt_stairs,polished_basalt_wall,polished_blackstone_fence}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (8) | `netherexp:{polished_blackstone_pillar,pump_charge_shotgun,pump_charge_upgrade_smithing_template,purple_stained_redstone_lamp,pyroclast,pyroclast_crusts,pyroclast_slab,pyroclast_stairs,pyroclast_wall,quartz_crystal,quartz_crystal_block,red_mixed_nether_bricks,red_stained_redstone_lamp,rift_armor_trim_smithing_template,roasted_bone,rusty_cut_netherite_block,rusty_cut_netherite_pillar,rusty_cut_netherite_slab}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (9) | `netherexp:{rusty_cut_netherite_stairs,rusty_netherite_grate,rusty_netherite_plated_block,sanctum_compass,sculk_grinder,sealed_gargoyle_statue,sealed_pottery_sherd,shotgun_barrel,shotgun_core,shotgun_fist,shotgun_shell,shroomnight,silt,silt_flint_ore,skeleton_skull_candle,skull_block,skull_on_a_stick,slug_shotgun_shell}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (10) | `netherexp:{smooth_netherrack,smooth_netherrack_slab,smooth_netherrack_stairs,smooth_netherrack_wall,sorroweed,sorrowsquash,soul_burning_skull_block,soul_burning_wither_skull_block,soul_candle,soul_glass,soul_magma_block,soul_path,soul_permafrost,soul_skeleton_skull_candle,soul_slate,soul_slate_brick_pillar,soul_slate_brick_slab,soul_slate_brick_stairs}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (11) | `netherexp:{soul_slate_brick_wall,soul_slate_bricks,soul_slate_slab,soul_slate_stairs,soul_slate_tile_slab,soul_slate_tile_stairs,soul_slate_tile_wall,soul_slate_tiles,soul_slate_wall,soul_soil_layer,soul_swirls,soul_torchflower,souled_geyser,spark_of_treachery,spectre_pottery_sherd,spirit_armor_trim_smithing_template,stacked_bone_slab,stacked_bone_stairs}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (12) | `netherexp:{stacked_bones,stacked_wither_bone_slab,stacked_wither_bone_stairs,stacked_wither_bones,stridite,stripped_claret_hyphae,stripped_claret_stem,suspicious_soul_sand,thin_black_ice,trample_gargoyle_statue,treacherous_burning_skull_block,treacherous_burning_wither_skull_block,treacherous_campfire,treacherous_candle,treacherous_gargoyle_statue,treacherous_lantern,treacherous_skeleton_skull_candle,treacherous_torch}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (13) | `netherexp:{treacherous_wax,treacherous_wax_block,twisting_helix,twisting_ivy,twisting_polished_blackstone_brick_slab,twisting_polished_blackstone_brick_stairs,twisting_polished_blackstone_brick_wall,twisting_polished_blackstone_bricks,valor_armor_trim_smithing_template,verdant_frogmist,warped_nylium_path,warped_sporeshroom,warped_wart,warped_wart_beard,waxen_soul_glass,weeping_helix,weeping_ivy,weeping_polished_blackstone_brick_slab}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |
| Items (14) | `netherexp:{weeping_polished_blackstone_brick_stairs,weeping_polished_blackstone_brick_wall,weeping_polished_blackstone_bricks,white_stained_redstone_lamp,will_o_wisp,wisp_bottle,wither_bone_block,wither_skull_block,wraithing_flesh,wraithing_lesion,wretched_gargoyle_statue,yellow_stained_redstone_lamp}` | 253 items total incl. eggs; full details in `jadens-nether-expansion.tsv`. |

## Integrations

- **Dependencies:** `elysium_api`, `lodestone`, bundled `biolith`.
- **Companion addon:** [jadens-nether-expansion-delight](jadens-nether-expansion-delight.md).
- **Stacks with:** [betternether-neoforge](betternether-neoforge.md) (`docs/mods/nether.md`).
- **Pack overrides:** `lead-leylines-load-fixes` (9 `netherexp` files + 2 Delight recipes).

## Needs a runtime test

- Confirm `improvedNetherBiomeSource = true` (`MosaicBiomeSource`) and Amplified Nether / BetterNether generate cleanly together.
- Decide whether `removeSoulSpeedEnchantment = true` and `ectoplasmRustsNetherite = true` match intended pack balance.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/jadens-nether-expansion/main/`: `NetherPortalBlockMixin.java`, `PortalForcerMixin.java`, `NetherWorldCarverMixin.java`, `LivingEntityMixin.java`, `CrossbowItemMixin.java`, `PotionItemMixin.java`.
- Jar data: `Jadens-Nether-Expansion-2.4.1.jar` (`data/minecraft/recipe/*`, `data/netherexp/loot_modifiers/*`).
- Configs & pack files: `.cache/mod-reference/server-config/netherexp-{startup,common}.toml`, `cristellib/netherexp/*.json5`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/netherexp/**`.
- Runtime data: `docs/mods/reference/data/jadens-nether-expansion.tsv`.
