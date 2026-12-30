+++
path = "mods/companions-mod.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# companions-mod

Companions! (`companions`, `companions-neoforge-1.21.1-1.3.9.jar`, `both` sides) adds 5 structures, 28 entities (including tameable companions, the `illager_golem` raid mob, and the two-phase `sacred_pontiff` boss), 43 projectile/helper entities, 4 status effects, and 75 items/blocks (magic books, Tesla network blocks, Soul Furnace, Frog Bonanza, coins, and 3 armor/weapon sets).

Required dependencies: `knightlib` (`[2.0.0,)`). No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `companions` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **No Armageddon locks:** None of `crystallized_blood_*`, `holy_robe_*`, `mage_*`, or `netherite_dagger` are gated in `armageddon_gear_tags.js`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/companions/{structure_toggle_config,structure_placement_config}.json5` enable all 5 structures (pre-Structurify `40/10`, `80/10`, `50/20`, `80/30`, `26/5`; runtime doubled to `80/20`, `160/20`, `100/40`, `160/60`, `52/10`).
- **Default config (`.cache/mod-reference/server-config/companions.toml`):** 824 lines; all `*_KEEP_CHUNK_LOADED = true`, `SPELLS_GRIEF_WORLD = true`, `COMPANIONS_ATTACK_HOSTILES_PROACTIVELY = false`, `BONANZA_3_SKULL_DROP_ENTITIES = "minecraft:warden, 1"`, `PRESERVE_ENCHANTMENTS_ON_CRAFT = true`, `DEMON_FLESH_DROP_RATE = 0.2`, `RESPAWN_TOTEM_CHARGES = 5`, `STRUCTURE_CHEST_LOOT_FILL_CHANCE = 0.45`, `SOUL_FURNACE_CONSTANT_MAX_CHARGES = false`.

### Problems found

- **All companions force-load chunks by default:** All 11 `*_KEEP_CHUNK_LOADED` config flags default to `true`, calling `ServerLevel.setChunkForced(x, z, true)` in `CompanionEntity.java:98-128`. Worth monitoring for dedicated-server chunk count and TPS.
- **Frog Bonanza can spawn a Warden anywhere:** `BONANZA_3_SKULL_DROP_ENTITIES = "minecraft:warden, 1"` (and `SPELLS_GRIEF_WORLD = true` lets spell explosions break blocks).
- **Odd-wave Raid injection:** `IllagerGolemRaidMixin` adds 1 `companions:illager_golem` to every odd-numbered vanilla Raid wave.
- **Shared structure salt:** `companions_babayaga`, `companions_factory`, and `companions_teddytower` all share `salt: 168272323` in jar and Cristel Lib placement configs.
- **Legacy `#forge:` biome tags in config:** `Spawn Rates` (`WILD_ANTLION_SPAWN`, `CORNELIUS_SPAWN`, `GOLDEN_ALLAY_SPAWN`) list `#forge:is_desert` / `#forge:is_swamp` alongside vanilla biome IDs.
- **Code-only items show empty `obtain` in TSV:** 10 non-egg items (`antlion_fur`, `mutant_flesh`, `relic_gold`, `old_cloth`, 6 `book_*`) are awarded/dropped purely in Java, and `eternal_fire` is a block placed by `eternal_lighter`.
- **Placeholder URLs in `neoforge.mods.toml`:** Commented-out `example.invalid` issue/update/display URLs remain in `META-INF/neoforge.mods.toml`.

## Technical behaviour

- **Mixins (`companions.mixins.json`, 10 common + 2 client):**
  - `EntityPhantomEffectMixin`: Returns `isInvisible() = true` for entities with `companions:phantom`.
  - `MobMixin`: Blocks `Mob.setTarget` and clears existing targets that have `companions:phantom`.
  - `IllagerGolemRaidMixin`: Spawns 1 `illager_golem` on every odd Raid wave (`(wave & 1) != 0`).
  - `PlayerInteractOnMixin`: Gives `HolyPorcelainPottery` priority on entity right-click interactions.
  - `SmithingTrimRecipeMixin`: Disables smithing trims on all `GeckoArmorItem`s.
  - `StructureMixin`: Filters structure biomes against `companions.toml` at runtime and vertically relocates `companions_tent` (`Y 32–100`) to a dry, open Nether site.
  - Accessors: `FallingBlockEntityAccessor`, `JigsawStructureAccessor`, `LevelAccessor`, `ProjectileAccessor`, plus client `RenderStateShardAccessor`, `RenderTypeAccessor`.
- **Sacred Pontiff (`SacredPontiffEntity.java`):** Phase 1 (`225` HP, `7` dmg) transitions via `stateMachine()` to Phase 2 `"His Holiness"` (`350` HP, `9` dmg). At `deathTime >= 153`, drops `2–9` `relic_gold` and `2–9` `old_cloth`. Respawnable with `minecraft:nether_star` on a `RespawnTotemBlock` (`relic_gold` respawns `mankh`, `old_cloth` respawns `cloak`).
- **Other Java-only item paths:**
  - `antlion_fur`: Shearing furred `AntlionEntity` (`1–3`, `AntlionEntity.java:560`).
  - `mutant_flesh`: Dropped (`1–2`) by `TeddyEntity` during its mutation interaction (`TeddyEntity.java:573`).
  - 6 magic books: Awarded 50/50 in pairs by `MinionEntity` (`MinionEntity.java:149-198`): `{book_fire_mark,book_brace}`, `{book_heal_ring,book_stone_spikes}`, `{book_ice_shard,book_ice_tornado}`.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Baba Yaga | `companions:companions_babayaga` | `minecraft:jigsaw`, `surface_structures`, spacing `80/20` | Pre-Structurify `40/10` (`salt 168272323`), `swamp`; places `hostile_puppet_glove`. |
| Factory | `companions:companions_factory` | `minecraft:jigsaw`, `surface_structures`, spacing `160/20` | Pre-Structurify `80/10` (`salt 168272323`), `plains`; places `broken_dinamo`. |
| Monkey Temple | `companions:companions_monkey_temple` | `minecraft:jigsaw`, `surface_structures`, spacing `100/40` | Pre-Structurify `50/20` (`salt 987654321`), `jungle`; places `sacred_pontiff`. |
| Teddy Tower | `companions:companions_teddytower` | `minecraft:jigsaw`, `surface_structures`, spacing `160/60` | Pre-Structurify `80/30` (`salt 168272323`), `dark_forest`; places `teddy`. |
| Nether Tent | `companions:companions_tent` | `minecraft:jigsaw`, `underground_structures`, spacing `52/10` | Pre-Structurify `26/5` (`salt 2143658709`), `nether_wastes`; relocated to dry open site (`Y 32–100`) by `StructureMixin`, places `hostile_imp`. |

## Creatures and NPCs

| Group | IDs | Stats & Spawn |
| --- | --- | --- |
| Boss | `companions:sacred_pontiff` | 225 HP / 7 dmg (Phase 2 His Holiness: 350 HP / 9 dmg); `companions_monkey_temple`. Drops `relic_gold` + `old_cloth`. |
| Wild / structure mobs | `companions:{broken_dinamo,cornelius,golden_allay,hostile_imp,hostile_puppet_glove,illager_golem,teddy,wild_antlion}` | `wild_antlion` (50 HP, desert); `cornelius` (70 HP, swamp/mangrove); `golden_allay` (15 HP, swamp/mangrove); `illager_golem` (40 HP, odd Raid waves); `hostile_imp` (35 HP, tent); `broken_dinamo` (50 HP, factory); `hostile_puppet_glove` (160 HP, babayaga); `teddy` (70 HP, teddytower). |
| Companions & summons | `companions:{antlion,bubble_frog,cloak,croissant_dragon,dinamo,ember_pole,ender_frog,firework_toad,living_candle,mankh,minion,nether_bullfrog,puppet,puppet_glove,shade_bat,shade_bat_part,shade_maw,shade_sword,soul_mage}` | Tamed/summoned companions (7–100 HP; `shade_bat_part` 11.67 HP). See `companions.toml` for blood/holy/mutant phase multipliers. |
| Projectiles & FX (`entity-other`) | `companions:{antlion_sand_projectile,big_ice_shard_projectile,black_hole_projectile,blood_slash_projectile,blood_tornado_projectile,blue_orb_projectile,blue_star_explosion,blue_star_explosion_center,bonanza_anvil,brace_projectile,cake_cream_trigger_projectile,fire_geiser_projectile,fire_mark_projectile,fire_mark_ring_projectile,fire_ray_beam_entity,fire_ray_piece_projectile,floor_cake_cream_projectile,frog_egg_projectile,frog_heal_projectile,frog_levitate_projectile,generic_trigger_projectile,heal_ring_projectile,holiness_naginata,holiness_star,holy_ring_projectile,laser,laser_ring,magic_ray_circle_projectile,magic_ray_piece_projectile,needle_projectile,pontiff_fire_ring,red_star_explosion,red_star_explosion_center,respawn_totem_ring_projectile,scroll,shade_altar_upgrade_halo,shade_maw_landing_ring,shade_sword_impact,small_ice_shard_projectile,soul_mage_book,stake_projectile,stone_spike_projectile,tornado_projectile}` | 43 projectile, beam, ring, and effect helper entities. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Electroshock | `companions:electroshock` | Tesla / Dinamo status effect. |
| Fire Mark | `companions:fire_mark` | Spell status effect. |
| Phantom | `companions:phantom` | Grants `isInvisible() = true` and prevents/clears `Mob` targeting (`EntityPhantomEffectMixin`, `MobMixin`). |
| Voodoo | `companions:voodoo` | Puppet / needle status effect. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Crystallized Blood set | `companions:crystallized_blood_{axe,boots,chestplate,helmet,leggings,scythe,sword}` | Crafted with `crystallized_blood`; includes Epic Fight + Integrated Superheroes modifiers. Scythe has 15% lifesteal. |
| Holy Robe & Mage sets | `companions:{holy_robe_coat,holy_robe_leggings,holy_robe_mask,mage_coat,mage_hat,mage_leggings,mage_staff}` | Holy Robe: 7%/piece damage reduction + 10% fire ring chance + ability damage bonuses. Mage: 10%/piece magic DR + 15%/piece book cooldown reduction. |
| Weapons & tools | `companions:{blade_arm,cannon_arm,eternal_lighter,hourglass,mutant_arm,needle,netherite_dagger,shadow_bell,whip_arm,wrench}` | `netherite_dagger`: 1300 dur, +3 AD, -2 AS. `eternal_lighter` places `eternal_fire`. |
| Magic books | `companions:book_{black_hole,brace,fire_mark,heal_ring,ice_shard,ice_tornado,magic_ray,naginata,stone_spikes}` | `book_black_hole` and `book_magic_ray` in dungeon chests; `book_naginata` crafted; other 6 from `MinionEntity`. |
| Materials, food & coins | `companions:{antlion_fur,big_bread,copper_coin,croissant_dragon_chocolate_armor,croissant_dragon_strawberry_armor,croissant_dragon_vanilla_armor,crystallized_blood,demon_flesh,end_coin,eternal_fire,mutant_flesh,nether_coin,netherite_chains,old_cloth,relic_gold,saint_klimt_music_disc,soul_gem}` | `demon_flesh` drops from `hostile_imp`/ghast/piglin; `antlion_fur` (shear), `mutant_flesh` (Teddy), `old_cloth`/`relic_gold` (Sacred Pontiff). |
| Blocks & stations | `companions:{croissant_egg_block,empty_puppet_block,frog_bonanza_block,holy_porcelain_pottery,plasma_lamp_block,porcelain_pottery,recall_platform_block,respawn_totem_block,shade_bat_altar,shade_maw_altar,shade_sword_altar,soul_furnace_block,tesla_coil_block,voltaic_pillar_block,voltaic_relay_block}` | `holy_porcelain_pottery` captures entities ≤ 2.0 bbox (blacklists dragon/wither/warden); `frog_bonanza_block` gambles coins. |
| Spawn eggs | `companions:*_spawn_egg` | 10 creative spawn eggs (`broken_dinamo`, `cornelius`, `golden_allay`, `hostile_imp`, `hostile_puppet_glove`, `illager_golem`, `living_candle`, `sacred_pontiff`, `teddy`, `wild_antlion`). |

## Integrations

- **Dependencies:** `knightlib`.
- **Mod attributes:** Crystallized Blood, Holy Robe, Mage, and `netherite_dagger` carry Epic Fight stamina/poise modifiers; Crystallized Blood and Holy Robe also carry `integrated_superheroes:ability_damage`.
- **Loot cross-links:** `saint_klimt_music_disc` loots in Dungeons Arise mines (+3).

## Needs a runtime test

- Monitor dedicated-server chunk loading from `*_KEEP_CHUNK_LOADED = true` when players tame multiple companions, and verify whether `BONANZA_3_SKULL_DROP_ENTITIES` (Warden) or `SPELLS_GRIEF_WORLD` need disabling in `pack/config/companions.toml`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/companions-mod/main/dev/xylonity/companions/`: `mixin/{EntityPhantomEffectMixin,IllagerGolemRaidMixin,MobMixin,PlayerInteractOnMixin,SmithingTrimRecipeMixin,StructureMixin}.java`, `common/entity/CompanionEntity.java`, `common/entity/hostile/SacredPontiffEntity.java`, `common/entity/companion/{AntlionEntity,MinionEntity,TeddyEntity}.java`, `common/block/RespawnTotemBlock.java`.
- Jar metadata & data: `companions-neoforge-1.21.1-1.3.9.jar` (`META-INF/neoforge.mods.toml`, `data/companions/worldgen/structure_set/*.json`).
- Configs: `.cache/mod-reference/server-config/companions.toml`, `cristellib/companions/*.json5`.
- Runtime data: `docs/mods/reference/data/companions-mod.tsv`.
