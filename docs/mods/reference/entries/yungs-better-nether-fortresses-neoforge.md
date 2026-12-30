+++
path = "mods/yungs-better-nether-fortresses-neoforge.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# YUNG's Better Nether Fortresses

YUNG's Better Nether Fortresses (`betterfortresses`, `YungsBetterNetherFortresses-1.21.1-NeoForge-3.1.5.jar`, `both` sides, `LGPLv3`, authors `YUNGNICKYOUNG, Acarii`) completely redesigns Nether Fortresses and disables the vanilla version (`1` TSV row, `203` data files, `3` asset files, `4` lang keys, `25` decompiled source files).

## In this pack

- **Build:** `YungsBetterNetherFortresses-1.21.1-NeoForge-3.1.5.jar` (`sha1:4061ece2141475227646649046fc14c2da505922`, CurseForge `1015118` / file `6606621`, `side = "both"`, `pack/mods/yungs-better-nether-fortresses-neoforge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "betterfortresses"`, `version = "1.21.1-NeoForge-3.1.5"`, `pack_format = 34`.
- **Dependencies:** Requires `minecraft` (`[1.21, 1.22)`), `neoforge` (`[21.0.0,)`), and `yungsapi` (`[1.21.1-NeoForge-5.1.4,)`, `BOTH`).
- **Mixins (`betterfortresses.mixins.json`, `defaultRequire = 1`):** `3` common (`DisableVanillaFortressesMixin`, `FixMobSpawningMixin`, `LocateVanillaFortressCommandMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/betterfortresses-neoforge-1_21.toml`):** `"Disable Vanilla Nether Fortresses" = true`.

## Dimensions, biomes and structures

| Name | ID | Notes |
|---|---|---|
| Better Nether Fortress | `betterfortresses:fortress` | `yungsapi:yung_jigsaw` surface structure; runtime spacing/separation `60/40` across `37` Nether biomes (including [BetterNether](betternether-neoforge.md) biomes). |

## Technical behaviour

- Disables vanilla Nether Fortresses and redirects `/locate structure minecraft:fortress` to the redesigned structure via `LocateVanillaFortressCommandMixin`.

## Integrations

- **Required:** `yungsapi` (`[1.21.1-NeoForge-5.1.4,)`).
- Generates across [BetterNether](betternether-neoforge.md) and vanilla Nether biomes (`37` total).

## Evidence

- `pack/mods/yungs-better-nether-fortresses-neoforge.pw.toml` (`YungsBetterNetherFortresses-1.21.1-NeoForge-3.1.5.jar`, sha1 `4061ece2141475227646649046fc14c2da505922`, CurseForge `1015118` / `6606621`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `betterfortresses.mixins.json`, and runtime `.cache/mod-reference/server-config/betterfortresses-neoforge-1_21.toml`.
- `docs/mods/reference/data/yungs-better-nether-fortresses-neoforge.tsv` (`1` row).
