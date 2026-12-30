+++
path = "mods/crash-assistant.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Crash Assistant

Crash Assistant (`crash_assistant`, `CrashAssistant-neoforge-1.20.6-1.21.4-1.11.12.jar`, `client` side, `KostromDan's Modded Minecraft License (Version 1.1.3)`, author `KostromDan`) displays a post-crash GUI collecting logs, crash reports, and `hs_err` dumps for easy analysis and upload (`0` TSV rows, `704` outer jar files, `0` data, `0` assets, `425` main decompiled Java files).

## In this pack

- **Build:** `CrashAssistant-neoforge-1.20.6-1.21.4-1.11.12.jar` (`sha1:ec9e35065ce3a49ecec6bd6ff7fec6992476f7bb`, CurseForge `1154099` / file `8636685`, `side = "client"`, `pack/mods/crash-assistant.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "crash_assistant"`, `version = "1.11.12"`, `displayName = "Crash Assistant"`, `pack_format = 8`.
- **Bundled jar-in-jar:** `app.jar` (`369` decompiled files) and `crash_assistant-neoforge.jar` (`11` decompiled files).
- **Mixins (inside `META-INF/jarjar/crash_assistant-neoforge.jar`):** `crash_assistant.mixins.json` (`2` client: `MinecraftMixin`, `TitleScreenMixin`) + `crash_assistant.neoforge.mixins.json` (`1` client: `LoadingErrorScreenMixin`) = `3` client mixins.
- **Pack overrides:** None under `pack/config/`. Client-only helper (`docs/mods/performance.md:38`).

## Evidence

- `pack/mods/crash-assistant.pw.toml` (`CrashAssistant-neoforge-1.20.6-1.21.4-1.11.12.jar`, sha1 `ec9e35065ce3a49ecec6bd6ff7fec6992476f7bb`, CurseForge `1154099` / `8636685`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and nested mixin JSONs inside `crash_assistant-neoforge.jar`.
