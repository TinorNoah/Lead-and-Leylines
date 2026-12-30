+++
path = "mods/heyberryshutup.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Hey Berry! SHUT UP

Hey Berry! SHUT UP (`heyberryshutup`, `heyberryshutup-1.21.0-2.0.4.jar`, `both` sides, All Rights Reserved, author `LobsterJonn`) cancels sweet berry bush and cactus damage for villagers and legged/booted living entities (`0` TSV rows, `0` lang keys, `0` mixins).

## In this pack

- **Build:** `heyberryshutup-1.21.0-2.0.4.jar` (`sha1:a897b4ac33d0fc5a2a533d56381c272f1e49520b`, CurseForge `634227` / file `5517177`, `side = "both"`, `pack/mods/heyberryshutup.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.42-beta,)`) and `minecraft` (`[1.21,1.22)`).
- **Mixins / overrides:** None.
- **Runtime config (`heyberryshutup-common.toml`):** `[Common]` `disableVillagerDamage = true`, `disableDamageWhenArmored = true`, `disableBerryDamage = false`, `disableCactusDamage = false`.

## Technical behaviour

- `EventHandler.onLivingHurt` cancels `LivingIncomingDamageEvent` for `damageSources().cactus()` and `damageSources().sweetBerryBush()` whenever `HeyBerry.shouldStopDamage` returns `true`: either the global flag is enabled, the target is an `AbstractVillager` (`disableVillagerDamage`), or the target is a `LivingEntity` with non-empty `LEGS` and `FEET` slots (`disableDamageWhenArmored`).
- `pack.mcmeta` ships leftover `"description": "blueflame resources"` (`pack_format = 12`).

## Evidence

- `pack/mods/heyberryshutup.pw.toml` (`heyberryshutup-1.21.0-2.0.4.jar`, sha1 `a897b4ac33d0fc5a2a533d56381c272f1e49520b`, CurseForge `634227` / `5517177`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and all `3` decompiled Java sources (`HeyBerry.java`, `Config.java`, `EventHandler.java`).
- Runtime config: `heyberryshutup-common.toml`.
