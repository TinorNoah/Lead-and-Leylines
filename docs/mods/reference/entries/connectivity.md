+++
path = "mods/connectivity.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Connectivity

Connectivity (`connectivity`, `connectivity-1.21.1-7.7.jar`, `both` sides, `ARR`, author `Someaddon`) removes vanilla packet/login size caps, raises login and disconnect read timeouts, suppresses chat-verification disconnects, and filters malformed network traffic (`0` TSV rows, `78` jar files, `0` data, `0` assets, `60` decompiled Java files).

## In this pack

- **Build:** `connectivity-1.21.1-7.7.jar` (`sha1:b4900c9a46123e2c7d6bfd653abbced92aab560b`, CurseForge `470193` / file `9008904`, `side = "both"`, `pack/mods/connectivity.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "connectivity"`, `version = "7.7"`, `displayName = "Connectivity Mod"`, `pack_format = 6`, `6`-line access transformer.
- **Dependencies:** Requires `neoforge` `[20,)`, `minecraft` `[1.21,1.30)`, and `cupboard` `[1.21-1.4,)`.
- **Mixins (`connectivity.mixins.json`, `required: false`, `defaultRequire = 0`, plugin `com.connectivity.mixin.MixinConfig`):** `27` common + `1` client = `28` mixins (`0` server).
- **Pack override (`pack/config/connectivity.json`):** Raises `logintimeout: 300` (default `120` s) and `disconnectTimeout: 300` (default `60` s) so registry-heavy modded joins do not time out (`docs/mods/configs.md:18`). Keeps `disableLoginLimits: true`, `disablePacketLimits: true`, `disableChatVerificationDisconnect: true`, `debugPrintMessages: false`, `packetHistoryMinutes: 5`, and `malformedtraffic.enabled: true` (`proxywhitelist: []`).

## Integrations

- **Chunk Sending & JVM timeout:** Paired with [Chunk Sending](chunk-sending-forge-fabric.md) (`pack/config/chunksending.json`) and `-Dneoforge.readTimeout=300` in `pack/user_jvm_args.txt`.
- **Cupboard:** Required shared dependency.

## Evidence

- `pack/mods/connectivity.pw.toml` (`connectivity-1.21.1-7.7.jar`, sha1 `b4900c9a46123e2c7d6bfd653abbced92aab560b`, CurseForge `470193` / `9008904`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `connectivity.mixins.json`, and `pack/config/connectivity.json`.
