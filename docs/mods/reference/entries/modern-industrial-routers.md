+++
path = "mods/modern-industrial-routers.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Modern Industrial Routers

Modern Industrial Routers (`modernindustrialrouters`, `modernindustrialrouters-2.1.1.jar`, `both` sides, MIT, author `Matyrobbrt`) adds five tiered [modern-industrialization](modern-industrialization.md) EU energy upgrades for [modular-routers](modular-routers.md) (LV, MV, HV, EV, Superconductor), attaching `modernindustrialrouters:eu_energy` storage to Modular Router block entities. It registers **5** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1,)`, `minecraft` `[1.21.1,)`, `modularrouters` `[13.2.4,)` (also uses `modern_industrialization` API directly). Note `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Empty mixin config:** Ships `modernindustrialrouters.mixins.json` with `0` mixins.
- **Dead legacy data folders:** Ships unused 1.20 plural `data/modernindustrialrouters/recipes/` and `advancements/` alongside valid 1.21 `recipe/` and `advancement/` folders.

## Technical behaviour

- **Attachment (`MIRouters.STORAGE`):** Serializes `modernindustrialrouters:eu_energy` (`energy`, `tier`) on `ModularRouterBlockEntity` and exposes MI's `EnergyApi` capability.
- **Stacking & exclusivity (`EUUpgrade.java`):** Up to `64` upgrades per slot; capacity and transfer cap scale linearly (`value × count`). Cannot be combined with a different `EUUpgrade` tier or with Modular Routers' FE `ENERGY_UPGRADE`.
- **Lang:** 11 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| EU router upgrades (5) | `modernindustrialrouters:lv_upgrade` | `CableTier.LV`: `1,280` EU capacity, `64` EU/t transfer per upgrade. |
| EU router upgrades (5) | `modernindustrialrouters:mv_upgrade` | `CableTier.MV`: `5,120` EU capacity, `8,192` EU/t transfer per upgrade. |
| EU router upgrades (5) | `modernindustrialrouters:hv_upgrade` | `CableTier.HV`: `40,960` EU capacity, `32,768` EU/t transfer per upgrade. |
| EU router upgrades (5) | `modernindustrialrouters:ev_upgrade` | `CableTier.EV`: `327,680` EU capacity, `131,072` EU/t transfer per upgrade. |
| EU router upgrades (5) | `modernindustrialrouters:superconductor_upgrade` | `CableTier.SUPERCONDUCTOR`: `5,242,880` EU capacity, `52,428,800` EU/t transfer per upgrade. |

## Integrations

- **Required dependency:** [modular-routers](modular-routers.md).
- **API bridge:** [modern-industrialization](modern-industrialization.md) (`CableTier`, `EnergyApi`, `MIEnergyStorage`).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `modernindustrialrouters-2.1.1.jar` (`META-INF/neoforge.mods.toml`, `modernindustrialrouters.mixins.json`, `data/modernindustrialrouters/recipe/`).
- Decompiled source: `.cache/mod-reference/src/modern-industrial-routers/main/com/matyrobbrt/mirouters/` (`MIRouters.java`, `item/EUUpgrade.java`, `client/EUWidget.java`).
- Runtime data: `docs/mods/reference/data/modern-industrial-routers.tsv` (5 rows).
