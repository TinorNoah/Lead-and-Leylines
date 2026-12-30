+++
path = "mods/leylines-patches.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data"]
checked = 2026-12-28
gaps = []
+++

# Lead and Leylines Patches

Lead and Leylines Patches (`leylines_patches`, `leylines-patches-0.2.18.jar`, `both` sides, author `TinorNoah`) is the pack's own compatibility, stability, and small-feature mod. It ships **34** mixins (`23` common, `10` client, `1` server), 1 MixinSquared canceller, 2 ASM bytecode transforms, distant fluid throttling (absorbed from Fluidium), and AE2-linked Construction Sticks (`appliedsticks`). It registers no TSV items/blocks/entities (`0` TSV rows; `2` tooltip lang keys for Applied Sticks).

Required dependencies: `neoforge [21.1.268,)`, `minecraft [1.21.1,1.21.2)`, `modern_industrialization [2.5.14]`, `extended_industrialization [1.16.5-1.21.1]`, `er_animations [6.1.1-neoforge]`. Bundled JarJar library: `mixinsquared-neoforge-0.3.9`.

## In this pack

- **Exact version pins (`META-INF/neoforge.mods.toml`, `docs/mods/rules.md:53`):**
  - **Required exact pins:** `modern_industrialization [2.5.14]`, `extended_industrialization [1.16.5-1.21.1]`, `er_animations [6.1.1-neoforge]`.
  - **Optional exact pins:** `replication [1.21.1-1.2.8]` (client), `sodium [0.8,0.9)` (client), `taczpackupgrader [2.1.3]` (both), `kryzenth [2.0.1]` (both), `singulo_arsenal [0.4.2]` (client), `create [6.0.10]` (both), `justdirethings [1.5.7]` (both).
- **Testing caveat (`AGENTS.md`):** Dedicated-server smoke tests never load the `10` client mixins, so client fixes always require a manual client test.
- **No configs or pack overrides:** Controlled solely by JAR version and JVM property `-Dleylines.maxBlockAtlasSpriteSize` (default `128`).

### Problems found

- **No runtime bug found in `leylines_patches` itself:** Note that exact pins in `neoforge.mods.toml` intentionally block updating pinned mods without updating `leylines_patches` alongside them.

## Technical behaviour

### Mixin plugin & canceller

- **`LeylinesMixinPlugin.java`:** Conditionally enables optional mixins via `LoadingModList`, registers `AppliedIndustrializationJadeCanceller` with MixinSquared, and performs two ASM `preApply` transforms:
  - Bridges `SodiumVertexBufferWriterCompatMixin` (`push` ↔ `sodium$push`).
  - Stubs `ServerKryzenthRoyalArmorMixin` (`appendHoverText` cleared to `RETURN` on dedicated servers).
- **`AppliedIndustrializationJadeCanceller.java`:** Cancels `aeind.mixin.MachineComponentFluidsProviderMixin` when `aeind` is version `1.4.4`.

### Non-mixin subsystems

- **Fluid throttling (`fluid/FluidThrottleTracker.java`, `FtbChunksClaimGuard`, `FluidThrottleServerLevelMixin`):** Absorbs Fluidium (`HORIZONTAL_CHUNK_RADIUS = 2`, `VERTICAL_BLOCK_RANGE = 16`, `VERTICAL_REBUILD_THRESHOLD = 4`, `DELAY_CHANCE = 0.5F`), skipping forced chunks and FTB Chunks claims.
- **Applied Sticks (`appliedsticks/*`, 7 classes):** Loaded when both `ae2` and `constructionstick` are present; registers `StickJobPacket` (play-to-client) and AE2 Wireless Access Point linking (`tooltip.appliedsticks.{unlinked,linked}`).
- **Atlas sprite downscaler (`BlockAtlasSpriteDownscaler.java`):** `DEFAULT_MAX_FRAME_SIZE = 128` (`leylines.maxBlockAtlasSpriteSize`); downscales oversized square block textures while preserving tall animated strips (`32×1024`, `16×512`).
- **Default items pass (`DefaultItemsPass.java`):** `ThreadLocal<Integer>` depth guard around Epic Fight default item assignment so attribute/enchantment lookup failures warn and fall back to base modifiers/enchantments.

### All 34 mixins (`leylines_patches.mixins.json`, `JAVA_21`, `defaultRequire: 1`)

| Side | Mixin class | Target(s) |
| --- | --- | --- |
| common | `Ae2BlockEntityLookupMixin` | `AEBaseEntityBlock` |
| common | `Ae2NotLoadedMixin` | `AEBaseBlockEntity` |
| common | `ArmageddonMachineToolLockMixin` | 24 Armageddon tool-lock procedures (Iron→Shadow + Enchanted); cancels when `entity instanceof FakePlayer` |
| common | `ArsNouveauSourceCapMixin` | `SourceUtil` (2 hooks) |
| common | `CreateCollisionAxisMixin` | `ContinuousOBBCollider$ContinuousSeparationManifold` |
| common | `DefaultItemsPassAttributeFallbackMixin` | `CommonHooks` |
| common | `DefaultItemsPassEnchantmentFallbackMixin` | `EventHooks` |
| common | `EpicFightDefaultItemsPassMixin` | `CommonItemCapabilityProvider` |
| common | `ExtendedAeMatrixShapeUpdateMixin` | `TileAssemblerMatrixBase` |
| common | `ExtendedIndustrializationEnchantmentLookupMixin` | EI `ElectricToolItem`, `Steam...` |
| common | `FakePlayerHasChannelMixin` | `NetworkRegistry` |
| common | `FluidThrottleServerLevelMixin` | `ServerLevel` |
| common | `JustDireThingsClickerSweepMixin` | `FakePlayerUtil` |
| common | `JustDireThingsCreatureCatcherMixin` | `CreatureCatcherEntity` |
| common | `JustDireThingsItemFilterMixin` | `FilterableBE` |
| common | `JustDireThingsMachineDropMixin` | `BaseMachineBlock` |
| common | `JustDireThingsSensorLivingMixin` | `SensorT1BE` |
| common | `KryzenthJeiMobInfoMixin` | `KryzenthJeiPlugin` |
| common | `ModernIndustrializationEnchantmentLookupMixin` | MI `SteamDrillItem`, `Diesel...` |
| common | `PatakosBossesConfigPathMixin` | `DivineMap` |
| common | `TacticalBreachingGunshotLogMixin` | `DistantGunshotHandler` (3 hooks) |
| common | `TaczPackUpgraderRecipeDirMixin` | `Upgrader` |
| common | `WoverNumericProviderRaceMixin` | `NumericProviderRegistry` |
| client | `ClientBlockAtlasSpriteCapMixin` | `SpriteLoader` (2 hooks) |
| client | `ClientExtendedIndustrializationEnchantmentLookupMixin` | EI `ElectricToolItem`, `Steam...` |
| client | `ClientIrisSkipBlocksSpecularMixin` | `AtlasPBRLoader` |
| client | `ClientKryzenthCapeLayerMixin` | `BackArmorCapeLayer` |
| client | `ClientModernIndustrializationEnchantmentLookupMixin` | MI `SteamDrillItem`, `Diesel...` |
| client | `ClientMoreCullingLazyShapeCacheMixin` | `BlockBehaviour$BlockStateBase` (priority `1500`, 2 hooks) |
| client | `ClientReplicationCreativeTabRegistryMixin` | `Replication` |
| client | `ClientSinguloArsenalJeiNullResultMixin` | `ArsenalJeiPlugin` |
| client | `ClientTacticalBreachingHeatGuardMixin` | `ClientWeaponHeatHandler` |
| client | `SodiumVertexBufferWriterCompatMixin` | `VertexBufferWriter` (paired with ASM `preApply` bridge) |
| server | `ServerKryzenthRoyalArmorMixin` | `RoyalArmorItem` (paired with ASM `preApply` stub) |

## Integrations

- **Required pinned targets:** [modern-industrialization](modern-industrialization.md), [extended-industrialization](extended-industrialization.md), [epic-fight-bks-armaments](epic-fight-bks-armaments.md).
- **Optional patched targets & systems:** [applied-energistics-2](applied-energistics-2.md), [applied-industrialization](applied-industrialization.md), [armageddon](armageddon.md), [ars-nouveau](ars-nouveau.md), [construction-sticks](construction-sticks.md), [create](create.md), [epic-fight-mod](epic-fight-mod.md), `extendedae`, [ftb-chunks-forge](ftb-chunks-forge.md), [irisshaders](irisshaders.md), [just-dire-things](just-dire-things.md), [kryzenth](kryzenth.md), [moreculling](moreculling.md), [patakos-bosses](patakos-bosses.md), [replication](replication.md), [singulo-arsenal](singulo-arsenal.md), [sodium](sodium.md), [tacz-pack-upgrader](tacz-pack-upgrader.md), [tacz-tactical-breaching](tacz-tactical-breaching.md), [worldweaver-neoforge](worldweaver-neoforge.md).

## Needs a runtime test

- All `10` client mixins require a manual client test whenever `leylines_patches` or any pinned target is updated (the headless smoke test skips client mixins).
- Confirm `ArmageddonMachineToolLockMixin` allows fake-player machines to break blocks and deal damage with locked-tier tools while still blocking real players.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/leylines-patches/main/`: `LeylinesPatches.java`, `LeylinesMixinPlugin.java`, `AppliedIndustrializationJadeCanceller.java`, `BlockAtlasSpriteDownscaler.java`, `DefaultItemsPass.java`, `fluid/FluidThrottleTracker.java`, `appliedsticks/AppliedSticksIntegration.java`, and all `34` files under `mixin/`.
- Jar metadata: `leylines-patches-0.2.18.jar` (`META-INF/neoforge.mods.toml`, `leylines_patches.mixins.json`).
- Lang: `.cache/mod-reference/kit/lang/leylines-patches.json` (2 keys).
- Existing docs: `docs/mods/performance.md:65`, `docs/mods/rules.md:53,60`.
