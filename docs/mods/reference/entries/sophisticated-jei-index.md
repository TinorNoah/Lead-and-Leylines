+++
path = "mods/sophisticated-jei-index.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Sophisticated JEI Index

Sophisticated JEI Index (`sophisticated_jei_index`, `sophisticated_jei_index-1.2.5-1.21.1.jar`, `client` side in packwiz, `MIT`, author `amicbeam`) lets JEI recipe transfer pull ingredients directly from equipped Sophisticated Backpacks (`0` TSV rows, `81` jar files, `2` data, `4` assets, `54` decompiled Java files).

## In this pack

- **Build:** `sophisticated_jei_index-1.2.5-1.21.1.jar` (`sha1:db0d9ecf4346c49eec0cdd5b48e2ba5c558d20b6`, CurseForge `1482785` / file `9926569`, `side = "client"`, `pack/mods/sophisticated-jei-index.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "sophisticated_jei_index"`, `version = "1.2.5"`, `pack_format = 15`.
- **Mixins (plugin `com.sbjeiindex.mixin.SBJEIIndexMixinPlugin`, `17` common + `8` client = `25` total):** `sophisticated_jei_index.mixins.json` (`8` common + `2` client), `ae2` (`2` common), `bd` (`2` common + `3` client), `emi` (`1` common + `3` client), `rs` (`2` common), and `ts` (`2` common).
- **Side note:** Shipped `side = "client"` in packwiz while `sophisticated_jei_index.mixins.json` declares common/server recipe-transfer packet mixins (`PacketRecipeTransferMixin`, etc.).

## Integrations

- **Integrates:** JEI and AE2 with [Sophisticated Backpacks](sophisticated-backpacks.md).

## Evidence

- `pack/mods/sophisticated-jei-index.pw.toml` (`sophisticated_jei_index-1.2.5-1.21.1.jar`, sha1 `db0d9ecf4346c49eec0cdd5b48e2ba5c558d20b6`, CurseForge `1482785` / file `9926569`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and all `6` `sophisticated_jei_index*.mixins.json` files.
