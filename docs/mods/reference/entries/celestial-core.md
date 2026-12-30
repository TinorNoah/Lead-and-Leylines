+++
path = "mods/celestial-core.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data", "bytecode"]
checked = 2026-12-30
gaps = []
+++

# Celestial Core

Core library and shared content mod for the Celestial suite (`celestial_core` 2.0.2, bundling `celestial_invoker`, Registrate, and L2 libraries via jar-in-jar). It registers 11 status effects, 4 player attributes, 3 material gear sets, structure loot boxes, drop-modifier materials, and progression/combat hooks used by [Celestial Artifacts](celestial-artifacts.md) and [Celestial Enchantments](celestial-enchantments.md).

## Abilities and progression

Celestial Core adds 11 `MobEffect` entries, 3 brewable potions (`crit_rate`, `crit_damage`, `arrow_damage`, each standard 6000 ticks and extended 9600 ticks), 4 player attributes (`EntityAttributeModificationEvent`), and a persistent player flag attachment (`celestial_core:flag_data`).

| Name | ID | Notes |
| --- | --- | --- |
| Arrow Damage | `celestial_core:arrow_damage` | Beneficial (brewed from `celestial_core:light_fragment`; 6000 / 9600 ticks). Adds `+0.2` per level to `l2damagetracker:bow_strength` (`ADD_VALUE`). |
| Crit Damage | `celestial_core:crit_damage` | Beneficial (brewed from `celestial_core:fire_essence`; 6000 / 9600 ticks). Adds `+0.1` per level to `l2damagetracker:crit_damage` (`ADD_VALUE`). |
| Crit Rate | `celestial_core:crit_rate` | Beneficial (brewed from `celestial_core:ocean_essence`; 6000 / 9600 ticks). Adds `+0.1` per level to `l2damagetracker:crit_rate` (`ADD_VALUE`). |
| Fear Curse | `celestial_core:fear_curse` | Harmful; unremovable (`beRemove` returns `false`, blocking milk/effect-removal events). On outgoing attack, hurts the attacker for `amplifier * originalDamage * 0.2` (attributed to `lastHurtByMob` or generic). Because `EntityUtils.getEffectLevel` returns the raw 0-indexed `amplifier`, level I deals `0` self-damage and level II deals `20%`. |
| Hidden | `celestial_core:hidden` | Beneficial; unremovable by normal removal events (`beRemove` returns `false`). Adds `+5%` movement speed (`ADD_MULTIPLIED_BASE`), forces `canBeSeenAsEnemy` to `false` via `LivingEntityMixin`, and is removed when the wearer lands an attack (`onHurtMaximized`). |
| Reinforced Blade | `celestial_core:reinforced_blade` | Beneficial. Adds `+10%` attack damage (`ADD_MULTIPLIED_BASE`) and `+0.25` `l2damagetracker:crit_rate` (`ADD_VALUE`) per level. |
| Rotten Curse | `celestial_core:rotten_curse` | Harmful. Every 20 ticks, if `lastDamageSource` is non-null, deals `amplifier + maxHealth * 0.02` using that damage source. Also cancels `EntityTeleportEvent` while active. |
| Silent | `celestial_core:silent` | Neutral. Forces `Entity.dampensVibrations` to `true` via `EntityMixin`, suppressing sculk vibrations. |
| Soul Shatter | `celestial_core:soul_shatter` | Harmful. Applies `-10%` max health and `-10%` movement speed (`ADD_MULTIPLIED_TOTAL`) per level. |
| Unyielding | `celestial_core:unyielding` | Beneficial. In `onHurtMaximized`, zeroes incoming damage that would reduce health to `<= 0`; in `LivingDeathEvent` (HIGHEST priority), cancels death and sets health to `1.0`. |
| Violent | `celestial_core:violent` | Neutral. In `CCAttackListener.onCreateSource`, enables `l2damagetracker` `BYPASS_ARMOR` damage state when valid on the source. |

Custom player attributes (registered with `l2damagetracker` and displayed in `l2tabs:attribute_entry`; AttributeFix leaves `modify_range = false` on all four with range `0.0..1000.0`):

| Name | ID | Notes |
| --- | --- | --- |
| Arrow Speed | `celestial_core:arrow_speed` | Default `1.0` on players (`FactorAttribute`); scales velocity of player-owned `AbstractArrow` projectiles once in `EntityJoinLevelEvent` (tagged `celestial_core:arrow_speed`). |
| Arrow Knock Back | `celestial_core:arrow_knock` | Default `0.0`; adds flat knockback in `AbstractArrow.doKnockback` via `AbstractArrowInvoker` (tagged `celestial_core:arrow_knock`). |
| Armor Penetration | `celestial_core:armor_penetration` | Default `0.0` (percentage); applied as a transient `-ap` `ADD_MULTIPLIED_TOTAL` modifier on the target's `armor` during `CCAttackListener.onAttack`, removed in `onHurtMaximized`. |
| Toughness Penetration | `celestial_core:toughness_penetration` | Default `0.0` (percentage); same transient modifier on `armor_toughness`. |
| Nether Stage flag | `celestial_core:nether_stage` | Player flag stored in `celestial_core:flag_data` when a player kills a `minecraft:wither` (`CCGeneralEventHandler.onLivingDeath`). Gates `light_fragment`, `midnight_fragment`, and `cursed_essence` drops (and a vex drop in Celestial Artifacts). |

## Items and gear

### Materials and drops

Global Loot Modifiers built with `AddItemModifier` only fire when `DAMAGE_SOURCE` is present in the loot context. Most materials feed recipes in [Celestial Artifacts](celestial-artifacts.md).

| Name | ID | Notes |
| --- | --- | --- |
| Broken Totem | `celestial_core:broken_totem` | `brokenTotemChance` (`0.5`) chance to be added directly to inventory when a player triggers a Totem of Undying (`LivingUseTotemEvent`). Used in `minecraft:totem_of_undying` crafting (`celestial_core:totem_of_undying`) and `celestial_artifacts:cursed_totem`. |
| Celestial Fragment | `celestial_core:celestial_fragment` | Overworld night drop event (`StartFallEventHandler`): every `celestialFragmentInterval` (`6000` ticks / 300s), rolls `celestialFragmentChance` (`0.5`) to spawn 1 invulnerable, infinite-lifespan item entity `50–100` blocks horizontally from a random Overworld player at `y = 150–220` falling at `vy = -2.5`. Still-falling items (`vy < -0.5`) are discarded at dawn. Used in 2 Celestial Artifacts recipes. |
| Cursed Essence | `celestial_core:cursed_essence` | GLM (`drops/cursed_essence`): `cursedEssenceChance` (`0.05`) from any damage-source kill by a player holding a curse-enchanted item in `MAINHAND`, after the player holds flag `celestial_core:nether_stage`. Used in 5 Celestial Artifacts recipes. |
| Death Essence | `celestial_core:death_essence` | GLM (`drops/death_essence`): `deathEssenceChance` (`0.6`) when an entity with `maxHealth >= deathEssenceMinHealth` (`100`) dies to `#celestial_core:wither` (`minecraft:wither` or `minecraft:wither_skull`). Used in 9 Celestial Artifacts recipes. |
| Earth Core | `celestial_core:earth_core` | Shaped 3x3 craft (`celestial_core:earth_core`): amethyst block, crying obsidian, quartz block, `#minecraft:diamond_ores`, end stone, `#minecraft:emerald_ores`, lapis block, gilded blackstone, redstone block. Used in 4 Celestial Artifacts recipes. |
| Fire Essence | `celestial_core:fire_essence` | GLM (`drops/fire_essence`): `fireEssenceChance` (`0.08`) from `minecraft:blaze` killed by a player. Used as the handle for Virtual Gold tools, Crit Damage potion brewing, and 10 Celestial Artifacts recipes. |
| Guardian Spike | `celestial_core:guardian_spike` | GLM (`drops/guardian_spike` and `drops/elder_guardian_spike`): `guardianSpikeChance` (`0.2`) from both `minecraft:guardian` and `minecraft:elder_guardian` (no player-kill check). Used in `reinforced_ocean_ingot` and as the handle for Ocean tools. |
| Heart Fragment | `celestial_core:heart_fragment` | GLM (`drops/heart_fragment`): guaranteed drop from `minecraft:pillager` killed by a charged `minecraft:creeper` (`ChargedCreeperKillCondition`). Used in `minecraft:turtle_scute` override recipe and 4 Celestial Artifacts recipes. |
| Light Fragment | `celestial_core:light_fragment` | GLM (`drops/light_fragment`): `lightFragmentChance` (`0.05`) from `minecraft:husk` when the killer holds `celestial_core:nether_stage`. Used in `minecraft:experience_bottle` override recipe, Arrow Damage potion brewing, and 15 Celestial Artifacts recipes. |
| Midnight Fragment | `celestial_core:midnight_fragment` | GLM (`drops/midnight_fragment`): `midnightFragmentChance` (`0.05`) from `minecraft:stray` when the killer holds `celestial_core:nether_stage`. Used in 6 Celestial Artifacts recipes. |
| Ocean Essence | `celestial_core:ocean_essence` | GLM (`drops/ocean_essence`): `oceanEssenceChance` (`0.08`) from `minecraft:guardian` killed by a player (does not drop from elder guardians). Used as the smithing template for Ocean armor, Crit Rate potion brewing, fluid transformation to `heart_of_the_sea` (broken — see Problems found), `minecraft:turtle_scute` override recipe, and 10 Celestial Artifacts recipes. |
| Permafrost Crystal | `celestial_core:permafrost_crystal` | Injected into `minecraft:chests/igloo_chest` via GLM (`celestial_core:igloo_chest`, 1:2 vs air = 1/3 chance). |
| Pure Nether Star | `celestial_core:pure_nether_star` | GLM (`drops/pure_nether_star`): guaranteed drop from `minecraft:wither` killed by a player with `>= pureNetherStarEffectCount` (`12`) `BENEFICIAL` effects (tooltip says "more than 12"). Used in 4 Celestial Artifacts recipes. |
| Sakura Fragment | `celestial_core:sakura_fragment` | GLM (`drops/sakura_fragment`, `ExtraDropModifier`): `sakuraFragmentChance` (`0.1`) from breaking `minecraft:cherry_leaves` **only when the block would otherwise drop nothing** (`generatedLoot.isEmpty()`). Used in `sakura_steel`, `minecraft:pink_petals` override recipe, and `celestial_artifacts:sakura_hairpin`. |
| Shulker Scrap | `celestial_core:shulker_scrap` | GLM (`drops/shulker_scrap`): `shulkerScrapChance` (`0.5`) from `minecraft:shulker` killed by `#minecraft:is_explosion`. Used in 4 Celestial Artifacts recipes. |
| Soaring Wings | `celestial_core:soaring_wings` | GLM (`drops/soaring_wings`): guaranteed drop from `minecraft:phantom` killed by a player at `y >= 619.0` (tooltip says `y=620`). Used in 5 Celestial Artifacts recipes. |
| Treasure Fragment | `celestial_core:treasure_fragment` | Injected into `minecraft:chests/abandoned_mineshaft` via GLM (`celestial_core:abandoned_mineshaft`, 1:2 vs air = 1/3 chance). Used in 15 Celestial Artifacts recipes. |
| Void Essence | `celestial_core:void_essence` | Injected into `minecraft:chests/end_city_treasure` via GLM (`celestial_core:end_city_treasure`, 1:4 vs air = 1/5 chance). Used in 5 Celestial Artifacts recipes. |
| Warden Sclerite | `celestial_core:warden_sclerite` | GLM (`drops/warden_sclerite`): `wardenScleriteChance` (`0.5`) from `minecraft:warden` killed by a player. Used in 5 Celestial Artifacts recipes. |

### Ingots, nuggets, and storage blocks

| Name | ID | Notes |
| --- | --- | --- |
| Ocean Ingot | `celestial_core:ocean_ingot` | Shapeless craft: 1 iron ingot + 2 prismarine crystals + 2 prismarine shards. Used in `reinforced_ocean_ingot` and `celestial_artifacts:sea_god_crown`. |
| Reinforced Ocean Ingot | `celestial_core:reinforced_ocean_ingot` | Shapeless craft: 1 `ocean_ingot` + 4 `guardian_spike`, or from block / 9 nuggets. Used for Ocean tools, Ocean armor smithing, and `celestial_artifacts:sea_god_scroll`. |
| Reinforced Ocean Nugget | `celestial_core:reinforced_ocean_nugget` | 9 from 1 `reinforced_ocean_ingot`; 9 craft back into 1 ingot. |
| Reinforced Ocean Block | `celestial_core:reinforced_ocean_block` | Storage block (hardness `6.0`, Rare); 9 `reinforced_ocean_ingot` ↔ 1 block. Self-drop loot table. |
| Sakura Steel | `celestial_core:sakura_steel` | Shapeless craft: 1 copper ingot + 1 gold ingot + 2 `sakura_fragment`, or from block / 9 nuggets. Used for Sakura gear and `celestial_artifacts:sakura_hairpin`. |
| Sakura Steel Nugget | `celestial_core:sakura_steel_nugget` | 9 from 1 `sakura_steel`; 9 craft back into 1 ingot. |
| Sakura Steel Block | `celestial_core:sakura_steel_block` | Storage block (hardness `5.0`, Epic); 9 `sakura_steel` ↔ 1 block. Self-drop loot table. |
| Virtual Gold Ingot | `celestial_core:virtual_gold_ingot` | From `virtual_gold_block` or 9 `virtual_gold_nugget` (no direct alloy recipe). Used for Virtual Gold gear. |
| Virtual Gold Nugget | `celestial_core:virtual_gold_nugget` | 4 GLMs (`drops/virtual_gold_{head,chest,legs,feet}`): `virtualGoldNuggetChance` (`0.5`) per enchanted vanilla golden armor piece worn by a non-`ArmorStand` `LivingEntity` killed while on fire. Used for `virtual_gold_ingot` and `minecraft:experience_bottle` override recipe. |
| Virtual Gold Block | `celestial_core:virtual_gold_block` | Storage block (hardness `7.0`, Epic); 9 `virtual_gold_ingot` ↔ 1 block. Self-drop loot table. |

### Loot boxes

`LootTableBox` items roll the referenced vanilla structure chest loot table on right-click (`LootContextParamSets.GIFT`, using player luck) and shrink by 1 in survival. None of the five boxes have recipes or loot tables inside `celestial_core`; they are fished via `celestial_artifacts:treasure_hunter_necklace` using `FishingCooldownModifier`.

| Name | ID | Notes |
| --- | --- | --- |
| Desert Pyramid Loot Box | `celestial_core:desert_pyramid_loot_box` | Uncommon. Right-click rolls `minecraft:chests/desert_pyramid` using `GIFT` loot context with player luck. No recipe/loot table in `celestial_core`; fished via `celestial_artifacts:treasure_hunter_necklace` in `#minecraft:has_structure/desert_pyramid`. |
| Igloo Loot Box | `celestial_core:igloo_loot_box` | Rare. Right-click rolls `minecraft:chests/igloo_chest`. Fished via `celestial_artifacts:treasure_hunter_necklace` in `#minecraft:has_structure/igloo`. |
| Jungle Pyramid Loot Box | `celestial_core:jungle_pyramid_loot_box` | Epic. Right-click rolls `minecraft:chests/jungle_temple`. Fished via `celestial_artifacts:treasure_hunter_necklace` in `#minecraft:has_structure/jungle_temple`. |
| Manson Loot Box | `celestial_core:manson_loot_box` | Epic (typo in ID/display name: "Manson"). Right-click rolls `minecraft:chests/woodland_mansion`. Fished via `celestial_artifacts:treasure_hunter_necklace` in `#minecraft:has_structure/woodland_mansion`. |
| Pillager Outpost Loot Box | `celestial_core:pillager_outpost_loot_box` | Epic. Right-click rolls `minecraft:chests/pillager_outpost`. Fished via `celestial_artifacts:treasure_hunter_necklace` in `#minecraft:has_structure/pillager_outpost`. |

### Ocean gear (`celestial_core:ocean`)

Mining tier level `3`, tool speed `6`, enchantability `12`, armor durability multiplier `30`. Tools multiply mining speed by `5.0x` when `CelestialCore_oceanTool_inWater` is true (updated only while `selected` in `inventoryTick`), canceling the underwater penalty. Wearing **any single piece** grants `minecraft:mining_fatigue` immunity (`l2damagetracker:armor_immunity`, `full: false`); wearing all 4 pieces grants `minecraft:water_breathing` (40 ticks refreshed). Runtime attributes below include stamina/poise stats injected by [Epic Fight - Poise and Stance](epic-fight-bks-poise-stance.md).

| Name | ID | Notes |
| --- | --- | --- |
| Ocean Sword | `celestial_core:ocean_sword` | durability 1200, attack_damage +5 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand. Shaped (`reinforced_ocean_ingot` + `guardian_spike`). |
| Ocean Pickaxe | `celestial_core:ocean_pickaxe` | durability 1200, attack_damage +3 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand. Shaped (`reinforced_ocean_ingot` + `guardian_spike`). |
| Ocean Axe | `celestial_core:ocean_axe` | durability 1200, attack_damage +7 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand. Shaped (`reinforced_ocean_ingot` + `guardian_spike`). |
| Ocean Shovel | `celestial_core:ocean_shovel` | durability 1200, attack_damage +3 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand. Shaped (`reinforced_ocean_ingot` + `guardian_spike`). |
| Ocean Hoe | `celestial_core:ocean_hoe` | durability 1200, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand. Shaped (`reinforced_ocean_ingot` + `guardian_spike`). |
| Ocean Helmet | `celestial_core:ocean_helmet` | durability 330, armor +3 head, armor_toughness +2 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head. Smithing (`ocean_essence` template + iron helmet + `reinforced_ocean_ingot`). |
| Ocean Chestplate | `celestial_core:ocean_chestplate` | durability 480, armor +8 chest, armor_toughness +2 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest. Smithing (`ocean_essence` template + iron chestplate + `reinforced_ocean_ingot`). |
| Ocean Leggings | `celestial_core:ocean_leggings` | durability 450, armor +6 legs, armor_toughness +2 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs. Smithing (`ocean_essence` template + iron leggings + `reinforced_ocean_ingot`). |
| Ocean Boots | `celestial_core:ocean_boots` | durability 390, armor +3 feet, armor_toughness +2 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet. Smithing (`ocean_essence` template + iron boots + `reinforced_ocean_ingot`). |

### Sakura gear (`celestial_core:sakura`)

Mining tier level `2`, tool speed `5`, enchantability `15`, armor durability multiplier `15`. Restores `1` durability every `sakuraToolRecoveryTime` (`5`s) — armor when equipped in an armor slot, tools anywhere in the player's inventory. Wearing **any single piece** grants `minecraft:poison` immunity (`full: false`).

| Name | ID | Notes |
| --- | --- | --- |
| Sakura Sword | `celestial_core:sakura_sword` | durability 260, attack_damage +4 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand. Shaped (`sakura_steel` + `minecraft:cherry_log`). |
| Sakura Pickaxe | `celestial_core:sakura_pickaxe` | durability 260, attack_damage +3 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand. Shaped (`sakura_steel` + `minecraft:cherry_log`). |
| Sakura Axe | `celestial_core:sakura_axe` | durability 260, attack_damage +6 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand. Shaped (`sakura_steel` + `minecraft:cherry_log`). |
| Sakura Shovel | `celestial_core:sakura_shovel` | durability 260, attack_damage +3 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand. Shaped (`sakura_steel` + `minecraft:cherry_log`). |
| Sakura Hoe | `celestial_core:sakura_hoe` | durability 260, attack_damage -1 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand. Shaped (`sakura_steel` + `minecraft:cherry_log`). |
| Sakura Helmet | `celestial_core:sakura_helmet` | durability 165, armor +2 head, epicfight_poise:poise +8 head. Shaped (`sakura_steel`). |
| Sakura Chestplate | `celestial_core:sakura_chestplate` | durability 240, armor +6 chest, epicfight:stamina -0.75 chest, epicfight_poise:poise +24 chest. Shaped (`sakura_steel`). |
| Sakura Leggings | `celestial_core:sakura_leggings` | durability 225, armor +5 legs, epicfight:stamina -1.5 legs, epicfight_poise:poise +20 legs. Shaped (`sakura_steel`). |
| Sakura Boots | `celestial_core:sakura_boots` | durability 195, armor +2 feet, epicfight_poise:poise +8 feet. Shaped (`sakura_steel`). |

### Virtual Gold gear (`celestial_core:virtual_gold`)

Mining tier level `3`, tool speed `7`, enchantability `30`, armor durability multiplier `22`. Tools gain `+virtualGoldToolPerAdd` (`+5%`) mining speed and attack damage (`multBase`) per distinct enchantment on the stack (`getTagEnchantments().size()`, not summed levels). Armor uses a custom client model (`VGArmorModel`); wearing **any single piece** grants `minecraft:wither` immunity (`full: false`), and all 4 pieces grant `minecraft:fire_resistance`.

| Name | ID | Notes |
| --- | --- | --- |
| Virtual Gold Sword | `celestial_core:virtual_gold_sword` | durability 1200, attack_damage +6 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand. Shaped (`virtual_gold_ingot` + `fire_essence`). |
| Virtual Gold Pickaxe | `celestial_core:virtual_gold_pickaxe` | durability 1200, attack_damage +4 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand. Shaped (`virtual_gold_ingot` + `fire_essence`). |
| Virtual Gold Axe | `celestial_core:virtual_gold_axe` | durability 1200, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand. Shaped (`virtual_gold_ingot` + `fire_essence`). |
| Virtual Gold Shovel | `celestial_core:virtual_gold_shovel` | durability 1200, attack_damage +4 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand. Shaped (`virtual_gold_ingot` + `fire_essence`). |
| Virtual Gold Hoe | `celestial_core:virtual_gold_hoe` | durability 1200, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand. Shaped (`virtual_gold_ingot` + `fire_essence`). |
| Virtual Gold Helmet | `celestial_core:virtual_gold_helmet` | durability 242, armor +3 head, armor_toughness +2 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head. Shaped (`virtual_gold_ingot`). |
| Virtual Gold Chestplate | `celestial_core:virtual_gold_chestplate` | durability 352, armor +8 chest, armor_toughness +2 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest. Shaped (`virtual_gold_ingot`). |
| Virtual Gold Leggings | `celestial_core:virtual_gold_leggings` | durability 330, armor +6 legs, armor_toughness +2 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs. Shaped (`virtual_gold_ingot`). |
| Virtual Gold Boots | `celestial_core:virtual_gold_boots` | durability 286, armor +3 feet, armor_toughness +2 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet. Shaped (`virtual_gold_ingot`). |

## Weapons and vehicles

Both registered entities belong to the bundled `celestial_invoker` library (`21nf10ce3`) and are not spawned directly by `celestial_core`.

| Name | ID | Notes |
| --- | --- | --- |
| Air Blade | `celestial_invoker:air_blade` | Bundled `celestial_invoker` projectile (`0.5 x 0.5`, gravity-free, fire-immune, default damage `2.0`, life `100` ticks). Supports `IAirBladeUser` callbacks and spawns `CRIT` (or custom) trail particles; not spawned by `celestial_core` itself. |
| Generic Arrow | `celestial_invoker:generic_arrow` | Bundled `celestial_invoker` `AbstractArrow` subclass (`0.5 x 0.5`) configured via `ArrowDataHolder` (damage, pierce, optional zero gravity, optional water-drag bypass at `0.99`, tick/hit callbacks); not spawned by `celestial_core` itself. |

## In this pack

- **No pack overrides or configs**: nothing under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` references `celestial_core`. The runtime server config (`celestial_configs/celestial_core-server.toml`) matches jar defaults in both `.cache/mod-reference/server-config/` and Prism:
  - Drop chances: `fireEssenceChance = 0.08`, `oceanEssenceChance = 0.08`, `deathEssenceChance = 0.6` (`deathEssenceMinHealth = 100`), `wardenScleriteChance = 0.5`, `shulkerScrapChance = 0.5`, `lightFragmentChance = 0.05`, `midnightFragmentChance = 0.05`, `sakuraFragmentChance = 0.1`, `virtualGoldNuggetChance = 0.5`, `guardianSpikeChance = 0.2`, `brokenTotemChance = 0.5`, `cursedEssenceChance = 0.05`, `celestialFragmentChance = 0.5` (`celestialFragmentInterval = 6000` ticks).
  - Requirements and gear tuning: `pureNetherStarEffectCount = 12`, `sakuraToolRecoveryTime = 5`s, `virtualGoldToolPerAdd = 0.05`.
- **Vanilla recipe additions/overrides (`data/minecraft/recipe/`)**:
  - `minecraft:crying_obsidian` — shapeless: `obsidian` + `ghast_tear` (1)
  - `minecraft:experience_bottle` — shapeless: `glass_bottle` + `virtual_gold_nugget` + `light_fragment` (3)
  - `minecraft:name_tag` — shapeless: `paper` + `string` + `iron_ingot` (1)
  - `minecraft:pink_petals` — shapeless: 2× `sakura_fragment` (4)
  - `minecraft:turtle_scute` — shapeless: `ocean_essence` + `heart_fragment` + `seagrass` (2)
  - `celestial_core:totem_of_undying` (in `celestial_core` namespace) — shaped craft yielding `minecraft:totem_of_undying` from 2 emerald, 3 gold ingot, `broken_totem`, `light_fragment`.
- **Note on "missing" items**: the 20 items flagged with no recipe/loot/trade in the runtime scan are all accounted for — 15 come from GLMs or server events (`StartFallEventHandler`, `LivingUseTotemEvent`), and the 5 `LootTableBox` items come from Celestial Artifacts' biome fishing GLMs.

### Problems found

- **Fluid transformation (`minecraft:heart_of_the_sea`) throws `IndexOutOfBoundsException` when triggered** (upstream bug in `celestial_core` 2.0.2): `FluidTransformationRecipe.Inv` calls `super(new ItemStack[0])` (bytecode-verified: `SimpleContainer` sets `items = NonNullList.of(ItemStack.EMPTY, new ItemStack[0])`, length `0`), even though `Inv.size()` returns `9`. In `ItemEntityMixin.celestial_core$tick$recipe`, matching `minecraft:diamond` + `celestial_core:ocean_essence` over `minecraft:water` calls `selected.getItem().split(1)` and then `inv.setItem(0, ...)`, which calls `items.set(0, ...)` on a 0-length list. Additionally, `matches()` always returns `true`, so `getRecipeFor` runs every `ItemEntity` tick server-side and would only ever evaluate the first registered fluid transformation recipe.
- **`fear_curse` level I deals zero self-damage**: `CCAttackListener.onHurt` multiplies by `EntityUtils.getEffectLevel(...)`, which returns the raw 0-indexed `amplifier` (`0` for Fear Curse I, `1` for II), so Fear Curse I does nothing despite the effect description.
- **Minor tooltip / data mismatches**: `soaring_wings` checks `y >= 619.0` (tooltip says `y=620`); `pure_nether_star` checks `>= 12` beneficial effects (tooltip says "more than 12"); `guardian_spike` also drops from elder guardians (tooltip names only Guardian); `celestial_fragment` spawns 50–100 blocks horizontally away at `y = 150–220` once per `6000` night ticks (tooltip says "fall on the player from above"); `sakura_fragment` only rolls when `cherry_leaves` would drop nothing; `manson_loot_box` is misspelled in ID and display name (`Manson Loot Box`).

## Technical behaviour

- **Mixins (`celestial_core.mixins.json`)**:
  - Common: `AbstractArrowInvoker` (applies `arrow_knock`), `EntityMixin` (`silent` dampens vibrations), `ItemEntityMixin` (runs fluid transformation recipe lookup every server-side `ItemEntity.tick`), `ItemStackMixin` (posts `DamageItemEvent` wrapping `setDamageValue` in `hurtAndBreak`), `LivingEntityMixin` (`hidden` forces `canBeSeenAsEnemy = false`; posts `LivingJumpEvent` on `getJumpPower*`).
  - Client: `GameRenderMixin` (prevents ambient Night Vision from pulsing near expiration), `ScreenEffectMixin` (posts `RenderScreenEffectEvent` and draws black flame overlay for abyssal flame entities).
- **Bundled `celestial_invoker` mixins (`celestial_invoker.mixins.json`)**: common `LivingEntityMixin` posts `LivingHealthChangeEvent` around `EntityData.set(DATA_HEALTH_ID, ...)` in `setHealth`; client `LevelRendererAccessor`.
- **Events and attachments**:
  - `celestial_core:tag_data` (`EntityTagData`, synced via `EntityTagDataSyncPacket`) tracks `celestial_core:abyssal_flame` ticks; `CCGeneralEventHandler.onLivingTick` deals `1%` max health `celestial_core:abyssal_magic` damage every 20 ticks, and client `ClientEvents` renders black/abyss flame layers.
  - `CCAttackListener` registers on L2 Damage Tracker's `AttackEventHandler` at priority `3450` (`violent`, `fear_curse`, `unyielding`, `hidden`, armor/toughness penetration).
  - `CCGeneralEventHandler` cancels `EntityTeleportEvent` for `rotten_curse`, cancels effect removal for unremovable `CelestialEffect`s, grants `broken_totem` on `LivingUseTotemEvent`, grants `celestial_core:nether_stage` on Wither kill, and applies `arrow_speed` on `EntityJoinLevelEvent`.
- **Damage types & tags**: `celestial_core:magic` (bypasses armor/cooldown, avoids guardian thorns, `is_magic`, `ignore_scaling`) and `celestial_core:abyssal_magic` (additionally bypasses effects, enchantments, resistance, and knockback). Tag `#celestial_core:wither` contains `minecraft:wither` and `minecraft:wither_skull`.
- **Bundled jar-in-jar dependencies** (`META-INF/jarjar/metadata.json`): `Registrate` (`MC1.21-1.3.0+55`), `l2core` (`3.0.8+18`), `l2damagetracker` (`3.0.8+4`), `l2itemselector` (`3.0.7`), `l2library` (`3.0.4`), `l2menustacker` (`3.0.9`), `l2serial` (`3.0.9`), `l2tabs` (`3.0.5+1`), `celestial_invoker` (`21nf10ce3`).
- **JEI category**: `CCJeiPlugin` registers `celestial_core:fluid_transformation` (`FluidTransformationRecipeCategory`) showing `FluidTransformationRecipe` entries (`heart_of_the_sea`).

## Integrations

- [Celestial Artifacts](celestial-artifacts.md) consumes most `celestial_core` materials, awards the 5 `LootTableBox` items via `FishingCooldownModifier` with `treasure_hunter_necklace`, gates a vex drop on `celestial_core:nether_stage`, and applies `celestial_core` effects (`reinforced_blade`, `unyielding`, `hidden`, `arrow_damage`, `soul_shatter`) and arrow attributes (`arrow_speed`, `arrow_knock`).
- [Celestial Enchantments](celestial-enchantments.md) depends on `celestial_core` and `celestial_invoker` utilities/damage types.
- [JEI](jei.md) loads `CCJeiPlugin` to display the `Fluid Transformation` category.
- [AttributeFix](attributefix.md) generates per-attribute JSON configs under `config/attributefix/celestial_core/` (all left at `modify_range = false`, `0.0..1000.0`).
- [Epic Fight - Poise and Stance](epic-fight-bks-poise-stance.md) attaches poise/stance/stamina modifiers to the Ocean, Sakura, and Virtual Gold tools and armor in the final runtime data.

## Needs a runtime test

- Drop `minecraft:diamond` and `celestial_core:ocean_essence` into `minecraft:water` to confirm whether `FluidTransformationRecipe.Inv` throws `IndexOutOfBoundsException` as indicated by `SimpleContainer` bytecode (and whether items are consumed before the throw).
- Verify `celestial_fragment` night spawning distance/visibility (`50–100` blocks away at `y = 150–220`) and whether players reliably find it before daytime.
- Confirm `fear_curse` I vs II self-damage behavior in combat.
- Client-side visual check for `GameRenderMixin` (ambient Night Vision), `ScreenEffectMixin` (abyssal flame overlay), and `VGArmorModel` rendering on Virtual Gold armor.

## Evidence

- Pack entry: `pack/mods/celestial-core.pw.toml` (`celestial_core-2.0.2.jar`, `side = "both"`, `sha1:7f2797a30d27353d5826796ff45a2adb23f690af`, CurseForge project `988783`, file `8872040`).
- Archive inspection: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/jarjar/metadata.json`, `celestial_core.mixins.json`, nested `celestial_invoker-21nf10ce3.jar` (`META-INF/neoforge.mods.toml`, `celestial_invoker.mixins.json`), `data/celestial_core/` (recipes, loot modifiers, loot tables, damage types, tags, advancements), `data/minecraft/recipe/` (5 overrides), `data/l2damagetracker/data_maps/armor_material/armor_immunity.json`, `data/l2tabs/data_maps/attribute/attribute_entry.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`.
- Decompiled source inspected: `.cache/mod-reference/src/celestial-core/main/` (`CelestialCore`, `CCEffects`, `CCAttributes`, `CCItems`, `CCMaterials`, `CelestialFlags`, `CCObjects`, `CCModConfig`, `CCDamageTypes`, `CCDataMapGen`, `CCAttackListener`, `CCGeneralEventHandler`, `StartFallEventHandler`, `ClientEvents`, `CCJeiPlugin`, `FluidTransformationRecipe`, `LootTableBox`, `VirtualGoldArmorItem`, effects, series gear, loot modifiers/conditions, mixins, `EntityUtils`, `ItemUtils`), nested `celestial_invoker` (`CIEntities`, `AirBladeEntity`, `GenericArrowEntity`, `LivingEntityMixin`), nested `l2damagetracker` (`ArmorImmunity`, `L2DTGeneralEventHandler`, `ExtraToolConfig`), and sibling `celestial-artifacts` (`LootBoxEnum`, `CAGLMProvider`, `CCEffects`/`CCAttributes`/`NETHER_STAGE` references).
- Bytecode verified via Prism `javap`: `net.minecraft.world.SimpleContainer` constructors and `setItem` in `client-1.21.1-20240808.144430-srg.jar`.
- Inventory & runtime data: `docs/mods/reference/data/celestial-core.tsv` (74 rows: 11 effects, 2 entities, 61 items), `.cache/mod-reference/kit/lang/celestial-core.json`, `.cache/mod-reference/server-config/celestial_configs/celestial_core-server.toml` (identical to Prism config), `.cache/mod-reference/server-config/attributefix/celestial_core/*.json`, and `python3 scripts/mod_reference.py show` checks.
