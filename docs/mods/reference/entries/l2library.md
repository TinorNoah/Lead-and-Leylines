+++
path = "mods/l2library.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# L2 Library

L2 Library (`l2library`, `l2library-3.0.11.jar`, `both` sides, `LGPL-2.1`, author `lcy0x1`) is the shared foundation library for L2 mods (`0` TSV rows, `0` data files, `4` asset files, `6` lang keys, `32` main decompiled source files).

## In this pack

- **Build:** `l2library-3.0.11.jar` (`sha1:0b6e8f06dd3a48d80fa93f655b6450a2bb30b7b6`, CurseForge `620203` / file `10053454`, `side = "both"`, `pack/mods/l2library.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "l2library"`, `version = "3.0.11"`, `pack_format = 8` (`"examplemod resources"`), `52`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Requires `neoforge` (`[21.1.4,)`, `BOTH`) and `minecraft` (`[1.21.1,1.22)`, `BOTH`).
- **Bundled jar-in-jar mods/libs:** `l2core` (`3.0.9+2`, `196` decompiled files), `l2damagetracker`, `l2itemselector`, `l2menustacker`, `l2tabs`, and `Registrate-MC1.21-1.3.0+67` (`65` decompiled files).
- **Mixins (`l2library.mixins.json`, `defaultRequire = 1`):** `4` common (`AbstractArrowMixin`, `EntityMixin`, `LightningBoltMixin`, `SmithingTransformRecipeMixin`), `1` client (`ClientLocalPlayerMixin`), `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/l2configs/l2library-server.toml`):** `restoreFullHealthOnRespawn = true`.

## Technical behaviour

- Aggregates L2's core registry, damage-tracking, UI tab, menu-stacking, and config infrastructure (`config/l2configs/`) in a single library jar.

## Integrations

- **Used by:** [Modular Golems](modulargolems.md), [Golem Magicka](golem-magicka.md).

## Evidence

- `pack/mods/l2library.pw.toml` (`l2library-3.0.11.jar`, sha1 `0b6e8f06dd3a48d80fa93f655b6450a2bb30b7b6`, CurseForge `620203` / `10053454`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `l2library.mixins.json`, and runtime `.cache/mod-reference/server-config/l2configs/l2library-server.toml`.
