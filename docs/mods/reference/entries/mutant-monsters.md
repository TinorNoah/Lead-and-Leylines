+++
path = "mods/mutant-monsters.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# mutant-monsters

Mutant Monsters (`mutantmonsters`, `MutantMonsters-v21.1.1-1.21.1-NeoForge.jar`, `both` sides) adds boss-sized mutant versions of vanilla mobs (Creeper, Enderman, Skeleton, Snow Golem, Zombie), the Spider Pig, Creeper Minions, the Chemical X mutation potion, and mutant-drop weapons/armor (Hulk Hammer, Endersoul Hand, Creeper Shard, Mutant Skeleton armor).

Required dependencies: `puzzleslib`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `mutantmonsters` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default configs:**
  - `.cache/mod-reference/server-config/mutantmonsters-common.toml`: `mutant_{enderman,zombie,skeleton,creeper}_spawn_weight = 0.05` (percent of vanilla creeper spawn weight across biomes where their vanilla counterparts spawn).
  - `.cache/mod-reference/server-config/mutantmonsters-server.toml`: `endersoul_hand_teleport_distance = 256`; `mutant_x_conversions` maps `creeper`, `enderman`, `skeleton`, `snow_golem`, `zombie`, and `pig` (`spider_pig`).

### Problems found

- **No Armageddon tier lock:** `mutantmonsters:hulk_hammer` (`+8` AD, `+200` Epic Fight poise dmg), `mutantmonsters:endersoul_hand` (`256`-block teleport), and `mutant_skeleton_*` armor are not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.

## Technical behaviour

- **Mixins (`mutantmonsters.common.mixins.json`):**
  - `ItemStackMixin`: cancels explosion damage in `ItemStack.canBeHurtBy` for items carrying `EXPLOSION_RESISTANT_DATA_COMPONENT_TYPE` (including `creeper_shard`, `endersoul_hand`, and `hulk_hammer`).
  - `LootContextParamSetsAccessor` & `RavagerAccessor`: field accessors only.
- **Chemical X (`mutantmonsters:chemical_x`):** Converts `creeper`, `enderman`, `skeleton`, `snow_golem`, `zombie`, and `pig` (`spider_pig`); otherwise explodes and damages the target.
- **In-world item drops:** `creeper_shard` and `endersoul_hand` are obtained from the mod's in-world interactions (charged `creeper_minion_egg` / `endersoul_fragment` and `PlayerEventsHandler` repair logic) rather than standard loot tables; `mutant_skeleton_*` pieces drop via part-specific loot tables (`entities/mutant_skeleton/*`).

## Bosses, raids and events

| Name | ID | Stats | Spawn | Drops |
| --- | --- | --- | --- | --- |
| Mutant Enderman | `mutantmonsters:mutant_enderman` | 200 HP, 7 dmg | 339 biomes (`0.05` weight) | `entities/mutant_enderman` (drops `endersoul_fragment` / `endersoul_hand`). |
| Mutant Skeleton | `mutantmonsters:mutant_skeleton` | 150 HP, 3 dmg | 295 biomes (`0.05` weight) | `entities/mutant_skeleton/*` (limb, pelvis, rib, shoulder pad, skull). |
| Mutant Zombie | `mutantmonsters:mutant_zombie` | 150 HP, 12 dmg | 288 biomes (`0.05` weight) | `entities/mutant_zombie` (`hulk_hammer`). |
| Mutant Creeper | `mutantmonsters:mutant_creeper` | 120 HP, 5 dmg | 289 biomes (`0.05` weight) | `entities/mutant_creeper` (`creeper_minion_egg` / `creeper_shard`). |

## Creatures and NPCs

| Name | ID | Stats | Notes | Drops |
| --- | --- | --- | --- | --- |
| Mutant Snow Golem | `mutantmonsters:mutant_snow_golem` | 80 HP | Chemical X on Snow Golem | `entities/mutant_snow_golem`. |
| Spider Pig | `mutantmonsters:spider_pig` | 40 HP, 3 dmg | Chemical X on Pig | `entities/spider_pig`. |
| Creeper Minion | `mutantmonsters:creeper_minion` | 4 HP | Hatched from `creeper_minion_egg` | `entities/creeper_minion`. |
| Endersoul Clone | `mutantmonsters:endersoul_clone` | 1 HP, 1 dmg | Summoned by Mutant Enderman | `entities/endersoul_clone`. |

Helper / projectile entities (`entity-other`):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & parts | `mutantmonsters:{body_part,creeper_minion_egg,endersoul_fragment,mutant_arrow,skull_spirit,throwable_block}` | Death body parts, eggs, fragments, arrows, thrown blocks. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Chemical X | `mutantmonsters:chemical_x` | Mutation splash/potion effect driving `mutant_x_conversions`. |

## Items and gear

| Name | ID | Obtain | Purpose |
| --- | --- | --- | --- |
| Hulk Hammer | `mutantmonsters:hulk_hammer` | `entities/mutant_zombie` | Heavy hammer (durability `64`, `+8` AD, `-2.9` AS, `+200` EF poise dmg). |
| Endersoul Hand | `mutantmonsters:endersoul_hand` | Mutant Enderman / in-world | Durability `240`, `+5` AD, `256`-block teleport. |
| Creeper Shard | `mutantmonsters:creeper_shard` | Mutant Creeper / in-world | Durability `16`, `+2` AD; crafts `creeper_minion_tracker`. |
| Creeper Minion Tracker | `mutantmonsters:creeper_minion_tracker` | Crafted (`creeper_shard`) | Tracks/commands Creeper Minions. |
| Mutant Skeleton Skull | `mutantmonsters:mutant_skeleton_skull` | Mined / `entities/mutant_skeleton` | Helmet (durability `165`, `+2` armor). |
| Mutant Skeleton Chestplate | `mutantmonsters:mutant_skeleton_chestplate` | Crafted (`arms` + `rib_cage`) | Chestplate (durability `240`, `+6` armor). |
| Mutant Skeleton Leggings | `mutantmonsters:mutant_skeleton_leggings` | Crafted (`pelvis` + `limb`) | Leggings (durability `225`, `+5` armor). |
| Mutant Skeleton Boots | `mutantmonsters:mutant_skeleton_boots` | Crafted | Boots (durability `195`, `+2` armor). |
| Mutant Skeleton parts | `mutantmonsters:{mutant_skeleton_arms,mutant_skeleton_limb,mutant_skeleton_pelvis,mutant_skeleton_rib,mutant_skeleton_rib_cage,mutant_skeleton_shoulder_pad}` | Drops / crafting | Intermediate parts for Mutant Skeleton armor. |
| Mutant Skeleton Wall Skull | `mutantmonsters:mutant_skeleton_wall_skull` | Placed (`block`) | Wall-mounted skull variant. |
| Spawn eggs | `mutantmonsters:*_spawn_egg` | Creative (7 eggs) | Spawns all mutant mobs and minions. |

## Integrations

- **Dependencies:** `puzzleslib`.
- **Epic Fight:** `hulk_hammer`, `endersoul_hand`, `creeper_shard`, and `mutant_skeleton_*` carry `epicfight` / `epicfight_poise` modifiers in `mutant-monsters.tsv`.

## Needs a runtime test

- Confirm whether `mutantmonsters:endersoul_hand` teleport respects dimension/ward protections (e.g., Bastion Zero or boss arenas).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/mutant-monsters/main/`: `mixin/ItemStackMixin.java`, `mixin/accessor/{LootContextParamSets,Ravager}Accessor.java`, `MutantMonsters.java`, `PlayerEventsHandler.java`.
- Configs: `.cache/mod-reference/server-config/mutantmonsters-{common,server}.toml`.
- Runtime data: `docs/mods/reference/data/mutant-monsters.tsv`.
