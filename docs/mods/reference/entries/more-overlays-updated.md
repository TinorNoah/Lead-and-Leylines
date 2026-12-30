+++
path = "mods/more-overlays-updated.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# More Overlays Updated

More Overlays Updated (`moreoverlays`, `moreoverlays-1.24.2-mc1.21.1-neoforge.jar`, `client` only, MIT License, authors `feldim2425, RiDGo8`) restores NotEnoughItems-style chunk/region borders, mob-spawn light-level overlays, and JEI double-click inventory search highlighting (`0` TSV rows, `0` data files, `7` asset files, `40` lang keys including `3` tooltip/description/message/advancement keys).

## In this pack

- **Build:** `moreoverlays-1.24.2-mc1.21.1-neoforge.jar` (`sha512:6e590a05107b2c49579fa619de93029b3c858079c4baedd52ebbe0f8b18edf82c70c2ea841040610178b764848690e8806d11a532bfa12c28d9a9452b8254cea`, Modrinth `Thy5Pqut` / version `Kq8xaqKi`, `side = "client"`, `pack/mods/more-overlays-updated.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "moreoverlays"`, `version = "1.24.2"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack_format = 6` (retains legacy 1.16.2 template comment).
- **Dependencies:** Requires `neoforge` (`[21.0.0-beta,)`, `CLIENT`); optional `jei` (`[6.0.0.25,)`, `CLIENT`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/moreoverlays.toml`):**
  - `[lightoverlay]`: `spawn_numbers = false`, `uprange = 4`, `downrange = 16`, `hrange = 16`, `saveLevel = 1`, `ignoreLayer = false`, `ignoreSpawnList = false`, `simpleCheck = false`, `update_interval_frames = 1`, `finishedMigration = false`.
  - `[chunkbounds]`: `radius = 1`, `middle = true`.
  - `[rendersettings]`: `chunk_line_thick = false`, `spawn_line_width = 2.0`, `spawn_number_scale = 0.07`, RGB integer colors for chunk/spawn overlays.
  - `[searchoverlay]`: `search_enabled = true`, `custom_search = true`, `search_tooltip = true`, `search_max_results = 16384`, `search_slot_alpha = 0.5`.

## Technical behaviour

- **Unregistered mixin config:** In `META-INF/neoforge.mods.toml`, `#[[mixins]]` is commented out immediately above `config="moreoverlays.mixin.json"`, turning `config` into a stray property inside `[[mods]]`. `META-INF/MANIFEST.MF` also omits `MixinConfigs`. Consequently, `moreoverlays.mixin.json` (`required: false`, `compatibilityLevel: "JAVA_8"`, client `MixinDebugRenderer`) is never registered with NeoForge FML.

## Integrations

- **Optional:** [Just Enough Items (JEI)](jei.md) via `itemsearch/JeiModule.java` (double-click search bar inventory highlighting).

## Needs a runtime test

- Client-only mod; verify in-game that chunk boundaries, light/mob-spawn overlays, and JEI search highlighting render and behave cleanly with `MixinDebugRenderer` unregistered.

## Evidence

- `pack/mods/more-overlays-updated.pw.toml` (`moreoverlays-1.24.2-mc1.21.1-neoforge.jar`, sha512 `6e590a05107b2c49579fa619de93029b3c858079c4baedd52ebbe0f8b18edf82c70c2ea841040610178b764848690e8806d11a532bfa12c28d9a9452b8254cea`, Modrinth `Thy5Pqut` / `Kq8xaqKi`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, and `moreoverlays.mixin.json`.
- Runtime `config/moreoverlays.toml`.
