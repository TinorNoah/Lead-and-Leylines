+++
path = "mods/crash-utilities.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Crash Utilities

Crash Utilities (`crashutilities`, `crashutilities-9.0.4.jar`, `both` sides, `MIT`, author `Darkere`) provides operator commands for debugging and repairing modded Minecraft issues (`0` TSV rows, `103` jar files, `0` data, `7` assets, `70` decompiled Java files).

## In this pack

- **Build:** `crashutilities-9.0.4.jar` (`sha1:5117a448b0611f60fbe743a4a631e431dd31740e`, CurseForge `371813` / file `5993450`, `side = "both"`, `pack/mods/crash-utilities.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "crashutilities"`, `version = "9.0.4"`, `displayName = "Crash Utilities"`, `pack_format = 5`, `11`-line access transformer, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.0.0-beta,)` and `minecraft` `[1.21,1.21.1)`.
- **Pack overrides:** None under `pack/config/`.
- **Runtime config (`.cache/mod-reference/server-config/crashutilities-server.toml`):** All automated background tasks stay disabled by default: `[Item Clear] enabled = false`, `[Memory Checker] enabled = false` (`heapdump = false`), `[Ftb Chunks] enabled = false`. Manual OP commands remain available on demand.

## Evidence

- `pack/mods/crash-utilities.pw.toml` (`crashutilities-9.0.4.jar`, sha1 `5117a448b0611f60fbe743a4a631e431dd31740e`, CurseForge `371813` / `5993450`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and runtime `.cache/mod-reference/server-config/crashutilities-server.toml`.
