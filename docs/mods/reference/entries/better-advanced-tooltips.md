+++
path = "mods/better-advanced-tooltips.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Better Advanced Tooltips

Better Advanced Tooltips (`betteradvancedtooltips`, `better-advanced-tooltips-2101.1.0-build.5.jar`, `client` only, MIT License, author `latvian.dev`) adds tag, data component, and related technical details to item tooltips in `F3+H` advanced tooltip mode (`0` TSV rows, `0` data files, `35` asset files, `5` lang keys, `9` decompiled source files).

## In this pack

- **Build:** `better-advanced-tooltips-2101.1.0-build.5.jar` (`sha1:5b73537b908764f2d3fd593a0f56a8b1b034bc50`, CurseForge `1637623` / file `8576077`, `side = "client"`, `pack/mods/better-advanced-tooltips.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `MANIFEST.MF`):** `modId = "betteradvancedtooltips"`, `version = "2101.1.0-build.5"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.1.199,)`, `CLIENT`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** `public net.minecraft.world.item.HangingEntityItem type`.
- **Mixins (`betteradvancedtooltips.mixins.json`, `defaultRequire = 1`, `maxShiftBy = 2`, `JAVA_21`):** `0` common, `2` client (`CreativeModeInventoryScreenMixin`, `ItemStackMixin`), `0` server.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- **Pack role (`docs/mods/rules.md:18`, `docs/mods/utility.md:118-119,145`):** Included specifically because `kubejs` (`377+`) requires it; stacks alongside `tooltipoverhaul` and `tagtooltips`.

## Integrations

- **Required by:** `kubejs` (`377+`).
- **Coexists with:** `tooltipoverhaul` (frame styling), `tagtooltips` (hold-key tag list).

## Evidence

- `pack/mods/better-advanced-tooltips.pw.toml` (`better-advanced-tooltips-2101.1.0-build.5.jar`, sha1 `5b73537b908764f2d3fd593a0f56a8b1b034bc50`, CurseForge `1637623` / `8576077`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, and `betteradvancedtooltips.mixins.json`.
- Decompiled source count (`9` files) from `.cache/mod-reference/kit/dossier/better-advanced-tooltips.md`.
