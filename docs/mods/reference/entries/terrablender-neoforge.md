+++
path = "mods/terrablender-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# TerraBlender (NeoForge)

TerraBlender (`terrablender`, `TerraBlender-neoforge-1.21.1-4.1.0.8.jar`, `both` sides, LGPLv3, author `Adubbz`, credits `Joseph T. McQuigg`) is a region-based biome injection library used across Overworld, Nether, and End biome mods in this pack. It registers **1** runtime placeholder biome (`terrablender:deferred_placeholder`).

Required dependencies: `neoforge` `[20.4,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack config overrides (`pack/config/terrablender.toml`, `docs/mods/configs.md:36`):**
  - `general.overworld_region_size = 6` (max; upstream default `3`).
  - `general.nether_region_size = 6` (max; upstream default `2`).
  - `end.{edge,highlands,island,midlands}_biome_size = 6` (max; upstream defaults `highlands = 4`, `midlands = 4`, `edge = 3`, `island = 2`).
  - Vanilla weights retained at `10` (`vanilla_overworld_region_weight`, `vanilla_nether_region_weight`, and all 4 vanilla End weights).
  - Goal: give each biome mod ([terralith](terralith.md), [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md), [regions-unexplored](regions-unexplored.md), vanilla) large continent-sized regions rather than speckled patches.

## Technical behaviour

- **Common mixins (`terrablender.mixins.json`, 10 common + 1 client; `terrablender_neoforge.mixins.json` is empty):**
  - Common: `MixinBiomeSource`, `MixinBuiltInRegistries`, `MixinChunkGenerator`, `MixinMultiNoiseBiomeSource`, `MixinNoiseBasedChunkGenerator`, `MixinNoiseGeneratorSettings`, `MixinParameterList`, `MixinPrimaryLevelData`, `MixinTheEndBiomeSource`, `MultiNoiseBiomeSourceAccess`.
  - Client: `MixinWorldOpenFlows`.
- **Data footprint:** `3` dimension type tags, `1` placeholder biome (`deferred_placeholder`).
- **Lang:** 2 keys (`0` tooltip/description/message/advancement keys).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Placeholder biome (1) | `terrablender:deferred_placeholder` | Internal TerraBlender placeholder biome (`temperature 0.5`). |

## Integrations

- **Downstream consumers:** [oh-the-biomes-weve-gone](oh-the-biomes-weve-gone.md), [yungs-cave-biomes](yungs-cave-biomes.md), plus optional compat in [biolith](biolith.md) (`MixinTBTheEndBiomeSource`) and [biomespy](biomespy.md) (`compat.terrablender.*`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `TerraBlender-neoforge-1.21.1-4.1.0.8.jar` (`META-INF/neoforge.mods.toml`, `terrablender.mixins.json`, `terrablender_neoforge.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/terrablender-neoforge/main/terrablender/config/TerraBlenderConfig.java`.
- Pack config: `pack/config/terrablender.toml`.
- Runtime data: `docs/mods/reference/data/terrablender-neoforge.tsv` (1 row).
