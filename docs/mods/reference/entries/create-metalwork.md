+++
path = "mods/create-metalwork.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Metalwork

Create: Metalwork (`createmetalwork`, `createmetalwork-neoforge-1.21.1-3.2.0.jar`, `both` sides, GPL-3.0 license, author `average_anime`) adds molten metal fluids, crushed raw ores, dirty/clean dusts, and cross-mod melting/alloying recipes for Create (`57` TSV rows: `16` molten fluid blocks + `41` items, `18` empty-obtain).

## In this pack

- **Build:** `createmetalwork-neoforge-1.21.1-3.2.0.jar` (`side = "both"`, `pack/mods/create-metalwork.pw.toml`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime configs:**
  - `createmetalwork-common.toml`: `addons_enabled = []` and a conditional `[blocks].fluid` list gated by installed/absent mods (`@mod:...` / `@absent:...`).
  - `createmetalwork-server.toml`: `[compat.create].expanded_basin_fluids = true`.

## Resources, machines and logistics

### Molten metal fluid blocks (`16` `block` rows)

| Name | ID | Stats / obtain |
| --- | --- | --- |
| Molten Aeternium | `createmetalwork:molten_aeternium_block` | hardness 100 |
| Molten Aethersent | `createmetalwork:molten_aethersent_block` | hardness 100 |
| Molten Amaramber | `createmetalwork:molten_amaramber_block` | hardness 100 |
| Molten Ancient Scrap | `createmetalwork:molten_ancient_scrap_block` | hardness 100 |
| Molten Andesite Alloy | `createmetalwork:molten_andesite_alloy_block` | hardness 100 |
| Molten Andesite | `createmetalwork:molten_andesite_block` | hardness 100 |
| Molten Cincinnasite | `createmetalwork:molten_cincinnasite_block` | hardness 100 |
| Molten Deepsilver | `createmetalwork:molten_deepsilver_block` | hardness 100 |
| Molten Golem Steel | `createmetalwork:molten_golem_steel_block` | hardness 100 |
| Molten Lithium | `createmetalwork:molten_lithium_block` | hardness 100 |
| Molten Magnetic Alloy | `createmetalwork:molten_magnetic_alloy_block` | hardness 100 |
| Molten Terminite | `createmetalwork:molten_terminite_block` | hardness 100 |
| Molten Thallasium | `createmetalwork:molten_thallasium_block` | hardness 100 |
| Molten Thermal Springstone | `createmetalwork:molten_thermal_springstone_block` | hardness 100 |
| Molten Tungsten | `createmetalwork:molten_tungsten_block` | hardness 100 |
| Molten Unrealium | `createmetalwork:molten_unrealium_block` | hardness 100 |

### Crushed ores, dusts, and molten buckets (`41` `item` rows)

The `18` empty-obtain items are the `16` `molten_*_bucket` fluid buckets plus `createmetalwork:dirty_tungsten_dust` and `createmetalwork:tungsten_dust`.

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Aethersent Dust | `createmetalwork:aethersent_dust` | recipe ars_nouveau:crush×1, crafting_shapeless×1, create:crushing×1, create:splashing×1 (+1) [ars_unification:crush/c... |
| Amaramber Dust | `createmetalwork:amaramber_dust` | recipe ars_nouveau:crush×1, crafting_shapeless×1, create:crushing×1, create:splashing×1 (+1) [ars_unification:crush/c... |
| Ancient Scrap Dust | `createmetalwork:ancient_scrap_dust` | recipe create:crushing×1, create:splashing×1 [createmetalwork:crushing/ancient_scrap_dust_from_crushed (+1)] |
| Andesite Dust | `createmetalwork:andesite_dust` | recipe create:crushing×1, create:splashing×1 [createmetalwork:crushing/andesite_dust_from_crushed (+1)] |
| Cincinnasite Dust | `createmetalwork:cincinnasite_dust` | recipe ars_nouveau:crush×1, crafting_shapeless×1, create:crushing×1, create:splashing×1 (+1) [ars_unification:crush/c... |
| Crushed Ancient Scrap | `createmetalwork:crushed_ancient_scrap` | recipe create:crushing×2 [createmetalwork:crushing/crushed_ancient_scrap_from_ancient_debris (+1)] |
| Crushed Andesite | `createmetalwork:crushed_andesite` | recipe create:crushing×1 [createmetalwork:crushing/crushed_andesite_from_andesite] |
| Crushed Raw Aethersent | `createmetalwork:crushed_raw_aethersent` | recipe create:crushing×1 [createmetalwork:crushing/crushed_raw_aethersent_from_raw] |
| Crushed Raw Amaramber | `createmetalwork:crushed_raw_amaramber` | recipe create:crushing×1 [createmetalwork:crushing/crushed_raw_amaramber_from_raw] |
| Crushed Raw Cincinnasite | `createmetalwork:crushed_raw_cincinnasite` | recipe create:crushing×2 [createmetalwork:crushing/crushed_raw_cincinnasite_from_cincinnasite_ore (+1)] |
| Crushed Raw Deepsilver | `createmetalwork:crushed_raw_deepsilver` | recipe create:crushing×1 [createmetalwork:crushing/crushed_raw_deepsilver_from_raw] |
| Crushed Raw Iridium | `createmetalwork:crushed_raw_iridium` | recipe create:crushing×1 [createmetalwork:crushing/crushed_raw_iridium_from_raw] |
| Crushed Raw Thallasium | `createmetalwork:crushed_raw_thallasium` | recipe create:crushing×1 [createmetalwork:crushing/crushed_raw_thallasium_from_raw] |
| Deepsilver Dust | `createmetalwork:deepsilver_dust` | recipe ars_nouveau:crush×1, crafting_shapeless×1, create:crushing×1, create:splashing×1 (+1) [ars_unification:crush/c... |
| Dirty Aethersent Dust | `createmetalwork:dirty_aethersent_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_aethersent_dust] |
| Dirty Amaramber Dust | `createmetalwork:dirty_amaramber_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_amaramber_dust] |
| Dirty Ancient Scrap Dust | `createmetalwork:dirty_ancient_scrap_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_ancient_scrap_dust] |
| Dirty Andesite Dust | `createmetalwork:dirty_andesite_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_andesite_dust] |
| Dirty Cincinnasite Dust | `createmetalwork:dirty_cincinnasite_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_cincinnasite_dust] |
| Dirty Deepsilver Dust | `createmetalwork:dirty_deepsilver_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_deepsilver_dust] |
| Dirty Lithium Dust | `createmetalwork:dirty_lithium_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_lithium_dust] |
| Dirty Thallasium Dust | `createmetalwork:dirty_thallasium_dust` | recipe create:milling×1 [createmetalwork:milling/dirty_thallasium_dust] |
| Dirty Tungsten Dust | `createmetalwork:dirty_tungsten_dust` | — |
| Molten Aeternium Bucket | `createmetalwork:molten_aeternium_bucket` | — |
| Molten Aethersent Bucket | `createmetalwork:molten_aethersent_bucket` | — |
| Molten Amaramber Bucket | `createmetalwork:molten_amaramber_bucket` | — |
| Molten Ancient Scrap Bucket | `createmetalwork:molten_ancient_scrap_bucket` | — |
| Molten Andesite Alloy Bucket | `createmetalwork:molten_andesite_alloy_bucket` | — |
| Molten Andesite Bucket | `createmetalwork:molten_andesite_bucket` | — |
| Molten Cincinnasite Bucket | `createmetalwork:molten_cincinnasite_bucket` | — |
| Molten Deepsilver Bucket | `createmetalwork:molten_deepsilver_bucket` | — |
| Molten Golem Steel Bucket | `createmetalwork:molten_golem_steel_bucket` | — |
| Molten Lithium Bucket | `createmetalwork:molten_lithium_bucket` | — |
| Molten Magnetic Alloy Bucket | `createmetalwork:molten_magnetic_alloy_bucket` | — |
| Molten Terminite Bucket | `createmetalwork:molten_terminite_bucket` | — |
| Molten Thallasium Bucket | `createmetalwork:molten_thallasium_bucket` | — |
| Molten Thermal Springstone Bucket | `createmetalwork:molten_thermal_springstone_bucket` | — |
| Molten Tungsten Bucket | `createmetalwork:molten_tungsten_bucket` | — |
| Molten Unrealium Bucket | `createmetalwork:molten_unrealium_bucket` | — |
| Thallasium Dust | `createmetalwork:thallasium_dust` | recipe ars_nouveau:crush×1, crafting_shapeless×1, create:crushing×1, create:splashing×1 (+1) [ars_unification:crush/c... |
| Tungsten Dust | `createmetalwork:tungsten_dust` | — |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.238,)` and `minecraft` `[1.21.1, 1.22)`. Optional (`AFTER`): `create` `[6.0.0,6.1.0)` ([create](create.md)), `tfmg`, `createmetallurgy`, `northstar`, `create_simple_ore_doubling`, `oreganized`, `createpropulsion`. No access transformer and no nested JarJar libraries.
- **Mixins (`createmetalwork.create.mixins.json`, `JAVA_21`):** `2` common (`BasinFluidCapacityMixin`, `BasinRecipeFluidLimitMixin`), `0` client, `0` server.
- **Data:** `4,009` recipe JSONs under `data/createmetalwork/recipe/`, `299` `c/tags`, `25` `create/recipe`, `16` `createmetallurgy/recipe`, `12` `tfmg/recipe`, `4` `create_simple_ore_doubling/recipe`, `3` `createpropulsion/recipe`, `2` `oreganized/recipe`, `1` `minecraft/tags`.

## Integrations

- **Optional target installed in this pack:** [create](create.md).

## Evidence

- `pack/mods/create-metalwork.pw.toml` (`createmetalwork-neoforge-1.21.1-3.2.0.jar`, sha1 `e80ab41aa8654bbd33b39aa570f31c167d07db93`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `createmetalwork.create.mixins.json`.
- Runtime configs: `createmetalwork-{common,server}.toml`.
- Runtime inventory: `docs/mods/reference/data/create-metalwork.tsv` (`16` blocks, `41` items, `18` empty-obtain).
