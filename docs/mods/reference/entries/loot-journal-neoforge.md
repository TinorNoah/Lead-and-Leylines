+++
path = "mods/loot-journal-neoforge.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Loot Journal: Pickup Notifier

Loot Journal (`loot_journal`, `loot_journal-7.1.0-1.21.1-neoforge.jar`, `both` sides, `Obscuria Modding License (OML)`, author `Obscuria`) displays animated item and XP pickup notifications with themes, layout controls, and filtering (`0` TSV rows, `0` data files, `25` asset files, `149` lang keys including `60` tooltip/description/message/advancement keys, `104` decompiled source files).

## In this pack

- **Build:** `loot_journal-7.1.0-1.21.1-neoforge.jar` (`sha1:9ee50167f4b99054a4f56ec15a44064e98ab2a2`, CurseForge `1120395` / file `10174440`, `side = "both"`, `pack/mods/loot-journal-neoforge.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "loot_journal"`, `version = "7.1.0"`, `clientSideOnly = false`, no `pack.mcmeta`.
- **Dependencies:** Requires `fragmentum` (`[5.5.0,)`, `BOTH`), `minecraft` (`1.21.1`, `BOTH`), and `neoforge` (`[21.1.80,)`, `BOTH`) — declares both `mandatory = true` and `type = "required"`.
- **Access transformer:** `META-INF/accesstransformer.cfg` exists in the jar but is empty.
- **Mixins (`loot_journal.mixins.json`, `JAVA_21`, `defaultRequire = 1`):** `1` common (`MixinItemEntity`), `1` client (`client.MixinClientPacketListener`), `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime configs (`config/obscuria/`):**
  - `loot_journal-server.toml`: `send_pickups = true`, `backpack_compat = true`.
  - `loot_journal-client.toml`: `enable_loot_journal = true`, `show_item_pickups = true`, `show_xp_pickups = true`, `show_overflow_pickups = true`, `abbreviate_numbers = true`, `merge_mode = "TYPE_NAMED"`, `stacking_mode = "SMOOTH_FLOW"`, `display_time = 4.0`, `display_capacity = 9`, `queue_size = 9`, `ignore_server_pickups = false`, `screen_anchor = "BOTTOM_RIGHT"`, `active_theme` set to the default classic theme, `enable_ray_glow = true`, `enable_filtering = false`, `enable_custom_sound = false`.

## Technical behaviour

- **Side requirement (`docs/mods/rules.md:60`, `docs/mods/utility.md:95`):** Kept `side = "both"` because it registers non-optional `fragmentum` play payloads; dedicated servers must load it alongside clients.
- **Doc drift (`docs/mods/rules.md:60`, `docs/mods/utility.md:95`):** Both still cite `7.0.0`; the pack installs `7.1.0`.

## Integrations

- **Required:** `fragmentum` (`[5.5.0,)`).
- Server-side `backpack_compat = true` reports pickups routed directly into modded backpacks when `send_pickups = true`.

## Evidence

- `pack/mods/loot-journal-neoforge.pw.toml` (`loot_journal-7.1.0-1.21.1-neoforge.jar`, sha1 `9ee50167f4b99054a4f56ec15a44064e98ab2a2`, CurseForge `1120395` / `10174440`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, and `loot_journal.mixins.json`.
- Runtime configs: `.cache/mod-reference/server-config/obscuria/loot_journal-server.toml` and `config/obscuria/loot_journal-client.toml`.
