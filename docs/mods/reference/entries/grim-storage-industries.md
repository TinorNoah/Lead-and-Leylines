+++
path = "mods/grim-storage-industries.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Grim Storage Industries

Grim Storage Industries (`grimstorage`, `grimstorage-1.17.18.jar`, `both` sides, `All Rights Reserved (see LICENSE)`, author `xTri6`) adds channel-free, Soulite-powered digital storage and autocrafting (`74` TSV rows, `806` jar files, `177` data, `367` assets, `118` decompiled Java files).

## In this pack

- **Build:** `grimstorage-1.17.18.jar` (`sha1:8623886dcd1c1d3a45e7ef55872ea057023bb39e`, CurseForge `1738349` / file `10481418`, `side = "both"`, `pack/mods/grim-storage-industries.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "grimstorage"`, `version = "1.17.18"`, `displayName = "Grim Storage Industries"`, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.1.0,)` and `minecraft` `[1.21.1]`; optional `mekanism` `[10.7,)` and `ars_nouveau` `[5.0,)`.
- **Pack override (`pack/config/grimstorage-common.toml`, `docs/mods/configs.md:13`):** Sets `giveGuideOnFirstJoin = false` (guidebook lives inside the Welcome quest's Akashic Tome); keeps `maxJobsPerNetwork = 32`, `maxNetworkBlocks = 16384`, and `maxJobsPerPlayer = 16`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Copper Chemical Cell (256 B) | `grimstorage:chemical_cell_copper` | Obtain: recipe crafting_shaped×1 [grimstorage:chemical_cell_copper] |
| Diamond Chemical Cell (65,536 B) | `grimstorage:chemical_cell_diamond` | Obtain: recipe crafting_shaped×1 [grimstorage:chemical_cell_diamond] |
| Gold Chemical Cell (4,096 B) | `grimstorage:chemical_cell_gold` | Obtain: recipe crafting_shaped×1 [grimstorage:chemical_cell_gold] |
| Netherite Chemical Cell (1M B) | `grimstorage:chemical_cell_netherite` | Obtain: recipe crafting_shaped×1 [grimstorage:chemical_cell_netherite] |
| Chest Link | `grimstorage:chest_link` | Obtain: recipe crafting_shaped×1 [grimstorage:chest_link]; mined grimstorage:chest_link |
| Creative Energy Battery (infinite FE) | `grimstorage:creative_energy_battery` | Registered in pack data. |
| Deepslate Soulite Ore | `grimstorage:deepslate_soulite_ore` | Obtain: mined grimstorage:deepslate_soulite_ore; Used in: 2: grimstorage:soulite_ingot_from_ore_blasting, grimstorage:soulite_ingot_from_ore_smelting |
| Echo Soulite Alloy | `grimstorage:echo_soulite_alloy` | Obtain: recipe crafting_shapeless×1 [grimstorage:echo_soulite_alloy]; Used in: 22: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+20) |
| Echo Soulite Ore | `grimstorage:echo_soulite_ore` | Obtain: mined grimstorage:echo_soulite_ore; Used in: 2: grimstorage:echo_soulite_shard_from_ore_blasting, grimstorage:echo_soulite_shard_from_ore_smelting |
| Echo Soulite Shard | `grimstorage:echo_soulite_shard` | Obtain: recipe blasting×1, smelting×1 [grimstorage:echo_soulite_shard_from_ore_blasting (+1)]; mined grimstorage:echo_soulite_ore; Used in: 9: grimstorage:echo_soulite_alloy, grimstorage:quantum_link (+7) |
| Copper Energy Cell (16M FE) | `grimstorage:energy_cell_copper` | Obtain: recipe crafting_shaped×1 [grimstorage:energy_cell_copper] |
| Diamond Energy Cell (4B FE) | `grimstorage:energy_cell_diamond` | Obtain: recipe crafting_shaped×1 [grimstorage:energy_cell_diamond] |
| Gold Energy Cell (256M FE) | `grimstorage:energy_cell_gold` | Obtain: recipe crafting_shaped×1 [grimstorage:energy_cell_gold] |
| Netherite Energy Cell (64B FE) | `grimstorage:energy_cell_netherite` | Obtain: recipe crafting_shaped×1 [grimstorage:energy_cell_netherite] |
| Copper Experience Cell (100k XP) | `grimstorage:experience_cell_copper` | Obtain: recipe crafting_shaped×1 [grimstorage:experience_cell_copper] |
| Diamond Experience Cell (50M XP) | `grimstorage:experience_cell_diamond` | Obtain: recipe crafting_shaped×1 [grimstorage:experience_cell_diamond] |
| Gold Experience Cell (2M XP) | `grimstorage:experience_cell_gold` | Obtain: recipe crafting_shaped×1 [grimstorage:experience_cell_gold] |
| Netherite Experience Cell (2B XP) | `grimstorage:experience_cell_netherite` | Obtain: recipe crafting_shaped×1 [grimstorage:experience_cell_netherite] |
| Export Bus | `grimstorage:export_bus` | Obtain: recipe crafting_shaped×1 [grimstorage:export_bus]; mined grimstorage:export_bus; Used in: 2: grimstorage:machine_bus, grimstorage:wireless_export_bus |
| Copper Fluid Cell (256 B) | `grimstorage:fluid_cell_copper` | Obtain: recipe crafting_shaped×1 [grimstorage:fluid_cell_copper] |
| Diamond Fluid Cell (65,536 B) | `grimstorage:fluid_cell_diamond` | Obtain: recipe crafting_shaped×1 [grimstorage:fluid_cell_diamond] |
| Gold Fluid Cell (4,096 B) | `grimstorage:fluid_cell_gold` | Obtain: recipe crafting_shaped×1 [grimstorage:fluid_cell_gold] |
| Netherite Fluid Cell (1M B) | `grimstorage:fluid_cell_netherite` | Obtain: recipe crafting_shaped×1 [grimstorage:fluid_cell_netherite] |
| Grim Storage Guide | `grimstorage:guide_book` | Obtain: recipe crafting_shapeless×1 [grimstorage:guide_book] |
| Import Bus | `grimstorage:import_bus` | Obtain: recipe crafting_shaped×1 [grimstorage:import_bus]; mined grimstorage:import_bus; Used in: 3: grimstorage:chest_link, grimstorage:machine_bus (+1) |
| Infused Soulite | `grimstorage:infused_soulite` | Obtain: recipe grimstorage:infusing×1 [grimstorage:infused_soulite]; Used in: 29: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+27) |
| Machine Bus | `grimstorage:machine_bus` | Obtain: recipe crafting_shaped×1 [grimstorage:machine_bus]; mined grimstorage:machine_bus; Used in: 1: grimstorage:wireless_machine_bus |
| Netherite Infused Diamond | `grimstorage:netherite_infused_diamond` | Obtain: recipe grimstorage:infusing×1 [grimstorage:netherite_infused_diamond]; Used in: 1: grimstorage:wireless_range_infinite |
| Network Controller | `grimstorage:network_controller` | Obtain: recipe crafting_shaped×1 [grimstorage:network_controller]; mined grimstorage:network_controller |
| Network Interface | `grimstorage:network_interface` | Obtain: recipe crafting_shaped×1 [grimstorage:network_interface]; mined grimstorage:network_interface; Used in: 1: grimstorage:processing_interface |
| Network Wrench | `grimstorage:network_wrench` | Obtain: recipe crafting_shapeless×1 [grimstorage:network_wrench] |
| Processing Card | `grimstorage:processing_card` | Obtain: recipe crafting_shapeless×1 [grimstorage:processing_card]; Used in: 1: grimstorage:machine_bus |
| Processing Interface | `grimstorage:processing_interface` | Obtain: recipe crafting_shaped×1 [grimstorage:processing_interface]; mined grimstorage:processing_interface |
| Quantum Link | `grimstorage:quantum_link` | Obtain: recipe crafting_shaped×1 [grimstorage:quantum_link]; mined grimstorage:quantum_link |
| Raw Soulite | `grimstorage:raw_soulite` | Obtain: recipe crafting_shapeless×1 [grimstorage:raw_soulite_from_block]; mined grimstorage:deepslate_soulite_ore, grimstorage:soul_sand_soulite_ore (+1); Used in: 3: grimstorage:raw_soulite_block, grimstorage:soulite_ingot_from_raw_blasting (+1) |
| Block of Raw Soulite | `grimstorage:raw_soulite_block` | Obtain: recipe crafting_shaped×1 [grimstorage:raw_soulite_block]; mined grimstorage:raw_soulite_block; Used in: 1: grimstorage:raw_soulite_from_block |
| Recipe Card | `grimstorage:recipe_card` | Obtain: recipe crafting_shaped×1 [grimstorage:recipe_card]; Used in: 1: grimstorage:processing_card |
| Redstone Emitter | `grimstorage:redstone_emitter` | Obtain: recipe crafting_shaped×1 [grimstorage:redstone_emitter]; mined grimstorage:redstone_emitter |
| Singularity Cell | `grimstorage:singularity_cell` | Obtain: recipe crafting_shaped×1 [grimstorage:singularity_cell] |
| Singularity Core | `grimstorage:singularity_core` | Obtain: recipe crafting_shaped×1 [grimstorage:singularity_core]; Used in: 2: grimstorage:singularity_cell, grimstorage:singularity_terminal |
| Singularity Terminal | `grimstorage:singularity_terminal` | Obtain: recipe crafting_shapeless×1 [grimstorage:singularity_terminal] |
| Soul Assembler | `grimstorage:soul_assembler` | Obtain: recipe crafting_shaped×1 [grimstorage:soul_assembler]; mined grimstorage:soul_assembler |
| Soul Cable | `grimstorage:soul_cable` | Obtain: recipe crafting_shaped×1 [grimstorage:soul_cable]; mined grimstorage:soul_cable; Used in: 1: grimstorage:chest_link |
| Soul Drive | `grimstorage:soul_drive` | Obtain: recipe crafting_shaped×1 [grimstorage:soul_drive]; mined grimstorage:soul_drive |
| Soul Infuser | `grimstorage:soul_infuser` | Obtain: recipe crafting_shaped×1 [grimstorage:soul_infuser]; mined grimstorage:soul_infuser |
| Soul Sand Soulite Ore | `grimstorage:soul_sand_soulite_ore` | Obtain: mined grimstorage:soul_sand_soulite_ore; Used in: 2: grimstorage:soulite_ingot_from_ore_blasting, grimstorage:soulite_ingot_from_ore_smelting |
| Soul Terminal | `grimstorage:soul_terminal` | Obtain: recipe crafting_shaped×1 [grimstorage:soul_terminal]; mined grimstorage:soul_terminal; Used in: 1: grimstorage:wireless_terminal |
| Soul Tether | `grimstorage:soul_tether` | Obtain: recipe crafting_shapeless×1 [grimstorage:soul_tether] |
| Soul Wrench | `grimstorage:soul_wrench` | Obtain: recipe crafting_shaped×1 [grimstorage:soul_wrench]; Used in: 1: grimstorage:network_wrench |
| Block of Soulite | `grimstorage:soulite_block` | Obtain: recipe crafting_shaped×1 [grimstorage:soulite_block]; mined grimstorage:soulite_block; Used in: 9: grimstorage:chemical_cell_gold, grimstorage:energy_cell_gold (+7) |
| Soulite Dust | `grimstorage:soulite_dust` | Used in: 3: grimstorage:soulite_ingot_from_dust_blasting, grimstorage:soulite_ingot_from_dust_smelting (+1) |
| Soulite Glass | `grimstorage:soulite_glass` | Obtain: recipe crafting_shaped×1 [grimstorage:soulite_glass]; mined grimstorage:soulite_glass; Used in: 1: grimstorage:soul_terminal |
| Soulite Ingot | `grimstorage:soulite_ingot` | Obtain: recipe blasting×3, crafting_shaped×1, crafting_shapeless×1, smelting×3 [grimstorage:soulite_ingot_from_block (+7)]; Used in: 40: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+38) |
| Soulite Nugget | `grimstorage:soulite_nugget` | Obtain: recipe crafting_shapeless×1 [grimstorage:soulite_nugget]; Used in: 4: eternal_starlight:chain_of_souls, grimstorage:recipe_card (+2) |
| Soulite Ore | `grimstorage:soulite_ore` | Obtain: mined grimstorage:soulite_ore; Used in: 2: grimstorage:soulite_ingot_from_ore_blasting, grimstorage:soulite_ingot_from_ore_smelting |
| Copper Source Cell (10k) | `grimstorage:source_cell_copper` | Obtain: recipe crafting_shaped×1 [grimstorage:source_cell_copper] |
| Diamond Source Cell (1M) | `grimstorage:source_cell_diamond` | Obtain: recipe crafting_shaped×1 [grimstorage:source_cell_diamond] |
| Gold Source Cell (100k) | `grimstorage:source_cell_gold` | Obtain: recipe crafting_shaped×1 [grimstorage:source_cell_gold] |
| Netherite Source Cell (10M) | `grimstorage:source_cell_netherite` | Obtain: recipe crafting_shaped×1 [grimstorage:source_cell_netherite] |
| Speed Upgrade | `grimstorage:speed_upgrade` | Obtain: recipe crafting_shaped×1 [grimstorage:speed_upgrade] |
| Stock Keeper | `grimstorage:stock_keeper` | Obtain: recipe crafting_shaped×1 [grimstorage:stock_keeper]; mined grimstorage:stock_keeper |
| Diamond Storage Cell (1M) | `grimstorage:storage_cell_1m` | Obtain: recipe crafting_shaped×1 [grimstorage:storage_cell_1m] |
| Copper Storage Cell (4k) | `grimstorage:storage_cell_4k` | Obtain: recipe crafting_shaped×1 [grimstorage:storage_cell_4k] |
| Gold Storage Cell (64k) | `grimstorage:storage_cell_64k` | Obtain: recipe crafting_shaped×1 [grimstorage:storage_cell_64k] |
| Netherite Storage Cell (64M) | `grimstorage:storage_cell_64m` | Obtain: recipe crafting_shaped×1 [grimstorage:storage_cell_64m] |
| Void Filter | `grimstorage:void_filter` | Obtain: recipe crafting_shaped×1 [grimstorage:void_filter]; mined grimstorage:void_filter |
| Wireless Export Bus | `grimstorage:wireless_export_bus` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_export_bus]; mined grimstorage:wireless_export_bus |
| Wireless Import Bus | `grimstorage:wireless_import_bus` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_import_bus]; mined grimstorage:wireless_import_bus |
| Wireless Machine Bus | `grimstorage:wireless_machine_bus` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_machine_bus]; mined grimstorage:wireless_machine_bus |
| High Range Card | `grimstorage:wireless_range_high` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_range_high] |
| Infinite Range Card | `grimstorage:wireless_range_infinite` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_range_infinite] |
| Low Range Card | `grimstorage:wireless_range_low` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_range_low] |
| Medium Range Card | `grimstorage:wireless_range_medium` | Obtain: recipe crafting_shapeless×1 [grimstorage:wireless_range_medium] |
| Wireless Terminal | `grimstorage:wireless_terminal` | Obtain: recipe crafting_shaped×1 [grimstorage:wireless_terminal]; Used in: 1: grimstorage:singularity_terminal |

## Evidence

- `pack/mods/grim-storage-industries.pw.toml` (`grimstorage-1.17.18.jar`, sha1 `8623886dcd1c1d3a45e7ef55872ea057023bb39e`, CurseForge `1738349` / file `10481418`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack/config/grimstorage-common.toml`, and `docs/mods/reference/data/grim-storage-industries.tsv` (`74` rows).
