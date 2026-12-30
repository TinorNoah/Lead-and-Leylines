+++
path = "mods/globalpacks.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Global Packs

Global Packs (`globalpacks`, `globalpacks-neoforge-1.21.1-21.0.6.jar`, `both` sides, `modLoader = "lowcodefml"`, ARR license, author `JTK222`) force-enables the pack's required resource packs and datapacks (`0` TSV rows, `2` lang keys).

## In this pack

- **Build:** `globalpacks-neoforge-1.21.1-21.0.6.jar` (`sha1:55cf667b16b81df9b8f7fead042cf2f732b21b85`, CurseForge `317134` / file `6634585`, `side = "both"`, `pack/mods/globalpacks.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `minecraft` (`[1.21, 1.21.2)`, `mandatory = true`).
- **Mixins (`globalpacks.mixins.json`, `3` common, `2` client, `0` server):** Common `PackAccessor`, `PackRepositoryMixin`, `ServerPacksSourceMixin`; client `CreateWorldScreenMixin`, `MinecraftMixin`.
- **Pack config (`pack/config/global_packs.toml`, `config_version = 3`, `enable_system_global_packs = false`, `log_pack_ids = false`):**
  - `[resourcepacks].required`: `global_packs/required_resources/` (`4` unpacked packs: `lead-leylines-armageddon-models`, `lead-leylines-guidebook-fixes`, `lead-leylines-item-atlas-fixes`, `lead-leylines-menu`) plus `17` CurseForge resource pack zips pinned by exact filename under `resourcepacks/`.
  - `[datapacks].required`: `datapacks/` and `global_packs/required_data/` (`14` unpacked datapacks: `darkloot` plus `13` `lead-leylines-*` packs).
  - `[datapacks].optional`: `global_packs/optional_data/`.

## Technical behaviour

- **Known cosmetic launch noise:** The `17` zip entries under `[resourcepacks].required` log a `FileAlreadyExistsException` each launch because Global Packs calls `Files.createDirectories()` on every path it is handed; all packs still load normally.
- **Maintenance rule:** Resource pack zip updates must update `pack/config/global_packs.toml` in the same change (stale filenames cause Global Packs to create an empty directory instead).
- `pack.mcmeta` declares `pack_format = 48`. Matches `docs/mods/worldgen.md:18` and `docs/mods/configs.md:31`.

## Evidence

- `pack/mods/globalpacks.pw.toml` (`globalpacks-neoforge-1.21.1-21.0.6.jar`, sha1 `55cf667b16b81df9b8f7fead042cf2f732b21b85`, CurseForge `317134` / `6634585`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin list from dossier.
- `pack/config/global_packs.toml` and directory listings of `pack/global_packs/required_{data,resources}/`.
