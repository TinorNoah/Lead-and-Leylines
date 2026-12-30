+++
path = "mods/check-engine.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Check Engine

Check Engine (`checkengine`, `checkengine-neoforge-1.21.1-0.31.0.jar`, `both` sides, `MIT`, author `Uanme`) inspects modpacks at startup to diagnose broken, missing, and duplicate mods in plain English with no gameplay changes (`0` TSV rows, `333` jar files, `0` data, `0` assets, `132` main + `30` nested `checkengine-mod` decompiled Java files).

## In this pack

- **Build:** `checkengine-neoforge-1.21.1-0.31.0.jar` (`sha1:e39e6db2e3a33ce986501b67eb383c89ddc87c22`, CurseForge `1730396` / file `10414004`, `side = "both"`, `pack/mods/check-engine.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "checkengine"`, `version = "0.31.0"`, `displayName = "Check Engine"`, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.1.0,)` and `minecraft` `[1.21.1]`.
- **Pack override (`pack/config/checkengine-pack.properties`):** Sets `title_button=hide` to suppress the Modpack Health button on the title screen while keeping pre-launch checks active.
- **Doc drift:** `docs/mods/utility.md:88` still lists `checkengine-neoforge-1.21.1-0.18.1.jar`, whereas the installed jar is `0.31.0`.

## Evidence

- `pack/mods/check-engine.pw.toml` (`checkengine-neoforge-1.21.1-0.31.0.jar`, sha1 `e39e6db2e3a33ce986501b67eb383c89ddc87c22`, CurseForge `1730396` / `10414004`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `pack/config/checkengine-pack.properties`.
