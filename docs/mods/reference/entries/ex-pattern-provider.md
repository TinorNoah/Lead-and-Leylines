+++
path = "mods/ex-pattern-provider.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# ExtendedAE

ExtendedAE (`extendedae`, `ExtendedAE-1.21-2.2.44-neoforge.jar`, `both` sides, LGPL-3.0, author `GlodBlock`) is the pack's flagship [applied-energistics-2](applied-energistics-2.md) QoL expansion. It registers **75** runtime items (`2` empty-obtain rows: `entro_budding_hardly`, `package`), adding extended pattern providers/interfaces/drives/buses/terminals, the Assembler Matrix multiblock, Crystal Assembler, Circuit Slicer, ME Canner, Crystal Fixer, Entro crystal line, Wireless Connectors/Hubs, specialized tag/mod/precise/threshold buses, Infinity Cells, and packing tape.

Required dependencies: `neoforge` `[21.1.243,)`, `minecraft` `[1.21.1,)`, `ae2` `[19.2.8,)`, `guideme`, `glodium` `[1.21-2.0-neoforge,)`, `ae2wtlib_api` (bundled via JarJar: `META-INF/jarjar/ae2wtlib_api-19.5.1.jar`). Optional: `ae2wtlib` `[19.2.0,)`.

## In this pack

- **Quests (`pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:634-644`):** Dedicated quests for `extendedae:crystal_assembler`, `extendedae:circuit_cutter`, and `extendedae:ex_pattern_provider`.
- **Orphan loot override:** `pack/global_packs/required_data/lead-leylines-orphan-loot/data/extendedae/loot_table/blocks/ex_emc_interface.json` empties the ProjectE soft-dependency loot table.
- **Pack patch ([leylines-patches](leylines-patches.md)):** `ExtendedAeMatrixShapeUpdateMixin` targets `TileAssemblerMatrixBase.updateSubType` and ORs flag `16` (`UPDATE_KNOWN_SHAPE`) into `Level.setBlock` to skip redundant shape updates when forming/updating Assembler Matrix blocks.
- **Common config (`.cache/mod-reference/server-config/extendedae-common.toml`, all defaults):**
  - `[device]`: `extended_io_bus_multiplier = 8`, `wireless_connector_max_range = 1000.0`, `wireless_connector_power_multiplier = 1.0`, `oversize_interface_multiplier = 16`, `custom_oversize_interface_multiplier = ["appbot:mana 2", "appflux:flux 4"]`, `enable_crystal_assembler_inscribe_processors = true`, `assembler_matrix_max_size = 6`.
  - `[item]`: `infinity_cell_energy_cost = 8.0` AE/t, `pattern_modifier_multipliers = [2, 3, 5, 7]`, `me_packing_tape_whitelist` (12 AE2/ExtendedAE devices).
  - `[client]`: `disable_inscriber_item_render = false`. `[misc]`: `debug_mode = false`.
- **Empty TSV obtain rows (2):**
  - `extendedae:entro_budding_hardly` — in-world decay stage of Entro budding Fluix (repaired upward by `crystal_fixer`).
  - `extendedae:package` — created in-world when packing a whitelisted device with `extendedae:me_packing_tape`.
- **In-game guide:** Ships 230 AE2 GuideME pages under `assets/extendedae/ae2guide/`.

## Technical behaviour

- **Mixins (`mixins.extendedae.json`):** `6` common + `6` client (`0` server):
  - `MixinAEBasePart` (common) — redirects `loadFromNBT` to skip when `BYPASS_EXTENDEDAE` tag is present, and `@Overwrite`s `addToWorld()` to swallow `IllegalStateException`.
  - `MixinAbstractLevelEmitterPart` (common) — swaps redstone dust particles for purple particles on `PartThresholdLevelEmitter`.
  - `MixinEnderSavedData` (common) — returns `EnderSavedData.CLIENT` for GuideME `GuidebookLevel` scenes so Functional Storage does not crash in guide previews.
  - `MixinAECraftingPattern`, `MixinAppEngInternalInventory`, `MixinPatternAccessTermMenu` (common) — pattern/inventory/terminal hooks.
  - `MixinAbstractContainerScreen`, `MixinClearPatternAccessTerminalPacket`, `MixinNetworkStatusScreen`, `MixinPatternAccessTerminalPacket`, `MixinRenderBlockOutlineHook`, `MixinScreen` (client) — GUI/packet/outline rendering hooks.
- **Bundled library:** `META-INF/jarjar/ae2wtlib_api-19.5.1.jar` (`32` decompiled source files; standalone `ae2wtlib` `19.6.1` is also installed).
- **Tags:** `data/curios/tags/item/curio.json` (`extendedae:wireless_ex_pat`); `data/ae2/tags/block/growth_acceleratable.json` (all 4 `entro_budding_*` stages); `c:` tags for entro/silicon.
- **Lang:** 264 keys (`52` tooltip/description/message/advancement keys).

## Items and gear

### Assembler Matrix multiblock (6)

| Name | ID | Notes |
| --- | --- | --- |
| Assembler Matrix Frame | `extendedae:assembler_matrix_frame` | Multiblock frame; max cube size `assembler_matrix_max_size` (`6`). |
| Assembler Matrix Wall | `extendedae:assembler_matrix_wall` | Assembler Matrix multiblock component (patched by `ExtendedAeMatrixShapeUpdateMixin`). |
| Assembler Matrix Glass | `extendedae:assembler_matrix_glass` | Assembler Matrix multiblock component (patched by `ExtendedAeMatrixShapeUpdateMixin`). |
| Assembler Matrix Pattern Core | `extendedae:assembler_matrix_pattern` | Assembler Matrix multiblock component (patched by `ExtendedAeMatrixShapeUpdateMixin`). |
| Assembler Matrix Craft Core | `extendedae:assembler_matrix_crafter` | Assembler Matrix multiblock component (patched by `ExtendedAeMatrixShapeUpdateMixin`). |
| Assembler Matrix Speed Core | `extendedae:assembler_matrix_speed` | Assembler Matrix multiblock component (patched by `ExtendedAeMatrixShapeUpdateMixin`). |

### Processing and crafting machines (8)

| Name | ID | Notes |
| --- | --- | --- |
| Crystal Assembler | `extendedae:crystal_assembler` | Quest item (`tech_applied_energistics.snbt:634`). Also handles processor inscriber recipes (`enable_crystal_assembler_inscribe_processors = true`). |
| Circuit Slicer | `extendedae:circuit_cutter` | Quest item (`tech_applied_energistics.snbt:639`). Cuts blocks into printed circuits / reverses easter-egg dolls. |
| ME Canner | `extendedae:caner` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/caner]; mined extendedae:caner |
| Crystal Fixer | `extendedae:crystal_fixer` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/crystal_fixer]; mined extended… |
| Extended Charger | `extendedae:ex_charger` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/ex_charger]; mined extendedae:… |
| Extended Inscriber | `extendedae:ex_inscriber` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/ex_inscriber]; mined extendeda… |
| Extended Molecular Assembler | `extendedae:ex_molecular_assembler` | recipe extendedae:crystal_assembler×1, molecularmanipulator:matter_fabrication×1 [extended… |
| Extended Machine Frame | `extendedae:machine_frame` | recipe crafting_shaped×2, molecularmanipulator:matter_fabrication×1 [extendedae:machine_fr… |

### Extended ME devices and interfaces (12)

| Name | ID | Notes |
| --- | --- | --- |
| ME Extended Pattern Provider | `extendedae:ex_pattern_provider` | Quest item (`tech_applied_energistics.snbt:644`). 36-slot extended pattern provider; converts with `ex_pattern_provider_part`. |
| ME Extended Pattern Provider | `extendedae:ex_pattern_provider_part` | recipe crafting_shapeless×1 [extendedae:ex_pattern_provider_part] |
| ME Extended Interface | `extendedae:ex_interface` | recipe crafting_shapeless×1, extendedae:crystal_assembler×1 [extendedae:assembler/ex_inter… |
| ME Extended Interface | `extendedae:ex_interface_part` | recipe crafting_shapeless×1 [extendedae:ex_interface_part] |
| ME Oversize Interface | `extendedae:oversize_interface` | Multiplies slot capacity by `oversize_interface_multiplier` (`16`, custom: `appbot:mana 2`, `appflux:flux 4`). |
| ME Oversize Interface | `extendedae:oversize_interface_part` | recipe crafting_shapeless×1 [extendedae:oversize_interface_part] |
| ME Vacuum Interface | `extendedae:vacuum_interface` | recipe extendedae:crystal_assembler×1 [extendedae:vacuum_interface]; mined extendedae:vacu… |
| ME Extended Drive | `extendedae:ex_drive` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/ex_drive]; mined extendedae:ex… |
| ME Extended IO Port | `extendedae:ex_io_port` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/ex_io_port]; mined extendedae:… |
| ME Ingredient Buffer | `extendedae:ingredient_buffer` | recipe crafting_shaped×1 [extendedae:ingredient_buffer]; mined extendedae:ingredient_buffe… |
| ME Extended Pattern Access Terminal | `extendedae:ex_pattern_access_part` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/ex_pattern_access_terminal] |
| Wireless Extended Pattern Access Terminal | `extendedae:wireless_ex_pat` | Curio-tagged (`data/curios/tags/item/curio.json`) wireless extended pattern access terminal. |

### Buses, planes, emitters, and wireless (14)

| Name | ID | Notes |
| --- | --- | --- |
| ME Extended Import Bus | `extendedae:ex_import_bus_part` | Speed multiplied by `extended_io_bus_multiplier` (`8`). |
| ME Extended Export Bus | `extendedae:ex_export_bus_part` | Speed multiplied by `extended_io_bus_multiplier` (`8`). |
| ME Tag Export Bus | `extendedae:tag_export_bus` | recipe crafting_shaped×1 [extendedae:tag_export_bus] |
| ME Tag Storage Bus | `extendedae:tag_storage_bus` | recipe crafting_shaped×1 [extendedae:tag_storage_bus] |
| ME Mod Export Bus | `extendedae:mod_export_bus` | recipe crafting_shaped×1 [extendedae:mod_export_bus] |
| ME Mod Storage Bus | `extendedae:mod_storage_bus` | recipe crafting_shaped×1 [extendedae:mod_storage_bus] |
| ME Precise Export Bus | `extendedae:precise_export_bus` | recipe crafting_shaped×1 [extendedae:precise_export_bus] |
| ME Precise Storage Bus | `extendedae:precise_storage_bus` | recipe crafting_shaped×1 [extendedae:precise_storage_bus] |
| ME Threshold Export Bus | `extendedae:threshold_export_bus` | recipe crafting_shaped×1 [extendedae:threshold_export_bus] |
| ME Threshold Level Emitter | `extendedae:threshold_level_emitter` | recipe crafting_shaped×1 [extendedae:threshold_level_emitter] |
| ME Active Formation Plane | `extendedae:active_formation_plane` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/active_formation_plane] |
| ME Smart Annihilation Plane | `extendedae:smart_annihilation_plane` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/smart_annihilation_plane] |
| ME Wireless Connector | `extendedae:wireless_connect` | Max range `wireless_connector_max_range` (`1000.0`), power multiplier `1.0`. |
| ME Wireless Hub | `extendedae:wireless_hub` | Multi-connection hub for `wireless_connect`. |

### Upgrades, tools, and special cells (12)

| Name | ID | Notes |
| --- | --- | --- |
| Pattern Provider Upgrade | `extendedae:pattern_provider_upgrade` | recipe crafting_shapeless×1 [extendedae:ex_pattern_provider_upgrade] |
| Interface Upgrade | `extendedae:interface_upgrade` | recipe crafting_shapeless×1 [extendedae:ex_interface_upgrade] |
| Drive Upgrade | `extendedae:drive_upgrade` | recipe crafting_shapeless×1 [extendedae:ex_drive_upgrade] |
| Import/Export Bus Upgrade | `extendedae:io_bus_upgrade` | recipe crafting_shapeless×2 [extendedae:ex_bus_upgrade (+1)] |
| Pattern Access Terminal Upgrade | `extendedae:pattern_terminal_upgrade` | recipe crafting_shapeless×1 [extendedae:ex_pattern_access_terminal_upgrade] |
| Wireless Connector Upgrade | `extendedae:wireless_connector_upgrade` | recipe crafting_shapeless×1 [extendedae:wireless_hub_upgrade] |
| ME Wireless Setup Kit | `extendedae:wireless_tool` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/wireless_kit] |
| Pattern Modifier | `extendedae:pattern_modifier` | Applies multipliers `[2, 3, 5, 7]` to encoded patterns. |
| Config Modifier | `extendedae:config_modifier` | recipe crafting_shaped×1 [extendedae:config_modifier] |
| ME Packing Tape | `extendedae:me_packing_tape` | Durability `64`; packs 12 whitelisted AE2/ExtendedAE devices into `extendedae:package`. |
| Packaged Device | `extendedae:package` | **Empty TSV obtain:** created in-world by right-clicking a whitelisted AE2/ExtendedAE device with `extendedae:me_packing_tape`. |
| ME Void Cell | `extendedae:void_cell` | recipe crafting_shaped×1 [extendedae:void_cell] |

### Infinity cells (2)

| Name | ID | Notes |
| --- | --- | --- |
| ME Infinity Water Cell | `extendedae:infinity_water_cell` | Idle drain `infinity_cell_energy_cost` (`8.0` AE/t). Also tagged in `#appliedenhancements:infinite_storage_cells`. |
| ME Infinity Cobblestone Cell | `extendedae:infinity_cobblestone_cell` | Idle drain `infinity_cell_energy_cost` (`8.0` AE/t). Also tagged in `#appliedenhancements:infinite_storage_cells`. |

### Entro crystal line and materials (19)

| Name | ID | Notes |
| --- | --- | --- |
| Entro Seed | `extendedae:entro_seed` | recipe crafting_shapeless×1 [extendedae:entro_seed] |
| Budding Fully Entroized Fluix | `extendedae:entro_budding_fully` | Entro budding Fluix stage (`#ae2:growth_acceleratable`). |
| Budding Mostly Entroized Fluix | `extendedae:entro_budding_mostly` | Entro budding Fluix stage (`#ae2:growth_acceleratable`). |
| Budding Half Entroized Fluix | `extendedae:entro_budding_half` | Entro budding Fluix stage (`#ae2:growth_acceleratable`). |
| Budding Hardly Entroized Fluix | `extendedae:entro_budding_hardly` | **Empty TSV obtain:** in-world decay stage of Entro budding Fluix (no direct recipe or drop); repaired via `crystal_fixer` (`extendedae:fixer/entro_hardly`). |
| Small Entro Bud | `extendedae:entro_cluster_small` | Entro bud/cluster stage mined for shards/crystals. |
| Medium Entro Bud | `extendedae:entro_cluster_medium` | Entro bud/cluster stage mined for shards/crystals. |
| Large Entro Bud | `extendedae:entro_cluster_large` | Entro bud/cluster stage mined for shards/crystals. |
| Entro Cluster | `extendedae:entro_cluster` | Entro bud/cluster stage mined for shards/crystals. |
| Entro Shard | `extendedae:entro_shard` | mined extendedae:entro_cluster_large, extendedae:entro_cluster_medium (+1) |
| Entro Crystal | `extendedae:entro_crystal` | recipe advanced_ae:reaction×1, ae2:transform×1, crafting_shaped×1, crafting_shapeless×2 (+… |
| Entro Dust | `extendedae:entro_dust` | recipe ae2:inscriber×1, ars_nouveau:crush×2, mekanism:crushing×2, molecularmanipulator:mat… |
| Entro Infused Ingot | `extendedae:entro_ingot` | recipe advanced_ae:reaction×1, ae2:transform×1, extendedae:crystal_assembler×1, mekanism_u… |
| Entro Block | `extendedae:entro_block` | recipe crafting_shaped×1 [extendedae:entro_block]; mined extendedae:entro_block |
| Quartz Blend | `extendedae:quartz_blend` | recipe crafting_shapeless×2 [extendedae:quartz_blend (+1)] |
| Block of Silicon | `extendedae:silicon_block` | recipe crafting_shaped×1 [extendedae:silicon_block]; mined extendedae:silicon_block |
| Inscriber Concurrent Press | `extendedae:concurrent_processor_press` | recipe extendedae:crystal_assembler×1 [extendedae:assembler/concurrent_press] |
| Printed Concurrent Circuit | `extendedae:concurrent_processor_print` | recipe ae2:inscriber×2, ars_unification:press×1, extendedae:circuit_cutter×1, mekanism_uti… |
| Concurrent Processor | `extendedae:concurrent_processor` | recipe ae2:inscriber×1, extendedae:crystal_assembler×1, mekanism_utilities:small_digital_a… |

### Easter eggs (2)

| Name | ID | Notes |
| --- | --- | --- |
| Fishbig | `extendedae:fishbig` | Decorative easter egg; reversible in `circuit_cutter` (`cutter/fishbig_destroy`). |
| MDDyue | `extendedae:mddyue` | Decorative easter egg; reversible in `circuit_cutter` (`cutter/mddyue_destroy`). |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [guideme](guideme.md), [glodium](glodium.md).
- **Pack patch:** [leylines-patches](leylines-patches.md) (`ExtendedAeMatrixShapeUpdateMixin`).
- **Ecosystem links:** [applied-energistics-2-wireless-terminals](applied-energistics-2-wireless-terminals.md), [applied-flux](applied-flux.md) (`appflux:flux 4` oversize multiplier), [applied-enhancements](applied-enhancements.md), [applied-industrialization](applied-industrialization.md), [applied-create](applied-create.md), [curios](curios.md), [omnisequence-transfinite](omnisequence-transfinite.md) (uses Assembler Matrix cores/frames in fabrication & research recipes).

## Needs a runtime test

- Verify Assembler Matrix formation with `ExtendedAeMatrixShapeUpdateMixin` active (`flags | 16`).
- Note `extendedae` bundles `ae2wtlib_api-19.5.1` while standalone `ae2wtlib-19.6.1` requires `[19.6.1]` (loaded version should be `19.6.1`).

## Evidence

- Jar metadata & data: `ExtendedAE-1.21-2.2.44-neoforge.jar` (`META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `mixins.extendedae.json`, `data/curios/tags/item/curio.json`, `data/ae2/tags/block/growth_acceleratable.json`).
- Decompiled source: `.cache/mod-reference/src/ex-pattern-provider/main/com/glodblock/github/extendedae/mixins/` and `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/ExtendedAeMatrixShapeUpdateMixin.java`.
- Pack files: `pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:634-644`, `pack/global_packs/required_data/lead-leylines-orphan-loot/data/extendedae/loot_table/blocks/ex_emc_interface.json`.
- Config: `.cache/mod-reference/server-config/extendedae-common.toml`.
- Runtime data: `docs/mods/reference/data/ex-pattern-provider.tsv` (75 rows).
