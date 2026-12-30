+++
path = "mods/create-fast-schematiccannon.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Fast SchematicCannon

Create: Fast SchematicCannon (`createfastschematiccannon`, `CreateFastSchematicCannon-2.6.3-neoforge-1.21.1.jar`, `both` sides, MIT license, author `Pink_Cats`) accelerates Create's Schematicannon with tick-budget throttling, lazy ticking, and protected-block guards (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `CreateFastSchematicCannon-2.6.3-neoforge-1.21.1.jar` (`side = "both"`, `pack/mods/create-fast-schematiccannon.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `createfastschematiccannon-common.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)`, and `create` `[6.0.1,)` ([create](create.md)). No access transformer and no nested JarJar libraries.
- **Mixins (`createfastschematiccannon.mixins.json`, `JAVA_17`, `priority = 1200`):** `2` common (`SchematicCannonBlockEntityMixin`, `SmartBlockEntityMixin`), `0` client, `0` server.
- **Runtime config defaults (`createfastschematiccannon-common.toml`):**
  - `EnableCannonSpeedUp = true`, `SpeedupPerTick = 20` (`1..400`).
  - `EnableCannonTickProtection = true`, `MaxCannonWorkMillisPerTick = 20` (`1..50`).
  - `lazyTick = 5` (`1..200`).
  - `blocks_unbreak = ["create:blaze_burner"]`, `debug = true`, `gunpowder_blocks_compat = true`.

## Integrations

- **Required dependency:** [create](create.md).

## Evidence

- `pack/mods/create-fast-schematiccannon.pw.toml` (`CreateFastSchematicCannon-2.6.3-neoforge-1.21.1.jar`, sha1 `3ce89f90d1733c4a93044ef875b3f57534556ab2`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `createfastschematiccannon.mixins.json`.
- Runtime config `createfastschematiccannon-common.toml`.
