+++
path = "mods/industrial-foregoing.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# industrial-foregoing

Industrial Foregoing (`industrialforegoing`, `industrialforegoing-1.21-3.6.40.jar`, `both` sides) adds automated farming, husbandry, mob slaughter/duplication, latex/plastic processing, laser drills, generators, Infinity tools/nuke/backpack, and transporters. It adds 10 fluid/special blocks, 3 projectile/nuke entities, and 144 items/blocks.

Required dependencies: `titanium`. Includes 161 Patchouli guide files (`industrialforegoing:industrial_foregoing`).

## In this pack

- **Guidebook fixes (`pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/industrialforegoing/`):** Overrides 2 Patchouli entries:
  - `patchouli_books/industrial_foregoing/en_us/entries/basics/addons.json`
  - `patchouli_books/industrial_foregoing/en_us/entries/tools/infinity_backpack.json` (`docs/mods/load-fixes-inventory.md:278`)
- **Pack recipe:** `pack/kubejs/server_scripts/fractured_realities_recipes.js:80` uses `industrialforegoing:plastic`.
- **Default configs (`.cache/mod-reference/server-config/industrialforegoing/*.toml`, 6 files):** `MobImprisonmentToolConfig.onlyOwnerCanCapture = false`, `LatexProcessingUnitConfig.powerPerTick = 20` (`maxLatexTankSize = 16000`), `DissolutionChamberConfig.powerPerTick = 90`, `FluidExtractorConfig.powerPerOperation = 500`, `PitifulGeneratorConfig.powerPerTick = 30`, `BiofuelGeneratorConfig.powerPerTick = 160`.
- **Removed addon & assets notes:** *Industrial Foregoing: Extra Upgrades* (`ifeu`) was removed due to a missing `Mob.heal` mixin target (`docs/mods/deferred.md:110`); missing model/texture warnings are tracked in `docs/mods/configs.md:61`.

### Problems found

- **3 common mixins not listed in dossier:** `META-INF/industrialforegoing.mixins.json` registers `FungusBlockMixin`, `HugeFungusFeatureMixin`, and `IBushBlockMixin`.
- **`onlyOwnerCanCapture = false`:** Anyone can capture another player's tamed animal with a Mob Imprisonment Tool by default.
- **15 items show empty `obtain` in TSV:** 10 fluid buckets (`biofuel`, `essence`, `ether_gas`, `fermented_ore_meat`, `latex`, `meat`, `pink_slime`, `raw_ore_meat`, `sewage`, `sludge`), `fertilizer`, `transporter`, and AlmostUnified-unified `diamond`/`gold`/`iron` gears.
- **Commented placeholder URL in `neoforge.mods.toml`:** Retains commented-out `example.invalid` issue tracker URL.
- **No Armageddon locks:** Infinity tools/nuke/backpack are not gated in `armageddon_gear_tags.js`.

## Technical behaviour

- **Curios:** Adds `#curios:back` and `#curios:head` slot definitions/tags (`data/industrialforegoing/curios/`, `data/curios/tags/item/{back,head}.json`).
- **3 fungus/bush mixins:** Hooks `FungusBlockMixin`, `HugeFungusFeatureMixin`, and `IBushBlockMixin`.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & nuke (`entity-other`) | `industrialforegoing:{infinity_nuke,launcher_projectile_entity,trident_entity}` | 3 helper/projectile entities. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Fluid / special blocks | `industrialforegoing:{biofuel,essence,ether_gas,fermented_ore_meat,infinity_backpack_block,latex,meat,raw_ore_meat,sewage,sludge}` | 10 `block` entries. |
| Items (1) | `industrialforegoing:{animal_baby_separator,animal_feeder,animal_rancher,biofuel_bucket,biofuel_generator,bioreactor,black_laser_lens,block_breaker,block_placer,blue_laser_lens,brown_laser_lens,conveyor,conveyor_blinking_upgrade,conveyor_bouncing_upgrade,conveyor_detection_upgrade,conveyor_dropping_upgrade,conveyor_extraction_upgrade,conveyor_insertion_upgrade,conveyor_splitting_upgrade,cyan_laser_lens,diamond_gear,dissolution_chamber,dryrubber,dye_mixer,efficiency_addon_tier_1,efficiency_addon_tier_2,enchantment_applicator,enchantment_extractor,enchantment_factory,enchantment_sorter,essence_bucket,ether_gas_bucket,fermentation_station,fermented_ore_meat_bucket,fertilizer,fluid_collector,fluid_extractor,fluid_laser_base,fluid_placer,fluid_sieving_machine,fluid_transporter_type,gold_gear,gray_laser_lens,green_laser_lens,hydroponic_bed,hydroponic_simulation_processor,infinity_backpack,infinity_charger}` | Part of 144 items/blocks/machines/addons/infinity tools; full stats in `industrial-foregoing.tsv`. |
| Items (2) | `industrialforegoing:{infinity_drill,infinity_hammer,infinity_launcher,infinity_nuke,infinity_saw,infinity_trident,iron_gear,item_transporter_type,laser_drill,latex_bucket,latex_processing_unit,light_blue_laser_lens,light_gray_laser_lens,lime_laser_lens,machine_frame_advanced,machine_frame_pity,machine_frame_simple,machine_frame_supreme,machine_settings_copier,magenta_laser_lens,marine_fisher,material_stonework_factory,meat_bucket,meat_feeder,mechanical_dirt,mob_crusher,mob_detector,mob_duplicator,mob_imprisonment_tool,mob_slaughter_factory,mycelial_crimed,mycelial_culinary,mycelial_death,mycelial_disenchantment,mycelial_ender,mycelial_explosive,mycelial_frosty,mycelial_furnace,mycelial_halitosis,mycelial_magma,mycelial_meatallurgic,mycelial_netherstar,mycelial_pink,mycelial_potion,mycelial_reactor,mycelial_rocket,mycelial_slimey,orange_laser_lens}` | Part of 144 items/blocks/machines/addons/infinity tools; full stats in `industrial-foregoing.tsv`. |
| Items (3) | `industrialforegoing:{ore_laser_base,pink_laser_lens,pink_slime,pink_slime_block,pink_slime_bucket,pink_slime_ingot,pitiful_generator,plant_fertilizer,plant_gatherer,plant_sower,plastic,potion_brewer,processing_addon_tier_1,processing_addon_tier_2,purple_laser_lens,range_addon_tier_0,range_addon_tier_1,range_addon_tier_10,range_addon_tier_11,range_addon_tier_2,range_addon_tier_3,range_addon_tier_4,range_addon_tier_5,range_addon_tier_6,range_addon_tier_7,range_addon_tier_8,range_addon_tier_9,raw_ore_meat_bucket,red_laser_lens,resourceful_furnace,sewage_bucket,sewage_composter,sewer,simulated_hydroponic_bed,sludge_bucket,sludge_refiner,speed_addon_tier_1,speed_addon_tier_2,spores_recreator,stasis_chamber,straw,transporter,washing_factory,water_condensator,white_laser_lens,wither_builder,world_transporter_type,yellow_laser_lens}` | Part of 144 items/blocks/machines/addons/infinity tools; full stats in `industrial-foregoing.tsv`. |

## Integrations

- **Dependencies:** `titanium`.
- **Pack overrides & scripts:** `lead-leylines-guidebook-fixes` (`addons.json`, `infinity_backpack.json`), `fractured_realities_recipes.js:80` (`plastic`).
- **Curios:** `back` and `head` slots.

## Needs a runtime test

- Confirm whether `onlyOwnerCanCapture = true` is preferred for multiplayer servers, and check Infinity Nuke / Tools behavior alongside Armageddon progression.

## Evidence

- Jar metadata: `industrialforegoing-1.21-3.6.40.jar` (`META-INF/industrialforegoing.mixins.json`, `META-INF/neoforge.mods.toml`, `data/industrialforegoing/curios/**`, `data/curios/tags/item/*.json`).
- Pack files: `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/industrialforegoing/**`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:80`.
- Configs: `.cache/mod-reference/server-config/industrialforegoing/*.toml`.
- Runtime data: `docs/mods/reference/data/industrial-foregoing.tsv`.
