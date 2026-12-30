+++
path = "mods/prometheus.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Prometheus

Custom fire framework library by Crystal Nest (requires [Cobweb](cobweb.md)). It lets mods and datapacks define named fire types with custom damage, light level, heal/harm inversion, rain extinguishing, flame sprites, campfires, lanterns, torches, and fire charges, and registers the `prometheus:ignite` enchantment entity effect used by [Soul fire'd](soul-fire-d.md). Players notice it through blue soul fire burning, damage, and overlays registered by Soul fire'd and triggered by [Hazen 'N Stuff](hazen-n-stuff.md).

## In this pack

- Adds no standalone blocks, items, entities, recipes, loot, or commands.
- Ships two enchantment tags (`#prometheus:exclusive_set/fire_aspect` containing `minecraft:fire_aspect` and `#prometheus:exclusive_set/flame` containing `minecraft:flame`) and registers three dynamic data packs via Cobweb (`prometheus:fire_source_tags`, `prometheus:campfire_tags`, `prometheus:fire_charge_tags`) to populate `#minecraft:fire`, `#minecraft:campfires`, and `#minecraft:creeper_igniters`.
- Nothing under `pack/` overrides or configures it, and it has no config file.
- No installed mod ships data-driven fires under `data/*/fires/*.json`.
- Only [Soul fire'd](soul-fire-d.md) declares `prometheus` as a required dependency in `neoforge.mods.toml`. However, [Hazen 'N Stuff](hazen-n-stuff.md) directly imports `it.crystalnest.prometheus.api.FireManager` in code (to apply `FireManager.SOUL_FIRE_TYPE`), so removing Prometheus breaks both Soul fire'd and those Hazen 'N Stuff post-hit / set-bonus fire effects.

### Problems found

- **Upstream bug in data-driven fire reload listener (`FireResourceReloadListener.java`):** the field constants `LANTERN_FIELD_NAME`, `TORCH_FIELD_NAME`, and `WALL_TORCH_FIELD_NAME` are all set to `"campfire"`, and `registerFire` calls `removeOrSet(..., "campfire", ...)` for `CAMPFIRE_BLOCK`, `LANTERN_BLOCK`, `TORCH_BLOCK`, and `WALL_TORCH_BLOCK`. Datapacks cannot configure lantern, torch, or wall torch blocks separately from `campfire`. Not currently triggered because no installed mod or pack file defines `data/*/fires/*.json`.
- **Undocumented dependency in pack metadata:** [Hazen 'N Stuff](hazen-n-stuff.md) imports `it.crystalnest.prometheus.api.FireManager` without declaring `prometheus` in its `META-INF/neoforge.mods.toml`. (Also noted on [Soul fire'd](soul-fire-d.md), whose catalog blurb attributes the dependency to Soul fire'd.)

## Technical behaviour

### Fire registry and properties (`Fire`, `FireManager`, `FireRegistrar`)

- `FireManager.DEFAULT_FIRE` represents vanilla fire (`minecraft:`): light `15`, damage `1.0F`, `invertHealAndHarm = false`, `canRainDouse = true`, mapped to vanilla `fire`, `campfire`, `lantern`, `torch`, `wall_torch`, `flame` particle, and `fire_charge`.
- `Fire.Builder` defaults are light `15`, damage `1.0F`, `invertHealAndHarm = false`, `canRainDouse = false`, damage sources `campfire()`, `inFire()`, and `onFire()`, and behavior predicate `entity -> true`.
- `FireManager.affect(...)` sets the entity's synced fire type, checks `behavior.test(entity)` on `ServerLevel`, and if `damage != 0` applies hurt damage (or heals when `damage < 0`, swapping hurt/heal for `isInvertedHealAndHarm()` entities when `invertHealAndHarm` is `true`).
- `FireRegistrar` helpers register custom fire, campfire, lantern, torch, wall torch, particle, and fire charge entries under the fire type's namespace and add dynamic tags (`#minecraft:fire`, `#minecraft:campfires`, `#minecraft:creeper_igniters`). On NeoForge, `FMLSetupEventsHandler` registers dispenser projectile behavior for all registered `FIRE_CHARGE_ITEM`s during `FMLCommonSetupEvent`.
- Registers dynamic block entity type `prometheus:custom_campfire` (marked `@Deprecated` since `1.2.0`) rendered with vanilla `CampfireRenderer`.
- Registers enchantment entity effect codec `prometheus:ignite` (`Ignite(LevelBasedValue duration, ResourceLocation fire_type)`), which calls `FireManager.setOnFire(entity, duration.calculate(level), fireType)`.

### Mixins (`prometheus.mixins.json`)

- **Entity tracking (`EntityMixin`, `SynchedEntityDataBuilderMixin`):** adds a synced `EntityDataAccessor<String>` (`DATA_FIRE_TYPE`, saved to NBT as `"FireType"`). Fire-immune entities ignore `setFireType`. Wraps `baseTick` burn damage via `FireManager.affect` using the entity's current fire type; resets fire type to default on `lavaHurt` and whenever `setRemainingFireTicks(ticks)` is called with `ticks >= getRemainingFireTicks()`.
- **Blocks (`BaseFireBlockMixin`, `CampfireBlockMixin`, `LanternBlockMixin`, `TorchBlockMixin`):** attach a `fireType` field (`FireTypeChanger`). `BaseFireBlockMixin` checks registered `SOURCE_BLOCK` `CustomFireBlock.canSurvive` in `getState` and routes `entityInside` hurt calls through `FireManager.affect`. `CampfireBlockMixin` routes `entityInside` hurt calls through `FireManager.affect`.
- **Projectiles and mobs (`AbstractArrowMixin`, `AbstractHurtingProjectileMixin`, `FireChargeItemMixin`, `SmallFireballMixin`, `ZombieMixin`):** propagate `fireType` from `FireChargeItem.asProjectile` to spawned projectiles, preserve `fireType` on arrow/fireball/zombie ignitions via `FireManager.setOnFire`, and override `SmallFireball.clearFire()` as a no-op.
- **Client rendering (`EntityRenderDispatcherMixin`, `ScreenEffectRendererMixin`):** swap flame sprites `0`/`1` on burning entities and sprite `1` on the first-person fire overlay to `FireClientManager.getSprite0/1(fireType)` when the entity's fire type is registered.
- `prometheus.neoforge.mixins.json` is empty.

### Networking and data-driven fires

- Registers custom payloads `prometheus:register_fire` and `prometheus:unregister_fire`, sent on player login/reload by `FireResourceReloadListener` (reads `data/*/fires/*.json`).
- `Fire.STREAM_CODEC` only syncs `fireType`, `damage`, `invertHealAndHarm`, the first `SOURCE_BLOCK`, and the first `CAMPFIRE_BLOCK`—it omits `light`, `canRainDouse`, additional block IDs, lanterns, torches, particles, and fire charges.

### Access transformer (`META-INF/accesstransformer.cfg`)

- `CampfireBlock.spawnParticles` → `public`
- `TorchBlock.flameParticle` → `protected`, non-final
- `SimpleParticleType.<init>(Z)V` → `public`

## Integrations

- **Required:** [Cobweb](cobweb.md) (`>= 1.4.0`).
- **Required by:** [Soul fire'd](soul-fire-d.md) (`>= 1.2.5`), which registers `minecraft:soul` fire and adds `minecraft:soul_fire_charge` plus the two soul-fire enchantments using `prometheus:ignite`.
- **Direct API caller (undeclared dep):** [Hazen 'N Stuff](hazen-n-stuff.md) calls `FireManager.setOnFire(..., FireManager.SOUL_FIRE_TYPE)` in `HnSDamageSources.java` and `HnSSetBonusEffects.java`.
- **Visual compat:** `subtle_effects` ships `prometheus_fire.json` and `prometheus_soul_fire.json` burning-effect definitions and `PrometheusCompat` to match spark colors and flame particles to Prometheus fire types. [Punchy](punchy.md) reflects on `it.crystalnest.prometheus.api.type.FireTyped` and `FireManager.isRegisteredType` in `PrometheusFlames`.
- **Unrelated namesake:** Xaero's bundled `xaerolib` checks for `earth.terrarium.prometheus`, which is a different mod (not this one).

## Needs a runtime test

- Verify whether `FireManager.getComponentListList(Fire.Component.SOURCE_BLOCK)` in `BaseFireBlockMixin.modifyGetState` interacts cleanly with other fire-placement hooks (`hazentouvelib`, `moonlight`, `createaddition`) when lighting soul fire or Ender fire.
- Confirm that burning entities ignited by Soul Fire Aspect, Soul Flame, Soul Fire Charge, or Hazen 'N Stuff show blue flame overlays and Subtle Effects soul sparks in singleplayer and multiplayer.
- Confirm whether `EntityMixin.onSetRemainingFireTicks` resetting `fireType` to default when `ticks >= getRemainingFireTicks()` unintentionally clears `minecraft:soul` when re-hitting an already burning target with a shorter duration vanilla effect or vice versa.

## Evidence

- Packwiz entry: `pack/mods/prometheus.pw.toml` (`prometheus-neoforge-1.21.1-1.2.5.jar`, `sha1:d7360ff8eb9e77c8b3bc62568565c9d8ec82ca83`, CurseForge project `1365195`, file `9285782`, side `both`).
- Jar metadata: `META-INF/MANIFEST.MF`, `META-INF/neoforge.mods.toml` (`modId="prometheus"`, version `1.2.5`, CNCLv1), `META-INF/accesstransformer.cfg`, `pack.mcmeta`, `prometheus.mixins.json`, `prometheus.neoforge.mixins.json`, `assets/prometheus/lang/en_us.json`, `data/prometheus/tags/enchantment/exclusive_set/{fire_aspect,flame}.json`.
- Decompiled source under `.cache/mod-reference/src/prometheus/main/it/crystalnest/prometheus/`: `CommonModLoader.java`, `ModLoader.java`, `api/{Fire,FireManager,FireRegistrar}.java`, `api/client/FireClientManager.java`, `api/enchantment/{EnchantmentRegistry,Ignite}.java`, `handler/{FMLSetupEventsHandler,FireResourceReloadListener}.java`, `network/{handler/FirePacketHandler,packet/RegisterFirePacket,packet/UnregisterFirePacket}.java`, and all 13 mixin classes in `mixin/`.
- Cross-mod references inspected: `.cache/mod-reference/src/hazen-n-stuff/main/net/hazen/hazennstuff/{HnSUtilities/Spells/HnSDamageSources.java,Setup/HnSSetBonusEffects.java}`, `.cache/mod-reference/src/punchy/main/punchy/compat/PrometheusFlames.java`, `.cache/mod-reference/src/subtle-effects/main/einstein/subtle_effects/compat/PrometheusCompat.java`, and `assets/subtle_effects/subtle_effects/burning_effects/prometheus_{fire,soul_fire}.json` inside the Subtle Effects jar.
- Upstream links from jar metadata: `https://github.com/crystal-nest/prometheus/tree/1.21.1`, `https://github.com/crystal-nest/prometheus/issues`.
