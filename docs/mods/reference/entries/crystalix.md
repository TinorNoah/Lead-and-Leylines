+++
path = "mods/crystalix.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Crystalix

Crystalix (`crystalix`, `crystalix-3.0.3.jar`, `both` sides, LGPLv3, author `Satherov`) adds customizable colored glass blocks (**Crystalix Glass**, **Clear**, **Bordered**) and the **Crystalix Wand** for editing block properties (invisible, clear, waterloggable, reinforced, shadeless, redstone, conductor, ghost, light, color). It registers **4** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.209,)`, `minecraft` `[1.21.1]`. Optional dependency: `framedblocks` `[10.5.1,11.0.0)` (not installed). Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Stale doc note:** `docs/mods/content.md:29` still lists `3.0.1` while the installed jar is `3.0.3`.
- **Default configs (`.cache/mod-reference/server-config/crystalix/`, no pack override):**
  - `crystalix-common.toml`: `max_edit_operations = 512` (per tick), `max_edit_force = 16384` (overall cap).
  - `crystalix-server.toml`: `disabled_properties = []` (all 11 wand properties enabled for players).

## Technical behaviour

- **Zero mixins:** All behavior is standard block/wand registration.
- **Cross-mod glass tags:** All 3 glass blocks satisfy `c:` glass tags used by `203` recipes (e.g. `agritechevolved:cloche_dome`, `apotheosis:gem_case`).
- **Lang:** 60 keys (`17` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Glass blocks (3) | `crystalix:crystalix_glass` | Base customizable colored glass (`crafting_shaped`, mined). |
| Glass blocks (3) | `crystalix:clear_crystalix_glass` | Clear connected variant (`crafting_shaped`, mined). |
| Glass blocks (3) | `crystalix:bordered_crystalix_glass` | Bordered variant (`crafting_shaped`, mined). |
| Tool (1) | `crystalix:crystalix_wand` | Edits glass properties in bulk (`512`/tick, max `16,384`; `crafting_shaped`). |

## Integrations

- **Optional (not installed):** `framedblocks`.

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `crystalix-3.0.3.jar` (`META-INF/neoforge.mods.toml`).
- Config defaults: `.cache/mod-reference/server-config/crystalix/{crystalix-common,crystalix-server}.toml`.
- Runtime data: `docs/mods/reference/data/crystalix.tsv` (4 rows).
