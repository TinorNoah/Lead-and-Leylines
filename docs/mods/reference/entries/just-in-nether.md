+++
path = "mods/just-in-nether.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# just-in-nether

Just-In NETHER (`just_in_nether`, `just_in_nether-1.2.5-neoforge-1.21.1.jar`, `both` sides) adds 7 Nether mobs (including 2 high-HP bosses: `bullkindar` and `pigmar`), 1 structure (`bullkin_bastion`), 2 boss weapons (`kindarx` and `pigar`) that blast into `cruorite` and `devourite`, `bullkin_head`, 7 spawn eggs, and 28 modular weapon compatibility items for an absent blacksmith mod.

No required dependencies and no villager trade handlers (`VillagerTradesEvent` / `WandererTradesEvent` absent).

## In this pack

- **No pack overrides or scripts:** `just_in_nether` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **No Armageddon locks:** Neither `just_in_nether:kindarx` nor `just_in_nether:pigar` is locked in `armageddon_gear_tags.js`.
- **Cristel Lib:** `.cache/mod-reference/server-config/cristellib/just_in_nether/{structure_toggle_config,structure_placement_config}.json5` enable `bullkin_bastion` (`24/8` pre-Structurify, matching the jar; runtime `48/16`).

### Problems found

- **28 unobtainable modular items:** Ships `data/jsut_in_blacksmith/jib_{materials,mutations}/` (note the `jsut_in_blacksmith` namespace typo) referencing `just_in_blacksmith`, which is not installed in `pack/mods/`. All 28 `modular_*_{cruorite,devourite}` items have no recipe, loot, or trade path, carry `-1 AD / -4 AS` base stats (except bow/crossbow), and 22 share the copy-pasted lang name `"Modular Broadsword Devourite"`.
- **Duplicate entity lang name:** `just_in_nether:zombified_dullkin` and its spawn egg use the lang name `"Dullkin"` / `"Dullkin Spawn Egg"` (identical to `dullkin`).
- **8 client mixins only:** `just_in_nether.mixins.json` registers `CameraAccessor`, `EntityRenderDispatcherMixin`, `ItemInHandLayerMixin`, `ItemInHandRendererMixin`, `LevelRendererMixin`, `LivingEntityRendererMixin`, `PlayerAnimationMixin`, and `PlayerAnimationRendererMixin` (no common or server mixins).

## Technical behaviour

- **Boss drops & blasting:** `bullkindar` drops 1 `kindarx` (plus gold ingots/block); blasting `kindarx` (200t, 20 XP) produces `cruorite` (`just_in_nether:cruorite_blast`). `pigmar` drops 1 `pigar` (plus gold ingots/block); blasting `pigar` (200t, 20 XP) produces `devourite` (`just_in_nether:avatrite_blast`).
- **Cruorite mechanic (`CruoriteEventHandler.java`):** Weapons in `#just_in_nether:cruorite_weapons` gain stacking combo damage on hit (up to 5 stacks × `+2` AD = `+10` AD for 80 ticks) and repair `round(victim.maxHealth * 0.2)` durability on kill (plus 1 queued tick repair via `PENDING_REPAIRS`).
- **Devourite mechanic (`DevouriteEventHandler.java`):** Weapons in `#just_in_nether:devourite_weapons` re-roll a killed mob's loot table once extra (guarded by `DevouriteLootTriggered`). Secondary-clicking a devourite weapon in inventory with a gold nugget (tier 1), gold/devourite/cruorite-named item (tier 2), or gold/raw gold block (tier 3) consumes 1 item, repairs 1 / 3 / 30 durability, and grants +2 / +5 / +10 AD (capped at +15 AD) for 6000 ticks.

## Dimensions, biomes and structures

| Name | ID | Type & placement | Notes |
| --- | --- | --- | --- |
| Bullkin Bastion | `just_in_nether:bullkin_bastion` | `minecraft:jigsaw`, `surface_structures`, spacing `48/16` | Pre-Structurify `24/8` (`salt 19482736`). Spawns in 19 Nether biomes (incl. BetterNether biomes). |

## Creatures and NPCs

| Name | ID | Stats | Spawn |
| --- | --- | --- | --- |
| Bullkin | `just_in_nether:bullkin` | 20 HP, 3 dmg | `nether_wastes`, `warped_forest`, `bullkin_bastion` |
| Bullkin Brute | `just_in_nether:bullkin_brute` | 40 HP, 6 dmg, 2 armor | `nether_wastes`, `warped_forest`, `bullkin_bastion` |
| Bullkindar | `just_in_nether:bullkindar` | 330 HP, 13 dmg, 7 armor | `nether_wastes`, `warped_forest`; drops `kindarx` + gold |
| Dullkin | `just_in_nether:dullkin` | 30 HP, 5 dmg | `nether_wastes`, `warped_forest` |
| Pigmar | `just_in_nether:pigmar` | 350 HP, 15 dmg, 8 armor | `crimson_forest`, `nether_wastes`; drops `pigar` + gold |
| Zombified Bullkin | `just_in_nether:zombified_bullkin` | 20 HP, 4 dmg, 1.5 armor | `nether_wastes`, `bullkin_bastion` |
| Zombified Dullkin | `just_in_nether:zombified_dullkin` | 30 HP, 5 dmg | `nether_wastes`, `warped_forest` (lang: `"Dullkin"`) |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Boss weapons | `just_in_nether:{kindarx,pigar}` | `kindarx`: 1276 dur, +12.5 AD, -3.2 AS (`bullkindar` drop, blasts to `cruorite`). `pigar`: 1276 dur, +11 AD, -2.9 AS (`pigmar` drop, blasts to `devourite`). Both include Epic Fight stamina/poise stats. |
| Smelted materials | `just_in_nether:{cruorite,devourite}` | Blasted from `kindarx` / `pigar` (200t, 20 XP). |
| Block / trophy | `just_in_nether:bullkin_head` | Mined block item. |
| Modular compat (unobtainable) | `just_in_nether:modular_{axe,bow,broadsword,crossbow,dagger,hammer,hoe,katana,pickaxe,shovel,spear,sword,throwing_disc,vihuela}_{cruorite,devourite}` | 28 items for absent `just_in_blacksmith`; no recipe/loot/trade. |
| Spawn eggs | `just_in_nether:*_spawn_egg` | 7 creative spawn eggs matching the 7 entities above. |

## Integrations

- **Missing optional mod:** `data/jsut_in_blacksmith/jib_{materials,mutations}/` targets absent `just_in_blacksmith`.
- **Epic Fight attributes:** `kindarx`, `pigar`, and modular melee items carry `epicfight:stamina` and `epicfight_poise:{poise,stance}_damage` modifiers.
- **Stacks with:** [betternether-neoforge](betternether-neoforge.md), [jadens-nether-expansion](jadens-nether-expansion.md), [infernal-expansion-redux](infernal-expansion-redux.md) (`docs/mods/nether.md`).

## Needs a runtime test

- Verify `bullkindar` and `pigmar` spawn rates and combat feel (330/350 HP) in the Nether, plus whether the 8 client animation mixins conflict with Epic Fight or other player-animation mods.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/just-in-nether/main/net/mcreator/just_in_nether/`: `CruoriteEventHandler.java`, `DevouriteEventHandler.java`, `mixin/*.java`.
- Jar data: `just_in_nether-1.2.5-neoforge-1.21.1.jar` (`data/jsut_in_blacksmith/jib_{materials,mutations}/`, `data/just_in_nether/loot_table/entities/{bullkindar,pigmar}.json`, `data/just_in_nether/recipe/{avatrite,cruorite}_blast.json`, `data/just_in_nether/worldgen/structure_set/bullkin_bastion_set.json`).
- Configs: `.cache/mod-reference/server-config/cristellib/just_in_nether/*.json5`.
- Runtime data: `docs/mods/reference/data/just-in-nether.tsv`.
