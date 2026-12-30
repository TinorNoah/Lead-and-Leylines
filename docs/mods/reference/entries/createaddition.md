+++
path = "mods/createaddition.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create Crafts & Additions

Create Crafts & Additions (`createaddition`, `createaddition-1.7.2.jar`, `both` sides, MIT License, author `MRH0`) bridges [Create](create.md) rotational force and Forge Energy with electric motors, alternators, wires, accumulators, rolling mills, tesla coils, liquid blaze burners, and biofuels (`54` TSV rows: `1` effect, `3` blocks, `2` `potato-projectile`, `48` items / `15` empty-obtain).

## In this pack

- **Build:** `createaddition-1.7.2.jar` (`sha1:8e7158d3144b1ee97e58092fe006675b0e09f6d8`, `side = "both"`, `pack/mods/createaddition.pw.toml`).
- **Bundled jar-in-jar:** `META-INF/jarjar/sable-companion-common-1.21.1-1.6.0.jar` (`dev.ryanhcode.sable-companion`, version `1.6.0`).
- **Dependencies:** Requires `neoforge` (`[21.1.248,)`), `minecraft` (`[1.21.1]`), and [Create](create.md) (`[6.0.7,6.1.0)`). Optional: `jei` (`[15.0.0.0,)`), `computercraft` (`[0,)`), and `simulated` (`AFTER`).
- **Mixins (`createaddition.mixins.json`, `8` common, `0` client, `0` server):**
  - `BaseFireBlockMixin` — `@Mixin(BaseFireBlock.class)` (`@WrapOperation` on `canBePlacedAt` for flammable fluid tags).
  - `FireBlockMixin` — `@Mixin(FireBlock.class)` (`@WrapOperation` + `3` `@ModifyExpressionValue` hooks).
  - `FireBlockInvoker` — `@Mixin(FireBlock.class)` (`@Invoker("getStateForPlacement")`).
  - `FlowingFluidMixin` — `@Mixin(FlowingFluid.class)` (`@WrapMethod` on `canSpreadTo` + `@WrapOperation`).
  - `BlockMovementChecksMixin` — `@Mixin` (`@Inject`).
  - `ContraptionMixin` — `@Mixin`.
  - `DockingConnectorBEMixin` — `@Mixin(targets = "dev.simulated_team.simulated.content.blocks.docking_connector.DockingConnectorBlockEntity")` (`3` `@Inject` hooks for optional `simulated` compat).
  - `VanillaSubLevelBERenderMixin` — `@Mixin(targets = "dev.ryanhcode.sable.mixinhelpers.sublevel_render.vanilla.VanillaSubLevelBlockEntityRenderer")` (`@Inject` on `renderSingleBE`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`createaddition-common.toml`, not synced — must match on client and server):**
  - `[general]`: `fe_at_max_rpm = 480`, `max_stress = 16384`, `audio_enabled = true`.
  - `[electric_motor]`: `motor_rpm_range = 256`, `motor_min_consumption = 8`, `motor_max_input = 5000`, `motor_capacity = 5000`.
  - `[electric_pump]`: `pump_rpm_range = 256`, `pump_fe_at_max_rpm = 120`, `pump_max_input = 5000`, `pump_capacity = 5000`.
  - `[alternator]`: `generator_max_output = 5000`, `generator_capacity = 5000`, `generator_efficiency = 0.75`.
  - `[rolling_mill]`: `rolling_mill_processing_duration = 120`, `rolling_mill_stress = 8`.
  - `[wires]`: `connector_network_internal_buffer = 80000`, `small_connector_max_input = 1000`, `small_connector_max_output = 1000`, `small_connector_wire_length = 16`, `small_light_connector_consumption = 1`, `large_connector_max_input = 5000`, `large_connector_max_output = 5000`, `large_connector_wire_length = 32`, `connector_ignore_face_check = true`, `connector_allow_passive_io = true`.
  - `[accumulator]`: `accumulator_max_input = 5000`, `accumulator_max_output = 5000`, `accumulator_capacity = 2000000`, `accumulator_max_height = 5`, `accumulator_max_width = 3`.
  - `[portable_energy_interface]`: `pei_max_input = 5000`, `pei_max_output = 5000`.
  - `[tesla_coil]`: `tesla_coil_max_input = 10000`, `tesla_coil_charge_rate = 5000`, `tesla_coil_recipe_charge_rate = 2000`, `tesla_coil_capacity = 40000`, `tesla_coil_hurt_energy_required = 1000`, `tesla_coil_hurt_range = 3`, `tesla_coil_hurt_mob = 3`, `tesla_coil_effect_time_mob = 20`, `tesla_coil_hurt_player = 2`, `tesla_coil_effect_time_player = 20`, `tesla_coil_fire_cooldown = 20`.
  - `[liquid_blaze_burner]`: `liquid_blaze_burner_max_liquid_capacity = 1000`, `liquid_blaze_burner_max_heat_capacity = 10000`.
  - `[misc]`: `diamond_grit_sandpaper_uses = 1024`, `barbed_wire_damage = 2.0`, `amulet_effect_enabled = true`, `electrum_amulet_charge_rate = 2`, `capacitor_capacity = 5000`, `capacitor_charge_rate = 500`.
  - `[compatibility]`: `docking_connector_capacity = 80000`.

## Resources, machines and logistics

### Status effects (`1` `effect` row)

| Name | ID | Notes |
| --- | --- | --- |
| Shocked | `createaddition:shocking` | — |

### Fluid and special blocks (`3` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Bioethanol | `createaddition:bioethanol` | hardness 100; recipe create:mixing×1 [createaddition:mixing/bioethanol] |
| Blaze Burner with Straw | `createaddition:liquid_blaze_burner` | hardness 3 |
| Seed Oil | `createaddition:seed_oil` | hardness 100; recipe create:compacting×1 [createaddition:compacting/seed_oil] |

### Items, machines, wires, rods, and biofuels (`48` `item` rows)

The `15` empty-obtain items are: `createaddition:bioethanol_bucket`, `createaddition:brass_rod`, `createaddition:copper_rod`, `createaddition:copper_wire`, `createaddition:diamond_grit`, `createaddition:electrum_block`, `createaddition:electrum_ingot`, `createaddition:electrum_nugget`, `createaddition:electrum_rod`, `createaddition:electrum_sheet`, `createaddition:gold_rod`, `createaddition:gold_wire`, `createaddition:iron_rod`, `createaddition:seed_oil_bucket`, `createaddition:zinc_sheet`.

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Alternator | `createaddition:alternator` | recipe create:mechanical_crafting×1 [createaddition:mechanical_crafting/alternator]; mined createaddition:alternator |
| Barbed Wire | `createaddition:barbed_wire` | recipe crafting_shaped×1 [createaddition:crafting/barbed_wire]; mined createaddition:barbed_wire |
| Bucket of Biofuel | `createaddition:bioethanol_bucket` | used in 1: industrialforegoingextra:shaped/big_dissolution_chamber |
| Biomass | `createaddition:biomass` | recipe create:mixing×8 [createaddition:mixing/biomass_from_crops (+7)] |
| Biomass Pellet | `createaddition:biomass_pellet` | recipe crafting_shapeless×1, create:compacting×1 [createaddition:compacting/biomass_pellet (+1)] |
| Biomass Pallet | `createaddition:biomass_pellet_block` | recipe crafting_shaped×1 [createaddition:crafting/biomass_pallet_block]; mined createaddition:biomass_pellet_block |
| Brass Rod | `createaddition:brass_rod` | used in 1: hephaestus:smeltery/melting/alltheores_compat/metal/brass/rod |
| Cake Base | `createaddition:cake_base` | recipe create:compacting×1 [createaddition:compacting/cake_base] |
| Baked Cake Base | `createaddition:cake_base_baked` | recipe smoking×1 [createaddition:smoking/cake_base_baked] |
| Capacitor | `createaddition:capacitor` | recipe crafting_shaped×2 [createaddition:crafting/capacitor_1 (+1)] |
| Chocolate Cake | `createaddition:chocolate_cake` | recipe create:filling×1 [createaddition:filling/chocolate_cake] |
| Small Connector | `createaddition:connector` | recipe crafting_shapeless×1 [createaddition:crafting/connector]; mined createaddition:connector |
| Copper Rod | `createaddition:copper_rod` | used in 19: ars_unification:crush/modern_industrialization/materials/copper/macerator/rod, ars_unification:press/modern_industr... |
| Copper Spool | `createaddition:copper_spool` | recipe crafting_shaped×1 [createaddition:crafting/copper_spool] |
| Copper Wire | `createaddition:copper_wire` | used in 47: createaddition:crafting/copper_spool, reinhardtshbm:arc_welder/wire_dense_copper (+45) |
| Creative Generator | `createaddition:creative_energy` | mined createaddition:creative_energy |
| Diamond Grit | `createaddition:diamond_grit` | used in 35: alltheores:processing/diamond/from_dust, appflux:16m_core (+33) |
| Diamond Grit Sand Paper | `createaddition:diamond_grit_sandpaper` | durability 1024; recipe crafting_shapeless×1 [createaddition:crafting/diamond_grit_sandpaper] |
| Digital Adapter | `createaddition:digital_adapter` | mined createaddition:digital_adapter |
| Electric Motor | `createaddition:electric_motor` | recipe create:mechanical_crafting×1, reinhardtshbm:assembly_machine×1 [createaddition:mechanical_crafting/electric_motor (+1)];... |
| Electric Pump | `createaddition:electric_pump` | recipe create:mechanical_crafting×1 [createaddition:mechanical_crafting/electric_pump]; mined createaddition:electric_pump |
| Pale Gold Amulet | `createaddition:electrum_amulet` | recipe crafting_shaped×1 [createaddition:crafting/electrum_amulet] |
| Electrum Block | `createaddition:electrum_block` | used in 10: createaddition:crafting/electrum_ingot_from_electrum_block, createmetalwork:bigcannons/melting/electrum_block_from_... |
| Electrum Ingot | `createaddition:electrum_ingot` | used in 79: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+77) |
| Electrum Nugget | `createaddition:electrum_nugget` | used in 10: ae2:matter_cannon/nuggets/electrum, ars_unification:crush/modern_industrialization/materials/electrum/macerator/nug... |
| Electrum Rod | `createaddition:electrum_rod` | used in 1: hephaestus:smeltery/melting/alltheores_compat/metal/electrum/rod |
| Electrum Sheet | `createaddition:electrum_sheet` | used in 24: ars_unification:crush/modern_industrialization/materials/electrum/macerator/plate, createaddition:rolling/electrum_... |
| Electrum Spool | `createaddition:electrum_spool` | recipe crafting_shaped×1 [createaddition:crafting/electrum_spool] |
| Electrum Wire | `createaddition:electrum_wire` | recipe createaddition:charging×1, createaddition:rolling×1, createdieselgenerators:wire_cutting×1 [createaddition:charging/elec... |
| Copper Spool with Festive Lights | `createaddition:festive_spool` | recipe crafting_shapeless×1 [createaddition:crafting/festive_spool] |
| Gold Rod | `createaddition:gold_rod` | used in 13: ars_unification:crush/modern_industrialization/materials/gold/macerator/rod, ars_unification:press/modern_industria... |
| Gold Spool | `createaddition:gold_spool` | recipe crafting_shaped×1 [createaddition:crafting/gold_spool] |
| Gold Wire | `createaddition:gold_wire` | used in 33: createaddition:charging/electrify_gold_wire, createaddition:crafting/gold_spool (+31) |
| Honey Cake | `createaddition:honey_cake` | recipe create:filling×1 [createaddition:filling/honey_cake] |
| Iron Rod | `createaddition:iron_rod` | used in 12: ars_unification:crush/modern_industrialization/materials/iron/macerator/rod, ars_unification:press/modern_industria... |
| Iron Wire | `createaddition:iron_wire` | recipe createaddition:rolling×1, createdieselgenerators:wire_cutting×1 [createaddition:rolling/iron_plate (+1)] |
| Large Connector | `createaddition:large_connector` | recipe crafting_shapeless×1 [createaddition:crafting/large_connector]; mined createaddition:large_connector |
| Accumulator | `createaddition:modular_accumulator` | recipe crafting_shaped×1 [createaddition:crafting/modular_accumulator]; mined createaddition:modular_accumulator |
| Portable Energy Interface | `createaddition:portable_energy_interface` | recipe crafting_shapeless×1 [createaddition:crafting/portable_energy_interface]; mined createaddition:portable_energy_interface |
| Redstone Relay | `createaddition:redstone_relay` | recipe crafting_shaped×1 [createaddition:crafting/redstone_relay]; mined createaddition:redstone_relay |
| Rolling Mill | `createaddition:rolling_mill` | recipe crafting_shaped×1 [createaddition:crafting/rolling_mill]; mined createaddition:rolling_mill |
| Bucket of Seed Oil | `createaddition:seed_oil_bucket` | used in 1: industrialforegoingextra:shaped/big_dissolution_chamber |
| Servo Motor | `createaddition:servo_motor` | recipe crafting_shapeless×1 [createaddition:crafting/servo_motor]; mined createaddition:servo_motor |
| Small Connector With Light | `createaddition:small_light_connector` | recipe crafting_shapeless×1 [createaddition:crafting/small_light_connector]; mined createaddition:small_light_connector |
| Empty Spool | `createaddition:spool` | recipe crafting_shaped×1 [createaddition:crafting/spool] |
| Straw | `createaddition:straw` | recipe createaddition:rolling×2 [create:rolling/bamboo (+1)]; mined createaddition:liquid_blaze_burner |
| Tesla Coil | `createaddition:tesla_coil` | recipe create:mechanical_crafting×1 [createaddition:mechanical_crafting/tesla_coil]; mined createaddition:tesla_coil |
| Zinc Sheet | `createaddition:zinc_sheet` | used in 84: alchemistry:dissolver/plates/zinc, createaddition:crafting/capacitor_1 (+82) |

### Potato projectile types (`2` `potato-projectile` rows)

| Name | ID | Notes |
| --- | --- | --- |
| — | `createaddition:chocolate_cake` | registry create:potato_projectile/type |
| — | `createaddition:honey_cake` | registry create:potato_projectile/type |

## Technical behaviour

- **Commands (`WireGraphCommand.java`, permission level `2`):**
  - `/cca_wires stats` — describes the current dimension's wire graph.
  - `/cca_wires verify` — checks all wire nodes against the world.
  - `/cca_wires rebuild` — rebuilds the wire graph.
- **Doc drift (`docs/mods/content.md:26`):** Lists `createaddition-1.7.1.jar`; the pack installs `1.7.2`.
- **Non-synced common config:** `createaddition-common.toml` is not synced between server and clients; keep any pack overrides identical on both sides.
- `createaddition:liquid_blaze_burner` has no recipe in the TSV (formed in-world with a straw on a Blaze Burner; drops `createaddition:straw` when mined).

## Integrations

- **Required:** [Create](create.md) (`[6.0.7,6.1.0)`).
- **Optional:** `jei`, `computercraft`, `simulated` (`AFTER`).
- **Bundled:** `sable-companion-common-1.21.1-1.6.0.jar`.

## Evidence

- `pack/mods/createaddition.pw.toml` (`createaddition-1.7.2.jar`, sha1 `8e7158d3144b1ee97e58092fe006675b0e09f6d8`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `createaddition.mixins.json`, and decompiled `WireGraphCommand.java` + mixin headers.
- Runtime config: `createaddition-common.toml`.
- Runtime inventory: `docs/mods/reference/data/createaddition.tsv` (`1` effect, `3` blocks, `2` `potato-projectile`, `48` items / `15` empty-obtain).
