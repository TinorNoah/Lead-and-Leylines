+++
path = "mods/resourcepackcached.pw.toml"
kind = "performance"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# ResourcePackCached

ResourcePackCached (`rpc`, `rpc-1.3.0+1.21-1.21.11-neoforge.jar`, `client` side, GPL-3.0 license, author `Furq`) keeps server resource packs loaded across rejoins so clients do not have to reload them each time they reconnect. It adds no blocks, items, entities, or world data (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `rpc-1.3.0+1.21-1.21.11-neoforge.jar` (`side = "client"`, `pack/mods/resourcepackcached.pw.toml`).
- **Existing docs:** Matches `docs/mods/performance.md:56` and `docs/audit_atm-10_phase4.md:52`.
- **Pack overrides:** None under `pack/config/`. Generated client runtime data file `config/rpc-data.json` defaults to `{"packs":[]}`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.167,)` and `minecraft` `[1.21,26.1)` (`side = "CLIENT"`). Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`rpc.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** Lists 4 client-side mixins (`ClientConfigurationListenerMixin`, `DownloadedPackSourceMixin`, `MinecraftMixin`, `ServerPackManagerMixin`) under `"mixins"` (common) instead of `"client"`. Safe in this pack because `side = "client"`.

## Evidence

- `pack/mods/resourcepackcached.pw.toml` (`rpc-1.3.0+1.21-1.21.11-neoforge.jar`, sha1 `8dfe611de5c551cb2d094df767896a52392ff931`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `rpc.mixins.json`, `META-INF/accesstransformer.cfg`.
- Client runtime file `config/rpc-data.json`.
- `docs/mods/performance.md:56`, `docs/audit_atm-10_phase4.md:52`.
