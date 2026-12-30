+++
path = "mods/structurify.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Structurify

Structurify (`structurify`, `structurify-neoforge-2.0.43+mc1.21.1.jar`, `both` sides, `CC-BY-NC-ND-4.0`, author `Faboslav`) configures global and per-structure spacing, separation, and toggle rules (`0` TSV rows, `299` jar files, `1` data, `73` assets, `190` decompiled Java files).

## In this pack

- **Build:** `structurify-neoforge-2.0.43+mc1.21.1.jar` (`sha1:efd954533911c8a63f96cad82b96bcde47120ca2`, CurseForge `1087551` / file `9144485`, `side = "both"`, `pack/mods/structurify.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "structurify"`, `version = "2.0.43"` (`2.0.43+mc1.21.1`).
- **Dependencies:** Requires `neoforge`, `minecraft` `[1.21,)`, and `yet_another_config_lib_v3` `[3.8.1+1.21.1,)`.
- **Mixins (`23` common + `13` client = `36` total):** `structurify-common.mixins.json` (`23` common + `13` client) and empty `structurify-neoforge.mixins.json`.
- **Pack override (`pack/config/structurify.json`, `config_version: "2.0.41"`, `docs/mods/configs.md:39`):** Enables `enable_global_spacing_and_separation_modifier: true` with `global_spacing_and_separation_modifier: 2.0` (doubling random-spread structure spacing and separation).

## Evidence

- `pack/mods/structurify.pw.toml` (`structurify-neoforge-2.0.43+mc1.21.1.jar`, sha1 `efd954533911c8a63f96cad82b96bcde47120ca2`, CurseForge `1087551` / file `9144485`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `structurify-*.mixins.json`, and `pack/config/structurify.json`.
