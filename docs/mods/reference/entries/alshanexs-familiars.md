+++
path = "mods/alshanexs-familiars.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# alshanexs-familiars

Alshanex's Familiars (`alshanex_familiars`, `alshanex_familiars-1.21.1_v5.1.jar`, `both` sides) adds Iron's Spells & Spellbooks tameable familiars: 4 structures, 17 entities (12 familiars + 5 helper/mob entities), 8 projectile/FX entities, 3 blocks, 1 effect (`end_mayhem`), 7 spells, and 71 items (shards, trinkets, Familiologist armor, essences, ritual/sculpture stations, and guides).

Required dependencies: `familiarslib` (`[1.0.0,)`), `irons_spellbooks` (`[1.21.1-3.14.0,)`). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **Pack config (`pack/config/alshanex_familiars-server.toml`):** Sets `giveGuideOnFirstJoin = false` (suppressing first-join `familiar_guide` grants; omits `stunTimePerFamiliar`, keeping default `5`).
- **Akashic Tome quest delivery:** `pack/config/ftbquests/quests/chapters/getting_started.snbt:48-51,487-490` includes `alshanex_familiars:familiar_guide` in the starter Akashic Tome (`akashictome:defined_mod = "alshanex_familiars"`).
- **AttributeFix defaults (`.cache/mod-reference/server-config/attributefix/additional_attributes/innate_spell/alshanex_familiars/*.json`):** `modify_range = false` (min `0.0`, max `100.0`) on all 7 spells.
- **No Armageddon locks:** `familiar_idol` and `familiar_{boots,chestplate,helmet,leggings}` are not gated in `armageddon_gear_tags.js`.

### Problems found

- **17 global loot modifiers (11 chest + 6 entity):** Injects trinkets into 11 chest pools (Ancient City, Blacksmith, End City, Evoker Fort, Ice Den, Icebreaker, Jungle, Mansion, Mountain Tower, Priest House, Pyromancer Tower), adds `magic_power_tier_1` (50% + Looting) to 8 Iron's Spells casters (`additional_power_essence.json`), `dragon_warrior_trinket` to Ender Dragon, `spider_fang`, `strange_mushroom` (100% bogged shearing + mooshroom), and `crystal_berry` (10% sniffer digging).
- **25 items show empty `obtain` in TSV:** Includes 9 ritual-crafted `*_shard` items (whose custom `alshanex_familiars:ritual_recipe` recipes aren't indexed as standard crafting), 3 shards without jar recipes (`cleric_shard`, `illusionist_shard`, `plague_shard`), `pet_soul` (used in 11 rituals), `memory_fragment` (placed in `end_laboratory`), `crystal_berry` (sniffer digging GLM), `familiar_guide` (Akashic Tome), plus creative/internal/statue items (`familiar_tome`, `familiar_sculpture`, `pet_*_statue_model`, `life_gem`, `ritual_core`, `rusty_helmet`).
- **Commented placeholder URLs in `neoforge.mods.toml`:** Leaves commented-out `example.invalid` issue/update/display URLs.
- **`origin_island` shows `spacing ?/?` in TSV:** Uses `minecraft:concentric_rings` (`count: 128, distance: 35, spread: 5`), not `random_spread`.

## Technical behaviour

- **6 common mixins (`alshanex_familiars.mixins.json`):**
  - `CleanseSpellMixin`: Casting Iron's Spells' `CleanseSpell` transforms `NecromancerPetEntity` into `ClericPetEntity`.
  - `FrozenLivingEntityMixin`: Modifies `LivingEntity.getDimensions` for `FrozenEntity` statues.
  - `ScareCreeperMixin`, `ScareEndermanMixin`, `ScareVexMixin`, `ScareWitchMixin`: Add priority-0 `AvoidEntityGoal` so Creepers flee `MagePetEntity`, Endermen flee `ArchmagePetEntity`, and Vexes/Witches flee `SummonerPetEntity`.
- **Ritual & shrinking systems:** `RitualCorePedestal` runs 19 `alshanex_familiars:ritual_recipe` recipes (shards from `pet_soul`, tier 2/3 essences, `scroll_reroll_station`, `sculpture_station`, `truth_mirror`, `identity_vessel`, `familiar_egg`). `familiarslib:shrinking_recipe` produces armor plates, `broken_shield`, `magic_resist_tier_1`, and `tiny_totem`.
- **Memory Fragment locator (`MemoryFragment.java:38`):** Searches `#alshanex_familiars:memory_fragment_located` structures within 100 chunks.
- **Structure placements (jar vs runtime):** `end_laboratory` (`25/10` → `50/20`, 5-chunk exclusion from `end_cities`), `graveyard` (`20/5` → `40/10`, 5-chunk from `nether_complexes`), `hunter_campsite` (`40/10` → `80/20`, 7-chunk from `villages`), `origin_island` (`concentric_rings`, 7-chunk from `ocean_monuments`).

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| End Laboratory | `alshanex_familiars:end_laboratory` | `minecraft:jigsaw`, `surface_structures`, spacing `50/20` | Jar `25/10`; 14 End/BetterEnd biomes; places `archmage_pet` and `memory_fragment`. |
| Graveyard | `alshanex_familiars:graveyard` | `minecraft:jigsaw`, `underground_decoration`, spacing `40/10` | Jar `20/5`; `soul_sand_valley`; spawns `necromancer_pet`. |
| Hunter Campsite | `alshanex_familiars:hunter_campsite` | `minecraft:jigsaw`, `surface_structures`, spacing `80/20` | Jar `40/10`; 56 biomes; places `hunter_pet`. |
| Origin Island | `alshanex_familiars:origin_island` | `minecraft:jigsaw`, `top_layer_modification`, `concentric_rings` | `count 128`, `distance 35`, `spread 5`; 16 ocean biomes; spawns `soul_entity` + archaeology loot. |

## Creatures and NPCs

| Group | IDs | Stats & Spawn |
| --- | --- | --- |
| Familiars | `alshanex_familiars:{archmage_pet,cleric_pet,dragon_warrior_pet,druid_pet,frostling_pet,hunter_pet,illusionist_pet,mage_pet,necromancer_pet,plague_pet,scorcher_pet,summoner_pet}` | 20–50 HP, 3–5 dmg. `dragon_warrior_pet` (End/BetterEnd), `druid_pet` (124 biomes), `frostling_pet` (36 snowy), `hunter_pet` (136 biomes + campsite), `mage_pet` (34 biomes), `necromancer_pet` (graveyard), `scorcher_pet` (9 Nether biomes), `archmage_pet` (end_laboratory), `summoner_pet` (summoner_lab). `cleric_pet` via `CleanseSpellMixin`. |
| Helper & ambient entities | `alshanex_familiars:{decoy,frozen_entity,memory_fragment,soul_entity,summoned_shadow}` | `decoy` (50 HP), `frozen_entity` (1 HP), `memory_fragment` (`end_laboratory`), `soul_entity` (50 HP, `origin_island`), `summoned_shadow` (20 HP, 6 dmg, 2 armor). |
| Projectiles & FX (`entity-other`) | `alshanex_familiars:{chorus_flower_entity,dragon_circle,dragon_egg_entity,end_stone_entity,hiken,purpur_bricks_entity,purpur_pilar_entity,visual_portal}` | 8 spell/projectile helper entities. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Status effect | `alshanex_familiars:end_mayhem` | Spell status effect. |
| Iron's Spells | `alshanex_familiars:{end_mayhem,fire_fist,ice_age,ice_chamber,megido,summon_shadows,switcheroo}` | 7 registered `irons_spellbooks:spells` entries (`megido` = Electric Rain, `summon_shadows` = Call the Shadows). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Familiologist armor & weapons | `alshanex_familiars:{familiar_boots,familiar_chestplate,familiar_helmet,familiar_leggings,familiar_idol,familiar_spellbook}` | Armor grants +125 max mana/piece + Epic Fight stamina/poise. `familiar_idol`: +7 AD, +15% familiar dmg, +5% CDR/spell power (`origin_island`). |
| Curios & trinkets | `alshanex_familiars:{archmage_trinket,cleric_trinket,dragon_warrior_trinket,evasion_curio,forest_trinket,frostling_trinket,healing_curio,hunter_trinket,illusionist_trinket,invisibility_curio,mage_trinket,monocle,necromancer_trinket,plague_trinket,scorcher_trinket,statue_curio,summoner_trinket}` | 17 trinket/curio items sourced from chests, `origin_island` archaeology, Ender Dragon, or crafting. |
| Familiar shards | `alshanex_familiars:{archmage_shard,cleric_shard,dragon_warrior_shard,druid_shard,frostling_shard,hunter_shard,illusionist_shard,lightning_mage_shard,necromancer_shard,plague_shard,scorcher_shard,summoner_shard}` | 12 shards; 9 have `ritual_recipes/*_shard.json` from `pet_soul`, 3 (`cleric`, `illusionist`, `plague`) lack jar recipes. |
| Consumables, essences & plates | `alshanex_familiars:{armor_plate_tier_1,armor_plate_tier_2,armor_plate_tier_3,broken_shield,cracked_hourglass,crystal_berry,life_fruit_tier_1,life_fruit_tier_2,life_fruit_tier_3,life_gem,magic_power_tier_1,magic_power_tier_2,magic_power_tier_3,magic_resist_tier_1,magic_resist_tier_2,magic_resist_tier_3,memory_fragment,pandora_box,pet_soul,poison_vial,rusty_helmet,spider_fang,strange_mushroom,tiny_totem,truth_mirror}` | Shrinking recipes, Alchemist Cauldron brews, Ritual recipes, and entity/sniffer GLMs. |
| Stations, guides & statues | `alshanex_familiars:{familiar_guide,familiar_sculpture,familiar_tome,pet_archmage_statue_model,pet_beastmaster_statue_model,pet_cleric_statue_model,pet_druid_statue_model,ritual_automator,ritual_core,scroll_reroll_station,sculpture_station}` | `familiar_guide` is delivered via Akashic Tome in `getting_started.snbt`. |
| Blocks (`block`) | `alshanex_familiars:{ice_surface_block,sculpture,sculpture_filler}` | 3 block entries. |

## Integrations

- **Dependencies:** `familiarslib`, `irons_spellbooks`.
- **Pack quests:** `pack/config/ftbquests/quests/chapters/getting_started.snbt:48-51,487-490`.
- **Mod attributes:** `irons_spellbooks:max_mana`/`spell_power`/`cooldown_reduction`, `familiarslib:familiar_damage`, Epic Fight stamina/poise.

## Needs a runtime test

- Confirm how `cleric_shard`, `illusionist_shard`, and `plague_shard` are intended to be obtained (no jar ritual/loot recipe), and verify `CleanseSpellMixin` works on `NecromancerPetEntity` with the current Iron's Spells build.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/alshanexs-familiars/main/net/alshanex/alshanex_familiars/`: `mixin/*.java`, `item/MemoryFragment.java`, `block/RitualCorePedestal.java`.
- Jar metadata & data: `alshanex_familiars-1.21.1_v5.1.jar` (`META-INF/neoforge.mods.toml`, `data/alshanex_familiars/worldgen/structure_set/*.json`, `data/alshanex_familiars/loot_modifiers/**`, `data/alshanex_familiars/recipe/ritual_recipes/**`).
- Pack files: `pack/config/alshanex_familiars-server.toml`, `pack/config/ftbquests/quests/chapters/getting_started.snbt:48-51,487-490`.
- Configs: `.cache/mod-reference/server-config/alshanex_familiars-server.toml`, `attributefix/additional_attributes/innate_spell/alshanex_familiars/*.json`.
- Runtime data: `docs/mods/reference/data/alshanexs-familiars.tsv`.
