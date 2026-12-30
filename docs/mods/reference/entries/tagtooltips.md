+++
path = "mods/tagtooltips.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# TagTooltips

TagTooltips (`tagtooltips`, `tagtooltips-neoforge-1.21.1-1.2.0.jar`, `client` only, `CC BY-NC-SA 4.0`, author `Jagm`) lists an item's tags in its tooltip while holding the configured key (semicolon by default) (`0` TSV rows, `0` data files, `2` asset files, `10` lang keys, `2` decompiled source files).

## In this pack

- **Build:** `tagtooltips-neoforge-1.21.1-1.2.0.jar` (`sha1:314fb76a189825fbdc032e18c0ecb714a3992bfd`, CurseForge `899941` / file `6418051`, `side = "client"`, `pack/mods/tagtooltips.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "tagtooltips"`, `version = "1.2.0"`, `clientSideOnly = true`, `pack_format = 8` (`"Tag Tooltips"`).
- **Dependencies:** Requires `neoforge` (`[21.1.145,)`, `CLIENT`) and `minecraft` (`[1.21.1, 1.21.4)`, `CLIENT`).
- **Mixins:** Declares `tagtooltips.mixins.json` (`JAVA_18`) and `tagtooltips.neoforge.mixins.json` (`JAVA_21`); both are empty (`0` entries) and retain the template package `com.example.examplemod.mixin`.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- **License discrepancy (`docs/mods/utility.md:66`):** `utility.md` records `CC-BY-SA-4.0`, whereas `META-INF/neoforge.mods.toml` inside the jar declares `CC BY-NC-SA 4.0`.
- **Metadata hygiene:** Retains commented `change.me.*` placeholder URLs in `neoforge.mods.toml` and `com.example.examplemod.mixin` in both empty mixin configs.

## Integrations

- Coexists with `tooltipoverhaul` (renders item tags inside the tooltip frame per `docs/mods/utility.md:66`).

## Evidence

- `pack/mods/tagtooltips.pw.toml` (`tagtooltips-neoforge-1.21.1-1.2.0.jar`, sha1 `314fb76a189825fbdc032e18c0ecb714a3992bfd`, CurseForge `899941` / `6418051`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, `tagtooltips.mixins.json`, and `tagtooltips.neoforge.mixins.json`.
