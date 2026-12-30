+++
path = "resourcepacks/ambience-sounds-pack.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# AmbientSound6 Sounds Pack

AmbientSound6 Sounds Pack (`AmbientSound6_R17.zip`, `client` side, CurseForge `1153791 / 10352332`) is a client-only audio resource pack supplying ambient sound clips under the `minecraft` namespace. It adds no blocks, items, entities, lang keys, or world data (`0` TSV rows).

## In this pack

- **Build:** `AmbientSound6_R17.zip` (`side = "client"`, `pack/resourcepacks/ambience-sounds-pack.pw.toml`).
- **Force-enabled:** Listed in `pack/config/global_packs.toml` under `[resourcepacks].required` as `"resourcepacks/AmbientSound6_R17.zip"`.

## Technical behaviour

- **`pack.mcmeta`:** `pack_format = 15`, `supported_formats = 15..999`, `min_format = 15`, `max_format = 999`, description *"No more silence"*, with `3` version overlays (`20-3` for `22..999`, `21-2` for `42..999`, `21-5` for `55..999`).
- **Archive contents (`335` entries, namespace `minecraft`):** `332` `.ogg` audio files under `assets/minecraft/sounds/ambientsounds6/`, `assets/minecraft/sounds.json`, `pack.mcmeta`, and `pack.png`.

## Integrations

- **Companion pack:** [ambientsounds](ambientsounds.md).

## Evidence

- `pack/resourcepacks/ambience-sounds-pack.pw.toml` (`AmbientSound6_R17.zip`, sha1 `157f7c35c8cb5f4c14c71d2eaa551bde7dd23d45`, `side = "client"`).
- `pack/config/global_packs.toml`.
- `AmbientSound6_R17.zip` (`pack.mcmeta`, `332` `.ogg` files).
