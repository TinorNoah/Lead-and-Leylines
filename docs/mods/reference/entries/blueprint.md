+++
path = "mods/blueprint.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config", "pack-override", "data"]
checked = 2026-12-30
gaps = []
+++

# Blueprint

Blueprint (`blueprint`, `blueprint-1.21.1-8.2.5.jar`, `both` sides, Team Abnormals license, author `Team Abnormals`, credits `SmellyModder, bageldotjpg, Jackson`) is the Team Abnormals library supplying registration helpers, Endimator animations, and the Modded Biome Slice system (`4` TSV rows, `83` data files, `43` asset files, `19` lang keys including `6` tooltip/description/message/advancement keys, `316` decompiled source files).

## In this pack

- **Build:** `blueprint-1.21.1-8.2.5.jar` (`sha1:9f001f624e0413f660ef9e1a2faa884c0e58f93d`, CurseForge `382216` / file `10326879`, `side = "both"`, `pack/mods/blueprint.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "blueprint"`, `version = "8.2.5"`, `pack_format = 15` (`"Blueprint resources"`).
- **Dependencies:** Requires `minecraft` (`[1.21.1]`, `AFTER`, `BOTH`) and `neoforge` (`[21.1.160,)`, `AFTER`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** `38` lines opening boats, structure pools, chunk generator fields, surface rules, model parts/bakery, item overrides, rabbits, and advancement builders.
- **Mixins (`blueprint.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `24` common, `14` client, `0` server.
- **Pack overrides (`pack/global_packs/required_data/lead-leylines-load-fixes/`):**
  - `data/blueprint/data_maps/dimension/modded_biome_slice_sizes.json`: attempts `"remove": ["modid:example"]`; `docs/mods/load-fixes-inventory.md:258-264` documents that Blueprint's jar still logs one `DataMapLoader` ERROR when attaching its upstream placeholder.
  - `data/blueprint/tags/trim_material/generates_overrides.json`: `replace: true` overriding [Unusual End](unusual-end.md)'s broken item IDs with the `4` real trim material IDs (`citrine_material`, `pearlescent_material`, `prismatic_material`, `shiny_material`).
- **Runtime configs:**
  - `blueprint-common.toml`: `default_modded_biome_slice_size = 8`.
  - `blueprint-client.toml`: `screenShakeScale = 1.0`, `maxScreenShakers = 256`, `disableExperimentalSettingsScreen = true`, `disableSlabfishHats = false`, `backportItemModelFixes = true`, `[slabfishSettings]` (`enabled`, `backpackEnabled`, `sweaterEnabled`, `typeEnabled` all `true`).

## Dimensions, biomes and structures

| Name | ID | Notes |
|---|---|---|
| Original Source Marker | `blueprint:original_source_marker` | Internal modded biome-slice placeholder (`temperature 0.5`, in no dimension; `45` spawn rows in TSV). |

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| Boat | `blueprint:boat` | Shared custom boat entity used by dependent mods. |
| Boat with Chest | `blueprint:chest_boat` | Shared custom chest-boat entity used by dependent mods. |

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Falling Block | `blueprint:falling_block` | Shared custom falling-block entity used by dependent mods. |

## Technical behaviour

- **Load-fix doc drift (`docs/mods/load-fixes-inventory.md:370`):** Still lists the `blueprint` `trim_material/generates_overrides` fix as *"not yet applied"*, although the override file is present in `pack/global_packs/required_data/lead-leylines-load-fixes/`.

## Integrations

- **Used by:** [Unusual End](unusual-end.md) and [Neapolitan](neapolitan.md).

## Evidence

- `pack/mods/blueprint.pw.toml` (`blueprint-1.21.1-8.2.5.jar`, sha1 `9f001f624e0413f660ef9e1a2faa884c0e58f93d`, CurseForge `382216` / `10326879`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg` (`38` lines), and `blueprint.mixins.json`.
- `docs/mods/reference/data/blueprint.tsv` (`4` rows).
- `pack/global_packs/required_data/lead-leylines-load-fixes/data/blueprint/` and runtime `blueprint-common.toml` / `blueprint-client.toml`.
