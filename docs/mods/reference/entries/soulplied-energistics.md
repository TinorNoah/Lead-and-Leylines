+++
path = "mods/soulplied-energistics.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# Soulplied Energistics

Soulplied Energistics (`soulplied_energistics`, `soulplied_energistics-1.0.3.jar`, `both` sides, MIT, author `Buuz135`) is the bridge addon connecting [industrial-foregoing-souls](industrial-foregoing-souls.md) and [applied-energistics-2](applied-energistics-2.md). It registers the `soulplied_energistics:soul` AE2 key type and storage/export/capability adapters, adding no standalone items, blocks, configs, or mixins.

Required dependencies: `neoforge` `[21,)`, `minecraft` `[1.21.1,1.22)`, `ae2` `[19.0.20-beta,)`, `industrialforegoingsouls` `[1.10.3,)`. Note `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Runtime content:** `0` items/blocks, `0` mixins (empty `soulplied_energistics.mixins.json`), `0` configs, `4` lang keys (`1` tooltip/description/message/advancement key).

## Technical behaviour

- **Key type (`SoulAEKeyType.java`):** Registers `soulplied_energistics:soul` with `getAmountPerByte() = 1` (inherits AE2 default `getAmountPerOperation()`) and unit symbol `"s"`.
- **Storage & capability adapters (`10` Java files):**
  - `SoulKey` & `SoulKeyRenderHandler` (renders animated Warden heart + sculk soul particles in AE2 GUIs; `drawOnBlockFace` is empty).
  - `strategies.SoulContainerStrategy`, `SoulExportStrategy`, and `SoulExternalStorageStrategy` — connect AE2 storage/import/export/buses to Industrial Foregoing Souls handlers.
  - `cap.InterfaceSoulCap` — exposes soul capabilities on AE2 interfaces.

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [industrial-foregoing-souls](industrial-foregoing-souls.md).
- **Required by / used by:** [applied-soul](applied-soul.md) (adds ME Soul Storage Cells, Collector, and Broadcast), [mega-cells](mega-cells.md) (adds MEGA Soul Storage Cells).

## Needs a runtime test

- None (pure key-type bridge).

## Evidence

- Jar metadata: `soulplied_energistics-1.0.3.jar` (`META-INF/neoforge.mods.toml`, `soulplied_energistics.mixins.json`).
- Decompiled source: `.cache/mod-reference/src/soulplied-energistics/main/com/buuz135/soulplied_energistics/` (all 10 classes).
