+++
path = "mods/let-me-despawn.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Let Me Despawn

Let Me Despawn (`letmedespawn`, `letmedespawn-neoforge-1.21.1-1.26.11.1.jar`, `both` sides, `LGPL3.0`, author `frikinjay`) allows mobs that accidentally became persistent by picking up items or spawning from spawners to despawn normally (`0` TSV rows, `0` data files, `0` asset files, `17` decompiled Java files).

## In this pack

- **Build:** `letmedespawn-neoforge-1.21.1-1.26.11.1.jar` (`sha1:59f0390eb44ccb90a7d188143125b4d64a96b7e5`, CurseForge `663477` / file `9415983`, `side = "both"`, `pack/mods/let-me-despawn.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "letmedespawn"`, `version = "1.26.11.1"`, `displayName = "LetMeDespawn"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack_format = 8`.
- **Dependencies:** Requires `neoforge` `[21.1.262,)`, `minecraft` `[1.21.1,1.21.2)`, `almanac` `[1.26.11.1,)` (`ordering = "AFTER"`), and `dungeonconfig` `[1.26.11.1,)` (bundled inside Almanac Lib).
- **Mixins (`letmedespawn.mixins.json`, `letmedespawn.neoforge.mixins.json`):** `7` common mixins in `letmedespawn.mixins.json` (`required: true`, `defaultRequire = 1`: `ArmorItemMixin`, `BaseSpawnerMixin`, `EnderManMixin`, `MobAccessor`, `MobMixin`, `TrialSpawnerDataAccessor`, `TrialSpawnerMixin`); `letmedespawn.neoforge.mixins.json` is empty (`0`/`0`/`0`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/letmedespawn/letmedespawn.json5`):** Uses defaults: `mobNames: ["corpse:corpse"]`, `persistenceEnablers: []`, `enableStandardSpawnerDespawn: true`, `enableTrialSpawnerDespawn: true`, plus DungeonConfig menu background/music keys (`menuBackground: ""`, `menuBackgroundBlurPercent: 0`, `menuBackgroundDimPercent: 55`, `menuBackgroundFps: 30`, `menuMusic: ""`, `menuMusicVolumePercent: 30`).

## Technical behaviour

- Prevents accidental permanent persistence on mobs that pick up gear/items or emerge from monster and trial spawners, while exempting entities listed in `mobNames` (`corpse:corpse`) or holding items listed in `persistenceEnablers`.

## Integrations

- **Almanac Lib:** Required dependency ([Almanac Lib](almanac-lib.md)); supplies `DungeonConfig` and `almanac_picked_slots` persistence tracking on `Mob`.

## Evidence

- `pack/mods/let-me-despawn.pw.toml` (`letmedespawn-neoforge-1.21.1-1.26.11.1.jar`, sha1 `59f0390eb44ccb90a7d188143125b4d64a96b7e5`, CurseForge `663477` / `9415983`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `letmedespawn.mixins.json`, and `letmedespawn.neoforge.mixins.json`.
- Runtime config `.cache/mod-reference/server-config/letmedespawn/letmedespawn.json5`.
