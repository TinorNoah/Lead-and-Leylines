+++
path = "mods/modulargolems.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# modulargolems

Modular Golems (`modulargolems`, `modulargolems-3.2.4.jar`, `both` sides) adds 3 customizable golem types (`dog_golem`, `humanoid_golem`, `metal_golem`), 3 helper/projectile entities, 3 status effects, 97 registered `modulargolems:modifier` entries, and 193 items (parts, holders, upgrades, config cards, wands, golem weapons/armor, and Create sequenced-assembly intermediates).

Required dependencies: `l2library` (`[3.0.0,)`). Bundles 5 nested jars: `cataclysm_mux` (1.0.7), `l2damagetracker` (3.0.5), `l2itemselector` (3.1.7), `l2tabs` (3.0.6+8), and `mob_weapon_api` (3.0.23). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `modulargolems` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **No Armageddon locks:** None of Modular Golems' weapons, armor sets, or golems are gated in `armageddon_gear_tags.js`.
- **Active optional compat mods:** `create`, `lendercataclysm`, `iceandfire-ce`, `mowzies-mobs`, and `the-twilight-forest` are installed. Absent optional targets: `l2complements`, `golemdungeons`, `botania`, `allthemodium`, `l2hostility`, `legendary_monsters`, `royalvariations`.
- **Default server config (`.cache/mod-reference/server-config/l2configs/modulargolems-server.toml`):** `barehandRetrieve = true`, `doEnemyAggro = true`, `allowDimensionChange = false`, `summonDistance = 64`, `retrieveDistance = 64`, `ownerPickupOnly = true`, `strictInteract = false`, `wandBypassConfig = false`, `largeGolemSlot = 4`, `humanoidGolemSlot = 3`, `dogGolemSlot = 2`, `slicingDropUpgradeChance = 0.5`, `beaconCannonDamageFactor = 0.5`, `bossBreakShield = true`.
- **AttributeFix defaults (`.cache/mod-reference/server-config/attributefix/modulargolems/*.json`):** `modify_range = false` on all 5 attributes (`dynamic_reduction` max `10`, `golem_jump`/`golem_regen`/`golem_size`/`golem_sweep` max `1000`).

### Problems found

- **Broken Patchouli book recipe:** `data/modulargolems/recipes/patchouli_book.json` sits in legacy plural `recipes/` and uses legacy `"type": "forge:mod_loaded"`, so it never loads in NeoForge 1.21.1.
- **Recipes placed in `minecraft:` namespace:** `data/minecraft/recipe/golem_slicing_axe.json`, `sonic_cannon_complements.json` (gated on absent `l2complements`), and `sonic_cannon_dungeon.json` (gated on absent `golemdungeons`). `sonic_cannon` itself is conditionally unregistered (`GolemItems.java:481`).
- **Typo in lang file:** `modulargolems:recycle` is named `"Recycle Ugpgrade"`.
- **14 common + 3 client mixins:** Includes `@Pseudo` mixins and compat patches (`BeltDeployerCallbacksMixin`, `EntityAxeAttackMixin`, `FlameStrikeExplodeMixin`, `IgnisExplosionMixin`, `SoulTridentPillarExplosionMixin`, `TornadoStepMixin`, `SoulPillarExplosionEntityAppearanceMixin`, `SoulTridentTextureMixin`).
- **9 items with empty `obtain` in TSV:** `add_1_slot`, `add_100_slot`, `dummy_furnace`, `golem_facade`, `hostile_wand`, and `omnipotent_wand_{retrieval,rider,squad,summon}` (only `omnipotent_wand_command` has a crafting recipe; the others are creative/internal/mode-switched items).

## Technical behaviour

- **Key mixins (`modulargolems.mixins.json`):**
  - `AbstractArrowMixin` (`@Pseudo`): Wraps `AbstractArrow.deflect` (`require = 0`) for `MetalGolemEntity`.
  - `EntityMixin`: Hides vehicle when riding via `StandingRiderUtil.isStanding`; handles guarded entities.
  - `GolemPassengerPickMixin` (`@Pseudo`): Adjusts `ProjectileUtil.getEntityHitResult` for golem passengers and `GolemInteractItem`.
  - `LivingEntityMixin`: Hooks attribute modifiers for `IGolemEquipmentItem` / `AbstractGolemEntity`.
  - `PlayerMixin`: Overrides `wantsToStopRiding` for `DogGolemEntity` in water.
  - `ServerLevelMixin`: Hooks `findLightningRod` for golems with thunder-related flags.
- **Curios & slicing loot:** Registers 2 Curios slots (`golem_route`, `golem_skin`) and 14 `slicing_axe_drop_*` global loot modifiers (iron, netherite, sculk, ancient_metal, cursium, ender_guardian, ignitium, storm, witherite, molten_metal, cloud, obliterator, paladin, wroughtnaut).
- **Cross-mod material data:** Ships `*/modulargolems_config/` folders for `modulargolems`, `create`, `cataclysm`, `iceandfire`, `mowziesmobs`, `twilightforest`, `allthemodium`, `l2complements`, `l2hostility`, `legendary_monsters`, and `royalvariations`.

## Creatures and NPCs

| Name | ID | Stats | Notes |
| --- | --- | --- | --- |
| Dog Golem | `modulargolems:dog_golem` | 8 HP, 4 dmg (base) | 2 upgrade slots (`dogGolemSlot = 2`); rideable. |
| Humanoid Golem | `modulargolems:humanoid_golem` | 20 HP, 4 dmg (base) | 3 upgrade slots (`humanoidGolemSlot = 3`); equips player-style gear. |
| Metal Golem | `modulargolems:metal_golem` | 100 HP, 15 dmg (base) | 4 upgrade slots (`largeGolemSlot = 4`); uses giant golem weapons/armor. |

Helper / projectile entities (`entity-other`): `modulargolems:{beacon_laser,dragon_charge,dragon_lightning}`.

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effects | `modulargolems:{maledictus_rage,mechanical_force,mechanical_mobility}` | 3 mob effects (`mechanical_mobility`/`mechanical_force` also boost Mechanical Arm repair speed). |
| Modifiers (1) | `modulargolems:{add_slot,add_slot_diamond,add_slot_netherite,ancient_remnant_charge,ancient_remnant_desert_stele,ancient_remnant_leap,ancient_remnant_reformation,ancient_remnant_sandstorm,ancient_remnant_stomp,armor_penetration,armor_up,bell,big_rig_charge,carminite,cauldron,choco_body,coating,damage_cap,damage_up,dynamic_reduction}` | Part of 97 registered `modulargolems:modifier` entries; full names in `modulargolems.tsv`. |
| Modifiers (2) | `modulargolems:{emerald,emergency_escape,ender_guardian_hug,ender_guardian_rocket_punch,ender_guardian_teleport_slam,ender_guardian_void_rune,ender_sight,explosion_resistant,fiery,fire_dragon_breath,fire_dragon_charge,fire_dragonsteel_attack,fire_immune,float,guardian_rescue,harbinger_charge,harbinger_death_beam,harbinger_force_field,harbinger_howitzer,harbinger_missile}` | Part of 97 registered `modulargolems:modifier` entries; full names in `modulargolems.tsv`. |
| Modifiers (3) | `modulargolems:{harbinger_wither_missile,ice_dragon_breath,ice_dragon_charge,ice_dragonsteel_armor,ice_dragonsteel_attack,ignis_attack,ignis_charge,ignis_counter,ignis_fireball,ignis_jump,immunity,leviathan_blast_portal,lightning_dragon_breath,lightning_dragon_charge,lightning_dragonsteel_attack,magic_immune,magic_resistant,maledictus_arrow,maledictus_attack,maledictus_charge}` | Part of 97 registered `modulargolems:modifier` entries; full names in `modulargolems.tsv`. |
| Modifiers (4) | `modulargolems:{maledictus_earthquake,maledictus_halberd_fan,mechanical_engine,mechanical_force,mechanical_mobility,naga,netherite_monstrosity_earthquake,pickup,pickup_mending,pickup_no_destroy,player_immune,projectile_reject,push,recycle,regeneration_up,ridding_speed_up,scylla_anchor_slam,scylla_lightning,scylla_lightning_storm,scylla_line_lightning}` | Part of 97 registered `modulargolems:modifier` entries; full names in `modulargolems.tsv`. |
| Modifiers (5) | `modulargolems:{scylla_spin_charge,scylla_water_bolt,scylla_wave,size_up,slow,sonic_boom,speed_up,swim,talented,tf_damage,tf_healing,thorn,thunder_immune,toughness_up,weak,wither,wroughtnaut}` | Part of 97 registered `modulargolems:modifier` entries; full names in `modulargolems.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Items (1) | `modulargolems:{add_100_slot,add_1_slot,ancient_metal_chestplate,ancient_metal_helmet,ancient_metal_shinguard,ancient_metal_upgrade_template,ancient_remnant_sandstorm,azure_cube,barbaric_vanguard_boots,barbaric_vanguard_chestplate,barbaric_vanguard_helmet,barbaric_vanguard_shinguard,beacon_boots,beacon_cannon,bell,black_config_card,blue_config_card,brass_mechanical_crossbow,brown_config_card,carminite}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (2) | `modulargolems:{cauldron,coating,command_wand,comparator,cyan_config_card,diamond,diamond_expansion_template,diamond_golem_axe,diamond_golem_spear,diamond_golem_sword,dog_golem_body,dog_golem_holder,dog_golem_legs,dummy_furnace,emerald,empty_upgrade,enchanted_gold,ender_guardian_chestplate,ender_guardian_helmet,ender_guardian_shinguard}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (3) | `modulargolems:{ender_guardian_upgrade_template,ender_guardian_void_rune,ender_sight,fiery,fiery_boots,fiery_chestplate,fiery_golem_axe,fiery_golem_spear,fiery_golem_sword,fiery_helmet,fiery_shinguard,fire_immune,flame_thrower,float,gold,golem_facade,golem_saddle,golem_slicing_axe,golem_workbench,golem_workbench_simple}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (4) | `modulargolems:{gray_config_card,green_config_card,harbinger_chestplate,harbinger_helmet,harbinger_shinguard,harbinger_upgrade_template,heavy_golem_spear,hostile_wand,humanoid_golem_arms,humanoid_golem_body,humanoid_golem_holder,humanoid_golem_legs,ignis_chestplate,ignis_helmet,ignis_shinguard,incomplete_dog_golem_body,incomplete_dog_golem_legs,incomplete_humanoid_golem_arms,incomplete_humanoid_golem_body,incomplete_humanoid_golem_legs}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (5) | `modulargolems:{incomplete_metal_golem_arm,incomplete_metal_golem_body,incomplete_metal_golem_legs,iron_golem_axe,iron_golem_spear,iron_golem_sword,iron_mecha_bow,ironwood,ironwood_boots,ironwood_chestplate,ironwood_golem_axe,ironwood_golem_spear,ironwood_golem_sword,ironwood_helmet,ironwood_shinguard,knightmetal,knightmetal_boots,knightmetal_chestplate,knightmetal_golem_axe,knightmetal_golem_spear}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (6) | `modulargolems:{knightmetal_golem_sword,knightmetal_helmet,knightmetal_shinguard,leviathan_blast_portal,light_blue_config_card,light_gray_config_card,lime_config_card,magenta_config_card,maledictus_chestplate,maledictus_helmet,maledictus_shinguard,mechanical_arm,metal_golem_arm,metal_golem_body,metal_golem_holder,metal_golem_legs,metal_golem_template,monstrosity_chestplate,monstrosity_helmet,monstrosity_shinguard}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (7) | `modulargolems:{monstrosity_upgrade_template,mount_upgrade,naga,naga_boots,naga_chestplate,naga_helmet,naga_shinguard,netherite,netherite_expansion_template,netherite_golem_axe,netherite_golem_spear,netherite_golem_sword,netherite_mecha_bow,netherite_monstrosity_earthquake,omnipotent_wand_command,omnipotent_wand_retrieval,omnipotent_wand_rider,omnipotent_wand_squad,omnipotent_wand_summon,orange_config_card}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (8) | `modulargolems:{patrol_path_recorder,pickup,pickup_mending,pickup_no_destroy,pink_config_card,player,purple_config_card,push,quartz,recovery_compass,recycle,red_config_card,retrieval_wand,rider_wand,roman_guard_boots,roman_guard_chestplate,roman_guard_helmet,roman_guard_shinguard,scylla_lightning_upgrade,size_upgrade}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (9) | `modulargolems:{slow,speed,sponge,squad_wand,steeleaf,steeleaf_golem_axe,steeleaf_golem_spear,steeleaf_golem_sword,storm_chestplate,storm_construct,storm_helmet,storm_shinguard,storm_upgrade_template,summon_wand,swim,talented,target_filter_default,target_filter_name,target_filter_type,target_filter_uuid}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |
| Items (10) | `modulargolems:{thunder_immune,void_construct,void_cube,weak,white_config_card,wind_spirit_boots,wind_spirit_chestplate,wind_spirit_helmet,wind_spirit_shinguard,wither,wroughtnaut,wroughtnaut_ingot,yellow_config_card}` | Part of 193 items/blocks/upgrades/parts/gear; full stats in `modulargolems.tsv`. |

## Integrations

- **Dependencies:** `l2library`; bundles `cataclysm_mux`, `l2damagetracker`, `l2itemselector`, `l2tabs`, `mob_weapon_api`.
- **Active compat:** [lendercataclysm](lendercataclysm.md), [iceandfire-ce](iceandfire-ce.md), [mowzies-mobs](mowzies-mobs.md), [the-twilight-forest](the-twilight-forest.md), Create.
- **Mod attributes:** Golem weapons and armor carry `l2damagetracker:damage_{reduction,absorption}`, `integrated_superheroes:ability_damage`, and Epic Fight poise/stance modifiers (on wands).

## Needs a runtime test

- Verify Create `BeltDeployerCallbacksMixin` and Cataclysm `FlameStrikeExplodeMixin` / `IgnisExplosionMixin` cleanly interact with current `create` and `lendercataclysm` versions, and confirm whether the `golem_guide` Patchouli book needs a fixed `data/modulargolems/recipe/` file.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/modulargolems/main/dev/xkmc/modulargolems/`: `mixin/{AbstractArrowMixin,EntityMixin,GolemPassengerPickMixin,LivingEntityMixin,PlayerMixin,ServerLevelMixin}.java`, `init/registrate/GolemItems.java`, `init/data/RecipeGen.java`.
- Jar metadata & data: `modulargolems-3.2.4.jar` (`META-INF/neoforge.mods.toml`, `data/minecraft/recipe/*.json`, `data/modulargolems/recipes/patchouli_book.json`, `data/modulargolems/curios/**`, `data/modulargolems/loot_modifiers/**`).
- Configs: `.cache/mod-reference/server-config/l2configs/modulargolems-server.toml`, `attributefix/modulargolems/*.json`.
- Runtime data: `docs/mods/reference/data/modulargolems.tsv`.
