+++
path = "mods/oritech-things.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Oritech Things

Oritech Things (`oritechthings`, `oritechthings-0.0.48.jar`, `both` sides, CC4.0, authors `Lumengrid`, `muroalparco`, `MtcLeo05`, `DevDyna`, `Sirios_dev`) extends [oritech](oritech.md) with tiered machine addons (tiers 2–9 for Speed, Efficiency, Efficient Speed, Capacitor, Acceptor, and Processing), a Cross-Dimensional Drone addon, particle accelerator controls (Magnetic Field and Speed Sensor), utility tools (`advanced_target_designator`, `frame_placer`), and an **Amethyst Fish** mob inside amethyst geodes. It registers **56** runtime entries (**1** entity + **55** items; **2** empty-obtain rows: `oritechthings:amethyst_fish_spawn_egg` and `oritechthings:infested_amethyst_block`).

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1, 1.22)`, `oritech` `[1.2.0,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Vanilla worldgen override:** Replaces `data/minecraft/worldgen/configured_feature/amethyst_geode.json` with a near-vanilla geode where `inner_layer_provider` is a weighted pick of `25`× `minecraft:amethyst_block` and `1`× `oritechthings:infested_amethyst_block` (~3.8% chance).
- **Upstream config quirk:** In `.cache/mod-reference/server-config/oritech-things.json5`, tier 8 `acceptorRate` is `14,000` RF/t (identical to tier 7 rather than `16,000` between tier 7's `14,000` and tier 9's `18,000`).
- **Default config (`oritech-things.json5`):**
  - `exoJetPackSettings`: `enabledCreativeFlight = true`, `rfThreshold = 10000`.
  - `dimensionalDroneSettings`: `enabled = true`, `energyToCross = 10000`, `cooldownTicks = 200`.
  - `magneticFieldSettings`: `enabled = true`, `baseCost = 10000.0`, `speedCostDivisor = 50.0`, `searchRadius = 32`, `minDistance = 16`.
- **Mixins (`oritechthings.mixins.json`):** 6 common (`AcceleratorControllerBlockEntityMixin`, `AcceleratorMotorInteractionMixin`, `AcceleratorMotorBlockMixin`, `MachineAddonBlockMixin`, `AcceleratorParticleLogicMixin`, `DronePortEntityMixin`) + 1 client (`AcceleratorMotorTooltipMixin`).

## Technical behaviour

- **Tiered addons (`TierAddonBlock`):** Tiers 2–9 craft via Oritech Assembler (T2–T5, plus shaped T2 starter recipes) and Atomic Forge (T6–T9, plus all Efficient Speed T2–T9). `MachineAddonBlockMixin` marks `SPEED`, `EFFICIENCY`, and `EFFICIENT_SPEED` addons (plus vanilla Oritech Speed/Efficiency/Ultimate addons) as `ADDON_USED = true` when placed directly underneath an `AcceleratorMotorBlock`.
- **Infested amethyst (`InfestedAmethystBlock`):** Extends vanilla `InfestedBlock`; on break (when `RULE_DOBLOCKDROPS` is true and the tool lacks `#minecraft:prevents_infested_spawns`), spawns `oritechthings:amethyst_fish` if `checkAmethystFishSpawnRules` passes.
- **Drone & accelerator mixins:** `DronePortEntityMixin` implements cross-dimensional delivery requiring `addon_block_cross_dimensional`; `AcceleratorControllerBlockEntityMixin`, `AcceleratorMotorBlockMixin`, `AcceleratorMotorInteractionMixin`, `AcceleratorParticleLogicMixin`, and `AcceleratorMotorTooltipMixin` extend Oritech's particle accelerator for tiered motor addons, magnetic fields, and speed sensors.
- **Item & block tags:** Ships 9 item tags and 9 block tags under `oritechthings` (`addons`, `particle_accelerator`, and 7 `tiered_addon_*` tags) plus 3 `minecraft` block tags.
- **Lang:** 138 keys (55 tooltip/description/message/advancement keys).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Mob (1) | `oritechthings:amethyst_fish` | Monster, `8` HP, `1` damage. Drops (`oritechthings:entities/amethyst_fish`): `50%` `0–1` `oritech:fluxite` (+Looting), `50%` `0–1` `minecraft:amethyst_shard` (+Looting), player-kill `20%` `minecraft:amethyst_block` (uniform `-3..1`), player-kill `10%` `minecraft:budding_amethyst` (uniform `-5..1`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special addon & tools (7) | `oritechthings:accelerator_magnetic_field` | Links to particle accelerator controller within same Y level (`searchRadius = 32`, `minDistance = 16`, `baseCost = 10,000.0`, `speedCostDivisor = 50.0`; `recipe crafting_shaped×1 [oritechthings:accelerator_magnetic_field]; mined oritechthings:accelerator_magnetic_field`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_2` | Tier 2: `1,000,000` RF capacity, `4,000` RF/t (`recipe crafting_shaped×1, oritech:assembler×1 [oritechthings:addon_block_acceptor_tier_2 (+1)]; mined oritechthings:addon_block_acceptor_tier_2`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_3` | Tier 3: `1,500,000` RF capacity, `6,000` RF/t (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_acceptor_tier_3]; mined oritechthings:addon_block_acceptor_tier_3`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_4` | Tier 4: `2,000,000` RF capacity, `8,000` RF/t (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_acceptor_tier_4]; mined oritechthings:addon_block_acceptor_tier_4`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_5` | Tier 5: `2,500,000` RF capacity, `10,000` RF/t (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_acceptor_tier_5]; mined oritechthings:addon_block_acceptor_tier_5`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_6` | Tier 6: `3,000,000` RF capacity, `12,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_acceptor_tier_6]; mined oritechthings:addon_block_acceptor_tier_6`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_7` | Tier 7: `3,500,000` RF capacity, `14,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_acceptor_tier_7]; mined oritechthings:addon_block_acceptor_tier_7`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_8` | Tier 8: `4,000,000` RF capacity, `14,000` RF/t (note upstream config typo: matches tier 7 rate instead of 16,000) (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_acceptor_tier_8]; mined oritechthings:addon_block_acceptor_tier_8`). |
| Acceptor addons (tiers 2–9, 8) | `oritechthings:addon_block_acceptor_tier_9` | Tier 9: `4,500,000` RF capacity, `18,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_acceptor_tier_9]; mined oritechthings:addon_block_acceptor_tier_9`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_2` | Tier 2: `4,000,000` RF capacity, `2,000` RF/t (`recipe crafting_shaped×1, oritech:assembler×1 [oritechthings:addon_block_capacitor_tier_2 (+1)]; mined oritechthings:addon_block_capacitor_tier_2`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_3` | Tier 3: `6,000,000` RF capacity, `3,000` RF/t (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_capacitor_tier_3]; mined oritechthings:addon_block_capacitor_tier_3`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_4` | Tier 4: `8,000,000` RF capacity, `4,000` RF/t (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_capacitor_tier_4]; mined oritechthings:addon_block_capacitor_tier_4`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_5` | Tier 5: `10,000,000` RF capacity, `5,000` RF/t (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_capacitor_tier_5]; mined oritechthings:addon_block_capacitor_tier_5`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_6` | Tier 6: `12,000,000` RF capacity, `6,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_capacitor_tier_6]; mined oritechthings:addon_block_capacitor_tier_6`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_7` | Tier 7: `14,000,000` RF capacity, `7,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_capacitor_tier_7]; mined oritechthings:addon_block_capacitor_tier_7`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_8` | Tier 8: `16,000,000` RF capacity, `8,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_capacitor_tier_8]; mined oritechthings:addon_block_capacitor_tier_8`). |
| Capacitor addons (tiers 2–9, 8) | `oritechthings:addon_block_capacitor_tier_9` | Tier 9: `18,000,000` RF capacity, `9,000` RF/t (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_capacitor_tier_9]; mined oritechthings:addon_block_capacitor_tier_9`). |
| Special addon & tools (7) | `oritechthings:addon_block_cross_dimensional` | Enables cross-dimensional Oritech drone transfers (`energyToCross = 10,000` RF, `cooldownTicks = 200`; `recipe oritech:assembler×1 [oritechthings:assembler/addon_block_cross_dimensional]; mined oritechthings:addon_block_cross_dimensional`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_2` | Tier 2: `efficiencyUp = 0.6` (`recipe crafting_shaped×1, oritech:assembler×1 [oritechthings:addon_block_efficiency_tier_2 (+1)]; mined oritechthings:addon_block_efficiency_tier_2`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_3` | Tier 3: `efficiencyUp = 0.4` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_efficiency_tier_3]; mined oritechthings:addon_block_efficiency_tier_3`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_4` | Tier 4: `efficiencyUp = 0.2` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_efficiency_tier_4]; mined oritechthings:addon_block_efficiency_tier_4`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_5` | Tier 5: `efficiencyUp = 0.0` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_efficiency_tier_5]; mined oritechthings:addon_block_efficiency_tier_5`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_6` | Tier 6: `efficiencyUp = -0.2` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficiency_tier_6]; mined oritechthings:addon_block_efficiency_tier_6`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_7` | Tier 7: `efficiencyUp = -0.4` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficiency_tier_7]; mined oritechthings:addon_block_efficiency_tier_7`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_8` | Tier 8: `efficiencyUp = -0.6` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficiency_tier_8]; mined oritechthings:addon_block_efficiency_tier_8`). |
| Efficiency addons (tiers 2–9, 8) | `oritechthings:addon_block_efficiency_tier_9` | Tier 9: `efficiencyUp = -0.8` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficiency_tier_9]; mined oritechthings:addon_block_efficiency_tier_9`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_2` | Tier 2: `speedMultiplier = 0.0`, `efficiencyUp = 0.6` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_2]; mined oritechthings:addon_block_efficient_speed_tier_2`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_3` | Tier 3: `speedMultiplier = -0.5`, `efficiencyUp = 0.4` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_3]; mined oritechthings:addon_block_efficient_speed_tier_3`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_4` | Tier 4: `speedMultiplier = -1.0`, `efficiencyUp = 0.2` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_4]; mined oritechthings:addon_block_efficient_speed_tier_4`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_5` | Tier 5: `speedMultiplier = -1.5`, `efficiencyUp = 0.0` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_5]; mined oritechthings:addon_block_efficient_speed_tier_5`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_6` | Tier 6: `speedMultiplier = -2.0`, `efficiencyUp = -0.2` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_6]; mined oritechthings:addon_block_efficient_speed_tier_6`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_7` | Tier 7: `speedMultiplier = -2.5`, `efficiencyUp = -0.4` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_7]; mined oritechthings:addon_block_efficient_speed_tier_7`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_8` | Tier 8: `speedMultiplier = -3.0`, `efficiencyUp = -0.6` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_8]; mined oritechthings:addon_block_efficient_speed_tier_8`). |
| Efficient Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_efficient_speed_tier_9` | Tier 9: `speedMultiplier = -3.5`, `efficiencyUp = -0.8` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_efficient_speed_tier_9]; mined oritechthings:addon_block_efficient_speed_tier_9`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_2` | Tier 2: `2` chambers, `processingEfficiency = 2.0` (`recipe crafting_shaped×1, oritech:assembler×1 [oritechthings:addon_block_processing_tier_2 (+1)]; mined oritechthings:addon_block_processing_tier_2`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_3` | Tier 3: `3` chambers, `processingEfficiency = 2.5` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_processing_tier_3]; mined oritechthings:addon_block_processing_tier_3`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_4` | Tier 4: `4` chambers, `processingEfficiency = 3.0` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_processing_tier_4]; mined oritechthings:addon_block_processing_tier_4`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_5` | Tier 5: `5` chambers, `processingEfficiency = 3.5` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_processing_tier_5]; mined oritechthings:addon_block_processing_tier_5`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_6` | Tier 6: `6` chambers, `processingEfficiency = 4.0` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_processing_tier_6]; mined oritechthings:addon_block_processing_tier_6`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_7` | Tier 7: `7` chambers, `processingEfficiency = 4.5` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_processing_tier_7]; mined oritechthings:addon_block_processing_tier_7`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_8` | Tier 8: `8` chambers, `processingEfficiency = 5.0` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_processing_tier_8]; mined oritechthings:addon_block_processing_tier_8`). |
| Processing addons (tiers 2–9, 8) | `oritechthings:addon_block_processing_tier_9` | Tier 9: `9` chambers, `processingEfficiency = 5.5` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_processing_tier_9]; mined oritechthings:addon_block_processing_tier_9`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_2` | Tier 2: `speedMultiplier = 0.0`, `efficiencyDown = 1.4` (`recipe crafting_shaped×1, oritech:assembler×1 [oritechthings:addon_block_speed_tier_2 (+1)]; mined oritechthings:addon_block_speed_tier_2`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_3` | Tier 3: `speedMultiplier = -0.5`, `efficiencyDown = 1.6` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_speed_tier_3]; mined oritechthings:addon_block_speed_tier_3`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_4` | Tier 4: `speedMultiplier = -1.0`, `efficiencyDown = 1.8` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_speed_tier_4]; mined oritechthings:addon_block_speed_tier_4`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_5` | Tier 5: `speedMultiplier = -1.5`, `efficiencyDown = 2.0` (`recipe oritech:assembler×1 [oritechthings:assembler/addon_block_speed_tier_5]; mined oritechthings:addon_block_speed_tier_5`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_6` | Tier 6: `speedMultiplier = -2.0`, `efficiencyDown = 2.2` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_speed_tier_6]; mined oritechthings:addon_block_speed_tier_6`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_7` | Tier 7: `speedMultiplier = -2.5`, `efficiencyDown = 2.4` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_speed_tier_7]; mined oritechthings:addon_block_speed_tier_7`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_8` | Tier 8: `speedMultiplier = -3.0`, `efficiencyDown = 2.6` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_speed_tier_8]; mined oritechthings:addon_block_speed_tier_8`). |
| Speed addons (tiers 2–9, 8) | `oritechthings:addon_block_speed_tier_9` | Tier 9: `speedMultiplier = -3.5`, `efficiencyDown = 2.8` (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/addon_block_speed_tier_9]; mined oritechthings:addon_block_speed_tier_9`). |
| Special addon & tools (7) | `oritechthings:advanced_target_designator` | Saves/targets particle accelerators and cross-dimensional drone ports (`recipe crafting_shapeless×2 [oritechthings:advanced_target_designator (+1)]`). |
| Special addon & tools (7) | `oritechthings:amethyst_fish_spawn_egg` | Creative/admin spawn egg for `oritechthings:amethyst_fish`; no survival recipe/loot. |
| Special addon & tools (7) | `oritechthings:frame_placer` | GUI tool to place Oritech machine frame dimensions automatically (`recipe crafting_shapeless×1 [oritechthings:frame_placer]`). |
| Special addon & tools (7) | `oritechthings:infested_amethyst_block` | Spawns `oritechthings:amethyst_fish` when broken without Silk Touch (`PREVENTS_INFESTED_SPAWNS`); replaces 1/26 inner-layer `amethyst_block` in vanilla `amethyst_geode`. |
| Special addon & tools (7) | `oritechthings:particle_accelerator_speed_sensor` | Monitors linked accelerator velocity (max distance `128` blocks) and outputs redstone in Auto or Manual mode (`recipe oritech:atomic_forge×1 [oritechthings:atomicforge/particle_accelerator_speed_sensor]; mined oritechthings:particle_accelerator_speed_sensor`). |

## Integrations

- **Required dependency:** [oritech](oritech.md) (addons, Assembler/Atomic Forge recipes, Drone Port, Particle Accelerator, `oritech:fluxite` mob drop).
- **Vanilla worldgen:** Overrides `minecraft:worldgen/configured_feature/amethyst_geode` (also note `docs/mods/configs.md:55`).

## Needs a runtime test

- Verify `amethyst_geode` override spawns `oritechthings:infested_amethyst_block` cleanly alongside worldgen mods and check tier 8 Acceptor addon rate (`14,000` vs expected `16,000` RF/t) in-game if balance matters.

## Evidence

- Jar metadata & data: `oritechthings-0.0.48.jar` (`META-INF/neoforge.mods.toml`, `oritechthings.mixins.json`, `data/minecraft/worldgen/configured_feature/amethyst_geode.json`, `data/oritechthings/loot_table/entities/amethyst_fish.json`).
- Decompiled source: `.cache/mod-reference/src/oritech-things/main/com/lumengrid/oritechthings/` (`block/custom/InfestedAmethystBlock.java`, `block/custom/TierAddonBlock.java`, `mixin/`).
- Config defaults: `.cache/mod-reference/server-config/oritech-things.json5`.
- Runtime data: `docs/mods/reference/data/oritech-things.tsv` (56 rows).
