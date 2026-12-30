+++
path = "mods/iskanderts-library.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Iskandert's Library

Iskandert's Library (`iska_lib`, `iska_lib-1.15.0.0.0-neoforge-1.21.1.jar`, `both` sides, `MIT`, authors `Unfamily, Iskandert`) provides shared teams, stages, structures, scanner markers, fluids, and Unknown Flux energy utilities (`1` TSV row, `350` jar files, `1` data, `58` assets, `181` decompiled Java files).

## In this pack

- **Build:** `iska_lib-1.15.0.0.0-neoforge-1.21.1.jar` (`sha1:6911fc3b98af015a7af85ebbdbc03b83f4dc87db`, CurseForge `1516512` / file `10425562`, `side = "both"`, `pack/mods/iskanderts-library.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "iska_lib"`, `version = "1.15.0.0.0"`, `displayName = "Iskandert Library"`, `another_config_manager = true` modproperty.
- **Dependencies:** Requires `neoforge` `[21.1.0,)` and `minecraft` `[1.21.1, 1.22)`; optional `ftblibrary`.
- **Mixins (`iska_lib.mixins.json`, `required: true`):** `2` common (`CauldronFluidContentMixin`, `RecipeManagerApplyMixin`), `0` client, `0` server.
- **Pack overrides / runtime config:** None under `pack/`; runtime `config/iska_lib-common.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Half Sound | `iska_lib:half_sound` | Registered in pack data. |

## Integrations

- **Required by:** [Replication AE2 Bridge](replication-ae2-bridge.md) (`>= 1.14.0.2.0`).

## Evidence

- `pack/mods/iskanderts-library.pw.toml` (`iska_lib-1.15.0.0.0-neoforge-1.21.1.jar`, sha1 `6911fc3b98af015a7af85ebbdbc03b83f4dc87db`, CurseForge `1516512` / file `10425562`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `iska_lib.mixins.json`, and `docs/mods/reference/data/iskanderts-library.tsv` (`1` row).
