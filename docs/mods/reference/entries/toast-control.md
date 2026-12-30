+++
path = "mods/toast-control.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Toast Control

Toast Control (`toastcontrol`, `ToastControl-1.21.1-9.0.1.jar`, `client` only, MIT License, author `Shadows_of_Fire`) suppresses or customizes Minecraft's popup toast notifications (`0` TSV rows, `0` data files, `9` asset files, `2` lang keys, `4` decompiled source files).

## In this pack

- **Build:** `ToastControl-1.21.1-9.0.1.jar` (`sha1:33477c2db0479c9be33d1ca3b2fa47cf6c97988c`, CurseForge `271740` / file `6751464`, `side = "client"`, `pack/mods/toast-control.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `MANIFEST.MF`):** `modId = "toastcontrol"`, `version = "9.0.1"`, no `pack.mcmeta`.
- **Dependencies:** Requires `minecraft` (`[1.21.1,)`, `BOTH`), `neoforge` (`[21.1.187,)`, `BOTH`), and `placebo` (`[9.9.0,)`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `Minecraft.toast`, `ToastComponent` (`*`, `occupiedSlots`, `queued`, `findFreeIndex`, `freeSlots`), `ToastComponent$ToastInstance`, and `BACKGROUND_SPRITE` on `AdvancementToast`, `RecipeToast`, `SystemToast`, and `TutorialToast`.
- **Mixins:** `toastcontrol.mixins.json` (`JAVA_21`) is present in the jar but empty (`0` entries) and not declared via `[[mixins]]` in `neoforge.mods.toml`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/toastcontrol-client.toml`):**
  - `[client.blocked_toasts]`: `advancements = true`, `recipes = true`, `tutorial = true`, `system = false`, `global_vanilla = false`, `global_modded = false`, `global = false`, `blocked_classes = []`.
  - `[client.visual_options]`: `force_time = 0`, `translucent = true`, `transparent = false`, `toast_count = 3`, `x_offset = 0`, `y_offset = 0`, `no_slide = false`, `start_left = false`, `top_down = false`.
  - `[client.debug]`: `print_classes = false`.

## Technical behaviour

- Operates through access-transformed `ToastComponent` hooks rather than mixins; the shipped `toastcontrol.mixins.json` is empty and unregistered.

## Integrations

- **Required:** `placebo` (`[9.9.0,)`).

## Evidence

- `pack/mods/toast-control.pw.toml` (`ToastControl-1.21.1-9.0.1.jar`, sha1 `33477c2db0479c9be33d1ca3b2fa47cf6c97988c`, CurseForge `271740` / `6751464`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, and `toastcontrol.mixins.json`.
- Runtime `config/toastcontrol-client.toml`.
