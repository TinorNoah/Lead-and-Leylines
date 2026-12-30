+++
path = "mods/extreme-sound-muffler.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Extreme Sound Muffler

Extreme Sound Muffler (`extremesoundmuffler`, `ExtremeSoundMuffler-4.07_NeoForge-1.21.1.jar`, `client` side, LGPL license, author `LeoBeliik`) lets players selectively mute or attenuate individual sound events (mute to 90%) from an in-game GUI reachable from inventory screens. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `ExtremeSoundMuffler-4.07_NeoForge-1.21.1.jar` (`side = "client"`, `pack/mods/extreme-sound-muffler.pw.toml`).
- **Stale doc note:** `docs/mods/utility.md:111` still lists `ExtremeSoundMuffler-3.56_NeoForge-1.21.jar` instead of `4.07_NeoForge-1.21.1.jar`.
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives on the client at `config/extremesoundmuffler-client.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.0.143,)` and `minecraft` `[1.21, 1.21.1)` (exclusive upper bound in metadata). No access transformer and no nested JarJar libraries.
- **Mixins (`extremesoundmuffler.mixins.json`, `JAVA_21`, `defaultRequire = 1`, refmap `extremesoundmuffler.refmap.json`):** `0` common, `0` server, `3` client (`InventoryScreenMixin`, `CreativeInventoryScreenMixin`, `SoundMixin`).
- **Client runtime config defaults (`extremesoundmuffler-client.toml`):**
  - `[general]`: `forbiddenSounds = ["ui.", "music.", "ambient."]`, `lawfulAllList = false`, `defaultMuteVolume = 0.0`, `leftButtons = false`, `showTip = true`, `useDarkTheme = false`, `forbiddenMods = ["fabricloader", "neoforge", "java", "mixinextras", "fiber", "extremesoundmuffler"]`, `useGlobalMuffledSounds = false`.
  - `[inventory_button]`: `disableInventoryButton = false`, `invButtonX = 75`, `invButtonY = 7`, `disableCreativeInventoryButton = false`.

## Integrations

- **Coexists with:** [ambientsounds](ambientsounds.md) (`ambient.` sounds are excluded from the muffler list by default via `forbiddenSounds`) and [bad-wither-no-cookie-reloaded](bad-wither-no-cookie-reloaded.md).

## Evidence

- `pack/mods/extreme-sound-muffler.pw.toml` (`ExtremeSoundMuffler-4.07_NeoForge-1.21.1.jar`, sha1 `0d2e6049fd1e4c3ae298754cd9cd63a35682e9f2`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `extremesoundmuffler.mixins.json`.
- Client runtime config `extremesoundmuffler-client.toml`.
- `docs/mods/utility.md:111`.
