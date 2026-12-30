+++
path = "mods/sea-life.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Sea Life

Sea Life (`sealife`, `SeaLife-v21.1.0-mc1.21.1-NeoForge.jar`, `both` sides, MIT License, authors `Joshiejack, Fuzs`) expands oceans and rivers with 32 fish species, buckets, food, and underwater fishing machinery (`106` unique data IDs across `138` TSV rows, `111` data files, `258` asset files, `149` lang keys, `58` decompiled source files).

## In this pack

- **Build:** `SeaLife-v21.1.0-mc1.21.1-NeoForge.jar` (`sha1:5c3dda0e5706bf6720427697bd0e6f9169908682`, CurseForge `1370259` / file `8122228`, `side = "both"`, `pack/mods/sea-life.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "sealife"`, `version = "21.1.0"`, `pack_format = 48` (`supported_formats = [0, 2147483647]`), `4`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Declares `minecraft` (`[1.21.1,1.21.2)`), `neoforge` (`[21.1.21,)`), and `puzzleslib` (`[21.1.44,)`) with both `mandatory = true` and `type = "REQUIRED"`.
- **Mixins:** Declares `sealife.common.mixins.json` and `sealife.neoforge.mixins.json`; both are empty (`0` entries).
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `config/sealife-server.toml`: `fish_trap_breaking_chance = 0.25` (25% chance for a fish trap to break permanently when emptied).
  - `config/sealife-common.toml`: per-species `weight`, `min_count`, and `max_count` spawn parameters across all 32 fish species.

## Creatures and NPCs

### Fish species (32)

| Name | ID | Notes |
|---|---|---|
| Anchovy | `sealife:anchovy` | water_ambient, health 3; Obtain: spawns in 4 biomes: minecraft:cold_ocean, minecraft:deep_ocean, minecraft:frozen_ocean (+1); Used in: loot sealife:entities/anchovy |
| Angelfish | `sealife:angelfish` | water_ambient, health 3; Obtain: spawns in 31 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:bayou (+28); Used in: loot sealife:entities/angelfish |
| Anglerfish | `sealife:anglerfish` | water_ambient, health 4; Obtain: spawns in 1 biomes: minecraft:deep_ocean; Used in: loot sealife:entities/anglerfish |
| Bass | `sealife:bass` | water_ambient, health 2; Obtain: spawns in 99 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+96); Used in: loot sealife:entities/bass |
| Blue Tang | `sealife:blue_tang` | water_ambient, health 3; Obtain: spawns in 3 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_ocean; Used in: loot sealife:entities/blue_tang |
| Bowfin | `sealife:bowfin` | water_ambient, health 4; Obtain: spawns in 16 biomes: ars_elemental:cascading_forest, biomeswevegone:bayou, biomeswevegone:cypress_swamplands (+13); Used in: loot sealife:entities/bowfin |
| Butterflyfish | `sealife:butterflyfish` | water_ambient, health 3; Obtain: spawns in 3 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_ocean; Used in: loot sealife:entities/butterflyfish |
| Carp | `sealife:carp` | water_ambient, health 2; Obtain: spawns in 98 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+95); Used in: loot sealife:entities/carp |
| Catfish | `sealife:catfish` | water_ambient, health 4; Obtain: spawns in 16 biomes: ars_elemental:cascading_forest, biomeswevegone:bayou, biomeswevegone:cypress_swamplands (+13); Used in: loot sealife:entities/catfish |
| Chub | `sealife:chub` | water_ambient, health 3; Obtain: spawns in 59 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+56); Used in: loot sealife:entities/chub |
| Damselfish | `sealife:damselfish` | water_ambient, health 3; Obtain: spawns in 3 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_ocean; Used in: loot sealife:entities/damselfish |
| Electric Ray | `sealife:electric_ray` | water_ambient, health 6; Obtain: spawns in 5 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean, minecraft:lukewarm_ocean (+2); Used in: loot sealife:entities/electric_ray |
| Goldfish | `sealife:goldfish` | water_ambient, health 3; Obtain: spawns in 85 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+82); Used in: loot sealife:entities/goldfish |
| Koi | `sealife:koi` | water_ambient, health 2; Obtain: spawns in 86 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+83); Used in: loot sealife:entities/koi |
| Lamprey | `sealife:lamprey` | water_ambient, health 3; Obtain: spawns in 4 biomes: minecraft:cold_ocean, minecraft:deep_ocean, minecraft:ocean (+1); Used in: loot sealife:entities/lamprey |
| Lungfish | `sealife:lungfish` | water_ambient, health 4; Obtain: spawns in 31 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:bayou (+28); Used in: loot sealife:entities/lungfish |
| Manta Ray | `sealife:manta_ray` | water_creature, health 8; Obtain: spawns in 5 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean, minecraft:lukewarm_ocean (+2); Used in: loot sealife:entities/manta_ray |
| Minnow | `sealife:minnow` | water_ambient, health 3; Obtain: spawns in 85 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+82); Used in: loot sealife:entities/minnow |
| Neon Tetra | `sealife:neon_tetra` | water_ambient, health 3; Obtain: spawns in 31 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:bayou (+28); Used in: loot sealife:entities/neon_tetra |
| Northern Pike | `sealife:northern_pike` | water_ambient, health 3; Obtain: spawns in 28 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:frozen_river (+25); Used in: loot sealife:entities/northern_pike |
| Perch | `sealife:perch` | water_ambient, health 2; Obtain: spawns in 85 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+82); Used in: loot sealife:entities/perch |
| Pickerel | `sealife:pickerel` | water_ambient, health 3; Obtain: spawns in 73 biomes: ars_elemental:blazing_forest, ars_elemental:cascading_forest, ars_elemental:flashing_forest (+70); Used in: loot sealife:entities/pickerel |
| Piranha | `sealife:piranha` | monster, health 6, damage 4; Obtain: spawns in 31 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:bayou (+28); Used in: loot sealife:entities/piranha |
| Pupfish | `sealife:pupfish` | water_ambient, health 3; Obtain: spawns in 4 biomes: minecraft:desert, minecraft:river, minecraft:savanna (+1); Used in: loot sealife:entities/pupfish |
| Sardine | `sealife:sardine` | water_ambient, health 3; Obtain: spawns in 3 biomes: minecraft:cold_ocean, minecraft:deep_ocean, minecraft:ocean; Used in: loot sealife:entities/sardine |
| Siamese Fighting Fish | `sealife:siamese_fighting_fish` | water_ambient, health 3; Obtain: spawns in 31 biomes: ars_elemental:cascading_forest, ars_elemental:flourishing_forest, biomeswevegone:bayou (+28); Used in: loot sealife:entities/siamese_fighting_fish |
| Silver-Stripe Blaasop | `sealife:silver_stripe_blaasop` | water_ambient, health 3; Obtain: spawns in 2 biomes: minecraft:cold_ocean, minecraft:frozen_ocean; Used in: loot sealife:entities/silver_stripe_blaasop |
| Stingray | `sealife:stingray` | water_ambient, health 6; Obtain: spawns in 5 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean, minecraft:lukewarm_ocean (+2); Used in: loot sealife:entities/stingray |
| Trout | `sealife:trout` | water_ambient, health 3; Obtain: spawns in 31 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:frozen_river (+28); Used in: loot sealife:entities/trout |
| Tuna | `sealife:tuna` | water_ambient, health 4; Obtain: spawns in 5 biomes: minecraft:deep_lukewarm_ocean, minecraft:deep_ocean, minecraft:lukewarm_ocean (+2); Used in: loot sealife:entities/tuna |
| Walleye | `sealife:walleye` | water_ambient, health 3; Obtain: spawns in 26 biomes: biomeswevegone:frosted_taiga, biomeswevegone:maple_taiga, minecraft:meadow (+23); Used in: loot sealife:entities/walleye |
| Whitemargin Stargazer | `sealife:whitemargin_stargazer` | water_ambient, health 2; Obtain: spawns in 3 biomes: minecraft:deep_lukewarm_ocean, minecraft:lukewarm_ocean, minecraft:warm_ocean; Used in: loot sealife:entities/whitemargin_stargazer |

## Food and farming

### Fish items, buckets, traps, and machinery (106)

| Name | ID | Notes |
|---|---|---|
| Anchovy | `sealife:anchovy` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Anchovy | `sealife:anchovy_bucket` | Registered in pack data. |
| Anchovy Spawn Egg | `sealife:anchovy_spawn_egg` | Registered in pack data. |
| Angelfish | `sealife:angelfish` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Angelfish | `sealife:angelfish_bucket` | Registered in pack data. |
| Angelfish Spawn Egg | `sealife:angelfish_spawn_egg` | Registered in pack data. |
| Anglerfish | `sealife:anglerfish` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Anglerfish | `sealife:anglerfish_bucket` | Registered in pack data. |
| Anglerfish Spawn Egg | `sealife:anglerfish_spawn_egg` | Registered in pack data. |
| Bass | `sealife:bass` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Bass | `sealife:bass_bucket` | Registered in pack data. |
| Bass Spawn Egg | `sealife:bass_spawn_egg` | Registered in pack data. |
| Blue Tang | `sealife:blue_tang` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Blue Tang | `sealife:blue_tang_bucket` | Registered in pack data. |
| Blue Tang Spawn Egg | `sealife:blue_tang_spawn_egg` | Registered in pack data. |
| Bowfin | `sealife:bowfin` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Bowfin | `sealife:bowfin_bucket` | Registered in pack data. |
| Bowfin Spawn Egg | `sealife:bowfin_spawn_egg` | Registered in pack data. |
| Butterflyfish | `sealife:butterflyfish` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Butterflyfish | `sealife:butterflyfish_bucket` | Registered in pack data. |
| Butterflyfish Spawn Egg | `sealife:butterflyfish_spawn_egg` | Registered in pack data. |
| Carp | `sealife:carp` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Carp | `sealife:carp_bucket` | Registered in pack data. |
| Carp Spawn Egg | `sealife:carp_spawn_egg` | Registered in pack data. |
| Catfish | `sealife:catfish` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Catfish | `sealife:catfish_bucket` | Registered in pack data. |
| Catfish Spawn Egg | `sealife:catfish_spawn_egg` | Registered in pack data. |
| Chub | `sealife:chub` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Chub | `sealife:chub_bucket` | Registered in pack data. |
| Chub Spawn Egg | `sealife:chub_spawn_egg` | Registered in pack data. |
| Damselfish | `sealife:damselfish` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Damselfish | `sealife:damselfish_bucket` | Registered in pack data. |
| Damselfish Spawn Egg | `sealife:damselfish_spawn_egg` | Registered in pack data. |
| Electric Ray | `sealife:electric_ray` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Electric Ray | `sealife:electric_ray_bucket` | Registered in pack data. |
| Electric Ray Spawn Egg | `sealife:electric_ray_spawn_egg` | Registered in pack data. |
| Empty Can | `sealife:empty_can` | Obtain: loot minecraft:gameplay/fishing/junk; Used in: 1: sealife:iron_nugget |
| Fish Bones | `sealife:fish_bones` | Obtain: loot minecraft:gameplay/fishing/junk; Used in: 1: sealife:bone_meal |
| Fish Fingers | `sealife:fish_fingers` | nutrition 11, saturation 22; Obtain: recipe crafting_shapeless×1 [sealife:fish_fingers]; Used in: 2: ars_unification:crush/oritech/pulverizer/biobasic, not_enough_glyphs:glyph_feed |
| Fish Fossil | `sealife:fish_fossil` | Obtain: loot minecraft:gameplay/fishing/treasure; Used in: 1: sealife:coal |
| Fish Stew | `sealife:fish_stew` | nutrition 7, saturation 8.4; Obtain: recipe crafting_shapeless×1 [sealife:fish_stew]; Used in: 2: ars_unification:crush/oritech/pulverizer/biobasic, not_enough_glyphs:glyph_feed |
| Fish Trap | `sealife:fish_trap` | Obtain: recipe crafting_shaped×1 [sealife:fish_trap]; mined sealife:fish_trap |
| Goldfish | `sealife:goldfish` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Goldfish | `sealife:goldfish_bucket` | Registered in pack data. |
| Goldfish Spawn Egg | `sealife:goldfish_spawn_egg` | Registered in pack data. |
| Hatchery | `sealife:hatchery` | Obtain: recipe crafting_shaped×1 [sealife:hatchery]; mined sealife:hatchery |
| Koi | `sealife:koi` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Koi | `sealife:koi_bucket` | Registered in pack data. |
| Koi Spawn Egg | `sealife:koi_spawn_egg` | Registered in pack data. |
| Lamprey | `sealife:lamprey` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Lamprey | `sealife:lamprey_bucket` | Registered in pack data. |
| Lamprey Spawn Egg | `sealife:lamprey_spawn_egg` | Registered in pack data. |
| Lungfish | `sealife:lungfish` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Lungfish | `sealife:lungfish_bucket` | Registered in pack data. |
| Lungfish Spawn Egg | `sealife:lungfish_spawn_egg` | Registered in pack data. |
| Manta Ray | `sealife:manta_ray` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Manta Ray | `sealife:manta_ray_bucket` | Registered in pack data. |
| Manta Ray Spawn Egg | `sealife:manta_ray_spawn_egg` | Registered in pack data. |
| Minnow | `sealife:minnow` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Minnow | `sealife:minnow_bucket` | Registered in pack data. |
| Minnow Spawn Egg | `sealife:minnow_spawn_egg` | Registered in pack data. |
| Neon Tetra | `sealife:neon_tetra` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Neon Tetra | `sealife:neon_tetra_bucket` | Registered in pack data. |
| Neon Tetra Spawn Egg | `sealife:neon_tetra_spawn_egg` | Registered in pack data. |
| Northern Pike | `sealife:northern_pike` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Northern Pike | `sealife:northern_pike_bucket` | Registered in pack data. |
| Northern Pike Spawn Egg | `sealife:northern_pike_spawn_egg` | Registered in pack data. |
| Old Boot | `sealife:old_boot` | Obtain: loot minecraft:gameplay/fishing/junk; Used in: 1: sealife:leather |
| Perch | `sealife:perch` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Perch | `sealife:perch_bucket` | Registered in pack data. |
| Perch Spawn Egg | `sealife:perch_spawn_egg` | Registered in pack data. |
| Pickerel | `sealife:pickerel` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Pickerel | `sealife:pickerel_bucket` | Registered in pack data. |
| Pickerel Spawn Egg | `sealife:pickerel_spawn_egg` | Registered in pack data. |
| Piranha | `sealife:piranha` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Piranha | `sealife:piranha_bucket` | Registered in pack data. |
| Piranha Spawn Egg | `sealife:piranha_spawn_egg` | Registered in pack data. |
| Pirate Treasure | `sealife:pirate_treasure` | Obtain: loot minecraft:gameplay/fishing/treasure |
| Pupfish | `sealife:pupfish` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Pupfish | `sealife:pupfish_bucket` | Registered in pack data. |
| Pupfish Spawn Egg | `sealife:pupfish_spawn_egg` | Registered in pack data. |
| Sardine | `sealife:sardine` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Sardine | `sealife:sardine_bucket` | Registered in pack data. |
| Sardine Spawn Egg | `sealife:sardine_spawn_egg` | Registered in pack data. |
| Sashimi | `sealife:sashimi` | nutrition 5, saturation 5; Obtain: recipe crafting_shapeless×1 [sealife:sashimi]; Used in: 2: ars_unification:crush/oritech/pulverizer/biobasic, not_enough_glyphs:glyph_feed |
| Siamese Fighting Fish | `sealife:siamese_fighting_fish` | nutrition 1, saturation 0.2; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Siamese Fighting Fish | `sealife:siamese_fighting_fish_bucket` | Registered in pack data. |
| Siamese Fighting Fish Spawn Egg | `sealife:siamese_fighting_fish_spawn_egg` | Registered in pack data. |
| Silver-Stripe Blaasop | `sealife:silver_stripe_blaasop` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Silver-Stripe Blaasop | `sealife:silver_stripe_blaasop_bucket` | Registered in pack data. |
| Silver-Stripe Blaasop Spawn Egg | `sealife:silver_stripe_blaasop_spawn_egg` | Registered in pack data. |
| Stingray | `sealife:stingray` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Stingray | `sealife:stingray_bucket` | Registered in pack data. |
| Stingray Spawn Egg | `sealife:stingray_spawn_egg` | Registered in pack data. |
| Trout | `sealife:trout` | nutrition 2, saturation 0.4; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Trout | `sealife:trout_bucket` | Registered in pack data. |
| Trout Spawn Egg | `sealife:trout_spawn_egg` | Registered in pack data. |
| Tuna | `sealife:tuna` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Tuna | `sealife:tuna_bucket` | Registered in pack data. |
| Tuna Spawn Egg | `sealife:tuna_spawn_egg` | Registered in pack data. |
| Walleye | `sealife:walleye` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Walleye | `sealife:walleye_bucket` | Registered in pack data. |
| Walleye Spawn Egg | `sealife:walleye_spawn_egg` | Registered in pack data. |
| Whitemargin Stargazer | `sealife:whitemargin_stargazer` | nutrition 3, saturation 0.6; Obtain: loot dungeons_arise:chests/illager_corsair/illager_corsair_supply, dungeons_arise:chests/illager_galley/illager_galley_supply, dungeons_arise:chests/monastery/monastery_barrels (+7); Used in: 11: ars_unification:crush/oritech/pulverizer/biobasic, farmers_spell:alchemist_cooking/glutton_hotchpotch (+9) |
| Bucket of Whitemargin Stargazer | `sealife:whitemargin_stargazer_bucket` | Registered in pack data. |
| Whitemargin Stargazer Spawn Egg | `sealife:whitemargin_stargazer_spawn_egg` | Registered in pack data. |

## Technical behaviour

- Adds freshwater and ocean fish species with configurable spawn weights/pack sizes (`sealife-common.toml`) plus fish traps (`25%` break chance on harvest in `sealife-server.toml`).

## Integrations

- **Required:** [Puzzles Lib](puzzles-lib.md) (`[21.1.44,)`).

## Evidence

- `pack/mods/sea-life.pw.toml` (`SeaLife-v21.1.0-mc1.21.1-NeoForge.jar`, sha1 `5c3dda0e5706bf6720427697bd0e6f9169908682`, CurseForge `1370259` / `8122228`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `sealife.common.mixins.json`, and `sealife.neoforge.mixins.json`.
- Runtime `.cache/mod-reference/server-config/sealife-server.toml` and `sealife-common.toml`.
- `docs/mods/reference/data/sea-life.tsv` (`138` rows covering `106` data IDs).
