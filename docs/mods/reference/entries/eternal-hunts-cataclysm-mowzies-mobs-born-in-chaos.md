+++
path = "mods/eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Eternal Hunts [Cataclysm & Mowzie's Mobs & Born in Chaos]

Eternal Hunts (`eternal_hunts`, `eternal_hunts-0.3.2.jar`, `both` sides, All Rights Reserved, author `RingoStudio`) bridges [lendercataclysm](lendercataclysm.md), [mowzies-mobs](mowzies-mobs.md), and [born-in-chaos](born-in-chaos.md) with **39** boss/mob Soul Crystals, **15** Summoning Effigies, **12** progression cores, **Soul Armor** (plus Elytra chestplate), and **2** [curios](curios.md) accessories. It registers **79** runtime rows (**1** misc entity `dungeon_eye` + **78** items; **51** empty-obtain rows in standard recipe/loot scans because souls and cores are granted via `direct_drops` / loot modifiers).

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1,1.21.2)`, `cataclysm` `*`, `mowziesmobs` `*`, `born_in_chaos_v1` `*`, `curios` `*`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default config (`.cache/mod-reference/server-config/eternal_hunts-common.toml`, no pack override):**
  - `[features]`: `enableMowzieEyes = false`.
  - `[soul_armor]`: `armor_multiplier = 1.0`, `toughness_multiplier = 1.0`, `knockback_resistance_multiplier = 1.0`.
- **Dead legacy plural folders:** Ships unused 1.20 folders (`data/eternal_hunts/advancements/`, `data/eternal_hunts/recipes/`, `data/eternal_hunts/tags/items/`, `data/forge/loot_modifiers/`) alongside active 1.21 equivalents (`advancement/`, `recipe/`, `tags/item/`, `neoforge/loot_modifiers/`).
- **Stale docs flagged:** `docs/mods/deferred.md:28` and `docs/mods/content.md:118` still claim Cataclysm is not in the pack.

## Technical behaviour

- **`direct_drops` system (40 JSONs):** Ships custom `direct_drops/entities/*.json` tables under `cataclysm` (`19`), `born_in_chaos_v1` (`18`), `mowziesmobs` (`6`), and `fdbosses` (`5`), explaining why the 51 soul/core rows have no `obtain` entries in the standard recipe/loot TSV scan.
- **Data footprint:** `43` loot modifiers, `37` advancements, `35` recipes, `6` Curios configs, `6` worldgen tags, `142` lang keys (`33` tooltip/description/message/advancement keys).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Misc entity (1) | `eternal_hunts:dungeon_eye` | misc |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Summoning effigies (15) | `eternal_hunts:amethyst_crab_summon` | recipe crafting_shaped×1 [eternal_hunts:amethyst_crab_summon] |
| Summoning effigies (15) | `eternal_hunts:ancient_remnant_summon` | recipe crafting_shaped×1 [eternal_hunts:ancient_remnant_summon] |
| Progression cores (12) | `eternal_hunts:cataclysm_core` | recipe crafting_shaped×1 [eternal_hunts:cataclysm_core] |
| Summoning effigies (15) | `eternal_hunts:chesed_summon` | recipe crafting_shaped×1 [eternal_hunts:chesed_summon] |
| Progression cores (12) | `eternal_hunts:dark_depths_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:ender_guardian_summon` | recipe crafting_shaped×1 [eternal_hunts:ender_guardian_summon] |
| Progression cores (12) | `eternal_hunts:exquisite_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Progression cores (12) | `eternal_hunts:forest_lords_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:frostmaw_summon` | recipe crafting_shaped×1 [eternal_hunts:frostmaw_summon] |
| Summoning effigies (15) | `eternal_hunts:geburah_summon` | recipe crafting_shaped×1 [eternal_hunts:geburah_summon] |
| Progression cores (12) | `eternal_hunts:gluttony_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:harbinger_summon` | recipe crafting_shaped×1 [eternal_hunts:harbinger_summon] |
| Materials & elixir (5) | `eternal_hunts:heavy_ingot` | recipe blasting×2, smelting×2 [eternal_hunts:heavy_ingot_from_wrought_axe (+3)] |
| Progression cores (12) | `eternal_hunts:hell_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:ignis_summon` | recipe crafting_shaped×1 [eternal_hunts:ignis_summon] |
| Progression cores (12) | `eternal_hunts:industrial_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:leviathan_summon` | recipe crafting_shaped×1 [eternal_hunts:leviathan_summon] |
| Summoning effigies (15) | `eternal_hunts:maledictus_summon` | recipe crafting_shaped×1 [eternal_hunts:maledictus_summon] |
| Summoning effigies (15) | `eternal_hunts:malkuth_summon` | recipe crafting_shaped×1 [eternal_hunts:malkuth_summon] |
| Progression cores (12) | `eternal_hunts:neptunium_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:netherite_monstrosity_summon` | recipe crafting_shaped×1 [eternal_hunts:netherite_monstrosity_summon] |
| Progression cores (12) | `eternal_hunts:nidhogg_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Progression cores (12) | `eternal_hunts:nightmare_core` | recipe crafting_shaped×1 [eternal_hunts:nightmare_core] |
| Progression cores (12) | `eternal_hunts:primordial_idols_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Progression cores (12) | `eternal_hunts:runic_core` | Awarded via `direct_drops` / loot modifiers (empty in standard recipe/loot TSV scan). |
| Summoning effigies (15) | `eternal_hunts:sculptor_summon` | recipe crafting_shaped×1 [eternal_hunts:sculptor_summon] |
| Summoning effigies (15) | `eternal_hunts:scylla_summon` | recipe crafting_shaped×1 [eternal_hunts:scylla_summon] |
| Materials & elixir (5) | `eternal_hunts:soul_alloy` | recipe crafting_shapeless×1 [eternal_hunts:soul_alloy] |
| Soul crystals (39) | `eternal_hunts:soul_amethyst_crab` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_ancient_remnant` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_aptrgangr` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_bonescaller` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul armor (5) | `eternal_hunts:soul_boots` | armor +8 feet, armor_toughness +6 feet, knockback_resistance +0.25 feet, luck +1 feet, epicfight:stamina -2.25 feet, epicfight_poise:poise +15 feet, integrated_superheroes:ability_damage +50% feet; recipe crafting_shaped×1 [eternal_hunts:soul_boots] |
| Curios accessories (2) | `eternal_hunts:soul_bracelet` | recipe crafting_shaped×1 [eternal_hunts:soul_bracelet] |
| Soul crystals (39) | `eternal_hunts:soul_chesed` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul armor (5) | `eternal_hunts:soul_chestplate` | armor +13 chest, armor_toughness +6 chest, knockback_resistance +0.25 chest, luck +1 chest, epicfight:stamina -3.75 chest, epicfight_poise:poise +40 chest, integrated_superheroes:ability_damage +40% chest; recipe crafting_shaped×1 [eternal_hunts:soul_chestplate] |
| Soul crystals (39) | `eternal_hunts:soul_clawdian` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_coral_golem` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_coralssus` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Materials & elixir (5) | `eternal_hunts:soul_elixir` | Used in 21 summoning effigy recipes; no direct recipe/loot in standard TSV scan. |
| Soul armor (5) | `eternal_hunts:soul_elytra_chestplate` | armor +13 chest, armor_toughness +6 chest, knockback_resistance +0.25 chest, luck +1 chest, epicfight:stamina -3.75 chest, epicfight_poise:poise +40 chest, integrated_superheroes:ability_damage +40% chest; recipe cataclysm:weapon_fusion×1, crafting_shaped×1 [eternal_hunts:soul_elytra_chestplate (+1)] |
| Soul crystals (39) | `eternal_hunts:soul_ender_golem` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_ender_guardian` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_fallen_chaos_knight` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_ferrous_wroughtnaut` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_frostmaw` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_geburah` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_glutton_fish` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_harbinger` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul armor (5) | `eternal_hunts:soul_helmet` | armor +8 head, armor_toughness +6 head, knockback_resistance +0.25 head, block_interaction_range +2 head, luck +1 head, epicfight:stamina -2.25 head, epicfight_poise:poise +15 head; recipe crafting_shaped×1 [eternal_hunts:soul_helmet] |
| Soul crystals (39) | `eternal_hunts:soul_hound_leader` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_ignis` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_infernal_spirit` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_kobolediator` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_krampus` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul armor (5) | `eternal_hunts:soul_leggings` | armor +11 legs, armor_toughness +6 legs, knockback_resistance +0.25 legs, movement_speed +0.05 legs, luck +1 legs, epicfight:stamina -3.75 legs, epicfight_poise:poise +30 legs; recipe crafting_shaped×1 [eternal_hunts:soul_leggings] |
| Soul crystals (39) | `eternal_hunts:soul_leviathan` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_life_stealer` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_lord_pumpkinhead` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_maledictus` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_malkuth` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_missionary` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Curios accessories (2) | `eternal_hunts:soul_necklace` | recipe crafting_shaped×1 [eternal_hunts:soul_necklace] |
| Soul crystals (39) | `eternal_hunts:soul_netherite_monstrosity` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_nightmare_stalker` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_pumpkin_bruiser` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_sculptor` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_scylla` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_seared_spirit` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_sir_pumpkinhead` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_skeleton_thrasher` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_spider_mom` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_the_prowler` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_umvuthi` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_wadjet` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Soul crystals (39) | `eternal_hunts:soul_zombie_bruiser` | Boss/mob soul crystal dropped via `40` `direct_drops` JSONs (empty in standard TSV scan). |
| Summoning effigies (15) | `eternal_hunts:umvuthi_summon` | recipe crafting_shaped×1 [eternal_hunts:umvuthi_summon] |
| Summoning effigies (15) | `eternal_hunts:wroughtnaut_summon` | recipe crafting_shaped×1 [eternal_hunts:wroughtnaut_summon] |

## Integrations

- **Required dependencies:** [lendercataclysm](lendercataclysm.md), [mowzies-mobs](mowzies-mobs.md), [born-in-chaos](born-in-chaos.md), [curios](curios.md).
- **Optional `direct_drops` target:** `fdbosses` (`5` JSONs).

## Needs a runtime test

- Verify `direct_drops` soul/core drops fire on boss kills in-game (especially `born_in_chaos_v1` and `cataclysm` bosses) and note `soul_armor` receives injected `epicfight` / `epicfight_poise` / `integrated_superheroes` modifiers.

## Evidence

- Jar metadata & data: `eternal_hunts-0.3.2.jar` (`META-INF/neoforge.mods.toml`, `data/*/direct_drops/entities/`, `data/eternal_hunts/loot_modifiers/`).
- Config defaults: `.cache/mod-reference/server-config/eternal_hunts-common.toml`.
- Runtime data: `docs/mods/reference/data/eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.tsv` (79 rows).
