+++
path = "mods/mega-cells.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# MEGA Cells

MEGA Cells (`megacells`, `megacells-4.11.0.jar`, `both` sides, LGPLv3.0, author `90`) expands [applied-energistics-2](applied-energistics-2.md) storage and crafting into megabyte tiers (`1M`–`256M`), adding item, fluid, chemical, Ars Nouveau source, Industrial Foregoing soul, and radioactive chemical cells (plus portable variants), Bulk Item Cells with compression/decompression, MEGA Crafting Units, MEGA Interfaces/Pattern Providers, Superdense Energy Cells, Portable Cell Workbench, and Sky Steel / Sky Bronze / Sky Osmium alloys. It registers **110** runtime items (`22` empty-obtain rows gated on uninstalled optional mods).

Required dependencies: `ae2` `[19.2.15,)`. Bundled JarJar libraries: none.

## In this pack

- **Quest (`pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:675`):** Requests `megacells:item_storage_cell_1m`.
- **Pack overrides:** None under `pack/` (no KubeJS or config overrides).
- **Common config (`.cache/mod-reference/server-config/megacells-common.toml`, default):** `spentNuclearWasteAllowed = false` (MEGA Radioactive Chemical Cell cannot store Spent Nuclear Waste).
- **Empty TSV obtain rows (22):**
  - `11` Experience items (`mega_experience_cell_housing`, `experience_storage_cell_{1m..256m}`, `portable_experience_cell_{1m..256m}`) — recipes gated on `neoforge:mod_loaded` `appex` (not installed).
  - `11` Mana items (`mega_mana_cell_housing`, `mana_storage_cell_{1m..256m}`, `portable_mana_cell_{1m..256m}`) — recipes gated on `neoforge:mod_loaded` `appbot` (not installed).
- **In-game guide:** Ships 21 AE2 GuideME pages under `assets/megacells/ae2guide/`.

## Technical behaviour

- **Mixins (`megacells.mixins.json`):** `6` common + `2` client (`0` server):
  - Common: `AbstractCraftingUnitBlockMixin`, `CellWorkbenchBlockEntityMixin`, `CellWorkbenchMenuMixin`, `CraftingBlockItemMixin`, `ItemEntityMixin`, `ItemMenuHostMixin`.
  - Client: `client.BuiltInModelHooksMixin`, `client.CellWorkbenchScreenMixin`.
- **Compression data map:** Ships `data/megacells/data_maps/item/compression_overrides.json` defining Bulk Item Cell compression overrides (including `#c:seeds` → `NONE` and conditional `#mysticalagriculture:essences` → `NONE`).
- **Lang:** 134 keys (`21` tooltip/description/message/advancement keys).

## Items and gear

### Network blocks, interfaces, and tools (13)

| Name | ID | Notes |
| --- | --- | --- |
| MEGA Interface | `megacells:mega_interface` | recipe crafting_shapeless×2 [megacells:network/mega_interface (+1)]; mined megacells:mega_… |
| MEGA Interface | `megacells:cable_mega_interface` | recipe crafting_shapeless×1 [megacells:network/mega_interface_part] |
| MEGA Pattern Provider | `megacells:mega_pattern_provider` | recipe crafting_shapeless×2 [megacells:network/mega_pattern_provider (+1)]; mined megacell… |
| MEGA Pattern Provider | `megacells:cable_mega_pattern_provider` | recipe crafting_shapeless×1 [megacells:network/mega_pattern_provider_part] |
| MEGA Transmutation Interface | `megacells:mega_emc_interface` | MEGA Transmutation Interface (ProjectE / AppliedE compat). |
| MEGA Transmutation Interface | `megacells:cable_mega_emc_interface` | MEGA Transmutation Interface (ProjectE / AppliedE compat). |
| Superdense Energy Cell | `megacells:mega_energy_cell` | Superdense Energy Cell (also crafts `greater_energy_card`). |
| ME Cell Dock | `megacells:cell_dock` | recipe crafting_shaped×1 [megacells:network/cell_dock] |
| Portable Cell Workbench | `megacells:portable_cell_workbench` | recipe crafting_shaped×1 [megacells:network/portable_cell_workbench] |
| MEGA Decompression Module | `megacells:decompression_module` | Exposes compressed bulk-cell items as craftable variants. |
| Compression Card | `megacells:compression_card` | recipe crafting_shapeless×1 [megacells:crafting/compression_card] |
| Greater Energy Card | `megacells:greater_energy_card` | recipe crafting_shapeless×2 [megacells:crafting/greater_energy_card (+1)] |
| MEGA Bulk Item Storage Cell | `megacells:bulk_item_cell` | Single-type bulk item cell supporting compression via `compression_card` / `compression_overrides.json`. |

### MEGA crafting units (8)

| Name | ID | Notes |
| --- | --- | --- |
| MEGA Crafting Unit | `megacells:mega_crafting_unit` | recipe crafting_shaped×1 [megacells:crafting/mega_crafting_unit]; mined megacells:mega_cra… |
| MEGA Crafting Co-Processing Unit | `megacells:mega_crafting_accelerator` | recipe crafting_shapeless×1 [megacells:crafting/mega_crafting_accelerator]; mined megacell… |
| MEGA Crafting Monitor | `megacells:mega_crafting_monitor` | recipe crafting_shapeless×1 [megacells:crafting/mega_crafting_monitor]; mined megacells:me… |
| 1M MEGA Crafting Storage | `megacells:1m_crafting_storage` | recipe crafting_shapeless×1 [megacells:crafting/1m_crafting_storage]; mined megacells:1m_c… |
| 4M MEGA Crafting Storage | `megacells:4m_crafting_storage` | recipe crafting_shapeless×1 [megacells:crafting/4m_crafting_storage]; mined megacells:4m_c… |
| 16M MEGA Crafting Storage | `megacells:16m_crafting_storage` | recipe crafting_shapeless×1 [megacells:crafting/16m_crafting_storage]; mined megacells:16m… |
| 64M MEGA Crafting Storage | `megacells:64m_crafting_storage` | recipe crafting_shapeless×1 [megacells:crafting/64m_crafting_storage]; mined megacells:64m… |
| 256M MEGA Crafting Storage | `megacells:256m_crafting_storage` | recipe crafting_shapeless×1 [megacells:crafting/256m_crafting_storage]; mined megacells:25… |

### Materials, processors, and components (16)

| Name | ID | Notes |
| --- | --- | --- |
| Sky Steel Ingot | `megacells:sky_steel_ingot` | recipe advanced_ae:reaction×1, ae2:transform×1, crafting_shapeless×1, extendedae:crystal_a… |
| Sky Steel Block | `megacells:sky_steel_block` | recipe crafting_shaped×1, ufo:stellar_simulation×2 [megacells:crafting/sky_steel_block (+2… |
| Sky Bronze Ingot | `megacells:sky_bronze_ingot` | recipe advanced_ae:reaction×1, ae2:transform×1, crafting_shapeless×1, extendedae:crystal_a… |
| Sky Bronze Block | `megacells:sky_bronze_block` | recipe crafting_shaped×1 [megacells:crafting/sky_bronze_block]; mined megacells:sky_bronze… |
| Sky Osmium Ingot | `megacells:sky_osmium_ingot` | recipe advanced_ae:reaction×1, ae2:transform×1, crafting_shapeless×1, extendedae:crystal_a… |
| Sky Osmium Block | `megacells:sky_osmium_block` | recipe crafting_shaped×1 [megacells:crafting/sky_osmium_block]; mined megacells:sky_osmium… |
| Inscriber Accumulation Press | `megacells:accumulation_processor_press` | recipe ae2:inscriber×2 [megacells:inscriber/accumulation_processor_press (+1)] |
| Printed Accumulation Circuit | `megacells:printed_accumulation_processor` | recipe ae2:inscriber×2, ars_unification:press×1, extendedae:circuit_cutter×1, mekanism_uti… |
| Accumulation Processor | `megacells:accumulation_processor` | recipe ae2:inscriber×1, extendedae:crystal_assembler×1, mekanism_utilities:small_digital_a… |
| MEGA Bulk Storage Component | `megacells:bulk_cell_component` | recipe crafting_shaped×1 [megacells:crafting/bulk_cell_component] |
| MEGA Radioactive Storage Component | `megacells:radioactive_cell_component` | recipe crafting_shaped×1 [megacells:crafting/radioactive_cell_component] |
| 1M MEGA Storage Component | `megacells:cell_component_1m` | recipe crafting_shaped×1 [megacells:cells/cell_component_1m] |
| 4M MEGA Storage Component | `megacells:cell_component_4m` | recipe crafting_shaped×1 [megacells:cells/cell_component_4m] |
| 16M MEGA Storage Component | `megacells:cell_component_16m` | recipe crafting_shaped×1 [megacells:cells/cell_component_16m] |
| 64M MEGA Storage Component | `megacells:cell_component_64m` | recipe crafting_shaped×1 [megacells:cells/cell_component_64m] |
| 256M MEGA Storage Component | `megacells:cell_component_256m` | recipe crafting_shaped×1 [megacells:cells/cell_component_256m] |

### Cell housings (7)

| Name | ID | Notes |
| --- | --- | --- |
| MEGA Item Cell Housing | `megacells:mega_item_cell_housing` | recipe crafting_shaped×1 [megacells:cells/mega_item_cell_housing] |
| MEGA Fluid Cell Housing | `megacells:mega_fluid_cell_housing` | recipe crafting_shaped×1 [megacells:cells/mega_fluid_cell_housing] |
| MEGA Chemical Cell Housing | `megacells:mega_chemical_cell_housing` | recipe crafting_shaped×1 [megacells:cells/mega_chemical_cell_housing] |
| MEGA Source Cell Housing | `megacells:mega_source_cell_housing` | Crafted in Ars Nouveau Enchanting Apparatus. |
| MEGA Soul Cell Housing | `megacells:mega_soul_cell_housing` | Crafted in Industrial Foregoing Dissolution Chamber. |
| MEGA Experience Cell Housing | `megacells:mega_experience_cell_housing` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| MEGA Mana Cell Housing | `megacells:mega_mana_cell_housing` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |

### Item & radioactive cells (6)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Item Storage Cell | `megacells:item_storage_cell_1m` | Quest item (`tech_applied_energistics.snbt:675`). |
| 4M MEGA Item Storage Cell | `megacells:item_storage_cell_4m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/item_storage_cell… |
| 16M MEGA Item Storage Cell | `megacells:item_storage_cell_16m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/item_storage_cell… |
| 64M MEGA Item Storage Cell | `megacells:item_storage_cell_64m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/item_storage_cell… |
| 256M MEGA Item Storage Cell | `megacells:item_storage_cell_256m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/item_storage_cell… |
| MEGA Radioactive Chemical Storage Cell | `megacells:radioactive_chemical_cell` | Stores radioactive Mekanism chemicals; `spentNuclearWasteAllowed = false` in `megacells-common.toml`. |

### Fluid cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Fluid Storage Cell | `megacells:fluid_storage_cell_1m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/fluid_storage_cel… |
| 4M MEGA Fluid Storage Cell | `megacells:fluid_storage_cell_4m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/fluid_storage_cel… |
| 16M MEGA Fluid Storage Cell | `megacells:fluid_storage_cell_16m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/fluid_storage_cel… |
| 64M MEGA Fluid Storage Cell | `megacells:fluid_storage_cell_64m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/fluid_storage_cel… |
| 256M MEGA Fluid Storage Cell | `megacells:fluid_storage_cell_256m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/fluid_storage_cel… |

### Chemical cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Chemical Storage Cell | `megacells:chemical_storage_cell_1m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/chemical_storage_… |
| 4M MEGA Chemical Storage Cell | `megacells:chemical_storage_cell_4m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/chemical_storage_… |
| 16M MEGA Chemical Storage Cell | `megacells:chemical_storage_cell_16m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/chemical_storage_… |
| 64M MEGA Chemical Storage Cell | `megacells:chemical_storage_cell_64m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/chemical_storage_… |
| 256M MEGA Chemical Storage Cell | `megacells:chemical_storage_cell_256m` | recipe crafting_shaped×1, crafting_shapeless×1 [megacells:cells/standard/chemical_storage_… |

### Source cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Source Storage Cell | `megacells:source_storage_cell_1m` | recipe crafting_shapeless×1 [megacells:cells/standard/source_storage_cell_1m_with_housing] |
| 4M MEGA Source Storage Cell | `megacells:source_storage_cell_4m` | recipe crafting_shapeless×1 [megacells:cells/standard/source_storage_cell_4m_with_housing] |
| 16M MEGA Source Storage Cell | `megacells:source_storage_cell_16m` | recipe crafting_shapeless×1 [megacells:cells/standard/source_storage_cell_16m_with_housing… |
| 64M MEGA Source Storage Cell | `megacells:source_storage_cell_64m` | recipe crafting_shapeless×1 [megacells:cells/standard/source_storage_cell_64m_with_housing… |
| 256M MEGA Source Storage Cell | `megacells:source_storage_cell_256m` | recipe crafting_shapeless×1 [megacells:cells/standard/source_storage_cell_256m_with_housin… |

### Soul cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Soul Storage Cell | `megacells:soul_storage_cell_1m` | recipe crafting_shapeless×1 [megacells:cells/standard/soul_storage_cell_1m_with_housing] |
| 4M MEGA Soul Storage Cell | `megacells:soul_storage_cell_4m` | recipe crafting_shapeless×1 [megacells:cells/standard/soul_storage_cell_4m_with_housing] |
| 16M MEGA Soul Storage Cell | `megacells:soul_storage_cell_16m` | recipe crafting_shapeless×1 [megacells:cells/standard/soul_storage_cell_16m_with_housing] |
| 64M MEGA Soul Storage Cell | `megacells:soul_storage_cell_64m` | recipe crafting_shapeless×1 [megacells:cells/standard/soul_storage_cell_64m_with_housing] |
| 256M MEGA Soul Storage Cell | `megacells:soul_storage_cell_256m` | recipe crafting_shapeless×1 [megacells:cells/standard/soul_storage_cell_256m_with_housing] |

### Experience cells — inactive (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Experience Storage Cell | `megacells:experience_storage_cell_1m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 4M MEGA Experience Storage Cell | `megacells:experience_storage_cell_4m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 16M MEGA Experience Storage Cell | `megacells:experience_storage_cell_16m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 64M MEGA Experience Storage Cell | `megacells:experience_storage_cell_64m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 256M MEGA Experience Storage Cell | `megacells:experience_storage_cell_256m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |

### Mana cells — inactive (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M MEGA Mana Storage Cell | `megacells:mana_storage_cell_1m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 4M MEGA Mana Storage Cell | `megacells:mana_storage_cell_4m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 16M MEGA Mana Storage Cell | `megacells:mana_storage_cell_16m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 64M MEGA Mana Storage Cell | `megacells:mana_storage_cell_64m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 256M MEGA Mana Storage Cell | `megacells:mana_storage_cell_256m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |

### Portable item cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M Portable Item Cell | `megacells:portable_item_cell_1m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_item_cell_1m] |
| 4M Portable Item Cell | `megacells:portable_item_cell_4m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_item_cell_4m] |
| 16M Portable Item Cell | `megacells:portable_item_cell_16m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_item_cell_16m] |
| 64M Portable Item Cell | `megacells:portable_item_cell_64m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_item_cell_64m] |
| 256M Portable Item Cell | `megacells:portable_item_cell_256m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_item_cell_256m] |

### Portable fluid cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M Portable Fluid Cell | `megacells:portable_fluid_cell_1m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_fluid_cell_1m] |
| 4M Portable Fluid Cell | `megacells:portable_fluid_cell_4m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_fluid_cell_4m] |
| 16M Portable Fluid Cell | `megacells:portable_fluid_cell_16m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_fluid_cell_16m] |
| 64M Portable Fluid Cell | `megacells:portable_fluid_cell_64m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_fluid_cell_64m] |
| 256M Portable Fluid Cell | `megacells:portable_fluid_cell_256m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_fluid_cell_256m] |

### Portable chemical cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M Portable Chemical Cell | `megacells:portable_chemical_cell_1m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_chemical_cell_1m] |
| 4M Portable Chemical Cell | `megacells:portable_chemical_cell_4m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_chemical_cell_4m] |
| 16M Portable Chemical Cell | `megacells:portable_chemical_cell_16m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_chemical_cell_16m] |
| 64M Portable Chemical Cell | `megacells:portable_chemical_cell_64m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_chemical_cell_64m] |
| 256M Portable Chemical Cell | `megacells:portable_chemical_cell_256m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_chemical_cell_256m] |

### Portable source cells (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M Portable Source Cell | `megacells:portable_source_cell_1m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_source_cell_1m] |
| 4M Portable Source Cell | `megacells:portable_source_cell_4m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_source_cell_4m] |
| 16M Portable Source Cell | `megacells:portable_source_cell_16m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_source_cell_16m] |
| 64M Portable Source Cell | `megacells:portable_source_cell_64m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_source_cell_64m] |
| 256M Portable Source Cell | `megacells:portable_source_cell_256m` | recipe crafting_shapeless×1 [megacells:cells/portable/portable_source_cell_256m] |

### Portable experience cells — inactive (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M Portable Experience Cell | `megacells:portable_experience_cell_1m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 4M Portable Experience Cell | `megacells:portable_experience_cell_4m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 16M Portable Experience Cell | `megacells:portable_experience_cell_16m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 64M Portable Experience Cell | `megacells:portable_experience_cell_64m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |
| 256M Portable Experience Cell | `megacells:portable_experience_cell_256m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appex` (not installed). |

### Portable mana cells — inactive (5)

| Name | ID | Notes |
| --- | --- | --- |
| 1M Portable Mana Cell | `megacells:portable_mana_cell_1m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 4M Portable Mana Cell | `megacells:portable_mana_cell_4m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 16M Portable Mana Cell | `megacells:portable_mana_cell_16m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 64M Portable Mana Cell | `megacells:portable_mana_cell_64m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |
| 256M Portable Mana Cell | `megacells:portable_mana_cell_256m` | **Empty TSV obtain:** recipe gated on `neoforge:mod_loaded` `appbot` (not installed). |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Active optional integrations:** [applied-mekanistics](applied-mekanistics.md) (chemical & radioactive cells), [ars-nouveau](ars-nouveau.md) (source cells), [industrial-foregoing-souls](industrial-foregoing-souls.md) / [soulplied-energistics](soulplied-energistics.md) (soul cells), [industrial-foregoing](industrial-foregoing.md) (Dissolution Chamber housing recipe), [ae2-mega-things](ae2-mega-things.md) (reuses MEGA components and housings), [ex-pattern-provider](ex-pattern-provider.md), [advancedae](advancedae.md).

## Needs a runtime test

- Confirm `megacells:mega_emc_interface` / `cable_mega_emc_interface` recipes and availability (no ProjectE installed).

## Evidence

- Jar metadata & data: `megacells-4.11.0.jar` (`META-INF/neoforge.mods.toml`, `megacells.mixins.json`, `data/megacells/data_maps/item/compression_overrides.json`, `data/megacells/recipe/`).
- Decompiled source: `.cache/mod-reference/src/mega-cells/main/gripe/_90/megacells/mixin/` (all 8 mixins).
- Pack files: `pack/config/ftbquests/quests/chapters/tech_applied_energistics.snbt:675`.
- Config: `.cache/mod-reference/server-config/megacells-common.toml`.
- Runtime data: `docs/mods/reference/data/mega-cells.tsv` (110 rows).
