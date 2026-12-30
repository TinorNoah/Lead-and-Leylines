+++
path = "mods/prickle.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Prickle

Prickle (`prickle`, `prickle-neoforge-1.21.1-21.1.11.jar`, `both` sides, LGPL 2.1, author `Darkhax`, display name `PrickleMC`) is a JSON-based configuration library used by Darkhax's mods. It registers no items, blocks, entities, commands, mixins, assets, lang keys, or configs of its own.

Required dependencies: `neoforge` `[21.1.61,)`, `minecraft` `[1.21.1, 1.22)`.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Generated configs:** None under `.cache/mod-reference/server-config/`.
- **Why it is installed:** Required dependency for `attributefix`, [botany-pots](botany-pots.md), [botany-trees](botany-trees.md), and [enchantment-descriptions](enchantment-descriptions.md), and optional dependency for `fallen-gems-affixes`.

## Technical behaviour

- **Entrypoint (`NeoForgeMod` / `PrickleMod`):** Only verifies that the `Services.PLATFORM` SPI implementation loaded on startup (`IllegalStateException` if missing).
- **Config engine (`ConfigManager`, `ConfigObjectSerializer`, `PropertyResolver`):**
  - Reads and writes `<config>/<name>.json` using lenient Gson (`ToNumberPolicy.BIG_DECIMAL`, pretty printing, HTML escaping disabled, special floats allowed).
  - Supports inline JSON comments via `CommentTypeAdapter` / `WrappedComment`.
  - Built-in property adapters: `RegexStringProperty`, `RangedProperty`, `ArrayProperty`, `CollectionArrayProperty`, plus SPI-loaded `IDefaultPropertyAdapters` (including `MinecraftPropertyPlugin` / `CodecProperty`).
  - Annotations (`net.darkhax.pricklemc.common.api.annotations.*`): `@Adapter`, `@Array`, `@RangedDouble`, `@RangedFloat`, `@RangedInt`, `@RangedLong`, `@Regex`, `@Value`.
  - On syntax error or non-object JSON root, logs an error and attempts to back up the broken file as `<filename>.<nanoTime>.bak` before resetting defaults on save.
- **Mixins / access transformers / assets:** `prickle.mixins.json` and `prickle.neoforge.mixins.json` both have empty `mixins`, `client`, and `server` lists. No access transformer, no `assets/`, no `data/`, and `0` lang keys. (`pack.mcmeta` lists `"pack_format": 8`, which has no effect because the jar ships no resources.)
- **SPI services (`META-INF/services/`):** `IPlatformHelper` and `IDefaultPropertyAdapters`.
- **Code footprint:** 37 decompiled Java files.

## Integrations

- **Required dependents (4):** `attributefix` (`[21.1, 21.2)`), [botany-pots](botany-pots.md) (`[21.1, 21.2)`), [botany-trees](botany-trees.md) (`[21.1.8, 21.2)`), and [enchantment-descriptions](enchantment-descriptions.md) (`[21.1, 21.2)`).
- **Optional dependent (1):** `fallen-gems-affixes` (`[21.1.8,)`).

## Needs a runtime test

- None.

## Evidence

- Pack entry: `pack/mods/prickle.pw.toml` (`prickle-neoforge-1.21.1-21.1.11.jar`, `sha1:5174059ecf97340a0de5ef211b938de26c4eaa36`, CurseForge project `1023259`, file `6961457`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `prickle.mixins.json`, `prickle.neoforge.mixins.json`, `META-INF/services/*`.
- Decompiled source: `.cache/mod-reference/src/prickle/main/net/darkhax/pricklemc/neoforge/impl/NeoForgeMod.java`, `common/impl/PrickleMod.java`, and `common/api/config/ConfigManager.java`.
- Cross-jar dependency scan: `META-INF/neoforge.mods.toml` across 678 installed jars.
