+++
path = "mods/biolith.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Biolith

Biolith (`biolith`, `biolith-neoforge-3.0.14.jar`, `both` sides, LGPL-3.0, authors `TerraformersMC`, `gniftygnome`) is Terraformers' world generation and biome placement library, used in this pack by [subterrous](subterrous.md) alongside [terrablender-neoforge](terrablender-neoforge.md). It registers **0** items, blocks, entities, biomes, or data files.

Required dependencies: `neoforge` `[21.1.22,)`, `minecraft` `[1.21.1,1.21.2)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Consumer:** Required/used by [subterrous](subterrous.md) for biome placement alongside TerraBlender.
- **No generated configs:** Zero config files under `.cache/mod-reference/server-config/`.

## Technical behaviour

- **Common mixins (`biolith.mixins.json`, 13 common):** `MixinBiomeSource`, `MixinChunkGeneratorSettings`, `MixinDimensionOptions`, `MixinMinecraftServer`, `MixinMultiNoiseBiomeSource`, `MixinMultiNoiseBiomeSourceParameterList`, `MixinNoiseHypercube`, `MixinParameterRange`, `MixinPlacedFeatureIndexer`, `MixinSearchTree`, `MixinServerWorld`, `MixinSurfaceBuilder`, `MixinTheEndBiomeSource`.
- **NeoForge conditional mixins (`biolith.neoforge.mixins.json`, 4 common):** Gated by `BiolithNeoForgeMixinConfigPlugin`:
  - `MixinMBBiomeSource` — active only when `moderner_beta` is loaded (absent in this pack).
  - `MixinTBTheEndBiomeSource` (`priority = 900`) — active because `terrablender` is loaded; injects into `TheEndBiomeSource.getNoiseBiome` with a `ThreadLocal` bypass to route End biome replacement through `BiomeCoordinator.END`.
  - `MixinNeoChunkGenerator` and `MixinSaveLoader` — always active.
- **Debug command:** Ships lang strings for `/biolith help` and `/biolith describe [at (<entity>|<position>)]`, printing vanilla/data, TerraBlender, Moderner Beta, replacement, and sub-biome selection plus noise values.
- **Lang:** 19 keys (13 command/description keys).

## Integrations

- **Downstream consumer:** [subterrous](subterrous.md).
- **TerraBlender compat:** [terrablender-neoforge](terrablender-neoforge.md) triggers `MixinTBTheEndBiomeSource`.

## Needs a runtime test

- Verify End biome placement has no unintended interference between Biolith's `MixinTheEndBiomeSource` / `MixinTBTheEndBiomeSource` (`priority = 900`), [mythic-upgrades](mythic-upgrades.md)'s `MixinTheEndBiomeSource`, and [nullscape](nullscape.md).

## Evidence

- Jar metadata: `biolith-neoforge-3.0.14.jar` (`META-INF/neoforge.mods.toml`, `biolith.mixins.json`, `biolith.neoforge.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/biolith/main/com/terraformersmc/biolith/impl/mixin/` (`BiolithNeoForgeMixinConfigPlugin.java`, `MixinTBTheEndBiomeSource.java`).
- Lang: `.cache/mod-reference/kit/lang/biolith.json` (19 keys).
