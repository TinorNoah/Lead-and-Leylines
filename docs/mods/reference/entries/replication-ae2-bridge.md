+++
path = "mods/replication-ae2-bridge.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Replication AE2 Bridge

Replication AE2 Bridge (`rep_ae2_bridge`, `rep_ae2_bridge-3.2.0.4.1-neoforge-1.21.1.jar`, `both` sides, `MIT`, author `Unfamily`) integrates Applied Energistics 2 grids with Replication matter networks (`31` TSV rows, `451` jar files, `43` data, `219` assets, `147` decompiled Java files).

## In this pack

- **Build:** `rep_ae2_bridge-3.2.0.4.1-neoforge-1.21.1.jar` (`sha1:cf42dad836a5973190d63422cce8c93e63c1539d`, CurseForge `1264781` / file `10361888`, `side = "both"`, `pack/mods/replication-ae2-bridge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "rep_ae2_bridge"`, `version = "3.2.0.4.1"`, `displayName = "Replication AE2 Bridge"`, `pack_format = 15`.
- **Dependencies:** Requires `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1]`, `ae2`, `replication` `[1.21.1-1.2.0,)`, `titanium` `[4.0.0,)`, `iska_lib` `[1.14.0.2.0,)`, and `another_config_manager` `[1.0.0.0.0,)`.
- **Mixins (`22` common + `7` client = `29` total):** `rep_ae2_bridge.mixins.json` (`required: true`, `defaultRequire = 1`, `17` common + `7` client) and `rep_ae2_bridge.sable.mixins.json` (`required: false`, `defaultRequire = 0`, plugin `SableMixinPlugin`, `5` common).
- **Pack overrides / runtime config:** None under `pack/`; runtime `config/rep_ae2_bridge-common.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| AE2-Replication Bridge | `rep_ae2_bridge:cable_rep_ae2_bridge` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:cable_rep_ae2_bridge]; Used in: 1: rep_ae2_bridge:rep_ae2_bridge_from_cable |
| Chamber Frame | `rep_ae2_bridge:chamber_frame` | Obtain: recipe crafting_shaped×2 [rep_ae2_bridge:chamber_frame (+1)]; mined rep_ae2_bridge:chamber_frame |
| Earth | `rep_ae2_bridge:earth` | Registered in pack data. |
| Ender | `rep_ae2_bridge:ender` | Registered in pack data. |
| Fluixing Replica Alloy | `rep_ae2_bridge:fluixing_replica_alloy` | Obtain: recipe crafting_shapeless×1, rep_ae2_bridge:matter_foundry×1 [rep_ae2_bridge:fluixing_replica_alloy_from_block (+1)]; Used in: 6: rep_ae2_bridge:chamber_frame, rep_ae2_bridge:chamber_frame_alt (+4) |
| Fluixing Replica Alloy Block | `rep_ae2_bridge:fluixing_replica_alloy_block` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:fluixing_replica_alloy_block]; mined rep_ae2_bridge:fluixing_replica_alloy_block; Used in: 1: rep_ae2_bridge:fluixing_replica_alloy_from_block |
| Living | `rep_ae2_bridge:living` | Registered in pack data. |
| Matter Assembler | `rep_ae2_bridge:matter_assembler` | Obtain: recipe crafting_shaped×2 [rep_ae2_bridge:matter_assembler (+1)]; mined rep_ae2_bridge:matter_assembler; Used in: 1: rep_ae2_bridge:replication_unit |
| Matter Cell Housing | `rep_ae2_bridge:matter_cell_housing` | Obtain: recipe crafting_shaped×1 [rep_ae2_bridge:matter_cell_housing]; Used in: 10: rep_ae2_bridge:matter_storage_cell_16k, rep_ae2_bridge:matter_storage_cell_16k_disassembly (+8) |
| Matter Foundry | `rep_ae2_bridge:matter_foundry` | Obtain: recipe crafting_shaped×1 [rep_ae2_bridge:matter_foundry]; mined rep_ae2_bridge:matter_foundry |
| Matter Infused Crystal | `rep_ae2_bridge:matter_infused_crystal` | Obtain: recipe rep_ae2_bridge:matter_foundry×1 [rep_ae2_bridge:matter_foundry_recipes_1]; Used in: 1: rep_ae2_bridge:replication_unit |
| 16k Matter Storage Cell | `rep_ae2_bridge:matter_storage_cell_16k` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:matter_storage_cell_16k]; Used in: 1: rep_ae2_bridge:matter_storage_cell_16k_disassembly |
| 1k Matter Storage Cell | `rep_ae2_bridge:matter_storage_cell_1k` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:matter_storage_cell_1k]; Used in: 1: rep_ae2_bridge:matter_storage_cell_1k_disassembly |
| 256k Matter Storage Cell | `rep_ae2_bridge:matter_storage_cell_256k` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:matter_storage_cell_256k]; Used in: 1: rep_ae2_bridge:matter_storage_cell_256k_disassembly |
| 4k Matter Storage Cell | `rep_ae2_bridge:matter_storage_cell_4k` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:matter_storage_cell_4k]; Used in: 1: rep_ae2_bridge:matter_storage_cell_4k_disassembly |
| 64k Matter Storage Cell | `rep_ae2_bridge:matter_storage_cell_64k` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:matter_storage_cell_64k]; Used in: 1: rep_ae2_bridge:matter_storage_cell_64k_disassembly |
| Creative Matter Storage Cell | `rep_ae2_bridge:matter_storage_cell_creative` | Registered in pack data. |
| MEGA Matter Cell Housing | `rep_ae2_bridge:mega_matter_cell_housing` | Obtain: recipe crafting_shaped×1 [rep_ae2_bridge:mega_matter_cell_housing]; Used in: 10: rep_ae2_bridge:mega_matter_storage_cell_16m, rep_ae2_bridge:mega_matter_storage_cell_16m_disassembly (+8) |
| 16M Matter Storage Cell | `rep_ae2_bridge:mega_matter_storage_cell_16m` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:mega_matter_storage_cell_16m]; Used in: 1: rep_ae2_bridge:mega_matter_storage_cell_16m_disassembly |
| 1M Matter Storage Cell | `rep_ae2_bridge:mega_matter_storage_cell_1m` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:mega_matter_storage_cell_1m]; Used in: 1: rep_ae2_bridge:mega_matter_storage_cell_1m_disassembly |
| 256M Matter Storage Cell | `rep_ae2_bridge:mega_matter_storage_cell_256m` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:mega_matter_storage_cell_256m]; Used in: 1: rep_ae2_bridge:mega_matter_storage_cell_256m_disassembly |
| 4M Matter Storage Cell | `rep_ae2_bridge:mega_matter_storage_cell_4m` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:mega_matter_storage_cell_4m]; Used in: 1: rep_ae2_bridge:mega_matter_storage_cell_4m_disassembly |
| 64M Matter Storage Cell | `rep_ae2_bridge:mega_matter_storage_cell_64m` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:mega_matter_storage_cell_64m]; Used in: 1: rep_ae2_bridge:mega_matter_storage_cell_64m_disassembly |
| Metallic | `rep_ae2_bridge:metallic` | Registered in pack data. |
| Nether | `rep_ae2_bridge:nether` | Registered in pack data. |
| Organic | `rep_ae2_bridge:organic` | Registered in pack data. |
| Precious | `rep_ae2_bridge:precious` | Registered in pack data. |
| Quantum | `rep_ae2_bridge:quantum` | Registered in pack data. |
| AE2-Replication Bridge | `rep_ae2_bridge:rep_ae2_bridge` | Obtain: recipe crafting_shaped×2, crafting_shapeless×1 [rep_ae2_bridge:rep_ae2_bridge (+2)]; mined rep_ae2_bridge:rep_ae2_bridge; Used in: 1: rep_ae2_bridge:cable_rep_ae2_bridge |
| Replica Processor | `rep_ae2_bridge:replica_processor` | Obtain: recipe rep_ae2_bridge:matter_foundry×1 [rep_ae2_bridge:matter_foundry_recipes_3]; Used in: 3: rep_ae2_bridge:matter_assembler, rep_ae2_bridge:matter_assembler_alt (+1) |
| Replication Unit | `rep_ae2_bridge:replication_unit` | Obtain: recipe crafting_shapeless×1 [rep_ae2_bridge:replication_unit]; mined rep_ae2_bridge:replication_unit |

## Integrations

- **Required library:** [Iskandert's Library](iskanderts-library.md).

## Evidence

- `pack/mods/replication-ae2-bridge.pw.toml` (`rep_ae2_bridge-3.2.0.4.1-neoforge-1.21.1.jar`, sha1 `cf42dad836a5973190d63422cce8c93e63c1539d`, CurseForge `1264781` / file `10361888`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `rep_ae2_bridge*.mixins.json`, and `docs/mods/reference/data/replication-ae2-bridge.tsv` (`31` rows).
