+++
path = "mods/lmft.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Load My F***ing Tags (LMFT)

Load My F***ing Tags (`lmft`, `lmft-1.1.1+1.21.9-neoforge.jar`, `both` sides, `CC0-1.0`, author `Blodhgarm`) prevents broken or missing tag references from failing entire tag-file loads (`0` TSV rows, `22` jar files, `0` data, `1` asset, `10` decompiled Java files).

## In this pack

- **Build:** `lmft-1.1.1+1.21.9-neoforge.jar` (`sha1:492d597ca216f9d099be112e77a9a5c7ed138770`, CurseForge `656346` / file `7084444`, `side = "both"`, `pack/mods/lmft.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `META-INF/mods.toml`, `pack.mcmeta`):** `modId = "lmft"`, `version = "1.1.1+1.21.9"`, `displayName = "Load My F***ing Tags"`, `pack_format = 13`.
- **Dependencies:** Requires `neoforge` `[20,)` and `minecraft` `[1.20.2,)`.
- **Mixins (`lmft-common.mixins.json`, `required: true`, `defaultRequire = 1`):** `3` common (`MinecraftServerMixin`, `TagLoaderMixin`, `PlayerListMixin`); `lmft-neoforge.mixins.json` is empty (`0`/`0`/`0`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime config (`.cache/mod-reference/server-config/lmft.json`):** Defaults: `disableIngameError: false`, `showToOnlyPrivileged: false`.

## Evidence

- `pack/mods/lmft.pw.toml` (`lmft-1.1.1+1.21.9-neoforge.jar`, sha1 `492d597ca216f9d099be112e77a9a5c7ed138770`, CurseForge `656346` / `7084444`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `lmft-*.mixins.json`, and runtime `.cache/mod-reference/server-config/lmft.json`.
