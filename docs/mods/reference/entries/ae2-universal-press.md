+++
path = "mods/ae2-universal-press.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# AE2 Universal Press

AE2 Universal Press (`ae_universal_press`, `ae_universal_press-2.1.1-neoforge-1.21.1.jar`, `both` sides) adds a single `universal_inscriber_press` that substitutes for individual AE2/addon inscriber presses across 10 processor-printing recipes. It registers 1 TSV item (`0` empty-obtain items).

Required dependencies: none declared beyond AE2/NeoForge. Bundled JarJar libraries: none.

## In this pack

- **Load-fix recipe disables (`pack/global_packs/required_data/lead-leylines-load-fixes/data/ae_universal_press/recipe/`):** Disables 3 recipes via `neoforge:false` conditions: `printedcompatprocessor.json`, `overloadprocessorpress.json`, and `unoverloaded_circuit_board_print.json` (broken/missing-mod references).

### Problems found

- **Dead legacy plural tag path:** Ships `data/ae2/tags/items/inscriber_presses.json` (plural `items/`, ignored on NeoForge 1.21.1), so `ae_universal_press:universal_inscriber_press` is not added to `#ae2:inscriber_presses`.

## Technical behaviour

- **Mixins:** None.
- **Code footprint:** 5 Java files; 2 lang keys.
- **Data footprint:** 18 jar recipes (`crafting_shaped` + `ae2:inscriber`, incl. `universal_press_mega` for MEGA Cells).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Inscriber press (1) | `ae_universal_press:universal_inscriber_press` | Craftable via `crafting_shaped` and `ae2:inscriber`; used in 10 processor-printing recipes. |

## Integrations

- **Target & addon mods:** [applied-energistics-2](applied-energistics-2.md), [mega-cells](mega-cells.md) (`universal_press_mega` recipe).

## Needs a runtime test

- Confirm whether any machine or recipe filtering on `#ae2:inscriber_presses` ignores `universal_inscriber_press` due to the plural tag path.

## Evidence

- Jar data: `ae_universal_press-2.1.1-neoforge-1.21.1.jar` (`data/ae2/tags/items/inscriber_presses.json`, 18 `recipe/*.json`).
- Pack files: `pack/global_packs/required_data/lead-leylines-load-fixes/data/ae_universal_press/recipe/{printedcompatprocessor,overloadprocessorpress,unoverloaded_circuit_board_print}.json`.
- Runtime data: `docs/mods/reference/data/ae2-universal-press.tsv` (1 row).
