+++
path = "mods/illager-invasion.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# illager-invasion

Illager Invasion (`illagerinvasion`, `IllagerInvasion-v21.1.6-1.21.1-NeoForge.jar`, `both` sides) adds 11 illager/minion entities (including the 250 HP **Invoker** boss), 5 illager structures, overrides for 13 Woodland Mansion `.nbt` pieces, the Imbuing Table, Horn of Sight, Lost Candle, and Platinum armor trim effects. Bundles `extensibleenums`.

Required dependencies: `extensibleenums` (bundled), `puzzleslib`. No villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `illagerinvasion` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default server config (`.cache/mod-reference/server-config/illagerinvasion-server.toml`):** `participate_in_raids = true` for `alchemist`, `sorcerer`, `illusioner`, `basher`, `necromancer`, `inquisitor`, `provoker`, `archivist`, `marauder`; `false` for `invoker` (`invoker_boss_bar = true`); `platinum_trim_effects = true` (helmet: extra XP, chestplate: faster wrong-tool mining, leggings: slower hunger drain, boots: no farmland trampling).
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/illagerinvasion/{structure_toggle_config,structure_placement_config}.json5` enable all 5 structures at default spacing (`illager_fort` `frequency: 0.2`).

### Problems found

- **No Armageddon tier lock:** `illagerinvasion:platinum_infused_hatchet` (`+6` AD, `-1.9` AS) is not listed in `pack/kubejs/server_scripts/armageddon_gear_tags.js`.
- **Vanilla Woodland Mansion piece overrides:** The jar replaces 13 `data/minecraft/structure/woodland_mansion/*.nbt` files (`1x2_{a4,a9,b3,c1,c4,c_stairs,d5,d_stairs}`, `2x2_{a3,b1,b2,b3,b5}`).
- **Raw projectile lang keys:** `flying_magma`, `hatchet`, `invoker_fangs`, and `skull_bolt` use raw `entity.illagerinvasion.*` keys.

## Technical behaviour

- **6 mixins (`illagerinvasion.common.mixins.json`, 5 common + 1 client):**
  - `FoodDataMixin`: reduces hunger exhaustion for the `platinum_trim_effects` leggings bonus.
  - `IllusionerMixin`: adjusts vanilla Illusioner illusion tick/offset behavior.
  - `PatrolSpawnerMixin`: replaces `50%` (`random.nextInt(2) == 0`) of spawned patrol members with `illagerinvasion:marauder`.
  - `WoodlandMansionPieceMixin`: spawns `provoker` and `basher` (`50%`) from mansion data markers.
  - `accessor.VillagerHostilesSensorAccessor`: mutates villager flee distances for new illagers.
  - Client: `client.IllagerModelMixin`.
- **Platinum trim bonuses (`platinum_trim_effects = true`):** `platinum_chunk` drops from injected pillager/illager loot and crafts `platinum_sheet` for trim applications.
- **Equipment note:** `platinum_infused_hatchet` is the Marauder's thrown hatchet (`Hatchet.java:52` / `HatchetAttackGoal.java:31`).

## Bosses, raids and events

| Name | ID | Stats | Spawn / placement | Drops |
| --- | --- | --- | --- | --- |
| Invoker | `illagerinvasion:invoker` | 250 HP, 8 dmg | Boss (not in raids by default) | `entities/invoker`: `primal_essence` (crafts `imbuing_table`). |

## Creatures and NPCs

| Name | ID | Stats | Spawn / placement | Drops |
| --- | --- | --- | --- | --- |
| Inquisitor | `illagerinvasion:inquisitor` | 80 HP, 10 dmg | `illagerinvasion:mobs/inquisitor` | `entities/inquisitor` |
| Basher | `illagerinvasion:basher` | 32 HP, 3 dmg | `illager_fort`, mansion | `entities/basher` |
| Firecaller | `illagerinvasion:firecaller` | 32 HP, 2 dmg | `firecaller_hut` | `entities/firecaller` |
| Necromancer | `illagerinvasion:necromancer` | 32 HP, 2 dmg | `mobs/necromancer` | `entities/necromancer` |
| Sorcerer | `illagerinvasion:sorcerer` | 32 HP, 2 dmg | `sorcerer_hut` | `entities/sorcerer` |
| Alchemist | `illagerinvasion:alchemist` | 24 HP, 2 dmg | `mobs/alchemist` | `entities/alchemist` |
| Archivist | `illagerinvasion:archivist` | 24 HP, 2 dmg | `mobs/archivist` | `entities/archivist` |
| Marauder | `illagerinvasion:marauder` | 24 HP, 2 dmg | `illager_fort`, patrols (`50%`) | `entities/marauder` |
| Provoker | `illagerinvasion:provoker` | 24 HP, 2 dmg | `illager_fort`, mansion | `entities/provoker` |
| Surrendered | `illagerinvasion:surrendered` | 14 HP, 5 dmg | Summoned | `entities/surrendered` |

Helper / projectile entities (`entity-other`):

| Group | IDs | Notes |
| --- | --- | --- |
| Projectiles & fx | `illagerinvasion:{flying_magma,hatchet,invoker_fangs,skull_bolt}` | Firecaller magma, Marauder hatchet, Invoker fangs/bolts. |

## Dimensions, biomes and structures

| Name | ID | Placement | Notes |
| --- | --- | --- | --- |
| Firecaller Hut | `illagerinvasion:firecaller_hut` | `surface_structures`, spacing `84/56` (14 biomes) | Spawns Firecaller. |
| Illager Fort | `illagerinvasion:illager_fort` | `surface_structures`, spacing `84/56` (25 biomes, `freq 0.2`) | Houses Basher, Marauder, Provoker. |
| Illusioner Tower | `illagerinvasion:illusioner_tower` | `surface_structures`, spacing `84/56` (5 biomes) | Houses Illusioner & `illusionary_dust`. |
| Labyrinth | `illagerinvasion:labyrinth` | `surface_structures`, spacing `96/52` (109 biomes) | Holds `labyrinth_map` / `lost_candle`. |
| Sorcerer Hut | `illagerinvasion:sorcerer_hut` | `surface_structures`, spacing `36/28` (1 biome) | Houses Sorcerer & `unusual_dust`. |

## Items and gear

| Name | ID | Obtain | Purpose |
| --- | --- | --- | --- |
| Imbuing Table | `illagerinvasion:imbuing_table` | Crafted (`primal_essence`) | Enhances enchantments beyond normal caps. |
| Primal Essence | `illagerinvasion:primal_essence` | `entities/invoker` | Crafts `imbuing_table`. |
| Horn of Sight | `illagerinvasion:horn_of_sight` | Crafted (`hallowed_gem`) | Reveals nearby enemies. |
| Hallowed Gem | `illagerinvasion:hallowed_gem` | Crafted (`illusionary_dust` + `unusual_dust`) | Crafts `horn_of_sight`. |
| Illusionary Dust | `illagerinvasion:illusionary_dust` | `chests/illusioner_tower_stairs` | Crafts `hallowed_gem`. |
| Unusual Dust | `illagerinvasion:unusual_dust` | `chests/sorcerer_hut` | Crafts `hallowed_gem`. |
| Lost Candle | `illagerinvasion:lost_candle` | `chests/labyrinth_map` | Utility/treasure item. |
| Platinum Chunk | `illagerinvasion:platinum_chunk` | Injected pillager loot | Crafts `platinum_sheet`. |
| Platinum Sheet | `illagerinvasion:platinum_sheet` | Crafted (`platinum_chunk`) | Armor trim material granting special effects. |
| Platinum Infused Hatchet | `illagerinvasion:platinum_infused_hatchet` | Marauder weapon | Thrown hatchet (durability `327`, `+6` AD, `-1.9` AS). |
| Magical Fire Charge | `illagerinvasion:magical_fire_charge` | Creative / projectile | Firecaller projectile item. |
| Magic Fire | `illagerinvasion:magic_fire` | Placed (`block`) | Fire hazard block. |
| Spawn eggs | `illagerinvasion:*_spawn_egg` | Creative (12 eggs) | Spawns all illagers, minion, and Illusioner. |

## Integrations

- **Dependencies:** `puzzleslib`, bundled `extensibleenums`.
- **Cristel Lib:** Manages placement/toggle configs for all 5 structures.

## Needs a runtime test

- Confirm whether `data/minecraft/structure/woodland_mansion/*.nbt` overrides conflict with any other structure overhaul mod in the pack.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/illager-invasion/main/fuzs/illagerinvasion/`: mixins, `init/ModItems.java`, `world/entity/projectile/Hatchet.java`, `world/entity/ai/goal/HatchetAttackGoal.java`.
- Configs: `.cache/mod-reference/server-config/illagerinvasion-server.toml`, `.cache/mod-reference/server-config/cristellib/illagerinvasion/*.json5`.
- Jar data: `IllagerInvasion-v21.1.6-1.21.1-NeoForge.jar` (`data/minecraft/structure/woodland_mansion/*.nbt`).
- Runtime data: `docs/mods/reference/data/illager-invasion.tsv`.
