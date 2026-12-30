+++
path = "mods/aaron.pw.toml"
kind = "library"
status = "verified"
evidence = ["source", "data", "config"]
checked = 2026-12-29
gaps = []
+++

# Aaron

Aaron (`aaron`, `aaron-1.21.1-1.24.1-build.54.jar`, `both` sides, LGPL-3.0-only, Kotlin for Forge `[5.9,)`, author `aaronhowser1`) is a shared utility library required by [excessive-utilities](excessive-utilities.md). It registers no items, blocks, or lang keys; it adds one syncable entity attribute (`aaron:horizontal_air_drag`), a level task scheduler/actor holder, an `AttributeFakePlayer` helper, and entity-NBT stripping utilities.

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1,1.22)`, `kotlinforforge` `[5.12.0,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/`.
- **Server config (`.cache/mod-reference/server-config/aaron-server.toml`, all defaults):**
  - `cleanEntityNbtKeys` — `14` transient keys stripped by `AaronUtil#cleanEntityNbt` (`HurtByTimestamp`, `Sitting`, `FallFlying`, `PortalCooldown`, `FallDistance`, `InLove`, `DeathTime`, `ForcedAge`, `Motion`, `Air`, `OnGround`, `Rotation`, `Pos`, `HurtTime`).
  - `cleanEntityNbtKeysStripUniqueness = ["id", "UUID"]`.
- **AttributeFix generated file:** `attributefix/aaron/horizontal_air_drag.json`.

## Technical behaviour

- **Mixins (`mixins.aaron.json`):** `2` common mixins, `0` client, `0` server:
  - `LevelMixin` (`Level`) — implements `SchedulerHolder` and `LevelActorHolder` to attach per-level `ScheduledTaskHandler` and `LevelActor` lists.
  - `LivingEntityMixin` (`LivingEntity`) — injects into `travel` before `handleRelativeFrictionAndCalculateMovement` to override horizontal air drag when airborne if `aaron:horizontal_air_drag` differs from its default (`0.91`).
- **Attribute (`AaronAttributes.java`):** `aaron:horizontal_air_drag` (`RangedAttribute`, default `0.91`, range `0.0`–`1.0`, syncable).

## Integrations

- **Required dependency:** [kotlin-for-forge](kotlin-for-forge.md).
- **Required by:** [excessive-utilities](excessive-utilities.md).

## Needs a runtime test

- None (utility library).

## Evidence

- Jar metadata: `aaron-1.21.1-1.24.1-build.54.jar` (`META-INF/neoforge.mods.toml`, `mixins.aaron.json`).
- Decompiled source: `.cache/mod-reference/src/aaron/main/dev/aaronhowser/mods/aaron/` (`mixin/LevelMixin.java`, `mixin/LivingEntityMixin.java`, `registry/actual/AaronAttributes.java`, `fake_player/AttributeFakePlayer.java`).
- Config: `.cache/mod-reference/server-config/aaron-server.toml`.
