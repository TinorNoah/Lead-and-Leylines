+++
path = "mods/emf-compat-core.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# EMF Compat: Core

EMF Compat: Core (`emf_compat_core`, `emf_compat_core_neoforge_1.21.1_2.4.0.jar`, `client` side, `GNU GPL 3.0`, author `STRadaT`) provides shared animation-pause, vanilla-model fallback conditions, and pose-capture APIs for EMF Compat addons (`0` TSV rows, `0` data files, `0` asset files, `27` decompiled Java files).

## In this pack

- **Build:** `emf_compat_core_neoforge_1.21.1_2.4.0.jar` (`sha1:7aa9e6e1e36e4af8666ffe7141fac8e9c6c8e193`, CurseForge `1605113` / file `9524632`, `side = "client"`, `pack/mods/emf-compat-core.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "emf_compat_core"`, `version = "2.4.0"`, `displayName = "EMF Compat: Core"`.
- **Dependencies:** Requires `minecraft` `[1.21.1,1.21.2)`, `neoforge` `[21,)`, and `entity_model_features` `[3.3.2,)` (`ordering = "AFTER"`, `side = "CLIENT"`).
- **Mixins (`emf_compat_core.mixins.json`, `required: true`, `defaultRequire = 1`):** `3` client (`EMFAnimationPauseHandlerMixin`, `SetupRotationsMixin`, `EMFMathMixin`), `0` common, `0` server.
- **Pack overrides:** None under `pack/config/`.

## Technical behaviour

- Intercepts EMF animation pause handling, entity rotation setup, and EMF math hooks so compatibility addons can selectively pause custom animations or revert to vanilla model poses during specific mod states.

## Integrations

- **Entity Model Features (EMF):** Required client dependency (`[3.3.2,)`).
- **Used by:** `emf-compat-tacz` (`pack/mods/emf-compat-tacz.pw.toml`, `emf_compat_tacz_neoforge_1.21.1_1.1.0.jar`).

## Evidence

- `pack/mods/emf-compat-core.pw.toml` (`emf_compat_core_neoforge_1.21.1_2.4.0.jar`, sha1 `7aa9e6e1e36e4af8666ffe7141fac8e9c6c8e193`, CurseForge `1605113` / `9524632`, `side = "client"`).
- `META-INF/neoforge.mods.toml` and `emf_compat_core.mixins.json`.
