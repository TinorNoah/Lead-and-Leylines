+++
path = "mods/patakos-material.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Patako's Material

Patako's Material (`patakos_material`, `patakos_material-neoforge-1.21.1-1.0.8.jar`, `both` sides, All Rights Reserved, author `Patako`) is the shared materials library for the Patako's suite, adding **5** ores/gems/metals (`benitoite`, `jasper`, `malachite`, `onyx`, `rhodium`), **5** rare tree woodsets (`agarwood`, `amaranth`, `blackwood`, `bubinga`, `lignum_vitae`), stacked log blocks, river cobblestone, and decorative lamps/chandeliers. It registers **182** runtime rows (**5** wall-sign blocks + **177** items; `0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.268,)`, `minecraft` `[1.21.1]`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **No configs or mixins:** Zero config files and zero mixins.

## Technical behaviour

- **Worldgen biome modifiers (6 under `data/patakos_material/neoforge/biome_modifier/`):**
  - `ores.json` (`#minecraft:is_overworld`): adds malachite, jasper, onyx, benitoite, and rhodium ores.
  - Trees (`vegetal_decoration`): `tree_agarwood` (`swamp`), `tree_amaranth` (`jungle`), `tree_blackwood` (`dark_forest`), `tree_bubinga` (`savanna`, `savanna_plateau`), `tree_lignum_vitae` (`forest`).
- **Data footprint:** `193` recipes, `171` loot tables, `12` configured features, `11` placed features, `184` lang keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wall sign block (5) | `patakos_material:agarwood_wall_sign` | hardness 1 |
| Wall sign block (5) | `patakos_material:amaranth_wall_sign` | hardness 1 |
| Wall sign block (5) | `patakos_material:blackwood_wall_sign` | hardness 1 |
| Wall sign block (5) | `patakos_material:bubinga_wall_sign` | hardness 1 |
| Wall sign block (5) | `patakos_material:lignum_vitae_wall_sign` | hardness 1 |
| Rare woodsets (5 woods) | `patakos_material:agarwood_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_button (+1)]; mined patakos_material:agarwood_button |
| Rare woodsets (5 woods) | `patakos_material:agarwood_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_door (+1)]; mined patakos_material:agarwood_door |
| Rare woodsets (5 woods) | `patakos_material:agarwood_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_fence (+1)]; mined patakos_material:agarwood_fence |
| Rare woodsets (5 woods) | `patakos_material:agarwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_fence_gate (+1)]; mined patakos_material:agarwood_fence_gate |
| Rare woodsets (5 woods) | `patakos_material:agarwood_leaves` | mined patakos_material:agarwood_leaves |
| Rare woodsets (5 woods) | `patakos_material:agarwood_log` | mined patakos_material:agarwood_log |
| Rare woodsets (5 woods) | `patakos_material:agarwood_planks` | recipe crafting_shapeless×1, create:cutting×2 [create:cutting/runtime_generated/compat/patakos_material/stripped_agarwood_log_to_agarwood_planks (+2)]; mined patakos_material:agarwood_planks |
| Rare woodsets (5 woods) | `patakos_material:agarwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_pressure_plate (+1)]; mined patakos_material:agarwood_pressure_plate |
| Rare woodsets (5 woods) | `patakos_material:agarwood_sapling` | mined patakos_material:agarwood_leaves, patakos_material:agarwood_sapling |
| Rare woodsets (5 woods) | `patakos_material:agarwood_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_sign (+1)]; mined patakos_material:agarwood_sign |
| Rare woodsets (5 woods) | `patakos_material:agarwood_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_slab (+1)]; mined patakos_material:agarwood_slab |
| Rare woodsets (5 woods) | `patakos_material:agarwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_stairs (+1)]; mined patakos_material:agarwood_stairs |
| Rare woodsets (5 woods) | `patakos_material:agarwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_planks_to_agarwood_trapdoor (+1)]; mined patakos_material:agarwood_trapdoor |
| Rare woodsets (5 woods) | `patakos_material:agarwood_wood` | recipe crafting_shaped×1 [patakos_material:agarwood_wood]; mined patakos_material:agarwood_wood |
| Rare woodsets (5 woods) | `patakos_material:amaranth_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_button (+1)]; mined patakos_material:amaranth_button |
| Rare woodsets (5 woods) | `patakos_material:amaranth_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_door (+1)]; mined patakos_material:amaranth_door |
| Rare woodsets (5 woods) | `patakos_material:amaranth_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_fence (+1)]; mined patakos_material:amaranth_fence |
| Rare woodsets (5 woods) | `patakos_material:amaranth_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_fence_gate (+1)]; mined patakos_material:amaranth_fence_gate |
| Rare woodsets (5 woods) | `patakos_material:amaranth_leaves` | mined patakos_material:amaranth_leaves |
| Rare woodsets (5 woods) | `patakos_material:amaranth_log` | mined patakos_material:amaranth_log |
| Rare woodsets (5 woods) | `patakos_material:amaranth_planks` | recipe crafting_shapeless×1, create:cutting×2 [create:cutting/runtime_generated/compat/patakos_material/stripped_amaranth_log_to_amaranth_planks (+2)]; mined patakos_material:amaranth_planks |
| Rare woodsets (5 woods) | `patakos_material:amaranth_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_pressure_plate (+1)]; mined patakos_material:amaranth_pressure_plate |
| Rare woodsets (5 woods) | `patakos_material:amaranth_sapling` | mined patakos_material:amaranth_leaves, patakos_material:amaranth_sapling |
| Rare woodsets (5 woods) | `patakos_material:amaranth_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_sign (+1)]; mined patakos_material:amaranth_sign |
| Rare woodsets (5 woods) | `patakos_material:amaranth_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_slab (+1)]; mined patakos_material:amaranth_slab |
| Rare woodsets (5 woods) | `patakos_material:amaranth_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_stairs (+1)]; mined patakos_material:amaranth_stairs |
| Rare woodsets (5 woods) | `patakos_material:amaranth_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_planks_to_amaranth_trapdoor (+1)]; mined patakos_material:amaranth_trapdoor |
| Rare woodsets (5 woods) | `patakos_material:amaranth_wood` | recipe crafting_shaped×1 [patakos_material:amaranth_wood]; mined patakos_material:amaranth_wood |
| Decorative lighting | `patakos_material:bear_wall_lantern` | recipe crafting_shaped×1 [patakos_material:bear_wall_lantern]; mined patakos_material:bear_wall_lantern |
| Ores, gems & stone sets | `patakos_material:benitoite` | recipe blasting×1, crafting_shapeless×1, smelting×1 [patakos_material:benitoite_from_blasting (+2)]; mined patakos_material:deepslate_benitoite_ore; loot patakos_bosses:chests/colossus_reward, patakos_bosses:entities/frost_wendigo, patakos_bosses:entities/hollow_sentinel (+2) |
| Ores, gems & stone sets | `patakos_material:benitoite_block` | recipe crafting_shaped×1 [patakos_material:benitoite_block]; mined patakos_material:benitoite_block |
| Ores, gems & stone sets | `patakos_material:benitoite_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:benitoite_brick_slab (+1)]; mined patakos_material:benitoite_brick_slab |
| Ores, gems & stone sets | `patakos_material:benitoite_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:benitoite_brick_stairs (+1)]; mined patakos_material:benitoite_brick_stairs |
| Ores, gems & stone sets | `patakos_material:benitoite_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:benitoite_brick_wall (+1)]; mined patakos_material:benitoite_brick_wall |
| Ores, gems & stone sets | `patakos_material:benitoite_bricks` | recipe stonecutting×1 [patakos_material:benitoite_bricks_stonecutting]; mined patakos_material:benitoite_bricks |
| Ores, gems & stone sets | `patakos_material:benitoite_pillar` | recipe stonecutting×1 [patakos_material:benitoite_pillar_stonecutting]; mined patakos_material:benitoite_pillar |
| Rare woodsets (5 woods) | `patakos_material:blackwood_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_button (+1)]; mined patakos_material:blackwood_button |
| Rare woodsets (5 woods) | `patakos_material:blackwood_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_door (+1)]; mined patakos_material:blackwood_door |
| Rare woodsets (5 woods) | `patakos_material:blackwood_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_fence (+1)]; mined patakos_material:blackwood_fence |
| Rare woodsets (5 woods) | `patakos_material:blackwood_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_fence_gate (+1)]; mined patakos_material:blackwood_fence_gate |
| Rare woodsets (5 woods) | `patakos_material:blackwood_leaves` | mined patakos_material:blackwood_leaves |
| Rare woodsets (5 woods) | `patakos_material:blackwood_log` | mined patakos_material:blackwood_log |
| Rare woodsets (5 woods) | `patakos_material:blackwood_planks` | recipe crafting_shapeless×1, create:cutting×2 [create:cutting/runtime_generated/compat/patakos_material/stripped_blackwood_log_to_blackwood_planks (+2)]; mined patakos_material:blackwood_planks |
| Rare woodsets (5 woods) | `patakos_material:blackwood_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_pressure_plate (+1)]; mined patakos_material:blackwood_pressure_plate |
| Rare woodsets (5 woods) | `patakos_material:blackwood_sapling` | mined patakos_material:blackwood_leaves, patakos_material:blackwood_sapling |
| Rare woodsets (5 woods) | `patakos_material:blackwood_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_sign (+1)]; mined patakos_material:blackwood_sign |
| Rare woodsets (5 woods) | `patakos_material:blackwood_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_slab (+1)]; mined patakos_material:blackwood_slab |
| Rare woodsets (5 woods) | `patakos_material:blackwood_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_stairs (+1)]; mined patakos_material:blackwood_stairs |
| Rare woodsets (5 woods) | `patakos_material:blackwood_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_planks_to_blackwood_trapdoor (+1)]; mined patakos_material:blackwood_trapdoor |
| Rare woodsets (5 woods) | `patakos_material:blackwood_wood` | recipe crafting_shaped×1 [patakos_material:blackwood_wood]; mined patakos_material:blackwood_wood |
| Rare woodsets (5 woods) | `patakos_material:bubinga_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_button (+1)]; mined patakos_material:bubinga_button |
| Rare woodsets (5 woods) | `patakos_material:bubinga_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_door (+1)]; mined patakos_material:bubinga_door |
| Rare woodsets (5 woods) | `patakos_material:bubinga_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_fence (+1)]; mined patakos_material:bubinga_fence |
| Rare woodsets (5 woods) | `patakos_material:bubinga_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_fence_gate (+1)]; mined patakos_material:bubinga_fence_gate |
| Rare woodsets (5 woods) | `patakos_material:bubinga_leaves` | mined patakos_material:bubinga_leaves |
| Rare woodsets (5 woods) | `patakos_material:bubinga_log` | mined patakos_material:bubinga_log |
| Rare woodsets (5 woods) | `patakos_material:bubinga_planks` | recipe crafting_shapeless×1, create:cutting×2 [create:cutting/runtime_generated/compat/patakos_material/stripped_bubinga_log_to_bubinga_planks (+2)]; mined patakos_material:bubinga_planks |
| Rare woodsets (5 woods) | `patakos_material:bubinga_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_pressure_plate (+1)]; mined patakos_material:bubinga_pressure_plate |
| Rare woodsets (5 woods) | `patakos_material:bubinga_sapling` | mined patakos_material:bubinga_leaves, patakos_material:bubinga_sapling |
| Rare woodsets (5 woods) | `patakos_material:bubinga_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_sign (+1)]; mined patakos_material:bubinga_sign |
| Rare woodsets (5 woods) | `patakos_material:bubinga_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_slab (+1)]; mined patakos_material:bubinga_slab |
| Rare woodsets (5 woods) | `patakos_material:bubinga_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_stairs (+1)]; mined patakos_material:bubinga_stairs |
| Rare woodsets (5 woods) | `patakos_material:bubinga_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_planks_to_bubinga_trapdoor (+1)]; mined patakos_material:bubinga_trapdoor |
| Rare woodsets (5 woods) | `patakos_material:bubinga_wood` | recipe crafting_shaped×1 [patakos_material:bubinga_wood]; mined patakos_material:bubinga_wood |
| Ores, gems & stone sets | `patakos_material:chiseled_benitoite` | recipe stonecutting×1 [patakos_material:chiseled_benitoite_stonecutting]; mined patakos_material:chiseled_benitoite |
| Ores, gems & stone sets | `patakos_material:chiseled_jasper` | recipe stonecutting×1 [patakos_material:chiseled_jasper_stonecutting]; mined patakos_material:chiseled_jasper |
| Ores, gems & stone sets | `patakos_material:chiseled_malachite` | recipe stonecutting×1 [patakos_material:chiseled_malachite_stonecutting]; mined patakos_material:chiseled_malachite |
| Ores, gems & stone sets | `patakos_material:chiseled_onyx` | recipe stonecutting×1 [patakos_material:chiseled_onyx_stonecutting]; mined patakos_material:chiseled_onyx |
| Ores, gems & stone sets | `patakos_material:chiseled_rhodium` | recipe stonecutting×1 [patakos_material:chiseled_rhodium_stonecutting]; mined patakos_material:chiseled_rhodium |
| Decorative lighting | `patakos_material:cross_lantern` | recipe crafting_shaped×1 [patakos_material:cross_lantern]; mined patakos_material:cross_lantern |
| Decorative lighting | `patakos_material:crystal_chandelier` | recipe crafting_shaped×1 [patakos_material:crystal_chandelier]; mined patakos_material:crystal_chandelier |
| Ores, gems & stone sets | `patakos_material:deepslate_benitoite_ore` | mined patakos_material:deepslate_benitoite_ore |
| Ores, gems & stone sets | `patakos_material:deepslate_jasper_ore` | mined patakos_material:deepslate_jasper_ore |
| Ores, gems & stone sets | `patakos_material:deepslate_malachite_ore` | mined patakos_material:deepslate_malachite_ore |
| Ores, gems & stone sets | `patakos_material:deepslate_onyx_ore` | mined patakos_material:deepslate_onyx_ore |
| Ores, gems & stone sets | `patakos_material:deepslate_rhodium_ore` | mined patakos_material:deepslate_rhodium_ore |
| Decorative lighting | `patakos_material:iron_candlestick` | recipe crafting_shaped×1 [patakos_material:iron_candlestick]; mined patakos_material:iron_candlestick |
| Ores, gems & stone sets | `patakos_material:jasper` | recipe blasting×1, crafting_shapeless×1, smelting×1 [patakos_material:jasper_from_blasting (+2)]; mined patakos_material:deepslate_jasper_ore, patakos_material:jasper_ore; loot patakos_bosses:chests/colossus_reward |
| Ores, gems & stone sets | `patakos_material:jasper_block` | recipe crafting_shaped×1 [patakos_material:jasper_block]; mined patakos_material:jasper_block |
| Ores, gems & stone sets | `patakos_material:jasper_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:jasper_brick_slab (+1)]; mined patakos_material:jasper_brick_slab |
| Ores, gems & stone sets | `patakos_material:jasper_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:jasper_brick_stairs (+1)]; mined patakos_material:jasper_brick_stairs |
| Ores, gems & stone sets | `patakos_material:jasper_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:jasper_brick_wall (+1)]; mined patakos_material:jasper_brick_wall |
| Ores, gems & stone sets | `patakos_material:jasper_bricks` | recipe stonecutting×1 [patakos_material:jasper_bricks_stonecutting]; mined patakos_material:jasper_bricks |
| Ores, gems & stone sets | `patakos_material:jasper_ore` | mined patakos_material:jasper_ore |
| Ores, gems & stone sets | `patakos_material:jasper_pillar` | recipe stonecutting×1 [patakos_material:jasper_pillar_stonecutting]; mined patakos_material:jasper_pillar |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_button` | recipe crafting_shapeless×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_button (+1)]; mined patakos_material:lignum_vitae_button |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_door` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_door (+1)]; mined patakos_material:lignum_vitae_door |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_fence` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_fence (+1)]; mined patakos_material:lignum_vitae_fence |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_fence_gate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_fence_gate (+1)]; mined patakos_material:lignum_vitae_fence_gate |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_leaves` | mined patakos_material:lignum_vitae_leaves |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_log` | mined patakos_material:lignum_vitae_log |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_planks` | recipe crafting_shapeless×1, create:cutting×2 [create:cutting/runtime_generated/compat/patakos_material/stripped_lignum_vitae_log_to_lignum_vitae_planks (+2)]; mined patakos_material:lignum_vitae_planks |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_pressure_plate` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_pressure_plate (+1)]; mined patakos_material:lignum_vitae_pressure_plate |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_sapling` | recipe crafting_shapeless×1 [patakos_material:lignum_vitae_sapling]; mined patakos_material:lignum_vitae_sapling |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_seed` | mined patakos_material:lignum_vitae_leaves; loot patakos_bosses:chests/colossus_reward |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_sign` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_sign (+1)]; mined patakos_material:lignum_vitae_sign |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_slab` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_slab (+1)]; mined patakos_material:lignum_vitae_slab |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_stairs` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_stairs (+1)]; mined patakos_material:lignum_vitae_stairs |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_trapdoor` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_planks_to_lignum_vitae_trapdoor (+1)]; mined patakos_material:lignum_vitae_trapdoor |
| Rare woodsets (5 woods) | `patakos_material:lignum_vitae_wood` | recipe crafting_shaped×1 [patakos_material:lignum_vitae_wood]; mined patakos_material:lignum_vitae_wood |
| Decorative lighting | `patakos_material:log_pile_oil_lamp` | recipe crafting_shaped×1 [patakos_material:log_pile_oil_lamp]; mined patakos_material:log_pile_oil_lamp |
| Decorative lighting | `patakos_material:log_table_lamp` | recipe crafting_shaped×1 [patakos_material:log_table_lamp]; mined patakos_material:log_table_lamp |
| Ores, gems & stone sets | `patakos_material:malachite` | recipe blasting×1, crafting_shapeless×1, smelting×1 [patakos_material:malachite_from_blasting (+2)]; mined patakos_material:deepslate_malachite_ore, patakos_material:malachite_ore; loot patakos_bosses:chests/colossus_reward |
| Ores, gems & stone sets | `patakos_material:malachite_block` | recipe crafting_shaped×1 [patakos_material:malachite_block]; mined patakos_material:malachite_block |
| Ores, gems & stone sets | `patakos_material:malachite_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:malachite_brick_slab (+1)]; mined patakos_material:malachite_brick_slab |
| Ores, gems & stone sets | `patakos_material:malachite_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:malachite_brick_stairs (+1)]; mined patakos_material:malachite_brick_stairs |
| Ores, gems & stone sets | `patakos_material:malachite_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:malachite_brick_wall (+1)]; mined patakos_material:malachite_brick_wall |
| Ores, gems & stone sets | `patakos_material:malachite_bricks` | recipe stonecutting×1 [patakos_material:malachite_bricks_stonecutting]; mined patakos_material:malachite_bricks |
| Ores, gems & stone sets | `patakos_material:malachite_ore` | mined patakos_material:malachite_ore |
| Ores, gems & stone sets | `patakos_material:malachite_pillar` | recipe stonecutting×1 [patakos_material:malachite_pillar_stonecutting]; mined patakos_material:malachite_pillar |
| Stacked log building blocks | `patakos_material:mossy_stacked_log_corner` | recipe crafting_shaped×1 [patakos_material:mossy_stacked_log_corner]; mined patakos_material:mossy_stacked_log_corner |
| Stacked log building blocks | `patakos_material:mossy_stacked_log_slab` | recipe crafting_shaped×1 [patakos_material:mossy_stacked_log_slab]; mined patakos_material:mossy_stacked_log_slab |
| Stacked log building blocks | `patakos_material:mossy_stacked_log_stairs` | recipe crafting_shaped×1 [patakos_material:mossy_stacked_log_stairs]; mined patakos_material:mossy_stacked_log_stairs |
| Stacked log building blocks | `patakos_material:mossy_stacked_log_wall` | recipe crafting_shaped×1 [patakos_material:mossy_stacked_log_wall]; mined patakos_material:mossy_stacked_log_wall |
| Stacked log building blocks | `patakos_material:mossy_stacked_logs` | recipe crafting_shaped×1 [patakos_material:mossy_stacked_logs]; mined patakos_material:mossy_stacked_logs |
| Ores, gems & stone sets | `patakos_material:onyx` | recipe blasting×1, crafting_shapeless×1, smelting×1 [patakos_material:onyx_from_blasting (+2)]; mined patakos_material:deepslate_onyx_ore, patakos_material:onyx_ore; loot patakos_bosses:chests/colossus_reward |
| Ores, gems & stone sets | `patakos_material:onyx_block` | recipe crafting_shaped×1 [patakos_material:onyx_block]; mined patakos_material:onyx_block |
| Ores, gems & stone sets | `patakos_material:onyx_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:onyx_brick_slab (+1)]; mined patakos_material:onyx_brick_slab |
| Ores, gems & stone sets | `patakos_material:onyx_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:onyx_brick_stairs (+1)]; mined patakos_material:onyx_brick_stairs |
| Ores, gems & stone sets | `patakos_material:onyx_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:onyx_brick_wall (+1)]; mined patakos_material:onyx_brick_wall |
| Ores, gems & stone sets | `patakos_material:onyx_bricks` | recipe stonecutting×1 [patakos_material:onyx_bricks_stonecutting]; mined patakos_material:onyx_bricks |
| Ores, gems & stone sets | `patakos_material:onyx_ore` | mined patakos_material:onyx_ore |
| Ores, gems & stone sets | `patakos_material:onyx_pillar` | recipe stonecutting×1 [patakos_material:onyx_pillar_stonecutting]; mined patakos_material:onyx_pillar |
| Ores, gems & stone sets | `patakos_material:polished_benitoite` | recipe stonecutting×1 [patakos_material:polished_benitoite_stonecutting]; mined patakos_material:polished_benitoite |
| Ores, gems & stone sets | `patakos_material:polished_benitoite_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_benitoite_slab (+1)]; mined patakos_material:polished_benitoite_slab |
| Ores, gems & stone sets | `patakos_material:polished_benitoite_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_benitoite_stairs (+1)]; mined patakos_material:polished_benitoite_stairs |
| Ores, gems & stone sets | `patakos_material:polished_benitoite_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_benitoite_wall (+1)]; mined patakos_material:polished_benitoite_wall |
| Ores, gems & stone sets | `patakos_material:polished_jasper` | recipe stonecutting×1 [patakos_material:polished_jasper_stonecutting]; mined patakos_material:polished_jasper |
| Ores, gems & stone sets | `patakos_material:polished_jasper_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_jasper_slab (+1)]; mined patakos_material:polished_jasper_slab |
| Ores, gems & stone sets | `patakos_material:polished_jasper_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_jasper_stairs (+1)]; mined patakos_material:polished_jasper_stairs |
| Ores, gems & stone sets | `patakos_material:polished_jasper_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_jasper_wall (+1)]; mined patakos_material:polished_jasper_wall |
| Ores, gems & stone sets | `patakos_material:polished_malachite` | recipe stonecutting×1 [patakos_material:polished_malachite_stonecutting]; mined patakos_material:polished_malachite |
| Ores, gems & stone sets | `patakos_material:polished_malachite_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_malachite_slab (+1)]; mined patakos_material:polished_malachite_slab |
| Ores, gems & stone sets | `patakos_material:polished_malachite_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_malachite_stairs (+1)]; mined patakos_material:polished_malachite_stairs |
| Ores, gems & stone sets | `patakos_material:polished_malachite_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_malachite_wall (+1)]; mined patakos_material:polished_malachite_wall |
| Ores, gems & stone sets | `patakos_material:polished_onyx` | recipe stonecutting×1 [patakos_material:polished_onyx_stonecutting]; mined patakos_material:polished_onyx |
| Ores, gems & stone sets | `patakos_material:polished_onyx_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_onyx_slab (+1)]; mined patakos_material:polished_onyx_slab |
| Ores, gems & stone sets | `patakos_material:polished_onyx_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_onyx_stairs (+1)]; mined patakos_material:polished_onyx_stairs |
| Ores, gems & stone sets | `patakos_material:polished_onyx_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_onyx_wall (+1)]; mined patakos_material:polished_onyx_wall |
| Ores, gems & stone sets | `patakos_material:polished_rhodium` | recipe stonecutting×1 [patakos_material:polished_rhodium_stonecutting]; mined patakos_material:polished_rhodium |
| Ores, gems & stone sets | `patakos_material:polished_rhodium_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_rhodium_slab (+1)]; mined patakos_material:polished_rhodium_slab |
| Ores, gems & stone sets | `patakos_material:polished_rhodium_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_rhodium_stairs (+1)]; mined patakos_material:polished_rhodium_stairs |
| Ores, gems & stone sets | `patakos_material:polished_rhodium_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:polished_rhodium_wall (+1)]; mined patakos_material:polished_rhodium_wall |
| Ores, gems & stone sets | `patakos_material:raw_rhodium` | mined patakos_material:deepslate_rhodium_ore |
| Ores, gems & stone sets | `patakos_material:rhodium_block` | recipe crafting_shaped×1 [patakos_material:rhodium_block]; mined patakos_material:rhodium_block |
| Ores, gems & stone sets | `patakos_material:rhodium_brick_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:rhodium_brick_slab (+1)]; mined patakos_material:rhodium_brick_slab |
| Ores, gems & stone sets | `patakos_material:rhodium_brick_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:rhodium_brick_stairs (+1)]; mined patakos_material:rhodium_brick_stairs |
| Ores, gems & stone sets | `patakos_material:rhodium_brick_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:rhodium_brick_wall (+1)]; mined patakos_material:rhodium_brick_wall |
| Ores, gems & stone sets | `patakos_material:rhodium_bricks` | recipe stonecutting×1 [patakos_material:rhodium_bricks_stonecutting]; mined patakos_material:rhodium_bricks |
| Ores, gems & stone sets | `patakos_material:rhodium_ingot` | recipe blasting×1, crafting_shaped×1, crafting_shapeless×1, smelting×1 [patakos_material:rhodium_ingot_from_blasting (+3)]; loot patakos_bosses:chests/colossus_reward, patakos_bosses:chests/portal_room |
| Ores, gems & stone sets | `patakos_material:rhodium_nugget` | recipe crafting_shapeless×1 [patakos_material:rhodium_nugget]; loot patakos_bosses:chests/colossus_reward, patakos_bosses:entities/frost_wendigo, patakos_bosses:entities/hollow_sentinel (+2) |
| Ores, gems & stone sets | `patakos_material:rhodium_pillar` | recipe stonecutting×1 [patakos_material:rhodium_pillar_stonecutting]; mined patakos_material:rhodium_pillar |
| River cobblestone & misc | `patakos_material:river_cobblestone` | recipe crafting_shaped×1 [patakos_material:river_cobblestone]; mined patakos_material:river_cobblestone |
| River cobblestone & misc | `patakos_material:river_cobblestone_slab` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:river_cobblestone_slab (+1)]; mined patakos_material:river_cobblestone_slab |
| River cobblestone & misc | `patakos_material:river_cobblestone_stairs` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:river_cobblestone_stairs (+1)]; mined patakos_material:river_cobblestone_stairs |
| River cobblestone & misc | `patakos_material:river_cobblestone_wall` | recipe crafting_shaped×1, stonecutting×1 [patakos_material:river_cobblestone_wall (+1)]; mined patakos_material:river_cobblestone_wall |
| Stacked log building blocks | `patakos_material:snowy_stacked_log_corner` | recipe crafting_shaped×1 [patakos_material:snowy_stacked_log_corner]; mined patakos_material:snowy_stacked_log_corner |
| Stacked log building blocks | `patakos_material:snowy_stacked_log_slab` | recipe crafting_shaped×1 [patakos_material:snowy_stacked_log_slab]; mined patakos_material:snowy_stacked_log_slab |
| Stacked log building blocks | `patakos_material:snowy_stacked_log_stairs` | recipe crafting_shaped×1 [patakos_material:snowy_stacked_log_stairs]; mined patakos_material:snowy_stacked_log_stairs |
| Stacked log building blocks | `patakos_material:snowy_stacked_log_wall` | recipe crafting_shaped×1 [patakos_material:snowy_stacked_log_wall]; mined patakos_material:snowy_stacked_log_wall |
| Stacked log building blocks | `patakos_material:snowy_stacked_logs` | recipe crafting_shaped×1 [patakos_material:snowy_stacked_logs]; mined patakos_material:snowy_stacked_logs |
| Stacked log building blocks | `patakos_material:stacked_log_corner` | recipe crafting_shaped×1 [patakos_material:stacked_log_corner]; mined patakos_material:stacked_log_corner |
| Stacked log building blocks | `patakos_material:stacked_log_slab` | recipe crafting_shaped×1 [patakos_material:stacked_log_slab]; mined patakos_material:stacked_log_slab |
| Stacked log building blocks | `patakos_material:stacked_log_stairs` | recipe crafting_shaped×1 [patakos_material:stacked_log_stairs]; mined patakos_material:stacked_log_stairs |
| Stacked log building blocks | `patakos_material:stacked_log_wall` | recipe crafting_shaped×1 [patakos_material:stacked_log_wall]; mined patakos_material:stacked_log_wall |
| Stacked log building blocks | `patakos_material:stacked_logs` | recipe crafting_shaped×1 [patakos_material:stacked_logs]; mined patakos_material:stacked_logs |
| Rare woodsets (5 woods) | `patakos_material:stripped_agarwood_log` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_log_to_stripped_agarwood_log]; mined patakos_material:stripped_agarwood_log |
| Rare woodsets (5 woods) | `patakos_material:stripped_agarwood_wood` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/agarwood_wood_to_stripped_agarwood_wood (+1)]; mined patakos_material:stripped_agarwood_wood |
| Rare woodsets (5 woods) | `patakos_material:stripped_amaranth_log` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_log_to_stripped_amaranth_log]; mined patakos_material:stripped_amaranth_log |
| Rare woodsets (5 woods) | `patakos_material:stripped_amaranth_wood` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/amaranth_wood_to_stripped_amaranth_wood (+1)]; mined patakos_material:stripped_amaranth_wood |
| Rare woodsets (5 woods) | `patakos_material:stripped_blackwood_log` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_log_to_stripped_blackwood_log]; mined patakos_material:stripped_blackwood_log |
| Rare woodsets (5 woods) | `patakos_material:stripped_blackwood_wood` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/blackwood_wood_to_stripped_blackwood_wood (+1)]; mined patakos_material:stripped_blackwood_wood |
| Rare woodsets (5 woods) | `patakos_material:stripped_bubinga_log` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_log_to_stripped_bubinga_log]; mined patakos_material:stripped_bubinga_log |
| Rare woodsets (5 woods) | `patakos_material:stripped_bubinga_wood` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/bubinga_wood_to_stripped_bubinga_wood (+1)]; mined patakos_material:stripped_bubinga_wood |
| Rare woodsets (5 woods) | `patakos_material:stripped_lignum_vitae_log` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_log_to_stripped_lignum_vitae_log]; mined patakos_material:stripped_lignum_vitae_log |
| Rare woodsets (5 woods) | `patakos_material:stripped_lignum_vitae_wood` | recipe crafting_shaped×1, create:cutting×1 [create:cutting/runtime_generated/compat/patakos_material/lignum_vitae_wood_to_stripped_lignum_vitae_wood (+1)]; mined patakos_material:stripped_lignum_vitae_wood |
| Decorative lighting | `patakos_material:wagon_wheel_chandelier` | recipe crafting_shaped×1 [patakos_material:wagon_wheel_chandelier]; mined patakos_material:wagon_wheel_chandelier |

## Integrations

- **Downstream consumers:** [patakos-bosses](patakos-bosses.md), [patakos-enchantments](patakos-enchantments.md), [patakos-legendary](patakos-legendary.md).
- **Cross-mod recipes:** Create automatically generates runtime cutting recipes for all 5 woodsets; leaves/saplings match `create_shimmer` and `ars_unification`.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `patakos_material-neoforge-1.21.1-1.0.8.jar` (`META-INF/neoforge.mods.toml`, `data/patakos_material/neoforge/biome_modifier/`).
- Runtime data: `docs/mods/reference/data/patakos-material.tsv` (182 rows).
