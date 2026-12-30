+++
path = "mods/hephaestus-tools.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Hephaestus Tools

Hephaestus Tools (`hephaestus_tools`, `hephaestus_tools-neoforge-1.21.1-1.1.0.jar`, `both` sides, `All rights reserved`) adds modular castable tools, weapon parts, casts, and the Forge Table for Hephaestus Forge (`40` TSV rows, `3,106` jar files, `2,435` data, `443` assets, `166` decompiled Java files).

## In this pack

- **Build:** `hephaestus_tools-neoforge-1.21.1-1.1.0.jar` (`sha1:7830e63e80e0e48f1cc6251b43ae396e2daef305`, CurseForge `1725286` / file `10401373`, `side = "both"`, `pack/mods/hephaestus-tools.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "hephaestus_tools"`, `version = "1.1.0"`, `displayName = "Hephaestus Tools"`.
- **Dependencies:** Requires `neoforge` `[21.1.220,)`, `minecraft` `[1.21.1,)`, `titamlib` `[1.0.3,)` (`AFTER`), and `player_animation_library` `[1.1.0,)` (`AFTER`, `CLIENT`); optional `hephaestus` `[1.0.0,)` (`AFTER`).
- **Mixins (`hephaestus_tools.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.titammods.titamlib.mixin.TitamMixinPlugin`):** `4` common (`ServerPlayerGameModeMixin`, `SmithingTransformRecipeMixin`, `TableBlockEntityMixin`, `CastingTableRecipeMixin`) + `4` client (`client.CameraMixin`, `client.HumanoidModelMixin`, `client.SlotAccessor`, `client.ItemInHandLayerMixin`) = `8` mixins (`0` server).
- **Pack overrides:** None under `pack/`.

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Broad Axe | `hephaestus_tools:broad_axe` | durability 1 |
| Cleaver | `hephaestus_tools:cleaver` | durability 1 |
| Dagger | `hephaestus_tools:dagger` | durability 1 |
| Excavator | `hephaestus_tools:excavator` | durability 1 |
| Forge Key | `hephaestus_tools:forge_key` | Obtain: recipe crafting_shapeless×1 [hephaestus_tools:forge_key] |
| Hand Axe | `hephaestus_tools:hand_axe` | durability 1 |
| Kama | `hephaestus_tools:kama` | durability 1 |
| Great Edge | `hephaestus_tools:large_blade` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/large_blade (+46)]; Used in: 47: hephaestus_tools:casting/casts/large_blade_cast, hephaestus_tools:melting/compat/adamant/large_blade (+45) |
| Mattock | `hephaestus_tools:mattock` | durability 1 |
| Paxel | `hephaestus_tools:paxel` | durability 1 |
| Pickaxe | `hephaestus_tools:pickaxe` | durability 1 |
| Scythe | `hephaestus_tools:scythe` | durability 1 |
| Sledge Hammer | `hephaestus_tools:sledge_hammer` | durability 1 |
| Small Blade | `hephaestus_tools:small_blade` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/small_blade (+46)]; Used in: 47: hephaestus_tools:casting/casts/small_blade_cast, hephaestus_tools:melting/compat/adamant/small_blade (+45) |
| Sword | `hephaestus_tools:sword` | durability 1 |
| Vein Hammer | `hephaestus_tools:vein_hammer` | durability 1 |

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Shovel Head | `hephaestus_tools:adze_head` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/adze_head (+46)]; Used in: 47: hephaestus_tools:casting/casts/adze_head_cast, hephaestus_tools:melting/compat/adamant/adze_head (+45) |
| Shovel Head Cast | `hephaestus_tools:adze_head_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/adze_head_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/adze_head, hephaestus_tools:casting/compat/aluminum/adze_head (+44) |
| Forge Table | `hephaestus_tools:arsenal_table` | Obtain: recipe crafting_shaped×1 [hephaestus_tools:arsenal_table]; mined hephaestus_tools:arsenal_table |
| Broad Axe Head | `hephaestus_tools:broad_axe_head` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/broad_axe_head (+46)]; Used in: 47: hephaestus_tools:casting/casts/broad_axe_head_cast, hephaestus_tools:melting/compat/adamant/broad_axe_head (+45) |
| Broad Axe Head Cast | `hephaestus_tools:broad_axe_head_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/broad_axe_head_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/broad_axe_head, hephaestus_tools:casting/compat/aluminum/broad_axe_head (+44) |
| Maul | `hephaestus_tools:hammer_head` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/hammer_head (+46)]; Used in: 47: hephaestus_tools:casting/casts/hammer_head_cast, hephaestus_tools:melting/compat/adamant/hammer_head (+45) |
| Maul Cast | `hephaestus_tools:hammer_head_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/hammer_head_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/hammer_head, hephaestus_tools:casting/compat/aluminum/hammer_head (+44) |
| Great Edge Cast | `hephaestus_tools:large_blade_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/large_blade_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/large_blade, hephaestus_tools:casting/compat/aluminum/large_blade (+44) |
| Forge Slab | `hephaestus_tools:large_plate` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/large_plate (+46)]; Used in: 47: hephaestus_tools:casting/casts/large_plate_cast, hephaestus_tools:melting/compat/adamant/large_plate (+45) |
| Forge Slab Cast | `hephaestus_tools:large_plate_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/large_plate_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/large_plate, hephaestus_tools:casting/compat/aluminum/large_plate (+44) |
| Pattern | `hephaestus_tools:pattern` | Obtain: recipe crafting_shaped×1 [hephaestus_tools:pattern]; Used in: 12: hephaestus_tools:wood_adze_head, hephaestus_tools:wood_broad_axe_head (+10) |
| Pickaxe Head | `hephaestus_tools:pick_head` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/pick_head (+46)]; Used in: 47: hephaestus_tools:casting/casts/pick_head_cast, hephaestus_tools:melting/compat/adamant/pick_head (+45) |
| Pickaxe Head Cast | `hephaestus_tools:pick_head_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/pick_head_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/pick_head, hephaestus_tools:casting/compat/aluminum/pick_head (+44) |
| Axe Bit | `hephaestus_tools:small_axe_head` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/small_axe_head (+46)]; Used in: 47: hephaestus_tools:casting/casts/small_axe_head_cast, hephaestus_tools:melting/compat/adamant/small_axe_head (+45) |
| Axe Bit Cast | `hephaestus_tools:small_axe_head_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/small_axe_head_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/small_axe_head, hephaestus_tools:casting/compat/aluminum/small_axe_head (+44) |
| Small Blade Cast | `hephaestus_tools:small_blade_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/small_blade_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/small_blade, hephaestus_tools:casting/compat/aluminum/small_blade (+44) |
| Clamp Band | `hephaestus_tools:tool_binding` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/tool_binding (+46)]; Used in: 47: hephaestus_tools:casting/casts/tool_binding_cast, hephaestus_tools:melting/compat/adamant/tool_binding (+45) |
| Clamp Band Cast | `hephaestus_tools:tool_binding_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/tool_binding_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/tool_binding, hephaestus_tools:casting/compat/aluminum/tool_binding (+44) |
| Haft | `hephaestus_tools:tool_handle` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/tool_handle (+46)]; Used in: 47: hephaestus_tools:casting/casts/tool_handle_cast, hephaestus_tools:melting/compat/adamant/tool_handle (+45) |
| Haft Cast | `hephaestus_tools:tool_handle_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/tool_handle_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/tool_handle, hephaestus_tools:casting/compat/aluminum/tool_handle (+44) |
| Forge Patch | `hephaestus_tools:tough_binding` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/tough_binding (+46)]; Used in: 47: hephaestus_tools:casting/casts/tough_binding_cast, hephaestus_tools:melting/compat/adamant/tough_binding (+45) |
| Forge Patch Cast | `hephaestus_tools:tough_binding_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/tough_binding_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/tough_binding, hephaestus_tools:casting/compat/aluminum/tough_binding (+44) |
| Great Haft | `hephaestus_tools:tough_handle` | Obtain: recipe hephaestus:casting_table×46, stonecutting×1 [hephaestus_tools:casting/compat/adamant/tough_handle (+46)]; Used in: 47: hephaestus_tools:casting/casts/tough_handle_cast, hephaestus_tools:melting/compat/adamant/tough_handle (+45) |
| Great Haft Cast | `hephaestus_tools:tough_handle_cast` | Obtain: recipe hephaestus:casting_table×1 [hephaestus_tools:casting/casts/tough_handle_cast]; Used in: 46: hephaestus_tools:casting/compat/adamant/tough_handle, hephaestus_tools:casting/compat/aluminum/tough_handle (+44) |

## Integrations

- **Hephaestus Forge:** Optional `AFTER` integration casting modular tool parts in [Hephaestus Forge](hephaestus-forge.md) casting tables.
- **Libraries:** Requires `titamlib` and `player_animation_library` (client).

## Evidence

- `pack/mods/hephaestus-tools.pw.toml` (`hephaestus_tools-neoforge-1.21.1-1.1.0.jar`, sha1 `7830e63e80e0e48f1cc6251b43ae396e2daef305`, CurseForge `1725286` / `10401373`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `hephaestus_tools.mixins.json`, and `docs/mods/reference/data/hephaestus-tools.tsv` (`40` rows).
