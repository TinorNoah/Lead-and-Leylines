+++
path = "mods/sophisticated-tactical-backpacks.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Sophisticated Tactical Backpacks

Sophisticated Tactical Backpacks (`militarybackpack`, `militarybackpack-2.2.5.jar`, `both` sides, `All Rights Reserved`) adds tactical camouflage variants and an ammo-reload upgrade for Sophisticated Backpacks (`7` TSV rows, `263` jar files, `59` data, `100` assets, `79` decompiled Java files).

## In this pack

- **Build:** `militarybackpack-2.2.5.jar` (`sha1:0e241f5d5ebe5b173b0c0ac1b74aeb0778c6c158`, CurseForge `1665194` / file `10521584`, `side = "both"`, `pack/mods/sophisticated-tactical-backpacks.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "militarybackpack"`, `version = "2.2.5"`, `displayName = "Sophisticated Tactical Backpack"`, `pack_format = 15`. Note: `neoforge.mods.toml` retains unused copy-pasted `[[dependencies.survivorsdelight]]` entries and an unexpanded template `META-INF/mods.toml`.
- **Dependencies:** Requires `neoforge` `[21.1.249,)` and `minecraft` `[1.21.1]`; optional `tacz` `[1.2.0,)`.
- **Mixins (`militarybackpack.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.vomiter.militarybackpack.mixin.MilitaryBackpackMixinPlugin`):** `27` common + `12` client = `39` mixins.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Ammo Reload Upgrade | `militarybackpack:ammo_reload_upgrade` | Obtain: recipe crafting_shaped×1 [militarybackpack:ammo_reload_upgrade] |
| Gravel Camouflage | `militarybackpack:gravel_camouflage` | Obtain: recipe crafting_shaped×1 [militarybackpack:make_camouflage_gravel] |
| Jungle Camouflage | `militarybackpack:jungle_camouflage` | Obtain: recipe crafting_shaped×1 [militarybackpack:make_camouflage_jungle] |
| Nether Camouflage | `militarybackpack:nether_camouflage` | Obtain: recipe crafting_shaped×1 [militarybackpack:make_camouflage_nether] |
| Ocean Camouflage | `militarybackpack:ocean_camouflage` | Obtain: recipe crafting_shaped×1 [militarybackpack:make_camouflage_ocean] |
| Desert Camouflage | `militarybackpack:sand_camouflage` | Obtain: recipe crafting_shaped×1 [militarybackpack:make_camouflage_sand] |
| Snow Camouflage | `militarybackpack:snow_camouflage` | Obtain: recipe crafting_shaped×1 [militarybackpack:make_camouflage_snow] |

## Integrations

- **Extends:** [Sophisticated Backpacks](sophisticated-backpacks.md); optional TaCZ ammo-reload support.

## Evidence

- `pack/mods/sophisticated-tactical-backpacks.pw.toml` (`militarybackpack-2.2.5.jar`, sha1 `0e241f5d5ebe5b173b0c0ac1b74aeb0778c6c158`, CurseForge `1665194` / file `10521584`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `militarybackpack.mixins.json`, and `docs/mods/reference/data/sophisticated-tactical-backpacks.tsv` (`7` rows).
