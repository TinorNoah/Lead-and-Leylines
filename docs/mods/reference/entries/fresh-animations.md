+++
path = "resourcepacks/fresh-animations.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Fresh Animations

Fresh Animations (`FreshAnimations_v1.11.1_1.20+.zip`, `client` side) provides animated Custom Entity Model rigs and textures for vanilla mobs (`0` TSV rows, `477` total zip files, `365` files under `assets/`).

## In this pack

- **Build:** `FreshAnimations_v1.11.1_1.20+.zip` (`sha1:eaf28f57dee43c469534953517501a021d28cf21`, direct ForgeCDN URL `files/9261/871/FreshAnimations_v1.11.1_1.20%2B.zip` with no `[update]` table in `pack/resourcepacks/fresh-animations.pw.toml`, `side = "client"`).
- **Metadata (`pack.mcmeta`):** Description `"§a■ 1.11.1 BASE§8\n■ By FreshLX"`, `pack_format = 15`, `supported_formats = [15, 75]`.
- **Overlays (`4`):** `20-3` (`[22, 75]`, `3` files), `21-2` (`[42, 75]`, `64` files), `21-5` (`[55, 75]`, `39` files), `21-11` (`[75, 75]`, `2` files). On Minecraft 1.21.1 (resource-pack format `34`), `20-3` is active.
- **Contents (`477` files):**
  - `assets/minecraft/optifine`: `182` files.
  - `assets/minecraft/textures`: `182` files.
  - `assets/minecraft/particles`: `1` file.
  - Overlays: `108` files total across `20-3/`, `21-2/`, `21-5/`, and `21-11/`.
  - Root metadata: `pack.mcmeta`, `pack.png`, `FAterms&conditions.txt`, `changelog1.11.1.txt`.
- **Force-enabled:** Listed first in `pack/config/global_packs.toml:32` under `[resourcepacks].required`.

## Integrations

- **EMF / ETF & Epic Fight:** Powered by [Entity Model Features](entity-model-features.md) and [Entity Texture Features](entity-texture-features-fabric.md); `38` Epic Fight–animated mobs remain disabled in `pack/config/entity_model_features.json` (`docs/mods/configs.md:30`).
- **Companion packs:** Followed by [Fresh Animations: Extensions](fresh-animations-extensions.md) and bridged with Darkest Ages Mobs via [Darkest Ages Mobs + Fresh Animations](darkest-ages-mobs-fresh-animations.md).

## Evidence

- `pack/resourcepacks/fresh-animations.pw.toml` (`FreshAnimations_v1.11.1_1.20+.zip`, sha1 `eaf28f57dee43c469534953517501a021d28cf21`, `side = "client"`).
- `pack.mcmeta` and zip entry breakdown of `FreshAnimations_v1.11.1_1.20+.zip`.
- `pack/config/global_packs.toml:32`.
