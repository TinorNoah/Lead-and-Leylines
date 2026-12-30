+++
path = "mods/jei.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Just Enough Items (JEI)

Just Enough Items (`jei`, `jei-1.21.1-neoforge-19.76.1.484.jar`, `both` sides, MIT License, author `mezz`) is the pack's item and recipe viewer (`0` TSV rows, `0` data files, `628` lang keys including `379` tooltip/description/message/advancement keys).

## In this pack

- **Build:** `jei-1.21.1-neoforge-19.76.1.484.jar` (`sha1:fddcd847175d82282d6f406c9efa3ff1a95b71de`, CurseForge `238222` / file `9882346`, `side = "both"`, `pack/mods/jei.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `version = "19.76.1.484"`, `displayTest = "IGNORE_SERVER_VERSION"`, `pack_format = 34` (`"Just Enough Items resource pack"`), `0` mixins.
- **Dependencies:** Requires `mezz_config` (`[0.6.10,1.0.0)`, `AFTER`, `BOTH`), `neoforge` (`[21.1.238,)`, `BOTH`), and `minecraft` (`[1.21, 1.21.1)`, `BOTH`). Optional: `mezz_config_gui` (`[0.7.1,0.8)`, `AFTER`, `CLIENT`, not installed).
- **Pack config ([default-options](default-options.md)):** `pack/config/defaultoptions/extra/config/jei/client/default/jei-client.ini` seeds first-launch client settings, changing `tooltipSearchMode` from its upstream default `ENABLED` to `REQUIRE_PREFIX` (other keys remain at defaults).
- **Server runtime config (`jei/server/world/default/jei-server.ini`):** `[permissions]` keeps `enableCheatModeForOp = true`, `enableCheatModeForCreative = true`, and `enableCheatModeForGive = false`.

## Technical behaviour

- **Pack role (`docs/mods/rules.md:13,60`, `docs/mods/utility.md:20`):** Primary recipe viewer replacing EMI and TMRV, kept `side = "both"` so server-side recipe transfer (`Move Items`) works on multiplayer servers.
- **Doc drift (`docs/mods/utility.md:20`):** Still lists `jei-1.21.1-neoforge-19.57.0.449.jar`; the pack installs `19.76.1.484`.
- **Pack history (`docs/mods/deferred.md:30,104-105`):** Worldgen viewer addons (`JEI / REI / EMI WorldGen`), `JEI Rewired` (incompatible JEI range), and `JEI Gateways` (Create World crash) are excluded/removed.
- **Compatibility patches ([leylines-patches](leylines-patches.md)):**
  - `ClientSinguloArsenalJeiNullResultMixin` wraps `Recipe#getResultItem` inside `ArsenalJeiPlugin#makesRailgun` to return `ItemStack.EMPTY` instead of `null`.
  - `KryzenthJeiMobInfoMixin` wraps `SpawnEggItem#getType` inside `KryzenthJeiPlugin#mobInfo` to substitute `ItemStack.EMPTY` for a `null` stack.

## Integrations

- **Required library:** [MezzConfig](mezzconfig.md) (`mezz_config`).
- **Companion addons in this batch & adjacent pages:** [Just Enough Threads](just-enough-threads.md), [Just Enough Resources (JER)](just-enough-resources-jer.md), [Just Enough Professions (JEP)](just-enough-professions-jep.md), [Not Enough Recipe Book](notenoughrecipebook.md), [JEI++](jei-plus-plus.md), [JEI QuickCraft](jei-quickcraft.md), [JEI Structures](jei-structures.md), [JEI Stuff](jei-stuff.md), [Create JEI Compat](createjeicompat.md), [FTB JEI Extras](ftb-jei-extras.md), and [Polymorph](polymorph.md).

## Needs a runtime test

- `docs/mods/datapack-consolidation.md:87,89` notes open client checks to confirm custom cutting recipes and the 143 Tier 0 Create milling recipes render in JEI.

## Evidence

- `pack/mods/jei.pw.toml` (`jei-1.21.1-neoforge-19.76.1.484.jar`, sha1 `fddcd847175d82282d6f406c9efa3ff1a95b71de`, CurseForge `238222` / `9882346`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and jar contents check (`0` `data/` entries).
- `pack/config/defaultoptions/extra/config/jei/client/default/jei-client.ini` and runtime `.cache/mod-reference/server-config/jei/server/world/default/jei-server.ini`.
- `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/ClientSinguloArsenalJeiNullResultMixin.java` and `KryzenthJeiMobInfoMixin.java`.
