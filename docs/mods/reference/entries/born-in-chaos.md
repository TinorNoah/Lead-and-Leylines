+++
path = "mods/born-in-chaos.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# born-in-chaos

Born in Chaos (`born_in_chaos_v1`, `born_in_chaos_[Neoforge]_1.21.1_1.7.6.jar`, `both` sides) is a large MCreator-built horror/survival mob mod adding 84 living entities (including the multi-stage Lord Pumpkinhead boss, Krampus, Missionary, Nightmare Stalker, Lifestealer, and Sir Pumpkinhead), 54 status effects, 351 items/blocks, 31 surface structures, 42 GameRules, 12 brewing recipes, and infected diamond ore inhabited by diamond termites.

Required dependencies: none. No mixins (`mixins: []`). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **In Control! spawn throttling:** `pack/config/incontrol/spawn.json` denies Overworld hostiles within `96` blocks of world spawn, halves `born_in_chaos_v1` (and `tacz_bandits`) spawn attempts within `800` blocks (`random: 0.5`), and caps Nether hostiles at `45` per player.
- **Apotheosis loot-category override:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json` maps `born_in_chaos_v1:pumpkinhandgun` to `apotheosis:bow`.
- **Story gateway integration:** `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/convergence_breach.json` uses `born_in_chaos_v1:bonescaller` (×4) and `born_in_chaos_v1:dark_vortex` (×3) in wave 2.
- **Armageddon gear tags:** Not referenced in `pack/kubejs/` — no Born in Chaos weapons or armor are tier-locked by `armageddon_gear_tags.js`.
- **Cristel Lib structure configs:** `.cache/mod-reference/server-config/cristellib/born_in_chaos_v1/{structure_toggle_config,structure_placement_config}.json5` keep all 31 structures enabled at default spacing/separation.
- **Client asset issues:** `docs/mods/known-client-asset-issues.md:29` documents 82 model errors across 41 Born in Chaos items (tombstones/scythes/blades) targeting nonexistent `minecraft:<item>` model paths (not fixable pack-side without authoring 41 models).

### Problems found

- **41 `neoforge:any` biome modifiers:** 41 of the 50 biome modifiers in the jar use `"biomes": {"type": "neoforge:any"}` (registering spawns in all 547 biomes, including `ae2:spatial_storage`). Only `bone_imp`, `firelight`, `seared_spirit`, and `thornshell_crab` restrict biomes in JSON; the remaining 5 modifiers are `add_features`. Overworld/dimension checks happen inside MCreator spawn-condition procedures instead.
- **Duplicate legacy plural tag folders:** The jar ships legacy plural folders (`data/minecraft/tags/items/` ×16, `blocks/` ×13, `entity_types/` ×1, `data/born_in_chaos_v1/tags/items/` ×2, `data/forge/tags/items/` ×1, `data/forge/tags/entity_types/` ×1). Every one has a singular 1.21.1 counterpart (`[DUP singular]`), so they are redundant leftovers rather than missing tags.
- **Custom loot tables placed under `minecraft:` namespace:** 7 custom chest loot tables live under `data/minecraft/loot_table/chests/` (`basic_chest`, `chest_level_1`, `chest_level_2`, `chest_level_3`, `farm_drop`, `firewell_d`, `shater`). None of these names collide with vanilla chest loot tables.
- **41 broken item models (client):** Logged in `docs/mods/known-client-asset-issues.md:29`.
- **No Armageddon progression lock:** None of Born in Chaos's weapons or armor sets appear in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Unobtainable / dev items in survival:** `all_charm`, `hats`, `stop_hammer`, `supreme_measure`, `cursed_scarlet_ornate_glass_pane`, 6 `spawn_structure_*` items, and 18 advancement `*_icon` items have no recipe, loot table, brewing recipe, or procedure drop.

## Technical behaviour

- **42 GameRules (`BornInChaosV1ModGameRules.java`):** 39 default to `true` (per-mob spawn toggles such as `missionarySpawn`, `lifestealerSpawn`, `krampusSpawn`, `theappearanceoftheNightmareStalker`, `serPumpkinheadSpawn`, `generationofInfectedDiamonds`, `disappearanceofSpiritsUndertheSun`, `soulStratificationEffect`, `maggotsAppearance`, `naughtinessMechanics`, `seasonalEvents`). Only 3 default to `false`: `halloweenEvent`, `chillingHorrorEvent`, and `chaoticSpringEvent`.
- **Day-time progression gates:**
  - `born_in_chaos_v1:nightmare_stalker` spawns only at `world.dayTime() >= 61000L` (Overworld, `#minecraft:is_overworld`), with a warning sound at `60500` (`BadFeelingactivationProcedure` / `WarningSoundProcedure`), and scales up at ticks `240000`, `360000`, `600000`, `1200000`, and `2400000`.
  - `born_in_chaos_v1:krampus`, `born_in_chaos_v1:lifestealer`, and `born_in_chaos_v1:missioner` spawn only at `world.dayTime() >= 228400L` (Overworld, `#minecraft:is_overworld` / `#terralith:all_terralith_biomes`, light `<= 4` outdoors / `0` indoors, excluding `deep_dark` and `mushroom_fields`; warning at `228400`). Krampus additionally requires cold biomes (`baseTemperature * 100.0F <= 0.15`).
- **Seasonal events:**
  - `born_in_chaos_v1:sir_pumpkinhead` (`SerPumpkinheadSpavnProcedure`) requires `serPumpkinheadSpawn` + `seasonalEvents` + either real-world Oct 25–Nov 7 or `halloweenEvent = true`.
  - `born_in_chaos_v1:creepy_gift` (`ChillingHorrorEventDropProcedure`) has a `50%` drop chance on `Zombie` / `Skeleton` deaths when `seasonalEvents = true` and either Dec 21–Jan 10 or `chillingHorrorEvent = true`.
- **Lord Pumpkinhead ritual:** Right-click `born_in_chaos_v1:infernal_evil_pumpkin` or `born_in_chaos_v1:infernal_evil_pumpkin_s` with `born_in_chaos_v1:transmuting_elixir` (`TransmutingElixirPriShchielchkiePKMPoBlokuProcedure`) to summon `born_in_chaos_v1:lord_pumpkinhead`. Defeating its stages transitions down to `born_in_chaos_v1:lord_pumpkinhead_head`, which holds the loot table (`entities/lord_pumpkinhead_head`).
- **Infected diamond ore:** `INSESTProcedure` and `DeepslateDiamondOreInsestProcedure` spawn up to 7 `born_in_chaos_v1:diamond_termite` around broken/exploded infected diamond ore blocks.
- **12 code-only brewing recipes (`BornInChaosV1ModBrewingRecipes.java`):**
  - Water + `spiritual_dust` → `born_in_chaos_v1:bottle_of_magical_energy`
  - Water + `seedof_chaos` → `born_in_chaos_v1:chaos_component`
  - `chaos_component` + `permafrost_shard` → `born_in_chaos_v1:elixirof_ice_barrier`
  - `chaos_component` + `bloody_gadfly_eye` → `born_in_chaos_v1:elixirof_insect_protection`
  - `chaos_component` + `lifestealer_bone` → `born_in_chaos_v1:elixir_of_vampirism`
  - `chaos_component` + `nightmare_claw` → `born_in_chaos_v1:elixirof_wither_resistance`
  - `chaos_component` + `fangofthe_hound_leader` → `born_in_chaos_v1:potion_of_rampage`
  - Awkward + `intoxicating_decoction` → `Intoxication` potion; + `spider_mandible` → `Living Cocoon` potion; + `nightmare_claw` → `Magical Depletion` potion; + `sea_terror_eye` → long `Water Breathing`; + `stimulating_decoction` → `Stimulating` potion.
- **Direct code drops:** `born_in_chaos_v1:fused_bone` drops directly in `SiameseSkeletonsleftEntity.java:130` and `SiameseSkeletonsrightEntity.java:130` (not in a loot table JSON).

## Bosses, raids and events

| Name | ID | Health & damage | Summoning / conditions | Drops |
| --- | --- | --- | --- | --- |
| Lord Pumpkinhead (mounted) | `born_in_chaos_v1:lord_pumpkinhead` | 666 HP, 13 dmg, 20 armor | Right-click `infernal_evil_pumpkin` / `infernal_evil_pumpkin_s` with `transmuting_elixir` | Transitions into dismounted/headless stages |
| Lord Pumpkinhead (dismounted) | `born_in_chaos_v1:lord_pumpkinhead_withouta_horse` | 400 HP, 6 dmg, 13 armor | Stage of Lord Pumpkinhead fight | Transitions to headless/head stage |
| Lord The Headless | `born_in_chaos_v1:lord_the_headless` | 300 HP, 12 dmg, 13 armor | Stage of Lord Pumpkinhead fight | Transitions during boss fight |
| Lord's Felsteed | `born_in_chaos_v1:lords_felsteed` | 260 HP, 9 dmg, 16 armor | Mount of Lord Pumpkinhead | Mount stage |
| Lord Pumpkinhead (head) | `born_in_chaos_v1:lord_pumpkinhead_head` | 200 HP, 6 dmg, 9 armor | Final head stage of Lord Pumpkinhead | `entities/lord_pumpkinhead_head`: `soulbane`, `pumpkinhandgun`, `lord_pumpkinheads_lamp`, `lord_pumpkinheads_hat_helmet`, `pumpkin_bullet`, `bagof_candy`, `magical_holiday_candy`, `smoldering_infernal_ember` |
| Krampus | `born_in_chaos_v1:krampus` | 250 HP, 14 dmg, 10 armor | Overworld cold biomes (`baseTemperature * 100 <= 0.15`), `dayTime >= 228400`, dark, not `deep_dark`/`mushroom_fields` | `entities/krampus`: `krampus_horn`, `krampuss_bag`, `permafrost_shard`, `birch_branches`, `pieceofdarkmetal`, `monster_flesh` |
| Missionary | `born_in_chaos_v1:missioner` | 150 HP, 9 dmg, 10 armor | Overworld, `dayTime >= 228400` | `entities/missioner`: charms, `ethereal_spirit`, `orbofthe_summoner`, `missionary_hat_helmet`, `pieceofdarkmetal`, `pileof_dark_metal` |
| Missionary (raider) | `born_in_chaos_v1:missionary_raider` | 150 HP, 9 dmg, 10 armor | Raider variant | `entities/missionary_raider` |
| Sir Pumpkinhead | `born_in_chaos_v1:sir_pumpkinhead` | 160 HP, 6 dmg, 9 armor | Oct 25–Nov 7 or `halloweenEvent = true` (`SerPumpkinheadSpavnProcedure`) | Transitions to `sir_pumpkinhead_without_horse` (120 HP, 3 dmg, 4 armor) |
| Lifestealer | `born_in_chaos_v1:lifestealer` | 100 HP, 7 dmg, 16 armor | Overworld, `dayTime >= 228400` | Transforms into `lifestealer_true_form` |
| Lifestealer (true form) | `born_in_chaos_v1:lifestealer_true_form` | 100 HP, 7 dmg, 15 armor | Transformed from `lifestealer` | `entities/lifestealer_true_form`: `seedof_chaos`, `lifestealer_skull`, `pieceofdarkmetal`, `lifestealer_bone` |
| Dire Hound Leader | `born_in_chaos_v1:dire_hound_leader` | 100 HP, 10 dmg, 0.5 armor | 547 biomes (`neoforge:any`, gated in proc) | `entities/dire_hound_leader`: `monster_skin`, `monster_flesh`, `gnawed_bones`, `fangofthe_hound_leader` |
| Nightmare Stalker | `born_in_chaos_v1:nightmare_stalker` | 70 HP, 7 dmg, 4 armor | Overworld, `dayTime >= 61000`, scales up to day 100 | `entities/nightmare_stalker`: `nightmare_claw`, `monster_skin`, `pieceofdarkmetal`, `nightmare_stalker_skull`, `monster_flesh` |

## Creatures and NPCs

| Name | ID | Stats | Spawn / obtain | Loot / notes |
| --- | --- | --- | --- | --- |
| Baby Skeleton | `born_in_chaos_v1:baby_skeleton` | monster, health 10, damage 2, armor 1 | 547 biomes (`neoforge:any`, gated in proc); placed in dark_tower | - |
| Baby Skeleton | `born_in_chaos_v1:baby_skeleton_minion` | monster, health 10, damage 2, armor 1 | Summoned / event / internal | - |
| Baby Spider | `born_in_chaos_v1:baby_spider` | monster, health 10, damage 2 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/baby_spider |
| Baby Spider | `born_in_chaos_v1:baby_spider_controlled` | creature, health 10, damage 2 | Summoned / event / internal | - |
| Barrel Zombie | `born_in_chaos_v1:barrel_zombie` | monster, health 30, damage 3, armor 6 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/barrel_zombie |
| Bloody Gadfly | `born_in_chaos_v1:bloody_gadfly` | monster, health 20, damage 3, armor 0.5 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/bloody_gadfly |
| Bone Imp | `born_in_chaos_v1:bone_imp` | monster, health 20, damage 3, armor 3.5 | spawns in 2 biomes: minecraft:basalt_deltas, minecraft:nether_wastes | loot entities/bone_imp |
| Bone Imp | `born_in_chaos_v1:bone_imp_minion` | monster, health 20, damage 3, armor 3.5 | Summoned / event / internal | - |
| Bonescaller | `born_in_chaos_v1:bonescaller` | monster, health 25, damage 3, armor 1 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/bonescaller |
| Bonescaller | `born_in_chaos_v1:bonescaller_not_despawn` | monster, health 25, damage 3, armor 0.5 | placed in dark_tower | loot entities/bonescaller_not_despawn |
| Controlled Baby Skeleton | `born_in_chaos_v1:controlled_baby_skeleton` | monster, health 20, damage 4, armor 1 | Summoned / event / internal | - |
| Controlled Baby Skeleton | `born_in_chaos_v1:controlled_spiritual_assistant` | monster, health 30, damage 6, armor 3 | Summoned / event / internal | - |
| Corpse Fish | `born_in_chaos_v1:corpse_fish` | water_creature, health 12, damage 2 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/corpse_fish |
| Corpse Fly | `born_in_chaos_v1:corpse_fly` | monster, health 10, damage 2 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/corpse_fly |
| Dark Vortex | `born_in_chaos_v1:dark_vortex` | monster, health 35, damage 4 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/dark_vortex |
| Decaying Zombie | `born_in_chaos_v1:decaying_zombie` | monster, health 25, damage 4, armor 0.5 | 547 biomes (`neoforge:any`, gated in proc) | - |
| Decaying Zombie | `born_in_chaos_v1:decaying_zombie_not_despawn` | monster, health 30, damage 4, armor 0.5 | placed in lookout_tower | - |
| Decrepit Skeleton | `born_in_chaos_v1:decrepit_skeleton` | monster, health 15, damage 3 | 547 biomes (`neoforge:any`, gated in proc); placed in dark_tower | loot entities/decrepit_skeleton |
| Diamond Termite | `born_in_chaos_v1:diamond_termite` | monster, health 14, damage 2, armor 8 | Summoned / event / internal | loot entities/diamond_termite |
| Door Knight | `born_in_chaos_v1:door_knight` | monster, health 30, damage 6, armor 7 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/door_knight |
| Door Knight | `born_in_chaos_v1:door_knight_not_despawn` | monster, health 30, damage 6, armor 7 | placed in lookout_tower | loot entities/door_knight_not_despawn |
| Dread Hound | `born_in_chaos_v1:dread_hound` | monster, health 17, damage 5, armor 0.5 | 547 biomes (`neoforge:any`, gated in proc); placed in mound_of_hounds | loot entities/dread_hound |
| Dread Hound | `born_in_chaos_v1:dread_hound_not_despawn` | monster, health 17, damage 5, armor 0.5 | placed in mound_of_hounds | loot entities/dread_hound_not_despawn |
| Fallen Chaos Knight | `born_in_chaos_v1:fallen_chaos_knight` | monster, health 40, damage 5, armor 20 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/fallen_chaos_knight |
| Felsteed | `born_in_chaos_v1:felsteed` | monster, health 60, damage 3, armor 2 | Summoned / event / internal | - |
| Firelight | `born_in_chaos_v1:firelight` | monster, health 15, damage 2 | spawns in 2 biomes: minecraft:crimson_forest, minecraft:nether_wastes | loot entities/firelight |
| Firelight | `born_in_chaos_v1:firelight_not_despawn` | monster, health 15, damage 2 | placed in firewell | - |
| Glutton Fish | `born_in_chaos_v1:glutton_fish` | water_creature, health 90, damage 12, armor 3 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/glutton_fish |
| Infernal Spirit | `born_in_chaos_v1:infernal_spirit` | monster, health 90, damage 16, armor 12 | Summoned / event / internal | loot entities/infernal_spirit |
| Krampus Henchman | `born_in_chaos_v1:krampus_henchman` | monster, health 30, damage 4, armor 5 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/krampus_henchman |
| Corpse Maggot | `born_in_chaos_v1:maggot` | monster, health 6, damage 1 | Summoned / event / internal | loot entities/maggot |
| Spiders Mother | `born_in_chaos_v1:mother_spider` | monster, health 90, damage 6 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/mother_spider |
| Mr. Pumpkin | `born_in_chaos_v1:mr_pumpkin` | monster, health 12, damage 3 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/mr_pumpkin |
| Mr. Pumpkin | `born_in_chaos_v1:mr_pumpkin_controlled` | monster, health 26, damage 3 | Summoned / event / internal | - |
| Mrs Pumpkin | `born_in_chaos_v1:mrs_pumpkin` | monster, health 30, damage 3, armor 1 | 547 biomes (`neoforge:any`, gated in proc) | - |
| Phantom Bomb | `born_in_chaos_v1:phantom_bomb_entity` | monster, health 15, damage 1 | Summoned / event / internal | - |
| Phantom Creeper | `born_in_chaos_v1:phantom_creeper` | monster, health 20, damage 3 | 547 biomes (`neoforge:any`, gated in proc) | - |
| Phantom Creeper | `born_in_chaos_v1:phantom_creeper_copy` | monster, health 20, damage 3, armor 4 | Summoned / event / internal | loot entities/phantom_creeper_copy |
| Pumpkin Bomb | `born_in_chaos_v1:pumpkin_bomb` | monster, health 15, damage 1 | Summoned / event / internal | - |
| Pumpkin Bruiser | `born_in_chaos_v1:pumpkin_bruiser` | monster, health 90, damage 9, armor 6 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/pumpkin_bruiser |
| Pumpkin Dunce | `born_in_chaos_v1:pumpkin_dunce` | monster, health 20, damage 3 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/pumpkin_dunce |
| Pumpkin Spirit | `born_in_chaos_v1:pumpkin_spirit` | monster, health 66, damage 13, armor 12 | placed in mini_ferma | loot entities/pumpkin_spirit |
| Pumpkinhead | `born_in_chaos_v1:pumpkinhead` | monster, health 65, damage 3, armor 4 | Summoned / event / internal | loot entities/pumpkinhead |
| Restless Spirit | `born_in_chaos_v1:restless_spirit` | monster, health 24, damage 2 | 547 biomes (`neoforge:any`, gated in proc); placed in lookout_tower | loot entities/restless_spirit |
| Felsteed | `born_in_chaos_v1:riding_felsteed` | monster, health 60, damage 3, armor 10 | Summoned / event / internal | - |
| Felsteed | `born_in_chaos_v1:riding_lords_felsteed` | monster, health 90, damage 9, armor 12 | Summoned / event / internal | - |
| Scarlet Persecutor | `born_in_chaos_v1:scarlet_persecutor` | monster, health 35, damage 5 | Summoned / event / internal | - |
| Seared Spirit | `born_in_chaos_v1:seared_spirit` | monster, health 50, damage 10, armor 3 | spawns in 2 biomes: minecraft:plains, minecraft:sunflower_plains | loot entities/seared_spirit |
| Seared Spirit | `born_in_chaos_v1:seared_spirit_not_despawn` | monster, health 50, damage 10, armor 3 | Summoned / event / internal | loot entities/seared_spirit_not_despawn |
| Senor Pumpkin | `born_in_chaos_v1:senor_pumpkin` | monster, health 35, damage 5, armor 2 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/senor_pumpkin |
| Siamese Skeletons | `born_in_chaos_v1:siamese_skeletons` | monster, health 20, damage 3, armor 2 | 547 biomes (`neoforge:any`, gated in proc) | - |
| Siamese Skeleton | `born_in_chaos_v1:siamese_skeletonsleft` | monster, health 10, damage 2, armor 1 | Summoned / event / internal | - |
| Siamese Skeleton | `born_in_chaos_v1:siamese_skeletonsright` | monster, health 10, damage 2, armor 1 | Summoned / event / internal | - |
| Sir Pumpkinhead | `born_in_chaos_v1:sir_pumpkinhead_without_horse` | monster, health 120, damage 3, armor 4 | Summoned / event / internal | - |
| Sir The Headless | `born_in_chaos_v1:sir_the_headless` | monster, health 70, damage 4, armor 4 | Summoned / event / internal | - |
| Skeleton Demoman | `born_in_chaos_v1:skeleton_demoman` | monster, health 25, damage 3, armor 2 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/skeleton_demoman |
| Skeleton Thrasher | `born_in_chaos_v1:skeleton_thrasher` | monster, health 50, damage 8, armor 10 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/skeleton_thrasher |
| Skeleton Thrasher | `born_in_chaos_v1:skeleton_thrasher_not_despawn` | monster, health 50, damage 8, armor 8 | placed in dark_tower | loot entities/skeleton_thrasher_not_despawn |
| Spirit Guide | `born_in_chaos_v1:spirit_guide` | monster, health 32, damage 3, armor 3 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/spirit_guide |
| Spirit Guide Assistant | `born_in_chaos_v1:spirit_guide_assistant` | monster, health 15, damage 2, armor 3 | 547 biomes (`neoforge:any`, gated in proc) | - |
| Spirit of Chaos | `born_in_chaos_v1:spiritof_chaos` | monster, health 15, damage 3 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/spiritof_chaos |
| Supreme Bonescaller | `born_in_chaos_v1:supreme_bonescaller` | monster, health 65, damage 5, armor 5 | 547 biomes (`neoforge:any`, gated in proc) | - |
| Supreme Bonescaller | `born_in_chaos_v1:supreme_bonescaller_not_despawn` | monster, health 65, damage 5, armor 5 | placed in dark_tower | - |
| Supreme Bonescaller | `born_in_chaos_v1:supreme_bonescaller_stage_2` | monster, health 60, damage 5, armor 5 | Summoned / event / internal | loot entities/supreme_bonescaller_stage_2 |
| Swarmer | `born_in_chaos_v1:swarmer` | monster, health 40, damage 4, armor 4 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/swarmer |
| Thornshell Crab | `born_in_chaos_v1:thornshell_crab` | creature, health 25, damage 4, armor 14 | spawns in 6 biomes: minecraft:beach, minecraft:frozen_river, minecraft:mangrove_swamp (+3) | loot entities/thornshell_crab |
| Zombie Bruiser | `born_in_chaos_v1:zombie_bruiser` | monster, health 60, damage 6, armor 2 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/zombie_bruiser |
| Zombie Clown | `born_in_chaos_v1:zombie_clown` | monster, health 35, damage 3, armor 4 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/zombie_clown |
| Zombie Clown | `born_in_chaos_v1:zombie_clown_not_despawn` | monster, health 60, damage 5, armor 4 | placed in clown_caravan | loot entities/zombie_clown_not_despawn |
| Zombie Fisherman | `born_in_chaos_v1:zombie_fisherman` | monster, health 25, damage 4, armor 4 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/zombie_fisherman |
| Zombie Lumberjack | `born_in_chaos_v1:zombie_lumberjack` | monster, health 25, damage 9, armor 4 | 547 biomes (`neoforge:any`, gated in proc) | loot entities/zombie_lumberjack |

Projectiles (`entity-other`):

| Name | ID | Type |
| --- | --- | --- |
| intoxicatind bomb projectile | `born_in_chaos_v1:intoxicatind_bomb_projectile` | misc |
| missionary charge | `born_in_chaos_v1:missionary_charge` | misc |
| monstrous easter egg projectile | `born_in_chaos_v1:monstrous_easter_egg_projectile` | misc |
| phantom bomb projectile | `born_in_chaos_v1:phantom_bomb_projectile` | misc |
| pumpkin pistol 2 projectile | `born_in_chaos_v1:pumpkin_pistol_2_projectile` | misc |
| pumpkin pistol projectile | `born_in_chaos_v1:pumpkin_pistol_projectile` | misc |
| pumpkin staff 2 projectile | `born_in_chaos_v1:pumpkin_staff_2_projectile` | misc |
| pumpkin staff projectile | `born_in_chaos_v1:pumpkin_staff_projectile` | misc |
| rotten easter egg projectile | `born_in_chaos_v1:rotten_easter_egg_projectile` | misc |
| spiritual easter egg projectile | `born_in_chaos_v1:spiritual_easter_egg_projectile` | misc |
| staffof blindness projectile | `born_in_chaos_v1:staffof_blindness_projectile` | misc |
| staffof magic arrows 2 projectile | `born_in_chaos_v1:staffof_magic_arrows_2_projectile` | misc |
| staffof magic arrows projectile | `born_in_chaos_v1:staffof_magic_arrows_projectile` | misc |
| stimulating bombprojectile | `born_in_chaos_v1:stimulating_bombprojectile` | misc |

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Clown Caravan Plains | `born_in_chaos_v1:clown_caravan_plains` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:clown_caravan_plains spacing 240/16; 1 biomes: minecraft:plains |
| Clown Caravan Savanna | `born_in_chaos_v1:clown_caravan_savanna` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:clown_caravan_savanna spacing 180/20; 14 biomes: biomeswevegone:araucaria_savanna, biomeswevegone:baobab_savanna, biomeswevegone:ironwood_gour (+11) |
| Clown Caravan Taiga | `born_in_chaos_v1:clown_caravan_taiga` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:clown_caravan_taiga spacing 160/16; 24 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:old_growth_pine_taiga (+21) |
| Dark Tower Forest | `born_in_chaos_v1:dark_tower_forest` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:dark_tower_forest spacing 150/28; 57 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+54) |
| Dark Tower Plain | `born_in_chaos_v1:dark_tower_plain` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:dark_tower_plain spacing 170/28; 4 biomes: minecraft:meadow, minecraft:plains, minecraft:snowy_plains (+1) |
| Dark Tower Taiga | `born_in_chaos_v1:dark_tower_taiga` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:dark_tower_taiga spacing 150/20; 24 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:old_growth_pine_taiga (+21) |
| Farm | `born_in_chaos_v1:farm` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:farm spacing 130/12; 4 biomes: minecraft:meadow, minecraft:plains, minecraft:savanna (+1) |
| Firewell | `born_in_chaos_v1:firewell` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:firewell spacing 130/18; 197 biomes: minecraft:badlands, minecraft:bamboo_jungle, minecraft:birch_forest (+194) |
| Grave 2003Wise | `born_in_chaos_v1:grave_2003wise` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_2003wise spacing 190/20; 1 biomes: minecraft:dark_forest |
| Grave 2 Dling | `born_in_chaos_v1:grave_2_dling` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_2_dling spacing 192/18; 2 biomes: minecraft:badlands, minecraft:eroded_badlands |
| Grave D 4Rk Devil X | `born_in_chaos_v1:grave_d_4rk_devil_x` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_d_4rk_devil_x spacing 120/12; 1 biomes: minecraft:cherry_grove |
| Grave Darktitan | `born_in_chaos_v1:grave_darktitan` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_darktitan spacing 210/30; 3 biomes: minecraft:meadow, minecraft:plains, minecraft:sunflower_plains |
| Grave Derivas | `born_in_chaos_v1:grave_derivas` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_derivas spacing 180/20; 1 biomes: minecraft:old_growth_pine_taiga |
| Grave Euthymia | `born_in_chaos_v1:grave_euthymia` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_euthymia spacing 200/20; 1 biomes: minecraft:dark_forest |
| Grave Feral | `born_in_chaos_v1:grave_feral` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_feral spacing 190/18; 1 biomes: minecraft:old_growth_spruce_taiga |
| Grave Fubuki Banzai | `born_in_chaos_v1:grave_fubuki_banzai` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_fubuki_banzai spacing 168/20; 1 biomes: minecraft:cherry_grove |
| Grave Memesus | `born_in_chaos_v1:grave_memesus` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_memesus spacing 202/22; 2 biomes: minecraft:snowy_plains, minecraft:snowy_slopes |
| Grave Mike And Rory | `born_in_chaos_v1:grave_mike_and_rory` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_mike_and_rory spacing 170/12; 1 biomes: minecraft:flower_forest |
| Grave Nino 4416 | `born_in_chaos_v1:grave_nino_4416` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_nino_4416 spacing 192/18; 1 biomes: minecraft:swamp |
| Grave Orion | `born_in_chaos_v1:grave_orion` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_orion spacing 200/24; 2 biomes: minecraft:birch_forest, minecraft:old_growth_birch_forest |
| Grave Petasi | `born_in_chaos_v1:grave_petasi` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_petasi spacing 180/20; 2 biomes: minecraft:snowy_plains, minecraft:snowy_taiga |
| Grave Plug | `born_in_chaos_v1:grave_plug` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_plug spacing 200/20; 1 biomes: minecraft:dark_forest |
| Grave Rotborne | `born_in_chaos_v1:grave_rotborne` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_rotborne spacing 194/14; 1 biomes: minecraft:snowy_plains |
| Grave Somfunambulist | `born_in_chaos_v1:grave_somfunambulist` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_somfunambulist spacing 200/24; 1 biomes: minecraft:forest |
| Grave Tem 187 | `born_in_chaos_v1:grave_tem_187` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_tem_187 spacing 230/12; 2 biomes: minecraft:savanna, minecraft:sparse_jungle |
| Grave The Gentleman Frog | `born_in_chaos_v1:grave_the_gentleman_frog` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:grave_the_gentleman_frog spacing 130/12; 1 biomes: minecraft:mangrove_swamp |
| Gravecarrionexe | `born_in_chaos_v1:gravecarrionexe` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:gravecarrionexe spacing 200/18; 1 biomes: minecraft:old_growth_spruce_taiga |
| Infernal Pumpkin | `born_in_chaos_v1:infernal_pumpkin` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:infernal_pumpkin spacing 72/12; 10 biomes: minecraft:birch_forest, minecraft:dark_forest, minecraft:forest (+7) |
| Mound Of Hounds | `born_in_chaos_v1:mound_of_hounds` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:mound_of_hounds spacing 100/6; 1 biomes: minecraft:desert |
| Observation Tower Forest | `born_in_chaos_v1:observation_tower_forest` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:observation_tower_forest spacing 130/24; 57 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+54) |
| Observation Tower Plains | `born_in_chaos_v1:observation_tower_plains` | minecraft:jigsaw, surface_structures | born_in_chaos_v1:observation_tower_plains spacing 400/24; 1 biomes: minecraft:plains |

## Items and gear

| Name | ID | Obtain | Used in |
| --- | --- | --- | --- |
| Ai | `born_in_chaos_v1:ai` | Internal / procedure-placed block or projectile item | - |
| All Charm | `born_in_chaos_v1:all_charm` | Creative / unused / internal | - |
| Music Disc | `born_in_chaos_v1:anluka_doors` | loot dungeons_arise:chests/mines_treasure_small, dungeons_arise:chests/mining_system/mining_system_barrels, du... | - |
| Argillite Lamp | `born_in_chaos_v1:argillite_lamp` | recipe crafting_shaped×1 [argillite_lamp_k]; mined argillite_lamp | - |
| Dark Metal Armor Plate | `born_in_chaos_v1:armor_plate_from_dark_metal` | recipe crafting_shaped×1 [armor_plate_from_dark_metal_k] | 4: armor_plate_from_dark_metal_k_2, armor_plate_from_dark_metal_k_3 (+2) |
| Baby Skeleton Spawn Egg | `born_in_chaos_v1:baby_skeleton_minion_spawn_egg` | Creative spawn egg | - |
| Baby Skeleton Spawn Egg | `born_in_chaos_v1:baby_skeleton_spawn_egg` | Creative spawn egg | - |
| Baby Spider Spawn Egg | `born_in_chaos_v1:baby_spider_controlled_spawn_egg` | Creative spawn egg | - |
| Baby Spider Spawn Egg | `born_in_chaos_v1:baby_spider_spawn_egg` | Creative spawn egg | - |
| Bag of Candy | `born_in_chaos_v1:bagof_candy` | loot entities/lord_pumpkinhead_head, entities/pumpkinhead | - |
| Barrel Zombie Spawn Egg | `born_in_chaos_v1:barrel_zombie_spawn_egg` | Creative spawn egg | - |
| Birch Branches | `born_in_chaos_v1:birch_branches` | loot entities/krampus | - |
| Black Argillite | `born_in_chaos_v1:black_argillite` | recipe crafting_shapeless×1 [black_argilite_craft]; mined black_argillite | 9: black_argillite_button_k, black_argillite_pressure_plate_k (+7) |
| Black Argillite Brick | `born_in_chaos_v1:black_argillite_brick` | recipe crafting_shaped×1, stonecutting×1 [black_argillite_brick_k (+1)]; mined black_argillite_brick | 10: black_argillite_brick_st_k, black_argillite_brick_wall_k (+8) |
| Cursed Black Argillite Brick | `born_in_chaos_v1:black_argillite_brick_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Brick Slab | `born_in_chaos_v1:black_argillite_brick_slab` | recipe crafting_shaped×1, stonecutting×2 [blackargillitebrickslk (+2)]; mined black_argillite_brick_slab | - |
| Cursed Black Argillite Brick Slab | `born_in_chaos_v1:black_argillite_brick_slab_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Brick Stairs | `born_in_chaos_v1:black_argillite_brick_stairs` | recipe crafting_shaped×1, stonecutting×2 [black_argillite_brick_st_k (+2)]; mined black_argillite_brick_stairs | - |
| Cursed Black Argillite Brick Stairs | `born_in_chaos_v1:black_argillite_brick_stairs_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Brick Wall | `born_in_chaos_v1:black_argillite_brick_wall` | recipe crafting_shaped×1, stonecutting×2 [black_argillite_brick_wall_k (+2)]; mined black_argillite_brick_wall | - |
| Cursed Black Argillite Brick Wall | `born_in_chaos_v1:black_argillite_brick_wall_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Button | `born_in_chaos_v1:black_argillite_button` | recipe crafting_shapeless×1 [black_argillite_button_k]; mined black_argillite_button | - |
| Black Argillite Column | `born_in_chaos_v1:black_argillite_column` | recipe crafting_shaped×1, stonecutting×1 [black_argillite_column_k (+1)]; mined black_argillite_column | 2: black_argillite_column_slab_k, black_argillite_column_slab_k_2 |
| Cursed Black Argillite Column | `born_in_chaos_v1:black_argillite_column_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Column Slab | `born_in_chaos_v1:black_argillite_column_slab` | recipe crafting_shaped×1, stonecutting×2 [black_argillite_column_slab_k (+2)]; mined black_argillite_column_sl... | - |
| Cursed Black Argillite Column Slab | `born_in_chaos_v1:black_argillite_column_slab_n` | Structure block (unbreakable/cursed argillite) | - |
| Cursed Black Argillite | `born_in_chaos_v1:black_argillite_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Slab | `born_in_chaos_v1:black_argillite_slab` | recipe crafting_shaped×1, stonecutting×1 [black_argillite_sl_k (+1)]; mined black_argillite_slab | - |
| Cursed Black Argillite Slab | `born_in_chaos_v1:black_argillite_slab_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Stairs | `born_in_chaos_v1:black_argillite_stairs` | recipe crafting_shaped×1, stonecutting×1 [black_argillite_sk (+1)]; mined black_argillite_stairs | - |
| Cursed Black Argillite Stairs | `born_in_chaos_v1:black_argillite_stairs_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Wall | `born_in_chaos_v1:black_argillite_wall` | recipe crafting_shaped×1, stonecutting×1 [black_argillite_wk (+1)]; mined black_argillite_wall | - |
| Cursed Black Argillite Wall | `born_in_chaos_v1:black_argillite_wall_n` | Structure block (unbreakable/cursed argillite) | - |
| Black Argillite Pressure Plate | `born_in_chaos_v1:black_argillitepressureplate` | recipe crafting_shaped×1 [black_argillite_pressure_plate_k]; mined black_argillitepressureplate | - |
| Bloody Gadfly Eye | `born_in_chaos_v1:bloody_gadfly_eye` | loot entities/bloody_gadfly | - |
| Bloody Gadfly Spawn Egg | `born_in_chaos_v1:bloody_gadfly_spawn_egg` | Creative spawn egg | - |
| Bone Handle | `born_in_chaos_v1:bone_handle` | recipe crafting_shaped×1 [bone_handle_k] | 14: dark_ritual_dagger_k, frostbitten_blade_craft (+12) |
| Bone Heart | `born_in_chaos_v1:bone_heart` | recipe crafting_shaped×1 [bone_heart_k] | 2: dark_atrium_craft, cataclysm:bone_reptile_chestplate |
| Bone Imp Spawn Egg | `born_in_chaos_v1:bone_imp_minion_spawn_egg` | Creative spawn egg | - |
| Bone Imp Spawn Egg | `born_in_chaos_v1:bone_imp_spawn_egg` | Creative spawn egg | - |
| Bonescaller Spawn Egg | `born_in_chaos_v1:bonescaller_not_despawn_spawn_egg` | Creative spawn egg | - |
| Bonescaller Spawn Egg | `born_in_chaos_v1:bonescaller_spawn_egg` | Creative spawn egg | - |
| Bonescaller Staff | `born_in_chaos_v1:bonescaller_staff` | recipe crafting_shaped×1 [staffofthe_summoner_k] | - |
| Bottle of Magical Energy | `born_in_chaos_v1:bottle_of_magical_energy` | Brewed: Water + `spiritual_dust` | - |
| Bundle of Bones | `born_in_chaos_v1:bundle_of_bones` | recipe crafting_shaped×1 [bundleof_bones_l]; mined bundle_of_bones | 1: bundleof_bones_k |
| Bury them all | `born_in_chaos_v1:burythemall_icon` | Advancement icon (creative/internal) | - |
| Cursed Cracked Black Argillite Brick | `born_in_chaos_v1:c_black_argillite_brick_n` | Structure block (unbreakable/cursed argillite) | - |
| Caramel Pepper | `born_in_chaos_v1:caramel_pepper` | mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin_dunce, entities/senor_pumpkin (+1) | 1: eternalcandy_craft |
| Carrot Sword | `born_in_chaos_v1:carrot_sword` | recipe smithing_transform×1 [carrotsword_craft] | - |
| Carved Black Argillite | `born_in_chaos_v1:carved_black_argillite` | recipe stonecutting×1 [carved_black_argillite_k]; mined carved_black_argillite | - |
| Cursed Carved Black Argillite | `born_in_chaos_v1:carved_black_argillite_n` | Structure block (unbreakable/cursed argillite) | - |
| Chaos Component | `born_in_chaos_v1:chaos_component` | Brewed: Water + `seedof_chaos` | 1: transmuting_elixirkraft |
| Chaos Icon | `born_in_chaos_v1:chaos_icon` | Advancement icon (creative/internal) | - |
| Charm of Endurance | `born_in_chaos_v1:charmof_endurance` | loot entities/missionary_raider, entities/missioner | - |
| Charm of Fury | `born_in_chaos_v1:charmof_fury` | loot entities/missionary_raider, entities/missioner | - |
| Charm of Strength | `born_in_chaos_v1:charmof_power` | loot entities/missionary_raider, entities/missioner | - |
| Charm of Resistance | `born_in_chaos_v1:charmof_resistance` | loot entities/missionary_raider, entities/missioner | - |
| Charm of Stealth | `born_in_chaos_v1:charmof_stealth` | loot entities/missionary_raider, entities/missioner | - |
| Cracked Black Argillite Brick | `born_in_chaos_v1:chipped_black_argillite_brick` | recipe smelting×1, stonecutting×2 [chipped_black_argillite_brick_k (+2)]; mined chipped_black_argillite_brick | - |
| Chocolate Heart | `born_in_chaos_v1:chocolate_heart` | mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin_dunce, entities/senor_pumpkin (+1) | 1: eternalcandy_craft |
| Closed Hound Trap | `born_in_chaos_v1:closed_hound_trap` | Internal / procedure-placed block or projectile item | - |
| Cobweb Cover | `born_in_chaos_v1:cobweb_cover` | recipe crafting_shaped×1 [cobwebcover_craft]; mined cobweb_cover | 1: webbed_cobblestone_craft |
| Coffee Candy | `born_in_chaos_v1:coffee_candy` | mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin_dunce, entities/senor_pumpkin (+1) | 1: eternalcandy_craft |
| Controlled Baby Skeleton Spawn Egg | `born_in_chaos_v1:controlled_baby_skeleton_spawn_egg` | Creative spawn egg | - |
| Controlled Baby Skeleton Spawn Egg | `born_in_chaos_v1:controlled_spiritual_assistant_spawn_egg` | Creative spawn egg | - |
| Corpse Fish Spawn Egg | `born_in_chaos_v1:corpse_fish_spawn_egg` | Creative spawn egg | - |
| Corpse Fly Spawn Egg | `born_in_chaos_v1:corpse_fly_spawn_egg` | Creative spawn egg | - |
| Corpse Maggot | `born_in_chaos_v1:corpse_maggot` | loot entities/bloody_gadfly, entities/corpse_fly, entities/maggot (+1) | 4: fried_maggot_k, fried_maggot_k_2 (+2) |
| Creepy Cookies With Milk | `born_in_chaos_v1:creepy_cookies_with_milk` | recipe crafting_shapeless×1 [creepy_cookies_with_milk_craft] | - |
| Creepy Gift | `born_in_chaos_v1:creepy_gift` | 50% drop in Chilling Horror event (Dec 21–Jan 10 or gamerule) | - |
| Creepy Nutcracker | `born_in_chaos_v1:creepy_nutcracker` | recipe crafting_shaped×1 [creepy_nutcracker_craft]; mined creepy_nutcracker | - |
| Cultivated Pumpkin | `born_in_chaos_v1:cultivated_pumpkin` | recipe crafting_shapeless×1 [cultivated_pumpkin_k]; mined cultivated_pumpkin; loot minecraft:chests/shater | 5: cultivated_pumpkink_2, cultivated_pumpkink_3 (+3) |
| Cursed Scarlet Ornate Glass Pane | `born_in_chaos_v1:cursed_scarlet_ornate_glass_pane` | Creative / unused / internal | - |
| Damned Demoman's Hat | `born_in_chaos_v1:damned_demomans_hat_helmet` | loot entities/skeleton_demoman | - |
| Dark Atrium | `born_in_chaos_v1:dark_atrium` | recipe crafting_shaped×1 [dark_atrium_craft] | - |
| Dark Charge | `born_in_chaos_v1:dark_charge` | recipe crafting_shapeless×1 [darkcharge_k] | - |
| Dark Grid | `born_in_chaos_v1:dark_grid` | recipe crafting_shaped×1 [dark_grid_k]; mined dark_grid | - |
| Dark Ice | `born_in_chaos_v1:dark_ice` | Internal / procedure-placed block or projectile item | - |
| Dark Metal Boots | `born_in_chaos_v1:dark_metal_armor_boots` | recipe smithing_transform×1 [armor_plate_from_dark_metal_k_5] | 2: cataclysm:smithing/cursium_boots, eternal_hunts:soul_boots |
| Dark Metal Chestplate | `born_in_chaos_v1:dark_metal_armor_chestplate` | recipe smithing_transform×1 [armor_plate_from_dark_metal_k_3] | 3: cataclysm:smithing/cursium_chestplate, eternal_hunts:soul_chestplate (+1) |
| Dark Metal Helmet | `born_in_chaos_v1:dark_metal_armor_helmet` | recipe smithing_transform×1 [armor_plate_from_dark_metal_k_2] | 2: cataclysm:smithing/cursium_helmet, eternal_hunts:soul_helmet |
| Dark Metal Leggings | `born_in_chaos_v1:dark_metal_armor_leggings` | recipe smithing_transform×1 [armor_plate_from_dark_metal_k_4] | 2: cataclysm:smithing/cursium_leggings, eternal_hunts:soul_leggings |
| Dark Metal Block | `born_in_chaos_v1:dark_metal_block` | recipe crafting_shaped×1 [dark_metal_block_k]; mined dark_metal_block | 3: darkmetalblockk_2, great_dark_crusher_k (+1) |
| Dark Metal Deposit | `born_in_chaos_v1:dark_metal_deposit` | mined dark_metal_deposit | - |
| Dark Metal Ingot | `born_in_chaos_v1:dark_metal_ingot` | recipe blasting×1, crafting_shaped×1, crafting_shapeless×1 [dark_metal_nugget_craft_2 (+2)] | 30: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+28) |
| Dark Metal Nugget | `born_in_chaos_v1:dark_metal_nugget` | recipe blasting×1, crafting_shapeless×1 [dark_metal_nugget_craft (+1)] | 15: bone_handle_k, dark_metal_nugget_craft_2 (+13) |
| Dark Ritual Dagger | `born_in_chaos_v1:dark_ritual_dagger` | recipe crafting_shaped×1 [dark_ritual_dagger_k]; loot minecraft:chests/chest_level_3 | - |
| Dark Rod | `born_in_chaos_v1:dark_rod` | loot entities/dark_vortex, minecraft:chests/chest_level_3 | 2: bone_handle_k, darkcharge_k |
| Ornate Glass | `born_in_chaos_v1:dark_stained_glass` | recipe crafting_shaped×1 [dark_stained_glass_k]; mined dark_stained_glass | 1: dark_stained_glass_panel_k |
| Ornate Glass Pane | `born_in_chaos_v1:dark_stained_glass_panel` | recipe crafting_shaped×1 [dark_stained_glass_panel_k]; mined dark_stained_glass_panel | - |
| Smithing Template | `born_in_chaos_v1:dark_upgrade` | recipe crafting_shaped×1 [darkupgradek]; loot entities/fallen_chaos_knight, cataclysm_of_chaos:chests/chaos_ca... | 7: armor_plate_from_dark_metal_k_2, armor_plate_from_dark_metal_k_3 (+5) |
| Dark Vortex Spawn Egg | `born_in_chaos_v1:dark_vortex_spawn_egg` | Creative spawn egg | - |
| Dark Warblade | `born_in_chaos_v1:darkwarblade` | recipe crafting_shaped×1 [great_dark_crusher_k] | 1: cataclysm:the_incinerator |
| Death Totem | `born_in_chaos_v1:death_totem` | recipe crafting_shaped×1 [death_totem_k]; loot entities/supreme_bonescaller_stage_2, minecraft:chests/chest_le... | 1: cataclysm:netherite_effigy |
| Decaying Zombie Spawn Egg | `born_in_chaos_v1:decaying_zombie_not_despawn_spawn_egg` | Creative spawn egg | - |
| Decaying Zombie Spawn Egg | `born_in_chaos_v1:decaying_zombie_spawn_egg` | Creative spawn egg | - |
| Deceived Hopes Icon | `born_in_chaos_v1:deceived_hopes_icon` | Advancement icon (creative/internal) | - |
| Decrepit Skeleton Spawn Egg | `born_in_chaos_v1:decrepit_skeleton_spawn_egg` | Creative spawn egg | - |
| Diamond Termite Shard | `born_in_chaos_v1:diamond_termite_shard` | loot entities/diamond_termite | 1: diamond_thermite_shard_k |
| Diamond Termite Spawn Egg | `born_in_chaos_v1:diamond_termite_spawn_egg` | Creative spawn egg | - |
| Dire Hound Leader Spawn Egg | `born_in_chaos_v1:dire_hound_leader_spawn_egg` | Creative spawn egg | - |
| Door Knight Spawn Egg | `born_in_chaos_v1:door_knight_not_despawn_spawn_egg` | Creative spawn egg | - |
| Door Knight Spawn Egg | `born_in_chaos_v1:door_knight_spawn_egg` | Creative spawn egg | - |
| Double Troubleicon | `born_in_chaos_v1:double_troubleicon` | Advancement icon (creative/internal) | - |
| Dread Hound Spawn Egg | `born_in_chaos_v1:dread_hound_not_despawn_spawn_egg` | Creative spawn egg | - |
| Dread Hound Spawn Egg | `born_in_chaos_v1:dread_hound_spawn_egg` | Creative spawn egg | - |
| Elixir of Vampirism | `born_in_chaos_v1:elixir_of_vampirism` | Brewed: `chaos_component` + `lifestealer_bone` | - |
| Elixir of Ice Barrier | `born_in_chaos_v1:elixirof_ice_barrier` | Brewed: `chaos_component` + `permafrost_shard` | - |
| Elixir of Insect Protection | `born_in_chaos_v1:elixirof_insect_protection` | Brewed: `chaos_component` + `bloody_gadfly_eye` | - |
| Elixir of Wither Resistance | `born_in_chaos_v1:elixirof_wither_resistance` | Brewed: `chaos_component` + `nightmare_claw` | - |
| Empty Fel Lamp | `born_in_chaos_v1:empty_fel_lamp` | Internal / procedure-placed block or projectile item | 1: fel_lamp_k |
| Et er na l  C an dy | `born_in_chaos_v1:eternal_candy` | recipe crafting_shaped×1 [eternalcandy_craft] | - |
| Ethereal Spirit | `born_in_chaos_v1:ethereal_spirit` | loot entities/dark_vortex, entities/infernal_spirit, entities/missionary_raider (+7) | 7: death_totem_k, fel_lamp_k (+5) |
| Evil Carved Pumpkin | `born_in_chaos_v1:evil_carved_pumpkin` | mined evil_carved_pumpkin | 2: flaming_evil_pumpkin_k, infernal_evil_pumpkink |
| Evilometer | `born_in_chaos_v1:evilometer` | recipe crafting_shaped×1 [evilometer_craft] | - |
| Excessflyswattericon | `born_in_chaos_v1:excessflyswattericon` | Advancement icon (creative/internal) | - |
| Exorcism Icon | `born_in_chaos_v1:exorcism_icon` | Advancement icon (creative/internal) | - |
| Fallen Chaos Knight Spawn Egg | `born_in_chaos_v1:fallen_chaos_knight_spawn_egg` | Creative spawn egg | - |
| Fang of the Hound Leader | `born_in_chaos_v1:fangofthe_hound_leader` | loot entities/dire_hound_leader | 1: houndtrapk |
| Fel Lamp | `born_in_chaos_v1:fel_lamp` | recipe crafting_shaped×1 [fel_lamp_k]; loot entities/pumpkinhead | - |
| Fel Soil | `born_in_chaos_v1:fel_soil` | recipe crafting_shaped×1 [smoldering_infernal_ember_craft] | - |
| Fel Soil | `born_in_chaos_v1:fel_soil_destructible` | Internal / procedure-placed block or projectile item | - |
| Felsteed Spawn Egg | `born_in_chaos_v1:felsteed_spawn_egg` | Creative spawn egg | - |
| Fire Light Dust | `born_in_chaos_v1:fire_dust` | loot entities/bone_imp, entities/bone_imp_2, entities/firelight (+3) | 10: fire_dust_k_1, fire_dust_k_2 (+8) |
| Fired Black Argillite | `born_in_chaos_v1:fired_black_argillite` | recipe smelting×1 [fired_black_argillite_k]; mined fired_black_argillite | 16: argillite_lamp_k, black_argillite_brick_k (+14) |
| Cursed Fired Black Argillite | `born_in_chaos_v1:fired_black_argillite_n` | Structure block (unbreakable/cursed argillite) | - |
| Firelight Spawn Egg | `born_in_chaos_v1:firelight_not_despawn_spawn_egg` | Creative spawn egg | - |
| Firelight Spawn Egg | `born_in_chaos_v1:firelight_spawn_egg` | Creative spawn egg | - |
| Flaming Evil Pumpkin | `born_in_chaos_v1:flaming_evil_pumpkin` | recipe crafting_shapeless×1 [flaming_evil_pumpkin_k]; mined flaming_evil_pumpkin; loot entities/seared_spirit,... | 1: infernal_evil_pumpkin_k_2 |
| Fragile Scorched Planks | `born_in_chaos_v1:fragile_scorched_boards` | mined fragile_scorched_boards | - |
| Fried Maggot | `born_in_chaos_v1:fried_maggot` | recipe campfire_cooking×1, smelting×1, smoking×1 [fried_maggot_k (+2)] | - |
| Frostbitten Blade | `born_in_chaos_v1:frostbitten_blade` | recipe crafting_shaped×1 [frostbitten_blade_craft] | 1: icy_sweetness_craft |
| Fused Bone | `born_in_chaos_v1:fused_bone` | Java drop: `SiameseSkeletonsleft/rightEntity:130` | 3: bone_heart_k, fused_bone_k (+1) |
| Glutton Fish Spawn Egg | `born_in_chaos_v1:glutton_fish_spawn_egg` | Creative spawn egg | - |
| Gnawed Bones | `born_in_chaos_v1:gnawed_bones` | mined gnawed_bones; loot entities/dire_hound_leader, entities/dread_hound, entities/dread_hound_not_despawn | 2: gnawed_bones_k, cataclysm:bone_reptile_chestplate |
| Good Demoman Icon | `born_in_chaos_v1:good_demoman_icon` | Advancement icon (creative/internal) | - |
| Gravestone Icon | `born_in_chaos_v1:gravestone_icon` | Advancement icon (creative/internal) | - |
| Great Reaper Axe | `born_in_chaos_v1:great_reaper_axe` | recipe crafting_shaped×1 [great_reaper_ax_k]; loot minecraft:chests/chest_level_3 | - |
| Green Ornate Glass | `born_in_chaos_v1:green_stained_glass` | recipe crafting_shaped×1 [green_stained_glass_k]; mined green_stained_glass | 1: green_stained_glass_panel_k |
| Green Ornate Glass Pane | `born_in_chaos_v1:green_stained_glass_panel` | recipe crafting_shaped×1 [green_stained_glass_panel_k]; mined green_stained_glass_panel | - |
| Gummy Vampire Teeth | `born_in_chaos_v1:gummy_vampire_teeth` | mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin_dunce, entities/senor_pumpkin (+1) | 1: eternalcandy_craft |
| Hats | `born_in_chaos_v1:hats` | Creative / unused / internal | - |
| Holiday Candy | `born_in_chaos_v1:holiday_candy` | mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin_dunce, entities/pumpkinhead (+2) | 3: sweet_axe_craft, sweet_sword_craft (+1) |
| Hound Trap | `born_in_chaos_v1:hound_trap` | recipe crafting_shaped×1 [houndtrapk]; mined closed_hound_trap, hound_trap | - |
| Icy Sweetness | `born_in_chaos_v1:icy_sweetness` | recipe smithing_transform×1 [icy_sweetness_craft] | - |
| Infected Diamond Ore | `born_in_chaos_v1:infected_deepslate_diamond_ore` | Internal / procedure-placed block or projectile item | - |
| Infected Diamond Ore | `born_in_chaos_v1:infected_diamond_ore` | Internal / procedure-placed block or projectile item | - |
| Infernal Evil Pumpkin | `born_in_chaos_v1:infernal_evil_pumpkin` | recipe crafting_shapeless×2 [infernal_evil_pumpkin_k_2 (+1)]; mined infernal_evil_pumpkin; loot entities/infer... | 1: rotteninfernalpumpkin_craft |
| Infernal Evil Pumpkin | `born_in_chaos_v1:infernal_evil_pumpkin_s` | Internal / procedure-placed block or projectile item | - |
| Infernal Medicine Icon | `born_in_chaos_v1:infernal_medicine_icon` | Advancement icon (creative/internal) | - |
| Infernal Spirit Spawn Egg | `born_in_chaos_v1:infernal_spirit_spawn_egg` | Creative spawn egg | - |
| Intoxicating Bomb | `born_in_chaos_v1:intoxicatind_bomb` | recipe crafting_shapeless×1 [intoxicatind_bomb_k] | - |
| Intoxicating Dagger | `born_in_chaos_v1:intoxicating_dagger` | recipe crafting_shaped×1 [intoxicating_dagger_k]; loot entities/zombie_clown, entities/zombie_clown_not_despaw... | - |
| Intoxicating Decoction | `born_in_chaos_v1:intoxicating_decoction` | loot entities/zombie_clown, entities/zombie_clown_not_despawn, minecraft:chests/shater | 3: intoxicatind_bomb_k, intoxicating_dagger_k (+1) |
| Killer Rabbit Ears | `born_in_chaos_v1:killer_rabbit_ears_helmet` | loot minecraft:chests/shater | - |
| Krampus Henchman Spawn Egg | `born_in_chaos_v1:krampus_henchman_spawn_egg` | Creative spawn egg | - |
| Krampus Horn | `born_in_chaos_v1:krampus_horn` | loot entities/krampus | 1: stormcallers_horn_craft |
| Krampus Spawn Egg | `born_in_chaos_v1:krampus_spawn_egg` | Creative spawn egg | - |
| Krampus's Bag | `born_in_chaos_v1:krampuss_bag` | loot entities/krampus | - |
| Lifestealer Bone | `born_in_chaos_v1:lifestealer_bone` | loot entities/lifestealer_true_form | 1: dark_atrium_craft |
| Lifestealer Skull | `born_in_chaos_v1:lifestealer_skull` | mined lifestealer_skull; loot entities/lifestealer_true_form | - |
| Lifestealer Spawn Egg | `born_in_chaos_v1:lifestealer_spawn_egg` | Creative spawn egg | - |
| Lifestealer Spawn Egg | `born_in_chaos_v1:lifestealer_true_form_spawn_egg` | Creative spawn egg | - |
| Lifeturnedouttobeacomedyicon | `born_in_chaos_v1:lifeturnedouttobeacomedyicon` | Advancement icon (creative/internal) | - |
| Lord Pumpkinhead Spawn Egg | `born_in_chaos_v1:lord_pumpkinhead_head_spawn_egg` | Creative spawn egg | - |
| Lord Pumpkinhead Icon | `born_in_chaos_v1:lord_pumpkinhead_icon` | Advancement icon (creative/internal) | - |
| Lord Pumpkinhead Spawn Egg | `born_in_chaos_v1:lord_pumpkinhead_spawn_egg` | Creative spawn egg | - |
| Lord Pumpkinhead Spawn Egg | `born_in_chaos_v1:lord_pumpkinhead_withouta_horse_spawn_egg` | Creative spawn egg | - |
| Lord Pumpkinhead's Empty Lamp | `born_in_chaos_v1:lord_pumpkinheads_empty_lamp` | Internal / procedure-placed block or projectile item | 1: lordpumpkinheadslampk |
| Lord Pumpkinhead's Hat | `born_in_chaos_v1:lord_pumpkinheads_hat_helmet` | loot entities/lord_pumpkinhead_head | - |
| Lord Pumpkinhead's Lamp | `born_in_chaos_v1:lord_pumpkinheads_lamp` | recipe crafting_shaped×1 [lordpumpkinheadslampk]; loot entities/lord_pumpkinhead_head | - |
| Lord The Headless Spawn Egg | `born_in_chaos_v1:lord_the_headless_spawn_egg` | Creative spawn egg | - |
| Lord's Felsteed Spawn Egg | `born_in_chaos_v1:lords_felsteed_spawn_egg` | Creative spawn egg | - |
| Corpse Maggot Spawn Egg | `born_in_chaos_v1:maggot_spawn_egg` | Creative spawn egg | - |
| Magical Holiday Candy | `born_in_chaos_v1:magical_holiday_candy` | mined mrspumpkin_d; loot entities/lord_pumpkinhead_head | - |
| Magicskull | `born_in_chaos_v1:magicskull` | Internal / procedure-placed block or projectile item | - |
| Marigolds | `born_in_chaos_v1:marigolds` | mined marigolds; loot entities/spirit_guide | 4: ars_unification:crush/mekanism/crushing/biofuel/small_flowers, marigolds_k (+... |
| Mesh Door | `born_in_chaos_v1:mesh_door` | mined mesh_door; loot entities/door_knight, entities/door_knight_not_despawn | - |
| Mint Candy | `born_in_chaos_v1:mint_candy` | recipe crafting_shaped×1 [mint_candy_k]; mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin_d... | 1: eternalcandy_craft |
| Mint Ice Cream | `born_in_chaos_v1:mint_ice_cream` | recipe crafting_shaped×1 [minticecream_k]; mined mrspumpkin_d; loot entities/pumpkin_bruiser, entities/pumpkin... | - |
| Missionary Hat | `born_in_chaos_v1:missionary_hat_helmet` | loot entities/missionary_raider, entities/missioner | - |
| Missionary Spawn Egg | `born_in_chaos_v1:missionary_raider_spawn_egg` | Creative spawn egg | - |
| Missionary icon | `born_in_chaos_v1:missionaryicon` | Advancement icon (creative/internal) | - |
| Missionary Spawn Egg | `born_in_chaos_v1:missioner_spawn_egg` | Creative spawn egg | - |
| Monster Flesh | `born_in_chaos_v1:monster_flesh` | loot entities/dire_hound_leader, entities/dread_hound, entities/dread_hound_not_despawn (+7) | 3: smoked_monster_flesh_k, smoked_monster_flesh_k_2 (+1) |
| Monster Skin | `born_in_chaos_v1:monster_skin` | loot entities/dire_hound_leader, entities/dread_hound, entities/dread_hound_not_despawn (+5) | 6: armor_plate_from_dark_metal_k, monster_skin_k (+4) |
| Monstrous Easter Egg | `born_in_chaos_v1:monstrous_easter_egg` | loot minecraft:chests/shater | - |
| Mossy Black Argillite Brick | `born_in_chaos_v1:mossy_black_argillite_brick` | recipe crafting_shapeless×1 [mossy_black_argillite_brick_k]; mined mossy_black_argillite_brick | - |
| Cursed Mossy Black Argillite Brick | `born_in_chaos_v1:mossy_black_argillite_brick_n` | Structure block (unbreakable/cursed argillite) | - |
| Spiders Mother Spawn Egg | `born_in_chaos_v1:mother_spider_spawn_egg` | Creative spawn egg | - |
| Mr. Pumpkin Spawn Egg | `born_in_chaos_v1:mr_pumpkin_controlled_spawn_egg` | Creative spawn egg | - |
| Mr. Pumpkin Spawn Egg | `born_in_chaos_v1:mr_pumpkin_spawn_egg` | Creative spawn egg | - |
| Mrs Pumpkin Spawn Egg | `born_in_chaos_v1:mrs_pumpkin_spawn_egg` | Creative spawn egg | - |
| Nightmare Claw | `born_in_chaos_v1:nightmare_claw` | loot entities/nightmare_stalker, minecraft:chests/chest_level_2, minecraft:chests/chest_level_3 | 4: dark_ritual_dagger_k, nightmare_scythe_k (+2) |
| Nightmare Boots | `born_in_chaos_v1:nightmare_mantleofthe_night_boots` | recipe crafting_shaped×1 [nightmare_boots_k] | 1: eternal_hunts:soul_boots |
| Nightmare Robe | `born_in_chaos_v1:nightmare_mantleofthe_night_chestplate` | recipe crafting_shaped×1 [nightmare_robe_k] | 2: eternal_hunts:soul_chestplate, eternal_hunts:soul_elytra_chestplate |
| Nightmare Mask | `born_in_chaos_v1:nightmare_mantleofthe_night_helmet` | recipe crafting_shaped×1 [nightmare_mask_k] | 1: eternal_hunts:soul_helmet |
| Nightmare Pants | `born_in_chaos_v1:nightmare_mantleofthe_night_leggings` | recipe crafting_shaped×1 [nightmare_pantsk] | 1: eternal_hunts:soul_leggings |
| Nightmare Scythe | `born_in_chaos_v1:nightmare_scythe` | recipe crafting_shaped×1 [nightmare_scythe_k]; loot minecraft:chests/chest_level_3 | - |
| Nightmare Stalker Skull | `born_in_chaos_v1:nightmare_stalker_skull` | mined nightmare_stalker_skull; loot entities/nightmare_stalker | 2: nightmare_mask_k, nightmarestalkerskullk |
| Nightmare Stalker Spawn Egg | `born_in_chaos_v1:nightmare_stalker_spawn_egg` | Creative spawn egg | - |
| Nut Hammer | `born_in_chaos_v1:nut_hammer` | recipe crafting_shaped×1 [nut_hammer_craft] | - |
| Orange Ornate Glass | `born_in_chaos_v1:orange_stained_glass` | recipe crafting_shaped×1 [orange_stained_glass_k]; mined orange_stained_glass | 1: orange_stained_glass_panel_k |
| Orange Ornate Glass Pane | `born_in_chaos_v1:orange_stained_glass_panel` | recipe crafting_shaped×1 [orange_stained_glass_panel_k]; mined orange_stained_glass_panel | - |
| Orb of the Summoner | `born_in_chaos_v1:orbofthe_summoner` | loot entities/bonescaller, entities/bonescaller_not_despawn, entities/missionary_raider (+2) | 4: fel_lamp_k, lordpumpkinheadslampk (+2) |
| Permafrost Shard | `born_in_chaos_v1:permafrost_shard` | loot entities/krampus, entities/krampus_henchman | 5: creepy_nutcracker_craft, creepy_snowman_head_craft (+3) |
| Phantom Bomb | `born_in_chaos_v1:phantom_bomb` | recipe crafting_shaped×1 [phantom_bomb_k] | - |
| Phantom Creeper Spawn Egg | `born_in_chaos_v1:phantom_creeper_copy_spawn_egg` | Creative spawn egg | - |
| Phantom Creeper Spawn Egg | `born_in_chaos_v1:phantom_creeper_spawn_egg` | Creative spawn egg | - |
| Phantom Powder | `born_in_chaos_v1:phantom_powder` | loot entities/phantom_creeper_copy | 3: phantom_bomb_k, phantom_powder_k (+1) |
| Piece of Dark Metal | `born_in_chaos_v1:pieceofdarkmetal` | recipe crafting_shapeless×1 [pileof_dark_metal_k_2]; mined dark_metal_deposit; loot entities/barrel_zombie, en... | 2: dark_metal_nugget_craft_4, pileof_dark_metal_d |
| Pile of Skulls | `born_in_chaos_v1:pile_of_skulls` | recipe crafting_shaped×1 [pileof_skulls_k]; mined pile_of_skulls | 1: pileof_skulls_k_2 |
| Pile of Dark Metal | `born_in_chaos_v1:pileof_dark_metal` | recipe crafting_shaped×1 [pileof_dark_metal_d]; loot entities/fallen_chaos_knight, entities/missionary_raider,... | 2: dark_metalngot_k, pileof_dark_metal_k_2 |
| Elixir of Rampage | `born_in_chaos_v1:potion_of_rampage` | Brewed: `chaos_component` + `fangofthe_hound_leader` | - |
| Puddle of stimulation | `born_in_chaos_v1:puddleof_stimulation` | Internal / procedure-placed block or projectile item | - |
| Puddle of intoxication | `born_in_chaos_v1:puddleofintoxication` | Internal / procedure-placed block or projectile item | - |
| Pumpkin Bomb Spawn Egg | `born_in_chaos_v1:pumpkin_bomb_spawn_egg` | Creative spawn egg | - |
| Pumpkin Bruiser Spawn Egg | `born_in_chaos_v1:pumpkin_bruiser_spawn_egg` | Creative spawn egg | - |
| Pumpkin Bullet | `born_in_chaos_v1:pumpkin_bullet` | recipe crafting_shaped×1 [pumpkin_bullet_k]; loot entities/lord_pumpkinhead_head | - |
| Pumpkin Dunce Spawn Egg | `born_in_chaos_v1:pumpkin_dunce_spawn_egg` | Creative spawn egg | - |
| Pumpkin Spirit Icon | `born_in_chaos_v1:pumpkin_spirit_icon` | Advancement icon (creative/internal) | - |
| Pumpkin Spirit Spawn Egg | `born_in_chaos_v1:pumpkin_spirit_spawn_egg` | Creative spawn egg | - |
| Pumpkin Pistol | `born_in_chaos_v1:pumpkinhandgun` | loot entities/lord_pumpkinhead_head | - |
| Pumpkinhead Icon | `born_in_chaos_v1:pumpkinhead_icon` | Advancement icon (creative/internal) | - |
| Pumpkinhead Spawn Egg | `born_in_chaos_v1:pumpkinhead_spawn_egg` | Creative spawn egg | - |
| Pumpkin Staff | `born_in_chaos_v1:pumpkinstaffa` | loot entities/pumpkinhead | - |
| Purple Ornate Glass | `born_in_chaos_v1:purple_stained_glass` | recipe crafting_shaped×1 [purple_stained_glass_k]; mined purple_stained_glass | 1: purple_stained_glass_panel_k |
| Purple Ornate Glass Pane | `born_in_chaos_v1:purple_stained_glass_panel` | recipe crafting_shaped×1 [purple_stained_glass_panel_k]; mined purple_stained_glass_panel | - |
| Restless Spirit Spawn Egg | `born_in_chaos_v1:restless_spirit_spawn_egg` | Creative spawn egg | - |
| Felsteed Spawn Egg | `born_in_chaos_v1:riding_felsteed_spawn_egg` | Creative spawn egg | - |
| Felsteed Spawn Egg | `born_in_chaos_v1:riding_lords_felsteed_spawn_egg` | Creative spawn egg | - |
| River Mint | `born_in_chaos_v1:river_mint` | mined river_mint; loot entities/barrel_zombie, entities/zombie_fisherman | 4: ars_unification:crush/mekanism/crushing/biofuel/small_flowers, mint_candy_k (... |
| Rotten Easter Egg | `born_in_chaos_v1:rotten_easter_egg` | loot minecraft:chests/shater | - |
| Rotten Fish | `born_in_chaos_v1:rotten_fish` | loot entities/barrel_zombie, entities/corpse_fish, entities/glutton_fish (+2) | 1: smokedfish_k |
| Rotten Infernal Pumpkin | `born_in_chaos_v1:rotten_infernal_pumpkin` | recipe crafting_shapeless×1 [rotteninfernalpumpkin_craft]; mined rotten_infernal_pumpkin; loot entities/pumpki... | - |
| Rotten Soil | `born_in_chaos_v1:rotten_soil` | recipe crafting_shapeless×1 [rotten_soil_k] | - |
| Scarlet Persecutor Spawn Egg | `born_in_chaos_v1:scarlet_persecutor_spawn_egg` | Creative spawn egg | - |
| Scarlet Ornate Glass | `born_in_chaos_v1:scarlet_stained_glass` | recipe crafting_shaped×1 [scarlet_stained_glass_k]; mined scarlet_stained_glass | 1: scarlet_stained_glass_panel_k |
| Scarlet Ornate Glass Pane | `born_in_chaos_v1:scarlet_stained_glass_panel` | recipe crafting_shaped×1 [scarlet_stained_glass_panel_k]; mined scarlet_stained_glass_panel | - |
| Scorched Log | `born_in_chaos_v1:scorched_log` | recipe crafting_shaped×1 [scorched_log_k]; mined scorched_log | 3: scorched_wood_k, smoldering_scorche_log_k (+1) |
| Scorched Planks | `born_in_chaos_v1:scorched_planks` | recipe crafting_shapeless×1, create:cutting×2 [scorched_planks_k (+2)]; mined scorched_planks | 8: scorched_planks_button_k, scorched_planks_door_k (+6) |
| Scorched Button | `born_in_chaos_v1:scorched_planks_button` | recipe crafting_shaped×1 [scorched_planks_button_k]; mined scorched_planks_button | - |
| Scorched Planks Door | `born_in_chaos_v1:scorched_planks_door` | recipe crafting_shaped×1 [scorched_planks_door_k]; mined scorched_planks_door | - |
| Scorched Fence | `born_in_chaos_v1:scorched_planks_fence` | recipe crafting_shaped×1 [scorched_planks_fence_k]; mined scorched_planks_fence | 4: alchemistry:dissolver/fences/wooden, ars_unification:cut/mekanism/sawing/fenc... |
| Scorched Fence Gate | `born_in_chaos_v1:scorched_planks_fence_gate` | recipe crafting_shaped×1 [scorched_planks_fence_gate_k]; mined scorched_planks_fence_gate | - |
| Scorched Pressure Plate | `born_in_chaos_v1:scorched_planks_pressure_plates` | recipe crafting_shaped×1 [scorched_planks_pressure_plates_k]; mined scorched_planks_pressure_plates | - |
| Scorched Planks Slab | `born_in_chaos_v1:scorched_planks_slab` | recipe crafting_shaped×1 [scorched_planks_slab_k]; mined scorched_planks_slab | - |
| Scorched Planks Stairs | `born_in_chaos_v1:scorched_planks_stairs` | recipe crafting_shaped×1 [scorched_planks_stairs_k]; mined scorched_planks_stairs | - |
| Scorched Trapdoor | `born_in_chaos_v1:scorched_planks_trapdoor` | recipe crafting_shaped×1 [scorched_planks_trapdoor_k]; mined scorched_planks_trapdoor | - |
| Scorched Wood | `born_in_chaos_v1:scorched_wood` | recipe crafting_shaped×1 [scorched_wood_k]; mined scorched_wood | 1: create:cutting/runtime_generated/compat/born_in_chaos_v1/scorched_wood_to_str... |
| Glutton Fish Eye | `born_in_chaos_v1:sea_terror_eye` | loot entities/glutton_fish | 1: cataclysm:abyss_eye |
| Glutton Fish Stomach | `born_in_chaos_v1:sea_terror_stomach` | loot entities/glutton_fish | 1: cataclysm:storm_eye |
| Seared Spirit Spawn Egg | `born_in_chaos_v1:seared_spirit_not_despawn_spawn_egg` | Creative spawn egg | - |
| Seared Spirit Spawn Egg | `born_in_chaos_v1:seared_spirit_spawn_egg` | Creative spawn egg | - |
| Seed of Chaos | `born_in_chaos_v1:seedof_chaos` | loot entities/barrel_zombie, entities/bonescaller, entities/bonescaller_not_despawn (+9) | 7: dark_ritual_dagger_k, darkupgradek (+5) |
| Senor Pumpkin Spawn Egg | `born_in_chaos_v1:senor_pumpkin_spawn_egg` | Creative spawn egg | - |
| Music Disc | `born_in_chaos_v1:serpumpkinhead_m` | loot entities/pumpkinhead, dungeons_arise:chests/mines_treasure_small, dungeons_arise:chests/mining_system/min... | - |
| Shake and Mix | `born_in_chaos_v1:shakeand_mixicon` | Advancement icon (creative/internal) | - |
| Sharpened Dark Metal Sword | `born_in_chaos_v1:sharpened_dark_metal_sword` | recipe crafting_shaped×1 [sharpened_darketal_sword_k] | - |
| Shattered Skull | `born_in_chaos_v1:shattered_skull` | recipe crafting_shapeless×1 [pileof_skulls_k_2]; loot entities/bonescaller, entities/bonescaller_not_despawn, ... | 5: death_totem_k, pileof_skulls_k (+3) |
| Shell Mace | `born_in_chaos_v1:shell_mace` | recipe crafting_shaped×1 [shellmace_k] | - |
| Siamese Skeletons Spawn Egg | `born_in_chaos_v1:siamese_skeletons_spawn_egg` | Creative spawn egg | - |
| Siamese Skeleton Spawn Egg | `born_in_chaos_v1:siamese_skeletonsleft_spawn_egg` | Creative spawn egg | - |
| Siamese Skeleton Spawn Egg | `born_in_chaos_v1:siamese_skeletonsright_spawn_egg` | Creative spawn egg | - |
| Sir Pumpkinhead Spawn Egg | `born_in_chaos_v1:sir_pumpkinhead_spawn_egg` | Creative spawn egg | - |
| Sir Pumpkinhead Spawn Egg | `born_in_chaos_v1:sir_pumpkinhead_without_horse_spawn_egg` | Creative spawn egg | - |
| Sir The Headless Spawn Egg | `born_in_chaos_v1:sir_the_headless_spawn_egg` | Creative spawn egg | - |
| Skeleton Demoman Spawn Egg | `born_in_chaos_v1:skeleton_demoman_spawn_egg` | Creative spawn egg | - |
| Skeleton Thrasher Spawn Egg | `born_in_chaos_v1:skeleton_thrasher_not_despawn_spawn_egg` | Creative spawn egg | - |
| Skeleton Thrasher Spawn Egg | `born_in_chaos_v1:skeleton_thrasher_spawn_egg` | Creative spawn egg | - |
| Skullbreaker Hammer | `born_in_chaos_v1:skullbreaker_hammer` | recipe crafting_shaped×1 [skull_crusher_k]; loot entities/skeleton_thrasher, entities/skeleton_thrasher_not_de... | - |
| Smoked Fish | `born_in_chaos_v1:smoked_fish` | recipe smoking×1 [smokedfish_k] | - |
| Smoked Flesh | `born_in_chaos_v1:smoked_flesh` | recipe smoking×1 [smoked_flesh_k]; loot minecraft:chests/basic_chest, minecraft:chests/chest_level_1, minecraf... | 1: cataclysm:desert_eye |
| Smoked Monster Flesh | `born_in_chaos_v1:smoked_monster_flesh` | recipe campfire_cooking×1, smoking×1 [smoked_monster_flesh_k (+1)] | - |
| Smoldering Infernal Ember | `born_in_chaos_v1:smoldering_infernal_ember` | mined fel_soil; loot entities/infernal_spirit, entities/lord_pumpkinhead_head, entities/mr_pumpkin (+4) | 4: infernal_evil_pumpkin_k_2, infernal_evil_pumpkink (+2) |
| Smoldering Scorched Log | `born_in_chaos_v1:smoldering_scorched_log` | recipe crafting_shaped×1 [smoldering_scorche_log_k]; mined smoldering_scorched_log; loot minecraft:chests/fire... | 1: smoldering_scorched_wood_k |
| Smoldering Scorched Wood | `born_in_chaos_v1:smoldering_scorched_wood` | recipe crafting_shaped×1 [smoldering_scorched_wood_k]; mined smoldering_scorched_wood | - |
| Soul Saber | `born_in_chaos_v1:soul_cutlass` | recipe crafting_shaped×1 [soul_saber_k]; loot entities/pumpkinhead | - |
| Soulbane | `born_in_chaos_v1:soulbane` | loot entities/lord_pumpkinhead_head | - |
| Spawn Structure:  Mound Hounds | `born_in_chaos_v1:spawn_structure_mound_hounds` | Creative / unused / internal | - |
| Spawn Structures:  Clown Caravan | `born_in_chaos_v1:spawn_structures_clown_cart` | Creative / unused / internal | - |
| Spawn Structures:  Dark Tower | `born_in_chaos_v1:spawn_structures_dark_tower` | Creative / unused / internal | - |
| Spawn Structures:  Farm | `born_in_chaos_v1:spawn_structures_farm` | Creative / unused / internal | - |
| Spawn Structures:  Firewell | `born_in_chaos_v1:spawn_structures_firewell` | Creative / unused / internal | - |
| Spawn Structures:  Lookout Tower | `born_in_chaos_v1:spawn_structures_lookout_tower` | Creative / unused / internal | - |
| Spider Bite | `born_in_chaos_v1:spider_bite_sword` | recipe crafting_shaped×1 [spider_bite_craft] | - |
| Spider Mandible | `born_in_chaos_v1:spider_mandible` | loot entities/mother_spider | 1: spider_bite_craft |
| Spiny Shell | `born_in_chaos_v1:spiny_shell` | loot entities/barrel_zombie, entities/thornshell_crab | 5: shellmace_k, spiny_shell_chestplate_k (+3) |
| Spiny Shell Chestplate | `born_in_chaos_v1:spiny_shell_armor_chestplate` | recipe crafting_shaped×1 [spiny_shell_chestplate_k] | 1: cataclysm:bone_reptile_chestplate |
| Spiny Shell Helmet | `born_in_chaos_v1:spiny_shell_armor_helmet` | recipe crafting_shaped×1 [spiny_shell_helm_k] | 1: cataclysm:bone_reptile_helmet |
| Spiny Shell Trap | `born_in_chaos_v1:spiny_shell_trap` | recipe crafting_shaped×1 [spinyshelltrap_k]; mined spiny_shell_trap | - |
| Spirit Guide Assistant Spawn Egg | `born_in_chaos_v1:spirit_guide_assistant_spawn_egg` | Creative spawn egg | - |
| Spirit Guide Spawn Egg | `born_in_chaos_v1:spirit_guide_spawn_egg` | Creative spawn egg | - |
| Spirit Guideicon | `born_in_chaos_v1:spirit_guideicon` | Advancement icon (creative/internal) | - |
| Spirit of Chaos Spawn Egg | `born_in_chaos_v1:spiritof_chaos_spawn_egg` | Creative spawn egg | - |
| Spiritual Dust | `born_in_chaos_v1:spiritual_dust` | recipe crafting_shapeless×1 [spiritual_dust_k]; loot entities/bonescaller, entities/supreme_bonescaller_stage_... | 2: evilometer_craft, spiritual_gingerbread_craft |
| Spiritual Easter Egg | `born_in_chaos_v1:spiritual_easter_egg` | loot minecraft:chests/shater | - |
| Spiritual Gingerbread | `born_in_chaos_v1:spiritual_gingerbread` | recipe crafting_shaped×1 [spiritual_gingerbread_craft] | - |
| Spiritual Guide Sombrero | `born_in_chaos_v1:spiritual_guide_sombrero_helmet` | loot entities/spirit_guide | - |
| Spirit Divider | `born_in_chaos_v1:spiritual_sword` | recipe crafting_shaped×1 [spiritual_divider_k] | - |
| Creepy Snowman Head | `born_in_chaos_v1:spooky_snowman_head` | recipe crafting_shapeless×1 [creepy_snowman_head_craft]; mined spooky_snowman_head | - |
| Spruce Cowboy In The Moonlighticon | `born_in_chaos_v1:spruce_cowboy_in_the_moonlighticon` | Advancement icon (creative/internal) | - |
| Squire of the dark lord | `born_in_chaos_v1:squireofthedarklordicon` | Advancement icon (creative/internal) | - |
| Staff of Magic Arrows | `born_in_chaos_v1:staff_of_magic_arrows` | recipe crafting_shaped×1 [seedof_chaos_k_1]; loot entities/bonescaller, entities/bonescaller_not_despawn, enti... | - |
| Staff of Blindness | `born_in_chaos_v1:staffof_blindness` | Internal / procedure-placed block or projectile item | - |
| Stained Black Argillite Brick | `born_in_chaos_v1:stained_black_argillite_brick` | recipe crafting_shaped×1 [stained_black_argillite_brick_k]; mined stained_black_argillite_brick | - |
| Cursed Stained Black Argillite Brick | `born_in_chaos_v1:stained_black_argillite_brick_n` | Structure block (unbreakable/cursed argillite) | - |
| Stimulating Bomb | `born_in_chaos_v1:stimulating_bomb` | recipe crafting_shapeless×1 [stimulating_bomb_k] | - |
| Stimulating Decoction | `born_in_chaos_v1:stimulating_decoction` | loot entities/zombie_clown, entities/zombie_clown_not_despawn | 1: stimulating_bomb_k |
| Stop Hammer | `born_in_chaos_v1:stop_hammer` | Creative / unused / internal | - |
| Stormcaller's Horn | `born_in_chaos_v1:stormcallers_horn` | recipe crafting_shaped×1 [stormcallers_horn_craft] | - |
| Stripped Scorched Log | `born_in_chaos_v1:stripped_scorched_log` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/born_in_chaos_v1/scorched_log_to_stripped_sco... | 1: create:cutting/runtime_generated/compat/born_in_chaos_v1/stripped_scorched_lo... |
| Stripped Scorched Wood | `born_in_chaos_v1:stripped_scorched_wood` | recipe create:cutting×1 [create:cutting/runtime_generated/compat/born_in_chaos_v1/scorched_wood_to_stripped_sc... | 1: create:cutting/runtime_generated/compat/born_in_chaos_v1/stripped_scorched_wo... |
| Supreme Bonescaller Spawn Egg | `born_in_chaos_v1:supreme_bonescaller_not_despawn_spawn_egg` | Creative spawn egg | - |
| Supreme Bonescaller Spawn Egg | `born_in_chaos_v1:supreme_bonescaller_spawn_egg` | Creative spawn egg | - |
| Supreme Bonescaller Spawn Egg | `born_in_chaos_v1:supreme_bonescaller_stage_2_spawn_egg` | Creative spawn egg | - |
| Supreme Measure | `born_in_chaos_v1:supreme_measure` | Creative / unused / internal | - |
| Swarmer Spawn Egg | `born_in_chaos_v1:swarmer_spawn_egg` | Creative spawn egg | - |
| Sweet Axe | `born_in_chaos_v1:sweet_axe` | recipe crafting_shaped×1 [sweet_axe_craft] | - |
| Sweet Sword | `born_in_chaos_v1:sweet_sword` | recipe crafting_shaped×1 [sweet_sword_craft] | 1: carrotsword_craft |
| Thornshell Crab Spawn Egg | `born_in_chaos_v1:thornshell_crab_spawn_egg` | Creative spawn egg | - |
| Tombstone: 2003wise | `born_in_chaos_v1:tombstone_2003wise` | mined tombstone_2003wise | - |
| Tombstone: 2D_ling | `born_in_chaos_v1:tombstone_2_dling` | mined tombstone_2_dling | - |
| Tombstone: Carrion.exe | `born_in_chaos_v1:tombstone_carrion` | mined tombstone_carrion | - |
| Tombstone: D4rkDevilX | `born_in_chaos_v1:tombstone_d_4rkdevilx` | mined tombstone_d_4rkdevilx | - |
| Tombstone: DarkTitan066 | `born_in_chaos_v1:tombstone_dark_titan_066` | mined tombstone_dark_titan_066 | - |
| Tombstone: Derivas | `born_in_chaos_v1:tombstone_derivas` | mined tombstone_derivas | - |
| Tombstone: Euthymia_ | `born_in_chaos_v1:tombstone_euthymia` | mined tombstone_euthymia | - |
| Tombstone: Feral | `born_in_chaos_v1:tombstone_feral` | mined tombstone_feral | - |
| Tombstone: Fubuki Banzai | `born_in_chaos_v1:tombstone_fubuki_banzai` | mined tombstone_fubuki_banzai | - |
| Tombstone: Memesus | `born_in_chaos_v1:tombstone_memesus` | mined tombstone_memesus | - |
| Tombstone: Mike & Rory | `born_in_chaos_v1:tombstone_mike_rory` | mined tombstone_mike_rory | - |
| Tombstone: Nino4416 | `born_in_chaos_v1:tombstone_nino_4416` | mined tombstone_nino_4416 | - |
| Tombstone: Orion | `born_in_chaos_v1:tombstone_orion` | mined tombstone_orion | - |
| Tombstone: Petasi | `born_in_chaos_v1:tombstone_petasi` | mined tombstone_petasi | - |
| Tombstone: Plug | `born_in_chaos_v1:tombstone_plug` | mined tombstone_plug | - |
| Tombstone: Rotborne | `born_in_chaos_v1:tombstone_rotborne` | mined tombstone_rotborne | - |
| Tombstone: Somfunambulist | `born_in_chaos_v1:tombstone_somfunambulist` | mined tombstone_somfunambulist | - |
| Tombstone: TEM187 | `born_in_chaos_v1:tombstone_tem_187` | mined tombstone_tem_187 | - |
| Tombstone: The Gentleman Frog | `born_in_chaos_v1:tombstone_the_gentleman_frog` | mined tombstone_the_gentleman_frog | - |
| Transformative Flower | `born_in_chaos_v1:transformative_flower` | recipe crafting_shaped×1 [transformativeflower_k] | 2: carrotsword_craft, icy_sweetness_craft |
| Transmuting Easter Cake | `born_in_chaos_v1:transforming_easter_cake` | recipe crafting_shaped×1 [transformingeastercake_craft] | - |
| Transmuting Elixir | `born_in_chaos_v1:transmuting_elixir` | recipe crafting_shapeless×1 [transmuting_elixirkraft]; loot minecraft:chests/shater | 2: eternalcandy_craft, transformingeastercake_craft |
| Pitchfork | `born_in_chaos_v1:trident_hayfork` | loot entities/door_knight, entities/door_knight_not_despawn | - |
| Webbed Stone | `born_in_chaos_v1:webbed_cobblestone` | recipe crafting_shapeless×1 [webbed_cobblestone_craft]; mined webbed_cobblestone | - |
| Wood Splitter | `born_in_chaos_v1:wood_splitter_axe` | loot entities/zombie_lumberjack | - |
| Zombie Bruiser Spawn Egg | `born_in_chaos_v1:zombie_bruiser_spawn_egg` | Creative spawn egg | - |
| Zombie Clown Spawn Egg | `born_in_chaos_v1:zombie_clown_not_despawn_spawn_egg` | Creative spawn egg | - |
| Zombie Clown Spawn Egg | `born_in_chaos_v1:zombie_clown_spawn_egg` | Creative spawn egg | - |
| Zombie Fisherman Spawn Egg | `born_in_chaos_v1:zombie_fisherman_spawn_egg` | Creative spawn egg | - |
| Zombie Lumberjack Spawn Egg | `born_in_chaos_v1:zombie_lumberjack_spawn_egg` | Creative spawn egg | - |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Bad Feeling | `born_in_chaos_v1:bad_feeling` | Status effect registered by `born_in_chaos_v1`. |
| Barbed attack | `born_in_chaos_v1:barbedattack` | Status effect registered by `born_in_chaos_v1`. |
| Block Break | `born_in_chaos_v1:block_break` | Status effect registered by `born_in_chaos_v1`. |
| Bone Barrier | `born_in_chaos_v1:bone_barrier` | Status effect registered by `born_in_chaos_v1`. |
| Bone Chilling | `born_in_chaos_v1:bone_chilling` | Status effect registered by `born_in_chaos_v1`. |
| Bone Fracture | `born_in_chaos_v1:bone_fracture` | Status effect registered by `born_in_chaos_v1`. |
| Cursed Mark | `born_in_chaos_v1:cursed_mark` | Status effect registered by `born_in_chaos_v1`. |
| Curse of the Boat | `born_in_chaos_v1:curseofthe_boat` | Status effect registered by `born_in_chaos_v1`. |
| Dark Splash | `born_in_chaos_v1:dark_splash` | Status effect registered by `born_in_chaos_v1`. |
| Dark Ward | `born_in_chaos_v1:dark_ward` | Status effect registered by `born_in_chaos_v1`. |
| Detonation | `born_in_chaos_v1:detonation` | Status effect registered by `born_in_chaos_v1`. |
| Dog Truce | `born_in_chaos_v1:dogtruce` | Status effect registered by `born_in_chaos_v1`. |
| Experience Container | `born_in_chaos_v1:experience_container` | Status effect registered by `born_in_chaos_v1`. |
| Fish Breath | `born_in_chaos_v1:fish_breath` | Status effect registered by `born_in_chaos_v1`. |
| Rampage | `born_in_chaos_v1:furious_rampage` | Status effect registered by `born_in_chaos_v1`. |
| Gaze of Terror | `born_in_chaos_v1:gaze_of_terror` | Status effect registered by `born_in_chaos_v1`. |
| Ice Barrier | `born_in_chaos_v1:ice_barrier` | Status effect registered by `born_in_chaos_v1`. |
| Infernal Flame | `born_in_chaos_v1:infernal_flame` | Status effect registered by `born_in_chaos_v1`. |
| Infestation of Flies | `born_in_chaos_v1:infestationof_flies` | Status effect registered by `born_in_chaos_v1`. |
| Insect Protection | `born_in_chaos_v1:insect_protection` | Status effect registered by `born_in_chaos_v1`. |
| Intoxication | `born_in_chaos_v1:intoxication` | Status effect registered by `born_in_chaos_v1`. |
| jaw attack | `born_in_chaos_v1:jawattack` | Status effect registered by `born_in_chaos_v1`. |
| Lifesteal | `born_in_chaos_v1:lifesteal` | Status effect registered by `born_in_chaos_v1`. |
| Rampage | `born_in_chaos_v1:light_rampage` | Status effect registered by `born_in_chaos_v1`. |
| Living Bomb | `born_in_chaos_v1:living_bomb` | Status effect registered by `born_in_chaos_v1`. |
| Living Cocoon | `born_in_chaos_v1:living_cocoon` | Status effect registered by `born_in_chaos_v1`. |
| Living Cocoon | `born_in_chaos_v1:living_cocoon_player_side` | Status effect registered by `born_in_chaos_v1`. |
| Lost Items | `born_in_chaos_v1:lost_items` | Status effect registered by `born_in_chaos_v1`. |
| Magic Depletion | `born_in_chaos_v1:magic_depletion` | Status effect registered by `born_in_chaos_v1`. |
| Rampage | `born_in_chaos_v1:medium_rampage` | Status effect registered by `born_in_chaos_v1`. |
| Minion Summon | `born_in_chaos_v1:minion_summon` | Status effect registered by `born_in_chaos_v1`. |
| Myiasis | `born_in_chaos_v1:myiasis` | Status effect registered by `born_in_chaos_v1`. |
| Obsession | `born_in_chaos_v1:obsession` | Status effect registered by `born_in_chaos_v1`. |
| Overly Heavy Weapon | `born_in_chaos_v1:overly_heavy_weapon` | Status effect registered by `born_in_chaos_v1`. |
| Predator's Desire | `born_in_chaos_v1:predators_desire` | Status effect registered by `born_in_chaos_v1`. |
| Rabbit Agility | `born_in_chaos_v1:rabbit_agility` | Status effect registered by `born_in_chaos_v1`. |
| Rampage | `born_in_chaos_v1:rampant_rampage` | Status effect registered by `born_in_chaos_v1`. |
| Rotten Stink | `born_in_chaos_v1:rotten_smell` | Status effect registered by `born_in_chaos_v1`. |
| Sacrifice | `born_in_chaos_v1:sacrifice` | Status effect registered by `born_in_chaos_v1`. |
| Snow Storm | `born_in_chaos_v1:snow_storm` | Status effect registered by `born_in_chaos_v1`. |
| Soul Stratification | `born_in_chaos_v1:soul_stratification` | Status effect registered by `born_in_chaos_v1`. |
| Stimulating Surge | `born_in_chaos_v1:stimulatingsurge` | Status effect registered by `born_in_chaos_v1`. |
| Stimulation | `born_in_chaos_v1:stimulation` | Status effect registered by `born_in_chaos_v1`. |
| Stone Persistence | `born_in_chaos_v1:stone_persistence` | Status effect registered by `born_in_chaos_v1`. |
| Stranglehold | `born_in_chaos_v1:stranglehold` | Status effect registered by `born_in_chaos_v1`. |
| Rampage | `born_in_chaos_v1:strong_rampage` | Status effect registered by `born_in_chaos_v1`. |
| Stun | `born_in_chaos_v1:stun` | Status effect registered by `born_in_chaos_v1`. |
| Stunning Strike | `born_in_chaos_v1:stunning_strike` | Status effect registered by `born_in_chaos_v1`. |
| Sweet Madness | `born_in_chaos_v1:sweet_madness` | Status effect registered by `born_in_chaos_v1`. |
| Terrifying Presence | `born_in_chaos_v1:terrifying_presence` | Status effect registered by `born_in_chaos_v1`. |
| Undead Summonundead | `born_in_chaos_v1:undead_summonun` | Status effect registered by `born_in_chaos_v1`. |
| Unity With Darkness | `born_in_chaos_v1:unity_with_darkness` | Status effect registered by `born_in_chaos_v1`. |
| Vampiric Touch | `born_in_chaos_v1:vampiric_touch` | Status effect registered by `born_in_chaos_v1`. |
| Wither Resistance | `born_in_chaos_v1:wither_resistance` | Status effect registered by `born_in_chaos_v1`. |

## Integrations

- **Companion mods:** [born-in-chaos-jade-compat](born-in-chaos-jade-compat.md) masks infected diamond ore as diamond ore in Jade; [loot-integrations-born-in-chaos](loot-integrations-born-in-chaos.md) injects modded loot into Born in Chaos chests; [cataclysm-of-chaos](cataclysm-of-chaos.md) and [eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos](eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.md) bridge gear, eyes, and boss drops with [lendercataclysm](lendercataclysm.md) and [mowzies-mobs](mowzies-mobs.md).
- **In Control!:** `pack/config/incontrol/spawn.json` throttles spawns within `800` blocks (`0.5×`) and denies Overworld hostiles within `96` blocks of spawn.
- **Apotheosis:** `lead-leylines-load-fixes` overrides `born_in_chaos_v1:pumpkinhandgun` to `apotheosis:bow`.
- **Gateways to Eternity:** `convergence_breach.json` spawns `bonescaller` and `dark_vortex` in wave 2.
- **Cristel Lib:** Generates `structure_toggle_config.json5` and `structure_placement_config.json5` for all 31 structures.

## Needs a runtime test

- Confirm whether any of the 41 `neoforge:any` biome modifiers allow unexpected spawns in modded dimensions (e.g. `ae2:spatial_storage`) when MCreator spawn procedures run on a live server.
- Check whether `born_in_chaos_v1` weapons/armor should be added to `pack/kubejs/server_scripts/armageddon_gear_tags.js`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/born-in-chaos/main/net/mcreator/borninchaosv/`: `init/BornInChaosV1ModGameRules.java`, `init/BornInChaosV1ModBrewingRecipes.java`, `recipe/brewing/*.java`, `entity/SiameseSkeletonsleftEntity.java`, `entity/SiameseSkeletonsrightEntity.java`, `procedures/{KrampusSpawnPro,SerPumpkinheadSpavn,TransmutingElixirPriShchielchkiePKMPoBloku,LordPumpkinheadsLampclic,NightmareStalkerNaturalnoieUsloviiePoiavlieniiaSushchnosti,LifestealerSpawnPro,MissionarySpawnPro,ChillingHorrorEventDrop,INSEST,DeepslateDiamondOreInsest}Procedure.java`.
- Jar inspection: `born_in_chaos_[Neoforge]_1.21.1_1.7.6.jar` (biome modifiers, legacy plural tag dirs, `data/minecraft/loot_table/chests/*`).
- Runtime data: `.cache/mod-reference/runtime/{recipes,loot,structures,structure_sets}.json` and `docs/mods/reference/data/born-in-chaos.tsv`.
- Pack files: `pack/config/incontrol/spawn.json`, `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json`, `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/convergence_breach.json`, `.cache/mod-reference/server-config/cristellib/born_in_chaos_v1/*.json5`, `docs/mods/known-client-asset-issues.md:29`.
