+++
path = "mods/mekanism-additions.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mekanism: Additions

Mekanism: Additions (`mekanismadditions`, `MekanismAdditions-1.21.1-10.7.20.86.jar`, `both` sides) adds 6 baby mob variants with spawn eggs, Obsidian TNT, Walkie-Talkies (with an optional TCP voice server), 18-color balloons, glow panels, and plastic building blocks. It requires `mekanism` `[10.7.20]`, ships zero mixins, and contains 304 TSV entries (303 unique IDs: 6 baby mobs, 2 misc entities, and 296 items).

## Creatures and NPCs

All 6 baby mobs are hostile variants of vanilla monsters added to biomes and structure spawn overrides via NeoForge `mekanismadditions:baby_mob_spawn` modifiers (`shouldSpawn = true`, `weightPercentage = 0.05`, `minSizePercentage = 0.5`, `maxSizePercentage = 0.5`, spawn costs `1.0`× parent). Each sets `isBaby() = true`, multiplies `xpReward` by `2.5`, and applies permanent spawn modifiers from `AdditionsEntityTypes.setupBabyModifiers`: `-50%` movement speed (`ADD_MULTIPLIED_BASE`), `-50%` max health (`ADD_MULTIPLIED_TOTAL`), and `-75%` attack damage (`ADD_MULTIPLIED_TOTAL`). The TSV reports the base `EntityType` attribute values before those modifiers.

| Name | ID | Notes |
| --- | --- | --- |
| Baby Bogged | `mekanismadditions:baby_bogged` | Base 16 HP / 2 dmg (8 HP / 0.5 base dmg after modifiers), hitbox scale `0.5625`. Spawns in 6 biomes (`ars_elemental:flourishing_forest`, `biomeswevegone:pale_bog`, `minecraft:mangrove_swamp`, +3). Strips `HUMANOID_ARMOR` slots; arrow base damage × `arrowDamageMultiplier` (`0.25`). Loot (`entities/baby_bogged`): 0–2 arrows, 0–2 bones, and player-kill 0–1 poison tipped arrows. |
| Baby Creeper | `mekanismadditions:baby_creeper` | Base 20 HP / 2 dmg (10 HP / 0.5 base dmg after modifiers), hitbox scale `0.625`. Spawns in 289 biomes. Explosion radius is `explosionRadius * 0.5` normal, `explosionRadius * 1.0` powered (`ExplosionInteraction.MOB`). Loot (`entities/baby_creeper`): 0–2 gunpowder; music discs if killed by `#minecraft:skeletons`. |
| Baby Enderman | `mekanismadditions:baby_enderman` | Base 40 HP / 7 dmg (20 HP / 1.75 base dmg after modifiers), hitbox scale `0.525`. Spawns in 221 biomes. Loot (`entities/baby_enderman`): 0–1 ender pearls. |
| Baby Skeleton | `mekanismadditions:baby_skeleton` | Base 20 HP / 2 dmg (10 HP / 0.5 base dmg after modifiers), hitbox scale `0.5625`. Spawns in 295 biomes. Strips `HUMANOID_ARMOR` slots; arrow base damage × `0.25`; converts to `mekanismadditions:baby_stray` when frozen. Loot (`entities/baby_skeleton`): 0–2 arrows, 0–2 bones. |
| Baby Stray | `mekanismadditions:baby_stray` | Base 20 HP / 2 dmg (10 HP / 0.5 base dmg after modifiers), hitbox scale `0.5625`. Spawns in 23 biomes; non-spawner spawns require sky visibility after skipping powder snow above. Strips `HUMANOID_ARMOR` slots; arrow base damage × `0.25`; freeze-immune. Loot (`entities/baby_stray`): 0–2 arrows, 0–2 bones, and player-kill 0–1 slowness tipped arrows. |
| Baby Wither Skeleton | `mekanismadditions:baby_wither_skeleton` | Base 20 HP / 2 dmg (10 HP / 0.5 base dmg after modifiers), hitbox scale `0.5625`. Spawns in 1 biome (`regions_unexplored:blackstone_basin`). Strips `HUMANOID_ARMOR` slots. Loot (`entities/baby_wither_skeleton`): -1–1 coal, 0–2 bones, and player-kill wither skeleton skull (`5%` base, `6% + 1%/level` above I with Looting). |
| Balloon (entity) | `mekanismadditions:balloon` | Misc entity (`0.4 × 0.45`, eye `0.725`). Free balloons drift upward (capped `0.2` Y velocity) and pop at max build height. Sneak-use on a block latches it; sneak-use on a living entity latches it and holds the entity at `floor + min(4, ceil(bbHeight))` unless creatively flying. Invulnerable to `#mekanismadditions:balloon_invulnerable` (fall, magic, drown, fly-into-wall). Attacking pops it (`sound_event.mekanismadditions.entity.balloon.pop`, triggers `PLAYER_KILLED_ENTITY` for the `pop_pop` advancement). |
| Obsidian TNT (entity) | `mekanismadditions:obsidian_tnt` | Fire-immune misc entity (`0.98 × 0.98`, eye `0.15`). Spawns lava particles while fused. Uses configured `delay` (default `100` ticks / 5 s) and `blastRadius` (default `12.0`, vs vanilla TNT `80` ticks / `4.0`). Chain-detonated blocks use a randomized short fuse (`nextInt(fuse/4) + fuse/8`). |

## Items and gear

All 16 colored families exist in **18 Mekanism colors**: 16 vanilla dye colors plus `aqua` and `dark_red`. Direct dye crafting exists only for the 16 vanilla dyes; `aqua` and `dark_red` base items (`balloon`, `glow_panel`, `plastic`, `plastic_transparent`) must be made in Mekanism's Painting Machine using `mekanism:aqua` (from `cyan+white` or `light_blue+lime` pigment mixing) or `mekanism:dark_red` (from `black+4 red` or `gray+2 red` pigment mixing). All derived plastic variants can then be crafted directly from their matching colored base block or recolored via dye/painting.

| Name | ID | Notes |
| --- | --- | --- |
| Obsidian TNT | `mekanismadditions:obsidian_tnt` | Shaped: 6 `#c:obsidians/normal` + 3 `minecraft:tnt` → 1. Flammability `75`, ignited by lava, fluid-loggable (`IStateFluidLoggable`), custom dispenser behavior spawns primed entity. |
| Walkie-Talkie | `mekanismadditions:walkie_talkie` | Stacks to 1; shaped: 1 `#c:ingots/osmium` + 3 `#c:ingots/steel` + 1 `#c:circuits/basic` → 1. Data component `mekanismadditions:walkie_data` (channel `1–8`, `running` bool, default `1 / false`, clearable via `#mekanism:config/clearable`). Sneak-use toggles power; Mekanism mode scroll cycles channels `1–8` when on. Voice server is disabled in this pack. |
| Baby Bogged Spawn Egg | `mekanismadditions:baby_bogged_spawn_egg` | Creative/admin only; no recipe, loot, or trade in runtime data. |
| Baby Creeper Spawn Egg | `mekanismadditions:baby_creeper_spawn_egg` | Creative/admin only; no recipe, loot, or trade in runtime data. |
| Baby Enderman Spawn Egg | `mekanismadditions:baby_enderman_spawn_egg` | Creative/admin only; no recipe, loot, or trade in runtime data. |
| Baby Skeleton Spawn Egg | `mekanismadditions:baby_skeleton_spawn_egg` | Creative/admin only; no recipe, loot, or trade in runtime data. |
| Baby Stray Spawn Egg | `mekanismadditions:baby_stray_spawn_egg` | Creative/admin only; no recipe, loot, or trade in runtime data. |
| Baby Wither Skeleton Spawn Egg | `mekanismadditions:baby_wither_skeleton_spawn_egg` | Creative/admin only; no recipe, loot, or trade in runtime data. |
| Balloons (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_balloon` | Shapeless: `#c:leathers` + `#c:strings` + dye → 2 (16 dyes); recolor via dye (1) or Painting Machine (`256` mB pigment → 1, all 18). Right-click releases, sneak-use latches to block or living entity. Tag `#mekanismadditions:balloons`. |
| Glow Panels (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_glow_panel` | Shaped: 2 `#c:glass_panes` + 3 `mekanism:hdpe_sheet` + 2 `#c:dusts/glowstone` + dye → 2 (16 dyes); recolor 4× with dye or 1× with `64` mB pigment. Light level `15`, strength `1.0` / resistance `6.0`, face-mounted (breaks if support face cannot hold center or if placed on `#minecraft:leaves` check — see `BlockGlowPanel`). JEI alias: `Light Source`. Tag `#mekanismadditions:glow_panels`. |
| Plastic Blocks (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic` | Shaped: 4 `mekanism:hdpe_sheet` + dye → 4 (16 dyes); recolor 4× with dye or 1× with `64` mB pigment; 2× slab recombines to 1. Strength `5.0` / resistance `6.0`. Pigment extraction: `48` mB. |
| Slick Plastic Blocks (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_slick_plastic` | Shaped: 4 matching plastic + `#c:slimeballs` → 4; or Enriching 1 matching plastic → 1; recolor 4× dye / `64` mB pigment. Friction `0.98`, strength `5.0` / `6.0`. Pigment extraction: `42` mB. |
| Glow Plastic Blocks (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_glow` | Shapeless: 3 matching plastic + `#c:dusts/glowstone` → 3; recolor 4× dye / `64` mB pigment; 2× glow slab recombines to 1. Light level `10`, emissive, strength `5.0` / `6.0`. Pigment extraction: `42` mB. |
| Reinforced Plastic Blocks (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_reinforced_plastic` | Shaped: 4 matching plastic + `#c:dusts/osmium` → 4; recolor 4× dye / `64` mB pigment. Strength `50.0` / blast resistance `1200.0`. Pigment extraction: `42` mB. |
| Plastic Roads (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_road` | Shaped: 6 `#c:sands` + 3 matching slick plastic → 3; recolor 4× dye / `64` mB pigment. Adds forward movement impulse (`1.6 * slipperiness`) on `stepOn`. Strength `5.0` / `6.0`. JEI alias: `Plastic Path`. Pigment extraction: `42` mB. |
| Transparent Plastic Blocks (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_transparent` | Shaped: 8 `mekanism:hdpe_sheet` + dye → 8 (16 dyes); recolor 8× dye or 1× with `32` mB pigment; 2× transparent slab recombines to 1. Non-occluding, no mob spawns, tints beacons, culls same-color faces, `#minecraft:impermeable`, `#framedblocks:frameable`. Pigment extraction: `42` mB. |
| Plastic Barriers / Fences (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_fence` | Shaped: 4 matching plastic + 2 `#c:rods/plastic` → 3; recolor 4× dye / `64` mB pigment. Water- and lava-loggable (`IStateExtendedFluidLoggable`). Tag `#c:fences/plastic`. |
| Plastic Gates (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_fence_gate` | Shaped: 2 matching plastic + 4 `#c:rods/plastic` → 1; recolor 4× dye / `64` mB pigment. Fluid-loggable (`IStateFluidLoggable`). Tag `#c:fence_gates/plastic`. |
| Plastic Slabs (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_slab` | Shaped: 3 matching plastic → 6; recolor 4× dye / `64` mB pigment. Water- and lava-loggable (when not double). Pigment extraction: `24` mB. |
| Plastic Stairs (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_stairs` | Shaped: 6 matching plastic → 4; recolor 4× dye / `64` mB pigment. Water- and lava-loggable. Pigment extraction: `32` mB. |
| Glow Plastic Slabs (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_glow_slab` | Shaped: 3 matching glow plastic → 6; recolor 4× dye / `64` mB pigment. Light level `10`, emissive, water-/lava-loggable. Pigment extraction: `21` mB. |
| Glow Plastic Stairs (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_glow_stairs` | Shaped: 6 matching glow plastic → 4; recolor 4× dye / `64` mB pigment. Light level `10`, emissive, water-/lava-loggable. Pigment extraction: `28` mB. |
| Transparent Plastic Slabs (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_transparent_slab` | Shaped: 3 matching transparent plastic → 6; recolor 8× dye / `32` mB pigment. Non-occluding, tints beacons, water-/lava-loggable. Pigment extraction: `21` mB. |
| Transparent Plastic Stairs (18 colors) | `mekanismadditions:{aqua,black,blue,brown,cyan,dark_red,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}_plastic_transparent_stairs` | Shaped: 6 matching transparent plastic → 4; recolor 8× dye / `32` mB pigment. Non-occluding, tints beacons, water-/lava-loggable. Pigment extraction: `28` mB. |

## In this pack

- **No pack overrides or scripts:** `mekanismadditions` is not referenced in `pack/kubejs/`, `pack/global_packs/`, `pack/config/Mekanism/` (absent), or `pack/config/ftbquests/`.
- **Default configs (`.cache/mod-reference/server-config/Mekanism/additions.toml`, Prism `config/Mekanism/additions-client.toml`):**
  - `obsidian_tnt`: `delay = 100`, `blastRadius = 12.0`.
  - `voice_server`: `enabled = false`, `voicePort = 36123` (TCP). Client `pushToTalk = true`.
  - `baby_mobs`: `arrowDamageMultiplier = 0.25`; all 6 baby mobs have `shouldSpawn = true`, `minSizePercentage = 0.5`, `maxSizePercentage = 0.5`, `weightPercentage = 0.05`, `spawnCostPerEntityPercentage = 1.0`, `maxSpawnCostPercentage = 1.0`.
- **Advancements (5, all under `mekanism:root`):** `balloon` (craft/hold any balloon), `pop_pop` (hidden goal: pop a balloon entity), `glow_in_the_dark` (craft/hold any glow panel), `not_the_babies` (goal: kill any baby mob), `hurt_by_babies` (hidden goal: take unblocked damage from all 6 baby mobs).

### Problems found

- **Catalog blurb doc drift:** `docs/installed/catalog.toml:767` describes this mod as `"Balloons, obsidian TNT, and armored mobs."` Mekanism: Additions has **baby** mobs, not armored mobs — all 4 skeleton baby variants explicitly strip `HUMANOID_ARMOR` slots on spawn.
- **Dispenser balloon latching overwritten (upstream bug):** `ItemBalloon`'s constructor registers `ItemBalloon.DispenserBehavior`, which checks for `LivingEntity` targets and latches the balloon onto them, but `MekanismAdditions.commonSetup` later overwrites the dispenser behavior for all `AdditionsItems.BALLOONS` with a simpler behavior that only spawns an unlatched floating balloon.
- **Minor upstream data quirks:** `data/mekanismadditions/recipe/pigment_extracting/plastic/{slab,stairs}/transparent<color>.json` omits a `/` between `transparent` and `<color>` (valid recipe ID, loads normally). `data/per-viam-invenire/tags/entity_type/replace_vanilla_navigator.json` includes 5 baby mobs and omits `baby_bogged`.
- **Unobtainable in survival (expected):** The 6 `baby_*_spawn_egg` items have no recipe, loot, or trade in runtime data.
- **`BlockGlowPanel.canSurvive` checks wrong block state (upstream bug):** `BlockGlowPanel.canSurvive` checks `!state.is(BlockTags.LEAVES)` on the glow panel itself instead of the supporting block at `offsetPos`, so the leaves-exclusion check never triggers.

## Technical behaviour

- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `PrimedTnt` (`owner`, `USED_PORTAL_DAMAGE_CALCULATOR`, `usedPortal`), `EntityType` (`immuneTo`, `attachments`), and `Creeper` (`explosionRadius`, `explodeCreeper()`, `spawnLingeringCloud()`).
- **Worldgen modifiers:** 6 biome modifiers (`mekanismadditions:baby_mob_spawn`) and 6 structure modifiers run in `Phase.REMOVE`, reading the adult mob's `SpawnerData` (and `MobSpawnCost` for biomes) and adding scaled baby entries unless blacklisted via `MekanismAPITags.{Biomes,Structures}.BLACKLIST_BABY_*`.
- **Voice server/client:** When `voice_server.enabled = true`, `VoiceServerManager` opens a raw TCP `ServerSocket` on `voicePort` (`36123`) and `VoiceConnection` matches connecting clients to `ServerPlayer` UUIDs by IP address (or `"local"` in singleplayer). Audio is 16 kHz / 16-bit mono signed big-endian PCM. Keybind `key.mekanismadditions.voice` defaults to `U` (GLFW `85`), hold-to-talk when `pushToTalk = true` or toggle otherwise. Walkie-Talkies transmit on the running main-hand (or off-hand) channel and receive on any running Walkie-Talkie in the inventory or off-hand.
- **Extended fluid-logging:** Plastic fences, slabs (non-double), and stairs implement `IStateExtendedFluidLoggable`, allowing both water-logging and lava-logging (`fluid_logged_extension = empty | lava`).
- **Advancement / data component / sound / JEI:** Registers `mekanismadditions:walkie_data` data component, `mekanismadditions:entity.balloon.pop` sound event, parrot imitations data map for 5 baby mobs (excluding `baby_enderman`), and JEI ingredient aliases (`Light Source`, `Plastic Path`, `Radio`).

## Integrations

- **Required dependency:** [mekanism](mekanism.md) (`[10.7.20]`). Used for `hdpe_sheet`, `#c:rods/plastic`, Painting Machine, Enriching Factory/Chamber, Pigment Extracting, and `#mekanism:config/clearable`.
- **Cross-mod recipes & tags:**
  - [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md): `irons_spellbooks:sequenced_assembly/inscription_table` accepts `#c:fences/plastic` (all 18 plastic barriers).
  - [excessive-utilities](excessive-utilities.md): `excessive_utilities:generator_fuel/pink/dyed_pink` accepts `#c:dyed/pink` (all 16 pink-family items).
  - FramedBlocks: all 18 `*_plastic_transparent` blocks are tagged `#framedblocks:frameable`.
  - Per Viam Invenire: 5 baby mobs (`baby_creeper`, `baby_enderman`, `baby_skeleton`, `baby_stray`, `baby_wither_skeleton`) are tagged `#per-viam-invenire:replace_vanilla_navigator`.
  - Common entity tags: `#c:bogged`, `#c:creepers`, `#c:endermen`; vanilla tags `#minecraft:skeletons`, `#minecraft:freeze_immune_entity_types`, `#minecraft:fall_damage_immune`, `#minecraft:no_anger_from_wind_charge`.
  - JEI: `AdditionsJEI` registers `Light Source`, `Plastic Path`, and `Radio` aliases.

## Needs a runtime test

- Verify `baby_wither_skeleton` spawn rate in `regions_unexplored:blackstone_basin` (and Nether fortress structure spawn overrides, which are not listed in the TSV biome counts).
- Verify whether glow panels remain attached when placed on leaves (expected due to `BlockGlowPanel.canSurvive` checking the panel state).
- Verify the dispenser balloon behavior if players report dispensers failing to latch balloons onto mobs.

## Evidence

- `pack/mods/mekanism-additions.pw.toml` — `MekanismAdditions-1.21.1-10.7.20.86.jar`, `sha1:6d4267f953f67c899c2f06e03eb17c65ae79d45e`, CurseForge project `345425`, file `10477461`, `side = "both"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `pack.mcmeta` (0 mixins).
- Decompiled source under `.cache/mod-reference/src/mekanism-additions/main/` (64 files; inspected `MekanismAdditions`, `AdditionsClient`, `AdditionsConfig`, `AdditionsClientConfig`, `AdditionsBlocks`, `AdditionsBlockTypes`, `AdditionsItems`, `AdditionsEntityTypes`, `AdditionsDataComponents`, `AdditionsTags`, `AdditionsKeyHandler`, `AdditionsJEI`, `BlockGlowPanel`, `BlockObsidianTNT`, `EntityObsidianTNT`, `EntityBalloon`, `ItemBalloon`, `ItemWalkieTalkie`, `IStateExtendedFluidLoggable`, `ExtendedFluidLogType`, all 6 `EntityBaby*` classes, `BabyType`, `BabyEntitySpawn{Biome,Structure}Modifier`, `VoiceServerManager`, `VoiceConnection`, `VoiceClient`, and plastic block classes).
- Jar data/lang: `.cache/mod-reference/kit/lang/mekanism-additions.json`, `data/mekanismadditions/{advancement,loot_table/entities,neoforge,recipe,tags}/`, `data/framedblocks/tags/`, `data/per-viam-invenire/tags/`, `data/mekanism/tags/`, `data/c/tags/`, `data/minecraft/tags/`, `data/neoforge/data_maps/`. Also checked `mekanism:pigment_mixing` for `aqua` and `dark_red` in `Mekanism-1.21.1-10.7.20.86.jar`.
- Configs: `.cache/mod-reference/server-config/Mekanism/additions.toml`, Prism `config/Mekanism/additions-client.toml`.
- Runtime data: `docs/mods/reference/data/mekanism-additions.tsv` (304 rows / 303 unique IDs) and `python3 scripts/mod_reference.py show` checks on `obsidian_tnt`, `walkie_talkie`, `red_balloon`, `baby_wither_skeleton`, `aqua_plastic_fence`, and `pink_plastic`.
- Pack doc cross-check: `docs/installed/catalog.toml:767`.
