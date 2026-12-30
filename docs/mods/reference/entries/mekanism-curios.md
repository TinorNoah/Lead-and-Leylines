+++
path = "mods/mekanism-curios.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Mekanism Curios

Mekanism Curios adds two player-only Curios slots for [Mekanism](mekanism.md)'s Portable QIO Dashboard and Portable Teleporter, plus three keybinds to open those GUIs or trigger a quick-teleport directly from the equipped slot. It registers no items, blocks, entities, recipes, or config files of its own.

## Items and gear

No new items are added. The mod defines two size-1, non-cosmetic player Curios slots (`data/mekanismcurios/curios/entities/slots.json`, `slots/qio.json`, `slots/teleporter.json`) and tags one existing [Mekanism](mekanism.md) item into each (`data/curios/tags/item/qio.json`, `teleporter.json`).

| Slot | Item ID | Behaviour and pack recipe |
| --- | --- | --- |
| QIO (`#curios:qio`, icon `mekanismcurios:slot/qio_slot`) | `mekanism:portable_qio_dashboard` | Also receives a `CuriosCapability.ITEM` registration in `MekanismCurios#registerCapabilities` (minimal lambda returning the `ItemStack`). Opened from the slot via the `Open Portable QIO` keybind (default `Y`). Final pack recipe (`crafting_shaped`, unchanged): 7× `#c:pellets/polonium` + `mekanism:qio_dashboard` + `mekanism:teleportation_core`. |
| Teleporter (`#curios:teleporter`, icon `mekanismcurios:slot/teleporter_slot`) | `mekanism:portable_teleporter` | Uses [Curios](curios.md)' default tagged-item equipping (no explicit `CuriosCapability.ITEM` registration). Opened from the slot via `Open Portable Teleporter` (default `U`), or triggered directly without opening a GUI via `Quick-Teleport` (default `I`). Final pack recipe (`mekanism:mek_data`, unchanged): 2× `mekanism:energy_tablet` + 2× `#c:circuits/basic` + `mekanism:teleportation_core`. |

### Keybinds (`key.categories.mekanismcurios`)

All three keybinds are registered with `KeyConflictContext.IN_GAME` in `MekanismCuriosClient.ClientModBusEvents#onKeyRegister` (`dev.tonimatas.mekanismcurios.util.KeyBinding`).

| Display name | Translation key | Default key | Action |
| --- | --- | --- | --- |
| Open Portable QIO | `key.mekanismcurios.protableqio` *(sic)* | `Y` (`GLFW` 89) | Sends `OpenPortableQIOPacket(CuriosSlots.QIO)` to open the equipped `mekanism:portable_qio_dashboard` GUI. |
| Open Portable Teleporter | `key.mekanismcurios.portableteleporter` | `U` (`GLFW` 85) | Sends `OpenPortableQIOPacket(CuriosSlots.TELEPORTER)` to open the equipped `mekanism:portable_teleporter` GUI. |
| Quick-Teleport | `key.mekanismcurios.quickteleport` | `I` (`GLFW` 73) | Sends `QuickTeleportActionPacket` to teleport immediately to the closest `TileEntityTeleporter` on the equipped teleporter's saved frequency. |

## In this pack

- **Side and dependencies:** `side = "both"`, version `1.2.1`, license MIT, author `TonimatasDEV`. Requires `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1]`, `mekanism` `[10,)`, and `curios` `[9,)` (ordering `AFTER` both).
- **Overrides and configs:** No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `mekanismcurios`, and the mod ships no config files. Both `.cache/mod-reference/server-config/curios-common.toml` (`slots = []`) and `curios-server.toml` (`keepCurios = "DEFAULT"`) leave the `qio` and `teleporter` slots at their defaults, so slot items follow the `keepInventory` gamerule on death.
- **Dimension locks:** Quick-Teleport calls `TileEntityTeleporter.teleportEntityTo(...)`, which calls `entity.changeDimension(...)` for cross-dimensional travel. This fires NeoForge's `EntityTravelToDimensionEvent`, which [kubejs-scripts](../pack/kubejs-scripts.md) (`pack/kubejs/server_scripts/dimension_locks_and_collisions.js`) intercepts to block locked dimensions.
- **Local keybind state:** The local Prism instance `options.txt` retains the defaults `Y`, `U`, and `I`. Those keys are shared with many other bindings in this pack (13 total bindings on `Y`, 7 on `U`, and 11 on `I`, including `modern_industrialization.toggle_3x3` / `xaero_minimap_settings` on `Y`, `jei.showUses` / `mekanismadditions.voice` / `xaero_waypoints_key` on `U`, and `modularrouters.moduleInfo` / `pointblack.inspect` on `I`).
- **Pack doc drift:** `docs/installed/catalog.toml`, `docs/mods/content.md`, `docs/installed/mekanism.md`, and `docs/mods/manifest.md` describe the mod only as putting the Portable QIO in a Curios slot, omitting the `teleporter` slot and the Portable Teleporter / Quick-Teleport keybinds.

### Problems found

- **Energy deducted before dimension-lock cancellation (`QuickTeleportActionPacket.java`):** `QuickTeleportActionPacket#handle` posts `MekanismTeleportEvent.PortableTeleporter`, then calls `energyExtraction.run()`, sets `teleporter.didTeleport.add(...)` and `teleporter.teleDelay = 5`, and only afterward calls `TileEntityTeleporter.teleportEntityTo(...)`. If the pack's `EntityTravelToDimensionEvent` handler in `pack/kubejs/server_scripts/dimension_locks_and_collisions.js` cancels a cross-dimensional Quick-Teleport into a locked dimension, the energy cost and teleporter state update have already occurred. (Mekanism's own `PacketPortableTeleporterTeleport` follows the same ordering.)
- **Silent failure paths in Quick-Teleport (`QuickTeleportActionPacket.java`):** Four error conditions send a red chat message (`quickteleport.empty`, `quickteleport.notconnected`, `quickteleport.noenergy`, `quickteleport.notfound`), but if `FrequencyType.TELEPORTER.getFrequency(identity, player.getUUID())` returns `null`, if the target `TileEntityTeleporter` is missing/unloaded, or if an exception occurs inside the `try` block, the packet returns silently with no player feedback.
- **Default keybind collisions:** `Y`, `U`, and `I` collide with multiple other bindings in the pack's local `options.txt` (counts above). Players will likely need to rebind them.

## Technical behaviour

### Networking

Registered in `MekanismCurios#registerNetworking` with protocol version `"1"`, both `commonToServer` on `MainThreadPayloadHandler`:

- `mekanismcurios:portable_qio_packet` (`OpenPortableQIOPacket`): Carries a `CuriosSlots` enum (`QIO` or `TELEPORTER`), stores it on the `ServerPlayer` via `PlayerBridge#mci$setSlot`, looks up the first matching Curio stack via `CuriosApi.getCuriosInventory(player)`, and if it is an `IGuiItem` invokes `ItemSecurityUtils.get().claimOrOpenGui(level, player, null, item.getContainerType()::tryOpenGui)` with `hand = null`.
- `mekanismcurios:quick_teleport_action_packet` (`QuickTeleportActionPacket`): Empty unit payload. Reads the equipped `mekanism:portable_teleporter`, extracts its `FrequencyIdentity` from `MekanismDataComponents.getFrequencyComponent(...)`, finds the closest `GlobalPos` on that frequency, computes energy cost via `TileEntityTeleporter.calculateEnergyCost(player, teleWorld, coords)` (default Mekanism formula when unconfigured: base `1000` + `10` × distance, plus `10000` cross-dimension penalty, scaled by `1 + passengerCount` before `stopRiding()` runs), posts `MekanismTeleportEvent.PortableTeleporter`, resets `player.connection.aboveGroundTickCount = 0` (enabled by the access transformer), closes any open container, sends `PacketPortalFX`, dismounts if riding, calls `TileEntityTeleporter.teleportEntityTo(..., false, DimensionTransition.DO_NOTHING)`, and plays `SoundEvents.PLAYER_TELEPORT` plus teleporter particles. Note that like Mekanism's own `PacketPortableTeleporterTeleport`, `PacketPortalFX` is sent to trackers of `coords.pos()` inside `player.level()` rather than `player.blockPosition()`.

### Access transformer and mixins

- `META-INF/accesstransformer.cfg` widens `ServerGamePacketListenerImpl#aboveGroundTickCount` to `public` (used to avoid kick timers on Quick-Teleport).
- `mekanismcurios.mixins.json` (`required: true`, `defaultRequire: 1`, 11 common mixins, no client/server-only mixins):
  - `PlayerMixin` — implements `PlayerBridge`, adding `@Unique private CuriosSlots mci$slot = null` to `Player`. Note: `MekanismCurios.getSlot(Player)` dereferences `mci$getSlot()` without a null check, assuming `OpenPortableQIOPacket` ran first whenever `hand == null`.
  - `ContainerTypeRegistryObjectMixin` — redirects `writeEnum` in `lambda$tryOpenGui$0` to `writeNullable(..., FriendlyByteBuf::writeEnum)` so `InteractionHand` can be `null`.
  - `MekanismItemContainerTypeMixin` — redirects `readEnum` in `lambda$item$0`, `lambda$item$1`, and `lambda$qioDashboard$3` to `readNullable` for `InteractionHand`.
  - `PacketUtilsMixin` — **globally** injects at `HEAD` of `mekanism.common.network.PacketUtils#enumCodec(Class)` and cancels it, wrapping every Mekanism `PacketUtils.enumCodec` in `ByteBufCodecs.optional(...).map(opt -> opt.orElse(null), Optional::ofNullable)` with `OutOfBoundsStrategy.WRAP`. This allows `null` `InteractionHand` values in Mekanism packets (and changes wire encoding for all `PacketUtils.enumCodec` users in Mekanism by prefixing an optional presence byte).
  - `ItemSecurityUtilsMixin`, `PacketItemGuiInteractMixin`, `PacketPortableTeleporterTeleportMixin`, `PacketSetItemFrequencyMixin` — redirect `getItemInHand` in `claimOrOpenGui` / `handle` to `MekanismCurios.getHandOrCuriosItem(player, hand)`, returning the Curios slot stack when `hand == null`.
  - `PacketItemButtonPressMixin` — redirects both `getItemInHand` in `handle` (to `getHandOrCuriosItem`) and `writeEnum` in `lambda$handle$0` (to `writeNullable`).
  - `MekanismItemContainerMixin` — when `hand == null`, replaces `stillValid` with a check that the player's tracked Curios slot still holds the same item type, and in `addInventorySlots` tracks non-selected hotbar slots via `SyncableItemStack` before canceling the rest of the method.
  - `PortableQIODashboardContainerMixin` — when `hand == null`, overrides `stillValid` with the same Curios slot check and adds a `SyncableItemStack` tracker at `RETURN` of `addInventorySlots` writing back to `MekanismCurios.setSlot(...)` and `this.stack`.

### Localization quirk

- `assets/mekanismcurios/lang/en_us.json` and `KeyBinding.java` both spell the Portable QIO keybind translation key `key.mekanismcurios.protableqio` (missing/swapped letters in "portable"); the displayed name is still `"Open Portable QIO"`. Also includes `zh_cn.json`.

## Integrations

- **[Mekanism](mekanism.md):** Hooks into `ItemPortableQIODashboard`, `ItemPortableTeleporter`, `TileEntityTeleporter`, `ItemSecurityUtils`, `MekanismItemContainer`, `PortableQIODashboardContainer`, `ContainerTypeRegistryObject`, `MekanismItemContainerType`, `PacketUtils`, `PacketItemButtonPress`, `PacketItemGuiInteract`, `PacketPortableTeleporterTeleport`, and `PacketSetItemFrequency`.
- **[Curios](curios.md):** Declares player slots `qio` and `teleporter`, populates `#curios:qio` and `#curios:teleporter`, registers `CuriosCapability.ITEM` for `mekanism:portable_qio_dashboard`, and queries `CuriosApi.getCuriosInventory(player)`.

## Needs a runtime test

- Confirm whether Quick-Teleport actually deducts energy without teleporting when targeting a dimension locked by `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`.
- Confirm whether `PortableQIODashboard` and `PortableTeleporter` GUIs stay synced and keep changes (frequency, crafting grid, security owner) when opened via `Y`/`U` from Curios slots alongside other Mekanism addons in this pack.
- Confirm whether `PacketUtilsMixin` wrapping every `PacketUtils.enumCodec` into an optional codec interacts cleanly with all Mekanism addon network packets in this pack.
- Confirm whether Quick-Teleport still works when `mekanism:portable_teleporter` has no explicit `CuriosCapability.ITEM` registration, and check actual in-game keybind conflict behaviour for `Y`, `U`, and `I`.

## Evidence

- `pack/mods/mekanism-curios.pw.toml` — `mekanismcurios-1.21.1-1.2.1.jar`, `sha1:652371b8622d60d8d4d9528493095beb0c903aa8`, `side = "both"`, CurseForge project `1251061` / file `6602973`.
- Archive metadata inspected directly from `.cache/mod-files/652371b8622d60d8d4d9528493095beb0c903aa8` (SHA-1 verified): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `mekanismcurios.mixins.json`, `assets/mekanismcurios/lang/en_us.json`, `data/curios/tags/item/{qio,teleporter}.json`, `data/mekanismcurios/curios/entities/slots.json`, `data/mekanismcurios/curios/slots/{qio,teleporter}.json`.
- Decompiled source read in full (all 18 Java files under `.cache/mod-reference/src/mekanism-curios/main/dev/tonimatas/mekanismcurios/`): `MekanismCurios`, `MekanismCuriosClient`, `bridge/PlayerBridge`, `util/{CuriosSlots,KeyBinding}`, `networking/{OpenPortableQIOPacket,QuickTeleportActionPacket}`, and all 11 mixins.
- Cross-checked Mekanism targets under `.cache/mod-reference/src/mekanism/main/`: `TileEntityTeleporter`, `PacketPortableTeleporterTeleport`, `PacketUtils`, `ContainerTypeRegistryObject`, `MekanismItemContainer`, `PortableQIODashboardContainer`, `UsageConfig`, and `MekanismItems`.
- Final pack data checked via `python3 scripts/mod_reference.py show mekanism:portable_qio_dashboard` and `mekanism:portable_teleporter`, `rg` across `pack/kubejs`, `pack/global_packs`, and `pack/config`, `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`, `.cache/mod-reference/server-config/curios-{common,server}.toml`, and local Prism `options.txt`.
