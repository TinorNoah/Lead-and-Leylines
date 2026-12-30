+++
path = "mods/create-integrated-farming.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Integrated Farming

Create: Integrated Farming (`create_integrated_farming`, `create-integrated-farming-1.4.5.jar`, `both` sides, LGPL-3.0-or-later license, author `DragonsPlus`) adds Create farming and fishing automation blocks including Roosts, Fishing Nets, and Vacuum Harvesters (`4` `item` rows, `0` empty-obtain).

## In this pack

- **Build:** `create-integrated-farming-1.4.5.jar` (`side = "both"`, `pack/mods/create-integrated-farming.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:110`.
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `create_integrated_farming-server.toml` (`mushroomColoniesDropSelf = false`, `vacuumHarvesterRange = 10`, `vacuumHarvesterChargeTime = 600`, `fishingNetChecksOpenWater = true`, `fishingNetCooldownMultiplier = 8`).

## Food and farming

| Name | ID | Obtain |
| --- | --- | --- |
| Chicken Roost | `create_integrated_farming:chicken_roost` | mined `create_integrated_farming:chicken_roost` |
| Fishing Net | `create_integrated_farming:fishing_net` | `crafting_shaped×1`; mined |
| Roost | `create_integrated_farming:roost` | `crafting_shaped×1`; mined |
| Vacuum Harvester | `create_integrated_farming:vacuum_harvester` | `crafting_shapeless×1`; mined |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.0,)`, `minecraft`, `create` ([create](create.md)), and `create_dragons_plus` ([create-dragons-plus](create-dragons-plus.md)). Optional compat: `netherexp`, `tide`, `starcatcher`, `hapi`, `hybrid_aquatic`, `confluence`, `vanillabackport`, `createenchantablemachinery` ([create-enchantable-machinery](create-enchantable-machinery.md)). Uses `META-INF/accesstransformer.cfg`. No nested JarJar libraries.
- **Mixins (`JAVA_21`, `6` configs, `21` common, `0` client):** `create_integrated_farming` (`7`), `createenchantablemachinery` (`2`), `netherexp` (`1`), `delightoflight` (`1`), `sable` (`9`), `tide` (`1`).

## Integrations

- **Required dependencies:** [create](create.md) and [create-dragons-plus](create-dragons-plus.md).
- **Compat mixin:** [create-enchantable-machinery](create-enchantable-machinery.md).

## Evidence

- `pack/mods/create-integrated-farming.pw.toml` (`create-integrated-farming-1.4.5.jar`, sha1 `480e7b9c344b98c61052a7ffb005dd0a07dde15c`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, all `6` `create_integrated_farming*.mixins.json` files, `META-INF/accesstransformer.cfg`.
- Runtime config `create_integrated_farming-server.toml`.
- Runtime inventory: `docs/mods/reference/data/create-integrated-farming.tsv` (`4` items).
- `docs/mods/content.md:110`.
