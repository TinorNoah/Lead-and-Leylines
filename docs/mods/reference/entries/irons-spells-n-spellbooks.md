+++
path = "mods/irons-spells-n-spellbooks.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Iron's Spells 'n Spellbooks

Iron's Spells 'n Spellbooks (`irons_spellbooks`, `irons_spellbooks-1.21.1-3.16.5.jar`, `both` sides) adds RPG spellcasting across 9 magic schools, 111 spells, spellbooks, scrolls, armor sets, wizard towers, catacombs, the Dead King and Tyros (Fire Boss) bosses, and a Pocket Dimension. It registers 514 TSV IDs: 5 special blocks, 1 dimension, 36 mob effects, 31 living entities, 65 projectile/helper entities, 231 items, 15 jewelry materials, 1 jewelry pattern, 111 spells, 9 spell schools, and 9 structures.

Required dependencies: `curios`, `geckolib`, `irons_lib`, `playeranimator`. Includes 40 Patchouli guide files (`iss_guide_book`).

## In this pack

- **Progression recipes (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):** Uses `irons_spellbooks:legendary_ink` (line `405`), `irons_spellbooks:cinder_essence` (line `406`), and `irons_spellbooks:eldritch_manuscript` (line `491` for `kubejs:fracture_seal_elvenite`, and line `556` endgame).
- **JEI hiding (`pack/kubejs/server_scripts/tag_fixes.js:19`):** Adds `irons_spellbooks:blood` to `c:hidden_from_recipe_viewers`.
- **Guidebook override:** `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/irons_spellbooks/patchouli_books/iss_guide_book/en_us/entries/progression/late_game.json` overrides the Patchouli Late Game entry.
- **Quests:** `pack/config/ftbquests/quests/chapters/magic_arcane_schools.snbt:64,69` tracks `arcane_essence` and `eldritch_manuscript`.
- **Dimension lock status:** `irons_spellbooks:pocket_dimension` is **not** locked in `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`.
- **Key server config (`.cache/mod-reference/server-config/irons_spellbooks-server.toml`):** `spellGriefing = false`, `tyrosOminousEnabled = false`, `maxUpgrades = 3`, `swordsConsumeMana = true`, `swordsCooldownMultiplier = 0.5`, `canAttackOwnSummons = false`, `scrollRecycleChance = 0.5`, `scrollMerging = true`, `additionalWanderingTraderTrades = true`, `priestHouseWeight = 4`, `iceSpiderPatrols = true`, `portalFrameRestrictDye = true`, `portalFrameRestrictBreaking = false`, `allowCauldronBrewing = true`, `furledMapSkipsExistingChunks = true`, `betterCreeperThunderHit = true`, `hoglinOffspringProtection = true`, `manaRegenMultiplier = 1.0`, `rarityConfig = [0.3, 0.25, 0.2, 0.15, 0.1]`, `additionalHealth/AttackDamage/SpellPower = 0.0` on both Dead King and Tyros.
- **Empty `obtain` items (22 in TSV):** 9 spawn eggs (`apothecarist`, `archevoker`, `cryomancer`, `dead_king_corpse`, `ice_spider`, `keeper`, `necromancer`, `priest`, `pyromancer`), `bone_vault` and `cinderous_vault` (structure vault blocks registered into `BlockEntityType.VAULT` via `CommonSetup.java:95`), plus `archevoker_logbook_untranslated`, `archevoker_logbook_translated`, `claymore`, `gold_crown`, `legendary_spell_book`, `lurker_ring`, `misery`, `music_disc_whispers_of_ice`, `staff_of_the_nines`, `unchained_book`, and `wimpy_spell_book` (have no direct recipe/loot/trade match in the jar's JSON files; many are legacy/creative/debug or reserved items — verify in-game before referencing them in quests).

### Problems found

- **Vanilla-namespaced recipe:** Ships `data/minecraft/recipe/alchemist_cauldron/soak_crying_obsidian.json` (soaks `minecraft:obsidian` in 500 mB `irons_spellbooks:evasion_elixir` for `minecraft:crying_obsidian`).
- **Missing boss ominous toggle for Tyros:** `tyrosOminousEnabled = false` by default in `irons_spellbooks-server.toml`, disabling the ominous variant of the Fire Boss fight.
- **No Armageddon gear locks:** Spellbooks, staffs, and wizard armor are not tagged into Armageddon tier locks.
- **Client asset note:** `docs/mods/known-client-asset-issues.md:57` reports 6 `*_animations.json` files using the improper filename format.

## Technical behaviour

- **Mixins (`irons_spellbooks.mixins.json`, `JAVA_21`):** 22 common mixins (including `Compat$apothic_attributes$AttributeHandler`, `CurioHooksMixin`, `LecternBlockEntityMixin`, `SmithingRecipeMixin`, `VaultServerDataAccessor`, `BeardifierMixin`, `NoiseChunkGeneratorMixin`, `NoiseChunkMixin`) and 11 client mixins.
- **Global Loot Modifiers (20 files):** `chest_loot/*` (ancient city, end city, nether, stronghold library, vanilla & compat generic/good/treasure), `entity_drops/*` (blaze, ender dragon, evoker, hoglin, stray), and `trial_chamber_modifiers/*` (generic chest, ominous spawner consumable, vault loot).
- **Wandering Trader additions (`AdditionalWanderingTrades.addWanderingTrades`, gated by `additionalWanderingTraderTrades = true`):** Adds 3 random scroll trades, ink buy/sell trades across all 5 rarities (`INK_SALE_PRICE_PER_RARITY = 8`, `INK_BUY_PRICE_PER_RARITY = 5`), random curio trades, rare `lost_knowledge_fragment` (56–63 emeralds + 1–3 echo shards), rare `hither_thither_wand` (112–128 emeralds), and scroll pouch trades.
- **Compat data inside jar:** Includes `data/irons_jewelry/` and `data/tetra/` compatibility definitions, plus `data/irons_spellbooks/irons_jewelry/`.

## Bosses, raids and events

| Name | ID | Stats and behaviour |
| --- | --- | --- |
| Dead King | `irons_spellbooks:dead_king` | Spawned in the Catacombs from `irons_spellbooks:dead_king_corpse`. `500.0` HP, `15.0` armor, `10.0` attack damage, `1.15` spell power, `1.0` spell resist, `0.8` knockback resistance (`DeadKingBoss.prepareAttributes`), `+2000.0` mana modifier. Multi-phase fight (`PHASE` entity data, 139-tick transition animation) using `BossLootHandler` with regular/ominous and per-player loot tables (`data/irons_spellbooks/loot_table/entities/dead_king*.json`). |
| Dead King Corpse | `irons_spellbooks:dead_king_corpse` | Dormant entity inside the Catacombs boss room that wakes into `dead_king` when approached/disturbed. |
| Tyros (Fire Boss) | `irons_spellbooks:fire_boss` | Summoned at the Citadel using `irons_spellbooks:cinderous_soulcaller` (`CinderousSoulcallerItem`). `1000.0` HP, `15.0` armor, `10.0` attack damage, `1.25` spell power, `1.25` spell resist, `1.5` fire magic resist, `0.8` knockback resistance, `1.75` scale, `0.03` gravity (`FireBossEntity.prepareAttributes`). `tyrosOminousEnabled = false` in this pack. 160-tick death animation before `bossLoot.spawnPreparedDrops` drops `fire_boss*.json` loot. |
| Citadel Keeper | `irons_spellbooks:citadel_keeper` | Armored guardian mob found in the Citadel. |

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Dimension | `irons_spellbooks:pocket_dimension` | Flat-generator personal pocket dimension (`FlatLevelSource`, `PocketDimensionManager.POCKET_DIMENSION`); blocks tagged in `irons_spellbooks:pocket_dimension_prevent_placement` cannot be placed inside. Not locked in `dimension_locks_and_collisions.js`. |
| Structures | `irons_spellbooks:{ancient_battleground,catacombs,citadel,evoker_fort,ice_spider_den,impaled_icebreaker,mangrove_hut,mountain_tower,pyromancer_tower}` | 9 structures (`ancient_battleground`, `catacombs`, `citadel`, `evoker_fort`, `ice_spider_den`, `impaled_icebreaker`, `mangrove_hut`, `mountain_tower`, `pyromancer_tower`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Wizards & faction mobs | `irons_spellbooks:{apothecarist,archevoker,cryomancer,cultist,debug_wizard,magehunter_vindicator,necromancer,priest,pyromancer}` | Friendly/trader (`priest`, `apothecarist`) and hostile caster mobs (`archevoker`, `cryomancer`, `cultist`, `necromancer`, `pyromancer`, `magehunter_vindicator`, `debug_wizard`). |
| Other living entities | `irons_spellbooks:{catacombs_zombie,cursed_armor_stand,firefly_swarm,frozen_humanoid,ice_spider,root,scapegoat,sculk_tentacle,spectral_hammer,spectral_steed,summoned_claymore,summoned_polar_bear,summoned_rapier,summoned_skeleton,summoned_sword,summoned_vex,summoned_zombie,wisp}` | Catacombs/Citadel enemies, ice spiders, firefly swarms, summoned mobs, and animated stands/humanoids. |
| Projectiles & helpers (`entity-other`) | `irons_spellbooks:{acid_orb,arcane_shackle,arrow_volley,ball_lightning,black_hole,blizzard_aoe,blood_needle,blood_slash,chain_lightning,comet,cone_of_cold,creeper_head,dead_king_soul,devour_jaw,dragon_breath,dragon_breath_pool,earthquake_aoe,echoing_arrow,echoing_strike,echoing_sword,eldritch_blast,electrocute,ender_chain,fang_swirl,fiery_dagger,fire_arrow,fire_breath,fire_eruption,fire_field,fireball,firebolt,frost_field,guiding_bolt,gust,healing_aoe,ice_block_projectile,ice_spike,ice_tomb,icicle,lightning_lance,lightning_strike,magic_arrow,magic_missile,magma_ball,ominous_fire_orb,poison_arrow,poison_breath,poison_cloud,poison_splash,portal,ray_of_frost,shield,small_fireball,small_magic_arrow,snowball,spear,stomp_aoe,sunbeam,target_area,thrown_item,thunderstep_orb,undead_rift,visual_falling_block,wall_of_fire,wither_skull}` | 65 spell projectiles, AoEs, summons, portals, and visual helper entities. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Spell schools | `irons_spellbooks:{blood,eldritch,ender,evocation,fire,holy,ice,lightning,nature}` | 9 schools: blood, eldritch, ender, evocation, fire, holy, ice, lightning, nature. |
| Spells (1) | `irons_spellbooks:{abyssal_shroud,acid_orb,acupuncture,angel_wing,arcane_shackle,arrow_volley,ascension,ball_lightning,black_hole,blaze_storm,blessing_of_life,blight,blizzard,blood_needles,blood_slash,blood_step,burning_dash,chain_creeper,chain_lightning,charge,cleanse,cloud_of_regeneration,cone_of_cold,counterspell,devour,divine_smite,dragon_breath,earthquake,echoing_strikes,eldritch_blast,electrocute,evasion,fang_strike,fang_swirl,fang_ward,fire_arrow,fire_breath,fireball,firebolt,firecracker,firefly_swarm,flaming_barrage,flaming_strike,fortify,frost_step,frostbite,frostwave,gluttony}` | 111 registered spells; full mana/cooldown/school stats in `irons-spells-n-spellbooks.tsv`. |
| Spells (2) | `irons_spellbooks:{gravity_fissure,greater_heal,guiding_bolt,gust,haste,heal,healing_circle,heartstop,heat_surge,ice_block,ice_spikes,ice_tomb,icicle,invisibility,lightning_bolt,lightning_lance,lob_creeper,magic_arrow,magic_missile,magma_bomb,oakskin,planar_sight,pocket_dimension,poison_arrow,poison_breath,poison_splash,portal,raise_dead,raise_hell,ray_of_frost,ray_of_siphoning,recall,root,sacrifice,scapegoat,scorch,sculk_tentacles,shadow_slash,shield,shockwave,slow,snowball,sonic_boom,spectral_hammer,spider_aspect,starfall,stomp,summon_ender_chest}` | 111 registered spells; full mana/cooldown/school stats in `irons-spells-n-spellbooks.tsv`. |
| Spells (3) | `irons_spellbooks:{summon_horse,summon_polar_bear,summon_swords,summon_vex,sunbeam,telekinesis,teleport,throw,thunderstorm,touch_dig,volt_strike,wall_of_fire,wisp,wither_skull,wololo}` | 111 registered spells; full mana/cooldown/school stats in `irons-spells-n-spellbooks.tsv`. |
| Mob effects | `irons_spellbooks:{abyssal_shroud,airborne,angel_wings,antigravity,ascension,blight,burning_dash,charged,chilled,echoing_strikes,evasion,fall_damage_immunity,fortify,frostbite,gluttony,guided,hastened,heartstop,immolate,instant_mana,oakskin,planar_sight,polar_bear_timer,raise_dead_timer,rend,sacrificial_mark,slowed,soul_burn,spider_aspect,summon_horse_timer,summon_swords_timer,thunderstorm,true_invisibility,vex_timer,vigor,volt_strike}` | 36 status effects (shields, dashes, resistance, debuffs, elemental procs). |
| Jewelry materials | `irons_spellbooks:{arcane,divine_pearl,mithril,pyrium,rune_arcane,rune_blood,rune_cooldown,rune_ender,rune_evocation,rune_fire,rune_holy,rune_ice,rune_lightning,rune_nature,rune_protection}` | 15 Iron's Jewelry material definitions. |
| Jewelry pattern | `irons_spellbooks:rune_inscribed_ring` | `rune_inscribed_ring` pattern for Iron's Jewelry. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `irons_spellbooks:{blood_cauldron,grimy_tiles,pocket_dimension_portal_frame,voidstone,wisewood_planks}` | 5 blocks (`blood_cauldron`, `grimy_tiles`, `pocket_dimension_portal_frame`, `voidstone`, `wisewood_planks`). |
| Spellbooks & books | `irons_spellbooks:{blaze_spell_book,chained_book,copper_spell_book,cursed_doll_spell_book,diamond_spell_book,dragonskin_spell_book,druidic_spell_book,evoker_spell_book,gold_spell_book,ice_spell_book,iron_spell_book,legendary_spell_book,necronomicon_spell_book,netherite_spell_book,rotten_spell_book,ruined_book,unchained_book,villager_spell_book,wimpy_spell_book}` | Tiered spellbooks, lore/codex books, and unobtainable/legacy variants. |
| Inks, runes, essences & potions | `irons_spellbooks:{arcane_essence,arcane_rune,blank_rune,blood_rune,cinder_essence,cinderous_soul_rune,common_ink,cooldown_rune,ender_rune,epic_ink,evasion_elixir,evocation_rune,fire_rune,greater_evasion_elixir,greater_healing_potion,greater_invisibility_elixir,greater_oakskin_elixir,holy_rune,ice_rune,invisibility_elixir,legendary_ink,lightning_bottle,lightning_rune,nature_rune,oakskin_elixir,protection_rune,rare_ink,uncommon_ink}` | Spell crafting materials, Arcane/elemental inks, runes, and elixirs/potions. |
| Armor & headwear | `irons_spellbooks:{archevoker_boots,archevoker_chestplate,archevoker_helmet,archevoker_leggings,cryomancer_boots,cryomancer_chestplate,cryomancer_helmet,cryomancer_leggings,cultist_boots,cultist_chestplate,cultist_helmet,cultist_leggings,electromancer_boots,electromancer_chestplate,electromancer_helmet,electromancer_leggings,gold_crown,infernal_sorcerer_chestplate,netherite_mage_boots,netherite_mage_chestplate,netherite_mage_helmet,netherite_mage_leggings,paladin_chestplate,plagued_boots,plagued_chestplate,plagued_helmet,plagued_leggings,priest_boots,priest_chestplate,priest_helmet,priest_leggings,pumpkin_boots,pumpkin_chestplate,pumpkin_helmet,pumpkin_leggings,pyromancer_boots,pyromancer_chestplate,pyromancer_helmet,pyromancer_leggings,shadowwalker_boots,shadowwalker_chestplate,shadowwalker_helmet,shadowwalker_leggings,speed_boots,tarnished_helmet,wandering_magician_boots,wandering_magician_chestplate,wandering_magician_helmet,wandering_magician_leggings,wizard_boots,wizard_chestplate,wizard_hat,wizard_helmet,wizard_leggings}` | School-themed wizard armor sets, crowns, and helmets. |
| Spawn eggs | `irons_spellbooks:{apothecarist_spawn_egg,archevoker_spawn_egg,cryomancer_spawn_egg,dead_king_corpse_spawn_egg,ice_spider_spawn_egg,keeper_spawn_egg,necromancer_spawn_egg,priest_spawn_egg,pyromancer_spawn_egg}` | Creative/debug spawn eggs for ISS mobs. |
| Weapons, staffs, curios & misc (1) | `irons_spellbooks:{affinity_ring,alchemist_cauldron,amethyst_rapier,amethyst_resonance_charm,ancient_knowledge_fragment,arcane_anvil,arcane_ingot,archevoker_logbook_translated,archevoker_logbook_untranslated,armor_pile,artificer_cane,autoloader_crossbow,betrayer_signet,blood_staff,blood_upgrade_orb,blood_vial,bloody_vellum,bone_key,bone_vault,book_stack,boreal_blade,brazier,brazier_soul,cast_time_ring,chronicle,cinderous_soulcaller,cinderous_vault,claymore,concentration_amulet,conjurers_talisman,cooked_ice_spider_egg,cooldown_ring,cooldown_upgrade_orb,dead_king_phylactery,dead_king_phylactery_shard,decrepit_key,decrepit_scythe,deepslate_mithril_ore,disc_fragment_flame_still_burns,divine_pearl,divine_soulshard,dragonskin,eldritch_manuscript,emerald_stoneplate_ring,ender_upgrade_orb,energized_core,evocation_upgrade_orb,expulsion_ring}` | Scrolls, staves, weapons, crafting stations, curios, music discs, and vault blocks; full stats in `irons-spells-n-spellbooks.tsv`. |
| Weapons, staffs, curios & misc (2) | `irons_spellbooks:{fire_ale,fire_upgrade_orb,firefly_jar,fireward_ring,frosted_helve,frostward_ring,frozen_bone,furled_map,furled_map_ancient,furled_map_citadel,furled_map_ice_spider_den,graybeard_staff,greater_conjurers_talisman,heavy_chain_necklace,hellrazor,hither_thither_wand,hogskin,holy_upgrade_orb,ice_spider_egg,ice_staff,ice_upgrade_orb,ice_venom_vial,icy_fang,inscription_table,invisibility_ring,keeper_flamberge,legionnaire_flamberge,lesser_spell_slot_upgrade,lightning_rod,lightning_upgrade_orb,lurker_ring,magehunter,magic_cloth,mana_ring,mana_upgrade_orb,misery,mithril_ingot,mithril_ore,mithril_scrap,mithril_weave,music_disc_dead_king_lullaby,music_disc_flame_still_burns,music_disc_whispers_of_ice,nature_upgrade_orb,nether_brick_pillar,netherward_tincture,pedestal,permafrost_shard}` | Scrolls, staves, weapons, crafting stations, curios, music discs, and vault blocks; full stats in `irons-spells-n-spellbooks.tsv`. |
| Weapons, staffs, curios & misc (3) | `irons_spellbooks:{poisonward_ring,portal_frame,prepared_ice_spider_egg,protection_upgrade_orb,pyrium_ingot,pyrium_staff,raw_mithril,scroll,scroll_forge,shriving_stone,silver_ring,spellbreaker,staff_of_the_nines,teleportation_amulet,timeless_slurry,tincture_of_forgetfulness,twilight_gale,tyros_statue,upgrade_orb,visibility_ring,wayward_compass,weapon_parts,wicked_bone_ring,wisewood_bookshelf,wisewood_chiseled_bookshelf}` | Scrolls, staves, weapons, crafting stations, curios, music discs, and vault blocks; full stats in `irons-spells-n-spellbooks.tsv`. |

## Integrations

- **Required dependencies:** [irons-lib](irons-lib.md), [curios](curios.md), [geckolib](geckolib.md), [playeranimator](playeranimator.md).
- **Installed ISS addons & bridges:** [aces-spell-utils](aces-spell-utils.md), [alshanexs-familiars](alshanexs-familiars.md), [apex-arcana-irons-spells-n-spellbooks-addon](apex-arcana-irons-spells-n-spellbooks-addon.md), [apotheosis-x-irons-spellbooks-compat](apotheosis-x-irons-spellbooks-compat.md), [arcane-kinetics](arcane-kinetics.md), [cataclysm-spellbosses](cataclysm-spellbosses.md), [eclipse-arcana-irons-spells-addon](eclipse-arcana-irons-spells-addon.md), [farmers-spell](farmers-spell.md), [irons-jewelry](irons-jewelry.md), [mana-unifier-ars-irons-spells](mana-unifier-ars-irons-spells.md), [neo-forge-epic-fight-x-irons-spells-enhanced](neo-forge-epic-fight-x-irons-spells-enhanced.md), [spellbooks-of-twilight-irons-spells-x-the-twilight](spellbooks-of-twilight-irons-spells-x-the-twilight.md).
- **Conflict note (`docs/mods/rules.md:40`):** `iss_create_additions` is intentionally kept out because both it and Arcane Kinetics `@Redirect` the same `AbstractMagicProjectile` impact call.

## Needs a runtime test

- Confirm whether the 11 non-egg, non-vault empty-obtain items (`archevoker_logbook_*`, `claymore`, `gold_crown`, `legendary_spell_book`, `lurker_ring`, `misery`, `music_disc_whispers_of_ice`, `staff_of_the_nines`, `unchained_book`, `wimpy_spell_book`) have Java-only loot sources or are creative/legacy-only.
- Verify `irons_spellbooks:pocket_dimension` access cannot bypass any dimension lock rules.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/irons-spells-n-spellbooks/main/`: `DeadKingBoss.java:521-531`, `FireBossEntity.java:436-454,874-888,949-965`, `CinderousSoulcallerItem.java`, `AdditionalWanderingTrades.java:50-120`, `CommonSetup.java:95`, `ServerPlayerEvents.java:717-730`.
- Jar metadata & data: `irons_spellbooks-1.21.1-3.16.5.jar` (`irons_spellbooks.mixins.json`, `data/minecraft/recipe/alchemist_cauldron/soak_crying_obsidian.json`, `data/irons_spellbooks/loot_table/entities/{dead_king,fire_boss}*.json`, 20 GLM files).
- Pack files: `pack/kubejs/server_scripts/tag_fixes.js:19`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:405,406,491,556`, `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/.../late_game.json`, `pack/config/ftbquests/quests/chapters/magic_arcane_schools.snbt:64,69`, `.cache/mod-reference/server-config/irons_spellbooks-server.toml`.
- Runtime data: `docs/mods/reference/data/irons-spells-n-spellbooks.tsv` (514 rows).
