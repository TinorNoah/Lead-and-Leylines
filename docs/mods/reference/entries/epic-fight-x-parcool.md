+++
path = "mods/epic-fight-x-parcool.pw.toml"
kind = "integration"
status = "verified"
evidence = ["source", "data"]
checked = 2026-12-30
gaps = []
+++

# [NEOFORGE] Epic Fight X Parcool

Epic Fight X Parcool (`epicfightxparcool`, `epicfightxparcool-1.0.0.jar`, `both` sides, All Rights Reserved, author `Divot`) fixes dedicated-server compatibility between Epic Fight and ParCool via a NeoForge JS CoreMod and server-side stamina payload bridge (`0` TSV rows, `0` mixins, `0` configs).

## In this pack

- **Build:** `epicfightxparcool-1.0.0.jar` (`side = "both"`, `pack/mods/epic-fight-x-parcool.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:61`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.248,)`, `minecraft` `[1.21.1]`, `epicfight` `[21.17.3.1,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)). Optional (`AFTER`): `parcool` `[3.4.3.3,)` ([parcool](parcool.md)), `epicparcool` `[21.0.0,)`. No mixins, no access transformer, and no nested JarJar libraries.
- **CoreMod (`META-INF/coremods.json` → `coremods/parcool_server_patch.js`):** Rewrites bytecode references from client-only `AbstractClientPlayer` / `LocalPlayer` to common `Player`, preventing dedicated-server classloading crashes.
- **Server stamina bridge (`ParcoolServerStaminaPayloadCompat.java`):** Handles `EPIC_FIGHT` stamina payloads on the server by converting integer values via `value / 2048.0F` and forwarding non-Epic-Fight stamina types to the original handler.

## Integrations

- **Bridges:** [epic-fight-mod](epic-fight-mod.md) and [parcool](parcool.md).

## Evidence

- `pack/mods/epic-fight-x-parcool.pw.toml` (`epicfightxparcool-1.0.0.jar`, sha1 `be73b678541ff3a23b451c15ebd5c9e0601a832d`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/coremods.json`, `coremods/parcool_server_patch.js`.
- Decompiled source (`3` files): `EpicFightXParcool.java`, `EpicFightXParcoolClient.java`, `ParcoolServerStaminaPayloadCompat.java`.
- `docs/mods/content.md:61`.
