+++
path = "mods/forbidden-arcanus.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Forbidden and Arcanus

Forbidden and Arcanus (`forbidden_arcanus`, `forbidden_arcanus-1.21.1-2.6.2.jar`, `both` sides) adds the Hephaestus Forge multiblock and its 22 rituals, the Clibano combustion forge, Aureal/Blood/Soul/XP essences, Stella Arcanum, Edelwood and Aurum flora, Lost Souls, the Dark Trader, and endgame artifacts such as Eternal Stella and Tyr/Draco Arcanus armor. It registers 299 TSV IDs: 18 special blocks, 1 mob effect (`spectral_vision`), 1 enchantment (`soul_looting`), 4 living entities, 8 projectile/helper entities, 22 Hephaestus Forge rituals, and 245 items/blocks.

Required dependency: `valhelsia_core`.

## In this pack

- **Missing-tag load fix (`pack/global_packs/required_data/lead-leylines-load-fixes/data/forbidden_arcanus/tags/enchantment/modifier/soulbound_incompatible.json`):** Supplies an empty tag (`{"values": []}`) to clear the missing-tag load error tracked in `docs/mods/load-fixes-inventory.md:333`.
- **Gateway pearl recipe (`pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/recipe/gauntlet_of_rupture_pearl.json`):** Uses `forbidden_arcanus:eternal_stella` in the `lead_leylines:gauntlet_of_rupture` gate pearl recipe.
- **Progression recipes (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):**
  - Line `403`: Uses `forbidden_arcanus:mundabitur_dust`.
  - Lines `495,504,557`: Uses `forbidden_arcanus:eternal_stella` (line `495` creates `kubejs:fracture_seal_blood`).
- **Quests:** `pack/config/ftbquests/quests/chapters/act1_scorched_crucible.snbt:94` (`mundabitur_dust`); `magic_arcane_schools.snbt:130,135` (`mundabitur_dust`, `eternal_stella`).
- **Key common config (`.cache/mod-reference/server-config/forbidden_arcanus-common.toml`):** `stella_arcanum.explode = true`, `stella_arcanum.block_damage = true`, `stella_arcanum.explosion_radius = 3`; `boom_arrow.block_damage = false`, `boom_arrow.explosion_radius = 3`; `mundabitur_dust.charge_creeper = true`; `edelwood_ladder.speed = 2.0`.
- **Empty `obtain` items (55 in TSV):**
  - **17 Hephaestus Forge ritual outputs:** `boss_catcher`, `draco_arcanus_{boots,chestplate,helmet,leggings}`, `eternal_stella`, `ferrognetic_mixture`, `quantum_catcher`, `sea_prism`, `smelter_prism`, `soul_binding_crystal`, `terrastomp_prism`, `tyr_{boots,chestplate,helmet,leggings}`, `whirlwind_prism` (plus `quantum_injector` and 4 `upgrade_tier_{2,3,4,5}` rituals).
  - **38 non-ritual items:** 5 `edelwood_{lava,milk,powder_snow,water}_bucket` / `edelwood_oil` (fluid/in-world collection); `aureal_tank`, `aureal_wardstone`, `blood_test_tube`, `aurealic_obsidian_skull`, `eternal_obsidian_skull`, `magical_farmland`, `arcane_crystal_dust_speck`, `soul_crimson_stone`, `divine_pact`, `crescent_moon`, `xpetrified_orb`, and WIP/unobtainable items lacking jar recipes (`omega_arcoin` referenced only in `PedestalEffects.java`, `forbiddenomicon`, `desk`, `research_desk`, `mortar`, `mortem_{boots,chestplate,helmet,leggings}`, `draco_arcanus_{axe,hoe,pickaxe,scepter,shovel,staff,sword}`, `reinforced_deorum_{axe,blacksmith_gavel,hoe,pickaxe,shovel,sword}`).

### Problems found

- **Dead legacy plural and `forge:` tags in jar:** Ships 13 files under `data/forge/tags/{blocks,items}/` and 6 files under `data/minecraft/tags/{blocks,items}/`, all ignored on NeoForge 1.21.1.
- **Vanilla-namespaced recipes:** Ships `data/minecraft/recipe/ender_pearl.json` (4× `ender_pearl_fragment` → `minecraft:ender_pearl`) and `data/minecraft/recipe/combine_aureal_tank.json`.
- **Missing client textures/models (`docs/mods/known-client-asset-issues.md:34`):** `omega_arcoin` and the five `reinforced_deorum_*` tools are missing assets.
- **Stella Arcanum griefing:** `stella_arcanum.explode = true` and `stella_arcanum.block_damage = true` (`explosion_radius = 3`) cause ore-mining explosions that break blocks.
- **No Armageddon gear locks:** Draco Arcanus, Tyr, and Deorum equipment are not tagged into Armageddon tier locks.

## Technical behaviour

- **Mixins (`forbidden_arcanus.mixins.json`, `JAVA_16`):** 6 common mixins (`AccessorFireBlock`, `BubbleColumnBlockMixin`, `ItemEntityMixin`, `LivingEntityMixin`, `PlayerMixin`, `ServerPlayerGameModeMixin`) and 7 client mixins (`GlowParticleAccessor`, `LevelRendererAccessor`, `MultiPlayerGameModeMixin`, `ScreenMixin`, `client.GuiMixin`, `client.HugeExplosionParticleAccessor`, `client.MinecraftMixin`).
- **Global Loot Modifiers (14):** `artisan_relic_addition`, `bat_additions`, `blacksmith_gavel_ore_doubling`, `crimson_stone_addition`, `elementarium_addition`, `enderman_additions`, `ender_dragon_additions`, `end_city_treasure_additions`, `fiery_modifier`, `magical_farmland_crop_doubling`, `maledictus_pact`, `simple_dungeon_additions`, `spawner_additions`, `squid_additions` (registered via `data/neoforge/loot_modifiers/global_loot_modifiers.json`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Living entities | `forbidden_arcanus:{corrupt_lost_soul,dark_trader,enchanted_lost_soul,lost_soul}` | `lost_soul`, `corrupt_lost_soul`, `enchanted_lost_soul` (harvested for soul essence / phials), and `dark_trader` (`14.0` HP, `0.3` speed, emerging behavior via `DarkTraderSpawning`, `BROOK` default variant). |
| Projectiles & helpers (`entity-other`) | `forbidden_arcanus:{aureal_bottle,aureal_missile,boat,boom_arrow,chest_boat,crimson_lightning_bolt,draco_arcanus_arrow,energy_ball}` | 8 entities: `aureal_bottle`, `aureal_missile`, `boat`, `boom_arrow`, `chest_boat`, `crimson_lightning_bolt`, `draco_arcanus_arrow`, `energy_ball`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effect | `forbidden_arcanus:spectral_vision` | Highlights nearby entities/ores. |
| Enchantment | `forbidden_arcanus:soul_looting` | Increases soul drops from killed mobs. |
| Hephaestus Forge rituals | `forbidden_arcanus:{boss_catcher,draco_arcanus_boots,draco_arcanus_chestplate,draco_arcanus_helmet,draco_arcanus_leggings,eternal_stella,ferrognetic_mixture,quantum_catcher,quantum_injector,sea_prism,smelter_prism,soul_binding_crystal,terrastomp_prism,tyr_boots,tyr_chestplate,tyr_helmet,tyr_leggings,upgrade_tier_2,upgrade_tier_3,upgrade_tier_4,upgrade_tier_5,whirlwind_prism}` | 22 rituals spanning Tiers 1–5 (`upgrade_tier_2..5`, `eternal_stella`, `boss_catcher`, `quantum_catcher`, `quantum_injector`, `draco_arcanus_*`, `tyr_*`, prisms, `soul_binding_crystal`, `ferrognetic_mixture`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `forbidden_arcanus:{aurealic_obsidian_wall_skull,black_hole,clibano_center,clibano_corner,clibano_main_part,clibano_side_horizontal,clibano_side_vertical,cracked_obsidian_wall_skull,eternal_obsidian_wall_skull,fading_obsidian_wall_skull,fragmented_obsidian_wall_skull,obsidian_wall_skull,potted_aurum_sapling,potted_fungyss,potted_growing_edelwood,potted_yellow_orchid,upwind,whirlwind}` | 18 Clibano multiblock parts, wall skulls, `black_hole`, and potted plants. |
| Armor & skulls | `forbidden_arcanus:{aurealic_obsidian_skull,cracked_obsidian_skull,draco_arcanus_boots,draco_arcanus_chestplate,draco_arcanus_helmet,draco_arcanus_leggings,eternal_obsidian_skull,fading_obsidian_skull,fragmented_obsidian_skull,mortem_boots,mortem_chestplate,mortem_helmet,mortem_leggings,obsidian_skull,tyr_boots,tyr_chestplate,tyr_helmet,tyr_leggings}` | 18 items; full stats in `forbidden-arcanus.tsv`. |
| Clibano, forge, relics & misc (1) | `forbidden_arcanus:{apply_modifier_smithing_template,aquatic_dragon_scale,arcane_bone_meal,arcane_dragon_egg,arcane_polished_darkstone,arcane_polished_darkstone_pillar,arcane_polished_darkstone_slab,arcane_polished_darkstone_stairs,arcane_polished_darkstone_wall,artisan_relic,bat_soup,bat_wing,black_quantum_catcher,blood_test_tube,blue_quantum_catcher,boss_catcher,brown_quantum_catcher,chiseled_arcane_polished_darkstone,chiseled_polished_darkstone,clibano_core,cooked_tentacle,corrupti_dust,cracked_polished_darkstone_bricks,crescent_moon,crimson_stone,cyan_quantum_catcher,dark_matter,dark_nether_star,darkstone,darkstone_pedestal,darkstone_slab,darkstone_stairs,darkstone_wall,desk,divine_pact,dragon_scale,elementarium,ender_pearl_fragment,essence_utrem_jar,ferrognetic_mixture,forbiddenomicon,gilded_chiseled_polished_darkstone,golden_dragon_scale,gray_quantum_catcher,green_quantum_catcher,hephaestus_forge_tier_1,hephaestus_forge_tier_2,hephaestus_forge_tier_3}` | 102 items; full stats in `forbidden-arcanus.tsv`. |
| Clibano, forge, relics & misc (2) | `forbidden_arcanus:{hephaestus_forge_tier_4,hephaestus_forge_tier_5,light_blue_quantum_catcher,light_gray_quantum_catcher,lime_quantum_catcher,magenta_quantum_catcher,magic_wand,magical_farmland,magnetized_darkstone_pedestal,maledictus_pact,mortar,mundabitur_dust,omega_arcoin,orange_quantum_catcher,pink_quantum_catcher,polished_darkstone,polished_darkstone_brick_slab,polished_darkstone_brick_stairs,polished_darkstone_brick_wall,polished_darkstone_bricks,polished_darkstone_button,polished_darkstone_pressure_plate,polished_darkstone_slab,polished_darkstone_stairs,polished_darkstone_wall,purple_quantum_catcher,quantum_catcher,quantum_core,quantum_injector,red_quantum_catcher,research_desk,rune,rune_block,runic_darkstone,runic_deepslate,runic_glass,runic_glass_pane,runic_stone,sea_prism,silver_dragon_scale,smelter_prism,spawner_scrap,spectral_eye_amulet,tentacle,terrastomp_prism,test_tube,tiled_polished_darkstone_bricks,utrem_jar}` | 102 items; full stats in `forbidden-arcanus.tsv`. |
| Clibano, forge, relics & misc (3) | `forbidden_arcanus:{wax,whirlwind_prism,white_quantum_catcher,xpetrified_orb,yellow_orchid,yellow_quantum_catcher}` | 102 items; full stats in `forbidden-arcanus.tsv`. |
| Deorum, Aureal, Stella & Soul | `forbidden_arcanus:{arcane_crystal,arcane_crystal_block,arcane_crystal_dust,arcane_crystal_dust_speck,arcane_crystal_obelisk,arcane_crystal_ore,aureal_bottle,aureal_tank,aureal_wardstone,corrupt_soul,corrupted_arcane_crystal,corrupted_arcane_crystal_block,corrupted_arcane_crystal_obelisk,cut_soulless_sandstone,cut_soulless_sandstone_slab,deepslate_arcane_crystal_ore,deorum_block,deorum_chain,deorum_door,deorum_glass,deorum_glass_pane,deorum_ingot,deorum_lantern,deorum_nugget,deorum_soul_lantern,deorum_trapdoor,enchanted_soul,eternal_stella,obsidiansteel_block,obsidiansteel_ingot,polished_soulless_sandstone,polished_soulless_sandstone_slab,polished_soulless_sandstone_stairs,soul,soul_binding_crystal,soul_crimson_stone,soul_extractor,soulless_sand,soulless_sandstone,soulless_sandstone_slab,soulless_sandstone_stairs,soulless_sandstone_wall,splash_aureal_bottle,stella_arcanum,stellarite_block,stellarite_piece}` | 46 items; full stats in `forbidden-arcanus.tsv`. |
| Tools, gavels & weapons | `forbidden_arcanus:{blacksmith_gavel_head,boom_arrow,diamond_blacksmith_gavel,draco_arcanus_arrow,draco_arcanus_axe,draco_arcanus_hoe,draco_arcanus_pickaxe,draco_arcanus_scepter,draco_arcanus_shovel,draco_arcanus_staff,draco_arcanus_sword,golden_blacksmith_gavel,iron_blacksmith_gavel,netherite_blacksmith_gavel,reinforced_deorum_axe,reinforced_deorum_blacksmith_gavel,reinforced_deorum_hoe,reinforced_deorum_pickaxe,reinforced_deorum_shovel,reinforced_deorum_sword,stone_blacksmith_gavel,wooden_blacksmith_gavel}` | 22 items; full stats in `forbidden-arcanus.tsv`. |
| Wood, Edelwood & Fungyss (1) | `forbidden_arcanus:{arcane_edelwood_door,arcane_edelwood_planks,arcane_edelwood_trapdoor,aurum_boat,aurum_button,aurum_chest_boat,aurum_door,aurum_fence,aurum_fence_gate,aurum_leaves,aurum_log,aurum_planks,aurum_pressure_plate,aurum_sapling,aurum_slab,aurum_stairs,aurum_trapdoor,aurum_wood,carved_edelwood_log,edelwood_boat,edelwood_branch,edelwood_bucket,edelwood_button,edelwood_chest_boat,edelwood_door,edelwood_fence,edelwood_fence_gate,edelwood_ladder,edelwood_lava_bucket,edelwood_log,edelwood_milk_bucket,edelwood_oil,edelwood_planks,edelwood_powder_snow_bucket,edelwood_pressure_plate,edelwood_slab,edelwood_stairs,edelwood_stick,edelwood_trapdoor,edelwood_water_bucket,fungyss,fungyss_block,fungyss_button,fungyss_door,fungyss_fence,fungyss_fence_gate,fungyss_hyphae,fungyss_planks}` | 57 items; full stats in `forbidden-arcanus.tsv`. |
| Wood, Edelwood & Fungyss (2) | `forbidden_arcanus:{fungyss_pressure_plate,fungyss_slab,fungyss_stairs,fungyss_stem,fungyss_trapdoor,growing_edelwood,nuggety_aurum_leaves,stripped_aurum_log,stripped_aurum_wood}` | 57 items; full stats in `forbidden-arcanus.tsv`. |

## Integrations

- **Required dependency:** [valhelsia-core](valhelsia-core.md).

## Needs a runtime test

- Confirm whether `omega_arcoin`, `reinforced_deorum_*`, `mortem_*`, and `draco_arcanus_*` weapons are obtainable via any addon/loot or should remain flagged as WIP/creative-only.
- Confirm whether `stella_arcanum.block_damage = true` causes issues in claimed areas.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/forbidden-arcanus/main/`: `DarkTrader.java:45-61`, `DarkTraderSpawning.java`, `PedestalEffects.java`.
- Jar metadata & data: `forbidden_arcanus-1.21.1-2.6.2.jar` (`forbidden_arcanus.mixins.json`, 22 `hephaestus_forge/ritual/*.json`, `data/minecraft/recipe/{ender_pearl,combine_aureal_tank}.json`, 13 `data/forge/tags/` files, 6 legacy `data/minecraft/tags/{blocks,items}/` files, 14 GLM files).
- Pack files: `pack/global_packs/required_data/lead-leylines-load-fixes/data/forbidden_arcanus/tags/enchantment/modifier/soulbound_incompatible.json`, `lead-leylines-fractured-realities/data/lead_leylines/recipe/gauntlet_of_rupture_pearl.json`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:403,495,504,557`, `pack/config/ftbquests/quests/chapters/act1_scorched_crucible.snbt:94`, `magic_arcane_schools.snbt:130,135`.
- Configs: `.cache/mod-reference/server-config/forbidden_arcanus-common.toml`.
- Runtime data: `docs/mods/reference/data/forbidden-arcanus.tsv` (299 rows).
