+++
path = "mods/caelus.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Caelus API

Caelus API (`caelus`, `caelus-neoforge-7.0.1+1.21.1.jar`, `both` sides, `LGPL-3.0-or-later`, author `Illusive Soulworks`) exposes elytra fall-flying mechanics through an entity attribute (`0` TSV rows, `1` data file, `8` asset files, `2` lang keys, `21` decompiled source files).

## In this pack

- **Build:** `caelus-neoforge-7.0.1+1.21.1.jar` (`sha1:e4c2e1af4e3082d68f7df75f7c8ce30116d71515`, CurseForge `308989` / file `5694215`, `side = "both"`, `pack/mods/caelus.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`, `MANIFEST.MF`):** `modId = "caelus"`, `version = "7.0.1+1.21.1"`, `pack_format = 8` (`"Caelus API"`).
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`) and `minecraft` (`[1.21, 1.22)`, `BOTH`).
- **Mixins (`caelus.mixins.json`, `JAVA_17`, `defaultRequire = 1`):** `2` common (`MixinCaelusApi`, `MixinLivingEntity`), `2` client (`MixinCapeLayer`, `MixinLocalPlayer`), `0` server.
- **Jar data (`1` file):** `data/c/tags/items/elytra.json`.
- **Pack overrides:** None under `pack/`.
- **Runtime config note:** `attributefix` generates `config/attributefix/caelus/fall_flying.json` (`modify_range = false`, `min = 0.0`, `max = 1.0`).

## Technical behaviour

- **Legacy tag path:** Ships its common tag at the pre-1.21 plural path `data/c/tags/items/elytra.json` rather than `data/c/tags/item/elytra.json`.

## Integrations

- **Used by:** [Hazen 'N Stuff](hazen-n-stuff.md) and `elytraslot`.

## Evidence

- `pack/mods/caelus.pw.toml` (`caelus-neoforge-7.0.1+1.21.1.jar`, sha1 `e4c2e1af4e3082d68f7df75f7c8ce30116d71515`, CurseForge `308989` / `5694215`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/MANIFEST.MF`, and `caelus.mixins.json`.
- Runtime `.cache/mod-reference/server-config/attributefix/caelus/fall_flying.json`.
