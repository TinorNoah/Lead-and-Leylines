+++
path = "mods/ambientsounds.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# AmbientSounds 6

AmbientSounds 6 (`ambientsounds`, `AmbientSounds_NEOFORGE_v6.4.1_mc1.21.1.jar`, `client` side) adds procedural ambient soundscapes driven by biome, dimension, block groups, and environmental regions. It adds no blocks, items, entities, recipes, or world data (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `AmbientSounds_NEOFORGE_v6.4.1_mc1.21.1.jar` (`side = "client"`, `pack/mods/ambientsounds.pw.toml`).
- **Pack rules:** Explicitly listed as `client`-only in `docs/mods/rules.md:61`.
- **Stale doc note:** `docs/mods/utility.md:106` still lists `AmbientSounds_NEOFORGE_v6.3.8_mc1.21.1.jar` and side `both` instead of `6.4.1` and `client`.
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives at `config/ambientsounds-client.json` on the client.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `creativecore` `[2.13.59,)` ([creativecore](creativecore.md)). No bundled JarJar libraries and no access transformer.
- **Mixins (`ambientsounds.mixins.json`, `JAVA_21`):** `0` common, `0` server, `2` client (`OggAudioStreamMixin`, `SoundBufferLibraryAccessor`).
- **Runtime config defaults (`ambientsounds-client.json`):** Top-level sections are `general`, `dimensions`, `regions` (`39` regions), `categories`, `fade-volume`, `fade-pitch`, `silent-dimensions`, and `variables`. Defaults under `general`: `engines = 0`, `volume = 1`, `useSoundMasterSource = false`, `scanStepAmount = 100`, `playSoundWithOffset = true`. Built-in sound definitions cover `11` dimension profiles (`abyssalcraft`, `betweenlands`, `cave`, `end`, `galacticraft`, `galacticraft.planets`, `midnight`, `nether`, `surface`, `twilightforest`, `void`) and block groups under `assets/ambientsounds/basic/blockgroups/`.

## Integrations

- **Required dependency:** [creativecore](creativecore.md).
- **Coexists with:** [bad-wither-no-cookie-reloaded](bad-wither-no-cookie-reloaded.md) (mutes specific server/mob sounds; does not touch ambient soundscapes). `docs/mods/utility.md:111` notes Extreme Sound Muffler is also present for per-sound muting.

## Evidence

- `pack/mods/ambientsounds.pw.toml` (`AmbientSounds_NEOFORGE_v6.4.1_mc1.21.1.jar`, sha1 `79d620effc6e99d9158cb9bd3cf6ae965716388a`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `ambientsounds.mixins.json`, `assets/ambientsounds/basic/blockgroups/`.
- Client runtime config `ambientsounds-client.json`.
- `docs/mods/rules.md:61`, `docs/mods/utility.md:106`.
