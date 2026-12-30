+++
path = "mods/supermartijn642s-config-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# SuperMartijn642's Config Lib

SuperMartijn642's Config Lib (`supermartijn642configlib`, `supermartijn642configlib-1.1.8-neoforge-mc1.21.jar`, `both` sides, All rights reserved, author `SuperMartijn642`) is a TOML and JSON configuration library with optional server-to-client sync. It registers no items, blocks, entities, commands, lang keys, or mixins; players do not interact with it directly, though several mods require it to load their configs.

Required dependencies: `neoforge` `[21.0.78-beta,)`, `minecraft` `[1.21,1.22)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Generated runtime configs:** None (this library does not create a config file of its own).
- **Without it:** [durability-tooltip](durability-tooltip.md), [rechiseled](rechiseled.md), and `trash-cans` fail dependency checks and will not load.

## Technical behaviour

- **Entrypoints:** `ConfigLib` (`@Mod("supermartijn642configlib")`) initializes listeners on both sides; on clients it delegates to `ConfigLibClient` to invoke `onLoadGame` / `onLeaveGame` callbacks across registered `ModConfig` instances.
- **Network sync:** Registers an optional versioned configuration-phase payload channel `supermartijn642configlib` (`ConfigSyncPacket`) and configuration task `supermartijn642configlib:sync_configs`. Only configs with syncable entries are transmitted to clients that advertise the channel.
- **Builders and parsers:** Exposes `ConfigBuilders.newJsonConfig` / `newTomlConfig` (`IConfigBuilder`) with bundled custom TOML serializer/deserializer (`toml/`) and JSON (`json/`) backends for boolean, integer, long, double, enum, and string entries.
- **Upstream validation quirk:** In `ConfigBuilders.java`, both `newJsonConfig` and `newTomlConfig` check `name.matches("[^\\\\/:*?\"<>|]")` without a quantifier, so single-character valid names throw `IllegalArgumentException` while multi-character names containing forbidden characters pass the regex check.
- **Mixins / Access transformers:** None (`META-INF/accesstransformer.cfg` and `mixins` entries are commented out in `META-INF/neoforge.mods.toml`).
- **Assets / data / lang:** `0` lang keys, `0` data files, `44` class files (`35` decompiled Java files). `pack.mcmeta` sets `pack_format` `34`.

## Integrations

- **Required by:** [durability-tooltip](durability-tooltip.md) (`[1.1.6,)`, `BOTH`), [rechiseled](rechiseled.md) (`[1.1.6,)`, `BOTH`), `trash-cans` (`[1.1.6,)`, `BOTH`).

## Needs a runtime test

- None (shared config library).

## Evidence

- Packwiz metadata: `pack/mods/supermartijn642s-config-lib.pw.toml` (`supermartijn642configlib-1.1.8-neoforge-mc1.21.jar`, `sha1:07452242e389975e8a88b97066f4bae6a4ebe574`, CurseForge project `438332` / file `5546996`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`.
- Decompiled source: `.cache/mod-reference/src/supermartijn642s-config-lib/main/com/supermartijn642/configlib/` (`ConfigLib.java`, `ConfigLibClient.java`, `api/ConfigBuilders.java`).
- Dependent scan: `META-INF/neoforge.mods.toml` across `676` installed mod jars.
