+++
path = "mods/nether-villager-trader.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Nether Villager Trader

Nether Villager Trader (`nethervillagertrader`, `nethervillagertrader-2.0.0-neoforge-1.21.1.jar`, `both` sides, All Rights Reserved, author `Leonxkingx`) adds the Nether Trader villager profession, the Nether Trader Mansion structure in Warped Forests, Hell gear, and a Ghast Protection potion (`13` TSV rows, `29` data files, `32` asset files, `25` lang keys, `23` decompiled source files).

## In this pack

- **Build:** `nethervillagertrader-2.0.0-neoforge-1.21.1.jar` (`sha1:b361751be52755846616967b09373f2ea35e3552`, CurseForge `989053` / file `7154899`, `side = "both"`, `pack/mods/nether-villager-trader.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "nethervillagertrader"`, `version = "2.0.0"`, `pack_format = 48`, `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.1.92,)`, `AFTER`, `BOTH`) and `minecraft` (`[1.21.1]`, `AFTER`, `BOTH`).
- **Pack overrides:** None under `pack/`.
- **Runtime placement (`cristellib/nethervillagertrader/structure_placement_config.json5`):** Base spacing/separation `35/25` (`salt: 185123330`), doubled at runtime to `70/50`.

## Dimensions, biomes and structures

| Name | ID | Notes |
|---|---|---|
| Nether Trader Mansion | `nethervillagertrader:nether_trader_mansion` | `minecraft:jigsaw` surface structure in `minecraft:warped_forest`; Cristel Lib base `35/25`, runtime spacing/separation `70/50`. |

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Nether Trader | `nethervillagertrader:nether_trader` | Villager profession bound to `nethervillagertrader:nether_trader_profession_block`; trades Hell gear across Levels 1–5 (`NethervillagertraderModTrades.java`). |

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Ghast protection | `nethervillagertrader:ghasteffect` | Status effect granted by Hell Potion. |

## Items and gear

All trade offers below come directly from `NethervillagertraderModTrades.java` (`VillagerTradesEvent`).

| Name | ID | Notes |
|---|---|---|
| Hell Armor Boots | `nethervillagertrader:hell_armor_boots` | Durability `364`, armor `+3`, toughness `+1`, KB res `+0.1`; Level 2 trade (`12` Emeralds, max `2`). |
| Hell Armor Chestplate | `nethervillagertrader:hell_armor_chestplate` | Durability `448`, armor `+7`, toughness `+1`, KB res `+0.1`; Level 5 trade (`28` Emeralds, max `2`). |
| Hell Armor Helmet | `nethervillagertrader:hell_armor_helmet` | Durability `308`, armor `+3`, toughness `+1`, KB res `+0.1`; Level 3 trade (`15` Emeralds, max `2`). |
| Hell Armor Leggings | `nethervillagertrader:hell_armor_leggings` | Durability `420`, armor `+6`, toughness `+1`, KB res `+0.1`; Level 4 trade (`22` Emeralds, max `2`). |
| Hell Axe | `nethervillagertrader:hell_axe` | Durability `1000`, attack damage `+5`, attack speed `-3`; Level 5 trade (`32` Emeralds + `1` Fire Charge, max `1`). |
| Hell Ingot | `nethervillagertrader:hell_ingot` | Shapeless recipe (`hell_ingot_recipe`) or Level 1 trade (`3` Emeralds + `1` Blaze Powder, max `5`); used in `hell_sword_recipe` and `tradingblockrecipe`. |
| Hell Potion | `nethervillagertrader:hell_potion` | Grants Ghast protection (`nutrition 0`, `saturation 0`); Level 1 trade (`2` Emeralds, max `10`). |
| Hell Sword | `nethervillagertrader:hell_sword` | Durability `1000`, attack damage `+6`, attack speed `-2.4`; shaped recipe (`hell_sword_recipe`) or Level 4 trade (`24` Emeralds + `1` Blaze Powder, max `2`). |
| Hell Sickle | `nethervillagertrader:nether_sickle` | Durability `1000`, attack damage `+4`, attack speed `-2.3`; Level 3 trade (`20` Emeralds + `1` Blaze Powder, max `2`). |
| Nether Trader Profession Block | `nethervillagertrader:nether_trader_profession_block` | Workstation for the Nether Trader profession; shaped recipe (`tradingblockrecipe`). |

## Technical behaviour

- Weapons and armor carry Epic Fight / Poise modifiers in the runtime TSV (`epicfight:stamina`, `epicfight_poise:poise`, `poise_damage`, `stance_damage`).

## Integrations

- Standalone Nether trading content; no required mod integrations.

## Evidence

- `pack/mods/nether-villager-trader.pw.toml` (`nethervillagertrader-2.0.0-neoforge-1.21.1.jar`, sha1 `b361751be52755846616967b09373f2ea35e3552`, CurseForge `989053` / `7154899`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `.cache/mod-reference/src/nether-villager-trader/main/nethervillagertrader/init/NethervillagertraderModTrades.java`.
- `docs/mods/reference/data/nether-villager-trader.tsv` (`13` rows) and runtime `cristellib/nethervillagertrader/structure_placement_config.json5`.
