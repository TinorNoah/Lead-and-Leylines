+++
path = "mods/fastfurnace.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "code"]
checked = 2026-12-30
gaps = []
+++

# FastFurnace

FastFurnace (`fastfurnace`, `FastFurnace-1.21.1-9.0.1.jar`, `both` sides, `MIT License`, author `Shadows_of_Fire`) caches the last matched furnace recipe to reduce per-tick recipe lookups (`0` TSV rows, `0` data files, `0` asset files, `2` decompiled Java files).

## In this pack

- **Build:** `FastFurnace-1.21.1-9.0.1.jar` (`sha1:acdcdc7c61b49b3b04490fce9843dcf8b531dfc3`, CurseForge `299540` / file `6751551`, `side = "both"`, `pack/mods/fastfurnace.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "fastfurnace"`, `version = "9.0.1"`, `displayName = "FastFurnace"`.
- **Dependencies:** Requires `minecraft` `[1.21.1,)`, `neoforge` `[21.1.187,)`, and `placebo` `[9.9.0,)` (`ordering = "AFTER"`).
- **Mixins (`fastfurnace.mixins.json`, `required: true`):** `1` common mixin (`MixinAbstractFurnaceBlockEntity`), `0` client, `0` server.
- **Pack overrides / runtime config:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Minimal mod class (`FastFurnace.java` defines only `MODID` and `LOGGER`). All behavior lives in `MixinAbstractFurnaceBlockEntity`, optimizing recipe matching on vanilla and inheriting furnaces.

## Integrations

- **Placebo:** Required dependency (`docs/mods/performance.md:26-28`).

## Evidence

- `pack/mods/fastfurnace.pw.toml` (`FastFurnace-1.21.1-9.0.1.jar`, sha1 `acdcdc7c61b49b3b04490fce9843dcf8b531dfc3`, CurseForge `299540` / `6751551`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `fastfurnace.mixins.json`, and `FastFurnace.java`.
