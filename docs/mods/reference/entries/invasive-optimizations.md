+++
path = "mods/invasive-optimizations.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config", "code"]
checked = 2026-12-30
gaps = []
+++

# Invasive Optimizations

Invasive Optimizations (`invasiveopts`, `invasiveopts-1.0.27.jar`, `both` sides, `MIT`, author `Qther`) applies targeted hot-path mixins to vanilla stacks and third-party mods (`0` TSV rows, `0` data files, `1` asset file, `61` main + `16` bundled `conditional-mixin-neoforge-0.6.4` + `2` bundled `mixinsquared-neoforge-0.3.7-beta.2` = `79` decompiled Java files).

## In this pack

- **Build:** `invasiveopts-1.0.27.jar` (`sha1:42b33c8d7f1f84a4f17d9cebd679d94502b2e88b`, CurseForge `1528432` / file `9661447`, `side = "both"`, `pack/mods/invasive-optimizations.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "invasiveopts"`, `version = "1.0.27"`, `displayName = "Invasive Optimizations"`, `2`-line access transformer. Note that `neoforge.mods.toml` marks required `neoforge` `[21,)` and `minecraft` `[1.21.1,1.22)` as `side = "SERVER"`, while packwiz ships `side = "both"` so singleplayer matches the server.
- **Dependencies:** Optional `AFTER` dependencies on `botanypots`, `pipez`, `mekanism`, `xycraft_machines`, `pastel`, `create`, `accessories`, `ae2`, and `oritech`.
- **Mixins (`invasiveopts.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `dev.qther.invasiveopts.mixin.InvasiveMixinPlugin`):** `45` common mixins (`0` client, `0` server): `4` vanilla (`FluidMixin`, `FluidStackMixin`, `ItemMixin`, `ItemStackMixin`) plus conditional mod-specific mixins for `accessories` (`2`), `ae2` (`1`), `botanypots` (`1`), `create` (`5`), `mekanism` (`2`: `ChemicalMixin`, `ChemicalStackMixin`), `oritech` (`1`), `pipez` (`19`), `placebo` (`2`), `sfm` (`3`), and `xycraft_machines` (`5`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/invasive_optimizations.properties`):** Uses defaults: `pipez.filter_caching=false` and `sfm.filter_caching=false`; all other `16` toggles are `true`.

## Technical behaviour

- `InvasiveMixinPlugin` extends `RestrictiveMixinConfigPlugin`, loads `./config/invasive_optimizations.properties`, registers `InvasiveOptsMixinCanceller` via MixinSquared, and calls `CrashReportUpgrade.registerCrashLogInfo()` in its static initializer so crash logs note active invasive optimizations.
- Conditional mixins only apply when their target mod is present and the corresponding property toggle is enabled.

## Integrations

- **Installed targets in this pack:** `ae2` (`cache_fuzzy_search_max_value`), `botanypots` (`hopper_insertions`), `create` (`fail_fast_clipboard_migration`, `recipe_caching`), `mekanism` (`ChemicalMixin`, `ChemicalStackMixin`), `oritech` (`recipe_caching`), and `placebo` (`lazy_string_concatenation`, `streamless_hashing`).
- **Not installed (inactive):** `accessories`, `pastel`, `pipez`, `sfm`, and `xycraft_machines`.

## Evidence

- `pack/mods/invasive-optimizations.pw.toml` (`invasiveopts-1.0.27.jar`, sha1 `42b33c8d7f1f84a4f17d9cebd679d94502b2e88b`, CurseForge `1528432` / `9661447`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `invasiveopts.mixins.json`, and `InvasiveMixinPlugin.java`.
- Runtime config `.cache/mod-reference/server-config/invasive_optimizations.properties` and pack note in `docs/mods/performance.md:68`.
