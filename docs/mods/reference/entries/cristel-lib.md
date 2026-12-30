+++
path = "mods/cristel-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Cristel Lib

Cristel Lib (`cristellib`, `cristellib-neoforge-1.21.1-3.1.7.jar`, `both` sides, `CC BY-NC-ND 4.0`, author `Cristelknight`) manages runtime structure placement/toggle configs and built-in datapack loading (`0` TSV rows, `107` outer jar files, `0` data, `3` assets, `110` decompiled Java files).

## In this pack

- **Build:** `cristellib-neoforge-1.21.1-3.1.7.jar` (`sha1:d250804b7ecea365bc736ec36ec6fc3f933917f1`, CurseForge `856996` / file `8241767`, `side = "both"`, `pack/mods/cristel-lib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "cristellib"`, `version = "3.1.7"`. Bundles `jankson 1.2.3`.
- **Dependencies:** Requires `neoforge` `[21.1,)` and `minecraft` `[1.21.1,)`; marks `t_and_t (,1.13.3]` and `expanded_ecosphere [0,3.4.3]` incompatible.
- **Mixins:** `cristellib.mixins.json` (`1` common) and `cristellib-common.mixins.json` (`1` client) = `2` total.
- **Runtime configs:** Generates per-mod structure placement and toggle JSON5 configs under `config/cristellib/`.

## Integrations

- **Required by:** [Towns and Towers](towns-and-towers.md) (`>= 3.1.7`).

## Evidence

- `pack/mods/cristel-lib.pw.toml` (`cristellib-neoforge-1.21.1-3.1.7.jar`, sha1 `d250804b7ecea365bc736ec36ec6fc3f933917f1`, CurseForge `856996` / file `8241767`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and `cristellib*.mixins.json`.
