+++
path = "mods/ae-additions-extra-cells-2-fork.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE Additions - ExtraCells2 Fork

AE Additions (`ae2additions`, `AEAdditions-1.21.1-6.0.2.jar`, `both` sides) adds high-capacity AE2 crafting storages (`1024k`–`65536k`), typed item/fluid/chemical cells, Super Storage Cells (`1k`–`65M`), untyped Fluid/Chemical/Item DISK Drives, and the ME Wireless Transceiver. It registers 62 TSV items (0 empty-obtain items).

Required dependency: `ae2`. Bundled JarJar libraries: none. Ships 3 AE2 guide files (`assets/ae2additions/ae2guide/`).

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Common config (`.cache/mod-reference/server-config/ae2additions-common.toml`):** `[meWirelessTransceiver] basePower = 10`, `distanceMultiplier = 1.0`.

### Problems found

- **Parallel DISK drive overlap:** Both `ae2additions` and [ae2-mega-things](ae2-mega-things.md) register untyped Fluid and Chemical DISK Drives across `1k`–`65536k` / `1k`–`256M`.

## Technical behaviour

- **Mixins (`ae2additions.mixins.json`):** `0` common, `1` client (`ModelBakeryMixin`).
- **Data footprint:** 123 advancements, 121 recipes.
- **Lang:** 68 keys (`3` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Crafting storages (4) | `ae2additions:{1024k_crafting_storage,16384k_crafting_storage,4096k_crafting_storage,65536k_crafting_storage}` | 1024k–65536k AE2 crafting CPUs. |
| Storage components (4) | `ae2additions:{cell_component_1024,cell_component_16384,cell_component_4096,cell_component_65536}` | 1024k–65536k storage components. |
| Typed storage cells (10) | `ae2additions:{chemical_storage_cell_1024,chemical_storage_cell_16384,chemical_storage_cell_4096,fluid_storage_cell_1024,fluid_storage_cell_16384,fluid_storage_cell_4096,item_storage_cell_1024,item_storage_cell_16384,item_storage_cell_4096,item_storage_cell_65536}` | Item (1M–65M), Fluid (1M–16M), and Chemical (1M–16M) cells. |
| Super Storage Cells (19) | `ae2additions:{super_cell_1024k,super_cell_16k,super_cell_16m,super_cell_1k,super_cell_256k,super_cell_4096k,super_cell_4k,super_cell_64k,super_cell_65m,super_cell_component_1024k,super_cell_component_16k,super_cell_component_16m,super_cell_component_1k,super_cell_component_256k,super_cell_component_4096k,super_cell_component_4k,super_cell_component_64k,super_cell_component_65m,super_cell_housing}` | 1k–65M Super Cells, components, and housing. |
| DISK Drives & housings (24) | `ae2additions:{disk_chemical_1024k,disk_chemical_16384k,disk_chemical_16k,disk_chemical_1k,disk_chemical_256k,disk_chemical_4096k,disk_chemical_4k,disk_chemical_64k,disk_chemical_65536k,disk_chemical_housing,disk_fluid_1024k,disk_fluid_16384k,disk_fluid_16k,disk_fluid_1k,disk_fluid_256k,disk_fluid_4096k,disk_fluid_4k,disk_fluid_64k,disk_fluid_65536k,disk_fluid_housing,disk_item_1024k,disk_item_16384k,disk_item_4096k,disk_item_65536k}` | Untyped Fluid/Chemical (1k–65536k) and Item (1024k–65536k) DISK Drives plus housings. |
| Wireless Transceiver (1) | `ae2additions:me_wireless_transceiver` | `basePower = 10`, `distanceMultiplier = 1.0`. |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Related AE2 & chemical addons:** [ae2-mega-things](ae2-mega-things.md), [ae2-things-forge](ae2-things-forge.md), [applied-mekanistics](applied-mekanistics.md), [mekanism](mekanism.md).

## Needs a runtime test

- Verify `me_wireless_transceiver` distance power drain matches `basePower = 10` / `distanceMultiplier = 1.0`.

## Evidence

- Jar metadata & data: `AEAdditions-1.21.1-6.0.2.jar` (`ae2additions.mixins.json`, `assets/ae2additions/ae2guide/`).
- Configs: `.cache/mod-reference/server-config/ae2additions-common.toml`.
- Runtime data: `docs/mods/reference/data/ae-additions-extra-cells-2-fork.tsv` (62 rows).
