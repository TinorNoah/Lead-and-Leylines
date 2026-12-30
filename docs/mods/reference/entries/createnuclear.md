+++
path = "mods/createnuclear.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# createnuclear

Create Nuclear (`createnuclear`, `createnuclear-2.0.2-neoforge.jar`, `both` sides) adds Create-powered nuclear reactors (5×5, 7×7, 9×9), fuel/cooling rods (uranium, thorium, graphite), radiation and anti-radiation suits, irradiated mobs and biome (`irradiated_land`), and nuclear explosions. It adds 1 biome, 4 special blocks, 2 effects, 4 irradiated mobs, 1 explosion entity, and 95 items/blocks.

Required dependencies: `create`. Separate from the removed *Create Nuclear & Mekanism: Radiation* (`CnmRadiationMod`; see `docs/mods/rules.md:56`).

## In this pack

- **No pack overrides or scripts:** `createnuclear` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default configs (`.cache/mod-reference/server-config/createnuclear-*.toml`):**
  - `common.toml`: `enable_world_gen = true`.
  - `server.toml`: `uranium/graphite/thorium` rod lifetimes `3600`t, `Notify.warn_all_players = false` (`warning_distance_blocks = 100`), `enabled_item_radiation = true`, radiation thresholds `10`/`25`/`50`, `ReactorHeat` danger thresholds `256`/`1024`/`4096` (5×5 / 7×7 / 9×9), `biomeRestore.restore_in_circle = true` (`restore_radius_chunks = 4`, `maxCharge = 8`).
  - `telemetry*.toml`: Local-only diagnostic sessions (`/cn telemetry start`, `default_session_seconds = 300`, `max_session_seconds = 1800`, `sink_log = true`, `sink_text = true`, `include_java_version = false`).
- **AttributeFix default:** `generic.irradiated_resistance` has `modify_range = false` (`0.0..1.0`).

### Problems found

- **2 common + 4 client mixins (`createnuclear.neoforge.mixins.json`, priority `1100`):** `BaseFireBlockMixin`, `SmithingTransformRecipeMixin`, and client `RadiationHeartMixin`, `AntiRadiationArmorTextureMixin`, `CameraAccessor`, `GameRendererMixin`.
- **`warn_all_players = false`:** Nearby players receive no chat warning before a reactor meltdown by default.
- **19 items show empty `obtain` in TSV:** 3 spawn eggs (`cat`/`chicken`/`wolf` irradiated), 3 fluid buckets (`nitrogen`, `thorium`, `uranium`), AlmostUnified-unified `lead`/`steel`/`uranium` ores/ingots/blocks, and `uranium_powder`.
- **Distinct radiation stack:** Adds its own `createnuclear:radiation` effect alongside Mekanism, HBM, and Theoretical Sciences radiation systems.

## Technical behaviour

- **Reactor heat & fuel:** Uranium (`+64` base, `+32` proximity), Thorium (`+16` base, `+8` proximity), Graphite (`-32` base, `-0.25` proximity). Danger thresholds scale `256` / `1024` / `4096` across 5×5, 7×7, and 9×9 reactors.
- **Biome restoration:** Restores `irradiated_land` chunks in a 4-chunk circular radius (`maxCharge = 8` on Biome Restore Cell).

## Dimensions, biomes and structures

| Name | ID | Type | Notes |
| --- | --- | --- | --- |
| Irradiated Land | `createnuclear:irradiated_land` | Biome | Fallout / irradiated biome (restorable via Biome Restore Cell). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Irradiated mobs | `createnuclear:{irradiated_cat,irradiated_chicken,irradiated_cow,irradiated_wolf}` | 4 irradiated variants of vanilla animals. |
| Explosion (`entity-other`) | `createnuclear:nuclear_explosion` | Reactor meltdown / explosion entity. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effects | `createnuclear:{iodine,radiation}` | `radiation` (item/reactor exposure) and `iodine` (resistance/treatment). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `createnuclear:{enriching_fire,nitrogen,thorium,uranium}` | 4 `block` entries. |
| Items (1) | `createnuclear:{autunite,autunite_pillar,biome_irradiation_extractor,black_cloth,blue_cloth,brown_cloth,cat_irradiated_spawn_egg,chicken_irradiated_spawn_egg,coal_dust,cooled_nitrogen_concentrate,cut_autunite,cut_autunite_brick_slab,cut_autunite_brick_stairs,cut_autunite_brick_wall,cut_autunite_bricks,cut_autunite_slab,cut_autunite_stairs,cut_autunite_wall,cyan_cloth,deepslate_lead_ore,deepslate_nitrate_ore,deepslate_thorium_ore,deepslate_uranium_ore,default_anti_radiation_boots,default_anti_radiation_chestplate,default_anti_radiation_helmet,default_anti_radiation_leggings,enriched_soul_soil,enriched_yellowcake,enriching_campfire,graphene,graphite_rod,gray_cloth,green_cloth,layered_autunite,lead_block,lead_ingot,lead_nugget,lead_ore,light_blue_cloth,light_gray_cloth,lime_cloth,magenta_cloth,nitrate,nitrate_ore,nitrogen_bucket,nitrogen_concentrate,orange_cloth}` | Part of 95 items/blocks/rods/armor/dyes/buckets; full stats in `createnuclear.tsv`. |
| Items (2) | `createnuclear:{pink_cloth,polished_cut_autunite,polished_cut_autunite_slab,polished_cut_autunite_stairs,polished_cut_autunite_wall,purple_cloth,raw_lead,raw_lead_block,raw_thorium,raw_thorium_block,raw_uranium,raw_uranium_block,reactor_alarm,reactor_blueprint_item,reactor_casing,reactor_controller,reactor_cooler,reactor_core,reactor_fluid_input,reactor_frame,reactor_output,reactor_rod_input,red_cloth,reinforced_glass,reinforced_glass_bottle,small_autunite_brick_slab,small_autunite_brick_stairs,small_autunite_brick_wall,small_autunite_bricks,steel_block,steel_ingot,steel_nugget,thorium_block,thorium_bucket,thorium_dust,thorium_ingot,thorium_nugget,thorium_ore,thorium_rod,uranium_bucket,uranium_ore,uranium_powder,uranium_rod,white_cloth,wolf_irradiated_spawn_egg,yellow_cloth,yellowcake}` | Part of 95 items/blocks/rods/armor/dyes/buckets; full stats in `createnuclear.tsv`. |

## Integrations

- **Dependencies:** `create`.
- **Pack rule note:** Explicitly distinguished from removed `CnmRadiationMod` in `docs/mods/rules.md:56`.

## Needs a runtime test

- Confirm `createnuclear:radiation` and anti-radiation armor work smoothly alongside HBM, Mekanism, and Theoretical Sciences radiation, and check `SmithingTransformRecipeMixin` with other smithing recipe mods.

## Evidence

- Jar metadata: `createnuclear-2.0.2-neoforge.jar` (`createnuclear.neoforge.mixins.json`).
- Configs: `.cache/mod-reference/server-config/createnuclear-{common,server,telemetry,telemetry-reactor,telemetry-environment}.toml`, `attributefix/createnuclear/generic.irradiated_resistance.json`.
- Runtime data: `docs/mods/reference/data/createnuclear.tsv`.
