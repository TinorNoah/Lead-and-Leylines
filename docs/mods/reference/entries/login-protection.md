+++
path = "mods/login-protection.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Login Protection

Login Protection (`logprot`, `logprot-1.21.1-3.6.jar`, `both` sides, `ARR`, author `Someaddon`) grants temporary invulnerability during login, respawn, and dimension transitions (`0` TSV rows, `15` jar files, `0` data, `0` assets, `10` decompiled Java files).

## In this pack

- **Build:** `logprot-1.21.1-3.6.jar` (`sha1:8898ea5203038aea97d1da86ef5146801c6d000d`, CurseForge `358304` / file `8824987`, `side = "both"`, `pack/mods/login-protection.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "logprot"`, `version = "3.6"`, `displayName = "Logprot"`, `pack_format = 4`, `0` access transformer lines.
- **Dependencies:** Requires `minecraft` `[1.21,1.30)` and `cupboard` `[1.21-1.4,)`.
- **Mixins (`logprot.mixins.json`, `required: false`, `defaultRequire = 1`):** `3` common (`DamageMixin`, `PlayerListMixin`, `ServerGamePacketListenerImplMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/config/`.
- **Runtime config (`.cache/mod-reference/server-config/logprot.json`):** Defaults: `invulTime: 1000` ticks (`50` s), `ignoreFallDamage: true`, `dimensionprotection: true`, `respawnprotection: true`, `debugOutput: false`.

## Evidence

- `pack/mods/login-protection.pw.toml` (`logprot-1.21.1-3.6.jar`, sha1 `8898ea5203038aea97d1da86ef5146801c6d000d`, CurseForge `358304` / `8824987`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `logprot.mixins.json`, and runtime `.cache/mod-reference/server-config/logprot.json`.
