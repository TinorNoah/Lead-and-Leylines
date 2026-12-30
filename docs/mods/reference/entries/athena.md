+++
path = "mods/athena.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Athena

Athena (`athena`, `athena-neoforge-1.21.1-4.0.6.jar`, `both` sides, MIT License, author `ThatGravyBoat`) is a cross-platform baked model loader providing connected textures (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `36` decompiled source files).

## In this pack

- **Build:** `athena-neoforge-1.21.1-4.0.6.jar` (`sha1:4bcbdf388bd5e387beca7c627224aac33584b55b`, CurseForge `841890` / file `8061947`, `side = "both"`, `pack/mods/athena.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "athena"`, `version = "4.0.6"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.0.0-beta,)`, `BOTH`) and `minecraft` (`[1.21,)`, `BOTH`).
- **Mixins (`0` common, `3` client, `0` server across `2` configs, `JAVA_17`, `defaultRequire = 1`):**
  - `athena.mixins.json`: `ModelBakeryMixin`, `ModelManagerMixin`.
  - `athena-neoforge.mixins.json`: `ModelBakeryMixin`.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Client-focused model baking hooks packaged `side = "both"` to satisfy dependent mods' dependency declarations (`docs/mods/utility.md:91`, `docs/mods/content.md:30`).

## Integrations

- **Used by:** [Chipped](chipped.md), [Oritech](oritech.md), and `alltheores`.

## Evidence

- `pack/mods/athena.pw.toml` (`athena-neoforge-1.21.1-4.0.6.jar`, sha1 `4bcbdf388bd5e387beca7c627224aac33584b55b`, CurseForge `841890` / `8061947`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `athena.mixins.json`, and `athena-neoforge.mixins.json`.
