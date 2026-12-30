+++
path = "mods/neruina.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Neruina - Ticking Entity Fixer

Neruina (`neruina`, `neruina-3.3.5+1.21.1-neoforge.jar`, `both` sides, `MIT`, author `Bawnorton`) catches and isolates crashing ticking entities, block entities, block states, item stacks, and players to prevent world bricking (`0` TSV rows, `96` outer jar files, `2` data, `5` assets, `60` main decompiled Java files).

## In this pack

- **Build:** `neruina-3.3.5+1.21.1-neoforge.jar` (`sha1:f8556c45619b21b95741f340b0eaea48f26b4a6b`, CurseForge `851046` / file `9220575`, `side = "both"`, `pack/mods/neruina.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "neruina"`, `version = "3.3.5"`, `displayName = "Neruina"`, `pack_format = 48`. Bundles `github-api 2.0-rc.6` (`252` decompiled files).
- **Dependencies:** Requires `neoforge`, `minecraft` `[1.21.1,)`, and `configurable` `[3.5.1,)` ([Configurable](configurable.md)).
- **Mixins (`neruina.mixins.json`, `required: true`, `defaultRequire = 1`, plugin `com.bawnorton.neruina.NeruinaMixinPlugin`):** `21` common mixins (`0` client, `0` server).
- **Pack overrides:** None under `pack/config/`.
- **Runtime config (`.cache/mod-reference/server-config/neruina.json5`):** Defaults: `auto_kill_ticking_entities: false`, `handle_ticking_block_entities: true`, `handle_ticking_block_states: true`, `handle_ticking_entities: true`, `handle_ticking_item_stacks: true`, `handle_ticking_players: true`, `kill_players_instead: false`, `min_permission_level_for_commands: 2`, `min_permission_level_for_messages: 0`, `ticking_exception_threshold: 10`.

## Integrations

- **Configurable:** Required config library ([Configurable](configurable.md), `docs/mods/performance.md:32`).

## Evidence

- `pack/mods/neruina.pw.toml` (`neruina-3.3.5+1.21.1-neoforge.jar`, sha1 `f8556c45619b21b95741f340b0eaea48f26b4a6b`, CurseForge `851046` / `9220575`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, `neruina.mixins.json`, and runtime `.cache/mod-reference/server-config/neruina.json5`.
