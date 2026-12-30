+++
path = "mods/elysium-api.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Elysium API

Elysium API (`elysium_api`, `ElysiumAPI-1.21.1-2.0.1.jar`, `both` sides, `LGPL-2.1`, author `ThatJadenXgamer`) provides Java and data-driven utilities plus builder/structure tools used by [Jaden's Nether Expansion](jadens-nether-expansion.md) (`5` TSV rows, `1` data file, `36` asset files, `5` lang keys, `107` decompiled source files).

## In this pack

- **Build:** `ElysiumAPI-1.21.1-2.0.1.jar` (`sha1:01754addbc1d0607d81fcd37e0605138bec4ceaf`, CurseForge `1158628` / file `8707151`, `side = "both"`, `pack/mods/elysium-api.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "elysium_api"`, `version = "2.0.1"`, `181`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Requires `neoforge` (`[21.1.230,)`, `BOTH`) and `minecraft` (`[1.21.1]`, `BOTH`).
- **Mixins (`elysium_api.mixins.json`, `defaultRequire = 1`):** `29` common, `5` client, `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/elysium_api-common.toml`):** `[buildingTools]` `blockSwap = false`.

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Glass Structure Void | `elysium_api:glass_structure_void` | Developer/builder structure editing utility item. |
| Mob Barrier | `elysium_api:mob_barrier` | Developer/builder mob-blocking barrier utility item. |
| Panorama Camera | `elysium_api:panorama_camera` | Developer/builder panorama capture tool. |
| Solid Structure Void | `elysium_api:solid_structure_void` | Developer/builder solid structure void block/item. |
| Structure Stamp Anchor | `elysium_api:structure_stamp_anchor` | Developer/builder structure stamping anchor item. |

## Technical behaviour

- Supplies shared biome/block/mixin utilities and creative building tools (`blockSwap = false` keeps default block placement behavior).

## Integrations

- **Used by:** [Jaden's Nether Expansion](jadens-nether-expansion.md) (`docs/mods/nether.md:15`).

## Evidence

- `pack/mods/elysium-api.pw.toml` (`ElysiumAPI-1.21.1-2.0.1.jar`, sha1 `01754addbc1d0607d81fcd37e0605138bec4ceaf`, CurseForge `1158628` / `8707151`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg` (`181` lines), and `elysium_api.mixins.json`.
- `docs/mods/reference/data/elysium-api.tsv` (`5` rows) and runtime `.cache/mod-reference/server-config/elysium_api-common.toml`.
