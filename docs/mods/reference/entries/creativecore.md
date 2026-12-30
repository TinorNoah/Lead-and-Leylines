+++
path = "mods/creativecore.pw.toml"
kind = "library"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-29
gaps = []
+++

# CreativeCore

CreativeCore (`creativecore`, `CreativeCore_NEOFORGE_v2.13.59_mc1.21.1.jar`, `client` side, LGPL-3.0-only, author `CreativeMD`) is the core library required by AmbientSounds 6. It adds no blocks, items, entities, or world data (`0` TSV rows).

## In this pack

- **Build:** `CreativeCore_NEOFORGE_v2.13.59_mc1.21.1.jar` (`side = "client"`, `pack/mods/creativecore.pw.toml`).
- **Pack rules:** Listed as `client`-only in `docs/mods/rules.md:61`.
- **Stale doc note:** `docs/mods/utility.md:105` still lists `CreativeCore_NEOFORGE_v2.13.49_mc1.21.1.jar` and side `both` instead of `2.13.59` and `client`.
- **Pack overrides:** None under `pack/config/`. Generated runtime configs live on the client at `config/creativecore.json` and `config/creativecore-client.json`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1,)` and `minecraft` `[1.21.1,1.22)`, `displayTest = "NONE"`. No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_21`):**
  - `creativecore.mixins.json`: `6` common (`ComponentSerializationMixin`, `FilePackResourcesAccessor`, `PathPackResourcesAccessor`, `ShapesMixin`, `VanillaPackResourcesAccessor`, `VoxelShapeAccessor`), `2` client (`MouseHandlerAccessor`, `StringSplitterAccessor`), `0` server.
  - `creativecore.forge.mixins.json`: `0` common, `3` client (`ForgeModelBlockRendererAccessor`, `ItemRendererMixin`, `QuadLighterMixin`), `0` server.
- **Client runtime configs:**
  - `creativecore.json`: default `usergroups` (`creative` `mode:1`, `survival` `mode:0`, `adventure` `mode:2`).
  - `creativecore-client.json`: `maxGuiScale = 10`.

## Integrations

- **Required by:** [ambientsounds](ambientsounds.md) (`>=2.13.59`).

## Evidence

- `pack/mods/creativecore.pw.toml` (`CreativeCore_NEOFORGE_v2.13.59_mc1.21.1.jar`, sha1 `55c1844b44b0e9aebffddee811429d1d06db2778`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `creativecore.mixins.json`, `creativecore.forge.mixins.json`.
- Client runtime configs `creativecore.json` and `creativecore-client.json`.
- `docs/mods/rules.md:61`, `docs/mods/utility.md:105`.
