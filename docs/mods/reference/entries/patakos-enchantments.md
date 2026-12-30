+++
path = "mods/patakos-enchantments.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Patako's Enchantments

Patako's Enchantments (`patakos_enchantments`, `patakos_enchantments-neoforge-1.21.1-1.3.4.jar`, `both` sides, All Rights Reserved, author `Patako`) adds **2** boot enchantments (**Leaping** and **Magma Walker**), the **Arcane Pillar** (enchantment extraction), the **Ancestral Forge** (gear upgrading up to +5), `arcane_seal`, `ancestral_protection_stone`, `protection_fragment`, and the temporary `solidified_lava` block. It registers **8** runtime rows (**1** block, **2** enchantments, **5** items; **1** empty-obtain item: `patakos_enchantments:protection_fragment`).

Required dependencies: `neoforge` `[21.1.268,)`, `minecraft` `[1.21.1]`, `patakos_material` `[1.0.0,)`. Ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Default Arcane Pillar config (`.cache/mod-reference/server-config/patakos_enchantments/extraccion.json`, no pack override):**
  - Base extraction odds by tier (`madera`/`cuero` `45..10%`, `piedra` `50..15%`, `oro` `55..20%`, `malla` `60..25%`, `hierro` `65..30%`, `diamante` `70..35%`, `netherita` `75..40%`); per-level penalty `[0, 5, 10, 15, 20]`.
  - Mineral costs: diamond (`1`) for wood–gold; `patakos_material:onyx` (`2`) for chain/iron; `jasper` (`2`) for diamond; `malachite` (`2`) for netherite.
  - XP levels `[5, 10, 20, 30, 30]`; max `3` attempts (`+3%` per failure, `+1` extra mineral per attempt).
  - Excludes all `patakos_legendary` items (`excluidos` list); `sello.probabilidad = 0` (seals drop from [patakos-bosses](patakos-bosses.md) bosses instead).
- **Default Ancestral Forge config (`.cache/mod-reference/server-config/patakos_enchantments/forja.json`, no pack override):**
  - Max level `5`; upgrades vanilla diamond/netherite swords/axes/armor (`60/55/45/35/20%`) and Patako's Legendary Zeus gear (`50/45/35/25/15%`).
  - Stat bonuses `[+2, +4, +7, +15, +25%]`, shield wear reduction `5%`/level, failstacks `+3%` (max `[5, 5, 5, 4, 4]` fails), `zeus_hereda_mejoras = false`, protection stones usable on levels `2..5`.
  - Failure downgrades: `[0, 0, 1, 2, 3]`; energy recharge values use `malachite`, `jasper`, `onyx`, `diamond`, `benitoite`.

## Technical behaviour

- **Uncraftable `protection_fragment`:** Intentionally has no crafting recipe (verified by `ForgeGameTests.java:328`), granted via admin/test command (`ForgeCommand`) or creative tab, and used to craft `ancestral_protection_stone`.
- **Lang:** 151 keys (`11` tooltip/description/message/advancement keys).

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Enchantment (2) | `patakos_enchantments:leaping` | Max level `3`; `#minecraft:enchantable/foot_armor` (epic rarity in extraction). |
| Enchantment (2) | `patakos_enchantments:magma_walker` | Max level `3`; `#minecraft:enchantable/foot_armor` (epic rarity in extraction). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Technical block (1) | `patakos_enchantments:solidified_lava` | Temporary block created by Magma Walker (`hardness 1.5`). |
| Workstations (2) | `patakos_enchantments:ancestral_forge` | Upgrades gear up to +5 (`crafting_shaped`, mined). |
| Workstations (2) | `patakos_enchantments:arcane_pillar` | Extracts enchantments from gear (`crafting_shaped`, mined). |
| Seals & protection (3) | `patakos_enchantments:ancestral_protection_stone` | Prevents forge downgrade on levels `2..5` (`crafting_shaped`). |
| Seals & protection (3) | `patakos_enchantments:arcane_seal` | Loot from `patakos_bosses` (`frost_wendigo`, `hollow_sentinel`, `terracotta_bandit`, +1). |
| Seals & protection (3) | `patakos_enchantments:protection_fragment` | No recipe/loot (verified in `ForgeGameTests.java:328`); crafts `ancestral_protection_stone`. |

## Integrations

- **Required dependency:** [patakos-material](patakos-material.md).
- **Boss & legendary companions:** [patakos-bosses](patakos-bosses.md) (drops `arcane_seal`), [patakos-legendary](patakos-legendary.md) (Zeus gear upgradable in Ancestral Forge, excluded from Arcane Pillar extraction).

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `patakos_enchantments-neoforge-1.21.1-1.3.4.jar` (`META-INF/neoforge.mods.toml`).
- Decompiled source: `.cache/mod-reference/src/patakos-enchantments/main/dev/alberto/patakos_enchantments/` (`PatakosEnchantmentsMod.java`, `ForgeCommand.java`, `ForgeGameTests.java`).
- Config defaults: `.cache/mod-reference/server-config/patakos_enchantments/{extraccion,forja}.json`.
- Runtime data: `docs/mods/reference/data/patakos-enchantments.tsv` (8 rows).
