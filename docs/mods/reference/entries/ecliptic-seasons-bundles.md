+++
path = "mods/ecliptic-seasons-bundles.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Ecliptic Seasons : Bundles

Ecliptic Seasons : Bundles (`eclipticseasons_bundles`, `EclipticSeasons-Bundles-0.18.1.jar`, `both` sides, `lowcodefml`, `Resources under CC BY-NC-SA 4.0`, author `joe_vettek(jianzoushihu)`) ships embedded seasonal compatibility packs for biome and block mods (`0` TSV rows, `789` jar files, `0` top-level `data/`, `2` top-level `assets/`, `0` Java classes/mixins).

## In this pack

- **Build:** `EclipticSeasons-Bundles-0.18.1.jar` (`sha1:280686f962a91760f2ff2da42f9d37594ff767f2`, CurseForge `1449802` / file `8980702`, `side = "both"`, `pack/mods/ecliptic-seasons-bundles.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, `pack.mcmeta`):** `modId = "eclipticseasons_bundles"`, `version = "0.18.1"`, `displayName = "Ecliptic Seasons : Bundles"`, `pack_format = 15`.
- **Dependencies:** Requires `eclipticseasons` `[0.12.7,)` (`AFTER`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime config (`.cache/mod-reference/server-config/eclipticseasons_bundles-common.toml`):** Enables all `6` compatibility packages (`Enable = true`, `PriorityLoading = false`):
  - `es_x_bwg`: Oh The Biomes We've Gone sapling/mushroom/humidity/snow/biome-tag rules.
  - `es_x_bwg_extra`: Additional seasonal block/texture effects for BWG.
  - `es_x_ru`: Regions Unexplored crop rules, snowy models, and autumn colors.
  - `es_dp_x_abnormals`: Abnormals crop seasonal/humidity compatibility.
  - `es_x_terralith`: Terralith color and climate fixes.
  - `es_x_chipped_support`: Snowy variant support for Chipped connected-texture blocks.

## Evidence

- `pack/mods/ecliptic-seasons-bundles.pw.toml` (`EclipticSeasons-Bundles-0.18.1.jar`, sha1 `280686f962a91760f2ff2da42f9d37594ff767f2`, CurseForge `1449802` / `8980702`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and runtime `.cache/mod-reference/server-config/eclipticseasons_bundles-common.toml`.
