+++
path = "mods/just-dire-things.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# just-dire-things

Just Dire Things (`justdirethings`, `justdirethings-1.5.7.jar`, `both` sides) adds tiered automation tools/armor (Ferricore, Blazegold, Celestigem, Eclipse Alloy), living goo crafting, Time/Polymorphic/Portal wands and guns, the Paradox Machine, sensors/clickers/placers, and energy transmitters. It adds 1 entity (`decoy_entity`), 7 projectile/helper entities, 13 special blocks, and 186 items/blocks.

No required dependencies. Includes 330 Patchouli guide files (`justdirethings:justdirethingsbook`).

## In this pack

- **Exact-pinned by `leylines_patches`:** `docs/mods/rules.md:53` pins `1.5.7`. Five `leylines_patches` mixins patch it: `JustDireThingsMachineDropMixin` (strips stale `justdirethings` handler attachments on drop), `JustDireThingsClickerSweepMixin`, `JustDireThingsCreatureCatcherMixin`, `JustDireThingsSensorLivingMixin`, and `JustDireThingsItemFilterMixin`.
- **Gated recipes (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):**
  - Lines `117-129`: Replaces `justdirethings:paradoxmachine` (Tier 8: `eclipsealloy_block`, `sovereigns_crown`, `time_crystal_block`, `degenerate_nucleus`, `quantum_circuit`).
  - Lines `172-186`: Replaces `justdirethings:time_wand` (Tier 6: `aethersent_ingot`, `seal_of_cataclysm`, `time_crystal_block`, `eclipsealloy_ingot`, `celestigem`).
  - Lines `435,540`: Uses `celestigem_block` and `paradoxmachine` in further recipes.
- **Quests:** `act3_orbital_frontier.snbt:115` references `paradoxmachine`.
- **Default server config (`.cache/mod-reference/server-config/justdirethings-server.toml`):** `goo_can_die = true` (`0.1`), `minimum_machine_tick_speed = 1`, all 50+ tool/armor abilities enabled, `tool_max_break` `64`/`128`/`192`/`256`, `time_wand_max_multiplier = 256` (`time_wand_fake_player_allowed = true`), `paradox_energy_max = 100.0` (`paradox_restricted_mobs = false`), `player_accessor_dimensional_blacklisting = false`, `time_crystal_custom_dimensions = false`.
- **AttributeFix default:** `justdirethings:phase` has `modify_range = false`.

### Problems found

- **2 common + 1 client mixins (`mixins.justdirethings.json`):** `CollisionMixin`, `EntityMixin`, and client `LightTextureMixin` (`compatibilityLevel = "JAVA_17"`).
- **15 items show empty `obtain` in TSV:** 4 `goosoil_tier{1,2,3,4}` blocks (created in-world by goo) and 11 fluid buckets (`polymorphic`, `portal`, `refined_t2..t4`, `time`, `unrefined_t2..t4`, `unstable_portal`, `xp`).
- **Stale `data/forge/loot_modifiers/global_loot_modifiers.old`** file left in jar.
- **No Armageddon locks:** Eclipse Alloy / Celestigem tools and armor are not gated in `armageddon_gear_tags.js`.
- **Commented placeholder URLs** in `neoforge.mods.toml` (`example.invalid`).

## Technical behaviour

- **Paradox Machine & Time Wand:** `time_wand_fake_player_allowed = true` lets clickers accelerate block entities up to `256×` (using Time Fluid + FE). `paradox_restricted_mobs = false` permits cloning modded mobs (watch for item-dupe tags).
- **Time Crystals:** Default stages grow in Overworld (1) → Nether (2) → End (3).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entity | `justdirethings:decoy_entity` | Armor decoy ability entity. |
| Helpers & projectiles (`entity-other`) | `justdirethings:{creature_catcher,justdireareaeffectcloud,justdirearrow,paradox_entity,portal_entity,portal_projectile,time_wand_entity}` | 7 helper/projectile entities (`creature_catcher`, `paradox_entity`, `portal_entity`, `time_wand_entity`, arrows, clouds). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `justdirethings:{eclipsegateblock,goopatternblock,polymorphic_fluid_block,portal_fluid_block,refined_t2_fluid_block,refined_t3_fluid_block,refined_t4_fluid_block,time_fluid_block,unrefined_t2_fluid_block,unrefined_t3_fluid_block,unrefined_t4_fluid_block,unstable_portal_fluid_block,xp_fluid_block}` | 13 `block` entries. |
| Items (1) | `justdirethings:{blazegold_axe,blazegold_block,blazegold_boots,blazegold_chestplate,blazegold_helmet,blazegold_hoe,blazegold_ingot,blazegold_leggings,blazegold_pickaxe,blazegold_shovel,blazegold_sword,blazejet_wand,blockbreakert1,blockbreakert2,blockplacert1,blockplacert2,blockswappert1,blockswappert2,bow_blazegold,bow_celestigem,bow_eclipsealloy,bow_ferricore,celestigem,celestigem_axe,celestigem_block,celestigem_boots,celestigem_chestplate,celestigem_helmet,celestigem_hoe,celestigem_leggings,celestigem_paxel,celestigem_pickaxe,celestigem_shovel,celestigem_sword,charcoal,clickert1,clickert2,coal_t1,coal_t2,coal_t3,coal_t4,coalblock_t1,coalblock_t2,coalblock_t3,coalblock_t4,creaturecatcher,droppert1,droppert2}` | Part of 186 items/blocks/tools/armor/upgrades/machines; full stats in `just-dire-things.tsv`. |
| Items (2) | `justdirethings:{eclipsealloy_axe,eclipsealloy_block,eclipsealloy_boots,eclipsealloy_chestplate,eclipsealloy_helmet,eclipsealloy_hoe,eclipsealloy_ingot,eclipsealloy_leggings,eclipsealloy_paxel,eclipsealloy_pickaxe,eclipsealloy_shovel,eclipsealloy_sword,eclipsegate_wand,energytransmitter,experienceholder,ferricore_axe,ferricore_block,ferricore_boots,ferricore_chestplate,ferricore_helmet,ferricore_hoe,ferricore_ingot,ferricore_leggings,ferricore_pickaxe,ferricore_shovel,ferricore_sword,ferricore_wrench,fluid_canister,fluidcollectort1,fluidcollectort2,fluidplacert1,fluidplacert2,fuel_canister,generatorfluidt1,generatort1,gooblock_tier1,gooblock_tier2,gooblock_tier3,gooblock_tier4,goosoil_tier1,goosoil_tier2,goosoil_tier3,goosoil_tier4,inventory_holder,itemcollector,machinesettingscopier,paradoxmachine,playeraccessor}` | Part of 186 items/blocks/tools/armor/upgrades/machines; full stats in `just-dire-things.tsv`. |
| Items (3) | `justdirethings:{pocket_generator,polymorphic_catalyst,polymorphic_fluid_bucket,polymorphic_wand,polymorphic_wand_v2,portal_fluid_bucket,portal_fluid_catalyst,portalgun,portalgun_v2,potion_canister,raw_blazegold,raw_blazegold_ore,raw_celestigem_ore,raw_coal_t1_ore,raw_coal_t2_ore,raw_coal_t3_ore,raw_coal_t4_ore,raw_eclipsealloy,raw_eclipsealloy_ore,raw_ferricore,raw_ferricore_ore,refined_t2_fluid_bucket,refined_t3_fluid_bucket,refined_t4_fluid_bucket,sensort1,sensort2,template_blazegold,template_celestigem,template_eclipsealloy,template_ferricore,time_crystal,time_crystal_block,time_crystal_budding_block,time_crystal_cluster,time_crystal_cluster_large,time_crystal_cluster_medium,time_crystal_cluster_small,time_fluid_bucket,time_wand,totem_of_death_recall,unrefined_t2_fluid_bucket,unrefined_t3_fluid_bucket,unrefined_t4_fluid_bucket,unstable_portal_fluid_bucket,upgrade_blank,upgrade_cauterizewounds,upgrade_deathprotection,upgrade_debuffremover}` | Part of 186 items/blocks/tools/armor/upgrades/machines; full stats in `just-dire-things.tsv`. |
| Items (4) | `justdirethings:{upgrade_decoy,upgrade_dropteleport,upgrade_earthquake,upgrade_elytra,upgrade_epicarrow,upgrade_extinguish,upgrade_flight,upgrade_glowing,upgrade_groundstomp,upgrade_hammer,upgrade_homing,upgrade_instabreak,upgrade_invulnerability,upgrade_jumpboost,upgrade_lavaimmunity,upgrade_lawnmower,upgrade_leafbreaker,upgrade_lingering,upgrade_mindfog,upgrade_mobscanner,upgrade_negatefalldamage,upgrade_nightvision,upgrade_noai,upgrade_oreminer,upgrade_orescanner,upgrade_orexray,upgrade_phase,upgrade_potionarrow,upgrade_runspeed,upgrade_skysweeper,upgrade_smelter,upgrade_smoker,upgrade_splash,upgrade_stepheight,upgrade_stupefy,upgrade_swimspeed,upgrade_time_protection,upgrade_treefeller,upgrade_walkspeed,upgrade_waterbreathing,voidshift_wand,xp_fluid_bucket}` | Part of 186 items/blocks/tools/armor/upgrades/machines; full stats in `just-dire-things.tsv`. |

## Integrations

- **Pack patches/scripts/quests:** `leylines_patches` (5 mixins), `fractured_realities_recipes.js`, `act3_orbital_frontier.snbt`.

## Needs a runtime test

- Confirm all 5 `leylines_patches` JDT mixins stay active and clean on `1.5.7`, and check `paradox_restricted_mobs = false` / `time_wand_fake_player_allowed = true` against server dupe/TPS policy.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/JustDireThings*.java`.
- Jar metadata: `justdirethings-1.5.7.jar` (`mixins.justdirethings.json`, `data/forge/loot_modifiers/global_loot_modifiers.old`).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:117-129,172-186,435,540`, `pack/config/ftbquests/quests/chapters/act3_orbital_frontier.snbt:115`.
- Configs: `.cache/mod-reference/server-config/justdirethings-server.toml`, `attributefix/justdirethings/phase.json`.
- Runtime data: `docs/mods/reference/data/just-dire-things.tsv`.
