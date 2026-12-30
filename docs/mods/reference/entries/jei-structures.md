+++
path = "mods/jei-structures.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "jar-meta", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# JEI Structures(EMI/JEI)

JEI Structures (`jei_structures`, `jei_structures-1.21.1-4.6.jar`, `both` sides, All Rights Reserved, author `HP`) builds a JEI index of structure biomes, mobs, and loot (`0` TSV rows, `153` lang keys).

## In this pack

- **Build:** `jei_structures-1.21.1-4.6.jar` (`sha1:66082f51d44f6813d2b52b91d90e148e28c3de8a`, CurseForge `1568462` / file `10189033`, `side = "both"`, `pack/mods/jei-structures.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `neoforge` (`[21.1,)`, `mandatory = true`), `minecraft` (`[1.21.1,1.22)`, `mandatory = true`), `jei` (`[0.0.1,)`, `AFTER`, `CLIENT`), and [HPSlib](hpslib.md) (`hpslib` `[0.0.1,)`, `AFTER`, `CLIENT`).
- **Mixins (`jei_structures.mixins.json`, `24` common, `0` client, `0` server):** `BlockEntityTickFreezeMixin`, `ChunkAccessCaptureMixin`, `ChunkGeneratorFeatureSkipMixin`, `ChunkGeneratorLocateCancelMixin`, `ChunkMapCaptureSaveMixin`, `ChunkMapCaptureSyncMixin`, `ChunkStatusTasksSpawnSkipMixin`, `EndDragonFightFreezeMixin`, `LevelCaptureMixin`, `LevelChunkCaptureMixin`, `LevelTicksFreezeMixin`, `LivingEntityPushFreezeMixin`, `MinecraftServerSprintMixin`, `MobDespawnFreezeMixin`, `NaturalSpawnerCaptureMixin`, `RaidsFreezeMixin`, `ServerChunkCacheAccessor`, `ServerChunkCacheLocateMixin`, `ServerGamePacketListenerCaptureSyncMixin`, `ServerLevelTickFreezeMixin`, `StructureCheckConcurrencyMixin`, `StructureTemplateCaptureMixin`, `StructureTemplatePaletteConcurrencyMixin`, `ThreadedLevelLightEngineCaptureMixin`.
- **Pack override (`pack/config/jei_structures-common.toml`):** `[debugCapture].hintUncapturedOnLogin = false`.

## Technical behaviour

- **Commands:** `/jei_structures export` (`StructureExportCommands.java`) and `/jei_structures capture {all, remaining, structure, mod, dimension, status, stop}` (`DebugCaptureCommands.java`).
- **Initial indexing:** Per `docs/mods/content.md:87`, indexes structures once on the server thread (~29 s) and caches results in `config/jei_structures/`.
- `pack.mcmeta` declares `pack_format = 34`.

## Integrations

- **Required:** [HPSlib](hpslib.md) and `jei`.

## Evidence

- `pack/mods/jei-structures.pw.toml` (`jei_structures-1.21.1-4.6.jar`, sha1 `66082f51d44f6813d2b52b91d90e148e28c3de8a`, CurseForge `1568462` / `10189033`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `StructureExportCommands.java`, `DebugCaptureCommands.java`.
- Pack override: `pack/config/jei_structures-common.toml`.
