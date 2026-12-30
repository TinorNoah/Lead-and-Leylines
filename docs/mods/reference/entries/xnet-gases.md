+++
path = "mods/xnet-gases.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# XNet Gases

XNet Gases (`xnetgases`, `xnetgases-1.21.1-6.0.2.jar`, `both` sides, `MIT`, author(s) `Terrails`) adds Mekanism chemical/gas channel support to XNet networks (`0` TSV rows, `33` jar entries, `0` data, `1` assets).

## In this pack

- **Build:** `xnetgases-1.21.1-6.0.2.jar` (`sha1:fdc4099865551cb4a68e493dc5c933a8da819dfe`, CurseForge `383182` / file `7561388`, `side = "both"`, `pack/mods/xnet-gases.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "xnetgases"`, `version = "manifest-substituted"`, `displayName = "XNet Gases"`.
- **Declared non-loader dependencies:** `mekanism` (required, `[1.21.1-10,)`), `xnet` (required, `[1.21-7,)`).
- **Mixins:** None.
- **Runtime config:** `config/xnetgases.toml`.

## Integrations

- **Requires:** [XNet](xnet.md) and Mekanism.

## Evidence

- `pack/mods/xnet-gases.pw.toml` (`xnetgases-1.21.1-6.0.2.jar`, sha1 `fdc4099865551cb4a68e493dc5c933a8da819dfe`, CurseForge `383182` / file `7561388`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/xnetgases.toml`.
