+++
path = "mods/create-aquatic-ambitions.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Aquatic Ambitions

Create: Aquatic Ambitions (`create_aquatic_ambitions`, `create_aquatic_ambitions-1.21.1-2.0.4.jar`, `both` sides, MIT license, author `Davi Oliva`) adds Conduit Cage fluid-awakened bulk processing, Prismarine Alloy, and aquatic Create recipes (`8` TSV rows: `1` block + `7` items, `0` mixins).

## In this pack

- **Build:** `create_aquatic_ambitions-1.21.1-2.0.4.jar` (`side = "both"`, `pack/mods/create-aquatic-ambitions.pw.toml`).
- **Existing docs:** Noted in `docs/mods/configs.md:11` (KubeJS dependency).
- **Pack overrides:** None under `pack/config/`. Generated runtime config is `create_aquatic_ambitions-server.toml`.

## Resources, machines and logistics

| Name | ID | Stats / obtain |
| --- | --- | --- |
| `block.create_aquatic_ambitions.fake_active_conduit` | `create_aquatic_ambitions:fake_active_conduit` | Internal active-conduit proxy block (hardness 0) |
| Calcium Rich Powder | `create_aquatic_ambitions:calcium_rich_powder` | `create:milling×1` (`create:milling/limestone`); used in `compacting/calcite` |
| Conduit Cage | `create_aquatic_ambitions:mechanical_conduit` | `crafting_shaped×1`; mined |
| Prismarine Alloy | `create_aquatic_ambitions:prismarine_alloy` | `crafting_shaped×1`, `crafting_shapeless×1`, `create:mixing×1`; used in `16` recipes (incl. Advanced AE upgrades) |
| Prismarine Alloy Block | `create_aquatic_ambitions:prismarine_alloy_block` | `crafting_shaped×1`; mined |
| Prismarine Alloy Rod | `create_aquatic_ambitions:prismarine_alloy_rod` | `crafting_shaped×1`; used in Conduit Cage & Trident recipes |
| Spiky Shell | `create_aquatic_ambitions:spiky_shell` | `create:crushing×1`, `create_aquatic_ambitions:channeling×1`; used in Trident recipe |
| Suspicious Rock | `create_aquatic_ambitions:suspicious_rock` | `create:milling×1` (`create:milling/limestone`); used in channeling & splashing recipes |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.219,)`, `minecraft` `[1.21.1,)`, `create` `[6.0.8,6.1.0)` ([create](create.md)). Optional: `kubejs` `[2101.7.2,)` ([kubejs](kubejs.md)), `jei` `[19.21.0.247,)`. No mixins, no access transformer, and no nested JarJar libraries.
- **Runtime config defaults (`create_aquatic_ambitions-server.toml`):** `[conduit_cage]`: `conduitCageRange = 32`, `waterConversionRate = 20`, `potionConversionRate = 300`, `fluidConversionRate = 60`, `awakenedTimeLimit = 7200`, `conduitFluidCapacity = 1000`.

## Integrations

- **Required dependency:** [create](create.md).
- **Optional:** [kubejs](kubejs.md) and JEI.
- **Downstream recipe usage:** `create_aquatic_ambitions:prismarine_alloy` is used in `16` recipes including `advanced_ae:eaelargeappupgrade` and `advanced_ae:smallappupgrade`.

## Evidence

- `pack/mods/create-aquatic-ambitions.pw.toml` (`create_aquatic_ambitions-1.21.1-2.0.4.jar`, sha1 `a02ce8ffc8395566c4fbe7907e721e82fd1b590b`, `side = "both"`).
- `META-INF/neoforge.mods.toml`.
- Runtime config `create_aquatic_ambitions-server.toml`.
- Runtime inventory: `docs/mods/reference/data/create-aquatic-ambitions.tsv` (`1` block, `7` items).
- `docs/mods/configs.md:11`.
