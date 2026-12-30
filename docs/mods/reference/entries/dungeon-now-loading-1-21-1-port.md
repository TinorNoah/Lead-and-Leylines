+++
path = "mods/dungeon-now-loading-1-21-1-port.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Dungeon Now Loading Tricky Trials Port

Dungeon Now Loading (`dungeonnowloading`, `dungeonnowloading-neoforge-1.21.1-2.11.6.jar`, `both` sides) adds two major dungeons — the surface **Labyrinth** and underground **Temple of Duality** — plus three bosses (`chaos_spawner`, `fairkeeper_boros`, `fairkeeper_ouros`), 11 enchantments, the `vertex_transmission` mob effect, and dungeon gear. It registers 186 TSV IDs: 3 blocks, 1 effect, 11 enchantments, 16 entities, 11 `entity-other` entries, 142 items, and 2 structures.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Server config (`.cache/mod-reference/server-config/dungeonnowloading-server.toml`):**
  - **General & PvP:** `toggle_helpful_tooltip = true`, `toggle_destructive_blocks = false`, `toggle_pvp = false`.
  - **Boss scaling & reset:** `toggle_multiplayer_scaling = true` (`multiplayer_boss_health_scale = 0.5`, `multiplayer_boss_attack_scale = 0.0`, `multiplayer_boss_exhaustion_scale = 0.5`, `toggle_multiplayer_boss_loot = true`), `boss_health_scale = 1.0`, `boss_damage_scale = 1.0`, `boss_exhaustion_scale = 1.0`, `toggle_boss_reset = true`, recall scaling all `0.25`, `dungeon_mob_health_scale = 1.0`, `dungeon_mob_attack_scale = 1.0`.
- **Cristel Lib structure placement (`.cache/mod-reference/server-config/cristellib/dungeonnowloading/`):** Both structures enabled (`labyrinth = true`, `temple_of_duality = true`). Placement config sets `labyrinth` to `spacing: 80, separation: 20` (salt `269766545`) and `temple_of_duality` to `spacing: 64, separation: 16` (salt `83979417`), half the `160/40` and `128/32` spacing reported from the jar in `dungeon-now-loading-1-21-1-port.tsv`.
- **Empty `obtain` items (38 in TSV):** Includes 8 spawn eggs (`spawn_egg_*`), boss/dungeon structural items (`chaos_spawner_*`, `fairkeeper_chest`, `fairkeeper_serpent_caller`, `fairkeeper_spawner`, `spawn_node`, `spikes`, `vertex_pillar`), admin/debug items (`dnl_logo`, `dungeon_director`, `zone_wand`), and misc drops/unlinked items (`book_pile`, `durite_queller`, `eye_of_the_storm`, `gold_ingot_pile`, `great_experience_bottle`, `iron_ingot_pile`, `item_scraps`, `mending_aura`, `mendstone_chalk_mark`, `music_disc_aotsugi`, `stone_preserver`, `wind_jade`).

### Problems found

- **Direct vanilla diamond ore loot table overrides:** Replaces `data/minecraft/loot_table/blocks/diamond_ore.json` and `data/minecraft/loot_table/blocks/deepslate_diamond_ore.json` wholesale instead of using a NeoForge Global Loot Modifier. Mining with `dungeonnowloading:mendstone_pickaxe` drops `dungeonnowloading:durite` (with Fortune `ore_drops`); otherwise it delegates to `dungeonnowloading:vanilla/blocks/{diamond_ore,deepslate_diamond_ore}` (both present in jar). Any other mod replacing vanilla diamond ore loot tables will conflict.
- **16 vanilla-namespace stonecutting recipes & advancements:** Ships 16 stonecutting recipes under `data/minecraft/recipe/*_stonecutting.json` plus matching `data/minecraft/advancement/recipes/building_blocks/` entries.
- **Static `HashMap` leak in `VertexTransmissionEffect.java`:** Tracks entities in 4 static `HashMap<UUID, ...>` fields; `cleanup(entity)` removes 3 of them but omits `isNoConnectionBeamDamageCaseMap` (lines `18-21,87-97`).
- **Broken client asset references (`docs/mods/configs.md:61`):** Noted among mods shipping missing/misnamespaced client assets.
- **Commented placeholder URLs:** `META-INF/neoforge.mods.toml` retains commented-out `example.invalid` URLs.

## Technical behaviour

- **Mixins (33 common + 22 client):**
  - `dungeonnowloading.neoforge.mixins.json`: 30 common (block destroy/place/explosion/container/anvil/structure/break-protection/entity hooks) and 21 client (block-entity renderers, player/HUD/music/title-screen/`MaxHealthAttributeMixin`).
  - `dungeonnowloading.mixins.json`: 3 common (`FireBlockAccessor`, `inventory.AnvilMenuMixin`, `items.ItemStackBreakProtectionMixin`) and 1 client (`MixinMinecraft`).
- **Bosses (code-verified):**
  - **`chaos_spawner` (`ChaosSpawnerEntity.java`):** `300` HP, `20` attack dmg, `8.0` armor toughness, `1.0` knockback resistance, `xpReward = 500`, purple boss bar, loot table `data/dungeonnowloading/loot_table/entities/chaos_spawner.json`.
  - **`fairkeeper_boros` (`FairkeeperBorosEntity.java`):** `500` HP (+ `75.0` armor health), `20` attack dmg, `1.5` attack knockback, `0.4` speed, `30` follow range, `1.0` knockback resistance, `xpReward = 0`.
  - **`fairkeeper_ouros` (`FairkeeperOurosEntity.java`):** `500` HP, `20` attack dmg, `1.5` attack knockback, `0.4` speed/flying speed, `30` follow range, `1.0` knockback resistance, `xpReward = 0`.
  - Fairkeeper Serpent loot tables live under `data/dungeonnowloading/loot_table/entities/fairkeeper_serpent_caller/{common,boros,ouros}.json`.
- **`vertex_transmission` (`VertexTransmissionEffect.java`):** Harmful mob effect (`15073280`) that links affected entities into `VertexNode` beams dealing `1.0` magic damage per connection every `10` ticks.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Structures | `dungeonnowloading:{labyrinth,temple_of_duality}` | `labyrinth` (surface, 40 biomes; Cristel Lib `80/20`, TSV jar `160/40`), `temple_of_duality` (underground, 16 biomes; Cristel Lib `64/16`, TSV jar `128/32`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Living entities & bosses | `dungeonnowloading:{ballista_golem,broken_garhold,chaos_spawner,copper_creep,fairkeeper_boros,fairkeeper_boros_part,fairkeeper_ouros,fairkeeper_ouros_part,fairkeeper_serpent_caller,garhold,hollow,repulsor,scuttle,sealed_chaos,spawner_carrier,whimper}` | 16 entities incl. `chaos_spawner` (300 HP), `fairkeeper_boros` (500 HP), `fairkeeper_ouros` (500 HP), `ballista_golem` (100 HP), `spawner_carrier` (100 HP), `scuttle` (50 HP), `garhold` (35 HP); full stats in `dungeon-now-loading-1-21-1-port.tsv`. |
| Projectiles & misc (`entity-other`) | `dungeonnowloading:{ballista_arrow,borus_arrow,chaos_spawner_projectile,flame_projectile,great_experience_bottle,seeping_soul,special_item_entity,vertex_arrow_projectile,vertex_domain_projectile,vertex_orb_projectile,vertex_pillar_projectile}` | 11 `entity-other` entries; full list in `dungeon-now-loading-1-21-1-port.tsv`. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effect | `dungeonnowloading:vertex_transmission` | Harmful beam-linking effect (`1.0` magic dmg per connection every `10` ticks). |
| Enchantments | `dungeonnowloading:{amplification,arc_shot,break_protection,durable,gigantism,nullification,overworked,pack_blessing,pulse_shot,reckless,sacrifice}` | 11 enchantments (`amplification` max 4, `overworked` max 5, `durable`/`reckless`/`sacrifice` max 3, `arc_shot`/`pulse_shot` max 2, rest max 1); targets in `dungeon-now-loading-1-21-1-port.tsv`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Blocks | `dungeonnowloading:{ballista_golem_statue_part,cobblestone_pebbles,mossy_cobblestone_pebbles}` | 3 blocks in TSV; full stats in `dungeon-now-loading-1-21-1-port.tsv`. |
| Items (1) | `dungeonnowloading:{amethyst_stone_notch,ballista_golem_statue,book_pile,bordered_stone,catalyzed_redstone,chaos_spawner_barrier_center,chaos_spawner_barrier_edge,chaos_spawner_barrier_vertex,chaos_spawner_broken_diamond_edge,chaos_spawner_broken_diamond_vertex,chaos_spawner_broken_edge,chaos_spawner_diamond_edge,chaos_spawner_diamond_vertex,chaos_spawner_edge,chaotic_hexahedron,chiseled_coiling_stone_pillar,chorus_stone_notch,coal_stone_notch,cobblestone_pebble,coiling_stone_pillar,coiling_stone_pillar_capital,coiling_stone_pillar_slab,coiling_stone_pillar_stairs,coiling_stone_pillar_wall,combustion_cell,copper_detonator,copper_stone_notch,cracked_stone_tiles,diamond_stone_notch,dnl_logo,dueling_stone_emblem,dungeon_banner_chaos_spawner,dungeon_banner_experience_bottle,dungeon_banner_garhold_upsidedown,dungeon_banner_hollow,dungeon_banner_skull_of_chaos,dungeon_banner_spawner_black,dungeon_banner_spawner_blue,dungeon_banner_spawner_carrier,dungeon_banner_spawner_green,dungeon_banner_spawner_magenta,dungeon_banner_spawner_purple,dungeon_banner_whimper_lantern,dungeon_director,dungeon_wall_torch}` | 142 items; full stats in `dungeon-now-loading-1-21-1-port.tsv`. |
| Items (2) | `dungeonnowloading:{durite,durite_cluster,durite_queller,echo_stone_notch,emerald_stone_notch,explosive_barrel,eye_of_the_storm,fairkeeper_chest,fairkeeper_serpent_caller,fairkeeper_spawner,fierce_fairkeeper_chest,glowstone_stone_notch,gold_ingot_pile,gold_stone_notch,great_experience_bottle,iron_ingot_pile,iron_stone_notch,item_scraps,labyrinth_trophy,lapis_stone_notch,large_durite_bud,life_stealer,medium_durite_bud,mending_aura,mending_table,mendstone,mendstone_chalk,mendstone_chalk_mark,mendstone_pickaxe,moss,mossy_cobblestone_pebble,music_disc_aotsugi,music_disc_broken_aotsugi,music_disc_clash_of_duality_boros,music_disc_clash_of_duality_ouros,music_disc_clash_of_duality_pythonic_overdrive,music_disc_hellspawn,netherite_stone_notch,overcharged_redstone_block,player_statue,polished_stone,prismarine_stone_notch,puzzling_stone_emblem,quartz_stone_notch,redstone_chip}` | 142 items; full stats in `dungeon-now-loading-1-21-1-port.tsv`. |
| Items (3) | `dungeonnowloading:{redstone_circuit,redstone_core,redstone_idol,redstone_lane_i,redstone_lane_l,redstone_lane_t,redstone_stone_notch,redstone_suppressor,repulsor,rotator_pressure_plate,scepter_of_sealed_chaos,scorcher,scuttle_statue,signal_gate,signaling_stone_emblem,skull_of_chaos,small_durite_bud,soul_cloth,soul_scorcher,soul_silk,spawn_egg_ballista_golem,spawn_egg_chaos_spawner,spawn_egg_garhold,spawn_egg_hollow,spawn_egg_scuttle,spawn_egg_sealed_chaos,spawn_egg_spawner_carrier,spawn_egg_whimper,spawn_node,spawner_blade,spawner_boots,spawner_chestplate,spawner_fragment,spawner_frame,spawner_helmet,spawner_leggings,spawner_sword,spikes,stone_notch,stone_preserver,stone_tile_slab,stone_tile_stairs,stone_tile_wall,stone_tiles,temple_of_duality_trophy}` | 142 items; full stats in `dungeon-now-loading-1-21-1-port.tsv`. |
| Items (4) | `dungeonnowloading:{vertex_bow,vertex_pillar,wind_jade,wise_fairkeeper_chest,wooden_wall_platform,wooden_wall_rack,zone_wand}` | 142 items; full stats in `dungeon-now-loading-1-21-1-port.tsv`. |

## Integrations

- **Structure placement:** [cristel-lib](cristel-lib.md) manages both `labyrinth` and `temple_of_duality` placement/toggle configs.

## Needs a runtime test

- Verify `minecraft:diamond_ore` and `minecraft:deepslate_diamond_ore` still drop modded/expected items (and `dungeonnowloading:durite` with `mendstone_pickaxe`) with no loot-table override conflict.
- Confirm `toggle_multiplayer_scaling` and `toggle_multiplayer_boss_loot` behave cleanly in multi-player boss fights.
- Verify whether Cristel Lib's `80/20` and `64/16` placement overrides actually take precedence over the jar's `160/40` and `128/32` values.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/dungeon-now-loading-1-21-1-port/main/`: `entity/boss/{ChaosSpawnerEntity,FairkeeperBorosEntity,FairkeeperOurosEntity}.java`, `potion/VertexTransmissionEffect.java`.
- Jar metadata & data: `dungeonnowloading-neoforge-1.21.1-2.11.6.jar` (`META-INF/neoforge.mods.toml`, `dungeonnowloading{,.neoforge}.mixins.json`, `data/minecraft/loot_table/blocks/{diamond_ore,deepslate_diamond_ore}.json`, `data/dungeonnowloading/loot_table/vanilla/blocks/{diamond_ore,deepslate_diamond_ore}.json`, `data/minecraft/recipe/*_stonecutting.json`).
- Configs: `.cache/mod-reference/server-config/dungeonnowloading-server.toml`, `.cache/mod-reference/server-config/cristellib/dungeonnowloading/structure_{placement,toggle}_config.json5`.
- Runtime data: `docs/mods/reference/data/dungeon-now-loading-1-21-1-port.tsv` (186 rows).
