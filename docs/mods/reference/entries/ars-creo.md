+++
path = "mods/ars-creo.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Creo

Ars Creo (`ars_creo`, `ars_creo-1.21.1-5.4.0.jar`, `both` sides) bridges [Ars Nouveau](ars-nouveau.md) and [Create](create.md) with the Starbuncle Wheel kinetic generator, Create contraption behaviours for spell turrets, source jars, portals, and ritual braziers, Display Link sources for turrets and source jars, a Create fluid capability bridge on Potion Jars, and Create train hats on Ars Nouveau GeckoLib mobs. It registers 1 TSV ID (`ars_creo:starbuncle_wheel`).

Required dependencies: `ars_nouveau` (`[5.0.0,)`), `create` (`[6.0.9,)`), `neoforge` (`[21,)`), `minecraft` (`[1.20.6,1.21.2)`). No bundled JarJar libraries.

## Resources, machines and logistics

| Name | ID | Notes |
| --- | --- | --- |
| Starbuncle Wheel | `ars_creo:starbuncle_wheel` | Rotational generator (`StarbuncleWheelBlock` / `StarbuncleWheelTile`, `GeneratingKineticBlockEntity` + GeckoLib `GeoBlockEntity`). Emits light level `10`, `noOcclusion()`, `SoundType.STONE`, hardness `2.0`, resistance `6.0`. Mineable with `#minecraft:mineable/axe` and `#minecraft:mineable/pickaxe`; self-drop loot table `ars_creo:blocks/starbuncle_wheel` with `minecraft:survives_explosion`. Crafted via shapeless recipe `ars_creo:starbuncle_wheel`: 1x `ars_nouveau:starbuncle_charm` + 1x `create:water_wheel`. Generates `wheelBaseSpeed` (`16` RPM default) or `wheelMaxSpeed` (`24` RPM default) when a block matching `#c:storage_blocks/gold` (`Tags.Blocks.STORAGE_BLOCKS_GOLD`) is placed at `pos.relative(facing.getClockWise())` while `FACING` is horizontal. Stress capacity is `wheelStressCapacity` (`16.0` SU/RPM default: `256` SU at 16 RPM, `384` SU at 24 RPM). Shafts connect along `FACING.getAxis()`. Placement uses player horizontal facing (opposite if sneaking) or copies the `FACING` of an adjacent `ars_creo:starbuncle_wheel` when placed against it. Registers Create `KineticStats` tooltip modifier; `hideStressImpact()` returns `true`. |

## Lore and guidance

- **Worn Notebook entries (`ArsNouveauRegistry.registerDocumentation`):** Registers 3 entries under `DocumentationRegistry.CRAFTING`:
  - Starbuncle Wheel (`ars_creo.page1.starbuncle_wheel`, crafting page for `ars_creo:starbuncle_wheel`).
  - `ars_creo.display_link` (`ars_creo.page1.ars_creo.display_link`, crafting pages for Create Display Link and Display Board).
  - `ars_creo.fluid_tank` (`ars_creo.page1.ars_creo.fluid_tank`, intro page only).
- **Creative tab:** `ars_creo:general` (`itemGroup.ars_creo.general`), icon `ars_creo:starbuncle_wheel`, placed before `CreativeModeTabs.SPAWN_EGGS`.

## Integrations

- **Create contraption behaviours (`CreateCompat.setup`):**
  - `ars_nouveau:basic_spell_turret`: `BasicTurretBehavior` (`MovingInteractionBehaviour` — fires on player interaction) and `AbstractTurretBehavior` (`MovementBehaviour`).
  - `ars_nouveau:timer_spell_turret`: `TimerTurretBehavior` (`MovementBehaviour` — fires when `ticksToSignal > 0 && gameTime % ticksToSignal == 0`).
  - `ars_nouveau:spell_turret` (Enchanted Spell Turret): `EnhancedTurretBehavior` (`MovementBehaviour` — fires on `visitNewPosition`, once per new block visited).
  - `ars_nouveau:rotating_spell_turret`: Registered for Display Links only, not contraption movement or interaction.
  - `ars_nouveau:source_jar` and `ars_nouveau:creative_source_jar`: `SourceJarBehavior` (`MovementBehaviour`) registers a `ContraptionSourceProvider` in `SourceManager.INSTANCE` on `startMoving`/`tick` and removes it on `stopMoving`, exposing onboard jars as a single `ISourceTile` (`ContraptionSource`).
  - `ars_nouveau:portal`: `PortalBehavior` + `PortalMovingInteraction` + `BlockMovementChecks.registerMovementAllowedCheck` returning `SUCCESS`, and added to `#create:brittle` (`data/create/tags/block/brittle.json`). Teleports colliding or intersecting entities (except the contraption entity itself) to the portal NBT's `warp`/`dim`/`xRot`/`yRot`, resets `fallDistance = 0.0`, plays `SoundEvents.ILLUSIONER_MIRROR_MOVE`, and spawns 4 `ParticleTypes.PORTAL` particles.
  - `ars_nouveau:ritual_brazier`: `RitualBehavior` + `RitualInteraction` (delegates directly to `super.handlePlayerInteraction`) + `BlockMovementChecks` returning `SUCCESS`. Uses a stand-in `RitualBrazierTile` to spawn decorative/active particles, consume matching dropped `ItemEntity` stacks within `new AABB(pos).inflate(1.0)` every 5 ticks when not running, draw required source within radius `6` via `SourceUtil.takeSourceMultipleWithParticles`, tick the ritual, and write state back to `context.blockEntityData`.
- **Create Display Link sources (`CreateCompat.setupDisplayBehaviors`):**
  - `ars_creo:turret` (`TurretDisplaySource`): Bound to `ars_nouveau:basic_spell_turret`, `ars_nouveau:timer_spell_turret`, `ars_nouveau:rotating_spell_turret`, and `ars_nouveau:spell_turret` (blocks and block entities). Requires `stats.maxRows() >= 2`. Outputs spell name + display string, or `No Spell set.` when empty; joins lines with `\n` for `LecternBlockEntity` targets.
  - `ars_creo:source_jar` (`SourceJarDisplaySource`): Bound to `ars_nouveau:source_jar` (block and block entity). Requires `stats.maxRows() >= 2`. Outputs `Source: <amount>`; joins lines with `\n` for `LecternBlockEntity` targets.
- **Create Fluid Tank ↔ Potion Jar bridge (`PotionTank`):** Registered via `RegisterCapabilitiesEvent` for `Capabilities.FluidHandler.BLOCK` on `BlockRegistry.POTION_JAR_TYPE`. Converts between Ars Nouveau potion units and mB at `POTION_TO_MB = 2.5` (`MB_TO_POTION = 0.4`, rounded up with `Mth.ceil`). Accepts only `AllFluids.POTION` source fluids carrying `DataComponents.POTION_CONTENTS` and drains as `BottleType.REGULAR`.
- **Create Train Hats (`GeoEntityRendererMixin`, `GeoTrainHatRenderer`, `TrainHatMap`):** Client-only mixin on GeckoLib's `GeoEntityRenderer#renderRecursively` rendering `EntityHats.getHatFor(entity)` on 10 Ars Nouveau entity types: `ars_nouveau:starbuncle` (`head`), `ars_nouveau:familiar_starbuncle` (`head`), `ars_nouveau:amethyst_golem` (`body`), `ars_nouveau:drygmy` (`head`), `ars_nouveau:familiar_drygmy` (`head`), `ars_nouveau:alakarkinos` (`hat`), `ars_nouveau:whirlisprig` (`head`), `ars_nouveau:familiar_whirlisprig` (`head`), `ars_nouveau:bookwyrm` (`head`), and `ars_nouveau:familiar_bookwyrm` (`head`).

## In this pack

- **No pack overrides:** Zero references in `pack/kubejs/`, `pack/global_packs/`, `pack/config/` (including FTB Quests). No Armageddon tier locks or recipe replacements apply to `ars_creo:starbuncle_wheel`.
- **Runtime config (`.cache/mod-reference/server-config/ars_creo-common.toml`, identical to Prism instance config):**
  - `wheelBaseSpeed = 16` (default `16`, range `> 0`)
  - `wheelMaxSpeed = 24` (default `24`, range `> 0`)
  - `wheelStressCapacity = 16.0` (default `16.0`, range `>= 0.0`)

### Problems found

- **Upstream animation filename mismatch (`assets/ars_creo/animations/starbuncle_wheel_animation.json`):** Uses `*_animation.json` rather than GeckoLib's expected `*.animation.json` suffix (`StarbuncleWheelModel` points to this exact path). Existing note at `docs/mods/known-client-asset-issues.md:57` groups Ars Creo under `*_animations.json` (plural), which does not match the actual filename in `5.4.0`.
- **Upstream lang text vs. gold-block check mismatch (`ars_creo.page1.starbuncle_wheel`):** The Worn Notebook page says placing a gold block "in front of the wheel" increases RPM, whereas `StarbuncleWheelTile.findGoldBlock()` actually checks `pos.relative(direction.getClockWise())` for horizontal facings and matches the tag `#c:storage_blocks/gold` (`Tags.Blocks.STORAGE_BLOCKS_GOLD`), not just `minecraft:gold_block`.
- **Upstream `PotionTank.fill()` clamping and rounding bugs (`common/PotionTank.java`):** When `action` is `EXECUTE` and the jar is empty, `fill()` returns `resource.getAmount()` without clamping to `this.capacity`. When the jar already contains potion, `fill()` passes the full `resource.getAmount()` to `jar.add(..., Mth.ceil(resource.getAmount() * 0.4))` rather than `Math.min(filled, resource.getAmount())`. Both `fill()` and `drain()` apply `Mth.ceil(... * 0.4)`, so 1 mB rounds up to 1 potion unit (equivalent to 2.5 mB).
- **Upstream unused network packets (`ACNetworking`):** Registers `ars_creo:update_jar` (`PacketUpdateJarContraption`) and `ars_creo:update_contraption` (`PacketUpdateContraption`) as `playToClient` payloads on protocol `"2"`, but neither packet is instantiated or sent anywhere in `ars_creo`'s code. `PacketUpdateContraption.onClientReceived` also dereferences `getActorAt(this.structurePos).right` without checking for null.
- **Upstream placeholder metadata:** `pack.mcmeta` contains `"description": "examplemod resources"` and `"pack_format": 4`; `META-INF/MANIFEST.MF` sets `Specification-Title: Ars Caelum`.

## Technical behaviour

- **Mixins (`ars_creo.mixins.json`, `JAVA_17`):**
  - Common: `SourceUtilMixin` — injects into `SourceUtil.takeSourceMultiple` and `SourceUtil.hasSourceNearby`. When a `ContraptionSource` reports `hasInfiniteSource() == true` (a `ars_nouveau:creative_source_jar` is onboard), `hasSourceNearby` immediately returns `true` and `takeSourceMultiple` refunds any source already taken from earlier providers before returning `List.of(provider)`.
  - Client: `GeoEntityRendererMixin` — injects at `RETURN` of `GeoEntityRenderer#renderRecursively` to draw Create train conductor hats via `GeoTrainHatRenderer`.
- **Turret contraption casting (`ITurretBehavior`, `ContraptionCaster`, `ContraptionUtils`):**
  - Uses `ANFakePlayer.getPlayer(world)` and `ContraptionCaster` (wraps `contraption.getStorage().getAllItems()` in a single `FilterableItemHandler`, `CasterType.OTHER`, no-op `expendMana`).
  - Attempts `ContraptionUtils.removeSourceFromContraption` first; if insufficient, falls back to `SourceUtil.hasSourceNearby` / `SourceUtil.takeSourceMultipleWithParticles` within radius `6`.
  - Only handles `MethodProjectile` (spawns `EntityProjectileSpell` with direction `facing * 0.5 + context.motion`, speed `0.4`, inaccuracy `0.0`; note `facingVec.normalize()` is called without reassigning the immutable `Vec3`, harmless for cardinal directions) and `MethodTouch` (casts on block at dispense position).
- **Contraption source registry (`SourceInfo`, `SourceJarInfo`, `CreativeSourceJarInfo`):**
  - `SourceJarInfo` wraps `ars_nouveau:source_jar` (`SourceJarTile.SOURCE_TAG`, max `10000`, transfer rate `10000`) and computes fill blockstate as `Math.min(11, Math.max(source / 1000 + 1, 0))` (gives `1` even when `source == 0`).
  - `CreativeSourceJarInfo` wraps `ars_nouveau:creative_source_jar`, reports `1000000` for source/max/transfer, and no-ops add/remove.
- **Portal behaviour quirks (`PortalBehavior.java`):** `entityQueue` in `PortalData` is allocated as a `HashSet` and never read or written. `handleEntity` calls `PortalTile.teleportEntityTo(..., PortalTile.getServerLevel(...), ...)` before checking `if (serverWorld == null) return;`.
- **Config registration:** `ArsCreo` registers `CreoConfig.SERVER_CONFIG` under `ModConfig.Type.COMMON` (producing `ars_creo-common.toml`).
- **Placeholder class:** `com.hollingsworth.ars_creo.ModEntities` is empty.
- **Client rendering:** `StarbuncleWheelModel` binds `geo/starbuncle_wheel.geo.json`, `textures/block/starbuncle_wheel.png`, and `animations/starbuncle_wheel_animation.json` (animations in JSON: `run_master`, `run`, `run2`, `dance_master`, `wheel`), driving the `wheel` bone's Y rotation from `AnimationTickHolder.getRenderTime(...) * speed * 0.3F` (negated for `SOUTH` and `EAST`). `StarbuncleWheelRenderer` rotates non-vertical facings `-90°` around Y. `ClientHandler` also registers a `GeoItemRenderer` for the wheel item with `wheel` bone `rotY = 0.0F`.

## Needs a runtime test

- Confirm whether GeckoLib loads `assets/ars_creo/animations/starbuncle_wheel_animation.json` at runtime or drops the `run` animation due to the `_animation.json` filename (the wheel bone rotation itself is driven in code via `setCustomAnimations`).
- Verify Create train hat rendering on the 10 mapped Ars Nouveau GeckoLib mobs (`GeoEntityRendererMixin` is client-only and is not executed by the server smoke test).
- Test `PotionTank` fill/drain behaviour with Create pipes near empty and full Potion Jars to confirm the clamping and `Mth.ceil(... * 0.4)` rounding effects.

## Evidence

- Packwiz: `pack/mods/ars-creo.pw.toml` (`ars_creo-1.21.1-5.4.0.jar`, `sha1:22a6afd4fbe76354acc9c1ba076c89a94d120d94`, CurseForge project `575698`, file `8139067`, side `both`).
- Archive inspected: `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/mods/ars_creo-1.21.1-5.4.0.jar` (`META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `ars_creo.mixins.json`, `assets/ars_creo/lang/en_us.json`, `assets/ars_creo/animations/starbuncle_wheel_animation.json`, `data/ars_creo/recipe/starbuncle_wheel.json`, `data/ars_creo/loot_table/blocks/starbuncle_wheel.json`, `data/create/tags/block/brittle.json`, `data/minecraft/tags/block/mineable/{axe,pickaxe}.json`).
- Decompiled source: all 40 Java files under `.cache/mod-reference/src/ars-creo/main/com/hollingsworth/ars_creo/`.
- TSV & lang: `docs/mods/reference/data/ars-creo.tsv` (1 item), `.cache/mod-reference/kit/lang/ars-creo.json` (18 keys).
- Configs: `.cache/mod-reference/server-config/ars_creo-common.toml` and `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/config/ars_creo-common.toml`.
- Runtime data & pack search: `python3 scripts/mod_reference.py show` on `ars_creo:starbuncle_wheel`, `ars_nouveau:starbuncle_charm`, and `create:water_wheel`; `rg` over `pack/kubejs`, `pack/global_packs`, and `pack/config`; `docs/mods/known-client-asset-issues.md:57`.
