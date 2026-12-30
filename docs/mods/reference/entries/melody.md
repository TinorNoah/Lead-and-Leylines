+++
path = "mods/melody.pw.toml"
kind = "library"
status = "verified"
evidence = ["code"]
checked = 2026-12-30
gaps = []
+++

# Melody

Melody is the client audio library required by [FancyMenu](fancymenu.md).

## In this pack

- **Build:** `melody_neoforge_1.0.10_MC_1.21.jar` (`sha1:e83052a92c4ca0016bcfe7f0207273983dc84698`, CurseForge `938643` / file `5453382`, `side = "client"`, `pack/mods/melody.pw.toml`).

## Technical behaviour

When the sound engine is loaded, changes to a sound category notify registered volume listeners. Reloading the engine separately notifies reload listeners. FancyMenu also hooks the engine to handle its audio resources during reloads.

## Needs a runtime test

Change a sound category while a menu clip plays, then reload resources and check that playback recovers.

## Evidence

- `META-INF/neoforge.mods.toml` from the hash-matched client archive.
- `melody.mixins.json`, `MixinSoundEngine.afterUpdateVolumeCategoryMelody`, `afterReloadSoundEngineMelody`, `MinecraftSoundSettingsObserver` and FancyMenu’s own `MixinSoundEngine`.
