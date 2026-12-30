+++
path = "mods/mythic-upgrades.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Mythic Upgrades

Mythic Upgrades (`mythicupgrades`, `mythicupgrades-neoforge-1.21.1-5.1.1.jar`, `both` sides, MIT, author `trique`) adds four underground/Nether/End crystal biomes, **8** mythic gem tiers (**Ametrine**, **Aquamarine**, **Citrine**, **Jade**, **Peridot**, **Ruby**, **Sapphire**, **Topaz**) plus **Necoium**, matching armor/tool upgrades, smithing templates, potions, building blocks, trim materials, and **13** status effects. It registers **349** runtime entries (**4** biomes, **13** status effects, **332** items; **8** empty-obtain rows: the 8 `budding_*_crystal` blocks).

Required dependencies: `neoforge` `[21.1.80,)`, `minecraft` `1.21.1`, `cloth_config` `[15.0.0,)` (declared `side = "CLIENT"`). Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Biome overlay mixins at `priority = 500`:** `MixinMultiNoiseBiomeSource` and `MixinTheEndBiomeSource` inject at `@At("HEAD")` of `getNoiseBiome` and short-circuit with `cir.setReturnValue(...)` whenever inside a noise patch — running **before** [biolith](biolith.md)'s `priority = 900` End mixin (`MixinTBTheEndBiomeSource`).
- **Vanilla-namespace recipes (`data/minecraft/recipe/`):** Ships 30 smelting/blasting recipes in the `minecraft` namespace, all for `mythicupgrades`' own ores and `raw_necoium` (no vanilla recipe overrides).
- **Template logger client mixins:** `MixinMinecraft` and `MixinTitleScreen` (`mythicupgrades.neoforge.mixins.json`) only log version info on init.
- **Default config (`.cache/mod-reference/server-config/mythicupgrades.json`, no pack override):**
  - Armor effect levels across all 8 gem sets: helmet `2`, chestplate `3`, leggings `3`, boots `2`.
  - Overworld caves: `WORLDGEN_CAVE_DENSITY = 0.04`, `RADIUS = 96`, `MIN_Y = -60`, `MAX_Y = 16`.
  - Nether rifts: `WORLDGEN_NETHER_DENSITY = 0.05`, `RADIUS = 96`.
  - End barrens: `WORLDGEN_END_DENSITY = 0.1`, `RADIUS = 176` (outside `1,024` blocks from origin).

## Technical behaviour

- **Mixins (`mythicupgrades.mixins.json` + `mythicupgrades.neoforge.mixins.json`):** 8 common (`accessor.HolderReferenceAccessor`, `ArmorTrimMixin`, `BlockBehaviourMixin`, `LightningBoltMixin`, `LivingEntityMixin`, `MixinMultiNoiseBiomeSource`, `MixinTheEndBiomeSource`, `ServerPlayerGameModeMixin`) + 2 client (`MixinMinecraft`, `MixinTitleScreen`).
- **Biome modifiers (4):** `add_overworld_geodes` (`#minecraft:is_overworld`), `add_necoium_ores` (`#minecraft:is_overworld`), `add_nether_geodes` (`#minecraft:is_nether`), `add_end_geodes` (`#minecraft:is_end`).
- **Custom damage types (8):** `citrine_chain_damage_type`, `deflecting_damage_type`, `ice_bomb_burst_damage_type`, `ice_shield_reflect_damage_type`, `percentage_damage_type`, `peridot_incubation_damage_type`, `static_field_damage_type`, `topaz_shock_damage_type` (with tags under `bypasses_armor`, `bypasses_cooldown`, `bypasses_effects`).
- **Armor trim materials (9):** All 8 mythic gems + `necoium`.
- **Data footprint:** `893` advancements, `889` recipes, `234` loot tables, `46` placed features, `44` configured features, `481` lang keys.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Biome (4) | `mythicupgrades:cold_mythic_caves` | temperature 0.4. Overworld cave overlay (`Y -60..16`, `temperature < 0`, radius `96`, density `0.04`). |
| Biome (4) | `mythicupgrades:mythic_barrens` | temperature 0.5. End outer-island overlay (outside `1,024` blocks, radius `176`, density `0.1`). |
| Biome (4) | `mythicupgrades:mythic_rifts` | temperature 2. Nether biome overlay (radius `96`, density `0.05`). |
| Biome (4) | `mythicupgrades:warm_mythic_caves` | temperature 1.2. Overworld cave overlay (`Y -60..16`, `temperature >= 0`, radius `96`, density `0.04`). |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effect (13) | `mythicupgrades:arcane_aura` | Ametrine armor aura: levitation (`radius = 1.0/lvl`, `amp = 1/lvl`, `30` ticks). |
| Status effect (13) | `mythicupgrades:blood_thirst` | Ruby armor aura: lifesteal heal (`radius = 3.0/lvl`, `heal = 3%/lvl`). |
| Status effect (13) | `mythicupgrades:charged` | Citrine tool/armor effect: periodic lightning strikes (`1..3`, spread `1.5`, `60` ticks). |
| Status effect (13) | `mythicupgrades:damage_deflection` | Sapphire armor effect: deflect chance (`5%/lvl`) + bonus damage (`0.5/lvl`, max `5.0`). |
| Status effect (13) | `mythicupgrades:freeze` | Aquamarine / Citrine freeze effect (tool `18`/`5` ticks, ice shield `10` ticks). |
| Status effect (13) | `mythicupgrades:ice_bomb` | Aquamarine tool effect: burst radius `5.0`, damage `4.0`, freeze `18` ticks (`60` ticks). |
| Status effect (13) | `mythicupgrades:ice_shield` | Aquamarine armor effect: freezes melee attackers (`10` ticks). |
| Status effect (13) | `mythicupgrades:jade_aura` | Jade armor/tool effect: speed (`+10%/lvl`), jump (`+5%/lvl`), leaves lingering trail (`60` ticks). |
| Status effect (13) | `mythicupgrades:lethal_incubation` | Peridot tool effect: delayed poison burst (`100` ticks, radius `5.0`, damage `1.5`, poison `60` ticks). |
| Status effect (13) | `mythicupgrades:miasma` | Peridot armor effect: periodic poison cloud (`radius = 1.0/lvl`, max amp `9`, every `200` ticks). |
| Status effect (13) | `mythicupgrades:necoium_share` | Necoium armor/tool effect (see `LivingEntityMixin`). |
| Status effect (13) | `mythicupgrades:static_field` | Citrine armor aura: radius `0.4/lvl`, `0.2` dmg/lvl/s (stacks `+0.1`, resets `60` ticks). |
| Status effect (13) | `mythicupgrades:topaz_reaction` | Topaz armor/tool effect: shock damage (`0.25/lvl`), knockback (`0.25/lvl`), fall reduction (`5%/lvl`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Ores, gems & metals (ametrine) | `mythicupgrades:ametrine` | recipe blasting×1, smelting×1 [minecraft:ametrine_from_blasting_ametrine_ore (+1)]; mined mythicupgrades:ametrine_ore |
| Tools & weapons (ametrine) | `mythicupgrades:ametrine_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_axe (+7)] |
| Ores, gems & metals (ametrine) | `mythicupgrades:ametrine_block` | recipe crafting_shaped×1 [mythicupgrades:ametrine_block]; mined mythicupgrades:ametrine_block |
| Armor (ametrine) | `mythicupgrades:ametrine_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_boots (+7)] |
| Armor (ametrine) | `mythicupgrades:ametrine_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_chestplate (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:ametrine_crystal_block]; mined mythicupgrades:ametrine_crystal_block |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_crystal_block_slab (+1)]; mined mythicupgrades:ametrine_crystal_block_slab |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_crystal_block_stairs (+1)]; mined mythicupgrades:ametrine_crystal_block_stairs |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:ametrine_crystal_bricks]; mined mythicupgrades:ametrine_crystal_bricks |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_crystal_bricks_slab (+1)]; mined mythicupgrades:ametrine_crystal_bricks_slab |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_crystal_bricks_stairs (+1)]; mined mythicupgrades:ametrine_crystal_bricks_stairs |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_crystal_bricks_wall (+1)]; mined mythicupgrades:ametrine_crystal_bricks_wall |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_cluster` | mined mythicupgrades:ametrine_crystal_cluster |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:ametrine_crystal_pillar]; mined mythicupgrades:ametrine_crystal_pillar |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:ametrine_crystal_cluster |
| Armor (ametrine) | `mythicupgrades:ametrine_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_helmet (+7)] |
| Tools & weapons (ametrine) | `mythicupgrades:ametrine_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_hoe (+7)] |
| Ores, gems & metals (ametrine) | `mythicupgrades:ametrine_ingot` | recipe crafting_shapeless×2 [mythicupgrades:ametrine_from_block (+1)] |
| Armor (ametrine) | `mythicupgrades:ametrine_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_leggings (+7)] |
| Ores, gems & metals (ametrine) | `mythicupgrades:ametrine_ore` | mined mythicupgrades:ametrine_ore |
| Tools & weapons (ametrine) | `mythicupgrades:ametrine_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_pickaxe (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_schist` | recipe crafting_shaped×1 [mythicupgrades:ametrine_schist]; mined mythicupgrades:ametrine_schist |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_schist_slab (+1)]; mined mythicupgrades:ametrine_schist_slab |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_schist_stairs (+1)]; mined mythicupgrades:ametrine_schist_stairs |
| Crystals & stone (ametrine) | `mythicupgrades:ametrine_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_schist_wall (+1)]; mined mythicupgrades:ametrine_schist_wall |
| Tools & weapons (ametrine) | `mythicupgrades:ametrine_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_shovel (+7)] |
| Tools & weapons (ametrine) | `mythicupgrades:ametrine_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ametrine_from_aquamarine_sword (+7)] |
| Ores, gems & metals (aquamarine) | `mythicupgrades:aquamarine` | recipe blasting×2, smelting×2 [minecraft:aquamarine_from_blasting_aquamarine_ore (+3)]; mined mythicupgrades:aquamarine_ore, mythicupgrades:deepslate_aquamarine_ore |
| Tools & weapons (aquamarine) | `mythicupgrades:aquamarine_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_axe (+7)] |
| Ores, gems & metals (aquamarine) | `mythicupgrades:aquamarine_block` | recipe crafting_shaped×1 [mythicupgrades:aquamarine_block]; mined mythicupgrades:aquamarine_block |
| Armor (aquamarine) | `mythicupgrades:aquamarine_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_boots (+7)] |
| Armor (aquamarine) | `mythicupgrades:aquamarine_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_chestplate (+7)] |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:aquamarine_crystal_block]; mined mythicupgrades:aquamarine_crystal_block |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_crystal_block_slab (+1)]; mined mythicupgrades:aquamarine_crystal_block_slab |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_crystal_block_stairs (+1)]; mined mythicupgrades:aquamarine_crystal_block_stairs |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:aquamarine_crystal_bricks]; mined mythicupgrades:aquamarine_crystal_bricks |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_crystal_bricks_slab (+1)]; mined mythicupgrades:aquamarine_crystal_bricks_slab |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_crystal_bricks_stairs (+1)]; mined mythicupgrades:aquamarine_crystal_bricks_stairs |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_crystal_bricks_wall (+1)]; mined mythicupgrades:aquamarine_crystal_bricks_wall |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_cluster` | mined mythicupgrades:aquamarine_crystal_cluster |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:aquamarine_crystal_pillar]; mined mythicupgrades:aquamarine_crystal_pillar |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:aquamarine_crystal_cluster |
| Armor (aquamarine) | `mythicupgrades:aquamarine_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_helmet (+7)] |
| Tools & weapons (aquamarine) | `mythicupgrades:aquamarine_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_hoe (+7)] |
| Ores, gems & metals (aquamarine) | `mythicupgrades:aquamarine_ingot` | recipe crafting_shapeless×2 [mythicupgrades:aquamarine_from_block (+1)] |
| Armor (aquamarine) | `mythicupgrades:aquamarine_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_leggings (+7)] |
| Ores, gems & metals (aquamarine) | `mythicupgrades:aquamarine_ore` | mined mythicupgrades:aquamarine_ore |
| Tools & weapons (aquamarine) | `mythicupgrades:aquamarine_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_pickaxe (+7)] |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_schist` | recipe crafting_shaped×1 [mythicupgrades:aquamarine_schist]; mined mythicupgrades:aquamarine_schist |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_schist_slab (+1)]; mined mythicupgrades:aquamarine_schist_slab |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_schist_stairs (+1)]; mined mythicupgrades:aquamarine_schist_stairs |
| Crystals & stone (aquamarine) | `mythicupgrades:aquamarine_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_schist_wall (+1)]; mined mythicupgrades:aquamarine_schist_wall |
| Tools & weapons (aquamarine) | `mythicupgrades:aquamarine_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_shovel (+7)] |
| Tools & weapons (aquamarine) | `mythicupgrades:aquamarine_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/aquamarine_from_ametrine_sword (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:budding_ametrine_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (aquamarine) | `mythicupgrades:budding_aquamarine_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (citrine) | `mythicupgrades:budding_citrine_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (jade) | `mythicupgrades:budding_jade_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (peridot) | `mythicupgrades:budding_peridot_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (ruby) | `mythicupgrades:budding_ruby_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (sapphire) | `mythicupgrades:budding_sapphire_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Crystals & stone (topaz) | `mythicupgrades:budding_topaz_crystal` | no direct recipe/loot (natural geode block; Silk Touch does not drop it) |
| Ores, gems & metals (citrine) | `mythicupgrades:citrine` | recipe blasting×2, smelting×2 [minecraft:citrine_from_blasting_citrine_ore (+3)]; mined mythicupgrades:citrine_ore, mythicupgrades:deepslate_citrine_ore |
| Tools & weapons (citrine) | `mythicupgrades:citrine_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_axe (+7)] |
| Ores, gems & metals (citrine) | `mythicupgrades:citrine_block` | recipe crafting_shaped×1 [mythicupgrades:citrine_block]; mined mythicupgrades:citrine_block |
| Armor (citrine) | `mythicupgrades:citrine_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_boots (+7)] |
| Armor (citrine) | `mythicupgrades:citrine_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_chestplate (+7)] |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:citrine_crystal_block]; mined mythicupgrades:citrine_crystal_block |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_crystal_block_slab (+1)]; mined mythicupgrades:citrine_crystal_block_slab |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_crystal_block_stairs (+1)]; mined mythicupgrades:citrine_crystal_block_stairs |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:citrine_crystal_bricks]; mined mythicupgrades:citrine_crystal_bricks |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_crystal_bricks_slab (+1)]; mined mythicupgrades:citrine_crystal_bricks_slab |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_crystal_bricks_stairs (+1)]; mined mythicupgrades:citrine_crystal_bricks_stairs |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_crystal_bricks_wall (+1)]; mined mythicupgrades:citrine_crystal_bricks_wall |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_cluster` | mined mythicupgrades:citrine_crystal_cluster |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:citrine_crystal_pillar]; mined mythicupgrades:citrine_crystal_pillar |
| Crystals & stone (citrine) | `mythicupgrades:citrine_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:citrine_crystal_cluster |
| Armor (citrine) | `mythicupgrades:citrine_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_helmet (+7)] |
| Tools & weapons (citrine) | `mythicupgrades:citrine_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_hoe (+7)] |
| Ores, gems & metals (citrine) | `mythicupgrades:citrine_ingot` | recipe crafting_shapeless×2 [mythicupgrades:citrine_from_block (+1)] |
| Armor (citrine) | `mythicupgrades:citrine_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_leggings (+7)] |
| Ores, gems & metals (citrine) | `mythicupgrades:citrine_ore` | mined mythicupgrades:citrine_ore |
| Tools & weapons (citrine) | `mythicupgrades:citrine_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_pickaxe (+7)] |
| Crystals & stone (citrine) | `mythicupgrades:citrine_schist` | recipe crafting_shaped×1 [mythicupgrades:citrine_schist]; mined mythicupgrades:citrine_schist |
| Crystals & stone (citrine) | `mythicupgrades:citrine_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_schist_slab (+1)]; mined mythicupgrades:citrine_schist_slab |
| Crystals & stone (citrine) | `mythicupgrades:citrine_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_schist_stairs (+1)]; mined mythicupgrades:citrine_schist_stairs |
| Crystals & stone (citrine) | `mythicupgrades:citrine_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_schist_wall (+1)]; mined mythicupgrades:citrine_schist_wall |
| Tools & weapons (citrine) | `mythicupgrades:citrine_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_shovel (+7)] |
| Tools & weapons (citrine) | `mythicupgrades:citrine_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/citrine_from_ametrine_sword (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:cut_ametrine_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:ametrine_cut_crystal_pillar]; mined mythicupgrades:cut_ametrine_crystal_pillar |
| Crystals & stone (aquamarine) | `mythicupgrades:cut_aquamarine_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:aquamarine_cut_crystal_pillar]; mined mythicupgrades:cut_aquamarine_crystal_pillar |
| Crystals & stone (citrine) | `mythicupgrades:cut_citrine_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:citrine_cut_crystal_pillar]; mined mythicupgrades:cut_citrine_crystal_pillar |
| Crystals & stone (jade) | `mythicupgrades:cut_jade_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:jade_cut_crystal_pillar]; mined mythicupgrades:cut_jade_crystal_pillar |
| Crystals & stone (peridot) | `mythicupgrades:cut_peridot_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:peridot_cut_crystal_pillar]; mined mythicupgrades:cut_peridot_crystal_pillar |
| Crystals & stone (ruby) | `mythicupgrades:cut_ruby_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:ruby_cut_crystal_pillar]; mined mythicupgrades:cut_ruby_crystal_pillar |
| Crystals & stone (sapphire) | `mythicupgrades:cut_sapphire_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:sapphire_cut_crystal_pillar]; mined mythicupgrades:cut_sapphire_crystal_pillar |
| Crystals & stone (topaz) | `mythicupgrades:cut_topaz_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:topaz_cut_crystal_pillar]; mined mythicupgrades:cut_topaz_crystal_pillar |
| Ores, gems & metals (aquamarine) | `mythicupgrades:deepslate_aquamarine_ore` | mined mythicupgrades:deepslate_aquamarine_ore |
| Ores, gems & metals (citrine) | `mythicupgrades:deepslate_citrine_ore` | mined mythicupgrades:deepslate_citrine_ore |
| Ores, gems & metals (necoium) | `mythicupgrades:deepslate_necoium_ore` | mined mythicupgrades:deepslate_necoium_ore |
| Ores, gems & metals (peridot) | `mythicupgrades:deepslate_peridot_ore` | mined mythicupgrades:deepslate_peridot_ore |
| Ores, gems & metals (topaz) | `mythicupgrades:deepslate_topaz_ore` | mined mythicupgrades:deepslate_topaz_ore |
| Ores, gems & metals (jade) | `mythicupgrades:jade` | recipe blasting×1, smelting×1 [minecraft:jade_from_blasting_jade_ore (+1)]; mined mythicupgrades:jade_ore |
| Tools & weapons (jade) | `mythicupgrades:jade_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_axe (+7)] |
| Ores, gems & metals (jade) | `mythicupgrades:jade_block` | recipe crafting_shaped×1 [mythicupgrades:jade_block]; mined mythicupgrades:jade_block |
| Armor (jade) | `mythicupgrades:jade_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_boots (+7)] |
| Armor (jade) | `mythicupgrades:jade_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_chestplate (+7)] |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:jade_crystal_block]; mined mythicupgrades:jade_crystal_block |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_crystal_block_slab (+1)]; mined mythicupgrades:jade_crystal_block_slab |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_crystal_block_stairs (+1)]; mined mythicupgrades:jade_crystal_block_stairs |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:jade_crystal_bricks]; mined mythicupgrades:jade_crystal_bricks |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_crystal_bricks_slab (+1)]; mined mythicupgrades:jade_crystal_bricks_slab |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_crystal_bricks_stairs (+1)]; mined mythicupgrades:jade_crystal_bricks_stairs |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_crystal_bricks_wall (+1)]; mined mythicupgrades:jade_crystal_bricks_wall |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_cluster` | mined mythicupgrades:jade_crystal_cluster |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:jade_crystal_pillar]; mined mythicupgrades:jade_crystal_pillar |
| Crystals & stone (jade) | `mythicupgrades:jade_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:jade_crystal_cluster |
| Armor (jade) | `mythicupgrades:jade_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_helmet (+7)] |
| Tools & weapons (jade) | `mythicupgrades:jade_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_hoe (+7)] |
| Ores, gems & metals (jade) | `mythicupgrades:jade_ingot` | recipe crafting_shapeless×2 [mythicupgrades:jade_from_block (+1)] |
| Armor (jade) | `mythicupgrades:jade_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_leggings (+7)] |
| Ores, gems & metals (jade) | `mythicupgrades:jade_ore` | mined mythicupgrades:jade_ore |
| Tools & weapons (jade) | `mythicupgrades:jade_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_pickaxe (+7)] |
| Crystals & stone (jade) | `mythicupgrades:jade_schist` | recipe crafting_shaped×1 [mythicupgrades:jade_schist]; mined mythicupgrades:jade_schist |
| Crystals & stone (jade) | `mythicupgrades:jade_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_schist_slab (+1)]; mined mythicupgrades:jade_schist_slab |
| Crystals & stone (jade) | `mythicupgrades:jade_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_schist_stairs (+1)]; mined mythicupgrades:jade_schist_stairs |
| Crystals & stone (jade) | `mythicupgrades:jade_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_schist_wall (+1)]; mined mythicupgrades:jade_schist_wall |
| Tools & weapons (jade) | `mythicupgrades:jade_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_shovel (+7)] |
| Tools & weapons (jade) | `mythicupgrades:jade_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/jade_from_ametrine_sword (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:large_ametrine_crystal_bud` | mined mythicupgrades:large_ametrine_crystal_bud |
| Crystals & stone (aquamarine) | `mythicupgrades:large_aquamarine_crystal_bud` | mined mythicupgrades:large_aquamarine_crystal_bud |
| Crystals & stone (citrine) | `mythicupgrades:large_citrine_crystal_bud` | mined mythicupgrades:large_citrine_crystal_bud |
| Crystals & stone (jade) | `mythicupgrades:large_jade_crystal_bud` | mined mythicupgrades:large_jade_crystal_bud |
| Crystals & stone (peridot) | `mythicupgrades:large_peridot_crystal_bud` | mined mythicupgrades:large_peridot_crystal_bud |
| Crystals & stone (ruby) | `mythicupgrades:large_ruby_crystal_bud` | mined mythicupgrades:large_ruby_crystal_bud |
| Crystals & stone (sapphire) | `mythicupgrades:large_sapphire_crystal_bud` | mined mythicupgrades:large_sapphire_crystal_bud |
| Crystals & stone (topaz) | `mythicupgrades:large_topaz_crystal_bud` | mined mythicupgrades:large_topaz_crystal_bud |
| Crystals & stone (ametrine) | `mythicupgrades:medium_ametrine_crystal_bud` | mined mythicupgrades:medium_ametrine_crystal_bud |
| Crystals & stone (aquamarine) | `mythicupgrades:medium_aquamarine_crystal_bud` | mined mythicupgrades:medium_aquamarine_crystal_bud |
| Crystals & stone (citrine) | `mythicupgrades:medium_citrine_crystal_bud` | mined mythicupgrades:medium_citrine_crystal_bud |
| Crystals & stone (jade) | `mythicupgrades:medium_jade_crystal_bud` | mined mythicupgrades:medium_jade_crystal_bud |
| Crystals & stone (peridot) | `mythicupgrades:medium_peridot_crystal_bud` | mined mythicupgrades:medium_peridot_crystal_bud |
| Crystals & stone (ruby) | `mythicupgrades:medium_ruby_crystal_bud` | mined mythicupgrades:medium_ruby_crystal_bud |
| Crystals & stone (sapphire) | `mythicupgrades:medium_sapphire_crystal_bud` | mined mythicupgrades:medium_sapphire_crystal_bud |
| Crystals & stone (topaz) | `mythicupgrades:medium_topaz_crystal_bud` | mined mythicupgrades:medium_topaz_crystal_bud |
| Smithing templates | `mythicupgrades:mythic_upgrade_smithing_template` | recipe crafting_shaped×1 [mythicupgrades:mythic_upgrade_smithing_template] |
| Ores, gems & metals (necoium) | `mythicupgrades:necoium_block` | recipe crafting_shaped×1 [mythicupgrades:necoium_block]; mined mythicupgrades:necoium_block |
| Potions & consumables | `mythicupgrades:necoium_carrot` | nutrition 6, saturation 18; recipe crafting_shaped×2 [mythicupgrades:necoium_carrot (+1)] |
| Ores, gems & metals (necoium) | `mythicupgrades:necoium_ingot` | recipe blasting×3, crafting_shapeless×1, smelting×3 [minecraft:necoium_ingot_from_blasting_deepslate_necoium_ore (+6)] |
| Ores, gems & metals (necoium) | `mythicupgrades:necoium_ore` | mined mythicupgrades:necoium_ore |
| Ores, gems & metals (peridot) | `mythicupgrades:peridot` | recipe blasting×2, smelting×2 [minecraft:peridot_from_blasting_deepslate_peridot_ore (+3)]; mined mythicupgrades:deepslate_peridot_ore, mythicupgrades:peridot_ore |
| Tools & weapons (peridot) | `mythicupgrades:peridot_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_axe (+7)] |
| Ores, gems & metals (peridot) | `mythicupgrades:peridot_block` | recipe crafting_shaped×1 [mythicupgrades:peridot_block]; mined mythicupgrades:peridot_block |
| Armor (peridot) | `mythicupgrades:peridot_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_boots (+7)] |
| Armor (peridot) | `mythicupgrades:peridot_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_chestplate (+7)] |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:peridot_crystal_block]; mined mythicupgrades:peridot_crystal_block |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_crystal_block_slab (+1)]; mined mythicupgrades:peridot_crystal_block_slab |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_crystal_block_stairs (+1)]; mined mythicupgrades:peridot_crystal_block_stairs |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:peridot_crystal_bricks]; mined mythicupgrades:peridot_crystal_bricks |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_crystal_bricks_slab (+1)]; mined mythicupgrades:peridot_crystal_bricks_slab |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_crystal_bricks_stairs (+1)]; mined mythicupgrades:peridot_crystal_bricks_stairs |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_crystal_bricks_wall (+1)]; mined mythicupgrades:peridot_crystal_bricks_wall |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_cluster` | mined mythicupgrades:peridot_crystal_cluster |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:peridot_crystal_pillar]; mined mythicupgrades:peridot_crystal_pillar |
| Crystals & stone (peridot) | `mythicupgrades:peridot_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:peridot_crystal_cluster |
| Armor (peridot) | `mythicupgrades:peridot_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_helmet (+7)] |
| Tools & weapons (peridot) | `mythicupgrades:peridot_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_hoe (+7)] |
| Ores, gems & metals (peridot) | `mythicupgrades:peridot_ingot` | recipe crafting_shapeless×2 [mythicupgrades:peridot_from_block (+1)] |
| Armor (peridot) | `mythicupgrades:peridot_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_leggings (+7)] |
| Ores, gems & metals (peridot) | `mythicupgrades:peridot_ore` | mined mythicupgrades:peridot_ore |
| Tools & weapons (peridot) | `mythicupgrades:peridot_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_pickaxe (+7)] |
| Crystals & stone (peridot) | `mythicupgrades:peridot_schist` | recipe crafting_shaped×1 [mythicupgrades:peridot_schist]; mined mythicupgrades:peridot_schist |
| Crystals & stone (peridot) | `mythicupgrades:peridot_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_schist_slab (+1)]; mined mythicupgrades:peridot_schist_slab |
| Crystals & stone (peridot) | `mythicupgrades:peridot_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_schist_stairs (+1)]; mined mythicupgrades:peridot_schist_stairs |
| Crystals & stone (peridot) | `mythicupgrades:peridot_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_schist_wall (+1)]; mined mythicupgrades:peridot_schist_wall |
| Tools & weapons (peridot) | `mythicupgrades:peridot_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_shovel (+7)] |
| Tools & weapons (peridot) | `mythicupgrades:peridot_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/peridot_from_ametrine_sword (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_crystal_block (+1)]; mined mythicupgrades:polished_ametrine_crystal_block |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_crystal_block_slab (+2)]; mined mythicupgrades:polished_ametrine_crystal_block_slab |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_crystal_block_stairs (+2)]; mined mythicupgrades:polished_ametrine_crystal_block_stairs |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ametrine_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_ametrine_crystal_block_wall |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_schist (+1)]; mined mythicupgrades:polished_ametrine_schist |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_schist_slab (+2)]; mined mythicupgrades:polished_ametrine_schist_slab |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_schist_stairs (+2)]; mined mythicupgrades:polished_ametrine_schist_stairs |
| Crystals & stone (ametrine) | `mythicupgrades:polished_ametrine_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ametrine_schist_wall (+2)]; mined mythicupgrades:polished_ametrine_schist_wall |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_crystal_block (+1)]; mined mythicupgrades:polished_aquamarine_crystal_block |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_crystal_block_slab (+2)]; mined mythicupgrades:polished_aquamarine_crystal_block_slab |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_crystal_block_stairs (+2)]; mined mythicupgrades:polished_aquamarine_crystal_block_stairs |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:aquamarine_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_aquamarine_crystal_block_wall |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_schist (+1)]; mined mythicupgrades:polished_aquamarine_schist |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_schist_slab (+2)]; mined mythicupgrades:polished_aquamarine_schist_slab |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_schist_stairs (+2)]; mined mythicupgrades:polished_aquamarine_schist_stairs |
| Crystals & stone (aquamarine) | `mythicupgrades:polished_aquamarine_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/aquamarine_schist_wall (+2)]; mined mythicupgrades:polished_aquamarine_schist_wall |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_crystal_block (+1)]; mined mythicupgrades:polished_citrine_crystal_block |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_crystal_block_slab (+2)]; mined mythicupgrades:polished_citrine_crystal_block_slab |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_crystal_block_stairs (+2)]; mined mythicupgrades:polished_citrine_crystal_block_stairs |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:citrine_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_citrine_crystal_block_wall |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_schist (+1)]; mined mythicupgrades:polished_citrine_schist |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_schist_slab (+2)]; mined mythicupgrades:polished_citrine_schist_slab |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_schist_stairs (+2)]; mined mythicupgrades:polished_citrine_schist_stairs |
| Crystals & stone (citrine) | `mythicupgrades:polished_citrine_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/citrine_schist_wall (+2)]; mined mythicupgrades:polished_citrine_schist_wall |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_crystal_block (+1)]; mined mythicupgrades:polished_jade_crystal_block |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_crystal_block_slab (+2)]; mined mythicupgrades:polished_jade_crystal_block_slab |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_crystal_block_stairs (+2)]; mined mythicupgrades:polished_jade_crystal_block_stairs |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:jade_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_jade_crystal_block_wall |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_schist (+1)]; mined mythicupgrades:polished_jade_schist |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_schist_slab (+2)]; mined mythicupgrades:polished_jade_schist_slab |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_schist_stairs (+2)]; mined mythicupgrades:polished_jade_schist_stairs |
| Crystals & stone (jade) | `mythicupgrades:polished_jade_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/jade_schist_wall (+2)]; mined mythicupgrades:polished_jade_schist_wall |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_crystal_block (+1)]; mined mythicupgrades:polished_peridot_crystal_block |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_crystal_block_slab (+2)]; mined mythicupgrades:polished_peridot_crystal_block_slab |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_crystal_block_stairs (+2)]; mined mythicupgrades:polished_peridot_crystal_block_stairs |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:peridot_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_peridot_crystal_block_wall |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_schist (+1)]; mined mythicupgrades:polished_peridot_schist |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_schist_slab (+2)]; mined mythicupgrades:polished_peridot_schist_slab |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_schist_stairs (+2)]; mined mythicupgrades:polished_peridot_schist_stairs |
| Crystals & stone (peridot) | `mythicupgrades:polished_peridot_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/peridot_schist_wall (+2)]; mined mythicupgrades:polished_peridot_schist_wall |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_crystal_block (+1)]; mined mythicupgrades:polished_ruby_crystal_block |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_crystal_block_slab (+2)]; mined mythicupgrades:polished_ruby_crystal_block_slab |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_crystal_block_stairs (+2)]; mined mythicupgrades:polished_ruby_crystal_block_stairs |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_ruby_crystal_block_wall |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_schist (+1)]; mined mythicupgrades:polished_ruby_schist |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_schist_slab (+2)]; mined mythicupgrades:polished_ruby_schist_slab |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_schist_stairs (+2)]; mined mythicupgrades:polished_ruby_schist_stairs |
| Crystals & stone (ruby) | `mythicupgrades:polished_ruby_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/ruby_schist_wall (+2)]; mined mythicupgrades:polished_ruby_schist_wall |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_crystal_block (+1)]; mined mythicupgrades:polished_sapphire_crystal_block |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_crystal_block_slab (+2)]; mined mythicupgrades:polished_sapphire_crystal_block_slab |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_crystal_block_stairs (+2)]; mined mythicupgrades:polished_sapphire_crystal_block_stairs |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_sapphire_crystal_block_wall |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_schist (+1)]; mined mythicupgrades:polished_sapphire_schist |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_schist_slab (+2)]; mined mythicupgrades:polished_sapphire_schist_slab |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_schist_stairs (+2)]; mined mythicupgrades:polished_sapphire_schist_stairs |
| Crystals & stone (sapphire) | `mythicupgrades:polished_sapphire_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/sapphire_schist_wall (+2)]; mined mythicupgrades:polished_sapphire_schist_wall |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_crystal_block` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_crystal_block (+1)]; mined mythicupgrades:polished_topaz_crystal_block |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_crystal_block_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_crystal_block_slab (+2)]; mined mythicupgrades:polished_topaz_crystal_block_slab |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_crystal_block_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_crystal_block_stairs (+2)]; mined mythicupgrades:polished_topaz_crystal_block_stairs |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_crystal_block_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_polished_crystal_block_wall (+1)]; mined mythicupgrades:polished_topaz_crystal_block_wall |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_schist` | recipe crafting_shaped×1, create:sandpaper_polishing×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_schist (+1)]; mined mythicupgrades:polished_topaz_schist |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_schist_slab` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_schist_slab (+2)]; mined mythicupgrades:polished_topaz_schist_slab |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_schist_stairs` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_schist_stairs (+2)]; mined mythicupgrades:polished_topaz_schist_stairs |
| Crystals & stone (topaz) | `mythicupgrades:polished_topaz_schist_wall` | recipe crafting_shaped×1, create:sandpaper_polishing×1, stonecutting×1 [create_dragons_plus:sandpaper_polishing/mythicupgrades/topaz_schist_wall (+2)]; mined mythicupgrades:polished_topaz_schist_wall |
| Ores, gems & metals (necoium) | `mythicupgrades:raw_necoium` | recipe crafting_shapeless×1 [mythicupgrades:raw_necoium_from_block]; mined mythicupgrades:deepslate_necoium_ore, mythicupgrades:necoium_ore |
| Ores, gems & metals (necoium) | `mythicupgrades:raw_necoium_block` | recipe crafting_shaped×1 [mythicupgrades:raw_necoium_block]; mined mythicupgrades:raw_necoium_block |
| Ores, gems & metals (ruby) | `mythicupgrades:ruby` | recipe blasting×1, smelting×1 [minecraft:ruby_from_blasting_ruby_ore (+1)]; mined mythicupgrades:ruby_ore |
| Tools & weapons (ruby) | `mythicupgrades:ruby_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_axe (+7)] |
| Ores, gems & metals (ruby) | `mythicupgrades:ruby_block` | recipe crafting_shaped×1 [mythicupgrades:ruby_block]; mined mythicupgrades:ruby_block |
| Armor (ruby) | `mythicupgrades:ruby_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_boots (+7)] |
| Armor (ruby) | `mythicupgrades:ruby_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_chestplate (+7)] |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:ruby_crystal_block]; mined mythicupgrades:ruby_crystal_block |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_crystal_block_slab (+1)]; mined mythicupgrades:ruby_crystal_block_slab |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_crystal_block_stairs (+1)]; mined mythicupgrades:ruby_crystal_block_stairs |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:ruby_crystal_bricks]; mined mythicupgrades:ruby_crystal_bricks |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_crystal_bricks_slab (+1)]; mined mythicupgrades:ruby_crystal_bricks_slab |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_crystal_bricks_stairs (+1)]; mined mythicupgrades:ruby_crystal_bricks_stairs |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_crystal_bricks_wall (+1)]; mined mythicupgrades:ruby_crystal_bricks_wall |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_cluster` | mined mythicupgrades:ruby_crystal_cluster |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:ruby_crystal_pillar]; mined mythicupgrades:ruby_crystal_pillar |
| Crystals & stone (ruby) | `mythicupgrades:ruby_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:ruby_crystal_cluster |
| Armor (ruby) | `mythicupgrades:ruby_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_helmet (+7)] |
| Tools & weapons (ruby) | `mythicupgrades:ruby_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_hoe (+7)] |
| Ores, gems & metals (ruby) | `mythicupgrades:ruby_ingot` | recipe crafting_shapeless×2 [mythicupgrades:ruby_from_block (+1)] |
| Armor (ruby) | `mythicupgrades:ruby_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_leggings (+7)] |
| Ores, gems & metals (ruby) | `mythicupgrades:ruby_ore` | mined mythicupgrades:ruby_ore |
| Tools & weapons (ruby) | `mythicupgrades:ruby_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_pickaxe (+7)] |
| Crystals & stone (ruby) | `mythicupgrades:ruby_schist` | recipe crafting_shaped×1 [mythicupgrades:ruby_schist]; mined mythicupgrades:ruby_schist |
| Crystals & stone (ruby) | `mythicupgrades:ruby_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_schist_slab (+1)]; mined mythicupgrades:ruby_schist_slab |
| Crystals & stone (ruby) | `mythicupgrades:ruby_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_schist_stairs (+1)]; mined mythicupgrades:ruby_schist_stairs |
| Crystals & stone (ruby) | `mythicupgrades:ruby_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:ruby_schist_wall (+1)]; mined mythicupgrades:ruby_schist_wall |
| Tools & weapons (ruby) | `mythicupgrades:ruby_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_shovel (+7)] |
| Tools & weapons (ruby) | `mythicupgrades:ruby_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/ruby_from_ametrine_sword (+7)] |
| Ores, gems & metals (sapphire) | `mythicupgrades:sapphire` | recipe blasting×1, smelting×1 [minecraft:sapphire_from_blasting_sapphire_ore (+1)]; mined mythicupgrades:sapphire_ore |
| Tools & weapons (sapphire) | `mythicupgrades:sapphire_axe` | durability 2031, attack_damage +10 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_axe (+7)] |
| Ores, gems & metals (sapphire) | `mythicupgrades:sapphire_block` | recipe crafting_shaped×1 [mythicupgrades:sapphire_block]; mined mythicupgrades:sapphire_block |
| Armor (sapphire) | `mythicupgrades:sapphire_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_boots (+7)] |
| Armor (sapphire) | `mythicupgrades:sapphire_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_chestplate (+7)] |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:sapphire_crystal_block]; mined mythicupgrades:sapphire_crystal_block |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_crystal_block_slab (+1)]; mined mythicupgrades:sapphire_crystal_block_slab |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_crystal_block_stairs (+1)]; mined mythicupgrades:sapphire_crystal_block_stairs |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:sapphire_crystal_bricks]; mined mythicupgrades:sapphire_crystal_bricks |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_crystal_bricks_slab (+1)]; mined mythicupgrades:sapphire_crystal_bricks_slab |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_crystal_bricks_stairs (+1)]; mined mythicupgrades:sapphire_crystal_bricks_stairs |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_crystal_bricks_wall (+1)]; mined mythicupgrades:sapphire_crystal_bricks_wall |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_cluster` | mined mythicupgrades:sapphire_crystal_cluster |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:sapphire_crystal_pillar]; mined mythicupgrades:sapphire_crystal_pillar |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:sapphire_crystal_cluster |
| Armor (sapphire) | `mythicupgrades:sapphire_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_helmet (+7)] |
| Tools & weapons (sapphire) | `mythicupgrades:sapphire_hoe` | durability 2031, attack_damage +1 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_hoe (+7)] |
| Ores, gems & metals (sapphire) | `mythicupgrades:sapphire_ingot` | recipe crafting_shapeless×2 [mythicupgrades:sapphire_from_block (+1)] |
| Armor (sapphire) | `mythicupgrades:sapphire_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_leggings (+7)] |
| Ores, gems & metals (sapphire) | `mythicupgrades:sapphire_ore` | mined mythicupgrades:sapphire_ore |
| Tools & weapons (sapphire) | `mythicupgrades:sapphire_pickaxe` | durability 2031, attack_damage +6 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_pickaxe (+7)] |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_schist` | recipe crafting_shaped×1 [mythicupgrades:sapphire_schist]; mined mythicupgrades:sapphire_schist |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_schist_slab (+1)]; mined mythicupgrades:sapphire_schist_slab |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_schist_stairs (+1)]; mined mythicupgrades:sapphire_schist_stairs |
| Crystals & stone (sapphire) | `mythicupgrades:sapphire_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:sapphire_schist_wall (+1)]; mined mythicupgrades:sapphire_schist_wall |
| Tools & weapons (sapphire) | `mythicupgrades:sapphire_shovel` | durability 2031, attack_damage +6.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_shovel (+7)] |
| Tools & weapons (sapphire) | `mythicupgrades:sapphire_sword` | durability 2031, attack_damage +8 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/sapphire_from_ametrine_sword (+7)] |
| Crystals & stone (ametrine) | `mythicupgrades:small_ametrine_crystal_bud` | mined mythicupgrades:small_ametrine_crystal_bud |
| Crystals & stone (aquamarine) | `mythicupgrades:small_aquamarine_crystal_bud` | mined mythicupgrades:small_aquamarine_crystal_bud |
| Crystals & stone (citrine) | `mythicupgrades:small_citrine_crystal_bud` | mined mythicupgrades:small_citrine_crystal_bud |
| Crystals & stone (jade) | `mythicupgrades:small_jade_crystal_bud` | mined mythicupgrades:small_jade_crystal_bud |
| Crystals & stone (peridot) | `mythicupgrades:small_peridot_crystal_bud` | mined mythicupgrades:small_peridot_crystal_bud |
| Crystals & stone (ruby) | `mythicupgrades:small_ruby_crystal_bud` | mined mythicupgrades:small_ruby_crystal_bud |
| Crystals & stone (sapphire) | `mythicupgrades:small_sapphire_crystal_bud` | mined mythicupgrades:small_sapphire_crystal_bud |
| Crystals & stone (topaz) | `mythicupgrades:small_topaz_crystal_bud` | mined mythicupgrades:small_topaz_crystal_bud |
| Ores, gems & metals (topaz) | `mythicupgrades:topaz` | recipe blasting×2, smelting×2 [minecraft:topaz_from_blasting_deepslate_topaz_ore (+3)]; mined mythicupgrades:deepslate_topaz_ore, mythicupgrades:topaz_ore |
| Tools & weapons (topaz) | `mythicupgrades:topaz_axe` | durability 2031, attack_damage +9 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_axe (+7)] |
| Ores, gems & metals (topaz) | `mythicupgrades:topaz_block` | recipe crafting_shaped×1 [mythicupgrades:topaz_block]; mined mythicupgrades:topaz_block |
| Armor (topaz) | `mythicupgrades:topaz_boots` | durability 481, armor +3 feet, armor_toughness +3 feet, knockback_resistance +0.1 feet, epicfight:stamina -0.75 feet, epicfight_poise:poise +12 feet; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_boots (+7)] |
| Armor (topaz) | `mythicupgrades:topaz_chestplate` | durability 592, armor +8 chest, armor_toughness +3 chest, knockback_resistance +0.1 chest, epicfight:stamina -2.25 chest, epicfight_poise:poise +32 chest; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_chestplate (+7)] |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_block` | recipe crafting_shaped×1 [mythicupgrades:topaz_crystal_block]; mined mythicupgrades:topaz_crystal_block |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_block_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_crystal_block_slab (+1)]; mined mythicupgrades:topaz_crystal_block_slab |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_block_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_crystal_block_stairs (+1)]; mined mythicupgrades:topaz_crystal_block_stairs |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_bricks` | recipe crafting_shaped×1 [mythicupgrades:topaz_crystal_bricks]; mined mythicupgrades:topaz_crystal_bricks |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_bricks_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_crystal_bricks_slab (+1)]; mined mythicupgrades:topaz_crystal_bricks_slab |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_bricks_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_crystal_bricks_stairs (+1)]; mined mythicupgrades:topaz_crystal_bricks_stairs |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_bricks_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_crystal_bricks_wall (+1)]; mined mythicupgrades:topaz_crystal_bricks_wall |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_cluster` | mined mythicupgrades:topaz_crystal_cluster |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_pillar` | recipe crafting_shaped×1 [mythicupgrades:topaz_crystal_pillar]; mined mythicupgrades:topaz_crystal_pillar |
| Crystals & stone (topaz) | `mythicupgrades:topaz_crystal_shard` | nutrition 1, saturation 0.2; mined mythicupgrades:topaz_crystal_cluster |
| Armor (topaz) | `mythicupgrades:topaz_helmet` | durability 407, armor +3 head, armor_toughness +3 head, knockback_resistance +0.1 head, epicfight:stamina -0.75 head, epicfight_poise:poise +12 head; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_helmet (+7)] |
| Tools & weapons (topaz) | `mythicupgrades:topaz_hoe` | durability 2031, attack_damage +0 mainhand, attack_speed +0 mainhand, epicfight_poise:poise_damage +50 mainhand, epicfight_poise:stance_damage +4 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_hoe (+7)] |
| Ores, gems & metals (topaz) | `mythicupgrades:topaz_ingot` | recipe crafting_shapeless×2 [mythicupgrades:topaz_from_block (+1)] |
| Armor (topaz) | `mythicupgrades:topaz_leggings` | durability 555, armor +6 legs, armor_toughness +3 legs, knockback_resistance +0.1 legs, epicfight:stamina -2.25 legs, epicfight_poise:poise +24 legs; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_leggings (+7)] |
| Ores, gems & metals (topaz) | `mythicupgrades:topaz_ore` | mined mythicupgrades:topaz_ore |
| Tools & weapons (topaz) | `mythicupgrades:topaz_pickaxe` | durability 2031, attack_damage +5 mainhand, attack_speed -2.8 mainhand, epicfight:stamina -1.5 mainhand, epicfight_poise:poise_damage +150 mainhand, epicfight_poise:stance_damage +8 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_pickaxe (+7)] |
| Crystals & stone (topaz) | `mythicupgrades:topaz_schist` | recipe crafting_shaped×1 [mythicupgrades:topaz_schist]; mined mythicupgrades:topaz_schist |
| Crystals & stone (topaz) | `mythicupgrades:topaz_schist_slab` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_schist_slab (+1)]; mined mythicupgrades:topaz_schist_slab |
| Crystals & stone (topaz) | `mythicupgrades:topaz_schist_stairs` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_schist_stairs (+1)]; mined mythicupgrades:topaz_schist_stairs |
| Crystals & stone (topaz) | `mythicupgrades:topaz_schist_wall` | recipe crafting_shaped×1, stonecutting×1 [mythicupgrades:topaz_schist_wall (+1)]; mined mythicupgrades:topaz_schist_wall |
| Tools & weapons (topaz) | `mythicupgrades:topaz_shovel` | durability 2031, attack_damage +5.5 mainhand, attack_speed -3 mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand, epicfight_poise:stance_damage +10 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_shovel (+7)] |
| Tools & weapons (topaz) | `mythicupgrades:topaz_sword` | durability 2031, attack_damage +7 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand; recipe smithing_transform×8 [mythicupgrades:smithing_upgrade/topaz_from_ametrine_sword (+7)] |

## Integrations

- **Required dependency:** [cloth-config](cloth-config.md) (client config UI).
- **Worldgen overlap:** Interacts via `priority = 500` biome source mixins with [biolith](biolith.md), [terrablender-neoforge](terrablender-neoforge.md), and [nullscape](nullscape.md).

## Needs a runtime test

- Verify `MixinMultiNoiseBiomeSource` and `MixinTheEndBiomeSource` (`priority = 500`) coexist cleanly with [biolith](biolith.md) (`priority = 900`), [terrablender-neoforge](terrablender-neoforge.md), and [nullscape](nullscape.md) across Overworld, Nether, and outer End islands.

## Evidence

- Jar metadata & data: `mythicupgrades-neoforge-1.21.1-5.1.1.jar` (`META-INF/neoforge.mods.toml`, `mythicupgrades.mixins.json`, `mythicupgrades.neoforge.mixins.json`, `data/mythicupgrades/neoforge/biome_modifier/`, `data/mythicupgrades/damage_type/`, `data/minecraft/recipe/`).
- Decompiled source: `.cache/mod-reference/src/mythic-upgrades/main/net/trique/mythicupgrades/mixin/` (`MixinMultiNoiseBiomeSource.java`, `MixinTheEndBiomeSource.java`, `MixinMinecraft.java`, `MixinTitleScreen.java`).
- Config defaults: `.cache/mod-reference/server-config/mythicupgrades.json`.
- Runtime data: `docs/mods/reference/data/mythic-upgrades.tsv` (349 rows).
