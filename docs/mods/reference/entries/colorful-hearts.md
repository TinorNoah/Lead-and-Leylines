+++
path = "mods/colorful-hearts.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Colorful Hearts

Colorful Hearts (`colorfulhearts`, `colorfulhearts-neoforge-1.21.1-10.5.9.jar`, `client` side, MIT license, author `Terrails`) condenses extra vanilla health and absorption heart rows into a single row using color-coded heart tiers. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `colorfulhearts-neoforge-1.21.1-10.5.9.jar` (`side = "client"`, `pack/mods/colorful-hearts.pw.toml`).
- **Existing docs:** Matches `docs/mods/utility.md:67` (`colorfulhearts-neoforge-1.21.1-10.5.9.jar`, `client`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives on the client at `config/colorfulhearts.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0,)` and `minecraft` `[1.21,)`, `side = "CLIENT"`. Sets `displayTest = "IGNORE_ALL_VERSION"`. Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`JAVA_17`, `defaultRequire = 1`):**
  - `colorfulhearts-common.mixins.json`: `0` common, `0` server, `1` client (`PlayerTabOverlayMixin`).
  - `colorfulhearts.mixins.json` (guarded by `NeoMixinPlugin`): `0` common, `0` server, `2` client compat mixins (`compat.appleskin.HUDOverlayHandlerAccessor`, `compat.farmersdelight.HUDOverlaysMixin`).
- **Runtime config defaults (`colorfulhearts.toml`):**
  - `[health]`: `vanillaHearts = true`, 10-tier `colors` palette per 10 hearts above default red (`#F06E14` through `#EBEBFF`), `poisonedColors = ["#739B00"]`, `witheredColors = ["#0F0F0F"]`, `frozenColors = ["#3E70E6"]`.
  - `[absorption]`: `vanillaHearts = true`, 10-tier `colors` palette (`#E1FA9B` through `#EBFFFA`), `poisonedColors = ["#BFF230", "#7AA15A"]`, `witheredColors = ["#787061", "#73625C"]`, `frozenColors = ["#90D136", "#36D183"]`.

## Integrations

- **Optional HUD compat (via `NeoMixinPlugin`):** [appleskin](appleskin.md) (`HUDOverlayHandlerAccessor`) and [farmers-delight](farmers-delight.md) (`HUDOverlaysMixin`).

## Evidence

- `pack/mods/colorful-hearts.pw.toml` (`colorfulhearts-neoforge-1.21.1-10.5.9.jar`, sha1 `ec63110d126cf95dabe220116bd394e701265de7`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `colorfulhearts-common.mixins.json`, `colorfulhearts.mixins.json`, `META-INF/accesstransformer.cfg`.
- Client runtime config `colorfulhearts.toml`.
- `docs/mods/utility.md:67`.
