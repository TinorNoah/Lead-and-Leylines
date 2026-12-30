+++
path = "mods/better-compatibility-checker.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Better Compatibility Checker

Better Compatibility Checker (`bcc`, `better-compatability-checker-neoforge-21.1.8.jar`, `both` sides, `All Rights Reserved`, author `Gaz(Gaz492)`) compares client and server modpack name/version metadata on the multiplayer screen and during join (`0` TSV rows, `29` jar files, `0` data, `7` assets, `15` decompiled Java files).

## In this pack

- **Build:** `better-compatability-checker-neoforge-21.1.8.jar` (`sha1:186ba3fbacacb0ce93b9c5a5ddca28799c1577cb`, CurseForge `551894` / file `7404415`, `side = "both"`, `pack/mods/better-compatibility-checker.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "bcc"`, `version = "21.1.8"`, `displayName = "Better Compatibility Checker"`, `pack_format = 48`.
- **Dependencies:** Requires `neoforge` `[21.1.209,)` and `minecraft` `[1.21.1,1.21.3)`.
- **Mixins (`bcc.mixins.json`, `required: true`, `defaultRequire = 1`):** `2` common (`MinecraftServerMixin`, `ServerStatusMixin`) + `3` client (`OnlineServerEntryMixin`, `ServerDataMixin`, `ServerStatusPingerMixin`) = `5` mixins (`0` server).
- **Pack override (`pack/config/bcc-common.toml`):** `modpackProjectID = 0`, `modpackName = "Lead and Leylines"`, `modpackVersion = "0.3.9"`, `useMetadata = false`. `scripts/release.py` enforces that `modpackVersion` matches `pack/pack.toml` (`docs/mods/configs.md:45`).

## Evidence

- `pack/mods/better-compatibility-checker.pw.toml` (`better-compatability-checker-neoforge-21.1.8.jar`, sha1 `186ba3fbacacb0ce93b9c5a5ddca28799c1577cb`, CurseForge `551894` / `7404415`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `bcc.mixins.json`, and `pack/config/bcc-common.toml`.
