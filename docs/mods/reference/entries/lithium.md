+++
path = "mods/lithium.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Lithium

Lithium (`lithium`, `lithium-neoforge-0.15.4+mc1.21.1.jar`, `both` sides, `LGPL-3.0-only`, authors `2No2Name, JellySquid`) is a general game-logic, AI, physics, chunk, and hopper optimization mod (`0` TSV rows, `0` data files, `3` asset files, `528` decompiled Java files).

## In this pack

- **Build:** `lithium-neoforge-0.15.4+mc1.21.1.jar` (`sha1:97212e45c963730bbfc7c44780df99317814c21b`, CurseForge `360438` / file `8330365`, `side = "both"`, `pack/mods/lithium.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "lithium"`, `version = "0.15.4+mc1.21.1"`, `displayName = "Lithium"`, `24`-line access transformer.
- **Dependencies:** Requires `minecraft` `[1.21, 1.21.1]`.
- **Mixins (`net.caffeinemc.mods.lithium.mixin.LithiumMixinPlugin`, `required: true`, `defaultRequire = 1`):** `234` common + `6` client = `240` mixins (`0` server):
  - `lithium.mixins.json`: `231` common + `5` client.
  - `lithium-neoforge.mixins.json`: `3` common (`block.hopper.LevelMixin`, `chunk_load_tricks.ChunkLoadTricksMixin`, `util.inventory_change_listening.ChestBlockEntityMixin`) + `1` client (`startup.MinecraftMixin`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`.cache/mod-reference/server-config/lithium.properties`):** Empty (all defaults active, except options disabled via mod TOML `["lithium:options"]` overrides).

## Technical behaviour

- Optimizes hot simulation paths (entity AI, collisions, hopper/inventory checks, block-state/fluid ticking, and shape merging) without altering vanilla gameplay rules.
- `LithiumMixinPlugin` honors per-mod `["lithium:options"]` metadata tables in `neoforge.mods.toml` to disable conflicting mixins automatically.

## Integrations

- **Bye?Pregen!:** [Bye?Pregen!](bye-pregen.md) declares `["lithium:options"] "mixin.world.chunk_access" = false` so Lithium disables its overlapping chunk-access mixin.

## Evidence

- `pack/mods/lithium.pw.toml` (`lithium-neoforge-0.15.4+mc1.21.1.jar`, sha1 `97212e45c963730bbfc7c44780df99317814c21b`, CurseForge `360438` / `8330365`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `lithium.mixins.json`, and `lithium-neoforge.mixins.json`.
- Runtime config `.cache/mod-reference/server-config/lithium.properties`.
