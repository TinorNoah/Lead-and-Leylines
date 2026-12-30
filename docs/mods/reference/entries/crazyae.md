+++
path = "mods/crazyae.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Crazy AE

CrazyAE (`crazyae`, `CrazyAE-1.21.1-1.0.jar`, `both` sides, MIT, author `Beecube31`) adds endgame [applied-energistics-2](applied-energistics-2.md) scaling blocks, cells, and QoL tools: crafting storage (`1MB`–`128GB` + creative), crafting co-processors (`4x`–`4194304x` + creative), the single-block ME Quantum CPU, Improved Molecular Assemblers, ME Solar Panels (`basic`–`quantum`), massive Energy Cells (`improved`–`quantum`), `1MB`–`128GB` item/fluid/portable cells and components, Patterns/Perfect Interfaces, ME Trash Cans, Throughput Monitors, and upgrade cards. It registers **117** runtime items (`0` empty-obtain rows in TSV; 2 creative blocks have loot tables only).

Required dependencies: `neoforge` `[21.1.169,)`, `minecraft` `[1.21.1,1.22)`, `ae2` `[19.2.0,20)`, `simple_updates_checker` `[1.0,)` (client). Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Common config (`.cache/mod-reference/server-config/crazyae2-common.toml`, all defaults):**
  - `[main]`: `disableUpdateChecking = false`.
  - `[cells]`: `maxItemCellTypes = 63`, `maxFluidCellTypes = 18`.
  - `[solars]` (day / night AE/t, internal buffer): Basic `128`/`64` (`100k`), Improved `512`/`256` (`400k`), Advanced `6144`/`3072` (`16M`), Perfect `32768`/`16384` (`64M`), Quantum `524288`/`262144` (`256M`).
  - `[energycells]`: Improved `16,777,216` AE, Advanced `134,217,728` AE, Perfect `805,306,368` AE, Quantum `17,179,869,184` AE.
  - `[trashcans]`: `trashcanBaseOperations = 32` (items or buckets/t; `×4` per `stacks_card`).
  - `[quantumCpu]`: `batchToPatternProviders = true`, `maxBatchPerProvider = 65536`, `maxDropItemsOnBreak = 1000` (excess items and non-item resources that ME cannot accept when breaking a running Quantum CPU are **deliberately discarded**).
- **Machines config (`.cache/mod-reference/server-config/crazyae2-machines-config.toml`, all defaults):** `improvedMolecularAssemblerMaxQueueSize = 256`; crafts/tick = `8`, `16`, `32`, `64`, `96`, `128` for `0`–`5` upgrades.
- **Upstream typo:** `crazyae:item_cell_32gb` displays as `3GB  ME Storage Cell` (and several names carry double spaces).
- **In-game guide:** Ships 56 AE2 GuideME pages under `assets/crazyae/ae2guide/`.

## Technical behaviour

- **Mixins (`mixins.crazyae.json`):** `10` common + `2` client (`0` server):
  - Common crafting & accessors: `MixinCraftingCPUCluster`, `MixinCraftingBlockEntity`, `MixinCraftingCPUCalculator`, `MixinCraftingService`, `MixinCraftingCpuLogic`, `AccessorExecutingCraftingJob`, `AccessorCraftingCpuLogic`, `AccessorTaskProgress`, `AccessorElapsedTimeTracker`.
  - Common parts: `parts.MixinAEBasePart` (targets `IOBusPart`).
  - Client: `models.MixinBuiltInModelsHooks` (`BuiltInModelHooks`), `client.MixinIconButton` (`IconButton`).
- **Unregistered mixin in jar:** `parts.MixinTickManagerService` exists in source/jar but is **not listed** in `mixins.crazyae.json`.
- **Access Transformer:** Ships `META-INF/accesstransformer.cfg`.
- **Lang:** 303 keys (`79` tooltip/description/message/advancement keys).

## Items and gear

### Machines and interfaces

| Name | ID | Notes |
| --- | --- | --- |
| ME Quantum CPU | `crazyae:quantum_cpu` | Single-block quantum crafting CPU (`batchToPatternProviders = true`, `maxBatchPerProvider = 65536`, `maxDropItemsOnBreak = 1000`). |
| Improved Molecular Assembler | `crazyae:improved_mac` | Improved Molecular Assembler: `256`-job queue, `8`/`16`/`32`/`64`/`96`/`128` crafts/tick for `0`–`5` upgrades. |
| ME Crafting Units Combiner | `crazyae:crafting_units_combiner` | Combines/crafts high-tier crafting units. |
| Improved Condenser | `crazyae:improved_condenser` | Upgraded Matter Condenser. |
| Improved Wooden Crank | `crazyae:improved_crank` | Upgraded Wooden Crank. |
| ME Improved Crystal Charger | `crazyae:improved_crystal_charger` | Upgraded ME Crystal Charger. |
| ME Improved Drive | `crazyae:improved_drive` | Upgraded ME Drive. |
| ME Improved IO Port | `crazyae:improved_io_port` | Upgraded ME IO Port. |
| ME Improved Import Bus | `crazyae:improved_import_bus` | Upgraded ME Import Bus. |
| ME Improved Export Bus | `crazyae:improved_export_bus` | Upgraded ME Export Bus. |
| ME Patterns Interface | `crazyae:patterns_interface` | ME Patterns Interface block (also converts to cable part). |
| ME Patterns Interface | `crazyae:cable_patterns_interface` | Cable-part form of `crazyae:patterns_interface`. |
| ME Perfect Interface | `crazyae:perfect_interface` | ME Perfect Interface block (also converts to cable part). |
| ME Perfect Interface | `crazyae:cable_perfect_interface` | Cable-part form of `crazyae:perfect_interface`. |
| Item Trash Can | `crazyae:trashcan_items` | ME Item Trash Can (`trashcanBaseOperations = 32` items/t, `×4` per stacks card). |
| Fluid Trash Can | `crazyae:trashcan_fluids` | ME Fluid Trash Can (`trashcanBaseOperations = 32` buckets/t, `×4` per stacks card). |
| ME Throughput Storage Monitor | `crazyae:throughput_storage_monitor` | ME Throughput Storage Monitor part. |
| ME Throughput Conversion Monitor | `crazyae:throughput_conversion_monitor` | ME Throughput Conversion Monitor part. |

### Cards, tools, and materials

| Name | ID | Notes |
| --- | --- | --- |
| Improved Speed Card | `crazyae:improved_speed_card` | Improved Speed Card upgrade. |
| Advanced Speed Card | `crazyae:advanced_speed_card` | Advanced Speed Card upgrade. |
| Stacks Card | `crazyae:stacks_card` | Stacks Card upgrade (`×4` trashcan throughput per card). |
| Gui Colorizer | `crazyae:colorizer` | GUI Colorizer tool. |
| Fluixilized Crystal | `crazyae:fluixilized_crystal` | Primary CrazyAE crafting crystal. |
| Fluixilized Block | `crazyae:fluixilized_block` | Compact block of `fluixilized_crystal`. |
| Quantum Processor | `crazyae:quantum_processor` | Inscriber processor used across crafting accelerators and high-tier components. |

### Solar panels

| Name | ID | Notes |
| --- | --- | --- |
| ME Basic Solar Panel | `crazyae:basic_solar_panel` | `128` / `64` AE/t (day/night), `100,000` AE buffer. |
| ME Improved Solar Panel | `crazyae:improved_solar_panel` | `512` / `256` AE/t (day/night), `400,000` AE buffer. |
| ME Advanced Solar Panel | `crazyae:advanced_solar_panel` | `6,144` / `3,072` AE/t (day/night), `16,000,000` AE buffer. |
| ME Perfect Solar Panel | `crazyae:perfect_solar_panel` | `32,768` / `16,384` AE/t (day/night), `64,000,000` AE buffer. |
| ME Quantum Solar Panel | `crazyae:quantum_solar_panel` | `524,288` / `262,144` AE/t (day/night), `256,000,000` AE buffer. |

### Energy cells

| Name | ID | Notes |
| --- | --- | --- |
| Improved Energy Cell | `crazyae:improved_energy_cell` | `16,777,216` AE capacity. |
| Advanced Energy Cell | `crazyae:advanced_energy_cell` | `134,217,728` AE capacity. |
| Perfect Energy Cell | `crazyae:perfect_energy_cell` | `805,306,368` AE capacity. |
| Quantum Energy Cell | `crazyae:quantum_energy_cell` | `17,179,869,184` AE capacity. |

### Crafting accelerators (12)

| Name | ID | Notes |
| --- | --- | --- |
| 4x Crafting Co-Processing Unit | `crazyae:4x_crafting_accelerator` | `4x` co-processing threads. |
| 16x Crafting Co-Processing Unit | `crazyae:16x_crafting_accelerator` | `16x` co-processing threads. |
| 64x Crafting Co-Processing Unit | `crazyae:64x_crafting_accelerator` | `64x` co-processing threads. |
| 256x Crafting Co-Processing Unit | `crazyae:256x_crafting_accelerator` | `256x` co-processing threads. |
| 1024x Crafting Co-Processing Unit | `crazyae:1024x_crafting_accelerator` | `1024x` co-processing threads. |
| 4096x Crafting Co-Processing Unit | `crazyae:4096x_crafting_accelerator` | `4096x` co-processing threads. |
| 16384x Crafting Co-Processing Unit | `crazyae:16384x_crafting_accelerator` | `16384x` co-processing threads. |
| 65536x Crafting Co-Processing Unit | `crazyae:65536x_crafting_accelerator` | `65536x` co-processing threads. |
| 262144x Crafting Co-Processing Unit | `crazyae:262144x_crafting_accelerator` | `262144x` co-processing threads. |
| 1048576x Crafting Co-Processing Unit | `crazyae:1048576x_crafting_accelerator` | `1048576x` co-processing threads. |
| 4194304x Crafting Co-Processing Unit | `crazyae:4194304x_crafting_accelerator` | `4194304x` co-processing threads. |
| Creative Crafting Co-Processing Unit | `crazyae:creative_crafting_accelerator` | Creative-only (loot table only, **no crafting recipe**). |

### Crafting storage (11)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB Crafting Storage | `crazyae:1mb_crafting_storage` | `1MB` crafting storage block. |
| 4MB Crafting Storage | `crazyae:4mb_crafting_storage` | `4MB` crafting storage block. |
| 16MB Crafting Storage | `crazyae:16mb_crafting_storage` | `16MB` crafting storage block. |
| 64MB Crafting Storage | `crazyae:64mb_crafting_storage` | `64MB` crafting storage block. |
| 256MB Crafting Storage | `crazyae:256mb_crafting_storage` | `256MB` crafting storage block. |
| 1GB Crafting Storage | `crazyae:1gb_crafting_storage` | `1GB` crafting storage block. |
| 2GB Crafting Storage | `crazyae:2gb_crafting_storage` | `2GB` crafting storage block. |
| 8GB Crafting Storage | `crazyae:8gb_crafting_storage` | `8GB` crafting storage block. |
| 32GB Crafting Storage | `crazyae:32gb_crafting_storage` | `32GB` crafting storage block. |
| 128GB Crafting Storage | `crazyae:128gb_crafting_storage` | `128GB` crafting storage block. |
| Creative Crafting Storage | `crazyae:creative_crafting_storage` | Creative-only (loot table only, **no crafting recipe**). |

### Item storage components (10)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB ME Storage Component | `crazyae:storage_cell_component_1mb` | `1MB` storage component. |
| 4MB ME Storage Component | `crazyae:storage_cell_component_4mb` | `4MB` storage component. |
| 16MB ME Storage Component | `crazyae:storage_cell_component_16mb` | `16MB` storage component. |
| 64MB ME Storage Component | `crazyae:storage_cell_component_64mb` | `64MB` storage component. |
| 256MB ME Storage Component | `crazyae:storage_cell_component_256mb` | `256MB` storage component. |
| 1GB ME Storage Component | `crazyae:storage_cell_component_1gb` | `1GB` storage component. |
| 2GB ME Storage Component | `crazyae:storage_cell_component_2gb` | `2GB` storage component. |
| 8GB ME Storage Component | `crazyae:storage_cell_component_8gb` | `8GB` storage component. |
| 32GB ME Storage Component | `crazyae:storage_cell_component_32gb` | `32GB` storage component. |
| 128GB ME Storage Component | `crazyae:storage_cell_component_128gb` | `128GB` storage component. |

### Item storage cells (10)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB ME Storage Cell | `crazyae:item_cell_1mb` | Up to `maxItemCellTypes` (`63`) types. |
| 4MB ME Storage Cell | `crazyae:item_cell_4mb` | Up to `maxItemCellTypes` (`63`) types. |
| 16MB ME Storage Cell | `crazyae:item_cell_16mb` | Up to `maxItemCellTypes` (`63`) types. |
| 64MB ME Storage Cell | `crazyae:item_cell_64mb` | Up to `maxItemCellTypes` (`63`) types. |
| 256MB ME Storage Cell | `crazyae:item_cell_256mb` | Up to `maxItemCellTypes` (`63`) types. |
| 1GB ME Storage Cell | `crazyae:item_cell_1gb` | Up to `maxItemCellTypes` (`63`) types. |
| 2GB ME Storage Cell | `crazyae:item_cell_2gb` | Up to `maxItemCellTypes` (`63`) types. |
| 8GB ME Storage Cell | `crazyae:item_cell_8gb` | Up to `maxItemCellTypes` (`63`) types. |
| 3GB ME Storage Cell | `crazyae:item_cell_32gb` | Up to `maxItemCellTypes` (`63`) types. Upstream lang typo displays `3GB  ME Storage Cell`. |
| 128GB ME Storage Cell | `crazyae:item_cell_128gb` | Up to `maxItemCellTypes` (`63`) types. |

### Portable item cells (10)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB Portable Item Cell | `crazyae:portable_cell_1mb` | Up to `maxItemCellTypes` (`63`) types. |
| 4MB Portable Item Cell | `crazyae:portable_cell_4mb` | Up to `maxItemCellTypes` (`63`) types. |
| 16MB Portable Item Cell | `crazyae:portable_cell_16mb` | Up to `maxItemCellTypes` (`63`) types. |
| 64MB Portable Item Cell | `crazyae:portable_cell_64mb` | Up to `maxItemCellTypes` (`63`) types. |
| 256MB Portable Item Cell | `crazyae:portable_cell_256mb` | Up to `maxItemCellTypes` (`63`) types. |
| 1GB Portable Item Cell | `crazyae:portable_cell_1gb` | Up to `maxItemCellTypes` (`63`) types. |
| 2GB Portable Item Cell | `crazyae:portable_cell_2gb` | Up to `maxItemCellTypes` (`63`) types. |
| 8GB Portable Item Cell | `crazyae:portable_cell_8gb` | Up to `maxItemCellTypes` (`63`) types. |
| 32GB Portable Item Cell | `crazyae:portable_cell_32gb` | Up to `maxItemCellTypes` (`63`) types. |
| 128GB Portable Item Cell | `crazyae:portable_cell_128gb` | Up to `maxItemCellTypes` (`63`) types. |

### Fluid storage components (10)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_1mb` | `1MB` storage component. |
| 4MB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_4mb` | `4MB` storage component. |
| 16MB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_16mb` | `16MB` storage component. |
| 64MB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_64mb` | `64MB` storage component. |
| 256MB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_256mb` | `256MB` storage component. |
| 1GB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_1gb` | `1GB` storage component. |
| 2GB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_2gb` | `2GB` storage component. |
| 8GB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_8gb` | `8GB` storage component. |
| 32GB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_32gb` | `32GB` storage component. |
| 128GB ME Fluid Storage Component | `crazyae:fluid_storage_cell_component_128gb` | `128GB` storage component. |

### Fluid storage cells (10)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB ME Fluid Storage Cell | `crazyae:fluid_cell_1mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 4MB ME Fluid Storage Cell | `crazyae:fluid_cell_4mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 16MB ME Fluid Storage Cell | `crazyae:fluid_cell_16mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 64MB ME Fluid Storage Cell | `crazyae:fluid_cell_64mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 256MB ME Fluid Storage Cell | `crazyae:fluid_cell_256mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 1GB ME Fluid Storage Cell | `crazyae:fluid_cell_1gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 2GB ME Fluid Storage Cell | `crazyae:fluid_cell_2gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 8GB ME Fluid Storage Cell | `crazyae:fluid_cell_8gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 32GB ME Fluid Storage Cell | `crazyae:fluid_cell_32gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 128GB ME Fluid Storage Cell | `crazyae:fluid_cell_128gb` | Up to `maxFluidCellTypes` (`18`) types. |

### Portable fluid cells (10)

| Name | ID | Notes |
| --- | --- | --- |
| 1MB Portable Fluid Cell | `crazyae:fluid_portable_cell_1mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 4MB Portable Fluid Cell | `crazyae:fluid_portable_cell_4mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 16MB Portable Fluid Cell | `crazyae:fluid_portable_cell_16mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 64MB Portable Fluid Cell | `crazyae:fluid_portable_cell_64mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 256MB Portable Fluid Cell | `crazyae:fluid_portable_cell_256mb` | Up to `maxFluidCellTypes` (`18`) types. |
| 1GB Portable Fluid Cell | `crazyae:fluid_portable_cell_1gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 2GB Portable Fluid Cell | `crazyae:fluid_portable_cell_2gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 8GB Portable Fluid Cell | `crazyae:fluid_portable_cell_8gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 32GB Portable Fluid Cell | `crazyae:fluid_portable_cell_32gb` | Up to `maxFluidCellTypes` (`18`) types. |
| 128GB Portable Fluid Cell | `crazyae:fluid_portable_cell_128gb` | Up to `maxFluidCellTypes` (`18`) types. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [simple-updates-checker](simple-updates-checker.md) (client).

## Needs a runtime test

- Check interaction between CrazyAE's crafting CPU mixins (`MixinCraftingCPUCluster`, `MixinCraftingCpuLogic`, `MixinCraftingService`) and [applied-enhancements](applied-enhancements.md)'s `83` mixins during large autocrafting jobs.
- Verify whether `crazyae:quantum_solar_panel` (`524,288` AE/t) and `4194304x_crafting_accelerator` fit the pack's intended power/crafting balance.

## Evidence

- Jar metadata & data: `CrazyAE-1.21.1-1.0.jar` (`META-INF/neoforge.mods.toml`, `mixins.crazyae.json`, `META-INF/accesstransformer.cfg`).
- Decompiled source: `.cache/mod-reference/src/crazyae/main/dev/beecube31/crazyae2/mixins/` (13 mixin/accessor classes; 12 registered).
- Configs: `.cache/mod-reference/server-config/crazyae2-common.toml`, `.cache/mod-reference/server-config/crazyae2-machines-config.toml`.
- Runtime data: `docs/mods/reference/data/crazyae.tsv` (117 rows).
