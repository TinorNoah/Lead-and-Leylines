+++
path = "mods/mru.pw.toml"
kind = "library"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# MRU

MRU (`mru`, `mru-1.0.41+1.21.1-neoforge.jar`, `client` side, MIT license, authors `cassiancc, IMB11`) is a shared utility library for Cassian and IMB11's mods (used in this pack by Sounds). It adds no blocks, items, entities, or world data (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `mru-1.0.41+1.21.1-neoforge.jar` (`side = "client"`, `pack/mods/mru.pw.toml`).
- **License doc mismatch:** `docs/mods/utility.md:112` describes MRU as `(ARR)`, whereas `META-INF/neoforge.mods.toml` declares `license = "MIT"`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[2,)` and `minecraft` `1.21.1`. No access transformer and no nested JarJar libraries.
- **Mixins (`mru.mixins.json`, `JAVA_17`, `defaultRequire = 1`):** `7` common (`BlockMixin`, `FluidMixin`, `HolderDirectMixin`, `HolderMixin`, `ItemMixin`, `ResourceKeyMixin`, `TagKeyMixin`), `0` client, `0` server.

## Integrations

- **Required by:** [sound](sound.md) (Sounds).

## Evidence

- `pack/mods/mru.pw.toml` (`mru-1.0.41+1.21.1-neoforge.jar`, sha1 `c06ebac32fb438a1efc705a9d367c425cc86fa18`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `mru.mixins.json`.
- `docs/mods/utility.md:112`.
