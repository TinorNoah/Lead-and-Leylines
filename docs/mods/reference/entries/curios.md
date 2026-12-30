+++
path = "mods/curios.pw.toml"
kind = "library"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Curios API

Curios API (`curios`, `curios-neoforge-9.6.1-1.21.1.jar`, `both` sides, LGPL-3.0-or-later, author `C4`) is the pack's accessory/equipment slot API (`0` TSV rows, `48` lang keys).

## In this pack

- **Build:** `curios-neoforge-9.6.1-1.21.1.jar` (`sha1:0655348ff267e114dff016332ea7ed4527b43284`, CurseForge `309927` / file `9806453`, `side = "both"`, `pack/mods/curios.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.265,)`) and `minecraft` (`[1.21, 1.22)`).
- **Mixins (`11` common, `0` client, `0` server):**
  - `curios.neoforge.mixins.json`: `MixinCuriosApi`, `MixinCuriosDataProvider`, `MixinInventory`, `MixinLivingEntity`, `MixinNbtPredicate`, `MixinPiglinAi`, `MixinPowderSnowBlock`, `MixinV1460`.
  - `curios.mixins.json`: `AccessorEntity`, `MixinCuriosTriggers`, `MixinCuriosTriggersEquip`.
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `curios-common.toml`: `slots = []`.
  - `curios-server.toml`: `keepCurios = "DEFAULT"`, `minimumColumns = 1`, `maxSlotsPerPage = 48`.
  - `curios-client.toml`: `renderCurios = true`, `enableButton = true`, `buttonCorner = "TOP_LEFT"`, all offsets `0`.

## Technical behaviour

- **Commands (`CuriosCommand.java`):** `/curios {list, replace, set, add, remove, clear, drop, reset}`.
- **Metadata & pack policy:** `pack.mcmeta` ships legacy `pack_format = 10`. Per `docs/mods/rules.md:20`, Curios is the sole trinket API in the pack (replacing Accessories).

## Integrations

- **Consumers:** Used by [Artifacts](artifacts.md), [Epic Fight × Curios Compat](epicfightcurioscompat.md), [Graveless](graveless.md), and other equipment/jewelry mods.

## Evidence

- `pack/mods/curios.pw.toml` (`curios-neoforge-9.6.1-1.21.1.jar`, sha1 `0655348ff267e114dff016332ea7ed4527b43284`, CurseForge `309927` / `9806453`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `CuriosCommand.java`.
- Runtime configs: `curios-{common,server,client}.toml`.
