+++
path = "mods/patakos-legendary.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Patako's Legendary

Patako's Legendary (`patakos_legendary`, `patakos_legendary-neoforge-1.21.1-1.0.4.jar`, `both` sides, All Rights Reserved, author `Patako`) adds the **Zeus** legendary gear set (**Zeus's Thunderbolt**, **Bow of Olympus**, **Aegis**, and 4 armor pieces) plus the crafting/boss reward core **Spark of Olympus**, forged on the smithing table. It registers **8** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.268,)`, `minecraft` `[1.21.1]`, `patakos_material` `[1.0.0,)`. Uses `META-INF/enumextensions.json`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default scaling config (`.cache/mod-reference/server-config/patakos_legendary/zeus.json`, levels `0..5`, no pack override):**
  - **Zeus's Thunderbolt (`espada`):** cooldown `[10, 9, 8, 7, 5, 4]` s, double-lightning chance `[0, 5, 10, 15, 25, 35]%`.
  - **Zeus's Cuirass (`coraza`):** flight duration `[10, 15, 25, 40, 60, 90]` s.
  - **Zeus's Helm (`yelmo`):** range `[16, 20, 24, 28, 36, 48]` blocks.
  - **Zeus's Greaves (`grebas`):** speed bonus `[10, 12, 15, 19, 26, 35]%`.
  - **Zeus's Sandals (`sandalias`):** fall damage `[10, 8, 6, 4, 2, 0]%`, jump `[2, 2, 2, 2, 2, 3]`.
  - **Aegis (`egida`):** petrify duration `[1.0, 1.25, 1.5, 1.75, 2.25, 3.0]` s, cooldown `[10, 9, 8, 7, 6, 5]` s.
  - **Bow of Olympus (`arco`):** damage `[1.0, 1.25, 1.5, 2.0, 3.0, 4.0]` hearts, targets `[2, 2, 3, 4, 5, 6]`.

## Technical behaviour

- **Smithing progression:** `legendary_core` (`crafting_shaped` or looted from `patakos_bosses:chests/colossus_reward`) upgrades vanilla items via `smithing_transform` into all 7 Zeus items.
- **Cross-mod combat attributes:** Runtime TSV shows injected `epicfight` (`stamina`) and `epicfight_poise` (`poise`, `poise_damage`, `stance_damage`) modifiers.
- **Lang:** 29 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Core (1) | `patakos_legendary:legendary_core` | Spark of Olympus (`crafting_shaped`; loot: `patakos_bosses:chests/colossus_reward`). |
| Weapons & shield (3) | `patakos_legendary:legendary_sword` | Zeus's Thunderbolt (`durability 2031`, `+7` dmg, `-2.4` spd; `smithing_transform`). |
| Weapons & shield (3) | `patakos_legendary:legendary_bow` | Bow of Olympus (`durability 768`; `smithing_transform`). |
| Weapons & shield (3) | `patakos_legendary:legendary_shield` | Aegis (`durability 672`; petrifies attackers; `smithing_transform`). |
| Zeus armor (4) | `patakos_legendary:legendary_helmet` | Zeus's Helm (`durability 407`, armor `+3`, toughness `+3`, KB res `+0.1`; `smithing_transform`). |
| Zeus armor (4) | `patakos_legendary:legendary_chestplate` | Zeus's Cuirass (`durability 592`, armor `+8`, toughness `+3`, KB res `+0.1`; flight; `smithing_transform`). |
| Zeus armor (4) | `patakos_legendary:legendary_leggings` | Zeus's Greaves (`durability 555`, armor `+6`, toughness `+3`, KB res `+0.1`, speed `+10%`; `smithing_transform`). |
| Zeus armor (4) | `patakos_legendary:legendary_boots` | Zeus's Sandals (`durability 481`, armor `+3`, toughness `+3`, KB res `+0.1`; `smithing_transform`). |

## Integrations

- **Required dependency:** [patakos-material](patakos-material.md).
- **Suite companions:** [patakos-bosses](patakos-bosses.md) (`colossus_reward` loot), [patakos-enchantments](patakos-enchantments.md) (Ancestral Forge upgrades +0..+5, excluded from Arcane Pillar extraction).

## Needs a runtime test

- None.

## Evidence

- Jar metadata: `patakos_legendary-neoforge-1.21.1-1.0.4.jar` (`META-INF/neoforge.mods.toml`).
- Config defaults: `.cache/mod-reference/server-config/patakos_legendary/zeus.json`.
- Runtime data: `docs/mods/reference/data/patakos-legendary.tsv` (8 rows).
