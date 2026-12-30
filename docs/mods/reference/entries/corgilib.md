+++
path = "mods/corgilib.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# CorgiLib

CorgiLib (`corgilib`, `Corgilib-NeoForge-1.21.1-5.0.0.10.jar`, `both` sides, LGPLv3, author `Corgi Taco`, credits `Joseph T. McQuigg (JT122406)`) is a shared utility library required by [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md). It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.0,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/worldgen.md:14` still lists `5.0.0.9` while the installed jar is `5.0.0.10`.
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`corgilib-common.mixins.json`, 7 common + 1 client):**
  - Chunk/level hooks: `chunk.MixinChunkAccess` (`ChunkAccess`), `chunk.MixinChunkSerializer` (`ChunkSerializer`), `chunk.MixinLevelChunk` (`LevelChunk`), `MixinServerLevel` (`ServerLevel`).
  - Codec, entity & structure hooks: `DelegatingOpsMixin` (`DelegatingOps`), `MixinEntity` (`Entity`), `MixinStructureBlock` (`StructureBlock`).
  - Client: `client.MixinMouseHandler` (`MouseHandler`).
- **Lang:** 0 keys.

## Integrations

- **Downstream consumer:** [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Corgilib-NeoForge-1.21.1-5.0.0.10.jar` (`META-INF/neoforge.mods.toml`, `corgilib-common.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/corgilib/main/corgitaco/corgilib/mixin/` (all 8 mixin target classes checked).
