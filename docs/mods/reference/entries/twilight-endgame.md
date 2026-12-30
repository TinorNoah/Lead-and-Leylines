+++
path = "mods/twilight-endgame.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# twilight-endgame

Twilight Endgame (`twilight_endgame`, `TwilightEndgame-1.0.0-1.21.1.jar`, `both` sides) adds a single endgame boss (`ruler_of_the_land`) that replaces Twilight Forest's Final Castle WIP placeholder, along with its guaranteed trophy (`ruler_trophy`) and unbreakable sword (`ruler_of_the_land_sword`).

No required dependencies declared in `neoforge.mods.toml`, no mixins, and no villager trades.

## In this pack

- **Progression-critical trophy:** `twilight_endgame:ruler_trophy` is required by:
  - `pack/config/ftbquests/quests/chapters/act1_verdant_veil.snbt:6,89` (chapter icon and quest item).
  - `pack/kubejs/server_scripts/fractured_realities_recipes.js:388` (`lead_leylines:keystone_2_verdant`).
  - `pack/kubejs/server_scripts/fractured_realities_recipes.js:488` (`kubejs:fracture_seal_emerald`).
- **No Armageddon lock:** `twilight_endgame:ruler_of_the_land_sword` is not gated in `armageddon_gear_tags.js`.
- **No config file:** No config spec is shipped or generated.

### Problems found

- **Legacy plural tag/advancement folders:** Ships `data/minecraft/tags/items/swords.json` (plural `items/`, ignored in 1.21.1 so `ruler_of_the_land_sword` misses `#minecraft:swords`) and an empty `data/twilight_endgame/advancements/` folder.
- **Unlisted `twilight_endgame:ruler_trophy` / sword obtain paths in runtime data:** Both drops happen purely in Java (`die()` / `dropCustomDeathLoot()`), not via loot tables, so they show empty `obtain` in `twilight-endgame.tsv`.
- **Coupled to Twilight Forest WIP placeholder:** `ruler_of_the_land` has no natural spawn placement (`init()` is empty); it relies on `twilightforest` spawning an entity tagged `final_castle_wip` (verified present in `twilightforest-1.21.1-4.8.3345-universal.jar`: `FinalCastleBossGazeboComponent.class`, `EntityEvents.class`).
- **Runs server command on death:** `RulerOfTheLandEntityDiesProcedure` executes `weather clear 15d` with permission level 4 on every boss death.

## Technical behaviour

- **Boss spawning (`RulerSpawningProcedureProcedure.java`):** On `PlayerTickEvent.Post` in biome `twilightforest:final_plateau`, searches `±40` blocks around the player for entities tagged `"final_castle_wip"`. Prefers `EntityType.INTERACTION`, spawns `twilight_endgame:ruler_of_the_land` 3 blocks above it (`MobSpawnType.COMMAND`), and discards all matching placeholders. Every 20 ticks, also discards WIP `TextDisplay` banners within `±64` blocks (`"Final Castle WIP."`, `"discord.experiment115.com"`, `"follow development of the mod:"`, `"Join our Discord server to"`).
- **Boss stats & immunities (`RulerOfTheLandEntity.java`):** `500` HP, `2` armor, `99.0` knockback resistance, `0.0` base attack damage (damage comes from custom procedures: `RulerDash`, `RulerKick`, `RulerSwing`, `RulerTeleport`, `RulerThunder`), `6000` XP reward, persistent (`removeWhenFarAway = false`), blue boss bar. Immune to fire, `AbstractArrow` projectiles, potions/`AreaEffectCloud`/poison, fall, cactus, drown, lightning, explosions, falling anvil, dragon breath, and wither/wither skull.
- **Guaranteed drops:**
  - `RulerOfTheLandEntity.dropCustomDeathLoot()` spawns 1 `twilight_endgame:ruler_of_the_land_sword`.
  - `RulerOfTheLandEntityDiesProcedure.execute()` (called from `die()`) runs `weather clear 15d` and spawns 1 `twilight_endgame:ruler_trophy`.
- **Unbreakable sword (`RulerOfTheLandSwordItem.java`):** Uses `DataComponents.UNBREAKABLE = new Unbreakable(false)` (tooltip hidden), base damage bonus `8.0F` + `SwordItem.createAttributes(..., 3, -2.4F)` = `+11` AD / `-2.4` AS, plus Epic Fight poise/stance modifiers.
- **Trophy wearable (`RulerTrophyItem.java`):** Equippable in `EquipmentSlot.HEAD` (GeckoLib animated item).

## Creatures and NPCs

| Name | ID | Stats | Spawn |
| --- | --- | --- | --- |
| Ruler Of The Land | `twilight_endgame:ruler_of_the_land` | 500 HP, 2 armor, 6000 XP, persistent | Replaces `final_castle_wip` in `twilightforest:final_plateau`; drops `ruler_trophy` + `ruler_of_the_land_sword`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Boss trophy | `twilight_endgame:ruler_trophy` | Guaranteed Java drop on death (`RulerOfTheLandEntityDiesProcedure`); wearable in head slot. Used in `lead_leylines:keystone_2_verdant` and `kubejs:fracture_seal_emerald`. |
| Boss sword | `twilight_endgame:ruler_of_the_land_sword` | Guaranteed Java drop (`dropCustomDeathLoot`). Unbreakable, +11 AD, -2.4 AS, Epic Fight poise/stance stats. Missing `#minecraft:swords` due to plural `tags/items/`. |
| Spawn egg | `twilight_endgame:ruler_of_the_land_spawn_egg` | Creative spawn egg. |

## Integrations

- **Coupled mod:** [the-twilight-forest](the-twilight-forest.md) (`final_plateau` biome and `final_castle_wip` placeholder in `FinalCastleBossGazeboComponent.class`).
- **Pack scripts & quests:** `act1_verdant_veil.snbt`, `fractured_realities_recipes.js`.

## Needs a runtime test

- Confirm `ruler_of_the_land` spawns cleanly on the Final Castle plateau in Twilight Forest and drops both `ruler_trophy` and `ruler_of_the_land_sword` (check whether `RulerOfTheLandEntity` attacks deal intended damage with Epic Fight installed).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/twilight-endgame/main/net/mcreator/twilightendgame/`: `entity/RulerOfTheLandEntity.java`, `item/{RulerOfTheLandSwordItem,RulerTrophyItem}.java`, `procedures/{RulerSpawningProcedureProcedure,RulerOfTheLandEntityDiesProcedure}.java`.
- Jar data: `TwilightEndgame-1.0.0-1.21.1.jar` (`data/minecraft/tags/items/swords.json`, `data/twilight_endgame/structure/emptybox.nbt`).
- Cross-check jar: `twilightforest-1.21.1-4.8.3345-universal.jar` (`FinalCastleBossGazeboComponent.class`, `EntityEvents.class`).
- Pack files: `pack/config/ftbquests/quests/chapters/act1_verdant_veil.snbt:6,89`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:388,488`.
- Runtime data: `docs/mods/reference/data/twilight-endgame.tsv`.
