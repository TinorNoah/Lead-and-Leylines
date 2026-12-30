+++
path = "mods/asyncparticles.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# AsyncParticles

AsyncParticles (`asyncparticles`, `AsyncParticles-21.1.5.1-alpha.2-1.21.1.jar`, `client` side, `LGPL-3.0`, author `Harvey_Husky`) moves particle ticking and rendering work off the main client thread (`0` TSV rows, `961` jar files, `0` data, `11` assets, `605` main decompiled Java files).

## In this pack

- **Build:** `AsyncParticles-21.1.5.1-alpha.2-1.21.1.jar` (`sha1:6f210802264a6aae4590eca8f69269d435c6d26a`, CurseForge `1215753` / file `10355679`, `side = "client"`, `pack/mods/asyncparticles.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "asyncparticles"`, `version = "21.1.5.1-alpha.2"`, `displayName = "AsyncParticles"`, `pack_format = 15`, `71`-line access transformer. Bundles `mixinsquared-neoforge 0.3.7-beta.3`.
- **Dependencies:** Requires `neoforge` `[21.1,)` and `minecraft` `[1.21,1.21.1]`; declares `create` `(,6.0.9]` incompatible (`side = "CLIENT"`).
- **Mixins (registered NeoForge configs):** `145` active client mixins (`0` common, `0` server):
  - `neoforge-asyncparticles-common.mixins.json`: `119` client (plugin `neoforge.fun.qu_an.minecraft.asyncparticles.client.coremod.AsyncParticlesMixinPlugin`).
  - `neoforge-asyncparticles-neoforge.mixins.json`: `26` client (plugin `neoforge.fun.qu_an.minecraft.asyncparticles.client.coremod.neoforge.APMixinPluginNeoForge`).
  - `neoforge-asyncparticles.target-modifier.mixins.json`: `0` listed (plugin `ClassAdjusterMixinPlugin`).
  - The multi-loader jar also contains unused Fabric mixin configs (`fabric-asyncparticles-*.mixins.json`).
- **Pack overrides:** None under `pack/config/`.
- **Doc drift:** `docs/mods/performance.md:43` still lists `AsyncParticles-21.1.4.14-1.21.1.jar`, whereas the installed jar is `21.1.5.1-alpha.2`.

## Technical behaviour

- Offloads client particle simulation and vertex/rendering work onto worker threads using MixinSquared and a `ClassAdjusterMixinPlugin` target modifier.

## Integrations

- **AAA Particles / Particle Core:** Coexists with AAA Particles (Effekseer); Particle Core is excluded as incompatible (`docs/mods/deferred.md:12`, `docs/mods/performance.md:43`).

## Evidence

- `pack/mods/asyncparticles.pw.toml` (`AsyncParticles-21.1.5.1-alpha.2-1.21.1.jar`, sha1 `6f210802264a6aae4590eca8f69269d435c6d26a`, CurseForge `1215753` / `10355679`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, and `neoforge-asyncparticles-*.mixins.json`.
- `docs/mods/deferred.md:12` and `docs/mods/performance.md:43`.
