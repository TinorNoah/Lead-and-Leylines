+++
path = "mods/chunk-sending-forge-fabric.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config", "code"]
checked = 2026-12-30
gaps = []
+++

# Chunk Sending

Chunk Sending (`chunksending`, `chunksending-1.21-4.1.jar`, `both` sides, `ARR`, author `Someaddon`) throttles chunk-batch delivery, prioritizes chunks in the player's view direction, optionally reuses serialized chunk packets across players, and slows item-frame map updates (`0` TSV rows, `0` data files, `1` asset file, `14` decompiled Java files).

## In this pack

- **Build:** `chunksending-1.21-4.1.jar` (`sha1:bb408feaf8f1e7b9f375475f87a4d96fe781af71`, CurseForge `831663` / file `9051336`, `side = "both"`, `pack/mods/chunk-sending-forge-fabric.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "chunksending"`, `version = "4.1"`, `displayName = "chunksending mod"`, `pack_format = 6` (`"examplemod resources"`), `0` access transformer lines.
- **Dependencies:** Requires `minecraft` `[1.21,1.30)` and `cupboard` `[1.21-1.4,)`.
- **Mixins (`chunksending.mixins.json`, `required: false`, `defaultRequire = 1`, plugin `com.chunksending.mixin.MixinConfig`):** `7` common mixins (`0` client, `0` server): `PlayerChunkSenderMixin`, `cache.ChunkAccessPacketCacheMixin`, `cache.ChunkHolderPacketCacheMixin`, `cache.ChunkMapPacketCacheMixin`, `cache.LevelChunkPacketCacheMixin`, `cache.PlayerChunkSenderPacketCacheMixin`, `map.ServerEntityMapMixin`.
- **Pack override (`pack/config/chunksending.json`, `version: 1`):** Pins all mod defaults so updates cannot silently shift join-time network load:
  - `chunkBatching`: `maxChunksPerTick: 15` (`x3` in singleplayer), `maxChunksPerTickAll: 80`, `maxUnacknowledgedChunkBatches: 5` (vanilla `10`), `desiredChunksPerTickModifier: 0.8` (vanilla `1.0`), `prioritizeDirection: true`, `cacheChunkPackets: true`, `enableSinglePlayer: true`.
  - `ItemFrameMaps`: `enabled: true`, `itemFrameMapUpdateInterval: 100` ticks (vanilla `10`), `itemFrameMapUpdateNearbyInterval: 20` ticks (vanilla `10`).
  - `debugLogging.debugLogging: false`.

## Technical behaviour

- `MixinConfig.shouldApplyMixin` gates `map.ServerEntityMapMixin` on `itemFrameMapImprovements` and gates all `cache.*` mixins on `cacheChunkPackets`. Both are active with the pack's pinned config.
- Caps per-player and global per-tick chunk delivery and halves unacknowledged chunk batches to avoid saturating slow connections during login.

## Integrations

- **Connectivity:** `pack/config/chunksending.json` documents that these conservative chunk-batching limits keep registry-heavy joins inside the `300`-second `logintimeout`/`disconnectTimeout` set in `pack/config/connectivity.json`.
- **Cupboard:** Required shared dependency (`docs/mods/performance.md:35`).

## Evidence

- `pack/mods/chunk-sending-forge-fabric.pw.toml` (`chunksending-1.21-4.1.jar`, sha1 `bb408feaf8f1e7b9f375475f87a4d96fe781af71`, CurseForge `831663` / `9051336`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `chunksending.mixins.json`, and `MixinConfig.java`.
- `pack/config/chunksending.json`.
