+++
path = "mods/mining-gadgets.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Mining Gadgets

Mining Gadgets (`mininggadgets`, `mininggadgets-1.18.8.jar`, `both` sides, MIT, authors `Direwolf20, ErrorMikey`) adds three upgradable Forge Energy laser mining tools (MK1–MK3), a Modification Table, and 24 upgrade modules (efficiency, fortune, silk touch, magnet, void junk, freezing, light placer, range, 3×3/5×5/7×7 mining size, and batteries). It registers **30** TSV rows (`1` block-only placeholder + `29` items; `2` empty-obtain rows: `minerslight`, `upgrade_battery_creative`).

Required dependencies: `neoforge` `[21.0.40,)`, `minecraft` `[1.21,1.22)`. Bundled JarJar libraries: none.

## In this pack

- **Quest (`pack/config/ftbquests/quests/chapters/useful_mods.snbt:488-510`):** Filter task accepting `mininggadgets:mininggadget_simple`, `mininggadgets:mininggadget_fancy`, or `mininggadgets:mininggadget`.
- **Pack overrides:** None under `pack/` (no KubeJS or config overrides).
- **Common config (`.cache/mod-reference/server-config/mininggadgets-common.toml`, all defaults):**
  - `[power.mining_gadget]`: `maxPower = 1000000` FE, `baseCost = 200` FE/block.
  - `[power.upgrades]` (FE/block): Silk Touch `100`, Magnet `25`, Void Junk `10`, Fortune 1–3 `30`/`60`/`100`, Efficiency 1–5 `10`/`20`/`30`/`40`/`50`, Light Placer `100`/light, Freezing `100`/block.
  - Batteries (capacity boost): Tier 1 `2,000,000` FE, Tier 2 `5,000,000` FE, Tier 3 `10,000,000` FE.
- **Empty TSV obtain rows (2):**
  - `mininggadgets:minerslight` — temporary light block placed in-world by the Light Placer upgrade.
  - `mininggadgets:upgrade_battery_creative` — creative-only upgrade, no survival recipe.

## Technical behaviour

- **No mixins.**
- **Tags:** `data/minecraft/tags/block/mineable/pickaxe.json` (`modificationtable`); `data/projecte/tags/block_entity_type/blacklist/time_watch.json` (`renderblock`).
- **Lang:** 85 keys (`35` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Mining tools (3) | `mininggadgets:mininggadget_simple`, `mininggadgets:mininggadget_fancy`, `mininggadgets:mininggadget` | MK1, MK2, and MK3 laser mining gadgets (`1,000,000` FE base; quest filter). |
| Table & base (2) | `mininggadgets:modificationtable`, `mininggadgets:upgrade_empty` | Modification Table installs/removes upgrades; Blank Upgrade Module is the base for gadgets and modules. |
| Internal / unobtainable (2) | `mininggadgets:renderblock`, `mininggadgets:minerslight` | `renderblock` is the block-only (`hardness 50`) mining animation placeholder; `minerslight` is placed by the Light Placer upgrade. |
| Battery upgrades (4) | `mininggadgets:upgrade_battery_1`, `mininggadgets:upgrade_battery_2`, `mininggadgets:upgrade_battery_3`, `mininggadgets:upgrade_battery_creative` | `+2M`, `+5M`, `+10M` FE capacity; creative battery has no survival recipe. |
| Efficiency upgrades (5) | `mininggadgets:upgrade_efficiency_{1,2,3,4,5}` | `+10`/`20`/`30`/`40`/`50` FE/block cost. |
| Fortune upgrades (3) | `mininggadgets:upgrade_fortune_{1,2,3}` | `+30`/`60`/`100` FE/block cost. |
| Range upgrades (3) | `mininggadgets:upgrade_range_{1,2,3}` | Extends mining laser beam range. |
| Area upgrades (3) | `mininggadgets:upgrade_size_{1,2,3}` | `3×3`, `5×5`, and `7×7` mining area. |
| Utility upgrades (5) | `mininggadgets:upgrade_silk`, `mininggadgets:upgrade_magnet`, `mininggadgets:upgrade_void_junk`, `mininggadgets:upgrade_freezing`, `mininggadgets:upgrade_light_placer` | Silk (`100`), Magnet (`25`), Void Junk (`10`), Freezing (`100`/block), Light Placer (`100`/light). |

## Integrations

- **Related:** [charging-gadgets](charging-gadgets.md) (same authors; charges gadgets up to `2,500` FE/t).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `mininggadgets-1.18.8.jar` (`META-INF/neoforge.mods.toml`, `data/minecraft/tags/block/mineable/pickaxe.json`, `data/projecte/tags/block_entity_type/blacklist/time_watch.json`).
- Pack files: `pack/config/ftbquests/quests/chapters/useful_mods.snbt:488-510`.
- Config: `.cache/mod-reference/server-config/mininggadgets-common.toml`.
- Runtime data: `docs/mods/reference/data/mining-gadgets.tsv` (30 rows).
