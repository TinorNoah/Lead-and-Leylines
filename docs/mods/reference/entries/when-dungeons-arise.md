+++
path = "mods/when-dungeons-arise.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# When Dungeons Arise - Forge!

When Dungeons Arise (`dungeons_arise`, `DungeonsArise-1.21.1-2.1.68-release.jar`, `both` sides) is a data-driven worldgen mod adding large Overworld, Ocean, and End dungeons plus 5 custom enchantments (no items, blocks, or entities of its own). It registers 45 TSV IDs: 5 enchantments and 40 structures (backed by 922 structure NBTs, 222 template pools, and 151 singular `loot_table` JSONs).

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **Advancement load-fixes (`pack/global_packs/required_data/lead-leylines-load-fixes/data/dungeons_arise/advancement/`):** Overrides `find_thornborn_towers.json` and `find_fishing_hut.json` to attach `"parent": "dungeons_arise:wda_root"` (upstream issue `LunaPixelStudios/When-Dungeons-Arise#5`, `docs/mods/load-fixes-inventory.md:334`).
- **Cristel Lib structure placement (`.cache/mod-reference/server-config/cristellib/dungeons_arise/`):**
  - `structure_toggle_config.json5`: All **38** placed structures enabled (`32` in `major_structures`, `6` in `minor_structures`). Unplaced `giant_mushroom` and `mining_system` are absent.
  - `structure_placement_config.json5`: Sets `major_structures` to `spacing: 50, separation: 45` (salt `88371663`) and `minor_structures` to `spacing: 45, separation: 40` (salt `342415935`) — half the jar/TSV spacing (`100/90` and `90/80`).

### Problems found

- **Legacy icon key in pack load-fix:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/dungeons_arise/advancement/find_thornborn_towers.json` uses the pre-1.20.5 icon key `"item": "minecraft:rose_bush"` instead of 1.21's `"id"` (while `find_fishing_hut.json` correctly uses `"id": "minecraft:fishing_rod"`).
- **2 unplaced structures registered:** `dungeons_arise:giant_mushroom` (`in no structure set; 3 biomes`) and `dungeons_arise:mining_system` (`in no structure set; 0 biomes`) are registered without a structure set and omitted from Cristel Lib's toggle config.
- **Empty legacy `loot_tables/` directories:** The jar ships 4 empty directories under `data/dungeons_arise/loot_tables/` (`chests/`, `chests/wishing_well/`, `chests/coliseum/`) with 0 JSON files; all 151 active loot tables live under singular `data/dungeons_arise/loot_table/`.
- **Data-driven enchantment edge cases:** `discharge` uses `minecraft:speed` amplifier 0–4 as a charge state (clearing via `duration: 0, amplifier: 10`), and `purification` clears `poison`/`wither` via `duration: 0, amplifier: 100–105` before triggering a radius-2 magic explosion (`block_interaction: "none"`).

## Technical behaviour

- **Mixins:** None.
- **Code footprint (4 Java files):** `DungeonsAriseMain.java` only registers `WDAStructures.DEFERRED_REGISTRY_STRUCTURE`; the remaining 3 classes (`WDAStructures`, `ModifiedJigsawPlacement`, `WDAGenericStructures`) implement modified jigsaw structure placement. All gameplay content (structures, loot, enchantments, functions) is data-driven.
- **Enchantments (`data/dungeons_arise/enchantment/*.json`):**
  - `discharge` (max 3, `#minecraft:enchantable/weapon`, `weight 1`, `anvil_cost 8`): builds `speed` amplifier on hit (15% + 15%/level above first), then triggers a non-destructive radius-2 explosion + `lightning_bolt` + `dungeons_arise:discharge_thunder` at amplifier `4`.
  - `ensnaring` (max 4, `#minecraft:enchantable/weapon`, `weight 1`, `anvil_cost 8`): chance-based (`0.1/0.2/0.3/...`) `slowness` (amp `10`, `2` s) + `dungeons_arise:ensnaring_fangs`.
  - `lolths_curse` (max 1, `#minecraft:enchantable/weapon`, `weight 1`, `anvil_cost 8`): applies `darkness` (`10` s) when hitting players and includes an `#minecraft:arthropod` post-attack branch.
  - `purification` (max 3, `#minecraft:enchantable/armor`, `weight 1`, `anvil_cost 8`): strips `poison`/`wither` and triggers a non-destructive radius-2 `minecraft:magic` explosion + `dungeons_arise:purification_particles`.
  - `voltaic_shot` (max 1, `#minecraft:enchantable/crossbow`, `weight 1`, `anvil_cost 8`): runs `dungeons_arise:voltaic_arrows` on launch and triggers non-destructive explosions on block hit (radius `2`) and entity hit (radius `1`).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Major structures (32) | `dungeons_arise:{aviary,bandit_towers,bandit_village,ceryneian_hind,coliseum,foundry,greenwood_pub,heavenly_challenger,heavenly_conqueror,heavenly_rider,illager_campsite,illager_corsair,illager_fort,illager_galley,illager_windmill,infested_temple,keep_kayra,kisegi_sanctuary,mechanical_nest,merchant_campsite,mining_complex,monastery,mushroom_house,mushroom_mines,mushroom_village,plague_asylum,scorched_mines,shiraz_palace,small_blimp,thornborn_towers,typhon,undead_pirate_ship}` | `dungeons_arise:major_structures` (Cristel Lib `50/45`, TSV jar `100/90`). Covers Overworld, Ocean, and End (`aviary`: `end_highlands`, `end_midlands`). |
| Minor structures (6) | `dungeons_arise:{abandoned_temple,bathhouse,fishing_hut,jungle_tree_house,lighthouse,wishing_well}` | `dungeons_arise:minor_structures` (Cristel Lib `45/40`, TSV jar `90/80`). |
| Unplaced structures (2) | `dungeons_arise:{giant_mushroom,mining_system}` | Not in any structure set; absent from Cristel Lib toggle config (`giant_mushroom`: 3 biomes; `mining_system`: 0 biomes). |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Enchantments | `dungeons_arise:{discharge,ensnaring,lolths_curse,purification,voltaic_shot}` | 5 data-driven enchantments (`discharge`/`purification` max 3, `ensnaring` max 4, `lolths_curse`/`voltaic_shot` max 1). |

## Integrations

- **Companion & placement mods:** [when-dungeons-arise-seven-seas](when-dungeons-arise-seven-seas.md), [loot-integrations-when-dungeons-arise](loot-integrations-when-dungeons-arise.md), [cristel-lib](cristel-lib.md).

## Needs a runtime test

- Verify `find_thornborn_towers` advancement loads cleanly despite the legacy `"item": "minecraft:rose_bush"` icon key in `lead-leylines-load-fixes`.
- Confirm whether Cristel Lib's `50/45` and `45/40` spacing overrides actually take effect over the jar's `100/90` and `90/80` values.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/when-dungeons-arise/main/`: `DungeonsAriseMain.java`.
- Jar data: `DungeonsArise-1.21.1-2.1.68-release.jar` (`data/dungeons_arise/enchantment/*.json`, `data/dungeons_arise/loot_tables/` empty dirs, 151 `data/dungeons_arise/loot_table/` JSONs).
- Pack files: `pack/global_packs/required_data/lead-leylines-load-fixes/data/dungeons_arise/advancement/{find_thornborn_towers,find_fishing_hut}.json`, `docs/mods/load-fixes-inventory.md:334`.
- Configs: `.cache/mod-reference/server-config/cristellib/dungeons_arise/structure_{placement,toggle}_config.json5`.
- Runtime data: `docs/mods/reference/data/when-dungeons-arise.tsv` (45 rows).
