+++
path = "mods/player-animation-library.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Player Animation Library

Player Animation Library (`player_animation_library`, `PlayerAnimationLibNeoforge-1.1.7-mc.1.21.1.jar`, `both` sides, `MIT License`, authors `Zigy, dima_dencep`) provides a conflict-free API for playing custom third-person and first-person player animations (`0` TSV rows, `142` outer jar files, `0` data, `0` assets, `107` main decompiled Java files).

## In this pack

- **Build:** `PlayerAnimationLibNeoforge-1.1.7-mc.1.21.1.jar` (`sha1:1acc6b8ebba80d29bb6de864d8e3a9576251dc9d`, direct ForgeCDN URL `files/10493/512/PlayerAnimationLibNeoforge-1.1.7-mc.1.21.1.jar` with no `[update]` table in `pack/mods/player-animation-library.pw.toml`, `side = "both"`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "player_animation_library"`, `version = "1.1.7+mc.1.21.1"`, `displayName = "Player Animation Library"`, `4`-line access transformer.
- **Bundled jar-in-jar:** `mochafloats 4.1.0` (`66` decompiled files) and `javassist 3.30.2-GA` (`253` decompiled files).
- **Dependencies:** Requires `neoforge` `[21.1,)` and `minecraft` `[1.21.1,)`.
- **Mixins (`player_animation_library.mixins.json`, `required: true`, `defaultRequire = 1`):** `14` client (`AbstractClientPlayerMixin`, `CameraAccessor`, `CapeLayerMixin`, `ElytraLayerMixin`, `HumanoidModelMixin`, `ItemInHandLayerMixin`, `PlayerModelAccessor`, `PlayerModelMixin`, `PlayerRendererMixin`, `firstPerson.HumanoidArmorLayerMixin`, `firstPerson.EntityRenderDispatcherMixin`, `firstPerson.ItemInHandRendererMixin`, `firstPerson.LevelRendererMixin`, `firstPerson.LivingEntityRendererMixin`), `0` common, `0` server.
- **Pack overrides:** None under `pack/config/`.

## Integrations

- **Required by:** [Hephaestus Tools](hephaestus-tools.md) (`>= 1.1.0`, `CLIENT`).

## Evidence

- `pack/mods/player-animation-library.pw.toml` (`PlayerAnimationLibNeoforge-1.1.7-mc.1.21.1.jar`, sha1 `1acc6b8ebba80d29bb6de864d8e3a9576251dc9d`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and `player_animation_library.mixins.json`.
