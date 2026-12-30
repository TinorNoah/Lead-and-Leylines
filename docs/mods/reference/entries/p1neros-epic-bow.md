+++
path = "mods/p1neros-epic-bow.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# P1nero's Epic Bow

P1nero's Epic Bow (`p1nero_bow`, `p1nero_bow-neoforge1.21.1-21.16.1.0-neoforge.jar`, `both` sides, All Rights Reserved, authors `P1nero, Merlin204, yzlgdxw`) adds bow animations and weapon capabilities for Epic Fight along with 1 effect, 1 skill, and 2 bows (`4` TSV rows, `0` mixins, `0` configs).

## In this pack

- **Build:** `p1nero_bow-neoforge1.21.1-21.16.1.0-neoforge.jar` (`side = "both"`, `pack/mods/p1neros-epic-bow.pw.toml`).
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Double Arrow | `p1nero_bow:double_arrow` | Status effect |
| Mortis Innate | `p1nero_bow:mortis_innate` | Epic Fight skill (`registry epicfight:skill`) |

## Items and gear

| Name | ID | Stats & obtain |
| --- | --- | --- |
| Mortis | `p1nero_bow:mortis` | durability `2025`; **no loaded recipe/loot/trade** — `data/p1nero_bow/recipes/mortis_bow.json` uses the legacy 1.20.x plural `recipes/` directory instead of 1.21.1 `recipe/` |
| `item.p1nero_bow.oblivionis` | `p1nero_bow:oblivionis` | Missing English translation key; no recipe, loot table, or trade in jar or final runtime data |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `21.1.219`, `minecraft` `[1.21.1, 1.22)`, `epicfight` `[21.16.1,)` (`AFTER`, [epic-fight-mod](epic-fight-mod.md)). No access transformer and no nested JarJar libraries.
- **Mixins (`p1nero_bow.mixins.json`, `JAVA_8`):** Empty (`0` mixins).
- **Data:** `p1nero_bow/capabilities` (`3`), `minecraft/capabilities` (`3`), `p1nero_bow/skill_parameters` (`2`), and broken legacy `data/p1nero_bow/recipes/mortis_bow.json`.

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).
- **Required by:** [epic-fight-twilight-forest-compat](epic-fight-twilight-forest-compat.md).

## Needs a runtime test

- Confirm `p1nero_bow:mortis` is uncraftable in survival because its recipe lives under legacy `data/p1nero_bow/recipes/` (and whether `p1nero_bow:oblivionis` is unused/unfinished).

## Evidence

- `pack/mods/p1neros-epic-bow.pw.toml` (`p1nero_bow-neoforge1.21.1-21.16.1.0-neoforge.jar`, sha1 `29bd6951690afce7457f91abf683f7988769dc21`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `p1nero_bow.mixins.json`, `data/p1nero_bow/recipes/mortis_bow.json`.
- Runtime inventory: `docs/mods/reference/data/p1neros-epic-bow.tsv` (`1` effect, `2` items, `1` skill; `2` empty-obtain items).
