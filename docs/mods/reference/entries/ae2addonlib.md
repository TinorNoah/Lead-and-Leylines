+++
path = "mods/ae2addonlib.pw.toml"
kind = "library"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# AE2AddonLib

AE2AddonLib (`ae2addonlib`, `AE2AddonLib-1.0.3-1.21.1.jar`, `both` sides) is a shared helper library for Applied Energistics 2 addons (registration helpers, menus, UI/tooltip utilities). It registers no items, blocks, entities, configs, or mixins (`0` TSV rows; `11` lang keys).

Required dependency: `ae2`. Bundled JarJar libraries: none.

## In this pack

- **Standalone + bundled copy:** Installed directly as `AE2AddonLib-1.0.3-1.21.1.jar` and also bundled at the exact same version (`1.0.3-1.21.1`) inside `AdvancedAE-1.6.12-1.21.1.jar` via JarJar.

### Problems found

- **Placeholder homepage URL:** `META-INF/neoforge.mods.toml` retains a template `example.invalid` homepage URL.

## Technical behaviour

- **Mixins:** None.
- **Code footprint:** 69 Java files; 11 lang keys (`10` tooltip/description/message/advancement keys).

## Integrations

- **Required dependency:** [applied-energistics-2](applied-energistics-2.md).
- **Dependents:** [advancedae](advancedae.md), [ufo-future](ufo-future.md).

## Needs a runtime test

- None (library matches the bundled copy in `AdvancedAE`).

## Evidence

- Jar metadata: `AE2AddonLib-1.0.3-1.21.1.jar` (`META-INF/neoforge.mods.toml`), `AdvancedAE-1.6.12-1.21.1.jar` (`META-INF/jarjar/ae2addonlib-1.0.3-1.21.1.jar`).
