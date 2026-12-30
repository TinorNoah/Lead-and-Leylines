+++
path = "mods/sodium-extra.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Sodium Extra

Sodium Extra (`sodium_extra`, `sodium-extra-neoforge-0.9.7-mc1.21.1.jar`, `client` side, `LGPLv3`, author `FlashyReese`) adds fog, particle, animation, and FPS-overlay options on top of Sodium (`0` TSV rows, `148` jar files, `0` data, `39` assets, `78` decompiled Java files).

## In this pack

- **Build:** `sodium-extra-neoforge-0.9.7-mc1.21.1.jar` (`sha1:0aec371cd06c476d8983ef9111ef0ae6a35a2c71`, CurseForge `447673` / file `10140836`, `side = "client"`, `pack/mods/sodium-extra.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "sodium_extra"`, `version = "0.9.7+mc1.21.1"`, `displayName = "Sodium Extra"`, `2`-line access transformer. Registers Sodium config UI via `[modproperties.sodium_extra] "sodium:config_api_user" = "me.flashyreese.mods.sodiumextra.client.config.SodiumExtraConfig"`.
- **Dependencies:** Requires `minecraft` `[1.21.1]` and exact `sodium` `[0.8.15+mc1.21.1]` (`side = "CLIENT"`); optional `greenlight` `[0.1.0,)` (`AFTER`).
- **Mixins (`sodium-extra.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `me.flashyreese.mods.sodiumextra.mixin.SodiumExtraMixinConfigPlugin`):** `43` client mixins (`0` common, `0` server).
- **Pack overrides:** None under `pack/config/`.
- **Doc drift:** `docs/mods/performance.md:40` and `docs/mods/configs.md:21` still mention `Sodium Extra 0.9.6-beta.1` / `Sodium 0.8.14-beta.2`, whereas the installed pair is `0.9.7` / `0.8.15`.

## Technical behaviour

- Extends Sodium's video settings screen with granular toggles for particles, fog, sky, clouds, animations, and overlay readouts.

## Integrations

- **Sodium:** Requires exact match [Sodium](sodium.md) `0.8.15+mc1.21.1`.

## Evidence

- `pack/mods/sodium-extra.pw.toml` (`sodium-extra-neoforge-0.9.7-mc1.21.1.jar`, sha1 `0aec371cd06c476d8983ef9111ef0ae6a35a2c71`, CurseForge `447673` / `10140836`, `side = "client"`).
- `META-INF/neoforge.mods.toml` and `sodium-extra.mixins.json`.
