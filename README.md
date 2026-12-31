# Lead and Leylines

A Minecraft NeoForge modpack for a long campaign: late-game progression, exploration, and a world that still has somewhere to go.

This repository is the source of truth. The pack is [packwiz](https://packwiz.infra.link/) TOML under `pack/`. Jars, launcher instances, and tokens are never committed.

## Pack details

Copied from [`pack/pack.toml`](pack/pack.toml). Change that file when bumping; do not leave this table behind.

| | |
|---|---|
| Pack | Lead and Leylines |
| Author | TinorNoah |
| Pack version | 0.3.9 |
| Minecraft | 1.21.1 |
| Mod loader | NeoForge 21.1.268 |
| Java | 21 (`pack/user_jvm_args.txt`: `-XX:+UseG1GC`) |
| Packwiz format | packwiz:1.1.0 |
| Mods | 680 mods (`both`: 582, `client`: 98) + 17 resource packs, 3 shader packs, 6 TaCZ packs, 4 Point Blank packs, 1 datapack across tech, magic, bosses, weapons, worldgen, and optimization (see [docs/mods/manifest.md](docs/mods/manifest.md) and [docs/installed/](docs/installed/README.md)) |

A git tag `vX.Y.Z` must match pack version `X.Y.Z`. Tags `v0.0.1`–`v0.0.9` already shipped as 1.20.1 Forge; do not reuse them. The first 1.21.1 NeoForge GitHub/store ship is `v0.1.0`.

## Play

The pack is in early development on Minecraft 1.21.1 NeoForge. This cut has the performance stack plus Create, Mekanism and Modern Industrialization, FTB Quests, logistics, storage, JEI, biomes, Jade, and the ported worldgen set. New world required. The CurseForge listing is not public yet.

**Testers (ATLauncher):** download the `.mrpack` (or `.zip`) from the [GitHub Release](https://github.com/TinorNoah/Lead-and-Leylines/releases). Instances → **Import** → **Browse** → that file → **Install**. Then copy the Java arguments from [`pack/user_jvm_args.txt`](pack/user_jvm_args.txt) (`-XX:+UseG1GC ... -Dneoforge.readTimeout=300`) into that instance's Java arguments and use **Java 21**. After the store listing exists, install from CurseForge instead.

Prism developers: [CONTRIBUTING.md](CONTRIBUTING.md).

Prism and other launchers must use the Minecraft version and NeoForge version in [`pack/pack.toml`](pack/pack.toml), on Java 21. Do not reuse a 1.20.1 Forge instance.

### Memory

- **Singleplayer (recommended):** Allocate **10 GB (`10240 MB`)**. On the 673-mod pack, title-screen live heap after GC is **~6.33 GB**, and singleplayer with the integrated server + JEI reaches **~8.77 GB** (`Check Engine: using 8772 MB of 10240 MB after loading`). At `8192 MB`, singleplayer hits sustained Full GC thrashing (`55–61` Full GCs before world entry).
- **Multiplayer only (minimum on 16 GB systems):** **8 GB (`8192 MB`)** works with browsers/Discord closed (`~6.33 GB` live heap at the title screen, zero `EnsureAvailableMemory` pre-launch pauses on 16 GB macOS unified memory).
- **24–32 GB+ systems or shaders:** **10–12 GB** (`-XX:+UseG1GC` from [`pack/user_jvm_args.txt`](pack/user_jvm_args.txt), or optionally Java 21 Generational ZGC on `12 GB+`: `-XX:+UseZGC -XX:+ZGenerational -XX:+AlwaysPreTouch -Dneoforge.readTimeout=300`).

Do not allocate your entire system RAM: the JVM needs ~2 GB of native memory on top of the Java heap, plus GPU texture atlases and OS memory. The dedicated server reserves 2 GB below its container limit for this reason (see [`server/run.sh`](server/run.sh)).

To check what you actually have: F3 shows allocated memory in the top-left. If allocated and used are close together and the number is at your cap, you are out of RAM.

## License

Pack files in this repo (TOML, configs, docs) are [MIT](LICENSE). The Minecraft mods the pack downloads stay under each author’s own license.


## Repository layout

| Path | Role |
|---|---|
| `pack/` | Packwiz root. This tree is what gets exported. |
| `server/` | Dedicated-server overlay. Never indexed or exported. |
| `scripts/` | Pack export, `release.py`, `deploy_server.py`, and `update_prism.py`. |
| `.agents/skills/` | Shared agent skills (`minecraft-modding`, `add-mod`, `local-smoke-test`, `test-server`, `publish-release`). |
| `site/` | Player-first mod browser reading `docs/installed/catalog.json`. |
| `docs/installed/` | Live mod catalog (`catalog.toml` + generated `catalog.json` / markdown). |
| `docs/mods/` | Manifest, decision logs, rules, and config notes (not exported). |
| `docs/audit/` | Ground-truth pack audit, multi-pack research, and optimization roadmap. |

One pack, not two roots. Client vs server files use packwiz `side` (`client` / `server` / `both`).

## Develop

See [CONTRIBUTING.md](CONTRIBUTING.md) for packwiz, adding mods, the Prism + `packwiz serve` loop, and publishing a release.

Installed mods: [docs/mods/manifest.md](docs/mods/manifest.md). Performance decisions: [docs/mods/performance.md](docs/mods/performance.md). QoL: [docs/mods/utility.md](docs/mods/utility.md). Config notes: [docs/mods/configs.md](docs/mods/configs.md).

See [AGENTS.md](AGENTS.md) for agent conventions and [Search the mod reference](docs/mods/reference/SEARCH.md) for API and offline lookups.

Short version:

1. Work in a feature branch. Run packwiz from `pack/`.
2. After any manual file change, `packwiz refresh`, update `docs/installed/catalog.toml`, and run `python3 scripts/installed_catalog.py --check` + `python3 scripts/mod_inventory.py --write` / `--check`. Commit TOML and docs, never jars.
3. Test locally: Prism instance matching `pack.toml` (Java 21), `packwiz serve`, installer bootstrap as in CONTRIBUTING.md.
4. Merge to `main`. Set `pack.toml` `version` to `X.Y.Z`, then `python scripts/release.py vX.Y.Z --changelog notes.md`.
