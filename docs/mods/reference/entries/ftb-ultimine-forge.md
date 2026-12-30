+++
path = "mods/ftb-ultimine-forge.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# FTB Ultimine (NeoForge)

FTB Ultimine (`ftbultimine`, `ftb-ultimine-neoforge-2101.1.17.jar`, `both` sides, All Rights Reserved, author `FTB Team`) adds shaped vein-mining and batch right-click interactions (`0` TSV rows, `94` lang keys).

## In this pack

- **Build:** `ftb-ultimine-neoforge-2101.1.17.jar` (`sha1:ed37944a71b80bba3c65558cbbb83b88a65ec5ec`, CurseForge `386134` / file `10522236`, `side = "both"`, `pack/mods/ftb-ultimine-forge.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.11,)`), and [FTB Library](ftb-library-forge.md) (`ftblibrary` `[2101.1.41,)`). Optional: `ftbezcrystals` (`[21.1.1,)`).
- **Mixins (`ftbultimine-common.mixins.json`, `1` common, `1` client, `0` server):** Common `BlockMixin`; client `ShapeKeyHandlerMixin`.
- **Pack overrides:** None under `pack/` (see `docs/audit_atm-10_phase2.md:26` and `docs/audit_atm-10_phase3.md:114`).
- **Runtime config (`ftbultimine-server.snbt`):**
  - `costs_limits`: `max_blocks = 64`, `exhaustion_per_block = 20.0`, `experience_per_block = 0.0`, `limit_to_world_border = true`, `require_tool = false`, `require_valid_tool_for_block = false`, `ultimine_cooldown = 0`.
  - `features` (all `true`): `right_click_axe`, `right_click_crystals`, `right_click_harvesting`, `right_click_hoe`, `right_click_shovel`, `single_crop_harvesting`.
  - `misc`: `cancel_on_block_break_fail = false`, `merge_tags = ["minecraft:base_stone_overworld", "c:ores/*", "forge:ores/*"]`, `merge_tags_shaped = ["*"]`, `prevent_tool_break = 0`.

## Technical behaviour

- **Commands (`FTBUltimineCommands.java`):** `/ftbultimine {serverconfig, clientconfig, config}`.
- **Attributes:** Exposes `4` modifier attributes (seen under `attributefix/ftbultimine/`): `max_blocks_modifier`, `cooldown_modifier`, `experience_modifier`, `exhaustion_modifier`.
- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 5`.

## Integrations

- **Required:** `architectury` and [FTB Library](ftb-library-forge.md). Optional: `ftbezcrystals`.
- **Extended by:** [Create Ultimine](create-ultimine.md).

## Evidence

- `pack/mods/ftb-ultimine-forge.pw.toml` (`ftb-ultimine-neoforge-2101.1.17.jar`, sha1 `ed37944a71b80bba3c65558cbbb83b88a65ec5ec`, CurseForge `386134` / `10522236`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `FTBUltimineCommands.java`.
- Runtime config: `ftbultimine-server.snbt`.
