+++
path = "mods/mowzies-mobs.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-28
gaps = []
+++

# Mowzie's Mobs

Adds four bosses/miniboss-masters (Ferrous Wroughtnaut, Frostmaw, Umvuthi the Sunbird, and Tongbi the Sculptor), their four structures, biome creatures including the moon-shifting Elokosa and crystal-backed Grottol, six summoner masks, Sun's Blessing abilities, and geomancy gear. In this pack `mowziesmobs:wrought_axe` is a required progression item in Act I and Act II recipes and quests.

## In this pack

- Build `mowziesmobs-1.21.1-1.8.2.jar`, both sides, requires [GeckoLib](geckolib.md). Runtime config (`.cache/mod-reference/server-config/mowziesmobs-common.toml`) uses defaults: all four boss bars enabled, out-of-battle healing and respawn-health-reset enabled, `wrought_axe`, `wrought_helmet`, `sol_visage`, `ice_crystal`, and `earthrend_gauntlet` are **unbreakable** (`breakable = false`), `stealable_ice_crystal = true`, and `disappear_after_reward = true` for Tongbi.
- **Pack recipes** (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):
  - `lead_leylines:keystone_2_verdant` (Keystone II) requires `mowziesmobs:wrought_axe`.
  - `kubejs:fracture_seal_gold` requires `mowziesmobs:wrought_axe`.
- **Quests**: `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt` requires `mowziesmobs:wrought_axe`.
- **Eternal Hunts recipes**: [Eternal Hunts](eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.md) lets players smelt/blast `wrought_axe` and `wrought_helmet` into `eternal_hunts:heavy_ingot`, craft both back from `heavy_ingot`, and craft `wroughtnaut_summon`.
- **Structure spacing**: [Structurify](structurify.md) doubles spacing and separation across the pack, reflected in the runtime values below. [Mowzie's Cataclysm](mowzies-cataclysm.md) adds four reusable locator eyes pointing at these four structures.
- **Hardmode**: Mowzie's bosses are **not** exempt from [Armageddon](armageddon.md)'s Hardmode scaling after the Bringer of Doom's second form dies (2.5x health, 2x damage).
- **No villager trades**: neither `VillagerTradesEvent` nor `WandererTradesEvent` appears in the jar.
- **Creative / internal items**: `mowziesmobs:logo`, `mowziesmobs:mob_remover` (left-click deletes any Mowzie's Mobs entity), `mowziesmobs:grant_suns_blessing` (grants permanent `suns_blessing` in creative), `mowziesmobs:gong_part` (technical multiblock part), and 15 spawn eggs.

### Problems found

1. **No Mowzie's Mobs gear is in Armageddon's tier tags.** `pack/kubejs/server_scripts/armageddon_gear_tags.js` omits `mowziesmobs:wrought_axe` (unbreakable +9 dmg AoE axe), `wrought_helmet`, `sol_visage`, `ice_crystal`, `earthrend_gauntlet`, and `geomancer_*` armor, so players can use them before unlocking matching Armageddon tiers.
2. **Grottol spawns in 541 biomes including `ae2:spatial_storage`.** The biome modifier lets `mowziesmobs:grottol` appear in almost every modded biome, even non-natural dimensions such as Applied Energistics 2's spatial storage cell.
3. **`EffectMoonsCurse` is registered as `BENEFICIAL` with raw lang key.** `effect.mowziesmobs.moons_curse` has no English name; it is an internal night-form state flag applied to `EntityElokosa`.
4. **Dungeon eye trails are hidden.** [Mowzie's Cataclysm](mowzies-cataclysm.md) and [Cataclysm's Rise](cataclysms-rise.md) replace Cataclysm's `eye_of_dungeon` renderer, hiding the colored trails on Mowzie's locator eyes.

## Bosses, raids and events

| Boss | ID | Health / damage | Where | Fight, trade, and drops |
|---|---|---|---|---|
| Ferrous Wroughtnaut | `mowziesmobs:ferrous_wroughtnaut` | 40 / 30 | Placed in `wrought_chamber` | **Immune from the front** (`arc = 220°` rear window opens only when its axe gets stuck after an overhead slam). Drops `wrought_axe`, `wrought_helmet` |
| Frostmaw | `mowziesmobs:frostmaw` | 250 / 10 | Placed in `frostmaw_spawn` | Sleeps guarding an `ice_crystal` (can be stolen if `stealable_ice_crystal = true`). Freeze duration `50` ticks (2.5 s). Drops `ice_crystal` (if it still holds one) and `music_disc_petiole` |
| Umvuthi, the Sunbird | `mowziesmobs:umvuthi` | 150 / 2 | Placed in `umvuthana_grove` | Attacks players not wearing an Umvuthana mask. Wearing one lets you trade **7 `minecraft:gold_block`** (`trade_which_item`/`trade_how_many`) for `mowziesmobs:suns_blessing` (60 min). Summons healers on health loss. Drops `sol_visage`, feathers |
| Tongbi, the Sculptor | `mowziesmobs:sculptor` | 140 / 10 | Placed in `monastery` | Non-hostile until attacked. Give him **1 `mowziesmobs:bluff_rod`** to start his timed climbing pillar test; finishing drops `mowziesmobs:entities/sculptor_test` (`earthrend_gauntlet`), and he disappears (`disappear_after_reward = true`). Killing him drops `geomancer_*` armor and `sculptor_staff` |

## Creatures and NPCs

| Name | ID | Health / damage | Where / spawns | Notes and drops |
|---|---|---|---|---|
| Bluff | `mowziesmobs:bluff` | 45 / 18 | Structure spawns in `monastery`; `compat-structure` `peace` | Floating stone guardian. Drops `bluff_rod` |
| Naga | `mowziesmobs:naga` | 30 / 4 | `minecraft:stony_shore`; `compat-structure` `naga_nest` | Flying acid-spitting wyvern. Drops `naga_fang` |
| Elokosa Howler | `mowziesmobs:elokosa_howler` | 20 / 6 | 16 jungle biomes | Summons `mowziesmobs:elokosa_follower_howler` (17 HP, 5 dmg). Shifts into night form via `moons_curse`. Drops the moon-phase `elokosa_paw_*` matching the current moon |
| Foliaath | `mowziesmobs:foliaath` | 10 / 8 | 16 jungle biomes; `compat-structure` `garden` | Ambush plant; drops `foliaath_seed` (plantable into `mowziesmobs:baby_foliaath`, 1 HP / 2 dmg) |
| Grottol | `mowziesmobs:grottol` | 20 / 2 | 541 biomes (20-block spacing check) | Kill with a pickaxe (Fortune boosts drops) for `minecraft:diamond`. **Hit with Silk Touch** to capture it alive as `mowziesmobs:captured_grottol` (also smeltable/blastable into 1 diamond) |
| Lantern | `mowziesmobs:lantern` | 4 / 2 | `minecraft:dark_forest` | Ambient glowing jelly; drops `glowing_jelly` (1 nut / 0.2 sat, used in 37 [Ars Nouveau](ars-nouveau.md) recipes) |
| Umvuthana / Raptor / Crane | `mowziesmobs:{umvuthana,umvuthana_raptor,umvuthana_crane,umvuthana_follower_raptor}` | 8–10 / 3–6 | Raptors spawn in 14 savanna biomes | Tribe members wearing masks; drop feathers and their matching `umvuthana_mask_*` |
| Player-summoned Umvuthana | `mowziesmobs:{umvuthana_follower_player,umvuthana_crane_player}` | 20 / 7 | Summoned via `sol_visage` + mask; `compat-structure` `camp` | Fight for the summoner (max `10` at once). Right-click a minion to recall it into its mask |
| Technical / attack entities | `mowziesmobs:{axe_attack,block_swapper,block_swapper_tunneling,boulder_platform,boulder_platform_crumbling,boulder_projectile,camera_shake,dart,earth_spike,falling_block,fissure,fissure_piece,frozen_controller,ice_ball,ice_breath,pillar,pillar_piece,pillar_sculptor,poison_ball,rock_sling,solar_beam,sunstrike,super_nova}` | misc | Boss, ability, and weapon effects | Non-spawnable effect entities |

## Dimensions, biomes and structures

Final runtime spacing/separation values reflect [Structurify](structurify.md)'s 2× doubling. All four Mowzie structures only generate in biomes tagged `mowziesmobs:has_structure/has_mowzie_structure`.

| Structure | ID | Spacing / separation | Biome rule / height | Boss / loot |
|---|---|---|---|---|
| Wrought Chamber | `mowziesmobs:wrought_chamber` | 30 / 10 | Non-ocean caves, Y 20–50 | Ferrous Wroughtnaut |
| Umvuthana Grove | `mowziesmobs:umvuthana_grove` | 50 / 16 | `c:is_savanna` (14 biomes), Y 50–100 | Umvuthi; `umvuthana_grove_chest` (masks + [Simply Swords](simply-swords.md) / [Simply More](simply-more.md) iron/gold/diamond weapons) |
| Frostmaw Spawn | `mowziesmobs:frostmaw_spawn` | 50 / 16 | Snowy non-forest/taiga/ocean/river/beach biomes, Y 50–100 | Frostmaw |
| Monastery | `mowziesmobs:monastery` | 50 / 16 | `c:is_mountain/peak` (12 biomes), Y 120–200 | Tongbi, Bluffs; `monastery_chest` (`geomancer_*`, `sculptor_staff`, `sand_rake`) |

[Compat Structure](compat-structure.md) adds four extra Mowzie-themed sites (`camp`, `garden`, `naga_nest`, `peace`).

## Items and gear

### Weapons and tools

| Name | ID | Damage / speed / dur. | Effect | Source |
|---|---|---|---|---|
| Axe of a Thousand Metals | `mowziesmobs:wrought_axe` | +9 / -3.1 / unbr. | Right-click arc attack; shift-right-click ground shockwave slam. Required for `keystone_2_verdant` and `fracture_seal_gold` | Ferrous Wroughtnaut; Eternal Hunts recipe |
| Earthrend Gauntlet | `mowziesmobs:earthrend_gauntlet` | +5 / -2.8 / 400 (recharges, unbr.) | **Boulder Lift** (right-click earth; punch to fire; charge for larger). **Tunnel** (right-click air, hold to dig). **Pillar Rise** (hold Sneak + Jump) | Tongbi's climbing test (`sculptor_test`) |
| Geomancer Staff | `mowziesmobs:sculptor_staff` | +2 / -3.0 / 200 | Spawns 3 small rocks that fire toward where you look on right-click | Tongbi drop / `monastery_chest` |
| Ice Crystal | `mowziesmobs:ice_crystal` | 600 dur. (recharges, unbr.) | Hold right-click to channel icy whirlwind (freezes 50 ticks) | Frostmaw drop / steal |
| Naga Fang Dagger | `mowziesmobs:naga_fang_dagger` | +2 / -2.0 / 131 | Poison IV (40 ticks) on hit; **+2.0× bonus crit multiplier** from behind (`dot > 0.7`, backstab) | Craft (`naga_fang`) |
| Spear | `mowziesmobs:spear` | +4 / -2.4 / 131 (+1.5 reach) | Long-reach flint spear | Craft |
| Blowgun & Dart | `mowziesmobs:{blowgun,dart}` | 300 dur. | Fires poison darts (40 ticks poison) | Craft (`dart` uses `naga_fang`) |
| Sand Rake | `mowziesmobs:sand_rake` | 64 dur. | Right-click sand / red sand to create `raked_sand` / `red_raked_sand`. Repair with planks | `monastery_chest` |
| Captured Grottol | `mowziesmobs:captured_grottol` | 1 stack | Release a Grottol, or smelt/blast into 1 diamond | Hit Grottol with Silk Touch |

### Armor, masks, and Elokosa paws

| Name | ID | Armor / dur. | Effect | Source |
|---|---|---|---|---|
| Wrought Helm | `mowziesmobs:wrought_helmet` | 2 / unbr. (+0.1 kb res.) | Unbreakable iron-tier helm | Ferrous Wroughtnaut; Eternal Hunts recipe |
| Sol Visage | `mowziesmobs:sol_visage` | 2 / unbr. | Equip and right-click while holding an Umvuthana mask to summon up to 10 followers | Umvuthi drop |
| Umvuthana Masks (6) | `mowziesmobs:umvuthana_mask_{bliss,faith,fear,fury,misery,rage}` | 1 / 55 | Grants potion effect (Jump, Health Boost/Crane, Speed, Strength, Resistance, Haste). Used with Sol Visage to summon minions | Umvuthana drops / `umvuthana_grove_chest` |
| Geomancer Armor | `mowziesmobs:geomancer_{beads,robe,belt,sandals}` | 2/7/6/2 (17 total) / 363–528 | **Beads**: +3 punch/gauntlet dmg. **Robe**: chance to spawn boulder on hit/damaged. **Belt**: +4 armor & +1 kb res. while slowed. **Sandals**: Speed burst (3 s) after falling >4 blocks | Tongbi drop / `monastery_chest` |
| Elokosa Paws (5) | `mowziesmobs:elokosa_paw_{crescent,full,gibbous,half,new}` | 3 uses (1800 tick / 90 s shared cd) | AoE debuff matching moon phase: **Crescent** = `fragility`, **Full** = Weakness, **Gibbous** = Slowness, **Half** = Mining Fatigue, **New** = `eclipsed` | Elokosa Howler drop (by moon phase) |

### Materials, building blocks, music, and internal items

| Group | ID | Purpose / source |
|---|---|---|
| Drops & materials | `mowziesmobs:{bluff_rod,foliaath_seed,glowing_jelly,naga_fang}` | `bluff_rod` repairs geomancy items & starts Tongbi's test; `naga_fang` brews `poison_resist` potion (and Long variant with redstone); `glowing_jelly` (37 Ars Nouveau recipes); `foliaath_seed` plants Baby Foliaath |
| Music disc | `mowziesmobs:music_disc_petiole` | Frostmaw drop and [When Dungeons Arise](when-dungeons-arise.md) chests |
| Decorative blocks | `mowziesmobs:{clawed_log,gong,painted_acacia,painted_acacia_slab,raked_sand,red_raked_sand,thatch_block}` | `clawed_log` smelts to charcoal / 4 jungle planks; `gong` mined from monastery (`gong_part` is its technical piece) |
| Creative / internal / eggs | `mowziesmobs:{grant_suns_blessing,logo,mob_remover,bluff_spawn_egg,elokosa_howler_spawn_egg,elokosa_spawn_egg,foliaath_spawn_egg,frostmaw_spawn_egg,grottol_spawn_egg,lantern_spawn_egg,naga_spawn_egg,sculptor_spawn_egg,umvuthana_crane_spawn_egg,umvuthana_raptor_spawn_egg,umvuthana_spawn_egg,umvuthi_spawn_egg,wroughtnaut_spawn_egg}` | Creative tools, icon, and 15 spawn eggs |

## Abilities and progression

- **Sun's Blessing** (`mowziesmobs:suns_blessing`, 60 min from Umvuthi trade; timer only counts down once an ability is used):
  - **Sunstrike**: empty hand right-click ground.
  - **Solar Flare**: empty hand sneak-left-click (knockback).
  - **Solar Beam**: empty hand sneak-right-click (costs `5` min).
  - **Supernova**: empty hand sneak + left + right click (costs `60` min — the entire default blessing).
- **Status effects**:

| Effect | ID | Behavior |
|---|---|---|
| Sun's Blessing | `mowziesmobs:suns_blessing` | Unlocks solar abilities above |
| Geomancy | `mowziesmobs:geomancy` | Enables Earthrend Gauntlet / bare-hand earth powers |
| Frozen | `mowziesmobs:frozen` | Immobilizes target |
| Poison Resistance | `mowziesmobs:poison_resist` | Brewed from `naga_fang` (3 min / 8 min with redstone) |
| Sunblock | `mowziesmobs:sunblock` | Reduces non-void/non-bypass damage by `(amp + 2) * 20%` and heals 1 HP every `50 >> amp` ticks |
| Fragility | `mowziesmobs:fragility` | Increases non-void damage taken by `(amp + 1) * 20%` |
| Eclipse | `mowziesmobs:eclipsed` | Strips and blocks all status effects while active, restoring them when it ends |
| Moon's Curse | `mowziesmobs:moons_curse` | Internal Elokosa night-form flag (raw lang key) |

## Technical behaviour

- **Mixins** (`mowziesmobs.mixins.json`): `ArmorMaterialMixin` (applies config defense/toughness multipliers), `BlockBehaviourMixin` (records base block for `ofLegacyCopy`), client `GeoModelMixin` (GUI rendering isolation) and `HumanoidArmorLayerAccess` (exposes `renderTrim`/`renderGlint`).
- **Brewing**: `PotionTypeHandler` adds `mowziesmobs:poison_resist` (awkward + `naga_fang`) and `long_poison_resist` (+ redstone).

## Integrations

| Mod | Connection |
|---|---|
| [GeckoLib](geckolib.md) | Hard dependency |
| [Mowzie's Cataclysm](mowzies-cataclysm.md) | Four reusable locator eyes for Mowzie's structures |
| [Eternal Hunts](eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.md) | Smelting/crafting loop for `wrought_axe`/`wrought_helmet` via `heavy_ingot`, plus `wroughtnaut_summon` |
| [Mowzie Nouveau](mowzie-nouveau.md) | 18 Ars Nouveau glyph recipes consume Mowzie's drops |
| [Compat Structure](compat-structure.md) | Adds `camp`, `garden`, `naga_nest`, `peace` |
| [Modular Golems](modulargolems.md), [Ars Nouveau](ars-nouveau.md), [Ars Unification](ars-unification.md), [Ars Technica](ars-technica.md), [Eternal Starlight](eternal-starlight.md), [When Dungeons Arise](when-dungeons-arise.md), [Simply Swords](simply-swords.md), [Simply More](simply-more.md) | Recipes (`modulargolems` 10, `ars_nouveau` `glowing_jelly` 37), loot (`umvuthana_grove_chest`, `music_disc_petiole`) |
| [Armageddon](armageddon.md), [Structurify](structurify.md), [BiomeSpy](biomespy.md), [Easy NPC: Core](easy-npc-core.md) | Gear not tier-locked; bosses scale in Hardmode; 2× structure spacing; Doppler support |

## Needs a runtime test

- Confirm whether `mowziesmobs:grottol` actually spawns inside `ae2:spatial_storage` in survival.
- Confirm whether stealing Frostmaw's Ice Crystal works reliably without waking it.

## Evidence

- Jar `mowziesmobs-1.21.1-1.8.2.jar` (`sha1:d64475cd77444b056ece6472c79d40293dc63c6c`), `.cache/mod-reference/server-config/mowziesmobs-common.toml`.
- Entities, trades, capture: `EntityWroughtnaut.java:156-192`, `EntityFrostmaw.java`, `EntityUmvuthi.java:825-829`, `EntitySculptor.java:754-758,1632-1637`, `EntityGrottol.java:198-266`, `EntityElokosa.java:566-568,1027-1030`.
- Effects, gear, events, mixins: `ServerEventHandler.java:220-260,340-372,725-745`, `ItemElokosaPaw.java`, `ItemUmvuthanaMask.java`, `MaskType.java`, `PotionTypeHandler.java`, `ArmorMaterialMixin.java`, `BlockBehaviourMixin.java`, `GeoModelMixin.java`, `HumanoidArmorLayerAccess.java`.
- Pack overrides: `pack/kubejs/server_scripts/fractured_realities_recipes.js:392,487`, `pack/config/ftbquests/quests/chapters/combat_arsenal_bosses.snbt:120`, runtime `recipes.json`, `loot.json`, `structure_sets.json`.
