+++
path = "mods/more-gateways.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# More Gateways

More Gateways (`gatewaysgalore`, `more-gateways-1.0.2.jar`, `both` sides, MIT, author `saywhat`) adds **46** craftable data-only gateways for [gateways-to-eternity](gateways-to-eternity.md): **19** single-mob basic gateways, **10** endless gateways, and **17** themed multi-wave boss/gauntlet gateways. Total: **46** runtime gateway rows (`0` items, blocks, entities, or mixins).

Required dependencies: `neoforge` `[21.1.187,)`, `minecraft` `[1.21.1,1.21.2)`, `gateways` `[5.1.0,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Data-only addon:** Ships `49` gateway JSONs/dirs and `49` recipe JSONs/dirs under `data/gatewaysgalore/` (`46` active runtime gateways). No mixins or generated configs.

## Technical behaviour

- **Lang:** 81 keys (all 81 tooltip/description/message/advancement keys).
- **Categories:** Basic single-mob gateways (`19`), endless gateways (`10`), and multi-wave themed gauntlets (`17`).

## Bosses, raids and events

| Group | IDs | Notes |
| --- | --- | --- |
| Basic gateway (19) | `gatewaysgalore:basic/bogged` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/breeze` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/cave_spider` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/creeper` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/drowned` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/guardian` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/hoglin` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/husk` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/magma_cube` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/phantom` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/pillager` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/skeleton` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/spider` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/stray` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/vindicator` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/witch` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/wither_skeleton` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/zombie` | Single-mob gateway (`data file`). |
| Basic gateway (19) | `gatewaysgalore:basic/zombified_piglin` | Single-mob gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/breeze` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/creeper` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/horde` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/magma_cube` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/phantom` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/pillager` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/skeleton` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/spider` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/wither_skeleton` | Endless wave gateway (`data file`). |
| Endless gateway (10) | `gatewaysgalore:endless/zombie` | Endless wave gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:champions_gauntlet` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:creeper_carnival` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:deep_dark` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:desert_tomb` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:end_citadel` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:forgotten_crypt` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:frozen_wastes` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:illager_raid` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:magma_depths` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:nether_bastion` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:pandemonium` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:phantom_skies` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:spider_nest` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:sunken_temple` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:trial_chambers` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:witch_coven` | Multi-wave themed gateway (`data file`). |
| Themed gateway (17) | `gatewaysgalore:withers_court` | Multi-wave themed gateway (`data file`). |

## Integrations

- **Required dependency:** [gateways-to-eternity](gateways-to-eternity.md) (`gateways` `[5.1.0,)`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `more-gateways-1.0.2.jar` (`META-INF/neoforge.mods.toml`, `data/gatewaysgalore/`).
- Runtime data: `docs/mods/reference/data/more-gateways.tsv` (46 rows).
