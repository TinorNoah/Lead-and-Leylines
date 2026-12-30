+++
path = "mods/epic-fight-x-punchy-neo.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-30
gaps = []
+++

# Epic Fight X Punchy! Neo

Epic Fight X Punchy! Neo (`punchy_epicfight_compat`, `punchy_epicfight_neoforge.jar`, `client` side, MIT license, author `tuxie`, version `1.0.0`) hides Punchy's first-person arms while Epic Fight battle mode is active (`0` TSV rows, `0` mixins, `0` configs).

## In this pack

- **Build:** `punchy_epicfight_neoforge.jar` (`side = "client"`, `pack/mods/epic-fight-x-punchy-neo.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:61`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.220,)` and `minecraft` `[1.21.1]`. Optional (`AFTER`, `CLIENT`): `epicfight` ([epic-fight-mod](epic-fight-mod.md)) and `punchy` ([punchy](punchy.md)). No mixins, no access transformer, and no nested JarJar libraries.
- **Reflection bridge (`ClientCompatHandler.java`, `2` classes total):** Resolves `PunchyArmRenderer.setFirstPersonHidden`, `PunchyConfig.DATA.enableMod`, and `EpicFightCapabilities.getLocalPlayerPatch` / `PlayerPatch.isEpicFightMode` (with `isBattleMode` fallback). When Epic Fight battle mode is active, hides Punchy's arms and sets `enableMod = false`, restoring the captured original value when leaving battle mode.

## Integrations

- **Bridges:** [epic-fight-mod](epic-fight-mod.md) and [punchy](punchy.md).

## Evidence

- `pack/mods/epic-fight-x-punchy-neo.pw.toml` (`punchy_epicfight_neoforge.jar`, sha1 `9e760f2a8cae172b64fc1343daff29b374187a28`, `side = "client"`).
- `META-INF/neoforge.mods.toml`.
- Decompiled source (`2` files): `PunchyEpicFightCompatMod.java`, `ClientCompatHandler.java`.
- `docs/mods/content.md:61`.
