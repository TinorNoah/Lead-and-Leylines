+++
path = "mods/fix-gpu-memory-leak.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# fix GPU memory leak

fix GPU memory leak (`gpumemleakfix`, `gpumemleakfix-1.21-1.8.jar`, `client` side, `ARR`, author `Someaddon`) cleans up leaked OpenGL framebuffer objects and textures when `RenderTarget` instances are garbage-collected without calling `destroyBuffers()` (`0` TSV rows, `9` jar files, `0` data, `0` assets, `4` decompiled Java files).

## In this pack

- **Build:** `gpumemleakfix-1.21-1.8.jar` (`sha1:1894d2f0dd0c275aea0f1a6265ebd5715569c208`, CurseForge `882495` / file `5513549`, `side = "client"`, `pack/mods/fix-gpu-memory-leak.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "gpumemleakfix"`, `version = "1.8"`, `displayName = "Gpu memory leak fix"`, `pack_format = 9`, `0` access transformer lines.
- **Dependencies:** Requires `minecraft` `[1.21,1.30)` and `cupboard` `[1.21-1.4,)`.
- **Mixins (`gpumemleakfix.mixins.json`, `required: false`, `defaultRequire = 1`):** `1` client (`RenderTargetMixin`, `docs/mods/performance.md:70`), `0` common, `0` server.
- **Pack overrides / runtime config:** None shipped and none generated.

## Evidence

- `pack/mods/fix-gpu-memory-leak.pw.toml` (`gpumemleakfix-1.21-1.8.jar`, sha1 `1894d2f0dd0c275aea0f1a6265ebd5715569c208`, CurseForge `882495` / `5513549`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `gpumemleakfix.mixins.json`.
