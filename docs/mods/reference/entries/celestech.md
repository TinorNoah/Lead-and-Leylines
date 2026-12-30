+++
path = "mods/celestech.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# celestech

CelesTech (`celestech`, `celestech-0.1.14-alpha-1.21.1-neoforge.jar`, `both` sides, Alpha, ARR) is a star-powered tech mod where players analyze and shoot down stars for energy, condense nebulae, launch asteroid mining rockets, and fit implants. It adds 8 special blocks, 2 entities (`combat_drone` + 1 more), 1 projectile/FX entity, 360 items/implants/chips/machines, and overworld ores (`ilmenite`, `pentlandite`, `spodumene`).

Required dependencies: `geckolib`. Includes 1 in-game manual (`assets/celestech/luces/manual.json`).

## In this pack

- **Pack config (`pack/config/celestech-server.toml`):** Sets `[guia] tabletaAlEntrar = false` (disables first-join `holotablet` grant; other sections stay at defaults from `.cache/mod-reference/server-config/celestech-server.toml`).
- **Akashic Tome:** `pack/config/ftbquests/quests/chapters/getting_started.snbt:69-72,508-511` bundles `celestech:holotablet`.
- **Fractured Realities & quests:**
  - `pack/kubejs/server_scripts/fractured_realities_recipes.js:151,164,496,542-543` uses `nebula_core`, `quantum_circuit`, and `quasar_crown`.
  - `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/zero_point_purge.json:23` spawns `celestech:combat_drone`.
  - Quests: `act2_crown_of_dominion.snbt:111` (`nebula_core`), `tech_nuclear_quantum.snbt:137` (`quasar_crown`).
- **Default server config highlights (`.cache/mod-reference/server-config/celestech-server.toml`):** `forja.consumo = [20..4000]`, `forja.segundos = [600..2700]`, `canon.minutos = [5..15]`, `generadores.vidaAstros = true`, `panelSolar.produccion = [300..20000]`, `punteria.manual = true`, `multibloques.hitboxFantasma = true`, `equipo.cargadorSolarCurios = true`, `dron.vida = 80`.

### Problems found

- **252 items show empty `obtain` in TSV:** Because CelesTech uses **9 custom recipe types** not indexed as vanilla crafting: `implant_table` (135), `fabricador` (86), `resonant_pulverizer` (47), `fundicion` (15), `condensador` (11), `plasma_arc_furnace` (8), `magnetic_rolling_mill` (6), `astillero` (4), `pem_electrolyzer` (1).
- **Placeholder URLs in `neoforge.mods.toml`:** Leaves commented-out `example.invalid` issue/display URLs (real update JSON points to `celestech-reportes.celestech.workers.dev/updates.json`).
- **Global `BlockBehaviour` mixin:** `CalcitaMixin` injects `isRandomlyTicking` at `HEAD` on `BlockBehaviour` to grow `CristalLuzEstelar` on calcite.
- **9 client mixins:** Includes `Blaze3DMixin`, `EmiScreenManagerMixin`, `LevelRendererMixin`, `MultiPartMixin`, `EntityMixin`, `AnimationControllerMixin`, `FondoCursorMixin`, `BufferBuilderAccessor`, and `CameraAccessor`.

## Technical behaviour

- **Curios:** Adds the `visor` slot (`data/celestech/curios/`), tagging neural visors and charms (`data/curios/tags/item/{charm,curio,visor}.json`). `equipo.cargadorSolarCurios = true` lets the foldable solar charger recharge Curios items.
- **Multiblock hitboxes:** `multibloques.hitboxFantasma = true` places invisible selection/collision blocks for overhanging multiblock models.
- **Ore worldgen:** 3 biome modifiers add overworld ores (`ilmenite`, `pentlandite`, `spodumene`) alongside other tech mods (`docs/mods/content.md:78`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entities | `celestech:{combat_drone,stellar_alien}` | 2 entities (incl. `combat_drone`, 80 HP / 8 armor default). |
| Projectiles & FX | `celestech:{drone_bolt}` | 1 `entity-other` entry. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `celestech:{advanced_kinetic_transducer,machine_part,machine_structure_1,machine_structure_2,machine_structure_3,machine_structure_4,machine_structure_5,machine_volume}` | 8 `block` entries. |
| Items (1) | `celestech:{advanced_analysis_chip,advanced_neural_visor,air_intake,assisted_return_chip,auto_aim_chip,auto_loading_chip_1,auto_scanner_chip,basic_analysis_chip,basic_circuit,battery_cell_1,bay_module,cadence_chip_1,cadence_chip_2,cadence_chip_3,capacity_chip_1,capacity_chip_2,capacity_chip_3,carbonaceous_chondrite,ceramic_crucible,charger,chip_bank,coal_dust,combat_drone,combat_drone_spawn_egg,compressed_matter,condensed_plasma,condensed_stellar_wind,containment_cell_1,containment_cell_2,containment_cell_3,containment_cell_4,containment_cell_5,containment_crystal,containment_glass,cooling_chip_1,copper_cable,copper_coil,copper_dust,core_iron,creative_energy_source,creative_tank,cryogenizer,dark_matter,dark_matter_collector,deepslate_ilmenite_ore,deepslate_pentlandite_ore,deepslate_spodumene_ore,degenerate_matter,degenerate_plate,detection_array}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (2) | `celestech:{diamond_dust,drone_hangar,dwarf_reactor,efficiency_chip_1,efficiency_chip_2,efficiency_chip_3,emerald_dust,energy_bank,exotic_matter,fast_crane_chip,flare_plasma,fleet_chip_1,fleet_chip_2,fleet_chip_3,fluid_tank_1,fluid_tank_2,fluid_tank_3,fluid_tank_4,fluid_tank_5,folding_solar_charger,forge_core,foundry_core,gas_centrifuge,gas_tank_1,gas_tank_2,gas_tank_3,gas_tank_4,gas_tank_5,giant_crucible,gold_dust,gravitational_collapser,gravitons,hold_chip_1,hold_chip_2,hold_chip_3,holotablet,hyperadvanced_neural_visor,ilmenite,ilmenite_dust,ilmenite_ore,implant_table,implant_table_2,implant_table_3,implant_table_4,implant_table_5,implante_adrenalina_1,implante_adrenalina_2,implante_adrenalina_3,implante_aislante_termico_1,implante_aislante_termico_2}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (3) | `celestech:{implante_aislante_termico_3,implante_aletas_hidraulicas_1,implante_aletas_hidraulicas_2,implante_aletas_hidraulicas_3,implante_amortiguadores_1,implante_amortiguadores_2,implante_amortiguadores_3,implante_analizador_tejidos_1,implante_analizador_tejidos_2,implante_analizador_tejidos_3,implante_aprendizaje_1,implante_aprendizaje_2,implante_aprendizaje_3,implante_armazon_reforzado_1,implante_armazon_reforzado_2,implante_armazon_reforzado_3,implante_biogenerador_1,implante_biogenerador_2,implante_biogenerador_3,implante_blindaje_antiexplosion_1,implante_blindaje_antiexplosion_2,implante_blindaje_antiexplosion_3,implante_bolsillo_implantado_1,implante_bolsillo_implantado_2,implante_bolsillo_implantado_3,implante_brazos_telescopicos_1,implante_brazos_telescopicos_2,implante_brazos_telescopicos_3,implante_calibrador_herramienta_1,implante_calibrador_herramienta_2,implante_calibrador_herramienta_3,implante_calibrador_veta_1,implante_calibrador_veta_2,implante_calibrador_veta_3,implante_camuflaje_optico_1,implante_camuflaje_optico_2,implante_camuflaje_optico_3,implante_corazon_reforzado_1,implante_corazon_reforzado_2,implante_corazon_reforzado_3,implante_descarga_reactiva_1,implante_descarga_reactiva_2,implante_descarga_reactiva_3,implante_filo_termico_1,implante_filo_termico_2,implante_filo_termico_3,implante_golpe_certero_1,implante_golpe_certero_2,implante_golpe_certero_3,implante_gravedad_reducida_1}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (4) | `celestech:{implante_gravedad_reducida_2,implante_gravedad_reducida_3,implante_hoja_barrida_1,implante_hoja_barrida_2,implante_hoja_barrida_3,implante_impulso_1,implante_impulso_2,implante_impulso_3,implante_induccion_1,implante_induccion_2,implante_induccion_3,implante_intuicion_1,implante_intuicion_2,implante_intuicion_3,implante_manos_magneticas_1,implante_manos_magneticas_2,implante_manos_magneticas_3,implante_metabolismo_1,implante_metabolismo_2,implante_metabolismo_3,implante_muelles_1,implante_muelles_2,implante_muelles_3,implante_musculo_combate_1,implante_musculo_combate_2,implante_musculo_combate_3,implante_nanomedicina_1,implante_nanomedicina_2,implante_nanomedicina_3,implante_nucleo_energetico_1,implante_nucleo_energetico_2,implante_nucleo_energetico_3,implante_percutor_1,implante_percutor_2,implante_percutor_3,implante_pisada_felina_1,implante_pisada_felina_2,implante_pisada_felina_3,implante_pisada_firme_1,implante_pisada_firme_2,implante_pisada_firme_3,implante_placas_subdermicas_1,implante_placas_subdermicas_2,implante_placas_subdermicas_3,implante_procesador_neural_1,implante_procesador_neural_2,implante_procesador_neural_3,implante_pulmones_1,implante_pulmones_2,implante_pulmones_3}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (5) | `celestech:{implante_reflejos_1,implante_reflejos_2,implante_reflejos_3,implante_selector_extraccion_1,implante_selector_extraccion_2,implante_selector_extraccion_3,implante_sellado_hermetico_1,implante_sellado_hermetico_2,implante_sellado_hermetico_3,implante_servos_brazo_1,implante_servos_brazo_2,implante_servos_brazo_3,implante_servos_pierna_1,implante_servos_pierna_2,implante_servos_pierna_3,implante_sistema_inmune_1,implante_sistema_inmune_2,implante_sistema_inmune_3,implante_sobremarcha_1,implante_sobremarcha_2,implante_sobremarcha_3,implante_trepador_1,implante_trepador_2,implante_trepador_3,implante_tunel_1,implante_tunel_2,implante_tunel_3,implante_veta_1,implante_veta_2,implante_veta_3,insulated_pipe,insulation_chip,invar_ingot,iridium_alloy,iridium_gas_pipe,iridium_item_tube,iridium_pipe,iridium_plate,iron_dust,iron_gas_pipe,iron_item_tube,iron_pipe,junction_sorter,kilonova_gold,kinetic_transducer,lapis_dust,launch_platform,lithium_dust,lithium_ingot,magnetic_rolling_mill}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (6) | `celestech:{matter_compactor,matter_injector,minor_body_tracking_chip,minor_body_tracking_module,mission_tablet,mob_tracking_chip,moissanite_lens,nebula_condenser,nebula_core,netherite_scrap_dust,network_chip_1,neural_visor,neutron_stabilizer,neutronium,neutronium_cable,nickel_dust,nickel_ingot,nickel_plate,pem_electrolyzer,penrose_engine,pentlandite,pentlandite_ore,plasma_arc_furnace,plasma_conduit,presolar_grain,prospecting_chip,pulsing_crystal,quantum_circuit,quartz_dust,quasar_crown,rapid_repair_chip_1,rapid_repair_chip_2,rapid_repair_chip_3,reach_chip_1,recycling_chip_1,recycling_chip_2,recycling_chip_3,resonant_pulverizer,rocket_part,rocket_shipyard,security_chip,security_console,security_core,silicon,singularity_cell,slow_burn_chip_1,slow_burn_chip_2,slow_burn_chip_3,solar_alloy,solar_alloy_cable}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (7) | `celestech:{solar_alloy_gas_pipe,solar_alloy_item_tube,solar_alloy_pipe,solar_alloy_plate,solar_panel,solar_tracker_chip,speed_chip_1,speed_chip_2,speed_chip_3,spodumene,spodumene_ore,stability_chip_1,stability_chip_2,stability_chip_3,star_radar,star_tablet,stardust,starlight_crystal,steel_cable,steel_gas_pipe,steel_ingot,steel_item_tube,steel_pipe,steel_plate,stellar_alien_spawn_egg,stellar_cannon,stellar_conduit,stellar_diamond,stellar_fabricator,stellar_hydrogen,stellar_lithium,stellar_matter,stellar_ramp,stellar_slag,structure_assembler,structure_loader,superconductor,superconductor_cable,supernova_chamber,surgery_chair,surveillance_beacon,surveillance_radar,targeted_prospecting_chip,technetium_rod,telemetry_cartridge,telemetry_chip_1,thermoelectric_generator,throughput_chip_1,throughput_chip_2,throughput_chip_3}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |
| Items (8) | `celestech:{titanium_ingot,titanium_plate,tracking_antenna,unfired_ceramic_crucible,water_pump,weather_shield_chip,wrench,yield_chip_1,yield_chip_2,yield_chip_3}` | Part of 360 items/implants/chips/cells/machines; custom recipe types above. |

## Integrations

- **Dependencies:** `geckolib`.
- **Pack scripts & quests:** `fractured_realities_recipes.js`, `zero_point_purge.json`, `getting_started.snbt`, `act2_crown_of_dominion.snbt`, `tech_nuclear_quantum.snbt`.
- **Curios:** `visor`, `charm`, `curio` tags.

## Needs a runtime test

- Confirm `CalcitaMixin` has no measurable server-tick overhead on `BlockBehaviour.isRandomlyTicking`, and check client rendering with `Blaze3DMixin` / `LevelRendererMixin` / `EmiScreenManagerMixin` (alpha mod).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/celestech/main/com/crist/celestech/mixin/CalcitaMixin.java`.
- Jar metadata & data: `celestech-0.1.14-alpha-1.21.1-neoforge.jar` (`META-INF/neoforge.mods.toml`, `data/celestech/recipe/*.json`, `data/celestech/curios/**`, `data/curios/tags/item/*.json`).
- Pack files: `pack/config/celestech-server.toml`, `pack/kubejs/server_scripts/fractured_realities_recipes.js`, `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/zero_point_purge.json`, `pack/config/ftbquests/quests/chapters/{getting_started,act2_crown_of_dominion,tech_nuclear_quantum}.snbt`.
- Config: `.cache/mod-reference/server-config/celestech-server.toml`.
- Runtime data: `docs/mods/reference/data/celestech.tsv`.
