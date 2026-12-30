+++
path = "mods/bye-pregen.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config", "code"]
checked = 2026-12-30
gaps = []
+++

# Bye?Pregen!

Bye?Pregen! (`byepregen`, `byepregen-1.21.1-1.2.0.0.jar`, `both` sides, `LGPL-3.0`, author `MoePus`) optimizes world-generation MSPT via Arena page-based block-state storage, compiled density columns and surface rules, and local placed-feature optimizations (`0` TSV rows, `0` data files, `0` asset files, `348` main + `21` bundled `mixinlite-0.2.0` = `369` decompiled Java files).

## In this pack

- **Build:** `byepregen-1.21.1-1.2.0.0.jar` (`sha1:9fe9d4c7ef14b70a3bd17bf3ae1c1081c448cee9`, CurseForge `1567378` / file `9476609`, `side = "both"`, `pack/mods/bye-pregen.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "byepregen"`, `version = "1.2.0.0"`, `displayName = "ByePregen"`, `61`-line access transformer. Bundles `META-INF/jarjar/mixinlite-0.2.0.jar`.
- **Dependencies & compatibility declarations:** Requires `neoforge` `[21.1.232,)` and `minecraft` `[1.21.1,1.22)`; optional `c2me` `[0.4.0-alpha.0.116,)`; marks `noisiumed` incompatible (`"Please use ZFastNoise instead"`). Declares `["lithium:options"] "mixin.world.chunk_access" = false` so Lithium disables its overlapping chunk-access mixin.
- **Mixins (`byepregen.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.moepus.byepregen.MixinPlugin`):** `127` common + `3` client = `130` mixins (`0` server).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/byepregen.toml`):** All options stay `"Default"`: `debug.disable-worldgen-features = "Default"` (False); `worldgen.placed-features.enabled = "Default"` (False), `local-optimizations = "Default"` (True), `memoized-disk-plan = "Default"` (True); `worldgen.arena.enabled = "Default"` (True), `density-column-compiler = "Default"` (True), `server-runtime = "Default"` (False), `client = "Default"` (False); `worldgen.surface` rule compiler (Default True).
- **Doc drift:** `docs/mods/worldgen.md:55` and `docs/mods/performance.md:60` still list `byepregen-1.21.1-1.1.2.5.jar`, whereas the installed jar is `byepregen-1.21.1-1.2.0.0.jar`.

## Technical behaviour

- Uses page-based Arena palettes during chunk generation (`worldgen.arena.enabled`), compiles final-density graphs into vertical-column JVM bytecode (`density-column-compiler`), compiles surface-rule trees, and applies equivalent local placed-feature/predicate optimizations without enabling the experimental full placed-feature pipeline rewrite.
- `NeoForgeConfigConflicts` scans `LoadingModList` mod files and plugins for `[byepregen]` conflict metadata tables at startup.
- Not an operator pregenerator — pack rules (`docs/mods/rules.md:23`, `docs/mods/configs.md:28`) use NeoForge `/neoforge generate` for pregeneration and ban re-adding Noisium.

## Integrations

- **C2ME:** Optional dependency `[0.4.0-alpha.0.116,)` is satisfied by installed `c2me` `0.4.0-alpha.0.124+1.21.1`. `docs/mods/worldgen.md:59` notes ByePregen auto-disables C2ME's `FluidPostProcessingFilter`.
- **Lithium:** Disables `mixin.world.chunk_access` via `["lithium:options"]` in `META-INF/neoforge.mods.toml`.

## Evidence

- `pack/mods/bye-pregen.pw.toml` (`byepregen-1.21.1-1.2.0.0.jar`, sha1 `9fe9d4c7ef14b70a3bd17bf3ae1c1081c448cee9`, CurseForge `1567378` / `9476609`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, `byepregen.mixins.json`, and `NeoForgeConfigConflicts.java`.
- Runtime config `.cache/mod-reference/server-config/byepregen.toml`.
