+++
path = "mods/xnet.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# XNet

XNet (`xnet`, `xnet-1.21-7.0.10.jar`, `both` sides, `MIT License https://github.com/McJtyMods/XNet/blob/1.21_neo/LICENCE`) adds cable-based multi-channel item, fluid, energy, and logic routing networks (`28` TSV rows, `523` jar entries, `92` data, `150` assets).

## In this pack

- **Build:** `xnet-1.21-7.0.10.jar` (`sha1:c488159145e37badda7f36d879ea0c0de76a7cda`, CurseForge `260912` / file `10108460`, `side = "both"`, `pack/mods/xnet.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "xnet"`, `version = "manifest-substituted"`, `displayName = "XNet"`.
- **Declared non-loader dependencies:** `mcjtylib` (optional, `[1.21-9.0.21,)`), `rftoolsbase` (optional, `[1.21-6.0.11,)`).
- **Mixins:** None.
- **Runtime config:** `config/xnet-server.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Advanced Connector | `xnet:advanced_connector` | hardness 1 |
| Connector | `xnet:connector` | hardness 1 |
| Network Cable | `xnet:netcable` | hardness 1 |
| Advanced Blue Connector | `xnet:advanced_connector_blue` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:advanced_connector_blue (+1)]; mined xnet:advanced_connector |
| Advanced Green Connector | `xnet:advanced_connector_green` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:advanced_connector_green (+1)]; mined xnet:advanced_connector |
| Advanced Red Connector | `xnet:advanced_connector_red` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:advanced_connector_red (+1)]; mined xnet:advanced_connector |
| Advanced Routing Connector (NOT) | `xnet:advanced_connector_routing` | Obtain: recipe crafting_shaped×1 [xnet:advanced_connector_routing]; mined xnet:advanced_connector |
| Advanced Yellow Connector | `xnet:advanced_connector_yellow` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:advanced_connector_yellow (+1)]; mined xnet:advanced_connector |
| Antenna | `xnet:antenna` | Obtain: recipe crafting_shaped×1 [xnet:antenna]; mined xnet:antenna |
| Antenna Base | `xnet:antenna_base` | Obtain: recipe crafting_shaped×1 [xnet:antenna_base]; mined xnet:antenna_base |
| Antenna Dish | `xnet:antenna_dish` | Obtain: recipe crafting_shaped×1 [xnet:antenna_dish]; mined xnet:antenna_dish |
| Blue Connector | `xnet:connector_blue` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:connector_blue (+1)]; mined xnet:connector; Used in: 1: xnet:advanced_connector_blue |
| Green Connector | `xnet:connector_green` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:connector_green (+1)]; mined xnet:connector; Used in: 1: xnet:advanced_connector_green |
| Red Connector | `xnet:connector_red` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:connector_red (+1)]; mined xnet:connector; Used in: 1: xnet:advanced_connector_red |
| Routing Connector | `xnet:connector_routing` | Obtain: recipe crafting_shaped×1 [xnet:connector_routing]; mined xnet:connector; Used in: 1: xnet:advanced_connector_routing |
| Connector Upgrade Kit | `xnet:connector_upgrade` | Obtain: recipe crafting_shaped×1 [xnet:connector_upgrade] |
| Yellow Connector | `xnet:connector_yellow` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:connector_yellow (+1)]; mined xnet:connector; Used in: 1: xnet:advanced_connector_yellow |
| Controller | `xnet:controller` | Obtain: recipe crafting_shaped×1 [xnet:controller]; mined xnet:controller |
| Facade | `xnet:facade` | Obtain: recipe crafting_shaped×1 [xnet:facade] |
| Blue Network Cable | `xnet:netcable_blue` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:netcable_blue (+1)]; mined xnet:netcable |
| Green Network Cable | `xnet:netcable_green` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:netcable_green (+1)]; mined xnet:netcable |
| Red Network Cable | `xnet:netcable_red` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:netcable_red (+1)]; mined xnet:netcable |
| Routing Network Cable | `xnet:netcable_routing` | Obtain: recipe crafting_shaped×1 [xnet:netcable_routing]; mined xnet:netcable |
| Yellow Network Cable | `xnet:netcable_yellow` | Obtain: recipe crafting_shaped×1, crafting_shapeless×1 [xnet:netcable_yellow (+1)]; mined xnet:netcable |
| Redstone Proxy | `xnet:redstone_proxy` | Obtain: recipe crafting_shaped×1 [xnet:redstone_proxy]; mined xnet:redstone_proxy; Used in: 1: xnet:redstoneproxy_update |
| Redstone Proxy (update) | `xnet:redstone_proxy_upd` | Obtain: recipe crafting_shapeless×1 [xnet:redstoneproxy_update]; mined xnet:redstone_proxy_upd |
| Router | `xnet:router` | Obtain: recipe crafting_shaped×1 [xnet:router]; mined xnet:router |
| Wireless Router | `xnet:wireless_router` | Obtain: recipe crafting_shaped×1 [xnet:wireless_router]; mined xnet:wireless_router |

## Integrations

- **Related:** [McJtyLib](mcjtylib.md), [RFTools Base](rftools-base.md), [XNet Gases](xnet-gases.md).

## Evidence

- `pack/mods/xnet.pw.toml` (`xnet-1.21-7.0.10.jar`, sha1 `c488159145e37badda7f36d879ea0c0de76a7cda`, CurseForge `260912` / file `10108460`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/xnet.tsv` (`28` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/xnet-server.toml`.
