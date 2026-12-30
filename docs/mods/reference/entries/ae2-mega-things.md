+++
path = "mods/ae2-mega-things.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE2 MEGA Things

AE2 MEGA Things (`ae2_mega_things`, `AE2MEGAThings-1.21.1-2.0.4.jar`, `both` sides) bridges AE2 Things, MEGA Cells, and Applied Mekanistics to add untyped (type-free) Fluid, Chemical, and MEGA Item DISK Drives up to `256M`. It registers 30 TSV items (`0` empty-obtain items).

Required dependencies (`META-INF/neoforge.mods.toml`): `kotlinforforge`, `ae2`, `megacells`, `ae2things`. Optional dependency: `appmek`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or configs:** Uses defaults (no config file generated).

### Problems found

- **Parallel DISK drive overlap:** Overlaps with [ae-additions-extra-cells-2-fork](ae-additions-extra-cells-2-fork.md), which also adds untyped Fluid and Chemical DISK Drives (`1k`–`65536k`).

## Technical behaviour

- **Mixins (`ae2_mega_things.mixins.json`):** `3` common (`MixinAE2ThingsCommand`, `MixinDISKCellHandler`, `MixinDISKCellInventory`) and `0` client.
- **Data footprint:** 58 advancements, 56 recipes.
- **Lang:** 32 keys (`2` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Chemical DISK Drives (10) | `ae2_mega_things:{chemical_disk_drive_1k,chemical_disk_drive_4k,chemical_disk_drive_16k,chemical_disk_drive_64k,chemical_disk_drive_256k,chemical_disk_drive_1m,chemical_disk_drive_4m,chemical_disk_drive_16m,chemical_disk_drive_64m,chemical_disk_drive_256m}` | Untyped Mekanism chemical storage (`1k`–`256M`); all craftable. |
| Fluid DISK Drives (10) | `ae2_mega_things:{fluid_disk_drive_1k,fluid_disk_drive_4k,fluid_disk_drive_16k,fluid_disk_drive_64k,fluid_disk_drive_256k,fluid_disk_drive_1m,fluid_disk_drive_4m,fluid_disk_drive_16m,fluid_disk_drive_64m,fluid_disk_drive_256m}` | Untyped fluid storage (`1k`–`256M`); all craftable. |
| MEGA Item DISK Drives (5) | `ae2_mega_things:{item_disk_drive_1m,item_disk_drive_4m,item_disk_drive_16m,item_disk_drive_64m,item_disk_drive_256m}` | Untyped item storage (`1M`–`256M`); all craftable. |
| DISK Housings (5) | `ae2_mega_things:{chemical_disk_housing,fluid_disk_housing,mega_chemical_disk_housing,mega_fluid_disk_housing,mega_item_disk_housing}` | Craftable housings for the drives above. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [ae2-things-forge](ae2-things-forge.md), [mega-cells](mega-cells.md) (plus `kotlinforforge`).
- **Optional & overlapping mods:** [applied-mekanistics](applied-mekanistics.md), [ae-additions-extra-cells-2-fork](ae-additions-extra-cells-2-fork.md).

## Needs a runtime test

- Confirm untyped Chemical/Fluid DISKs safely distinguish AE2 Things and AE Additions cells when inserted into the same ME Drive.

## Evidence

- Jar metadata & data: `AE2MEGAThings-1.21.1-2.0.4.jar` (`META-INF/neoforge.mods.toml`, `ae2_mega_things.mixins.json`).
- Runtime data: `docs/mods/reference/data/ae2-mega-things.tsv` (30 rows).
