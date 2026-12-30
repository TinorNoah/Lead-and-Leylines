+++
path = "resourcepacks/boss-refreshed.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Boss Refreshed

Boss Refreshed (`boss-refreshed-v2-1.19-1.21.zip`, `client` side) refreshes vanilla boss models and textures using OptiFine/EMF-compatible assets (`0` TSV rows, `23` total zip files, `21` files under `assets/`).

## In this pack

- **Build:** `boss-refreshed-v2-1.19-1.21.zip` (`sha1:a8199cee9b81b9746dcf4020c76430a5804c91ed`, CurseForge `882133` / file `6597394`, `side = "client"`, `pack/resourcepacks/boss-refreshed.pw.toml`).
- **Metadata (`pack.mcmeta`):** Description `"§7v2- Boss Refreshed by Lukidon"`, `pack_format = 15`, `supported_formats = [15, 100]`.
- **Contents (`23` files):**
  - `assets/minecraft/optifine`: `8` files.
  - `assets/minecraft/textures`: `13` files.
  - Root metadata: `pack.mcmeta`, `pack.png`.
- **Force-enabled:** Listed in `pack/config/global_packs.toml:41` under `[resourcepacks].required`.

## Integrations

- **EMF / ETF:** Powered by [Entity Model Features](entity-model-features.md) and [Entity Texture Features](entity-texture-features-fabric.md). Note that Epic Fight–animated boss models listed in `pack/config/entity_model_features.json` (`dragon`, `wither`, `wither_armor`) stay disabled under EMF.

## Evidence

- `pack/resourcepacks/boss-refreshed.pw.toml` (`boss-refreshed-v2-1.19-1.21.zip`, sha1 `a8199cee9b81b9746dcf4020c76430a5804c91ed`, CurseForge `882133` / `6597394`, `side = "client"`).
- `pack.mcmeta` and zip entry breakdown of `boss-refreshed-v2-1.19-1.21.zip`.
- `pack/config/global_packs.toml:41`.
