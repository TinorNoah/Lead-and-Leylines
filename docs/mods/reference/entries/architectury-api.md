+++
path = "mods/architectury-api.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Architectury API

Architectury API (`architectury`, `architectury-13.0.12-neoforge.jar`, `both` sides, `GNU LGPLv3` / `LGPL-3`, author `shedaniel`) is the cross-platform abstraction library shared by the FTB suite and other multiplatform mods (`0` TSV rows, `1` data file, `0` asset files, `0` lang keys, `209` decompiled source files).

## In this pack

- **Build:** `architectury-13.0.12-neoforge.jar` (`sha1:646dace27624ac08ad8d229fe15f6601a8b7fbb2`, CurseForge `419699` / file `9608861`, `side = "both"`, `pack/mods/architectury-api.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "architectury"`, `version = "13.0.12"`, `pack_format = 6` (`"Architectury"`).
- **Dependencies:** Requires `minecraft` (`[1.21,)`, `BOTH`) and `neoforge` (`[21.0.110-beta,)`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** `311` lines exposing vanilla blocks, biomes, menus, screens, and render state shards.
- **Mixins (`17` common, `3` client, `0` server across `2` configs, `JAVA_16`, `defaultRequire = 1`):**
  - `architectury-common.mixins.json`: `9` common (`inject.MixinBlock`, `inject.MixinBucketItem`, `inject.MixinEntityType`, `inject.MixinFluid`, `inject.MixinFoodPropertiesBuilder`, `inject.MixinItem`, `inject.MixinItemProperties`, `inject.MixinLiquidBlock`, `MixinLightningBolt`).
  - `architectury.mixins.json` (plugin `dev.architectury.plugin.forge.ArchitecturyMixinPlugin`): `8` common (`neoforge.MixinBucketItem`, `neoforge.BucketItemAccessor`, `neoforge.LiquidBlockAccessor`, `neoforge.MixinChunkSerializer`, `MixinFallingBlockEntity`, `MixinInventory`, `MixinItemExtension`, `MixinLevelEvent`), `3` client (`client.MixinCommandSourceStack`, `MixinClientLevel`, `MixinMinecraft`).
- **Jar data:** `data/architectury/neoforge/biome_modifier/impl.json`.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- **Doc drift (`docs/mods/content.md:12`):** Still lists `architectury-13.0.11-neoforge.jar`; the pack installs `13.0.12`.
- Supersedes the older `architectury-neoforge-13.0.8.jar` bundled inside [AAA Particles](aaa-particles.md).

## Integrations

- **Used by:** The FTB suite ([FTB Library](ftb-library-forge.md), [FTB Chunks](ftb-chunks-forge.md), [FTB Essentials](ftb-essentials.md), and siblings), [ShatterLib | OctoLib](shatterbyte-lib.md), and other multiplatform mods.

## Evidence

- `pack/mods/architectury-api.pw.toml` (`architectury-13.0.12-neoforge.jar`, sha1 `646dace27624ac08ad8d229fe15f6601a8b7fbb2`, CurseForge `419699` / `9608861`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/accesstransformer.cfg` (`311` lines), `architectury-common.mixins.json`, and `architectury.mixins.json`.
