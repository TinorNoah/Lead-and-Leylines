+++
path = "mods/critters-and-companions.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# critters-and-companions

Critters and Companions (`crittersandcompanions`, `crittersandcompanions-neoforge-1.21.1-2.7.1.jar`, `both` sides) adds 16 overworld wildlife/pet creatures, 2 helper entities (`grappling_hook`, `mud_ball`), 39 items/blocks (including 16 spawn eggs, 3 buckets, 2 slime bottles, dragonfly armor tiers, pearl necklace Curios, acorn hat, grappling hook, silk lead), and a Resistance brewing recipe from `snail_slime_bottle`.

Required dependencies: `architectury`, `geckolib`, `yet_another_config_lib_v3`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `crittersandcompanions` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **No Armageddon locks:** None of its gear (`acorn_hat`, `pearl_necklace_*`, `*_dragonfly_armor`) is gated in `armageddon_gear_tags.js`.
- **Default config (`.cache/mod-reference/server-config/crittersandcompanions-common.json5`):** `configVersion = 2`, `prevent_monster_spawns_in_lush_caves = false`, `necklace = { swim_speed: 0.2, drowned_range_debuff: 0.1, guardian_range_debuff: 0.1 }`, `grapplingHook = { launch_speed: 1.0, max_speed: 2.0, max_distance: 32.0, enable_durability: true }`. Biome spawn weights use `#c:is_*` tags plus explicit ocean IDs.

### Problems found

- **4 global loot modifiers alter vanilla drops:**
  - `replace_drowned_flesh.json`: **50% chance to replace** `minecraft:entities/drowned` drops with `clam`.
  - `inject_fishing.json`: **15% chance to replace** `minecraft:gameplay/fishing` loot with `koi_fish` or `clam`.
  - `inject_oak_leaves_acorn.json`: Adds `acorn` (`5%`–`10%` with Fortune) to `minecraft:blocks/oak_leaves`.
  - `inject_clams.json`: Adds `clam` to shipwreck/underwater ruin chests.
- **23 common + 4 client mixins:** Hooks `NaturalSpawner`, `ChestBlock`, `AbstractIllager`, `Drowned`, `Endermite`, `Frog`, `LivingEntity`, `Mob`, `NearestAttackableTargetGoal`, `NeutralMobs`, `Player`, `Silverfish`, `Zombie`, `ZombifiedPiglin`, plus 6 `behaviour.*` mixins and 4 client mixins.
- **8 non-egg items show empty `obtain` in TSV:** All are obtained via global loot modifiers, entity interactions, or bucketing (see below).

## Technical behaviour

- **Key mixins (`crittersandcompanions.mixins.json`):**
  - `DrownedMixin`: 5% chance for spawning Drowned (with empty offhand) to hold a guaranteed-drop `clam`.
  - `NearestAttackableTargetGoalMixin`: Applies `pearl_necklace_{1,2,3}` detection-range reduction against Drowned and Guardians (`10%`/level default).
  - `NaturalSpawnerMixin`: Supports `prevent_monster_spawns_in_lush_caves` (default `false`).
  - `AbstractIllagerMixin`: Illagers flee from `StickBugEntity`.
  - `FrogMixin`: Allows vanilla Frogs to eat `DragonflyEntity`.
  - `ChestBlockMixin`: Extends `isCatSittingOnChest` to mod tamable animals.
  - `PlayerMixin`: Stores `GrapplingHookEntity` and bubble state.
- **Code-only obtain paths & brewing:**
  - `pearl`: 25% drop when an `OtterEntity` opens a `clam` (`OtterEntity.java:285-287`).
  - `sea_bunny_slime_bottle` / `snail_slime_bottle`: Bottling `SeaBunnyEntity` (`SeaBunnyEntity.java:202-206`) or ready `SnailEntity` (`SnailEntity.java:128-132`).
  - `CACPotions.java:34`: Brews Awkward Potion + `snail_slime_bottle` → Resistance (with Glowstone/Redstone variants).
  - Curios: Assigns the `necklace` slot to `minecraft:player` for `pearl_necklace_{1,2,3}`.

## Creatures and NPCs

| Group | IDs | Stats & Spawn |
| --- | --- | --- |
| Aquatic | `crittersandcompanions:{dumbo_octopus,koi_fish,otter,sea_bunny}` | `dumbo_octopus` (14 HP, ocean), `sea_bunny` (8 HP, ocean), `koi_fish` (8 HP, river), `otter` (16 HP, 3 dmg, river). |
| Land mammals & bird | `crittersandcompanions:{ferret,red_panda,shima_enaga}` | `ferret` (16 HP, 3 dmg, 83 biomes), `red_panda` (18 HP, jungle, 16 biomes), `shima_enaga` (10 HP, snowy, 34 biomes). |
| Insects & ambient | `crittersandcompanions:{dragonfly,jumping_spider,ladybug,leaf_insect,roly_poly,snail,stag_beetle,stick_bug,weevil}` | `dragonfly` (4 HP, 2 dmg), `jumping_spider` (14 HP, 8 dmg), `stag_beetle` (10 HP, 4 dmg), `ladybug`/`weevil` (8 HP), `leaf_insect`/`stick_bug` (6 HP), `roly_poly`/`snail` (16 HP). |

Helper / projectile entities (`entity-other`): `crittersandcompanions:{grappling_hook,mud_ball}`.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Wearable & tools | `crittersandcompanions:{acorn_hat,grappling_hook,pearl_necklace_1,pearl_necklace_2,pearl_necklace_3,silk_lead}` | `acorn_hat`: 55 dur, +1 armor, +4 max HP, +4 poise. `pearl_necklace_*`: Curios `necklace` slot (swim speed + Drowned/Guardian range debuff). `grappling_hook`: 256 dur, 32-block max distance. |
| Dragonfly armor | `crittersandcompanions:{iron,gold,diamond,netherite}_dragonfly_armor` | Body armor for tameable dragonflies (5 / 6 / 8 / 16 armor). |
| Drops, blocks & bottles | `crittersandcompanions:{acorn,clam,dragonfly_wing,koi_fish,pearl,sea_bunny_slime_block,sea_bunny_slime_bottle,silk,silk_cocoon,snail_slime_bottle}` | `acorn` (oak leaves GLM), `clam` (chests/fishing/Drowned GLM + 5% offhand), `pearl` (Otter opening `clam`), slime bottles (Sea Bunny / Snail). |
| Mob buckets | `crittersandcompanions:{dumbo_octopus_bucket,koi_fish_bucket,sea_bunny_bucket}` | Bucketed aquatic mobs. |
| Spawn eggs | `crittersandcompanions:*_spawn_egg` | 16 creative spawn eggs matching the 16 creatures above. |

## Integrations

- **Dependencies:** `architectury`, `geckolib`, `yet_another_config_lib_v3`.
- **Curios:** `pearl_necklace_{1,2,3}` in `necklace` slot.
- **Loot cross-links:** `koi_fish` also appears in Dungeons Arise ship supply chests (+6).

## Needs a runtime test

- Check whether `replace_drowned_flesh.json` (50% replace on Drowned) or `inject_fishing.json` (15% replace) interfere with expected Drowned/fishing drops in this pack.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/critters-and-companions/main/io/github/bonsaistudi0s/crittersandcompanions/common/`: `mixin/{AbstractIllagerMixin,ChestBlockMixin,DrownedMixin,FrogMixin,NaturalSpawnerMixin,NearestAttackableTargetGoalMixin,PlayerMixin}.java`, `entity/{OtterEntity,SeaBunnyEntity,SnailEntity}.java`, `registry/CACPotions.java`.
- Jar data: `crittersandcompanions-neoforge-1.21.1-2.7.1.jar` (`data/crittersandcompanions/loot_modifiers/*.json`, `data/crittersandcompanions/curios/**`, `data/curios/tags/item/necklace.json`).
- Config: `.cache/mod-reference/server-config/crittersandcompanions-common.json5`.
- Runtime data: `docs/mods/reference/data/critters-and-companions.tsv`.
