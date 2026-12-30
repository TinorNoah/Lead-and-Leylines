+++
path = "mods/lendercataclysm.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "runtime-data", "config"]
checked = 2026-12-28
gaps = []
+++

# L_Ender's Cataclysm

Adds eight major bosses, nine minibosses, fifteen dungeons and surface structures, three bucketable companions, boss-drop weapons and armor, curios, and two crafting/blessing stations. It sits behind the pack's Armageddon progression spine: `cataclysm:ignitium_ingot` and `cataclysm:cursium_ingot` are required for Act I and Act II key items and quests, while [Eternal Hunts](eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.md) rewires the eight locator eyes and several boss/gear recipes through [Born in Chaos](born-in-chaos.md).

## In this pack

- Build `L_Ender's Cataclysm 1.21.1-3.33.jar`, both sides, requires [Curios](curios.md) and [Lionfish API](lionfish-api.md). Runtime config `.cache/mod-reference/server-config/cataclysm-common.toml` uses the mod's defaults (all boss combat multipliers `1.0`, respawners enabled for the five `boss_respawner` bosses, `ignore_mobgriefing = true` on all eight major bosses).
- **Armageddon tier locks** (`pack/kubejs/server_scripts/armageddon_gear_tags.js`):
  - `forge:elvenite_tools` locks 13 weapons: `the_incinerator`, `soul_render`, `meat_shredder`, `laser_gatling`, `void_forge`, `tidal_claws`, `infernal_forge`, `gauntlet_of_guard`, `gauntlet_of_bulwark`, `gauntlet_of_maelstrom`, `wrath_of_the_desert`, `ceraunus`, and `astrape`.
  - `forge:elvenite_armor` locks `ignitium_{helmet,chestplate,elytra_chestplate,leggings,boots}` and `cursium_{helmet,chestplate,leggings,boots}`.
- **Pack recipes** (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):
  - `lead_leylines:cross_key_of_doom` (The Key of Doom) requires `cataclysm:ignitium_ingot` and `cataclysm:cursium_ingot`.
  - `lead_leylines:keystone_6_apex` (Keystone VI: Apex Catalyst) requires `cataclysm:ignitium_ingot` and `cataclysm:cursium_ingot`.
  - `lead_leylines:ark_apex_genome` (Subsystem 4) requires `cataclysm:ignitium_block`.
- **Quests**: `pack/config/ftbquests/quests/chapters/act1_astral_shatter.snbt` asks for `cataclysm:ignitium_ingot`; `combat_arsenal_bosses.snbt` asks for `cataclysm:ignitium_ingot` and `cataclysm:cursium_ingot`.
- **Eternal Hunts recipe overrides**: 20 of Cataclysm's recipes are altered in the final runtime data — all 8 locator eyes (`abyss_eye`, `cursed_eye`, `desert_eye`, `flame_eye`, `mech_eye`, `monstrous_eye`, `storm_eye`, `void_eye`), `netherite_effigy`, `ignitium_upgrade_smithing_template`, `cursium_upgrade_smithing_template`, `bone_reptile_helmet`, `bone_reptile_chestplate`, and `the_incinerator` require [Born in Chaos](born-in-chaos.md) items (plus `abyssal_sacrifice`, `abyssal_sacrifice2`, `azure_sea_shield`, `belt_of_beginner`, `laser_gatling`, and `meat_shredder` differ from jar defaults). Always check `show <id>` rather than jar recipe JSONs.
- **Structure spacing**: [Structurify](structurify.md) doubles spacing and separation across the pack, so the runtime `structure_sets` values listed below are twice the jar's base spacing.
- **Hardmode**: Cataclysm bosses are **not** exempt from [Armageddon](armageddon.md)'s Hardmode scaling after the Bringer of Doom's second form dies (2.5x health, 2x damage).
- **World-state spawn gates**: Defeating Ignis once sets `IgnisBossDefeatedOnce` in the Nether's `cataclysm_world_data`, enabling natural `cataclysm:ignited_berserker` spawns. Defeating The Leviathan once sets `LeviathanBossDefeatedOnce` in the Overworld's `cataclysm_world_data`, enabling natural `cataclysm:coral_golem`, `cataclysm:deepling_priest`, and `cataclysm:deepling_warlock` spawns.
- **No villager trades**: Neither `VillagerTradesEvent` nor `WandererTradesEvent` appears in the jar.
- **Empty dimension directories**: The jar ships empty `data/cataclysm/dimension/`, `data/cataclysm/dimension_type/`, and `data/cataclysm/worldgen/noise_settings/` folders; no Cataclysm dimension is registered at runtime.
- **Creative-only / unused items**: `cataclysm:belt_of_monstrosity` (raw key `item.cataclysm.belt_of_monstrosity`, no recipe/loot, adds +2 `talisman` curio slots), `cataclysm:chain_of_soul_binding` (unreferenced `ItemInventoryOnly`), `cataclysm:enderite_ingot` (no source; `enderite_block` can only be mined), `cataclysm:dungeon_block`, `cataclysm:obsidian_fence`, `cataclysm:polished_sandstone`, and `cataclysm:emp` (unbreakable block, hardness `-1`). `cataclysm:blazing_bone`, `cataclysm:blood_clot`, `cataclysm:lionfish_spike`, `cataclysm:urchin_spike`, and `cataclysm:void_shard` are internal projectile/entity items with no gameplay source.

### Problems found

1. **Boss DPS cap compares against `DamageCap()` instead of `DpsCap()`.** In both `LLibrary_Boss_Monster.hurt` (lines 111–123) and `IABoss_monster.hurt` (lines 163–175), `damageBucket` drains by `this.DpsCap() / 20.0F` each tick, but the overflow check sets `float limitx = this.DamageCap();`. High-burst weapons therefore fill the bucket to `damage_cap` (20–25) instead of `dps_cap` (13–20), letting players slightly exceed the configured DPS burst ceiling.
2. **Void Assault Shoulder Weapon reads the wrong cooldown config.** `Void_Assault_SHoulder_Weapon.java:46` applies `CMCommonConfig.WASW.howitzerCooldown` (100 ticks / 5 s) instead of `CMCommonConfig.VASW.howitzerCooldown` (160 ticks / 8 s), so changing the VASW config option has no effect.
3. **Several endgame Cataclysm weapons and armors bypass Armageddon's tier locks.** `pack/kubejs/server_scripts/armageddon_gear_tags.js` omits `cataclysm:brontes` (+13 dmg storm hammer/pickaxe), `cataclysm:the_annihilator`, `cataclysm:the_immolator` (+60/+75 crit dmg, guaranteed crit on Blazing Brand), `cataclysm:wither_assault_shoulder_weapon`, `cataclysm:void_assault_shoulder_weapon`, `cataclysm:cursed_bow`, `cataclysm:ancient_spear`, `cataclysm:bulwark_of_the_flame`, `cataclysm:bone_reptile_helmet`, `cataclysm:bone_reptile_chestplate`, `cataclysm:bloom_stone_pauldrons`, and `cataclysm:monstrous_helm`. Crafting/fusing them lets players use Elvenite-tier power before beating the Elvenite Paladin (though `brontes` and `void_assault_shoulder_weapon` require locked ingredients to fuse, `the_annihilator`, `wither_assault_shoulder_weapon`, `cursed_bow`, `ancient_spear`, and `bulwark_of_the_flame` do not).
4. **`EffectGhostForm` stores `lastDuration` on the singleton `MobEffect` instance.** In `EffectGhostForm.java`, `private int lastDuration = -1` is shared across every entity carrying Ghost Form simultaneously, so two entities wearing Cursium Chestplates (or overlapping Ghost Form durations) can skip or mistime applying `cataclysm:ghost_sickness` when one effect ends.
5. **Dungeon eye trail colors are stripped by addon mods.** Both [Mowzie's Cataclysm](mowzies-cataclysm.md) and [Cataclysm's Rise](cataclysms-rise.md) overwrite Cataclysm's `cataclysm:eye_of_dungeon` renderer during `FMLClientSetupEvent`, removing the colored particle trails.

## Bosses, raids and events

All eight major bosses extend `LLibrary_Boss_Monster` or `IABoss_monster`. They track a home position (`return_home = 20` s before returning/resetting), apply `range_cap` falloff starting at `range_cap` and going to zero at `1.5 * range_cap`, cap single hits at `damage_cap`, use the `damageBucket` mechanic described above, and regenerate `nature_heal = 25` HP out of combat. All eight have `ignore_mobgriefing = true` and drop their unique music disc (also obtainable in some [When Dungeons Arise](when-dungeons-arise.md) chests).

| Boss | ID | Health / damage / armor | Caps (dmg / DPS / range) | Where / summon / respawn | Notable mechanics and drops |
|---|---|---|---|---|---|
| Netherite Monstrosity | `cataclysm:netherite_monstrosity` | 600 / 25 / 12 | 25 / 20 / 18 | Placed in `soul_black_smith`. Respawns via `boss_respawner` with `monstrous_eye` | Lava Bomb magazine (3×3, 10 dmg), Flame Jet (7 dmg), 8% max-HP smash. Drops `infernal_forge`, `monstrous_horn`, `lava_power_cell`, disc |
| Ender Guardian | `cataclysm:ender_guardian` | 333 / 16 / 20 | 22 / 13 / 12 | Spawned by `altar_of_void` in `ruined_citadel` (player within 6 blocks). Respawns via `boss_respawner` with `void_eye` | Gravity Punch (5% max HP), Teleport/Knockback/Uppercut/Rocket Punch (5–10% max HP), Area Attack (8% max HP), Void Runes (9 dmg), breaks blocks in 15×2×15. Separate phase music. Drops `gauntlet_of_guard`, disc |
| Ignis | `cataclysm:ignis` | 450 / 14 / 10 | 20 / 14 / 15 | Place `burning_ashes` on `altar_of_fire` in `burning_arena` (121-tick summon, breaks basalt 16×8×16) | 3 phases (switches at 2/3 and 1/3 HP), separate phase music, life-steal (`healing_multiplier = 1.0`), sword/shield slam (15% max HP). First kill sets `IgnisBossDefeatedOnce` in Nether, waking `ignited_berserker`. Drops `ignitium_ingot`, disc |
| The Harbinger | `cataclysm:the_harbinger` | 390 / 9 / 12 | 22 / 14 / 35 | Placed dormant in `ancient_factory`; right-click with `minecraft:nether_star` to wake. Respawns via `boss_respawner` with `mech_eye` | Auto-heal 2, life-steal 5, Wither Missiles (8 dmg), Laser (5 dmg), Death Laser (5 dmg + 5% max HP), Charge (6% max HP). Drops `witherite_block`, disc |
| The Leviathan | `cataclysm:the_leviathan` | 400 / 15 / 10 | 20 / 15 / 38 | Place `abyssal_sacrifice` on `altar_of_abyss` in `sunken_city` (121-tick summon) | Immune out of water (`immune_out_of_water = true`), separate phase music. Bite/Abyss Blast (10% max HP + 10 dmg), Rush/Tail/Tentacle (5–6% max HP), Dimensional Rift (10 dmg), Abyss Orb (4 dmg). First kill sets `LeviathanBossDefeatedOnce`, waking `coral_golem`, `deepling_priest`, and `deepling_warlock`. Drops `tidal_claws`, `abyssal_egg`, disc |
| Ancient Remnant | `cataclysm:ancient_remnant` | 450 / 25 / 12 | 21 / 14 / 14 | Excavate `necklace_of_the_desert` from suspicious sand in `cursed_pyramid`; right-click the dormant remnant. Respawns via `boss_respawner` with `desert_eye` | Charge (10% max HP), HP attacks (5%), Stomp (3%), Earthquake & Desert Stele (11 dmg). Drops `sandstorm_in_a_bottle`, `remnant_skull`, `ancient_metal_block`, disc |
| Maledictus | `cataclysm:maledictus` | 420 / 13 / 10 | 20 / 13 / 14 | Right-click a powered `cursed_tombstone` in `frosted_prison` (recharges in `cursed_tombstone_cooldown` = 1 min; 63-tick summon) | Rage meter adds +20% damage per level. Phantom Halberd (11 dmg), Phantom Arrow (5 dmg), AoE/Flying Smash/Smash/HP/Shock Wave (3–15% max HP). Places a recharging `cursed_tombstone` on death. Drops `cursium_ingot`, disc |
| Scylla | `cataclysm:scylla` | 390 / 18 / 12 | 21 / 13 / 12 | Placed in `acropolis`. Respawns via `boss_respawner` with `storm_eye` | 3 phases (switches at 2/3 and 1/3 HP), changes weather (`weather_change = true`). Spear (14 dmg), Lightning Storm (10 dmg + 4% max HP), Lightning Area (4 dmg), Snake & Anchor (16 dmg), Spin (7% max HP), HP attacks (5%). Drops `essence_of_the_storm`, `lacrima`, disc |

Earning the advancement `cataclysm:kill_all_bosses` rewards `cataclysm:music_disc_the_cataclysmfarer` directly into the player's inventory (also in Dungeon Arise loot).

## Creatures and NPCs

### Minibosses and dungeon guards

| Name | ID | Health / damage / armor | Where / spawn rules | Behavior and drops |
|---|---|---|---|---|
| Amethyst Crab | `cataclysm:amethyst_crab` | 200 / 13 / 10 | `lush_caves` (weight 1, roll 20), `amethyst_nest` | Earthquake (5 dmg) and Amethyst Cluster (12 dmg). Drops `amethyst_crab_meat`, `amethyst_crab_shell` |
| Clawdian | `cataclysm:clawdian` | 225 / 16 / 12 | Placed in `acropolis` | Damage cap 21, DPS cap 12, range cap 12, nature heal 25. Drops `chitin_claw`, `lacrima` |
| Kobolediator | `cataclysm:kobolediator` | 180 / 14 / 10 | Placed in `cursed_pyramid` | Heavy desert guardian. Drops `kobolediator_skull`, `koboleton_bone`, `ancient_metal_ingot` |
| Aptrgangr | `cataclysm:aptrgangr` | 160 / 18 / 10 | Placed in `frosted_prison` | Nature heal 25, Axe Blade projectile (8 dmg). Drops `strange_key` (opens `door_of_seal`), bone, flesh, black steel |
| Coralssus | `cataclysm:coralssus` | 160 / 10 / 5 | Placed in `sunken_city` (blue/red/yellow) | Breaks `cataclysm:coralssus_break` blocks. Drops `coral_chunk` |
| The Prowler | `cataclysm:the_prowler` | 160 / 14 / 10 | Placed in `ancient_factory` | Range cap 15, Wither Homing Missile (5 dmg), Death Laser (5 dmg + 5% max HP). Drops iron, redstone |
| Ender Golem | `cataclysm:ender_golem` | 150 / 10 / 12 | Placed by `RuinedCitadelStructure` | Range cap 8, Void Runes (7 dmg), nature heal 25. Drops `void_core` |
| Wadjet | `cataclysm:wadjet` | 150 / 11 / 5 | Placed in `cursed_pyramid` | Sandstorm (6 dmg) and Ancient Desert Stele (11 dmg). Drops `ancient_metal_ingot` |
| Coral Golem | `cataclysm:coral_golem` | 110 / 11 / 5 | `deep_ocean`, `deep_lukewarm_ocean` (weight 1, roll 70) — **only after Leviathan dies** | Drops `crystallized_coral_fragments` |
| Hippocamtus | `cataclysm:hippocamtus` | 85 / 10 / 15 | Placed in `acropolis` | Armored sea knight. Drops `lacrima` |
| Ignited Revenant | `cataclysm:ignited_revenant` | 80 / 6 / 12 | Placed by `Burning_Arena_Structure` | Ashen Breath (4 dmg), Blazing Bone (5 dmg). Drops `burning_ashes` |
| Ignited Berserker | `cataclysm:ignited_berserker` | 65 / 7.5 / 8 | Nether Fortresses (weight 7, roll 2) — **only after Ignis dies** | Drops `dying_ember` |
| Cindaria | `cataclysm:cindaria` | 60 / 7 / 0 | Placed in `acropolis` | Jellyfish guard. Drops `lacrima` |

### Regular mobs

| Name | ID | Health / damage / armor | Where / spawn rules | Behavior and drops |
|---|---|---|---|---|
| Deepling | `cataclysm:deepling` | 26 / 4 / 0 | `deep_ocean`, `deep_lukewarm_ocean` (w 2, r 30); `sunken_city` | Spawns holding `coral_spear` (throws it). Drops nautilus shell |
| Deepling Angler | `cataclysm:deepling_angler` | 30 / 4 / 0 | `deep_ocean`, `deep_lukewarm_ocean` (w 2, r 30) | Drops nautilus shell |
| Deepling Brute | `cataclysm:deepling_brute` | 60 / 5 / 8 | `deep_ocean`, `deep_lukewarm_ocean` (w 1, r 50); `sunken_city` | Spawns holding `coral_bardiche` (throws it). Drops nautilus shell |
| Deepling Priest | `cataclysm:deepling_priest` | 45 / 4 / 0 | `deep_ocean`, `deep_lukewarm_ocean` (w 1, r 70) — **after Leviathan**; `sunken_city` | Drops `athame` |
| Deepling Warlock | `cataclysm:deepling_warlock` | 45 / 4 / 0 | `deep_ocean`, `deep_lukewarm_ocean` (w 1, r 70) — **after Leviathan** | Drops `athame` |
| Draugr | `cataclysm:draugr` | 28 / 4 / 3 | Placed in `frosted_prison` / abandoned structures | Bone, flesh, black steel nugget/ingot |
| Royal Draugr | `cataclysm:royal_draugr` | 30 / 5 / 5 | Placed in `frosted_prison` | Can block attacks (cancels knockback). Bone, flesh, black steel |
| Elite Draugr | `cataclysm:elite_draugr` | 32 / 5 / 3 | Placed in `frosted_prison` | Bone, flesh, black steel |
| Koboleton | `cataclysm:koboleton` | 25 / 3 / 0 | 28 desert/savanna biomes (w 15, r 1); desert structures | Spawns holding `khopesh` (5% hand drop chance). **Steals held items** unless wearing `sticky_gloves`. Drops `koboleton_bone`, ancient metal |
| The Watcher | `cataclysm:the_watcher` | 25 / 5 / 5 | Placed in `ancient_factory` | Ranged/guard drone. Drops iron, redstone |
| Drowned Host | `cataclysm:drowned_host` | 20 / 3 / 2 | Placed in `acropolis` | Rots/pairs with `symbiocto`. Drops flesh, `lacrima` |
| Endermaptera | `cataclysm:endermaptera` | 16 / 4 / 6 | Structure spawns in `ruined_citadel` | Drops `void_jaw` (via `endermaptera_has_jaws`) |
| Symbiocto | `cataclysm:symbiocto` | 16 / 3 / 0 | Placed in `acropolis` | Rides `drowned_host`. Drops ink sac, `lacrima` |
| Lionfish | `cataclysm:lionfish` | 12 / 2 / 0 | Abyss/ocean | Drops `lionfish` (edible), bone meal |
| Urchinkin | `cataclysm:urchinkin` | 12 / 3 / 0 | Placed in `acropolis` | Drops `lacrima` |

### Technical entities and projectiles

| Group | ID | Role |
|---|---|---|
| Thrown Coral weapons | `cataclysm:{coral_spear,coral_bardiche}` | Projectile entities thrown by `deepling` and `deepling_brute` |
| Boss attacks and hazards | `cataclysm:{abyss_blast,abyss_blast_portal,abyss_mark,abyss_mine,abyss_orb,abyss_portal,accretion,ancient_desert_stele,ashen_breath,axe_blade,bolt_strike,cm_falling_block,cursed_sandstorm,death_laser_beam,dimensional_rift,earthquake,ender_guardian_bullet,flame_jet,flame_strike,flare_bomb,ignis_abyss_fireball,ignis_fireball,laser_beam,lava_bomb,lightning_area_effect,lightning_spear,lightning_storm,mini_abyss_blast,octo_ink,phantom_arrow,phantom_halberd,portal_abyss_blast,sandstorm,sandstorm_projectile,scylla_ceraunus,storm_serpent,the_leviathan_tongue,void_howitzer,void_rune,void_scatter_arrow,void_vortex,wall_watcher,water_spear,wave,wither_homing_missile,wither_howitzer,wither_missile,wither_smoke_effect}` | Spell, beam, vortex, mine, and projectile entities spawned by bosses and weapons |
| Player / item projectiles | `cataclysm:{amethyst_cluster_projectile,blazing_bone,brontes,eye_of_dungeon,lionfish_spike,player_ceraunus,poison_dart,screen_shake,sky_color,spark,tidal_hook,tidal_tentacle,urchin_spike,void_shard}` | Player-thrown weapons (`brontes`, `player_ceraunus`), `tidal_claws` hook/tentacle, `bloom_stone_pauldrons` clusters, dungeon locator eyes, traps, and screen/sky visual entities |

## Companions, mounts and golems

All three pets can be picked up into a bucket when tamed (filling `*_bucket`, which therefore has no crafting/loot entry in runtime data). Right-clicking a tamed pet cycles its command (`0` wander, `1` follow, `2` sit).

| Companion | ID | Health / damage / armor | Summon / tame / heal | Special notes |
|---|---|---|---|---|
| Netherite Ministrosity | `cataclysm:netherite_ministrosity` | 120 / 0 / 5 | Craft/use `netherite_effigy` (drops from Ministrosity). Tame with `cataclysm:lava_power_cell` | Has an internal inventory container (`MinistrostiyMenu`). Bucketable into `cataclysm:netherite_ministrosity_bucket`. Tempted by `minecraft:sniffer_egg` |
| Modern Remnant | `cataclysm:modern_remnant` | 150 / 6 / 5 | Use `remnant_skull` (drops from Ancient Remnant). Tame with `minecraft:sniffer_egg`; heal (+5 HP) with `cataclysm:bone_item` | Fights for owner; tempted by `minecraft:sniffer_egg`. Bucketable into `cataclysm:modern_remnant_bucket` |
| The Baby Leviathan | `cataclysm:the_baby_leviathan` | 120 / 4 / 5 | Hatch `abyssal_egg` (drops from Leviathan). Tame with `minecraft:tropical_fish` (chance after 10 feedings, guaranteed after 30); heal (+5 HP) with `#minecraft:fishes` | Semi-aquatic; attacks with bite and mini abyss blast. Bucketable into `cataclysm:the_baby_leviathan_bucket` |

## Dimensions, biomes and structures

Final runtime spacing/separation values reflect [Structurify](structurify.md)'s 2× doubling.

| Structure | ID | Spacing / separation | Biomes | Boss / contents |
|---|---|---|---|---|
| Acropolis | `cataclysm:acropolis` | 160 / 100 | `minecraft:warm_ocean` | Scylla, Clawdian, Hippocamtus, Cindaria, Urchinkin, Drowned Host, Symbiocto; `acropolis_treasure` (`lacrima`) |
| Amethyst Nest | `cataclysm:amethyst_nest` | 64 / 16 | `minecraft:lush_caves` | Amethyst Crab; `amethyst_nest_chest` |
| Ancient Factory | `cataclysm:ancient_factory` | 224 / 140 | 31 cave/underground biomes | The Harbinger (dormant), The Prowler, The Watcher; `emp` blocks |
| Burning Arena | `cataclysm:burning_arena` | 160 / 100 | `minecraft:nether_wastes` | Ignited Revenant, `altar_of_fire` (Ignis) |
| Cursed Pyramid | `cataclysm:cursed_pyramid` | 160 / 100 | `minecraft:desert` | Ancient Remnant, Kobolediator, Wadjet, Koboleton; suspicious sand (`necklace_of_the_desert`); `desert_treasure` (`unbreakable_skull`, `vitality_ankh`, `ancient_metal_ingot`); sandstone traps |
| Frosted Prison | `cataclysm:frosted_prison` | 160 / 100 | `minecraft:snowy_plains` | `cursed_tombstone` (Maledictus), Aptrgangr, Draugr variants, `door_of_seal`; `frosted_prison_treasure` |
| Ruined Citadel | `cataclysm:ruined_citadel` | 100 / 50 | `end_highlands`, `end_midlands` | Ender Golem, Endermaptera, `altar_of_void` (Ender Guardian); purpur/end-stone trap blocks |
| Soul Black Smith | `cataclysm:soul_black_smith` | 120 / 100 | 4 Nether biomes | Netherite Monstrosity, Netherite Ministrosity |
| Sunken City | `cataclysm:sunken_city` | 200 / 140 | 4 deep ocean biomes | Coralssus, Deepling variants, `altar_of_abyss` (The Leviathan) |
| Abandoned Spire / Temple / Village | `cataclysm:{abandoned_spire,abandoned_temple,abandoned_village}` | 60 / 40 (shared set) | `minecraft:snowy_plains` | Draugr variants; `abandoned` & `abandoned_treasure` (`berserker_soul_amulet`, `ring_of_grudged`, `sturdy_boots`, black steel gear) |
| Desert Occupied Village / Site / Temple | `cataclysm:{desert_occupied_village,desert_site,desert_temple}` | 60 / 40 (shared set) | `minecraft:desert` | Koboleton spawns |

## Items and gear

### Weapons and shields

Stats show final attribute modifiers from `data/lendercataclysm.tsv` and `cataclysm-common.toml`. Items marked **[Elvenite]** are locked by `forge:elvenite_tools`.

| Name | ID | Damage / speed / dur. | Active / passive effect | Source |
|---|---|---|---|---|
| The Incinerator **[Elvenite]** | `cataclysm:the_incinerator` | +13 / -2.6 / unbr. (+2 reach) | Hold right-click 3 s, release for Flame Strike (400 tick / 20 s cd). Warning: destroys dropped items | Craft (requires `born_in_chaos_v1:darkwarblade`, `ignitium_ingot`) |
| Soul Render **[Elvenite]** | `cataclysm:soul_render` | +14 / -2.95 / unbr. (+2 reach) | Right-click rush (`RenderRushAttachment`); sneak-use summons spiral Phantom Halberds (12 dmg, 100 tick / 5 s cd) | Craft |
| Meat Shredder **[Elvenite]** | `cataclysm:meat_shredder` | +7.5 / -2.6 / unbr. | Hold right-click to saw entities in front, bypassing i-frames | Craft |
| Laser Gatling **[Elvenite]** | `cataclysm:laser_gatling` | 7 dmg/shot / 50 dur. | Fires `laser_beam`; right-click reloads using `minecraft:redstone` | Craft |
| Gauntlet of Guard **[Elvenite]** | `cataclysm:gauntlet_of_guard` | +10 / -2.4 / +3 armor, +3 tough, +0.15 kb | Hold right-click to pull living entities within 11 blocks | Ender Guardian drop |
| Gauntlet of Bulwark **[Elvenite]** | `cataclysm:gauntlet_of_bulwark` | +10 / -2.4 / +3 armor, +3 tough, +0.15 kb | Hold 1 s to push/inflict Blazing Brand; release to charge forward (80 tick / 4 s cd) | Fusion: `gauntlet_of_guard` + `bulwark_of_the_flame` |
| Gauntlet of Maelstrom **[Elvenite]** | `cataclysm:gauntlet_of_maelstrom` | +10 / -2.4 / +3 armor, +3 tough, +0.15 kb | Right-click summons Void Vortex (180 tick / 9 s cd) | Fusion: `gauntlet_of_guard` + `sandstorm_in_a_bottle` |
| Infernal Forge **[Elvenite]** | `cataclysm:infernal_forge` | +13 / -3.0 / 2800 (pickaxe) | Right-click block for AoE slam (80 tick / 4 s cd) | Netherite Monstrosity drop |
| Void Forge **[Elvenite]** | `cataclysm:void_forge` | +13 / -3.0 / 2800 (pickaxe) | Right-click block for fan of Void Runes (7 dmg, 100 tick / 5 s cd) | Fusion: `infernal_forge` + `void_core` |
| Tidal Claws **[Elvenite]** | `cataclysm:tidal_claws` | +7 / -2.4 | Right-click grappling hook (cancels fall dmg while hooked); full-charge left-click launches tentacle (16 blk) | The Leviathan drop |
| Wrath of the Desert **[Elvenite]** | `cataclysm:wrath_of_the_desert` | 7.5 base arrow | Fires 3 cursed sandstorms | Fusion: `cursed_bow` + `sandstorm_in_a_bottle` |
| Ceraunus **[Elvenite]** | `cataclysm:ceraunus` | +15 / -3.3 (+1 reach) | Throw anchor; sneak-use summons fan of waves (6 dmg, 150 tick / 7.5 s cd). Plays parry sound on crit | Scylla craft (`essence_of_the_storm`) |
| Astrape **[Elvenite]** | `cataclysm:astrape` | +9.5 / -2.6 (+2 reach) | Right-click shoots Lightning Spear (11 dmg, 2 area dmg, 60 tick / 3 s cd) | Craft (`essence_of_the_storm`) |
| Brontes | `cataclysm:brontes` | +13 / -3.0 / 2800 (pickaxe) | Throwable storm hammer (10 storm dmg, 1 area dmg). **Not in `elvenite_tools`** | Fusion: `infernal_forge` + `astrape` |
| The Annihilator | `cataclysm:the_annihilator` | +7.5 / -2.4 (+75 crit dmg%) | Hold in both hands 2 s for AoE attack (2x AD, 100 tick / 5 s cd). **Not in `elvenite_tools`** | Craft |
| The Immolator | `cataclysm:the_immolator` | +7.5 / -2.4 (+60 crit dmg%) | Guaranteed crit vs Blazing Brand targets. Dual-wield charge 2 s for Flame Strike (250 tick / 12.5 s cd). **Not in `elvenite_tools`** | Fusion: `the_annihilator` + `ignitium_ingot` |
| Wither Assault Shoulder Weapon | `cataclysm:wither_assault_shoulder_weapon` | 16 missile dmg | Right-click Wither Missile (40 tick cd); sneak-use Wither Howitzer (100 tick cd). **Not in `elvenite_tools`** | Craft |
| Void Assault Shoulder Weapon | `cataclysm:void_assault_shoulder_weapon` | 7 rune dmg | Right-click Void Howitzer (**bug: uses WASW 100 tick cd instead of 160**). **Not in `elvenite_tools`** | Fusion: `wither_assault_shoulder_weapon` + `void_core` |
| Cursed Bow | `cataclysm:cursed_bow` | 8 base arrow | Fires 3 homing Phantom Arrows (2 if special arrow). **Not in `elvenite_tools`** | Craft |
| Ancient Spear | `cataclysm:ancient_spear` | +8.5 / -2.6 / 1800 (+2 reach) | Left-click shoots Sandstorm projectile (6 dmg). **Not in `elvenite_tools`** | Craft |
| Bulwark of the Flame | `cataclysm:bulwark_of_the_flame` | shield | Sneak-release charges forward (wall hit deals extra dmg + stun, 80 tick cd); parry <13 ticks ignites 3 s + Blazing Brand 5 s. **Not in `elvenite_tools`** | Craft |
| Azure Sea Shield | `cataclysm:azure_sea_shield` | 514 dur. | Parry <10 ticks cancels shield dmg, grants Strength II (2 s) + Slowness II (6 s) + knockback | Craft |
| Black Steel Tools & Targe | `cataclysm:black_steel_{sword,axe,pickaxe,shovel,hoe,targe}` | 750 dur. (targe 840) | Standard black steel tools (+5/+8/+3/+3.5/+0 dmg) and shield | Craft / `abandoned_treasure` / `frosted_prison_treasure` |
| Mob-held weapons | `cataclysm:{athame,coral_spear,coral_bardiche,khopesh}` | 131 / 110 / 160 / 750 dur. | `athame` (+4 dmg, priest/warlock drop, used in `abyssal_sacrifice`); `coral_spear`/`coral_bardiche`/`khopesh` spawned on Deepling/Brute/Koboleton (no loot table) | Drops / mob equipment |
| Void Scatter Arrow | `cataclysm:void_scatter_arrow` | arrow | Splits into void projectiles | Craft (`void_jaw` + spectral arrow) / Dungeon Arise chests |
| Void Core | `cataclysm:void_core` | reusable | Right-click summons Void Runes (7 dmg, 160 tick / 8 s cd) | Ender Golem drop |
| Sandstorm in a Bottle | `cataclysm:sandstorm_in_a_bottle` | curio / usable | Right-click summons 2 orbiting sandstorms (300 tick / 15 s cd) | Ancient Remnant drop |

### Armor sets

| Name | ID | Armor / toughness / kb res. / dur. | Abilities | Source |
|---|---|---|---|---|
| Ignitium Armor **[Elvenite]** | `cataclysm:ignitium_{helmet,chestplate,elytra_chestplate,leggings,boots}` | 6/11/9/6 (total 32) / 4 / 0.15 / 495–720 | **Helmet**: lava monsters ignore you unless hit; keybind applies Blazing Brand (stacking to III, 8 s, 16 blk, 300 tick / 15 s cd). **Elytra chest**: fuses `ignitium_chestplate` + Elytra. **Leggings**: 50% chance on hit to apply Blazing Brand (5 s) + ignite 5 s. **Boots**: lava walking (unless sneaking) | Smithing (`ignitium_upgrade_smithing_template` + `ignitium_ingot` + netherite); chest + elytra via fusion |
| Cursium Armor **[Elvenite]** | `cataclysm:cursium_{helmet,chestplate,leggings,boots}` | 5/10/8/5 (total 28) / 4 / 0.05 / 495–720 | **Helmet**: keybind applies Glowing (8 s) through walls (24 blk, 200 tick / 10 s cd). **Chestplate**: cheat-death to 5 HP, Fire Resistance 10 s, Ghost Form 5 s (blocked by `ghost_sickness`). **Leggings**: 15% dodge projectiles, 8% dodge other non-void dmg. **Boots**: -70% fall distance; keybind backward dash (200 tick / 10 s cd) | Smithing (`cursium_upgrade_smithing_template` + `cursium_ingot` + netherite) |
| Bone Reptile Armor | `cataclysm:bone_reptile_{helmet,chestplate}` | 6/11 / 2.5 / 0.15 / 385–560 | High defense (plus Integrated Superheroes ability damage bonuses). **Not in `elvenite_armor`** | Craft (requires Born in Chaos spiny shell armor + bone heart/gnawed bones + `kobolediator_skull`) |
| Bloom Stone Pauldrons | `cataclysm:bloom_stone_pauldrons` | 9 / 2 / 0.1 / 480 | `+15` `cataclysm:nature_heal`; keybind fires 8 Amethyst Clusters (11 dmg each, 240 tick / 12 s cd). **Not in `elvenite_armor`** | Craft (`amethyst_crab_shell`) |
| Monstrous Helm | `cataclysm:monstrous_helm` | 3 / 3 / 0.1 / 495 | Below 50% HP: knocks back nearby mobs (0.5× AD) and grants `cataclysm:monstrous` (10 s, 350 tick / 17.5 s cd). Used to smith Born in Chaos `dark_metal_armor_helmet`. **Not in `elvenite_armor`** | Smithing (`monstrous_horn`) |
| Wearable / wall skulls | `cataclysm:{aptrgangr_head,draugr_head,kobolediator_skull}` | head / curio `head` | Also provide note block sounds via `NoteBlockMixin`. Wall variants: `cataclysm:{aptrgangr_wall_head,draugr_wall_head,kobolediator_wall_skull}` | Mob drop / mined |

### Curios

| Name | ID | Slot | Effect | Source |
|---|---|---|---|---|
| Belt of Beginner | `cataclysm:belt_of_beginner` | `waist` | `+2` `talisman` curio slots | Craft |
| Belt of Monstrosity | `cataclysm:belt_of_monstrosity` | `waist` | `+2` `talisman` curio slots (raw lang key) | **No source (creative-only)** |
| Blazing Grips | `cataclysm:blazing_grips` | `hands` | 15% per equipped curio to apply Blazing Brand (3 s) on hit | Craft |
| Chitin Claw | `cataclysm:chitin_claw` | `hands` | `+0.25` entity interaction range | Clawdian drop (`cataclysm:entities/clawdian`) |
| Ring of Grudged | `cataclysm:ring_of_grudged` | `rings` | `+10` `cataclysm:additional_critical_damage` (+10% crit dmg) | `abandoned_treasure` chest |
| Berserker Soul Amulet | `cataclysm:berserker_soul_amulet` | `necklace` | `+10%` attack damage, `-25%` armor | `abandoned_treasure` chest |
| Vitality Ankh | `cataclysm:vitality_ankh` | `necklace` | `+20` `cataclysm:nature_heal` (+20% natural regen) | `desert_treasure` chest |
| Unbreakable Skull | `cataclysm:unbreakable_skull` | `talisman` | `+1` armor; negates `cataclysm:stun` (900 tick / 45 s cd) via `LivingEntityMixin` | `desert_treasure` chest |
| Sturdy Boots | `cataclysm:sturdy_boots` | `feet` | `+0.5` step height; walk on powder snow | `abandoned`, `abandoned_treasure` |
| Sticky Gloves | `cataclysm:sticky_gloves` | `hands` | Blocks Koboleton item stealing | Craft |

### Boss summoning items, locator eyes, materials, and status effects

| Name | ID | Purpose / source |
|---|---|---|
| Locator eyes (8) | `cataclysm:{abyss_eye,cursed_eye,desert_eye,flame_eye,mech_eye,monstrous_eye,storm_eye,void_eye}` | Reusable structure finders (throw `eye_of_dungeon`). Recipes modified by Eternal Hunts to require Born in Chaos items. Also used in `boss_respawner` (Monstrous, Void, Mech, Desert, Storm) |
| Summon / key items | `cataclysm:{abyssal_sacrifice,burning_ashes,necklace_of_the_desert,strange_key}` | `abyssal_sacrifice` summons Leviathan; `burning_ashes` (4 `dying_ember`) summons Ignis; `necklace_of_the_desert` (archaeology) wakes Ancient Remnant; `strange_key` (Aptrgangr) opens `door_of_seal` |
| Pet summoners / buckets | `cataclysm:{netherite_effigy,remnant_skull,abyssal_egg,netherite_ministrosity_bucket,modern_remnant_bucket,the_baby_leviathan_bucket}` | Summon/hatch or bucket the three pets |
| Boss ingots, blocks, templates | `cataclysm:{ancient_metal_ingot,ancient_metal_nugget,ancient_metal_block,black_steel_ingot,black_steel_nugget,black_steel_block,black_steel_fence,black_steel_wall,cursium_ingot,cursium_block,cursium_upgrade_smithing_template,ignitium_ingot,ignitium_block,ignitium_upgrade_smithing_template,witherite_ingot,witherite_block,enderite_ingot,enderite_block}` | Main progression metals and storage blocks; `enderite_ingot` has no source |
| Mob materials | `cataclysm:{amethyst_crab_shell,coral_chunk,crystallized_coral,crystallized_coral_fragments,dying_ember,essence_of_the_storm,koboleton_bone,lacrima,lava_power_cell,monstrous_horn,void_jaw}` | Crafting/fusion ingredients from Cataclysm bosses and mobs |
| Food items | `cataclysm:{amethyst_crab_meat,blessed_amethyst_crab_meat,lionfish}` | `amethyst_crab_meat` (6 nut / 14.4 sat) blessed on `altar_of_amethyst` (120 ticks) → `blessed_amethyst_crab_meat` (grants `blessing_of_amethyst`). `lionfish` (1 nut / 0.2 sat) |
| Music discs (9) | `cataclysm:music_disc_{ancient_remnant,ender_guardian,ignis,maledictus,netherite_monstrosity,scylla,the_cataclysmfarer,the_harbinger,the_leviathan}` | Boss drops (except `the_cataclysmfarer` from `kill_all_bosses` advancement) and Dungeon Arise chests |
| Unused / internal items | `cataclysm:{blazing_bone,blood_clot,chain_of_soul_binding,lionfish_spike,urchin_spike,void_shard}` | Projectile sprites or unreferenced `ItemInventoryOnly` |
| Spawn eggs (39) | `cataclysm:{amethyst_crab,ancient_remnant,aptrgangr,cindaria,clawdian,coral_golem,coralssus,deepling,deepling_angler,deepling_brute,deepling_priest,deepling_warlock,draugr,elite_draugr,ender_golem,ender_guardian,endermaptera,hippocamtus,ignis,ignited_berserker,ignited_revenant,kobolediator,koboleton,lionfish,maledictus,modern_remnant,netherite_ministrosity,netherite_monstrosity,royal_draugr,scylla,symbiocto,the_baby_leviathan,the_harbinger,the_leviathan,the_prowler,the_watcher,urchinkin,wadjet,octohost}_spawn_egg` | Creative-only spawn eggs |

`cataclysm:octohost_spawn_egg` spawns the Drowned Host + Symbiocto pair.

### Status effects

| Name | ID | Type and real effect |
|---|---|---|
| Abyssal Burn | `cataclysm:abyssal_burn` | Harmful: deals 1 abyssal burn dmg/tick; randomly teleports entity up to 8 blocks (chance `0.75 - HP/maxHP`) |
| Abyssal Curse | `cataclysm:abyssal_curse` | Harmful: deals 1 abyssal burn dmg every `40 >> amp` ticks |
| Abyssal Fear | `cataclysm:abyssal_fear` | Harmful: cancels all `LivingHealEvent` healing |
| Blazing Brand | `cataclysm:blazing_brand` | Harmful: `-20%` armor and `-20%` armor toughness (multiplied total); triggers Immolator crits |
| Blessing of Amethyst | `cataclysm:blessing_of_amethyst` | Beneficial: continuously clears `abyssal_burn`, `abyssal_fear`, and `darkness` |
| Bone Fracture | `cataclysm:bone_fracture` | Harmful: `-0.02` movement speed and `-0.15` attack speed (flat) |
| Curse of Desert | `cataclysm:curse_of_desert` | Harmful: marker effect |
| Ghost Form | `cataclysm:ghost_form` | Beneficial: `+40%` speed; blocks attacks, item use, and non-void damage. Applies `ghost_sickness` (7200 ticks / 6 min) when ending (**singleton `lastDuration` bug**) |
| Ghost Sickness | `cataclysm:ghost_sickness` | Harmful: prevents Cursium Chestplate cheat-death rebirth; **cannot be removed** (`preventEffectRemoval`, empty `fillEffectCures`) |
| Monstrous | `cataclysm:monstrous` | Beneficial: `+0.5` kb resistance, `+3` armor, `+2` toughness; heals 1 HP every `50 >> amp` ticks while below 50% HP |
| Stun | `cataclysm:stun` | Harmful: `-0.5` speed; cancels attacking, jumping, breaking, placing, using items, and entity/block interaction. Negated by `unbreakable_skull` |
| Wetness | `cataclysm:wetness` | Harmful: `-5%` speed; hurts water-sensitive mobs 1 magic dmg/tick; increases lightning dmg by `+20% * (amp + 1)` |

## Resources, machines and logistics

### Functional blocks, traps, and decorative families

| Name | ID | Role |
|---|---|---|
| Mechanical Fusion Anvil | `cataclysm:mechanical_fusion_anvil` | Crafts `cataclysm:weapon_fusion` recipes: `brontes`, `gauntlet_of_bulwark`, `gauntlet_of_maelstrom`, `ignitium_elytra_chestplate`, `the_immolator`, `void_assault_shoulder_weapon`, `void_forge`, `wrath_of_the_desert` (and Eternal Hunts `soul_elytra_chestplate`). Recipe: 6 witherite ingots, 2 redstone blocks, 1 anvil |
| Altar of Amethyst | `cataclysm:altar_of_amethyst` | Processes `cataclysm:amethyst_bless` recipes (only `amethyst_crab_meat` → `blessed_amethyst_crab_meat`, 120 ticks) |
| Boss summoning altars | `cataclysm:{altar_of_fire,altar_of_abyss,altar_of_void,cursed_tombstone,boss_respawner}` | `altar_of_fire` takes `burning_ashes` (Ignis); `altar_of_abyss` takes `abyssal_sacrifice` (Leviathan); `altar_of_void` auto-spawns Ender Guardian within 6 blocks; `cursed_tombstone` spawns Maledictus after 1 min cooldown; `boss_respawner` spawns its bound boss when given its matching eye |
| Dungeon locks / hazards | `cataclysm:{door_of_seal,emp,obsidian_explosion_trap_bricks,purpur_void_rune_trap_block,end_stone_teleport_trap_bricks,sandstone_falling_trap,sandstone_ignite_trap,sandstone_poison_dart_trap,pointed_icicle,goddess_statue,dungeon_block}` | `door_of_seal` opens with `strange_key`. `emp` pulses after 15 powered ticks (3–5 EMP dmg in ±5 blocks, unbreakable). Trap blocks cause explosions, Slowness IV + void runes, random teleport + Blindness, falling sand, fire, or poison darts |
| Seastone & murals | `cataclysm:{azure_seastone,azure_seastone_*,chiseled_azure_seastone,chiseled_azure_seastone_*,polished_azure_seastone,polished_azure_seastone_*,curved_azure_seastone_*}` | Sunken City/Acropolis building blocks, slabs, stairs, walls, pillars, fences, tiles, and murals (11 mural designs + 21 curved pieces) |
| End, Nether, Chorus, Stone decor | `cataclysm:{chorus_*,frosted_stone_*,obsidian_bricks,obsidian_brick_*,obsidian_pillar,obsidian_fence,polished_obsidian,polished_obsidian_*,chiseled_obsidian_bricks,purpur_tiles,purpur_tile_*,purpur_wall,chiseled_purpur_block,polished_end_stone,polished_end_stone_*,end_stone_pillar,chiseled_end_stone_bricks,stone_tiles,stone_tile_*,stone_pillar,chiseled_stone_brick_pillar,prismarine_brick_*,quartz_brick_wall,blackstone_pillar,polished_sandstone,void_crystal,void_infused_end_stone_bricks,void_lantern_block,void_purpur_tiles,void_stone}` | Structural building blocks mined from Cataclysm dungeons or crafted/stonecut |

## Technical behaviour

- **Mixins** (`cataclysm.mixins.json`):
  - `FoodDataMixin`: scales vanilla natural hunger regeneration by `1 + cataclysm:nature_heal / 100`.
  - `ItemMixin`: protects `cataclysm:explosion_immune_item` dropped items from explosions.
  - `LivingEntityMixin`: cancels `canAttack` while stunned; intercepts `cataclysm:stun` on players wearing `unbreakable_skull` (45 s cooldown).
  - `No{BasaltColumns,Deltas,Geode,Lakes,MagmaBlock,MultifaceGrowthFeature,Ore}InStructuresMixin`: prevents vanilla worldgen features from overwriting tagged Cataclysm structures.
  - `NoteBlockInstrumentMixin` / `NoteBlockMixin`: adds custom note block instruments for `Cataclysm_Skull_BlockEntity`.
  - Client: `HumanoidArmorLayerMixin` (post-render layer for `LayerArmorPostRender` armors like Cursium Chestplate) and `HumanoidModelMixin` (fires `EventPosePlayerHand`).
- **Custom attributes**: `cataclysm:additional_critical_damage` (added to vanilla crit multiplier in `ServerEventHandler.onCriticalAttack`), `cataclysm:eat_speed` (divides eating duration by `1 + eat_speed / 100`), `cataclysm:nature_heal` (natural regen % multiplier).
- **Player data attachments** (`ModDataAttachments`): `hook_falling`, `charge_attachment`, `render_rush_attachment`, `tidal_tentacle_attachment`, `parry_attachment`.

## Integrations

| Mod | Connection |
|---|---|
| [Lionfish API](lionfish-api.md) | Hard dependency (animation system, `StandOnFluidEvent`) |
| [Curios](curios.md) | Hard dependency (10 curios across `waist`, `hands`, `rings`, `necklace`, `talisman`, `feet`, plus 3 head skulls) |
| [Armageddon](armageddon.md) | 13 weapons in `elvenite_tools`, Ignitium/Cursium in `elvenite_armor`; bosses not exempt from Hardmode |
| [Eternal Hunts](eternal-hunts-cataclysm-mowzies-mobs-born-in-chaos.md) | Rewrites 14+ Cataclysm recipes to require [Born in Chaos](born-in-chaos.md) items; adds `eternal_hunts:soul_elytra_chestplate` fusion recipe |
| [Born in Chaos](born-in-chaos.md) | Supplies ingredients for eyes/templates/gear; smiths `cataclysm:monstrous_helm` into `dark_metal_armor_helmet` |
| [Mowzie's Cataclysm](mowzies-cataclysm.md), [Cataclysm's Rise](cataclysms-rise.md) | Reuse `cataclysm:eye_of_dungeon`; both overwrite its renderer (stripping eye trail colors) |
| [Cataclysm Nouveau](cataclysm-nouveau.md), [Cataclysm of Chaos](cataclysm-of-chaos.md), [Cataclysm Spellbosses](cataclysm-spellbosses.md), [Apothic Cataclysm](apothic-cataclysm.md), [Simply Swords: Cataclysm](simply-swords-cataclysm.md), [Cataclysm Epic Fight Stun Compat](cataclysm-epicfight-stun-compat.md) | Direct content/balance addons (84 `cataclysm_nouveau` glyph recipes, 81 `simplycataclysm` recipes, 4 `cataclysm_of_chaos` loot caches, 3 `cataclysm_spellbosses` recipes) |
| [Modular Golems](modulargolems.md), [Theoretical Sciences](theoretical-sciences.md), [Botany Pots](botany-pots.md), [Create: Dragons Plus](create-dragons-plus.md), [When Dungeons Arise](when-dungeons-arise.md), [Epic Fight](epic-fight-mod.md), [Integrated Superheroes](integrated-superheroes.md), [AdvancedAE](advancedae.md) | Cross-mod recipe/loot/attribute ties (`modulargolems` 94 recipes, `theoreticalsciences` 63 recipes, `epicfight` poise/stamina stats, `integrated_superheroes` ability damage modifiers, `when-dungeons-arise` music discs & arrows) |
| [Structurify](structurify.md), [BiomeSpy](biomespy.md), [Easy NPC: Core](easy-npc-core.md) | Doubles structure spacing; alters eye structure search order; supports Doppler models for 6 Cataclysm mobs |

## Needs a runtime test

- Confirm whether `Void_Assault_SHoulder_Weapon` really uses a 5 s cooldown instead of 8 s in play.
- Confirm whether `cataclysm:eye_of_dungeon` trails are invisible in this pack due to the Mowzie's Cataclysm / Cataclysm's Rise renderer override.
- Confirm whether `EffectGhostForm.lastDuration` causes missed `ghost_sickness` when two entities lose Ghost Form close together.

## Evidence

- Jar `L_Ender's Cataclysm 1.21.1-3.33.jar` (`sha1:f0310277167c82fd16a5c2bab220b5c5c262f133`), `.cache/mod-reference/server-config/cataclysm-common.toml`.
- Boss caps & DPS bucket bug: `LLibrary_Boss_Monster.java:110-124`, `IABoss_monster.java:162-176`.
- Boss respawner / summoning / world gates: `Boss_Respawn_Spawner_Block.java`, `AltarOfFire_Block_Entity.java`, `AltarOfAbyss_Block_Entity.java`, `AltarOfVoid_Block_Entity.java`, `Cursed_tombstone_Entity.java`, `Door_of_Seal_Block.java`, `CMWorldData.java`, `Ignis_Entity.java:2755-2766`, `The_Leviathan_Entity.java:1151`, `Ignited_Berserker_Entity.java:221-228`, `Coral_Golem_Entity.java:143-152`, `Deepling_Priest_Entity.java:123`, `Deepling_Warlock_Entity.java:118`.
- Structure placements: `Burning_Arena_Structure.java:165`, `RuinedCitadelStructure.java:228`, runtime `structure_sets.json`.
- Pets: `Netherite_Ministrosity_Entity.java`, `Modern_Remnant_Entity.java`, `The_Baby_Leviathan_Entity.java`.
- Gear, curios, effects, events, mixins: `ServerEventHandler.java`, `ModItems.java`, `ModEffect.java`, `EffectGhostForm.java`, `Void_Assault_SHoulder_Weapon.java:46`, `Ignitium_Armor.java`, `Cursium_Armor.java`, `Bloom_Stone_Pauldrons.java`, `Monstrous_Helm.java`, `cataclysm.mixins.json`, `LivingEntityMixin.java`, `FoodDataMixin.java`, `ItemMixin.java`, `NoteBlockInstrumentMixin.java`.
- Pack overrides: `pack/kubejs/server_scripts/armageddon_gear_tags.js:70-79`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:334-343,443-450,572-578`, runtime `recipes.json` and `loot.json`.
