+++
path = "mods/chestwright.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Chestwright

Chestwright (`chestwright`, `chestwright-neoforge-0.7.0-mc1.21.1.jar`, `both` sides, `All Rights Reserved`, author `JustJosh99`) links nearby chests around a Chestwright Core into a single searchable storage network (`32` TSV rows, `474` jar files, `69` data, `188` assets, `118` decompiled Java files).

## In this pack

- **Build:** `chestwright-neoforge-0.7.0-mc1.21.1.jar` (`sha1:a16bbf9962726e8318658c623a24617aaa5753eb`, CurseForge `1846418` / file `10523873`, `side = "both"`, `pack/mods/chestwright.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "chestwright"`, `version = "0.7.0"`, `displayName = "Chestwright"`, `pack_format = 34`.
- **Dependencies:** Requires `neoforge` `[21.1.0,)` and `minecraft` `[1.21.1,1.21.2)`.
- **Mixins (`chestwright.mixins.json`, `required: true`, `defaultRequire = 1`):** `4` common (`BlockItemMixin`, `LevelMixin`, `RepairItemRecipeMixin`, `ServerPlayerGameModeMixin`), `0` client, `0` server.
- **Pack overrides / runtime config:** None under `pack/`; runtime `config/chestwright-server.json`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Alarm Tile | `chestwright:alarm_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:alarm_tile] |
| Archive Vault | `chestwright:archive_vault` | Obtain: recipe crafting_shaped×1 [chestwright:archive_vault]; mined chestwright:archive_vault; Used in: 1: chestwright:astrite_vault |
| Astrite Frame | `chestwright:astrite_frame` | Obtain: recipe crafting_shaped×1 [chestwright:astrite_frame] |
| Astrite Ingot | `chestwright:astrite_ingot` | Obtain: recipe blasting×1, smelting×1 [chestwright:astrite_ingot_from_blasting (+1)]; Used in: 13: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+11) |
| Astrite Lock Tile | `chestwright:astrite_lock_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:astrite_lock_tile] |
| Astrite Ore | `chestwright:astrite_ore` | Obtain: mined chestwright:astrite_ore |
| Astrite Vault | `chestwright:astrite_vault` | Obtain: recipe chestwright:vault_upgrade×1 [chestwright:astrite_vault]; mined chestwright:astrite_vault |
| Blank Tile | `chestwright:blank_tile` | Obtain: recipe crafting_shaped×1 [chestwright:blank_tile]; Used in: 8: chestwright:alarm_tile, chestwright:export_tile (+6) |
| Brass Frame | `chestwright:brass_frame` | Obtain: recipe crafting_shaped×1 [chestwright:brass_frame] |
| Brass Ingot | `chestwright:brass_ingot` | Used in: 136: advanced_ae:eaelargeappupgrade, advanced_ae:smallappupgrade (+134) |
| Brass Key | `chestwright:brass_key` | Obtain: recipe crafting_shapeless×1 [chestwright:brass_key] |
| Brass Pocket Watch | `chestwright:brass_pocket_watch` | durability 256; Obtain: recipe crafting_shaped×1 [chestwright:brass_pocket_watch]; Used in: 1: chestwright:ender_pocket_watch |
| Chalk Tag | `chestwright:chalk_tag` | Obtain: recipe crafting_shapeless×1 [chestwright:chalk_tag] |
| Copper Linker | `chestwright:copper_linker` | Obtain: recipe crafting_shaped×1 [chestwright:copper_linker] |
| Diamond Frame | `chestwright:diamond_frame` | Obtain: recipe crafting_shaped×1 [chestwright:diamond_frame] |
| Drop-off Chest | `chestwright:drop_off_chest` | Obtain: recipe crafting_shaped×1 [chestwright:drop_off_chest]; mined chestwright:drop_off_chest |
| Drop-off Pad | `chestwright:drop_off_pad` | Obtain: recipe crafting_shaped×1 [chestwright:drop_off_pad]; mined chestwright:drop_off_pad |
| Ender Pocket Watch | `chestwright:ender_pocket_watch` | Obtain: recipe crafting_shapeless×1 [chestwright:ender_pocket_watch] |
| Export Tile | `chestwright:export_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:export_tile] |
| Import Tile | `chestwright:import_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:import_tile] |
| Iron Frame | `chestwright:iron_frame` | Obtain: recipe crafting_shaped×1 [chestwright:iron_frame] |
| Lock Tile | `chestwright:lock_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:lock_tile]; Used in: 1: chestwright:astrite_lock_tile |
| Lockpick | `chestwright:lockpick` | durability 4; Obtain: recipe crafting_shaped×1 [chestwright:lockpick] |
| Machine Tile | `chestwright:machine_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:machine_tile] |
| Netherite Frame | `chestwright:netherite_frame` | Obtain: recipe crafting_shaped×1 [chestwright:netherite_frame] |
| Raw Astrite | `chestwright:raw_astrite` | Obtain: mined chestwright:astrite_ore; Used in: 2: chestwright:astrite_ingot_from_blasting, chestwright:astrite_ingot_from_smelting |
| Remote Tile | `chestwright:remote_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:remote_tile] |
| Speed Tile | `chestwright:speed_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:speed_tile] |
| Stock Tile | `chestwright:stock_tile` | Obtain: recipe crafting_shapeless×1 [chestwright:stock_tile] |
| Chestwright Core | `chestwright:storage_core` | Obtain: recipe crafting_shaped×1 [chestwright:storage_core]; mined chestwright:storage_core |
| Tally Board | `chestwright:tally_board` | Obtain: recipe crafting_shaped×1 [chestwright:tally_board]; mined chestwright:tally_board |
| Wright's Notebook | `chestwright:wright_notebook` | Obtain: recipe crafting_shapeless×1 [chestwright:wright_notebook] |

## Evidence

- `pack/mods/chestwright.pw.toml` (`chestwright-neoforge-0.7.0-mc1.21.1.jar`, sha1 `a16bbf9962726e8318658c623a24617aaa5753eb`, CurseForge `1846418` / file `10523873`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `chestwright.mixins.json`, and `docs/mods/reference/data/chestwright.tsv` (`32` rows).
