+++
path = "mods/epic-fight-client-tweaks.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-29
gaps = []
+++

# [NEOFORGE] Epic Fight Client Tweaks

Epic Fight Client Tweaks (`efct`, `efct-1.0.7.jar`, `client` side, All Rights Reserved, author `Divot`) temporarily enables Epic Fight's animated first-person model only during active actions. It adds no blocks, items, entities, configs, or world data (`0` TSV rows).

## In this pack

- **Build:** `efct-1.0.7.jar` (`side = "client"`, `pack/mods/epic-fight-client-tweaks.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:61`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.248,)`, `minecraft` `[1.21.1]`, and `epicfight` `[21.17.3.1,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)). No access transformer and no nested JarJar libraries.
- **Mixin (`efct.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `0` common, `0` server, `1` client (`RenderEngineMixin`, `4` source files total). Redirects `ClientConfig.enableAnimatedFirstPersonModel` inside `RenderEngine.epicfight$renderHand` to return `ClientConfig.enableAnimatedFirstPersonModel || FirstPersonActionModelGate.shouldTemporarilyRenderAnimatedFirstPersonModel()`.

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).

## Evidence

- `pack/mods/epic-fight-client-tweaks.pw.toml` (`efct-1.0.7.jar`, sha1 `4cf876918fbe858443d39dd325cfcc14c4c1fb18`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `efct.mixins.json`.
- Decompiled source (`4` files): `EpicFightClientTweaks.java`, `RenderEngineMixin.java`.
- `docs/mods/content.md:61`.
