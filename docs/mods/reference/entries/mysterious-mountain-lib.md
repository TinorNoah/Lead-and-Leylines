+++
path = "mods/mysterious-mountain-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Mysterious Mountain Lib

Mysterious Mountain Lib (`mysterious_mountain_lib`, `mysterious_mountain_lib-1.3.16-1.21.1.jar`, `both` sides, MIT License, authors `Syameimaru Zheng, SZKTAS`) is a shared library required by [Corn Delight](corn-delight.md) (`0` TSV rows, `3` lang keys).

## In this pack

- **Build:** `mysterious_mountain_lib-1.3.16-1.21.1.jar` (`sha1:b918b679ffb421de521def8597e4fd4ed97ccaf2`, CurseForge `368098` / file `9641628`, `side = "both"`, `pack/mods/mysterious-mountain-lib.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`) and `minecraft` (`[1.21.1,1.22)`).
- **Access transformer:** `META-INF/accesstransformer.cfg`.
- **Mixins (`mixins.mmlib.json`, `4` common, `0` client, `0` server):** `VillagerMixin`, `VillagerInvoker`, `TradeWithVillagerMixin`, `TradeWithVillagerInvoker`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`mysterious_mountain_lib-common.toml`):** `[general].welcome_info = false`.

## Technical behaviour

- **Legacy metadata & folders:** `pack.mcmeta` ships template `"examplemod resources"` with `pack_format = 6` (1.16.2 comment); jar data includes legacy plural `data/mmlib/tags/blocks/` (`4` files) and `data/loot/modifier/` (`3` files).

## Integrations

- **Consumers:** Required library for [Corn Delight](corn-delight.md).

## Evidence

- `pack/mods/mysterious-mountain-lib.pw.toml` (`mysterious_mountain_lib-1.3.16-1.21.1.jar`, sha1 `b918b679ffb421de521def8597e4fd4ed97ccaf2`, CurseForge `368098` / `9641628`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin list from dossier.
- Runtime config: `mysterious_mountain_lib-common.toml`.
