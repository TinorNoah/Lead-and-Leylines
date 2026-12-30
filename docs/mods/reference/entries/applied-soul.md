+++
path = "mods/applied-soul.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Soul

Applied Soul (`appliedsoul`, `appliedsoul-1.21.1-2.2.0.jar`, `both` sides, MIT, author `Y_Xiao233`) bridges [applied-energistics-2](applied-energistics-2.md), [industrial-foregoing-souls](industrial-foregoing-souls.md), and [soulplied-energistics](soulplied-energistics.md). It registers **11** runtime items (`0` empty-obtain rows): `1k`–`256k` ME Soul Storage Cells, a Soul Collector (wireless chunk siphon from Soul Laser Bases into ME), a Soul Broadcast (wireless tick accelerator powered by ME souls), a Broadcast Connect Tool, Range Cards, Soul Cell Housing, and Ender Stars.

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)`, `ae2` `[19.2.15,)`, `soulplied_energistics` `[1.0.2,)`, `industrialforegoingsouls` `[1.10.4,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Balance note:**
  - `SoulBroadcastLogic` accelerates linked machines by `ConfigSoulSurge.ACCELERATION_TICK * 6` block-entity ticks (and random-tick blocks by `BLOCK_ACCELERATION_TICK * 6`) while consuming `10` souls per `ConfigSoulSurge.SOUL_TIME * 10` ticks from the ME network.
  - `SoulCellItem.getTotalBytes()` grants `10240 * 4^(tier.index() - 1)` bytes (**10×** AE2's nominal byte label: `10,240` B on `1k` up to `2,621,440` B on `256k`), with `tier.idleDrain()` AE/t and `1` upgrade slot.
- **Tags:** `data/minecraft/tags/block/mineable/pickaxe.json`.
- **In-game guide:** Ships 10 AE2 GuideME pages under `assets/appliedsoul/ae2guide/`.

## Technical behaviour

- **Mixins (`appliedsoul.mixins.json`):** `1` common mixin, `0` client, `0` server:
  - `SoulSurgeBlockEntityMixin` (`SoulSurgeBlockEntity`) — cancels `serverTick` at `HEAD` when the target block behind the Soul Surge (`RotatableBlock.FACING_ALL.getOpposite()`) is already registered in `BroadcastOwners` on that `ServerLevel`, preventing regular Soul Surges from stacking on top of a Soul Broadcast.
- **Soul Collector (`SoulCollectorLogic.java`):** Requires an AE2 channel. Scans chunks in radius equal to installed `appliedsoul:range_card` count for `SoulLaserBaseBlockEntity` blocks, reads `SoulCapabilities.BLOCK` from `Direction.UP`, and inserts souls into the ME network via `SoulKey.INSTANCE` (`soulplied_energistics`).
- **Soul Broadcast (`SoulBroadcastLogic.java`):** Requires an AE2 channel. Drains `10` souls from ME storage every `SOUL_TIME * 10` ticks and ticks linked blocks/block entities directly.
- **Disassembly:** `SoulCellItem` supports shift-right-click disassembly via `StorageCellDisassemblyRecipe` when empty.
- **Lang:** 25 keys (`3` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wireless soul blocks | `appliedsoul:soul_collector` | Wireless ME importer scanning chunks within `range_card` radius for Soul Laser Bases. |
| Wireless soul blocks | `appliedsoul:soul_broadcast` | Wireless tick accelerator consuming `10` ME souls per `SOUL_TIME * 10` ticks (`ACCELERATION_TICK * 6` ticks/cycle). |
| Tools & cards | `appliedsoul:broadcast_connect_tool` | Links target blocks to a `soul_broadcast` (`BroadcastOwners`). |
| Tools & cards | `appliedsoul:range_card` | Upgrade card increasing `soul_collector` chunk-scan radius. |
| Intermediates | `appliedsoul:ender_star` | Inscriber intermediate used in `broadcast_connect_tool` and `soul_broadcast`. |
| Intermediates | `appliedsoul:soul_cell_housing` | Housing for `1k`–`256k` ME Soul Storage Cells. |
| Soul storage cells (5) | `appliedsoul:soul_storage_cell_{1k,4k,16k,64k,256k}` | `10,240` / `40,960` / `163,840` / `655,360` / `2,621,440` bytes (`10×` label), `1` upgrade slot, AE2 `StorageTier` idle drains; shift-right-click disassembles when empty. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [industrial-foregoing-souls](industrial-foregoing-souls.md), [soulplied-energistics](soulplied-energistics.md).

## Needs a runtime test

- Confirm whether `SoulBroadcastLogic`'s `6×` multiplier over `ConfigSoulSurge.ACCELERATION_TICK` is acceptable on server TPS alongside standard Soul Surges.

## Evidence

- Jar metadata & data: `appliedsoul-1.21.1-2.2.0.jar` (`META-INF/neoforge.mods.toml`, `appliedsoul.mixins.json`, `data/appliedsoul/recipe/`).
- Decompiled source: `.cache/mod-reference/src/applied-soul/main/net/yxiao233/appliedsoul/` (`common/registry/SoulItems.java`, `common/item/SoulCellItem.java`, `common/me/logic/SoulBroadcastLogic.java`, `common/me/logic/SoulCollectorLogic.java`, `mixin/SoulSurgeBlockEntityMixin.java`).
- Runtime data: `docs/mods/reference/data/applied-soul.tsv` (11 rows).
