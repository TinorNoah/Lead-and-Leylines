+++
path = "mods/cupboard.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Cupboard

Cupboard (`cupboard`, `cupboard-1.21.1-4.4.jar`, `both` sides, All Rights Reserved, author `Someaddon`) is Someaddon's shared config and server-diagnostic library (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `18` decompiled source files).

## In this pack

- **Build:** `cupboard-1.21.1-4.4.jar` (`sha1:2a2edafd91e922b76ef976a7edefa66f3aaa6f5f`, CurseForge `326652` / file `10414983`, `side = "both"`, `pack/mods/cupboard.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "cupboard"`, `version = "4.4"`, `pack_format = 9` (`"cupboard resources"`).
- **Dependencies:** Declares `minecraft` (`[1.21,1.30)`, `BOTH`) using legacy Forge `mandatory = true` syntax.
- **Access transformer:** `META-INF/accesstransformer.cfg` exists in the jar but is empty.
- **Mixins (`cupboard.mixins.json`, `required: false`, `defaultRequire = 0`, `JAVA_21`):** `5` common (`ChunkLoadDebug`, `CommandExceptionLoggingMixin`, `EntityLoadMixin`, `ServerAddEntityMixin`, `ThreadingDetectorMixin`), `0` client, `0` server.
- **Pack overrides:** None directly for `cupboard` (note `docs/mods/configs.md:25`: Cupboard's `CommonConfiguration.deserialize` requires full JSON schemas for dependent configs such as `pack/config/leaky.json`).
- **Runtime config (`config/cupboard.json`):** `showCommandExecutionErrors = true`, `debugChunkloadAttempts = false`, `skipErrorOnEntityLoad = false`, `logOffthreadEntityAdd = true`, `forceHeapDumpOnOOM = false`, `displayConfigReload = true`.

## Technical behaviour

- **Doc drift (`docs/mods/performance.md:35`):** Still lists `cupboard-1.21.1-4.2.jar`; the pack installs `4.4`.
- **Metadata hygiene:** Retains `logoFile="examplemod.png"`, commented `change.me.*` placeholder URLs, and legacy Forge `mandatory = true` dependency syntax in `neoforge.mods.toml`.

## Integrations

- **Used by:** [Clickable advancements](clickable-advancements.md), `connectivity`, `fastasyncworldsave`, `chunksending`, `leaky`, `lootintegrations`, and `logprot`.

## Evidence

- `pack/mods/cupboard.pw.toml` (`cupboard-1.21.1-4.4.jar`, sha1 `2a2edafd91e922b76ef976a7edefa66f3aaa6f5f`, CurseForge `326652` / `10414983`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/accesstransformer.cfg`, and `cupboard.mixins.json`.
- Runtime `.cache/mod-reference/server-config/cupboard.json`.
