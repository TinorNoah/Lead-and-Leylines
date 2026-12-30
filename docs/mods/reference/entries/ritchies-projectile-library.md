+++
path = "mods/ritchies-projectile-library.pw.toml"
kind = "library"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Ritchie's Projectile Library

Ritchie's Projectile Library (`ritchiesprojectilelib`, `ritchiesprojectilelib-2.1.2-mc.1.21.1-neoforge.jar`, `both` sides, MIT License, author `rbasamoyai`) provides projectile chunk-loading, precise motion syncing, burst sub-projectiles, and screen-shake/camera-modifier helpers (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `ritchiesprojectilelib-2.1.2-mc.1.21.1-neoforge.jar` (`sha1:ec2e4996f8bee8714173e603e379fef8a6901765`, CurseForge `1279407` / file `7587771`, `side = "both"`, `pack/mods/ritchies-projectile-library.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.206,)`) and `minecraft` (`1.21.1`) — both declared with Forge-style `mandatory = true`. No mod dependencies.
- **Mixins:**
  - `ritchiesprojectilelib.mixins.json` (`1` common, `0` client, `0` server): `ServerEntityMixin` on `ServerEntity` for precise motion syncing.
  - `ritchiesprojectilelib-forge.mixins.json`: empty (`0` common, `0` client, `0` server).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`ritchiesprojectilelib-server.toml`):**
  - `[server].maxChunksForceLoaded = 64` (range `> 0`; `0` = unlimited).
  - `[server].maxChunksLoadedEachTick = 32` (range `1 ~ 256`).
  - `[server].projectileChunkAge = 3` (ticks, range `1 ~ 20`).
  - `[server].entityLoadTimeout = 10` (ticks, range `1 ~ 200`).

## Technical behaviour

- **Source (`31` decompiled files):** Provides `ChunkManager` (projectile chunk loading), `ModScreenShakeHandler` and `NeoForgeCameraModifier` (screen shake and camera modifiers), `ProjectileBurst` (sub-projectiles, clip/collision contexts, and renderer), and custom packets (`ClientboundPreciseMotionSyncPacket`, `ClientboundShakeScreenPacket`, `ClientboundSyncBurstSubProjectilesPacket`, `ClientboundCheckChannelVersionPacket`).
- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 8`.

## Integrations

- **Consumers:** Required library for [Create Big Cannons](create-big-cannons.md).

## Evidence

- `pack/mods/ritchies-projectile-library.pw.toml` (`ritchiesprojectilelib-2.1.2-mc.1.21.1-neoforge.jar`, sha1 `ec2e4996f8bee8714173e603e379fef8a6901765`, CurseForge `1279407` / `7587771`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `ritchiesprojectilelib.mixins.json`, `ritchiesprojectilelib-forge.mixins.json`, and decompiled source tree under `.cache/mod-reference/src/ritchies-projectile-library/main/`.
- Runtime config: `ritchiesprojectilelib-server.toml`.
