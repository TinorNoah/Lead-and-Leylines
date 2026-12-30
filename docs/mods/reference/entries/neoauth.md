+++
path = "mods/neoauth.pw.toml"
kind = "client"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# NeoAuth

NeoAuth (`neo_auth`, `NeoAuth-1.21.1-1.0.1.jar`, `client` side, MIT license, authors `Mrbysco, Axieum`) is a NeoForge port of AuthMe that lets players re-authenticate their Microsoft session from the multiplayer/disconnected screens without restarting the client. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `NeoAuth-1.21.1-1.0.1.jar` (`side = "client"`, `pack/mods/neoauth.pw.toml`).
- **Existing docs:** Matches `docs/mods/utility.md:85` and `docs/mods/phase2-followups.md:132` (notes `NeoAuth` is client-only while [login-protection](login-protection.md) is the server-side join hook).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.1,)` and `minecraft` `[1.21,1.22)`. Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`neoauth.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `0` common, `0` server, `7` client (`AbuseReportContextAccessor`, `DisconnectedScreenMixin`, `MinecraftClientAccessor`, `MultiplayerScreenMixin`, `RealmsGenericErrorScreenMixin`, `RealmsAvailabilityAccessor`, `SplashTextResourceSupplierAccessor`).

## Evidence

- `pack/mods/neoauth.pw.toml` (`NeoAuth-1.21.1-1.0.1.jar`, sha1 `1eeb2aad79e2d9bac1b1d793768eb0d3483358fe`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `neoauth.mixins.json`, `META-INF/accesstransformer.cfg`.
- `docs/mods/utility.md:85`, `docs/mods/phase2-followups.md:132`.
