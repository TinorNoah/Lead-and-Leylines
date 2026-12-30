+++
path = "mods/no-chat-reports.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# No Chat Reports

No Chat Reports (`nochatreports`, `NoChatReports-NEOFORGE-1.21.1-v2.9.1.jar`, `both` sides, WTFPL license, author `Aizistral`) strips cryptographic signatures from player chat messages to prevent account-linked chat reporting and adds optional telemetry disabling and client-side chat encryption. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `NoChatReports-NEOFORGE-1.21.1-v2.9.1.jar` (`side = "both"`, `pack/mods/no-chat-reports.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime configs live under `config/NoChatReports/` (`NCR-Common.json` on both sides; `NCR-Client.json`, `NCR-Encryption.json`, and `NCR-ServerPreferences.json` on clients).

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.0,)` and `minecraft` `[1.21,)`. Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`JAVA_21`, `defaultRequire = 1`, `32` total):**
  - `mixins/common/nochatreports.mixins.json` (refmap `nochatreports.refmap.json`): `7` common (`common.MixinServerStatus`, `common.MixinFriendlyByteBuf`, `server.MixinServerboundChatPacket`, `server.MixinServerCommonPacketListenerImpl`, `server.MixinPlayerList`, `server.MixinServerboundChatSessionUpdatePacket`, `server.MixinServerboundChatCommandSignedPacket`), `21` client (`MixinOptions`, `MixinChatListener`, `MixinChatOptionsScreen`, `MixinYggdrasilUserApiService`, `MixinPlayerEntry`, `MixinChatScreen`, `MixinConnectScreen`, `MixinJoinMultiplayerScreen`, `MixinGuiMessageTag`, `MixinToastComponent`, `MixinRealmsConnect`, `MixinServerData`, `MixinServerStatusPinger$1`, `MixinOnlineServerEntry`, `MixinChatComponent`, `MixinGuiMessageTagIcon`, `MixinTitleScreen`, `MixinMinecraft`, `MixinClientPacketListener`, `MixinRowHelper`, `AccessorClientPacketListener`), `1` server (`server.MixinDedicatedServer`).
  - `mixins/neoforge/nochatreports-neoforge.mixins.json`: `0` common, `3` client (`client.MixinClientConnection`, `client.MixinClientHandshakePacketListenerImpl`, `client.MixinClientPacketListener`), `0` server.
- **Runtime config defaults (`config/NoChatReports/`):**
  - `NCR-Common.json`: `demandOnClient = false`, `convertToGameMessage = true`, `addQueryData = true`, `enableDebugLog = false`.
  - `NCR-Client.json`: `defaultSigningMode = "PROMPT"`, `enableMod = true`, `showNCRButton = true`, `showReloadButton = true`, `verifiedIconEnabled = true`, `showServerSafety = true`, `hideInsecureMessageIndicators = true`, `hideModifiedMessageIndicators = true`, `hideSystemMessageIndicators = true`, `hideWarningToast = true`, `hideSigningRequestMessage = false`, `alwaysHideReportButton = false`, `skipRealmsWarning = false`, `disableTelemetry = true`, `removeTelemetryButton = true`, `demandOnServer = false`.
  - `NCR-Encryption.json`: `enableEncryption = false`, `encryptPublic = true`, `showEncryptionButton = true`, `showEncryptionIndicators = true`, `algorithmName = "AES/CFB8+Base64"`, `16` `encryptableCommands`, plus an auto-generated local `encryptionKey` (omitted here).
  - `NCR-ServerPreferences.json`: `signingModes = {}`.

## Evidence

- `pack/mods/no-chat-reports.pw.toml` (`NoChatReports-NEOFORGE-1.21.1-v2.9.1.jar`, sha1 `9edfc7861277ff661141304dc8216f83eacdd9af`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `mixins/common/nochatreports.mixins.json`, `mixins/neoforge/nochatreports-neoforge.mixins.json`, `META-INF/accesstransformer.cfg`.
- Runtime configs: `config/NoChatReports/NCR-{Common,Client,Encryption,ServerPreferences}.json`.
