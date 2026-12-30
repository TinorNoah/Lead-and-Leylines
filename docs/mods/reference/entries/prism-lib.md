+++
path = "mods/prism-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Prism [Neo/Forge]

Prism (`prism`, `Prism-1.21.1-neoforge-1.0.11.jar`, `both` sides, `CC BY-NC-ND 4.0`, author `Grend`) is a color-utility library used by dependent UI mods (`0` TSV rows, `0` data files, `1` asset file, `0` lang keys, `18` decompiled source files).

## In this pack

- **Build:** `Prism-1.21.1-neoforge-1.0.11.jar` (`sha1:1ae6f7be2ba8f963344dbf27e552920a7bc7a35f`, CurseForge `638111` / file `6372979`, `side = "both"`, `pack/mods/prism-lib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "prism"`, `version = "1.0.11"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.1.60,)`, `BOTH`) and `minecraft` (`[1.21.1]`, `BOTH`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `TextColor`, its `name` field, and both `TextColor` constructors (`public-f`).
- **Mixins (`prism.mixins.json`, `JAVA_17`, `defaultRequire = 1`):** `0` common, `2` client (`TextColorMixin`, `MinecraftMixin`), `0` server.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated (dossier hits under `attributefix/.../eclipse_arcana/prism_beam.json` are unrelated spell attributes matched by substring).

## Technical behaviour

- Exposes color parsing, modifiers, and animated gradient helpers built on top of `TextColor`.

## Integrations

- **Used by:** [Item Borders](item-borders.md) (`requires prism [1.0.7,)`).

## Evidence

- `pack/mods/prism-lib.pw.toml` (`Prism-1.21.1-neoforge-1.0.11.jar`, sha1 `1ae6f7be2ba8f963344dbf27e552920a7bc7a35f`, CurseForge `638111` / `6372979`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, and `prism.mixins.json`.
