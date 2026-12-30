+++
path = "mods/almanac-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config", "code"]
checked = 2026-12-30
gaps = []
+++

# Almanac Lib

Almanac Lib (`almanac`, `almanac-neoforge-1.21.1-1.26.11.1.jar`, `both` sides, `LGPL3.0`, author `frikinjay`) is a shared utility and config library required by Let Me Despawn (`0` TSV rows, `0` data files, `0` asset files, `19` main + `73` bundled `DungeonConfig` = `92` decompiled Java files).

## In this pack

- **Build:** `almanac-neoforge-1.21.1-1.26.11.1.jar` (`sha1:b5c46d36aebc046f8f57ffef430dfe3aeb805320`, CurseForge `1115285` / file `9415978`, `side = "both"`, `pack/mods/almanac-lib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "almanac"`, `version = "1.26.11.1"`, `displayTest = "IGNORE_ALL_VERSION"`, `pack_format = 8`.
- **Dependencies:** Requires `neoforge` `[21.1.262,)`, `minecraft` `[1.21.1,1.21.2)`, and `dungeonconfig` `[1.26.11.1,)` (bundled via Jar-in-Jar at `META-INF/jarjar/DungeonConfig-1.21.1-neoforge-1.26.11.1.jar`).
- **Mixins (`almanac.mixins.json`, `almanac.neoforge.mixins.json`):** `4` common mixins in `almanac.mixins.json` (`CommandsMixin`, `ItemStackMixin`, `MobPersistenceMixin`, `SlotMixin`); `almanac.neoforge.mixins.json` is empty (`0` common, `0` client, `0` server).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/almanac/almanac.json5`):** Uses defaults: `enableNbtFix: false`; `blacklistItems` includes `alexscaves:sack_of_sating`, `minecraft:spyglass`, and wildcard namespace entries for `hexerei`, `spelunkery`, and `technicalcores`; plus DungeonConfig menu customization keys (`menuBackground: ""`, `menuBackgroundBlurPercent: 0`, `menuBackgroundDimPercent: 55`, `menuBackgroundFps: 30`, `menuMusic: ""`, `menuMusicVolumePercent: 30`).

## Technical behaviour

- `Almanac` calls `CommonClass.init()` on mod construction; `CommandsMixin` injects at `RETURN` of `Commands.<init>` to call `CommonClass.registerCommands(dispatcher)`.
- `MobPersistenceMixin` implements `PickedSlotsHolder` on `Mob` and persists a non-zero integer `almanac_picked_slots` NBT tag via `addAdditionalSaveData` and `readAdditionalSaveData`.
- `ItemStackMixin` (`split`, `copy`, `isSameItemSameComponents`) and `SlotMixin` (`getItem`, `set`, `onQuickCraft`, `onTake`) invoke `ItemNBTUtil.checkAndFix`, which is gated by `enableNbtFix` (default `false` in this pack).
- Bundles `DungeonConfig` (`com.frikinjay.dungeonconfig.*`) providing a config API, NightConfig compatibility bridge, network config sync, and client config GUI screens.

## Integrations

- **Required by:** Let Me Despawn (`letmedespawn-neoforge-1.21.1-1.26.11.1.jar`, noted in `docs/mods/performance.md:30` and `docs/mods/datapack-consolidation.md:281`).

## Evidence

- `pack/mods/almanac-lib.pw.toml` (`almanac-neoforge-1.21.1-1.26.11.1.jar`, sha1 `b5c46d36aebc046f8f57ffef430dfe3aeb805320`, CurseForge `1115285` / `9415978`, `side = "both"`).
- `META-INF/jarjar/metadata.json`, `almanac.mixins.json`, `almanac.neoforge.mixins.json`, and decompiled source under `.cache/mod-reference/src/almanac-lib/`.
- Runtime config `.cache/mod-reference/server-config/almanac/almanac.json5`.
