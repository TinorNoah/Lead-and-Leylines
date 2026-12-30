+++
path = "mods/mouse-tweaks.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Mouse Tweaks

Mouse Tweaks (`mousetweaks`, `MouseTweaks-neoforge-mc1.21-2.26.1.jar`, `client` side, BSD-3-Clause license, author `Ivan Molodetskikh (YaLTeR)`) adds left/right-drag and scroll-wheel item movement helpers to inventory GUIs. It adds no blocks, items, entities, or world data (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `MouseTweaks-neoforge-mc1.21-2.26.1.jar` (`side = "client"`, `pack/mods/mouse-tweaks.pw.toml`).
- **Existing docs:** Matches `docs/mods/utility.md:55`, `docs/mods/configs.md:26`, and `docs/mods/rules.md:70`.
- **Pack overrides:** None under `pack/config/`. Coordinated with [inventory-essentials](inventory-essentials.md), which sets `enableShiftDrag = false` to avoid colliding with `LMBTweakWithoutItem`.
- **Client runtime config (`MouseTweaks.cfg`):** `RMBTweak=1`, `LMBTweakWithItem=1`, `LMBTweakWithoutItem=1`, `WheelTweak=1`, `WheelSearchOrder=1`, `WheelScrollDirection=0`, `ScrollItemScaling=0`, `Debug=0`.

## Technical behaviour

- **Metadata (`META-INF/neoforge.mods.toml`):** No declared mod dependencies, no access transformer, no nested JarJar libraries.
- **Mixins:** `neoforge.mods.toml` registers only `mousetweaks.mixins.json` (`JAVA_17`, `defaultRequire = 1`): `0` common, `0` server, `1` client accessor (`AbstractContainerScreenAccessor`). `mousetweaks-fabric.mixins.json` (`MixinMouseHandler`, `JAVA_21`) is packaged in the jar but unused on NeoForge.

## Integrations

- **Extended by:** [moremousetweaks](moremousetweaks.md).
- **Coordinated with:** [inventory-essentials](inventory-essentials.md).

## Evidence

- `pack/mods/mouse-tweaks.pw.toml` (`MouseTweaks-neoforge-mc1.21-2.26.1.jar`, sha1 `6dae57f4f50f7808d2ed9a18f6cd1c0d4640c6bc`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `mousetweaks.mixins.json`, `mousetweaks-fabric.mixins.json`.
- Client runtime config `MouseTweaks.cfg`.
- `docs/mods/configs.md:26`, `docs/mods/rules.md:70`, `docs/mods/utility.md:55`.
