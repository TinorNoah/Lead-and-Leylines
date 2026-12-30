+++
path = "mods/lodestone.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Lodestone

Lodestone (`lodestone`, `lodestone-1.21.1-1.8.2.jar`, `both` sides) is Lodestar's shared library providing rendering/shader/post-process utilities, world and screen particles, screenshake, world events, magic damage attributes, extended block sounds, multiblock/sign helpers, and admin commands. It registers no items, blocks, entities, or creatures (`0` TSV rows; `314` decompiled Java files; `31` lang keys).

Required dependencies in `META-INF/neoforge.mods.toml`: `neoforge` (`[21.0.0-beta,)`) and `minecraft` (`[1.21,1.21.1)`). Author: `Lodestar`. License: `GPLv3`. Bundled JarJar libraries: none.

## In this pack

- **Overrides:** None under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- **Runtime configs:**
  - Client config (Prism instance `config/lodestone-client.toml`): `graphics.particle.buffer_particles = true`, `graphics.particle.screen_particles = true`, `graphics.fire.fire_overlay_offset = 0.0` (range `0.0–1.0`), `screenshake.screenshake_intensity = 1.0` (range `0.0–5.0`), `model.lod_distance_multiplier = 1.0` (range `0.1–10.0`).
  - Generated AttributeFix configs (`.cache/mod-reference/server-config/attributefix/lodestone/` and Prism instance `config/attributefix/lodestone/`): `magic_damage.json`, `magic_proficiency.json`, and `magic_resistance.json` — all keep `modify_range.value = false` (`0.0–2048.0`).
- **Role:** Required library for [jadens-nether-expansion](jadens-nether-expansion.md). Also contributes shaders to the pack's startup shader-loading step (see `docs/audit/audit.md:121`).

### Problems found

- **Stale catalog blurb:** `docs/installed/catalog.toml:546` (and generated `docs/mods/manifest.md:422` and `docs/installed/magic.md:90`) describes Lodestone as `"Library Spectrum needs."`. In fact, `spectrum-1.13.1-1.21.1-neo.jar` (`META-INF/neoforge.mods.toml`) does not depend on `lodestone` (it lists an optional `AFTER` ordering dependency on Lodestar's `malum`, which is not installed). The only installed mod declaring a dependency on `lodestone` is [jadens-nether-expansion](jadens-nether-expansion.md) (`[1.8.2,)`).
- **Declared Minecraft range excludes `1.21.1`:** `META-INF/neoforge.mods.toml` specifies `versionRange="[1.21,1.21.1)"`, using an exclusive upper bound that does not match `pack/pack.toml`'s `1.21.1`.
- **Two client config options are unwired:** `ClientConfig.FIRE_OVERLAY_OFFSET` (`graphics.fire.fire_overlay_offset`) and `ClientConfig.LOD_DISTANCE_MULTIPLIER` (`model.lod_distance_multiplier`) are defined in `lodestone-client.toml` (with `options.lodestone.fire_offset` lang keys for the fire option), but neither field is referenced anywhere outside `ClientConfig.java` in the decompiled source.
- **Magic resistance is skipped without a `LivingEntity` attacker:** In `LodestoneAttributeEventHandler.processAttributes`, `#c:is_magic` damage is divided by `lodestone:magic_resistance`, but `event.setNewDamage(amount)` is only called inside `if (source.getEntity() instanceof LivingEntity attacker && ...)`. Magic damage with no living attacker ignores `magic_resistance`.
- **Unplaceable painting variants:** `data/lodestone/painting_variant/lefunny.json` (4×4) and `microfunny.json` (1×1) both reference `lodestone:lefunny`, and the jar adds neither to `minecraft:painting_variant/placeable`.

## Technical behaviour

- **Attributes (`LodestoneAttributes`, added to all living entity types via `EntityAttributeModificationEvent`):**
  - `lodestone:magic_resistance` — default `1.0`, range `0.0–2048.0`, syncable, percentage display. Divides incoming `#c:is_magic` damage (clamped divisor min `0.01`, subject to the attacker check noted above).
  - `lodestone:magic_proficiency` — default `1.0`, range `0.0–2048.0`, syncable, percentage display. Multiplies outgoing `#c:is_magic` damage dealt by a `LivingEntity`.
  - `lodestone:magic_damage` — default `0.0`, range `0.0–2048.0`, syncable, base ID `lodestone:base_magic_damage`. In `LivingDamageEvent.Post`, when damage type matches `#c:can_trigger_magic_damage` (default: `minecraft:player_attack`), deals bonus `minecraft:magic` damage equal to `magic_damage` (scaled by `Player.getAttackStrengthScale(0.0F)` unless `#c:ignores_magic_attack_cooldown_scalar`), resetting `target.invulnerableTime = 0` first.
- **Other registries:**
  - **Particles (`LodestoneParticleTypes`):** 10 world particle types (`wisp`, `smoke`, `sparkle`, `twinkle`, `star`, `spark`, `extruding_spark`, `thin_extruding_spark`, `terrain`, `item`). `LodestoneScreenParticleTypes` adds 5 client screen particle types (`wisp`, `smoke`, `sparkle`, `twinkle`, `star`).
  - **Block entities (`LodestoneBlockEntities`):** `lodestone:multiblock_component` and `lodestone:sign`, dynamically collecting blocks implementing `ILodestoneMultiblockComponent` or extending `LodestoneStandingSignBlock` / `LodestoneWallSignBlock`.
  - **Recipe serializer:** `lodestone:nbt_carry` (`NBTCarryRecipe.Serializer`).
  - **Attachment type:** `lodestone:world_event_data` (serializable `WorldEventAttachment`).
  - **Custom registry:** `lodestone:world_event_type` (synced).
  - **Placement modifiers:** `lodestone:chance`, `lodestone:dimension`.
  - **Enchantment component & loot param sets:** `lodestone:slot_bound_attributes` (applied in `ItemAttributeModifierEvent`), plus `lodestone_enchanted_entity` and `lodestone_enchanted_damage`.
  - **Command argument types:** `lodestone:world_event_type_arg`, `lodestone:world_event_instance_arg`.
- **Networking (`LodestoneNetworkPayloads`, channel `lodestone`, version `"1"`):** 5 play-to-client payloads — `totem_of_undying`, `sync_world_event`, `update_world_event`, `screenshake`, and `particle_effect`.
- **Commands (`LodestoneCommands`):** `/lode` (aliased by `/lodestone`):
  - `devsetup` (permission level `2`): sets `keepInventory = true`, `doMobSpawning = false`, `doDaylightCycle = false`, `doWeatherCycle = false`, `mobGriefing = false`, clear weather (`6000` ticks), and day time `16000`.
  - `worldevent`: subcommands `list`, `getdata`, `freeze`, `unfreeze`, and `remove`.
- **Client rendering and shaders:**
  - `LodestoneShaders` registers 17 `ShaderHolder` programs and 1 `ComputeProgram` (`lodestone:sdf`); the jar ships 63 files under `assets/lodestone/shaders/`.
  - `ClientGameEvents` renders world events `AFTER_SKY`, flushes `LodestoneRenderHandler` `AFTER_WEATHER`, ticks screen particles on `RenderFrameEvent.Post`, and cleans up buffers/models/render passes on shutdown.
  - `ClientConfig.DELAYED_PARTICLE_RENDERING` controls whether `LodestoneWorldParticle` uses the delayed buffer; `ENABLE_SCREEN_PARTICLES` toggles screen particle rendering; `SCREENSHAKE_INTENSITY` scales `ScreenshakeHandler` amplitude.
- **Mixins (`lodestone.mixins.json`, `JAVA_17`, `defaultRequire = 1`):**
  - Common (3): `BlockItemMixin`, `EntityMixin`, and `LivingEntityMixin` — invoke `ExtendedSoundType` callbacks on block placement, step, and fall sounds.
  - Client (12): `MultiPlayerGameModeMixin` (`ExtendedSoundType` hit sound), `GameRendererMixin` (resize listeners, `RenderPassHandler`, view-bob extraction), `LevelRendererMixin` (destroy effects, post-process passes), `ShaderInstanceMixin` / `EffectInstanceMixin` / `EffectProgramMixin` / `PostChainMixin` / `VertexBufferMixin` (custom shader samplers, custom texture targets, resource lifecycle), `GuiMixin` (tracks hotbar rendering flag), `GuiGraphicsMixin` (early/late item screen particles), plus 2 empty stub mixins (`AbstractContainerScreenMixin`, `CreativeModeInventoryScreenMixin`).
- **Access transformers (5 files):** `META-INF/blockproperties.cfg` (33 lines), `miscellaneous.cfg` (13 lines), `recipebuilders.cfg` (55 lines), `rendering.cfg` (30 lines), `renderstates.cfg` (26 lines).
- **Data tags in jar:**
  - `data/c/tags/damage_type/`: `can_trigger_magic_damage` (`minecraft:player_attack`), `ignores_magic_attack_cooldown_scalar` (empty), `is_magic` (`minecraft:magic`, `minecraft:indirect_magic`).
  - `data/c/tags/item/ingots/*` and `nuggets/*` (10 metals each: aluminum, cobalt, copper, lead, nickel, osmium, silver, tin, uranium, zinc — only `ingots/copper` contains `minecraft:copper_ingot`), `data/c/tags/item/tools/knives.json` (empty), `data/farmersdelight/tags/item/tools/knives.json` (empty).
  - `data/lodestone/tags/item/`: `enchantable/{axe,knife,melee,ranged,shield,weapon}.json` and `enchantment_holder.json` (`minecraft:book`, `minecraft:enchanted_book`).
- **Pack metadata quirk:** `pack.mcmeta` lists `"pack_format": 15` and literal `"${modId} resources"`.

## Integrations

- **Dependents:** [jadens-nether-expansion](jadens-nether-expansion.md) (`Jadens-Nether-Expansion-2.4.1.jar`) declares a required dependency on `lodestone` (`[1.8.2,)`). `41` decompiled files under `netherexp` import `team.lodestar.lodestone` (particles, render types, post-processing `NetherHeatDistortionPostprocessor`, screenshake, VFX builders, easing, datagen helpers).
- **Optional compatibility:** [curios](curios.md) — `CuriosCompat.init()` checks `ModList.get().isLoaded("curios")` and registers equipped curios lookup in `ItemEventHandler`.
- **Other pack references:** [attributefix](attributefix.md) generates default config files for the three `lodestone` attributes. [apothic-compats](apothic-compats.md) references `lodestone:magic_resistance`, `lodestone:magic_proficiency`, and `lodestone:magic_damage` in affixes that are inactive in this pack because they require `malum`. [spectrum](spectrum.md) has no dependency on `lodestone` despite the stale catalog blurb.

## Needs a runtime test

- Confirm whether any mod uses `graphics.particle.buffer_particles = true` alongside Sodium without visual ordering issues (the config comment warns about delayed particle buffering compatibility).

## Evidence

- `pack/mods/lodestone.pw.toml` — CurseForge project `616457` / file `7264731`, `lodestone-1.21.1-1.8.2.jar`, `sha1:d1f7c638fac5192e01b1873f27e694a3c262ad11`.
- Jar metadata (`lodestone-1.21.1-1.8.2.jar`, 684 entries): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `lodestone.mixins.json`, 5 AT `.cfg` files, `assets/lodestone/lang/en_us.json` (31 keys), `data/` tags and painting variants, `assets/lodestone/shaders/` (63 files).
- Decompiled source (`.cache/mod-reference/src/lodestone/main/`, 314 files): `LodestoneLib`, `ClientConfig`, `CuriosCompat`, `GameEvents`, `ClientGameEvents`, `ClientModEvents`, `ModEvents`, `LodestoneAttributeEventHandler`, `DevWorldSetupCommand`, `registry/common/*`, `registry/client/LodestoneShaders`, `mixin/common/*`, `mixin/client/*`.
- Runtime configs: Prism instance `config/lodestone-client.toml` and `config/attributefix/lodestone/*.json`; `.cache/mod-reference/server-config/attributefix/lodestone/*.json`.
- Pack & dependent checks: `docs/installed/catalog.toml:546`, `docs/mods/manifest.md:422`, `docs/installed/magic.md:90`, `docs/audit/audit.md:121`, `pack/pack.toml`; `rg` across `pack/kubejs`, `pack/global_packs`, and `pack/config` returned no overrides; scan of 676 available `pack/mods/*.pw.toml` jars confirmed only `jadens-nether-expansion` declares a dependency on `lodestone` (`spectrum-1.13.1-1.21.1-neo.jar` does not); `41` files in `.cache/mod-reference/src/jadens-nether-expansion/main/` import `team.lodestar.lodestone`; `python3 scripts/mod_reference.py show lodestone:lefunny` and `lodestone:magic_damage`.
