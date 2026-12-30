+++
path = "mods/graveless.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Graveless

Graveless (`graveless`, `graveless-neoforge-1.21.1-1.4.0.jar`, `both` sides, `PolyForm-Shield-1.0.0 AND PolyForm-Perimeter-1.0.0`, author `BreakInBlocks`) leaves a recoverable ghost grave at a player's death site for one-click restoration (`2` TSV rows, `129` lang keys, `0` mixins).

## In this pack

- **Build:** `graveless-neoforge-1.21.1-1.4.0.jar` (`sha1:00fe20bc98396c7a86862d491fa2f053d404854e`, CurseForge `1646227` / file `10253465`, `side = "both"`, `pack/mods/graveless.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1,)`) and `minecraft` (`[1.21.1,1.21.2)`). Optional (`BEFORE`): [Curios API](curios.md) (`curios` `[9,)`), `accessories` (`[1.1.0-beta,)`).
- **Mixins / overrides:** None.
- **Runtime configs:**
  - `graveless-server.toml`:
    - `[general]`: `enabled = true`, `max_records_per_player = 30`, `max_backups_per_player = -1`, `visibility_radius = 256`, `claim_range = 16`, `require_line_of_sight = false`.
    - `[protection]`: `protection_enabled = false`, `protection_range = 256`, `protection_duration = 120`, `protection_linger = 1`.
  - `graveless-client.toml`: `use_shaders = true`, `show_beam = true`, `debug_logging = false`, `grave_appearance = "SPIRIT"`, `show_grave_appearance_hint = true`.

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Spirit Ward | `graveless:spirit_ward` | Status effect (invisibility, night vision, mob-ignore near grave when `protection_enabled = true`, default `false`) |
| Spirit Compass | `graveless:spirit_compass` | Item (no recipe/loot/trade; death-recovery compass pointing to grave) |

## Technical behaviour

- **Commands (`GravelessCommands.java`):** `/graveless {gui, allow, deny, clear, enable, disable, list, restore, backups, restorebackup, prune {all, player}}`.
- **Doc drift (`docs/mods/content.md:35`, `docs/mods/utility.md:128`):** Both still list `1.3.7`; the pack installs `1.4.0`.
- `pack.mcmeta` declares `pack_format = 34`.

## Integrations

- **Optional (`BEFORE`):** [Curios API](curios.md) (installed), `accessories` (not installed).

## Evidence

- `pack/mods/graveless.pw.toml` (`graveless-neoforge-1.21.1-1.4.0.jar`, sha1 `00fe20bc98396c7a86862d491fa2f053d404854e`, CurseForge `1646227` / `10253465`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `GravelessCommands.java`.
- Runtime configs: `graveless-{server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/graveless.tsv` (`1` effect, `1` item).
