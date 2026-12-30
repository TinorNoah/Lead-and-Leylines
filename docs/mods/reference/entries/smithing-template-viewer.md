+++
path = "mods/smithing-template-viewer.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "config", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# Smithing Template Viewer for JEI/EMI

Smithing Template Viewer (`smithingtemplateviewer`, `smithingtemplateviewer-1.0.4.jar`, `client` only, MIT License, author `Buuz135`) displays armor trim smithing template previews inside JEI/EMI (`0` TSV rows, `0` data files, `4` asset files, `1` lang key, `8` decompiled source files).

## In this pack

- **Build:** `smithingtemplateviewer-1.0.4.jar` (`sha1:4fea33926fafbd59f7434d1e4e64938ddee5d5db`, CurseForge `1133580` / file `7452053`, `side = "client"`, `pack/mods/smithing-template-viewer.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "smithingtemplateviewer"`, `version = "1.0.4"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`) and `minecraft` (`[1.21.1,1.22)`, `BOTH`). Neither `jei` nor `emi` is declared in `neoforge.mods.toml`.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Exposes `SmithingTrimRecipe` fields `template`, `base`, and `addition`, plus `SmithingTemplateItem.upgradeDescription`.
- **Mixins (`smithingtemplateviewer.mixins.json`):** Registered in `neoforge.mods.toml` (`compatibilityLevel = "JAVA_8"`, `defaultRequire = 1`), but empty (`0` common, `0` client, `0` server).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`smithingtemplateviewer-common.toml`):** `display_materials = true`.

## Technical behaviour

- **Viewer plugins (decompiled source):** Hooks JEI via `jei/JEIPlugin.java` / `jei/JEISmithingViewerCategory.java` and EMI via `emi/STVEmiPlugin.java` / `emi/EMISmithingViewerCategory.java` / `emi/EMISmithingViewerRecipe.java` without declaring optional dependencies in `neoforge.mods.toml`.
- **Metadata hygiene:** `META-INF/neoforge.mods.toml` retains commented `change.me.*` placeholder URLs.
- **Pin note (`docs/mods/utility.md:27`):** Pinned at `1.0.4`; `1.1.0` targets Minecraft `26.1.2`.

## Integrations

- **Active viewer:** [Just Enough Items (JEI)](jei.md).
- **Dormant viewer:** `emi` (not installed).

## Evidence

- `pack/mods/smithing-template-viewer.pw.toml` (`smithingtemplateviewer-1.0.4.jar`, sha1 `4fea33926fafbd59f7434d1e4e64938ddee5d5db`, CurseForge `1133580` / `7452053`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, and `smithingtemplateviewer.mixins.json`.
- Decompiled source list under `.cache/mod-reference/src/smithing-template-viewer/main` (`8` files).
- Runtime `config/smithingtemplateviewer-common.toml`.
