+++
path = "mods/key-atlas.pw.toml"
kind = "client"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# Key Atlas

Key Atlas (`keyatlas`, `keyatlas-neoforge-1.8.1-mc1.21.1.jar`, `client` side, All Rights Reserved, author `JustJosh99`) replaces the Key Binds screen with a visual keyboard and mouse diagram highlighting single-bound keys in green and conflicting keys in red. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `keyatlas-neoforge-1.8.1-mc1.21.1.jar` (`side = "client"`, `pack/mods/key-atlas.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.0,)` and `minecraft` `[1.21.1,1.21.2)`, `side = "CLIENT"`. No access transformer and no nested JarJar libraries.
- **Mixins (`keyatlas.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `0` common, `0` server, `8` client (`ChatComponentMixin`, `GuiMixin`, `HudMixin`, `KeyboardHandlerMixin`, `KeyMappingAccessor`, `KeyMappingMixin`, `MinecraftMixin`, `OptionsSubScreenAccessor`).

## Integrations

- **Overlaps with:** [controlling](controlling.md) (both mods hook the Key Binds screen via `OptionsSubScreen` / `KeyMapping` mixins).

## Needs a runtime test

- Confirm how Key Atlas and [controlling](controlling.md) interact when opening the Key Binds screen in-game (search/conflict controls vs visual keyboard replacement).

## Evidence

- `pack/mods/key-atlas.pw.toml` (`keyatlas-neoforge-1.8.1-mc1.21.1.jar`, sha1 `0d42fcb1b10eb811130f7bb848f8e82b115bc86a`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `keyatlas.mixins.json`.
