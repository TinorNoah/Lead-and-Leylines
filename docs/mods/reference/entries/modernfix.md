+++
path = "mods/modernfix.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# ModernFix

ModernFix (`modernfix`, `modernfix-neoforge-5.29.0-mc1.21.1.jar`, `both` sides, `GNU LGPL 3.0`, author `embeddedt`) provides startup, memory, resource-loading, and bugfix mixins across client and server (`0` TSV rows, `0` data files, `9` asset files, `299` decompiled Java files).

## In this pack

- **Build:** `modernfix-neoforge-5.29.0-mc1.21.1.jar` (`sha1:f73bb3a14c24d90977e63e47c69e50d068b116a6`, CurseForge `790626` / file `10532220`, `side = "both"`, `pack/mods/modernfix.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "modernfix"`, `version = "5.29.0+mc1.21.1"`, `displayName = "ModernFix"`, `pack_format = 6`, `82`-line access transformer.
- **Dependencies:** Requires `neoforge` `[21.0.111-beta,)` and `minecraft` `[1.21, 1.22)`; optional client dependency `jei` `[15.8.0.11,)`.
- **Mixins (`modernfix-modernfix.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `org.embeddedt.modernfix.core.ModernFixMixinPlugin`):** `102` common + `76` client = `178` mixins (`0` server).
- **Pack override (`pack/config/modernfix-mixins.properties`):** Keeps `stability_level` at default `GA` (deliberately not raised to `BETA`) and overrides three keys to `true`:
  - `mixin.perf.dynamic_resources=true`
  - `mixin.perf.deduplicate_location=true`
  - `mixin.perf.dynamic_entity_renderers=true`
- **Runtime config (`.cache/mod-reference/server-config/modernfix-common.toml`):** Stays at default (`blacklist_async_jei_plugins = ["jepb:jei_plugin"]`).
- **Doc drift:** The header comment in `pack/config/modernfix-mixins.properties` still mentions `modernfix 5.27.24`, "sets exactly one key", and "Client boot still unverified", and `docs/mods/configs.md:9` says `ModernFix 5.28.0`. The installed jar is `5.29.0+mc1.21.1`, the file sets three keys, and `docs/mods/performance.md:76` / `docs/audit/audit.md:111-112` confirm `mixin.perf.dynamic_resources=true` is active on the Prism client.

## Technical behaviour

- `ModernFixMixinPlugin` resolves defaults against `stability_level` and installed mods, applying only the explicitly overridden keys on top.
- `mixin.perf.dynamic_resources=true` moves model/texture baking off the critical path; `deduplicate_location` and `dynamic_entity_renderers` cut allocation/memory pressure without opting into `BETA` mixins.

## Integrations

- **C2ME:** ModernFix's generated properties file notes `mixin.bugfix.chunk_deadlock` is automatically disabled when [C2ME](c2me.md) is installed.
- **More Culling:** `docs/audit/audit.md:122` records a client reload slowdown interaction where More Culling `1.0.11` defeats part of `dynamic_resources`.
- **quick pack:** Complements [quick pack](quick-pack.md) for resource/datapack loading (`docs/mods/performance.md:53`).

## Evidence

- `pack/mods/modernfix.pw.toml` (`modernfix-neoforge-5.29.0-mc1.21.1.jar`, sha1 `f73bb3a14c24d90977e63e47c69e50d068b116a6`, CurseForge `790626` / `10532220`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `modernfix-modernfix.mixins.json`.
- `pack/config/modernfix-mixins.properties` and runtime `.cache/mod-reference/server-config/modernfix-common.toml`.
