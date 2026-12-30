+++
path = "mods/epic-fight-twilight-forest-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Epic Fight × Twilight Forest Compat

Epic Fight × Twilight Forest Compat (`twilightmortisbows`, `TwilightForestEFCompat-1.1.9.Fix.1.R.1-1.21.1-Neoforge.jar`, `both` sides, All Rights Reserved, author `Casmier`) expands Epic Fight combat with ranged/scepter/shield enchantments, custom skills, status effects, 3 items, and capability mappings for Twilight Forest, vanilla, P1nero's Epic Fight Bow, and Weapons of Miracles (`54` TSV rows, `0` mixins).

## In this pack

- **Build:** `TwilightForestEFCompat-1.1.9.Fix.1.R.1-1.21.1-Neoforge.jar` (`side = "both"`, `pack/mods/epic-fight-twilight-forest-compat.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:61`.
- **Pack overrides / configs:** None under `pack/config/` and no generated runtime config files.

## Abilities and progression

### Status effects (`9` `effect` rows)

| Name | ID | Notes |
| --- | --- | --- |
| Bleed | `twilightmortisbows:bleed` | Status effect |
| Daggered | `twilightmortisbows:daggered` | Status effect |
| Focus Up | `twilightmortisbows:focus_up` | Status effect |
| Full Armor Set Bonus | `twilightmortisbows:full_armor_set_bonus` | Status effect |
| Cyclone Slow | `twilightmortisbows:iron_cyclone_slow` | Status effect |
| Off Balance | `twilightmortisbows:off_balance` | Status effect |
| Shocked | `twilightmortisbows:shocked` | Status effect |
| Tide's Blessing | `twilightmortisbows:tides_blessing` | Status effect |
| Trident's Curse | `twilightmortisbows:tridents_curse` | Status effect |

### Enchantments (`16` `enchantment` rows)

| Name | ID | Max level & target |
| --- | --- | --- |
| Arcane Efficiency | `twilightmortisbows:arcane_efficiency` | max level 3, on `#twilightmortisbows:enchantable/scepter` |
| Arcane Quiver | `twilightmortisbows:arcane_quiver` | max level 3, on `#twilightmortisbows:enchantable/ranged` |
| Deadeye | `twilightmortisbows:deadeye` | max level 3, on `#twilightmortisbows:enchantable/bow` |
| Guard Recovery | `twilightmortisbows:guard_recovery` | max level 3, on `#twilightmortisbows:enchantable/shield` |
| Heavy Bolts | `twilightmortisbows:heavy_bolts` | max level 3, on `#twilightmortisbows:enchantable/crossbow` |
| Mana Bloom | `twilightmortisbows:mana_bloom` | max level 2, on `#twilightmortisbows:enchantable/scepter` |
| Phantom Chamber | `twilightmortisbows:phantom_chamber` | max level 1, on `#twilightmortisbows:enchantable/crossbow` |
| Piercing Force | `twilightmortisbows:piercing_force` | max level 5, on `#twilightmortisbows:enchantable/crossbow` |
| Plaguebound | `twilightmortisbows:plaguebound` | max level 3, on `#twilightmortisbows:enchantable/zombie_scepter` |
| Quickdraw | `twilightmortisbows:quickdraw` | max level 3, on `#twilightmortisbows:enchantable/bow` |
| Reinforced Guard | `twilightmortisbows:reinforced_guard` | max level 3, on `#twilightmortisbows:enchantable/shield` |
| Soul Reservoir | `twilightmortisbows:soul_reservoir` | max level 3, on `#twilightmortisbows:enchantable/scepter` |
| Spell Echo | `twilightmortisbows:spell_echo` | max level 1, on `#twilightmortisbows:enchantable/scepter` |
| Vital Siphon | `twilightmortisbows:vital_siphon` | max level 3, on `#twilightmortisbows:enchantable/lifedrain_scepter` |
| Void Lash | `twilightmortisbows:void_lash` | max level 2, on `#twilightmortisbows:enchantable/twilight_scepter` |
| Ward Pulse | `twilightmortisbows:ward_pulse` | max level 2, on `#twilightmortisbows:enchantable/fortification_scepter` |

### Epic Fight skills (`26` `skill` rows)

| Name | ID | Registry |
| --- | --- | --- |
| Axe Barrage | `twilightmortisbows:axe_barrage` | `epicfight:skill` |
| Bastion's Wrath | `twilightmortisbows:bastions_wrath` | `epicfight:skill` |
| Mortis Sarabande | `twilightmortisbows:blinding_flash` | `epicfight:skill` |
| Blink Strike | `twilightmortisbows:blink_strike` | `epicfight:skill` |
| Burning Pillars | `twilightmortisbows:burning_pillars` | `epicfight:skill` |
| Devouring Ray | `twilightmortisbows:devouring_ray` | `epicfight:skill` |
| Dimensional Slash | `twilightmortisbows:dimensional_slash` | `epicfight:skill` |
| Dual Wielding | `twilightmortisbows:dual_wielding` | `epicfight:skill` |
| Feast of the Dead | `twilightmortisbows:feast_of_the_dead` | `epicfight:skill` |
| Focus Up | `twilightmortisbows:focus_up` | `epicfight:skill` |
| Iron Cyclone | `twilightmortisbows:iron_cyclone` | `epicfight:skill` |
| Ironwood Ordinance | `twilightmortisbows:ironwood_regierung` | `epicfight:skill` |
| Infernal Call | `twilightmortisbows:knightmetal_berserker_call` | `epicfight:skill` |
| Lifedrain Strike | `twilightmortisbows:lifedrain_burst` | `epicfight:skill` |
| Liechtenauer | `twilightmortisbows:longsword_defense` | `epicfight:skill` |
| Mortis Echo | `twilightmortisbows:mortis_echo` | `epicfight:skill` |
| Mushin | `twilightmortisbows:mushin` | `epicfight:skill` |
| Orbital Beam | `twilightmortisbows:orbit_charge_beam` | `epicfight:skill` |
| Tornado Tempest | `twilightmortisbows:peacock_tempest` | `epicfight:skill` |
| Ruin Slam | `twilightmortisbows:pickaxe_ruin_slam` | `epicfight:skill` |
| Rapid Fire | `twilightmortisbows:rapid_fire` | `epicfight:skill` |
| Relentless Combo | `twilightmortisbows:relentless_combo` | `epicfight:skill` |
| Skewer Reversal | `twilightmortisbows:skewer_reversal` | `epicfight:skill` |
| Arrow Rain | `twilightmortisbows:tri_bow_arrow_rain` | `epicfight:skill` |
| Twilight Beam | `twilightmortisbows:twilight_beam` | `epicfight:skill` |
| Twilight Bolt | `twilightmortisbows:twilight_bolt` | `epicfight:skill` |

## Items and gear

| Name | ID | Stats & obtain |
| --- | --- | --- |
| `item.twilightmortisbows.blink_strike_dagger` | `twilightmortisbows:blink_strike_dagger` | Missing English translation key; no recipe, loot table, or trade in final runtime data |
| Copper Spear | `twilightmortisbows:copper_spear` | durability 750, `attack_damage +4.5`, `attack_speed -2.7`, `epicfight:stamina -1.5`, `epicfight_poise:poise_damage +150`, `stance_damage +8`; `crafting_shaped×1` [`twilightmortisbows:copper_spear`] |
| Diamond Bokken | `twilightmortisbows:diamond_bokken` | durability 178, `attack_damage +5`, `attack_speed -2.4`, `epicfight_poise:poise_damage +110`, `stance_damage +6`; `crafting_shaped×1` [`twilightmortisbows:diamond_bokken`] |

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.248,)`, `minecraft` `[1.21.1]`, `epicfight` `[21.17.3.1,)` ([epic-fight-mod](epic-fight-mod.md)), `p1nero_bow` `[21.16.1.0,)` ([p1neros-epic-bow](p1neros-epic-bow.md)), and `wom` `[2.0.176,)` ([weapons-of-miracles-epicfight](weapons-of-miracles-epicfight.md)). Optional (`AFTER`): `twilightforest` `[4.8.3345,)` ([the-twilight-forest](the-twilight-forest.md)), `food`, `epicfight_awaken`, `ef_arcade_skills`. No mixins, no access transformer, and no nested JarJar libraries.
- **Data footprint:** Capability JSONs for Twilight Forest (`27`), Epic Fight (`22`), Minecraft (`16`), `p1nero_bow` (`3`), `wom` (`3`), and `twilightmortisbows` (`4`), plus `16` enchantment JSONs, `9` `skill_parameters`, `5` `epicskills`, `4` `damage_type`, `4` `recipe`, and Curios slot/tag files.
- **Legacy 1.20.x folders:** Ships leftover `data/twilightmortisbows/recipes/` (`copper_spear.json`, `scepter_repair.json`) and `data/minecraft/tags/items/axes.json` alongside the active 1.21.1 directories.

## Integrations

- **Required dependencies:** [epic-fight-mod](epic-fight-mod.md), [p1neros-epic-bow](p1neros-epic-bow.md), [weapons-of-miracles-epicfight](weapons-of-miracles-epicfight.md).
- **Optional compat:** [the-twilight-forest](the-twilight-forest.md), [curios](curios.md).

## Needs a runtime test

- Confirm whether `twilightmortisbows:blink_strike_dagger` is an internal/unfinished item (missing English translation key and no survival obtainment).

## Evidence

- `pack/mods/epic-fight-twilight-forest-compat.pw.toml` (`TwilightForestEFCompat-1.1.9.Fix.1.R.1-1.21.1-Neoforge.jar`, sha1 `223d2593627bdb6527da6f29c5e8c1ec1ce4c261`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, capability/data directories, legacy `recipes/` and `tags/items/`.
- Runtime inventory: `docs/mods/reference/data/epic-fight-twilight-forest-compat.tsv` (`9` effects, `16` enchantments, `3` items, `26` skills; `1` empty-obtain item).
- `docs/mods/content.md:61`.
