+++
path = "mods/infinity-gauntlet-core.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Infinity Gauntlet Core

Infinity Gauntlet Core (`infinity_gauntlet`, `infinity_gauntlet-1.5.1.1-neoforge-1.21.1.jar`, `both` sides) is an MCU-inspired mod adding the six Infinity Stones, Infinity/Nano Gauntlets, Cosmi-Rods, Uru materials, Mjolnir, 6 worldgen structures, and the `soul_world` and `vormir_world` dimensions. It registers 82 TSV IDs: 2 biomes, 4 blocks, 2 dimensions, 9 mob effects, 10 entities, 6 structures, and 49 items.

No required dependencies. Zero mixin JSONs.

## In this pack

- **No pack overrides or KubeJS scripts:** Neither `infinity_gauntlet:soul_world` nor `infinity_gauntlet:vormir_world` is locked in `pack/kubejs/server_scripts/dimension_locks_and_collisions.js`.
- **Cristel Lib structures (`.cache/mod-reference/server-config/cristellib/infinity_gauntlet/`):** All 6 enabled (base spacing/separation before Structurify: `collectors_vault` 130/115, `hydra_bunker` 90/65, `milano` 270/195, `odins_vault` 90/65, `power_temple` 90/65, `soul_pit` 270/195).
- **Cleaned/modified by `integrated-superheroes`:** `integrated_superheroes-cleanup.toml` sets `infinityGauntletDuplicates = true`, `uruMaterials = true`, and `infinityGauntletExtras = true`, hiding/disabling duplicate materials and extras in favor of the integrated stack.
- **Empty `obtain` items (30 in TSV):** Includes the 6 stones (`mind`, `power`, `reality`, `soul`, `space`, `time`), 7 `cosmi_rod*` variants, gauntlet state items (`g_0`, `g_6`, `gb_0`, `gb_6`, `ng_0`, `ng_6`, `ngb_0`, `ngb_6`, `infinity_gauntlet_item`, `nano_gauntlet_item`), `infinity_stone_case`, `infinity_stone_tracker`, `mjolnir`, `mjolnir_strike`, `netherite_stick`, `uru_ingot`, and `uru_star` (stones/gauntlets are granted by procedures, structure vaults, or replaced by `integrated-superheroes`).

### Problems found

- **Direct vanilla Ancient City overrides:** Instead of a Global Loot Modifier, the jar ships `data/minecraft/loot_table/chests/ancient_city.json` (injecting `infinity_gauntlet:smithinggauntlet`), a duplicate `data/minecraft/loot_table/ancient_city.json`, and `data/minecraft/structure/ancient_city/city_center/city_center_3.nbt` — overriding vanilla Ancient City chests and structure templates for the entire pack.
- **Two unlisted dimensions:** `infinity_gauntlet:soul_world` and `infinity_gauntlet:vormir_world` are not listed in `dimension_locks_and_collisions.js`.
- **13 dead legacy plural tag files:** Ships 4 files under `data/minecraft/tags/blocks/` and 9 files under `data/minecraft/tags/items/`, all ignored on NeoForge 1.21.1.
- **No Armageddon gear locks.**

## Technical behaviour

- **Zero mixins, zero GLMs:** Implemented via MCreator-style event procedures under `net/redgitreds/infinitygauntlet/procedures/` (note `PowerGauntletProcedure.java` failed partial decompilation inside bytecode comment blocks).

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Dimensions | `infinity_gauntlet:{soul_world,vormir_world}` | `soul_world` and `vormir_world` (neither listed in `dimension_locks_and_collisions.js`). |
| Biomes | `infinity_gauntlet:{soul_biome,vormir_biome}` | `soul_biome` and `vormir_biome`. |
| Structures | `infinity_gauntlet:{collectors_vault,hydra_bunker,milano,odins_vault,power_temple,soul_pit}` | 6 structures (`collectors_vault`, `hydra_bunker`, `milano`, `odins_vault`, `power_temple`, `soul_pit`). |

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Entities | `infinity_gauntlet:{entitty_meditate,moon_rock,soulspawner,test_entity_infinity_stone_mind,test_entity_infinity_stone_power,test_entity_infinity_stone_reality,test_entity_infinity_stone_soul,test_entity_infinity_stone_space,test_entity_infinity_stone_time,timestructure}` | 10 entities (`entitty_meditate`, `moon_rock`, `soulspawner`, 6 `test_entity_infinity_stone_*`, `timestructure`). |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `infinity_gauntlet:{infinity_stone_decay,mind_infection,power_coating,power_infection,reality_infection,soul_infection,space_infection,time_infection,time_stop}` | `infinity_stone_decay`, 6 `*_infection` effects, `power_coating`, and `time_stop`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks | `infinity_gauntlet:{mindblock,mindblockempty,neck_block,neckstand}` | `mindblock`, `mindblockempty`, `neck_block`, `neckstand`. |
| Stones, gauntlets, rods & items | `infinity_gauntlet:{cosmi_rod,cosmi_rod_mind,cosmi_rod_power,cosmi_rod_reality,cosmi_rod_soul,cosmi_rod_space,cosmi_rod_time,cube_block,dual_uru_sword,eye_of_agamotto_chestplate,fg_6,g_0,g_6,gb_0,gb_6,infinity_gauntlet_item,infinity_stone_case,infinity_stone_tracker,milano_music,mind,mjolnir,mjolnir_hammer,mjolnir_strike,nano_gauntlet_item,netherite_stick,ng_0,ng_6,ngb_0,ngb_6,orb_block,power,raw_uru,reality,reality_block,single_uru_sword,smithinggauntlet,soul,soul_block,space,the_sceptre,time,uru_boots,uru_chestplate,uru_helmet,uru_ingot,uru_leggings,uru_ore,uru_slim_chestplate,uru_star}` | 49 items; `smithinggauntlet` is injected into vanilla Ancient City chest loot, while duplicates/Uru extras are cleaned by `integrated-superheroes`. |

## Integrations

- **Tightly coupled pack mods:** [integrated-superheroes](integrated-superheroes.md) (deduplication, cleanup, and Infinity Gauntlet ability/UI mixins), [cristel-lib](cristel-lib.md) (structure placement/toggle configs).

## Needs a runtime test

- Confirm whether the direct `data/minecraft/loot_table/chests/ancient_city.json` override conflicts with other mods injecting Ancient City chest loot (e.g., Ars/ISS/Apotheosis GLMs).
- Confirm whether `soul_world` and `vormir_world` should be gated in `dimension_locks_and_collisions.js`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/infinity-gauntlet-core/main/net/redgitreds/infinitygauntlet/`: `world/dimension/{SoulWorldDimension,VormirWorldDimension}.java`, `procedures/VormirDeathProcedure.java`.
- Jar metadata & data: `infinity_gauntlet-1.5.1.1-neoforge-1.21.1.jar` (`data/minecraft/loot_table/chests/ancient_city.json`, `data/minecraft/structure/ancient_city/city_center/city_center_3.nbt`, 13 legacy plural tag files under `data/minecraft/tags/{blocks,items}/`).
- Configs: `.cache/mod-reference/server-config/cristellib/infinity_gauntlet/`.
- Runtime data: `docs/mods/reference/data/infinity-gauntlet-core.tsv` (82 rows).
