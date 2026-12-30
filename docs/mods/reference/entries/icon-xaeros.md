+++
path = "resourcepacks/icon-xaeros.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["data", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Icon Xaero's

Icon Xaero's (`Icon-Xaero-s-1.23.zip`, `client` side, author `Kyo98(godkyo98)`) is a resource pack supplying modded entity/map icons for [Xaero's Minimap](xaeros-minimap.md) and [Xaero's World Map](xaeros-world-map.md) (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `Icon-Xaero-s-1.23.zip` (`sha1:c56bc6790dc4dd560213afe62d735ca5869090c5`, CurseForge `888795` / file `10020189`, `side = "client"`, `pack/resourcepacks/icon-xaeros.pw.toml`).
- **Pack metadata (`pack.mcmeta`):** `pack_format = 16`, `min_format = 1`, `max_format = 84`, `supported_formats = {"min_inclusive": 1, "max_inclusive": 84}`, description `§6Kyo98(godkyo98) - §7Adds icons mod to Xaero's Minimap and WorldMap`.
- **Pack enablement:** Force-enabled in `pack/config/global_packs.toml` (`"resourcepacks/Icon-Xaero-s-1.23.zip"`).

## Technical behaviour

- **Archive contents:** `10,378` files total — `10,376` assets under `assets/xaerominimap/` plus `pack.mcmeta` and `pack.png`.
- **Doc drift (`docs/mods/utility.md:45`):** Still lists `Icon Xaero's 1.22.zip`; the pack installs `Icon-Xaero-s-1.23.zip`.

## Integrations

- **Target mods:** [Xaero's Minimap](xaeros-minimap.md) and [Xaero's World Map](xaeros-world-map.md).

## Evidence

- `pack/resourcepacks/icon-xaeros.pw.toml` (`Icon-Xaero-s-1.23.zip`, sha1 `c56bc6790dc4dd560213afe62d735ca5869090c5`, CurseForge `888795` / `10020189`, `side = "client"`).
- `pack.mcmeta` and archive file counts from `Icon-Xaero-s-1.23.zip`.
- `pack/config/global_packs.toml` line `36`.
