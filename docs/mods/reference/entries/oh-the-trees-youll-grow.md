+++
path = "mods/oh-the-trees-youll-grow.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Oh The Trees You'll Grow

Oh The Trees You'll Grow (`ohthetreesyoullgrow`, `Oh-The-Trees-Youll-Grow-neoforge-1.21.1-5.3.6.jar`, `both` sides, LGPLv3, author `Corgi Taco`, credits `Joseph T. McQuigg (JT122406)`) is a tree-generation library allowing trees built from Minecraft structure template `.nbt` files. It is required by [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md). It registers **0** items, blocks, entities, or biomes.

Required dependencies: `neoforge` `[21.0,)`, `minecraft` `[1.21,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/worldgen.md:15` still lists `5.3.2` while the installed jar is `5.3.6`.
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`ohthetreesyoullgrow.mixins.json`, 5 common, 0 client):** `MixinServerLevel` (`ServerLevel`), `chunk.MixinChunkAccess` (`ChunkAccess`), `chunk.MixinChunkSerializer` (`ChunkSerializer`), `chunk.MixinLevelChunk` (`LevelChunk`), `chunk.MixinRegionFileStorage` (`RegionFileStorage`).
- **Data footprint:** `13` `.nbt` structures, `13` configured features, `6` placed features, `5` `worldgen/features` entries.
- **Lang:** 0 keys.

## Integrations

- **Downstream consumer:** [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md) (requires `[5.3.5,)`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `Oh-The-Trees-Youll-Grow-neoforge-1.21.1-5.3.6.jar` (`META-INF/neoforge.mods.toml`, `ohthetreesyoullgrow.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/oh-the-trees-youll-grow/main/dev/corgitaco/ohthetreesyoullgrow/mixin/` (all 5 mixin target classes checked).
