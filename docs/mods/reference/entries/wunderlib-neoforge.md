+++
path = "mods/wunderlib-neoforge.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src"]
checked = 2026-12-30
gaps = []
+++

# WunderLib: New Dawn

WunderLib: New Dawn (`wunderlib`, `wunderlib-21.0.12.jar`, `both` sides, MIT, authors `Quiqueck, Raijin2312`) is a UI, math, config, and networking utility library for the BetterX New Dawn suite. It registers no items, blocks, entities, configs, lang keys, or mixins; players do not interact with it directly, though BetterX screens and config files rely on its widgets and serialization code.

Required dependencies: `neoforge` `[21.1.176,)`, `minecraft` `[1.21.1]`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Generated runtime configs:** None.
- **Without it:** [worldweaver-neoforge](worldweaver-neoforge.md), [bclib-neoforge](bclib-neoforge.md), [betterend-neoforge](betterend-neoforge.md), and [betternether-neoforge](betternether-neoforge.md) fail dependency checks and will not load.

## Technical behaviour

- **Entrypoints:**
  - `WunderLib` (`@Mod("wunderlib")`) registers client-bound and server-bound payload handlers on the `wunderlib` `PayloadRegistrar` during `RegisterPayloadHandlersEvent`.
  - `WunderLibClient` (`@EventBusSubscriber(Dist.CLIENT)`) registers `SendToServerImpl` and `SendToClientImpl` adapters on `FMLClientSetupEvent`.
- **Packages (`de.ambertation.wunderlib`):** `ui` (`52` files — layout, screens, and widgets used by BetterX config/welcome screens), `math` (`24` files — vectors, matrices, transforms, noise/interpolation helpers), `network` (`11` files), `configs` (`4` files — base `AbstractConfig` / `ConfigFile` classes extended by WorldWeaver's `MainConfig` and `ClientConfig`), `utils` (`3` files), and `general` (`1` logger class).
- **Mixins / Access transformers:** None.
- **Assets / data / lang:** `0` lang keys, `0` data files, `142` class files (`97` decompiled Java files).

## Integrations

- **Required by:** [worldweaver-neoforge](worldweaver-neoforge.md) (`[21.0.8,)`, `BOTH`), [bclib-neoforge](bclib-neoforge.md) (`[21.0,)`, `BOTH`), [betterend-neoforge](betterend-neoforge.md) (`[21.0.9,)`, `BOTH`), [betternether-neoforge](betternether-neoforge.md) (`[21.0.9,)`, `BOTH`).

## Needs a runtime test

- None (shared utility library).

## Evidence

- Packwiz metadata: `pack/mods/wunderlib-neoforge.pw.toml` (`wunderlib-21.0.12.jar`, `sha1:ad7ce5c8c3c413617376cdbaad3e1dbbb6024fad`, CurseForge project `1422273` / file `10241551`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`.
- Decompiled source: `.cache/mod-reference/src/wunderlib-neoforge/main/de/ambertation/wunderlib/` (`WunderLib.java`, `WunderLibClient.java`, and package tree).
- Dependent scan: `META-INF/neoforge.mods.toml` across `676` installed mod jars.
