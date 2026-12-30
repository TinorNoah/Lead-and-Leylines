+++
path = "mods/create-enchantable-machinery.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data", "config"]
checked = 2026-12-30
gaps = []
+++

# Create: Enchantable Machinery

Create: Enchantable Machinery (`createenchantablemachinery`, `createenchantablemachinery-3.6.0+mc1.21.1-neoforge.jar`, `both` sides, MIT license, author `Cotrin`) allows Create kinetic machines to accept enchantments (`12` `block` rows in the TSV).

## In this pack

- **Build:** `createenchantablemachinery-3.6.0+mc1.21.1-neoforge.jar` (`side = "both"`, `pack/mods/create-enchantable-machinery.pw.toml`).
- **Pack overrides:** None under `pack/config/`.
- **Runtime configs:** `createenchantablemachinery-common.toml` (`[kinetics.stressValues.v2.impact]`: press `8.0`, crushing wheel `8.0`, saw/drill/millstone/mixer `4.0`, encased fan `2.0`) and client `createenchantablemachinery-client.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
| --- | --- | --- |
| Crushing Wheel | `createenchantablemachinery:enchantable_crushing_wheel` | hardness `1.5`, stress impact `8.0` |
| Crushing Wheel Controller | `createenchantablemachinery:enchantable_crushing_wheel_controller` | hardness `0` |
| Encased Fan | `createenchantablemachinery:enchantable_encased_fan` | hardness `1.5`, stress impact `2.0` |
| Mechanical Drill | `createenchantablemachinery:enchantable_mechanical_drill` | hardness `1.5`, stress impact `4.0` |
| Mechanical Harvester | `createenchantablemachinery:enchantable_mechanical_harvester` | hardness `1.5` |
| Mechanical Mixer | `createenchantablemachinery:enchantable_mechanical_mixer` | hardness `1.5`, stress impact `4.0` |
| Mechanical Plough | `createenchantablemachinery:enchantable_mechanical_plough` | hardness `1.5` |
| Mechanical Press | `createenchantablemachinery:enchantable_mechanical_press` | hardness `1.5`, stress impact `8.0` |
| Mechanical Roller | `createenchantablemachinery:enchantable_mechanical_roller` | hardness `1.5` |
| Mechanical Saw | `createenchantablemachinery:enchantable_mechanical_saw` | hardness `1.5`, stress impact `4.0` |
| Millstone | `createenchantablemachinery:enchantable_millstone` | hardness `1.5`, stress impact `4.0` |
| Spout | `createenchantablemachinery:enchantable_spout` | hardness `3` |

## Technical behaviour

- **Loader & dependencies (`META-INF/neoforge.mods.toml`):** `modLoader = "kotlinforforge"` `[5.9,)`. Required `neoforge` `[21.1.186,)`, `minecraft` `[1.21.1,)`, `create` `[6.0.6,)` (`AFTER`, [create](create.md)). No access transformer and no nested JarJar libraries.
- **Mixins (`createenchantablemachinery.mixins.json`, `JAVA_21`):** `15` common (`BlockEntityBehaviourMixin`, `BlockItemMixin`, `ContraptionVisualMixin`, `CrushingWheelControllerBlockEntityMixin`, `DrillBlockMixin`, `ItemMixin`, `KineticBlockEntityMixin`, `PonderTagBuilderMixin`, `RollerBlockMixin`, `SawBlockEntityMixin`, `SawBlockMixin`, `ServerGamePacketListenerImplMixin`, `SmartBlockEntityMixin`, `SpoutBlockEntityMixin`, `WorldSectionElementImplMixin`), `0` client, `0` server.

## Integrations

- **Required dependency:** [create](create.md).
- **Targeted by:** [create-integrated-farming](create-integrated-farming.md) (`createenchantablemachinery.mixins.json`).

## Evidence

- `pack/mods/create-enchantable-machinery.pw.toml` (`createenchantablemachinery-3.6.0+mc1.21.1-neoforge.jar`, sha1 `ed9a5cf654235f54a3c5aced27ac654d5258e393`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `createenchantablemachinery.mixins.json`.
- Runtime config `createenchantablemachinery-common.toml`.
- Runtime inventory: `docs/mods/reference/data/create-enchantable-machinery.tsv` (`12` blocks).
