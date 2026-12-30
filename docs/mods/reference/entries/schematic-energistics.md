+++
path = "mods/schematic-energistics.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Schematic Energistics

Schematic Energistics (`schematicenergistics`, `schematicenergistics-1.21.1-1.5.6.jar`, `both` sides, MIT, author `Yrley`) links [create](create.md) Schematicannons directly to an [applied-energistics-2](applied-energistics-2.md) network, allowing them to pull required blocks, check craftable items on the Material Checklist, and manage cannons from a terminal. It registers **3** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.235,)`, `minecraft` `[1.21.1]`, `create` `[6.0.0,)`, `ae2` `[19.0.24,)`. Note `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/storage.md:50` still lists `schematicenergistics-1.21.1-1.5.4a.jar` instead of `1.5.6`.
- **In-game guide:** Ships 2 AE2 GuideME pages (`assets/schematicenergistics/ae2guide/cannon_interface.md`, `cannon_terminal.md`).

## Technical behaviour

- **Mixins (`schematicenergistics.mixins.json`):** `2` common mixins, `0` client, `0` server:
  - `SchematicCannonMixin` (`SchematicannonBlockEntity`) — attaches a neighboring `CannonInterfaceLogic` (block or cable panel) to the Schematicannon, exposing its `MaterialChecklist` and pulling items from ME storage.
  - `MaterialChecklistMixin` (`MaterialChecklist`) — annotates unfinished checklist entries that are autocraftable on the linked ME network with a craftable badge (`gui.schematicenergistics.label.craftable`).
- **Tags:** `data/minecraft/tags/block/mineable/pickaxe.json` and `needs_stone_tool.json`.
- **Lang:** 39 keys (`1` tooltip/description/message/advancement key).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Interface block | `schematicenergistics:cannon_interface` | Shaped: `4× create:brass_casing`, `2× create:cogwheel`, `2× create:andesite_alloy`, `ae2:interface` (`["BCB","AIA","BCB"]`). Converts shapelessly with `cannon_interface_part`. |
| Interface panel | `schematicenergistics:cannon_interface_part` | Cable-part form of `cannon_interface`. |
| Terminal part | `schematicenergistics:cannon_interface_terminal` | Shapeless: `#ae2:illuminated_panel` + `cannon_interface` + `ae2:engineering_processor`. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [create](create.md).

## Needs a runtime test

- Update stale jar filename `1.5.4a` → `1.5.6` in `docs/mods/storage.md:50`.

## Evidence

- Jar metadata & data: `schematicenergistics-1.21.1-1.5.6.jar` (`META-INF/neoforge.mods.toml`, `schematicenergistics.mixins.json`, `data/schematicenergistics/recipe/`).
- Decompiled source: `.cache/mod-reference/src/schematic-energistics/main/com/schematicenergistics/mixin/` (`SchematicCannonMixin.java`, `MaterialChecklistMixin.java`).
- Runtime data: `docs/mods/reference/data/schematic-energistics.tsv` (3 rows).
