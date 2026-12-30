+++
path = "mods/flerovium.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Flerovium

Flerovium (`flerovium`, `flerovium-neoforge-1.21.1-1.2.1-all.jar`, `client` side, `LGPL3.0`, author `MoePus`) accelerates client item, entity, and particle draw paths alongside Sodium (`0` TSV rows, `51` outer jar files, `0` data, `0` assets, `38` main decompiled Java files).

## In this pack

- **Build:** `flerovium-neoforge-1.21.1-1.2.1-all.jar` (`sha1:d2b939556fec04a6da6e517a5e857e6dabe9e364`, CurseForge `1142875` / file `9810057`, `side = "client"`, `pack/mods/flerovium.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "flerovium"`, `version = "1.2.1"`, `displayName = "Flerovium"`, `pack_format = 15`, `14`-line access transformer.
- **Bundled jar-in-jar:** `fabric-api-base 0.4.42+d1308ded19`, `fabric-block-view-api-v2 1.0.10+9afaaf8c19`, `fabric-renderer-api-v1 3.4.1+9125b6dc19`, and `fabric-rendering-data-attachment-v1 0.3.48+73761d2e19`.
- **Dependencies:** Requires `neoforge` `[21.1.262,)`, `minecraft` `[1.21.1,1.22)`, and `sodium` `[0.8.14-beta.2,0.9)` (`side = "CLIENT"`).
- **Mixins (`flerovium.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.moepus.flerovium.MixinPlugin`):** `6` common + `13` client = `19` mixins (`0` server).
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Optimizes client-side item, entity, and particle rendering pipelines on top of Sodium (`docs/mods/performance.md:42`).

## Integrations

- **Sodium:** Required dependency `[0.8.14-beta.2,0.9)` ([Sodium](sodium.md) `0.8.15+mc1.21.1`).

## Evidence

- `pack/mods/flerovium.pw.toml` (`flerovium-neoforge-1.21.1-1.2.1-all.jar`, sha1 `d2b939556fec04a6da6e517a5e857e6dabe9e364`, CurseForge `1142875` / `9810057`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, and `flerovium.mixins.json`.
