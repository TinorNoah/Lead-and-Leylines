+++
path = "mods/too-fast.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Too Fast

Too Fast (`toofast`, `toofast-1.21.0-0.4.3.6.jar`, `both` sides, author `Noobanidus`) disables the server's `"moved too quickly"` check so fast mobility abilities and vehicles do not rubberband players (`0` TSV rows, `7` jar files, `0` data, `0` assets, `2` decompiled Java files).

## In this pack

- **Build:** `toofast-1.21.0-0.4.3.6.jar` (`sha1:4a1f4307fc8dea95667fe88c8d39f87e2b370643`, CurseForge `550678` / file `6819714`, `side = "both"`, `pack/mods/too-fast.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "toofast"`, `version = "0.4.3.6"`, `displayName = "Too Fast"`, `pack_format = 8`, `0` access transformer lines. Note: `neoforge.mods.toml` writes `[[dependencies.TooFast]]` (mixed case vs `modId = "toofast"`) declaring `neoforge [21,)` and `minecraft [1.21,1.21.1)`.
- **Mixins (`toofast.mixins.json`, `required: true`, `defaultRequire = 1`):** `1` common (`MixinServerNetPlayHandler`), `0` client, `0` server.
- **Pack overrides / runtime config:** None shipped and none generated.

## Evidence

- `pack/mods/too-fast.pw.toml` (`toofast-1.21.0-0.4.3.6.jar`, sha1 `4a1f4307fc8dea95667fe88c8d39f87e2b370643`, CurseForge `550678` / `6819714`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `toofast.mixins.json`.
