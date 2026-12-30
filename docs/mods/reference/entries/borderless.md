+++
path = "mods/borderless.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# Borderless Window

Borderless Window (`borderlesswindow`, `borderless-neoforge-1.21.1-1.7.5_1-all.jar`, `client` side, MIT License, author `nimueller`) replaces Minecraft's native fullscreen mode with a borderless fullscreen window so focus loss does not minimize the game across monitors. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `borderless-neoforge-1.21.1-1.7.5_1-all.jar` (`side = "client"`, `pack/mods/borderless.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime config lives on the client at `config/borderlesswindow-client.toml`.

## Technical behaviour

- **Metadata (`META-INF/neoforge.mods.toml`):** `clientSideOnly = true`, `displayTest = "IGNORE_ALL_VERSION"`, no mod dependencies, no access transformer, no nested JarJar libraries.
- **Mixins (`mixins.borderlesswindow.json`, `JAVA_21`, `defaultRequire = 1`):** Lists client-only `WindowMixins` (`de.nekeras.borderless.neoforge.client.mixins.WindowMixins`) under `"mixins"` (common) instead of `"client"`. Safe in this pack because `side = "client"` and `clientSideOnly = true`, so it never loads on dedicated servers.
- **Runtime config defaults (`borderlesswindow-client.toml`):** `[general]`: `enabled = true`, `fullscreenMode = "BEST"` (`BEST` / `BORDERLESS` / `NATIVE`), `focusLoss = "MINIMIZE"` (`DO_NOTHING` / `MINIMIZE` / `SWITCH_TO_WINDOWED`).

## Evidence

- `pack/mods/borderless.pw.toml` (`borderless-neoforge-1.21.1-1.7.5_1-all.jar`, sha1 `7a5bf5a47b4587cc24e9eedef0964bfdddc0679f`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `mixins.borderlesswindow.json`.
- Client runtime config `borderlesswindow-client.toml`.
