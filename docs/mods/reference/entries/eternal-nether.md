+++
path = "mods/eternal-nether.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# eternal-nether

Eternal Nether (`eternalnether`, `EternalNether-v21.1.3-1.21.1-NeoForge.jar`, `both` sides) adds 3 Nether structures (`catacomb`, `citadel`, `piglin_manor`), 8 mobs, 1 projectile (`warped_ender_pearl`), 2 combat items (`cutlass`, `gilded_netherite_shield`), withered blackstone / warped nether brick building sets, `withered_bone`, `wither_waltz_music_disc`, and 8 spawn eggs.

Required dependencies: `puzzleslib`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No direct pack overrides or scripts:** `eternalnether` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Cross-mod recipe dependency:** `eternalnether:withered_bone` is used in 19 recipes across the pack (including `apotheosis:gateways/tiered/frontier` and `destiny:gun/bad_juju`). `eternalnether:wither_waltz_music_disc` is used in 6 recipes (incl. `ars_technica:blank_disc`, `eternal_starlight:ether_conversion/music_disc`).
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/eternalnether/{structure_toggle_config,structure_placement_config}.json5` enable all 3 structures (`12/4` pre-Structurify, matching the jar; runtime `24/8`).

### Problems found

- **2 vanilla loot table overrides:**
  - `data/minecraft/loot_table/blocks/blackstone.json`: Mining blackstone without Silk Touch drops `eternalnether:cobbled_blackstone` instead of `minecraft:blackstone`.
  - `data/minecraft/loot_table/entities/wither_skeleton.json`: Replaces vanilla bones with `0–2` `eternalnether:withered_bone` (plus Looting), alongside vanilla coal and skull drops.
- **Global Piglin Brute AI replacement:** `PiglinBruteAiMixin` overrides `PiglinBruteAi.findNearestValidAttackTarget` at `HEAD` and `PiglinAiMixin` makes angering nearby Piglins also anger idle `PiglinBrute`s within 16 blocks.
- **No Armageddon locks:** `eternalnether:cutlass` and `eternalnether:gilded_netherite_shield` are not gated by `armageddon_gear_tags.js`.

## Technical behaviour

- **Mixins (`eternalnether.common.mixins.json`, `eternalnether.neoforge.mixins.json`):**
  - `PiglinAiMixin`: On `angerNearbyPiglins`, alerts idle `PiglinBrute`s within 16 blocks (respecting `RULE_UNIVERSAL_ANGER`); `isWearingGold` checks `ModPiglinBruteAi.makesPiglinsNeutral`.
  - `PiglinBruteAiMixin`: Replaces `findNearestValidAttackTarget` with `ModPiglinBruteAi.findNearestValidAttackTarget`; writes `MemoryModuleType.UNIVERSAL_ANGER` (600t) on `setAngerTarget` when `RULE_UNIVERSAL_ANGER` is true.
  - `PlayerNeoForgeMixin`: Cancels `Player.disableShield` while using `gilded_netherite_shield` (immune to axe shield-disable).
- **Code-only obtain paths:**
  - `cutlass`: Equipped in mainhand by `Wraither` (`Wraither.java:59`).
  - `gilded_netherite_shield`: Rare offhand on non-crossbow `PiglinHunter` (`0.05 * f`, `PiglinHunter.java:68`) and thrown as a reward by `PiglinPrisoner.finishRescue()` (`PiglinPrisoner.java:411`).

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Catacomb | `eternalnether:catacomb` | `underground_decoration`, spacing `24/8` | Pre-Structurify `12/4`, `soul_sand_valley`, 8-chunk exclusion from `minecraft:nether_complexes`. |
| Citadel | `eternalnether:citadel` | `surface_structures`, spacing `24/8` | Pre-Structurify `12/4`, `warped_forest`, 4-chunk exclusion from `minecraft:nether_complexes`. |
| Piglin Manor | `eternalnether:piglin_manor` | `surface_structures`, spacing `24/8` | Pre-Structurify `12/4`, `crimson_forest`, 6-chunk exclusion from `minecraft:nether_complexes`. |

## Creatures and NPCs

| Name | ID | Stats | Spawn |
| --- | --- | --- | --- |
| Corpor | `eternalnether:corpor` | 60 HP, 4 dmg | Structure/mob spawn; drops `withered_bone`. |
| Piglin Hunter | `eternalnether:piglin_hunter` | 50 HP, 7 dmg | `eternalnether:piglin_manor`; rare `gilded_netherite_shield` offhand. |
| Piglin Prisoner | `eternalnether:piglin_prisoner` | 24 HP, 6 dmg | Rescue throws `gilded_netherite_shield`. |
| Warped Enderman | `eternalnether:warped_enderman` | 55 HP, 8.5 dmg | `eternalnether:citadel`; drops `warped_ender_pearl`. |
| Wex | `eternalnether:wex` | 14 HP, 4 dmg | Structure/mob spawn. |
| Withered Skeleton Horse | `eternalnether:wither_skeleton_horse` | 35 HP | Creature; drops `withered_bone`. |
| Wither Skeleton Knight | `eternalnether:wither_skeleton_knight` | 60 HP, 2 dmg, 2 armor | Structure/mob spawn; drops `withered_bone`. |
| Wraither | `eternalnether:wraither` | 24 HP, 2 dmg | Equips `cutlass` in mainhand. |

Helper / projectile entities (`entity-other`): `eternalnether:warped_ender_pearl`.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Gear | `eternalnether:{cutlass,gilded_netherite_shield}` | `cutlass`: 312 dur, +5 AD, -1.6 AS (`Wraither` drop). `gilded_netherite_shield`: 1512 dur, axe-disable immune (`PiglinHunter` / `PiglinPrisoner` rescue). Both carry Epic Fight stamina/poise stats. |
| Withered & disc items | `eternalnether:{warped_ender_pearl,wither_waltz_music_disc,withered_bone,withered_bone_block,withered_bone_meal}` | `withered_bone` replaces vanilla bones on Wither Skeletons (19 pack recipes). `wither_waltz_music_disc` loots in Dungeons Arise mines (+4). |
| Building blocks & ores | `eternalnether:{chiseled_warped_nether_bricks,chiseled_withered_blackstone,cobbled_blackstone,cracked_withered_blackstone,cracked_withered_blackstone_slab,cracked_withered_blackstone_stairs,cracked_withered_blackstone_wall,netherite_bell,soul_stone,warped_nether_brick_slab,warped_nether_brick_stairs,warped_nether_brick_wall,warped_nether_bricks,withered_basalt,withered_blackstone,withered_blackstone_slab,withered_blackstone_stairs,withered_blackstone_wall,withered_coal_block,withered_debris,withered_quartz_block}` | 21 block items; `cobbled_blackstone` replaces blackstone drops without Silk Touch. |
| Spawn eggs | `eternalnether:*_spawn_egg` | 8 creative spawn eggs matching the 8 entities above. |

## Integrations

- **Dependencies:** `puzzleslib`.
- **Stacks with:** [betternether-neoforge](betternether-neoforge.md), [jadens-nether-expansion](jadens-nether-expansion.md), [infernal-expansion-redux](infernal-expansion-redux.md), [just-in-nether](just-in-nether.md), [nether-remastered](nether-remastered.md).
- **Soft tags:** `enderzoology:tags/entity_type`.

## Needs a runtime test

- Confirm whether `eternalnether`'s `wither_skeleton.json` override conflicts with `iceandfire:witherbone` drops (`MobMixin`) or other mods expecting vanilla bones from Wither Skeletons.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/eternal-nether/main/fuzs/eternalnether/`: `mixin/{PiglinAiMixin,PiglinBruteAiMixin}.java`, `neoforge/mixin/PlayerNeoForgeMixin.java`, `world/entity/monster/Wraither.java`, `world/entity/monster/piglin/{PiglinHunter,PiglinPrisoner}.java`.
- Jar data: `EternalNether-v21.1.3-1.21.1-NeoForge.jar` (`data/minecraft/loot_table/blocks/blackstone.json`, `data/minecraft/loot_table/entities/wither_skeleton.json`, `data/eternalnether/worldgen/structure_set/*.json`).
- Configs: `.cache/mod-reference/server-config/cristellib/eternalnether/*.json5`.
- Runtime data: `docs/mods/reference/data/eternal-nether.tsv`.
