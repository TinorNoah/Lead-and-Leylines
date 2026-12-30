+++
path = "mods/aaa-particles.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# AAA Particles

AAA Particles (`aaa_particles`, `aaa_particles-neoforge-1.21.1-2.3.4.jar`, `both` sides, MIT License, author `ChloePrime`) embeds the Effekseer particle engine for Minecraft (`0` TSV rows, `0` data files, `8` asset files, `0` lang keys).

## In this pack

- **Build:** `aaa_particles-neoforge-1.21.1-2.3.4.jar` (`sha1:d8c7edd2cc8667ceeaf8e63865733048ae75eb5c`, CurseForge `979809` / file `9239339`, `side = "both"`, `pack/mods/aaa-particles.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `MANIFEST.MF`):** `modId = "aaa_particles"`, `version = "2.3.4"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.1.169,)`, `BOTH`) and `minecraft` (`[1.21, 1.21.2)`, `BOTH`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `dev.architectury:architectury-neoforge` `13.0.8` (`META-INF/jarjar/architectury-neoforge-13.0.8.jar`, `209` decompiled files), superseded by standalone [Architectury API](architectury-api.md) `13.0.12`.
- **Mixins (`2` common, `6` client, `0` server across `2` configs, `JAVA_17`, `defaultRequire = 1`):**
  - `aaa_particles-common.mixins.json`: common `MixinFileUtil`, `MixinResourceLocation`; client `client.ClientShutdownHookMixin`, `client.MixinGameRenderer`, `client.MixinGlDebug`, `client.MixinItemInHandRenderer`, `client.MixinLevelRenderer`, `client.MixinMinecraft`.
  - `aaa_particles.mixins.json`: empty (`0` entries).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/aaa_particles-client.toml`):** `[gc]` `enabled = false` (disables auto-releasing loaded effects under OS high memory pressure).

## Technical behaviour

- Coexists with `asyncparticles` (`docs/mods/performance.md:43`) and remains installed for Effekseer VFX rendering (`docs/mods/rules.md:89`, `docs/mods/deferred.md:101`).
- Retains commented `change.me.*` placeholder URLs in `META-INF/neoforge.mods.toml`.

## Integrations

- **Used by:** [Archaion: Echoes of the Fallen](archaion.md), `epicfight`, and `gunsmithlib`.
- **Bundled dep:** `architectury` `13.0.8` (superseded by standalone [Architectury API](architectury-api.md) `13.0.12`).

## Evidence

- `pack/mods/aaa-particles.pw.toml` (`aaa_particles-neoforge-1.21.1-2.3.4.jar`, sha1 `d8c7edd2cc8667ceeaf8e63865733048ae75eb5c`, CurseForge `979809` / `9239339`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/jarjar/metadata.json`, `aaa_particles-common.mixins.json`, and `aaa_particles.mixins.json`.
- Runtime `config/aaa_particles-client.toml`.
