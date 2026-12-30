+++
path = "mods/ae2-things-forge.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE2 Things [Forge]

AE2 Things (`ae2things`, `AE2-Things-1.4.2-beta.jar`, `both` sides) adds untyped Deep Item Storage disKs (`1k`–`256k`) for Applied Energistics 2, removing the 63-type limit at a cost of 1 byte per item plus 24 bytes/KiB overhead. It registers 6 TSV items (`0` empty-obtain items).

Required dependency: `ae2`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or configs:** Uses defaults.

### Problems found

- **Placeholder URLs:** `META-INF/neoforge.mods.toml` retains template `example.invalid` issue/update URLs.

## Technical behaviour

- **Mixins (`mixins.ae2things.json`):** `1` common (`CursedInternalSlotMixin`), `0` client.
- **Data footprint:** 14 advancements, 12 recipes.
- **Lang:** 12 keys.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| DISK drives & housing (6) | `ae2things:{disk_drive_1k,disk_drive_4k,disk_drive_16k,disk_drive_64k,disk_drive_256k,disk_housing}` | All craftable. `disk_housing` is reused by `ae2additions` item DISK recipes. |

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Downstream addons:** [ae2-mega-things](ae2-mega-things.md) (requires `ae2things`), [ae-additions-extra-cells-2-fork](ae-additions-extra-cells-2-fork.md) (uses `ae2things:disk_housing`).

## Needs a runtime test

- None beyond verifying DISK drive behavior alongside `ae2_mega_things` mixins.

## Evidence

- Jar metadata & data: `AE2-Things-1.4.2-beta.jar` (`mixins.ae2things.json`, `META-INF/neoforge.mods.toml`).
- Runtime data: `docs/mods/reference/data/ae2-things-forge.tsv` (6 rows).
