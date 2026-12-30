+++
path = "mods/rhino.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Rhino

Rhino (`rhino`, `rhino-2101.2.8-build.91.jar`, `both` sides, `MPL-2.0`, authors `latvian.dev, Mozilla`) is the modified Mozilla Rhino JavaScript runtime required by KubeJS (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `284` decompiled source files).

## In this pack

- **Build:** `rhino-2101.2.8-build.91.jar` (`sha1:56eab1d464ed0811c64040c64bd047df5cbc3aad`, CurseForge `416294` / file `8463898`, `side = "both"`, `pack/mods/rhino.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `MANIFEST.MF`):** `modLoader = "lowcodefml"`, `loaderVersion = "[2,)"`, `modId = "rhino"`, `version = "2101.2.8-build.91"`, no `pack.mcmeta`, no `[[dependencies]]` blocks, `0` mixins.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Loaded as a `lowcodefml` language/library jar (`396` archive entries, `284` decompiled Java files) providing the JavaScript engine used by KubeJS scripts.

## Integrations

- **Used by:** [KubeJS](kubejs.md) (required, `[2101.2.7-build.81,)`).

## Evidence

- `pack/mods/rhino.pw.toml` (`rhino-2101.2.8-build.91.jar`, sha1 `56eab1d464ed0811c64040c64bd047df5cbc3aad`, CurseForge `416294` / `8463898`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `META-INF/MANIFEST.MF`.
