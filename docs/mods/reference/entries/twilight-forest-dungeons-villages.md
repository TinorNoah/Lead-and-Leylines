+++
path = "mods/twilight-forest-dungeons-villages.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "pack-override", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Twilight Forest - Dungeons & Villages

Twilight Forest - Dungeons & Villages (`tf_dnv`, `tf_dnv-neoforge-2.0.3.jar`, `both` sides, All Rights Reserved, author `gharielsl`) adds Twilight Forest villages, hedge dungeons, a Twilight Trader entity, five villager professions, and decorative/utility items (`29` TSV rows: `1` block, `1` entity, `1` entity-other, `19` items / `4` empty-obtain, `5` professions, `2` structures; `34` lang keys, `0` mixins).

## In this pack

- **Build:** `tf_dnv-neoforge-2.0.3.jar` (`sha1:405c5c758b09c5a3ed20785c642aa03669812fc9`, CurseForge `1271268` / file `9292509`, `side = "both"`, `pack/mods/twilight-forest-dungeons-villages.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1, 1.22)`), and [The Twilight Forest](the-twilight-forest.md) (`twilightforest` `[4.6.2780,)`, Forge-style `mandatory=true`).
- **Mixins:** None.
- **Pack overrides:** `pack/global_packs/required_data/lead-leylines-load-fixes/data/tf_dnv/recipe/` disables `6` recipes (`alchemy_table`, `butcher_table`, `composter`, `lumber_table`, `mushgloom_torch`, `mycologist_table`) with `neoforge:false` (`docs/mods/load-fixes-inventory.md:80`).
- **Runtime configs (Cristel Lib `cristellib/tf_dnv/structure_{toggle,placement}_config.json5`):**
  - `dungeon_hedge`: enabled, `spacing = 34`, `separation = 8`, `salt = 147206624`.
  - `twilight_village`: enabled, `spacing = 34`, `separation = 8`, `salt = 19573869`.

## Dimensions, biomes and structures

| Name | ID | Notes |
| --- | --- | --- |
| — | `tf_dnv:dungeon_hedge` | `minecraft:jigsaw`, `surface_structures`, runtime `spacing 68/16`; `8` Twilight Forest biomes (`twilightforest:clearing`, `dense_forest`, `dense_mushroom_forest` +5) |
| — | `tf_dnv:twilight_village` | `minecraft:jigsaw`, `surface_structures`, runtime `spacing 68/16`; `8` Twilight Forest biomes (`twilightforest:clearing`, `dense_forest`, `dense_mushroom_forest` +5) |

## Creatures and NPCs

| Name | ID | Notes |
| --- | --- | --- |
| Twilight Trader | `tf_dnv:twilight_trader` | entity, `misc`, health `10`, damage `6` |
| Seat | `tf_dnv:seat` | entity-other, `misc` |
| — | `tf_dnv:alchemy_trader` | `minecraft:villager_profession` |
| — | `tf_dnv:butcher_trader` | `minecraft:villager_profession` |
| — | `tf_dnv:farmer_trader` | `minecraft:villager_profession` |
| — | `tf_dnv:lumber_trader` | `minecraft:villager_profession` |
| — | `tf_dnv:mycologist_trader` | `minecraft:villager_profession` |

## Items and gear

Of the `4` empty-obtain items in the runtime TSV, `3` are obtained via trades in decompiled source (`tf_dnv:shroombrella` via `ModTrades.java` for `25–30` `trader_token`; `tf_dnv:miner_helmet` and `tf_dnv:moss_pickaxe` via `TwilightTrader.java`), and `tf_dnv:twilight_trader_spawn_egg` is spawn-egg/creative only.

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Mushgloom Torch (wall) | `tf_dnv:wall_mushgloom_torch` | block, hardness `0` |
| Alchemy Table | `tf_dnv:alchemy_table` | mined `tf_dnv:alchemy_table` (recipe disabled by `lead-leylines-load-fixes`) |
| Bonsai | `tf_dnv:bonsai` | mined `tf_dnv:bonsai` |
| Butcher Table | `tf_dnv:butcher_table` | mined `tf_dnv:butcher_table` (recipe disabled by `lead-leylines-load-fixes`) |
| Twilight Composter | `tf_dnv:composter` | mined `tf_dnv:composter` (recipe disabled by `lead-leylines-load-fixes`) |
| Flower | `tf_dnv:flower` | mined `tf_dnv:flower` |
| Leather Couch | `tf_dnv:leather_couch` | mined `tf_dnv:leather_couch` |
| Lumber Table | `tf_dnv:lumber_table` | mined `tf_dnv:lumber_table` (recipe disabled by `lead-leylines-load-fixes`) |
| Miner's Helmet | `tf_dnv:miner_helmet` | durability `200`, armor `+2`, toughness `+2`, kb res `+0.1`, `epicfight_poise:poise +8`; traded by `TwilightTrader` (`2` `trader_token`) |
| Moss Pickaxe | `tf_dnv:moss_pickaxe` | durability `1`, dmg `+1`, spd `-2.8`, `epicfight:stamina -1.5`, poise `+150`, stance `+8`; traded by `TwilightTrader` |
| Mushgloom Torch | `tf_dnv:mushgloom_torch` | mined `mushgloom_torch`, `wall_mushgloom_torch`; loot `tf_dnv:chests/dungeon_shroom` (recipe disabled) |
| Mushroom Bed | `tf_dnv:mushroom_bed` | mined `tf_dnv:mushroom_bed` |
| Mycologist Table | `tf_dnv:mycologist_table` | mined `tf_dnv:mycologist_table` (recipe disabled by `lead-leylines-load-fixes`) |
| Shroom Lantern | `tf_dnv:shroom_lantern` | mined `tf_dnv:shroom_lantern` |
| Shroombrella | `tf_dnv:shroombrella` | traded via `ModTrades.java` (`25–30` `trader_token`) |
| Steeleaf Lantern | `tf_dnv:steeleaf_lantern` | mined `tf_dnv:steeleaf_lantern` |
| Trader Token | `tf_dnv:trader_token` | loot `tf_dnv:chests/alchemy`, `dungeon`, `dungeon_barrel` (+55) |
| Twilight Trader Spawn Egg | `tf_dnv:twilight_trader_spawn_egg` | — (spawn egg / creative only) |
| Wood Chair | `tf_dnv:wood_chair` | mined `tf_dnv:wood_chair` |
| Wood Table | `tf_dnv:wood_table` | mined `tf_dnv:wood_table` |

## Technical behaviour

- **2× spacing difference:** Runtime TSV spacing/separation (`68/16`) for both `tf_dnv:dungeon_hedge` and `tf_dnv:twilight_village` is exactly 2× Cristel Lib's generated placement config (`34/8`).
- **Data:** `35` structure NBTs, `33` loot tables, `13` template pools, `7` recipes (`6` disabled by `lead-leylines-load-fixes`), `5` worldgen tags, `3` block tags, and `2` POI type tags.

## Integrations

- **Required:** [The Twilight Forest](the-twilight-forest.md).

## Evidence

- `pack/mods/twilight-forest-dungeons-villages.pw.toml` (`tf_dnv-neoforge-2.0.3.jar`, sha1 `405c5c758b09c5a3ed20785c642aa03669812fc9`, CurseForge `1271268` / `9292509`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and decompiled `ModItems.java`, `ModTrades.java`, `TwilightTrader.java`, `ModEntities.java`.
- Pack overrides: `pack/global_packs/required_data/lead-leylines-load-fixes/data/tf_dnv/recipe/`.
- Runtime configs: `cristellib/tf_dnv/structure_{toggle,placement}_config.json5`.
- Runtime inventory: `docs/mods/reference/data/twilight-forest-dungeons-villages.tsv` (`1` block, `1` entity, `1` entity-other, `19` items, `5` professions, `2` structures).
