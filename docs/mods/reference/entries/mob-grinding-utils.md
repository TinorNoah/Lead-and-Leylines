+++
path = "mods/mob-grinding-utils.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Mob Grinding Utils

Mob Grinding Utils (`mob_grinding_utils`, `mob_grinding_utils-1.1.10+mc1.21.1.jar`, `both` sides, All rights reserved, authors `vadis365, flanks255`) adds redstone-driven mob-farming blocks, fans, absorption hoppers, XP handling, mob swabs, and GM chicken feed (`47` data IDs: `1` block + `46` items, `90` data files, `210` asset files, `146` lang keys including `81` tooltip/description/message/advancement keys, `141` decompiled source files).

## In this pack

- **Build:** `mob_grinding_utils-1.1.10+mc1.21.1.jar` (`sha1:3dffde016ec61eb3961453e7142c85d11a4f4127`, CurseForge `254241` / file `6804869`, `side = "both"`, `pack/mods/mob-grinding-utils.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "mob_grinding_utils"`, `version = "${file.jarVersion}"`, `pack_format = 8`, `3`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Declares `neoforge` (`[21.1,)`, `BOTH`) using non-standard `required = true` syntax.
- **Mixins (`mob_grinding_utils.mixins.json`, `defaultRequire = 1`):** `1` common (`ZombieMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/config/`; referenced in `useful_mods.snbt` and `useful_utilities.snbt`.
- **Runtime config (`config/mob_grinding_utils-server.toml`):** `masherMaxUpgrade = 10`, `fanStrongerBlades = false`.

### Problems found

- **Metadata hygiene:** `META-INF/neoforge.mods.toml` retains `logoFile = "examplemod.png"` and uses non-standard `required = true` instead of `type = "required"`.

## Resources, machines and logistics

### Farm blocks, traps, XP utilities, and dirt (32)

| Name | ID | Notes |
|---|---|---|
| block.mob_grinding_utils.fluid_xp | `mob_grinding_utils:fluid_xp` | hardness 100 |
| Absorption Hopper | `mob_grinding_utils:absorption_hopper` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_absorption_hopper]; mined mob_grinding_utils:absorption_hopper |
| Delightful Dirt | `mob_grinding_utils:delightful_dirt` | Obtain: mined mob_grinding_utils:delightful_dirt |
| Ender Dragon Death Muffler | `mob_grinding_utils:dragon_muffler` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_dragon_muffler]; mined mob_grinding_utils:dragon_muffler |
| Dreadful Dirt | `mob_grinding_utils:dreadful_dirt` | Obtain: mined mob_grinding_utils:dreadful_dirt |
| Ender Inhibitor Inactive | `mob_grinding_utils:ender_inhibitor_off` | Registered in pack data. |
| Ender Inhibitor Active | `mob_grinding_utils:ender_inhibitor_on` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_ender_inhibitor]; mined mob_grinding_utils:ender_inhibitor_off, mob_grinding_utils:ender_inhibitor_on |
| Entity Conveyor | `mob_grinding_utils:entity_conveyor` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_entity_conveyor]; mined mob_grinding_utils:entity_conveyor; Used in: 1: mob_grinding_utils:recipe_solidifier |
| Entity Spawner | `mob_grinding_utils:entity_spawner` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_entity_spawner]; mined mob_grinding_utils:entity_spawner |
| Mob Fan | `mob_grinding_utils:fan` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_fan]; mined mob_grinding_utils:fan |
| Mob Fan Height Upgrade | `mob_grinding_utils:fan_upgrade_height` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_fan_upgrade_height] |
| Mob Fan Distance Upgrade | `mob_grinding_utils:fan_upgrade_speed` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_fan_upgrade_speed] |
| Mob Fan Width Upgrade | `mob_grinding_utils:fan_upgrade_width` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_fan_upgrade_width] |
| GM Chicken Feed Cursed | `mob_grinding_utils:gm_chicken_feed_cursed` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_cursed_feed] |
| Jumbo Tank | `mob_grinding_utils:jumbo_tank` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [mob_grinding_utils:recipe_jumbo_tank_reset (+1)]; mined mob_grinding_utils:jumbo_tank; Used in: 1: mob_grinding_utils:recipe_jumbo_tank_reset |
| Mob Masher | `mob_grinding_utils:saw` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw]; mined mob_grinding_utils:saw |
| Mob Masher Upgrade Arthropods | `mob_grinding_utils:saw_upgrade_arthropod` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw_upgrade_arthropod] |
| Mob Masher Upgrade Beheading | `mob_grinding_utils:saw_upgrade_beheading` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw_upgrade_beheading] |
| Mob Masher Upgrade Fire | `mob_grinding_utils:saw_upgrade_fire` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw_upgrade_fire] |
| Mob Masher Upgrade Looting | `mob_grinding_utils:saw_upgrade_looting` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw_upgrade_looting] |
| Mob Masher Upgrade Sharpness | `mob_grinding_utils:saw_upgrade_sharpness` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw_upgrade_sharpness] |
| Mob Masher Upgrade Smite | `mob_grinding_utils:saw_upgrade_smite` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_saw_upgrade_smite] |
| XP Mould Jelly Baby | `mob_grinding_utils:solid_xp_mould_baby` | Obtain: recipe crafting_shapeless×1 [mob_grinding_utils:recipe_mould_baby_upgrade]; Used in: 2: mob_grinding_utils:recipe_mould_reset, mob_grinding_utils:solidify/jelly_baby |
| XP Mould Blank | `mob_grinding_utils:solid_xp_mould_blank` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [mob_grinding_utils:recipe_mould_blank (+1)]; Used in: 1: mob_grinding_utils:recipe_mould_baby_upgrade |
| Entity Spawner Height Upgrade | `mob_grinding_utils:spawner_upgrade_height` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_spawner_upgrade_height] |
| Entity Spawner Width Upgrade | `mob_grinding_utils:spawner_upgrade_width` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_spawner_upgrade_width] |
| Iron Spikes | `mob_grinding_utils:spikes` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_spikes]; mined mob_grinding_utils:spikes; Used in: 1: mob_grinding_utils:recipe_saw |
| Singularity Tank | `mob_grinding_utils:tank` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [mob_grinding_utils:recipe_tank (+1)]; mined mob_grinding_utils:tank; Used in: 4: mob_grinding_utils:recipe_jumbotank, mob_grinding_utils:recipe_solidifier (+2) |
| XP Drain Singularity Tank | `mob_grinding_utils:tank_sink` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [mob_grinding_utils:recipe_tank_sink (+1)]; mined mob_grinding_utils:tank_sink; Used in: 1: mob_grinding_utils:recipe_tank_sink_reset |
| Tinted Glass | `mob_grinding_utils:tinted_glass` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_tintedglass]; mined mob_grinding_utils:tinted_glass |
| Wither Boss Death Muffler | `mob_grinding_utils:wither_muffler` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_wither_muffler]; mined mob_grinding_utils:wither_muffler |
| XP Tap | `mob_grinding_utils:xp_tap` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_xp_tap]; mined mob_grinding_utils:xp_tap |

## Items and gear

### Upgrades, swabs, feeds, and misc items (15)

| Name | ID | Notes |
|---|---|---|
| Absorption Radius Upgrade | `mob_grinding_utils:absorption_upgrade` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_absorbtion_upgrade] |
| Dark Oak Stone | `mob_grinding_utils:dark_oak_stone` | Obtain: mined mob_grinding_utils:dark_oak_stone |
| Fluid XP Bucket | `mob_grinding_utils:fluid_xp_bucket` | Registered in pack data. |
| GM Chicken Feed | `mob_grinding_utils:gm_chicken_feed` | Obtain: recipe mob_grinding_utils:chicken_feed×1 [mob_grinding_utils:gm_chicken_feed] |
| Golden Egg | `mob_grinding_utils:golden_egg` | Registered in pack data. |
| Mob Swab | `mob_grinding_utils:mob_swab` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_mob_swab] |
| Mob Swab Used | `mob_grinding_utils:mob_swab_used` | Used in: 1: mob_grinding_utils:gm_chicken_feed |
| Monocle | `mob_grinding_utils:monocle` | durability 256, armor +2 head, armor_toughness +0 head, epicfight_poise:poise +8 head |
| Imaginary Not Here Sword | `mob_grinding_utils:null_sword` | durability 1561, attack_damage +3 mainhand, attack_speed -2.4 mainhand, epicfight_poise:poise_damage +110 mainhand, epicfight_poise:stance_damage +6 mainhand |
| Nutritious Chicken Feed | `mob_grinding_utils:nutritious_chicken_feed` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_nutritious_feed] |
| Rotten Egg | `mob_grinding_utils:rotten_egg` | Registered in pack data. |
| XP Jelly Baby | `mob_grinding_utils:solid_xp_baby` | nutrition 0, saturation 0; Obtain: recipe crafting_shapeless×1, mob_grinding_utils:solidify×1 [mob_grinding_utils:recipe_xp_block_uncraft (+1)]; Used in: 1: mob_grinding_utils:recipe_xp_block |
| Solid XP | `mob_grinding_utils:solid_xp_block` | Obtain: recipe crafting_shapeless×1 [mob_grinding_utils:recipe_xp_block]; mined mob_grinding_utils:solid_xp_block; Used in: 2: mob_grinding_utils:recipe_entity_spawner, mob_grinding_utils:recipe_xp_block_uncraft |
| XP Speed Upgrade | `mob_grinding_utils:xp_solidifier_upgrade` | Obtain: recipe crafting_shaped×1 [mob_grinding_utils:recipe_xpsolidifier_upgrade] |
| XP Solidifier | `mob_grinding_utils:xpsolidifier` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [mob_grinding_utils:recipe_solidifier (+1)]; mined mob_grinding_utils:xpsolidifier; Used in: 1: mob_grinding_utils:recipe_solidifier_reset |

## Technical behaviour

- Classic non-energy mob farm suite using Mob Masher blades (capped at `10` upgrades per slot in `mob_grinding_utils-server.toml`), Mob Fans, Absorption Hoppers, and Dreadful/Delightful Dirt.

## Integrations

- **Resource pack:** Retextured by [Mob Grinding Utils: Vanillafied (16px)](mob-grinding-utils-vanillafied.md).
- **Quests:** `pack/config/ftbquests/quests/chapters/useful_mods.snbt` and `reward_tables/useful_utilities.snbt`.

## Evidence

- `pack/mods/mob-grinding-utils.pw.toml` (`mob_grinding_utils-1.1.10+mc1.21.1.jar`, sha1 `3dffde016ec61eb3961453e7142c85d11a4f4127`, CurseForge `254241` / `6804869`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `mob_grinding_utils.mixins.json`, and runtime `.cache/mod-reference/server-config/mob_grinding_utils-server.toml`.
- `docs/mods/reference/data/mob-grinding-utils.tsv` (`47` rows).
