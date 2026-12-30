+++
path = "mods/cobweb.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Cobweb

Cobweb (`cobweb`, `cobweb-neoforge-1.21-1.4.0.jar`, `both` sides, `GPL-3.0-or-later`, authors `Crystal Spider, Moonstone Webber, Noir`) is the Crystal Nest shared API library (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `33` decompiled source files).

## In this pack

- **Build:** `cobweb-neoforge-1.21-1.4.0.jar` (`sha1:5ae5dbf4184a62b9ff5bd31f6f8ba62943dd197d`, CurseForge `968456` / file `7186943`, `side = "both"`, `pack/mods/cobweb.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "cobweb"`, `version = "1.4.0"`, `pack_format = 34` (`"Cobweb"`).
- **Dependencies:** Requires `neoforge` (`[21.0,)`, `BOTH`) and `minecraft` (`[1.21,)`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `BlockEntityType$BlockEntitySupplier`.
- **Mixins:** Registers `cobweb.mixins.json` and `cobweb.neoforge.mixins.json` (`JAVA_21`, `defaultRequire = 1`); both are empty (`0` entries).
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Lightweight cross-loader utility library (`33` decompiled files) with no active mixins or runtime config.

## Integrations

- **Used by:** [Harvest with ease](harvest-with-ease.md), `soul_fire_d`, and `prometheus`.

## Evidence

- `pack/mods/cobweb.pw.toml` (`cobweb-neoforge-1.21-1.4.0.jar`, sha1 `5ae5dbf4184a62b9ff5bd31f6f8ba62943dd197d`, CurseForge `968456` / `7186943`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `cobweb.mixins.json`, and `cobweb.neoforge.mixins.json`.
