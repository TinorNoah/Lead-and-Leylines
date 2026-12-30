+++
path = "resourcepacks/enhanced-boss-bars.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["data", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Enhanced Boss Bars

Enhanced Boss Bars (`[1.6] Enhanced Boss Bars.zip`, `client` side, author `Naku`) is a resource pack replacing vanilla and select modded boss bar textures, font glyphs, and labels (`0` TSV rows, `22` lang keys).

## In this pack

- **Build:** `[1.6] Enhanced Boss Bars.zip` (`sha1:a6b76044420deb0fda21ee8748d4079ddf7a1f9f`, CurseForge `580036` / file `8240430`, `side = "client"`, `pack/resourcepacks/enhanced-boss-bars.pw.toml`).
- **Pack metadata (`pack.mcmeta`):** `pack_format = 34`, description `§8Better Bars for 1.16.5.\n§6By: Naku`.
- **Pack enablement:** Force-enabled in `pack/config/global_packs.toml:37` (`"resourcepacks/[1.6] Enhanced Boss Bars.zip"`) via [Global Packs](globalpacks.md).

## Technical behaviour

- **Archive contents:** `138` files total — `136` assets (`22` lang keys) under:
  - `assets/minecraft/{font,lang,textures}`
  - `assets/bosses_of_mass_destruction/{lang,textures}`
  - `assets/mowziesmobs/{lang,textures}`
  - `assets/twilightforest/lang`
  - `assets/alexsmobs/lang`
  - `assets/witherstormmod/lang`
  plus `pack.mcmeta` and `pack.png`.
- **Legacy description text:** `pack.mcmeta` still reads `Better Bars for 1.16.5.` despite targeting `pack_format = 34` (`1.21.x`).

## Integrations

- Loaded globally by [Global Packs](globalpacks.md).
- Targets vanilla plus installed `bosses_of_mass_destruction`, `mowziesmobs`, and `twilightforest` (plus uninstalled `alexsmobs` and `witherstormmod`).

## Evidence

- `pack/resourcepacks/enhanced-boss-bars.pw.toml` (`[1.6] Enhanced Boss Bars.zip`, sha1 `a6b76044420deb0fda21ee8748d4079ddf7a1f9f`, CurseForge `580036` / `8240430`, `side = "client"`).
- `pack.mcmeta` and archive scan of `[1.6] Enhanced Boss Bars.zip` (`138` files total, `136` assets).
- `pack/config/global_packs.toml:37`.
