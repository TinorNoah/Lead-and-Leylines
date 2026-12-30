+++
path = "mods/bad-wither-no-cookie-reloaded.pw.toml"
kind = "client"
status = "verified"
evidence = ["source", "config"]
checked = 2026-12-29
gaps = []
+++

# Bad Wither No Cookie - Reloaded

Bad Wither No Cookie - Reloaded (`bwncr`, `bwncr-neoforge-1.21.1-3.20.4.jar`, `client` side, MIT license, authors `Kreezxil, Eleksploded`) cancels configured sound events on the client at `PlaySoundEvent` priority `LOWEST`. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `bwncr-neoforge-1.21.1-3.20.4.jar` (`side = "client"`, `pack/mods/bad-wither-no-cookie-reloaded.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives on the client at `config/bwncr-common.toml`.
- **Doc & blurb mismatch:** Both the catalog blurb and `docs/mods/utility.md:107` claim it *"Mutes wither, dragon, and raid music."* `SoundHandler.java` contains no raid sound or music filter — it silences the four built-in event groups below plus user entries in `silenceUs`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** `minecraft` `[1.21,1.22)`. No other dependencies, no mixins, no access transformer, no nested JarJar libraries.
- **Built-in sound cancellations (`SoundHandler.java`, `bwncr-common.toml` defaults):**
  - `silenceWither = true` — cancels `entity.wither.spawn` and `entity.wither.death` (case-insensitive on death).
  - `silenceTrader = true` — cancels `entity.wandering_trader.ambient` **and** `entity.llama.ambient` (the config comment only mentions the wandering trader).
  - `silenceDragon = true` — cancels `entity.ender_dragon.death`.
  - `silenceLightning = true` — cancels `entity.lightning_bolt.thunder`.
  - `silenceUs = [""]` — exact-match list of additional sound event names to cancel.
  - `debugMode = false` — logs every intercepted sound event and cancellation when `true`.
- **Client command (`NeoForgeListenCommand.java`):** Registers **`/bwncr listen`** (toggles printing every played sound event name to chat, or to the logger if no `LocalPlayer` is attached). Note that the comment in `bwncr-common.toml` incorrectly references `/listen`.
- **Config screen & registration (`BadwitherNoCookieNeoForge.java`):** Registers `BWNCR_Config.spec` as `ModConfig.Type.COMMON` (writes `bwncr-common.toml` even on client-only installs), attaches `IConfigScreenFactory` (`ConfigurationScreen::new`) and `SoundEventHandler::onSoundEvent` (`EventPriority.LOWEST`) only on `FMLEnvironment.dist.isClient()`.

## Evidence

- `pack/mods/bad-wither-no-cookie-reloaded.pw.toml` (`bwncr-neoforge-1.21.1-3.20.4.jar`, sha1 `dd7920e114fbd066986ea1028aa201a5e0742875`, `side = "client"`).
- Decompiled source (`8` files): `BadwitherNoCookieNeoForge.java`, `BWNCR_Config.java`, `SoundEventHandler.java`, `SoundHandler.java`, `NeoForgeListenCommand.java`, `ProxyPlaySoundEvent.java`.
- Client runtime config `config/bwncr-common.toml`.
- `docs/mods/utility.md:107`.
