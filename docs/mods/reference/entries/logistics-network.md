+++
path = "mods/logistics-network.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Logistics Networks

Logistics Networks (`logisticsnetworks`, `logisticsnetworks-1.21.1-1.18.1.jar`, `both` sides, `All Rights Reserved`, author(s) `AlmanX21`) adds wireless/networked logistics routers, filters, and cross-mod transfer integration (`25` TSV rows, `1080` jar entries, `33` data, `201` assets).

## In this pack

- **Build:** `logisticsnetworks-1.21.1-1.18.1.jar` (`sha1:1b1587be5b7f242e127cb9a0991a2aa69015db95`, CurseForge `1448257` / file `9806879`, `side = "both"`, `pack/mods/logistics-network.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "logisticsnetworks"`, `version = "1.18.1"`, `displayName = "LogisticsNetworks"`.
- **Declared non-loader dependencies:** `jei` (optional, `[19.27.0,)`), `mekanism` (optional, `[10.7.0,)`), `ars_nouveau` (optional, `[5.0.0,)`), `jade` (optional, `[15.0.0,)`), `iris` (optional, `[1.8,)`), `guideme` (optional, `[21.1.0,)`), `ae2` (optional, `[19.2.17,)`), `refinedstorage` (optional, `[2.0.9,)`), `sophisticatedcore` (optional, `[0,)`), `create` (optional, `[6.0.9,6.1.0)`), `buildinggadgets2` (optional, `[1.3.8,)`), `computercraft` (optional, `[1.113.0,)`), `curios` (optional, `[9.5.1,)`).
- **Mixins:** `logisticsnetworks.mixins.json` (`1` common / `0` client / `0` server), `logisticsnetworks.create.mixins.json` (`2` common / `0` client / `0` server), `logisticsnetworks.sable.mixins.json` (`2` common / `0` client / `0` server), `logisticsnetworks.buildinggadgets.mixins.json` (`7` common / `1` client / `0` server), `logisticsnetworks.functionalstorage.mixins.json` (`1` common / `0` client / `0` server), `logisticsnetworks.client.mixins.json` (`0` common / `1` client / `0` server).

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Logistics Node | `logisticsnetworks:logistics_node` | misc |

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Amount Filter | `logisticsnetworks:amount_filter` | Registered in pack data. |
| Ars Source Upgrade | `logisticsnetworks:ars_source_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:ars_source_upgrade] |
| Big Filter | `logisticsnetworks:big_filter` | Registered in pack data. |
| Computer | `logisticsnetworks:computer` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:computer]; mined logisticsnetworks:computer; Used in: 1: logisticsnetworks:server_rack |
| Diamond Upgrade | `logisticsnetworks:diamond_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:diamond_upgrade] |
| Dimensional Upgrade | `logisticsnetworks:dimensional_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:dimensional_upgrade] |
| Durability Filter | `logisticsnetworks:durability_filter` | Registered in pack data. |
| Gold Upgrade | `logisticsnetworks:gold_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:gold_upgrade] |
| Iron Upgrade | `logisticsnetworks:iron_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:iron_upgrade]; Used in: 2: logisticsnetworks:ars_source_upgrade, logisticsnetworks:mekanism_chemical_upgrade |
| Logistics Node | `logisticsnetworks:logistics_node` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:logistics_node] |
| Medium Filter | `logisticsnetworks:medium_filter` | Registered in pack data. |
| Mekanism Chemical Upgrade | `logisticsnetworks:mekanism_chemical_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:mekanism_chemical_upgrade] |
| Mod Filter | `logisticsnetworks:mod_filter` | Registered in pack data. |
| Regex Filter | `logisticsnetworks:name_filter` | Registered in pack data. |
| NBT Filter | `logisticsnetworks:nbt_filter` | Registered in pack data. |
| Netherite Upgrade | `logisticsnetworks:netherite_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:netherite_upgrade] |
| Network Upgrade | `logisticsnetworks:network_upgrade` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:network_upgrade_ae2] |
| Pattern Setter | `logisticsnetworks:pattern_setter` | Registered in pack data. |
| Recipe Card | `logisticsnetworks:recipe_card` | Obtain: recipe crafting_shapeless×1 [logisticsnetworks:recipe_card] |
| Logistics Server | `logisticsnetworks:server_rack` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:server_rack]; mined logisticsnetworks:server_rack |
| Slot Filter | `logisticsnetworks:slot_filter` | Registered in pack data. |
| Filter | `logisticsnetworks:small_filter` | Registered in pack data. |
| Tag Filter | `logisticsnetworks:tag_filter` | Registered in pack data. |
| Wrench | `logisticsnetworks:wrench` | Obtain: recipe crafting_shaped×1 [logisticsnetworks:wrench] |

## Integrations

- **Optional compatibility declared in TOML:** JEI, Mekanism, Ars Nouveau, Jade, Iris, GuideME, Applied Energistics 2, Refined Storage, Sophisticated Core, Create, Building Gadgets 2, CC: Tweaked, and Curios.

## Evidence

- `pack/mods/logistics-network.pw.toml` (`logisticsnetworks-1.21.1-1.18.1.jar`, sha1 `1b1587be5b7f242e127cb9a0991a2aa69015db95`, CurseForge `1448257` / file `9806879`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/logistics-network.tsv` (`25` rows).
