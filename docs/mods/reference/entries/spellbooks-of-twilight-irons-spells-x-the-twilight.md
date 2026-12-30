+++
path = "mods/spellbooks-of-twilight-irons-spells-x-the-twilight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Spellbooks Of Twilight: Iron's Spells x The Twilight Forest Addon

Adds Twilight Forest-themed spells, an `Exanimated Flame` spell school, armor sets, spellbooks, curios, weapons, Iron's Jewelry materials, and boss-resurrection souls culminating in the Exanimated Twilight Lich encounter for [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) and [The Twilight Forest](the-twilight-forest.md).

## Creatures and NPCs

Living entities registered under `twilight_spellbooks`. `advanced_druid` has spawn placement registered in code, but `data/twilight_spellbooks/neoforge/biome_modifier/` is empty, so it only appears through Transformation Powder conversion (`irons_spellbooks:necromancer` → `twilight_spellbooks:advanced_druid`).

| Name | ID | Stats & behaviour |
| --- | --- | --- |
| Advanced Druid | `twilight_spellbooks:advanced_druid` | Monster, 25 HP, 3 dmg, 0.75 spell power, 15 XP. Obtained via Twilight Forest Transformation Powder on `irons_spellbooks:necromancer` (no biome modifier exists despite spawn placement registration). Casts `druid_bolt`, `poison_arrow`, `oakskin`, and single-use `summon_horse`. |
| Advanced Loyal Zombie | `twilight_spellbooks:advanced_loyal_zombie` | Summon (monster category), 40 HP, 3 dmg, 3 armor, 25 XP field, iron sword, summoned by `summon_loyal_zombie`. Attacks deal `summon_loyal_zombie` spell damage. |
| Mosquito Swarm | `twilight_spellbooks:mosquito_swarm` | Spell projectile/living misc entity (`WispEntity` attributes, 20 HP, 3 dmg). Spawned by `mosquito_swarm`, tracks target, deals AoE damage, heals caster for 25% of damage dealt. |
| Summoned Carminite Golem | `twilight_spellbooks:summoned_carminite_golem` | Summon (monster category, TF `CarminiteGolem` attributes: 40 HP, 9 dmg, 2 armor, 0 XP). Spawned by `summon_carminite_golem`. |
| entity.twilight_spellbooks.summoned_death_tome | `twilight_spellbooks:summoned_death_tome` | Summon (monster category, TF `DeathTome` attributes: 20 HP, 4 dmg, 0 XP). Missing lang key. Spawned by `summon_death_library`. |
| entity.twilight_spellbooks.summoned_minotaur | `twilight_spellbooks:summoned_minotaur` | Summon (monster category, TF `Minotaur` attributes: 30 HP, 2 dmg, 0 XP). Missing lang key. Spawned by `summon_minotaurs`. |
| Summoned Winter Wolf | `twilight_spellbooks:summoned_winter_wolf` | Summon (monster category, TF `WinterWolf` attributes: 30 HP, 6 dmg, 0 XP). Spawned by `summon_winter_wolves`. |

Non-living projectiles, beams, clouds, and boss-soul markers (`MobCategory.MISC`):

| Name | ID | Role |
| --- | --- | --- |
| Aurora Missile | `twilight_spellbooks:aurora_missile` | Cursor-homing projectile fired by `aurora_missile` (attaches a ribbon trail). |
| Carminite Pull | `twilight_spellbooks:carminite_pull` | Continuous pull projectile spawned by `carminite_pull`. |
| Exanimated Fireball | `twilight_spellbooks:exanimated_fireball` | Projectile fired by `exanimated_fireball`. |
| Exanimated Ray | `twilight_spellbooks:exanimated_ray` | Visual beam entity spawned by `exanimated_ray`. |
| Exanimated Trident | `twilight_spellbooks:exanimated_trident` | GeckoLib-animated (`1.12.0` geo) projectile thrown by `exanimated_trident`. |
| Extended Ice Bomb | `twilight_spellbooks:extended_ice_bomb` | Projectile thrown by `ice_bomb`. |
| Extended Nature Bolt | `twilight_spellbooks:extended_nature_bolt` | Projectile fired by `druid_bolt`. |
| Hydra Fire Field | `twilight_spellbooks:hydra_fire_field` | Lingering 4.0×1.2 poison/fire cloud spawned on impact by `hydra_mortar`. |
| Hydra Fireball | `twilight_spellbooks:hydra_fireball` | Poisonous fireball projectile (3 per cast) fired by `hydra_mortar`. |
| Hydra Soul | `twilight_spellbooks:hydra_soul` | Boss soul spawned on player kill of a non-spawn-egg `twilightforest:hydra`; responds to `regenerating_chop` at its restriction point. |
| Ice Arrow | `twilight_spellbooks:ice_arrow` | Projectile fired by `boreal_bow`. |
| Ice Chunk | `twilight_spellbooks:ice_chunk` | Falling projectile spawned by `avalanche` and `yeti_brace` melee proc. |
| Jet Eruption | `twilight_spellbooks:jet_eruption` | Ground eruption entity spawned by `jet_eruption`. |
| Twilight Lich Soul | `twilight_spellbooks:lich_soul` | Boss soul spawned when a player kills a non-spawn-egg `twilightforest:lich`; floats back to its restriction point and responds to `lich_phylactery` (normal Lich or `ominous_lich` with Bad Omen). |
| Snow Queen Soul | `twilight_spellbooks:snow_queen_soul` | Boss soul spawned on player kill of a non-spawn-egg `twilightforest:snow_queen`; responds to `aurora_phylactery` at its restriction point. |
| Twilight Bolt | `twilight_spellbooks:twilight_bolt` | Projectile fired by `twilight_bolt`; added to `twilightforest:lich_deflects_phase_2`. |
| Ur-Ghast Soul | `twilight_spellbooks:urghast_soul` | Boss soul spawned on player kill of a non-spawn-egg `twilightforest:ur_ghast`; responds to `carminite_heart` at its restriction point. |

## Bosses, raids and events

Killing a non-spawn-egg Twilight Forest Lich, Snow Queen, Ur-Ghast, or Hydra drops a corresponding soul entity that drifts back to its boss restriction point. Right-clicking that soul with its resurrection item respawns the boss — or upgrades the Lich to the Exanimated Twilight Lich if the player has Bad Omen.

| Name | ID | Stats & mechanics |
| --- | --- | --- |
| Exanimated Twilight Lich | `twilight_spellbooks:ominous_lich` | Boss (`#c:bosses`, `#minecraft:undead`), 600 HP, 10 dmg, 20 armor / 10 toughness, 1.0 knockback resist, 80 follow range, 1.5 spell power, 60 XP, immune to drowning. Spawned by using `lich_phylactery` on `lich_soul` with Bad Omen. Wears full `exanimated_lich_*` + `lich_greatsword` + `ultimate_scepter` (0% drop). Phase 2 at ≤50% HP: title `Perish, Mortal`, sets spell power & resist to 2.0, unlocks `exanimated_trident` & `exanimated_fireball` barrages; Phase 3 state at ≤25% HP. Drops `exanimated_lich_loot_bag`. |

## Items and gear

Crafting materials, boss-resurrection items, spellbooks, curios, armor sets, crowns, and the boss loot bag. Attribute modifiers reflect the registered Java classes and runtime data.

| Name | ID | Notes & acquisition |
| --- | --- | --- |
| Aurora Phylactery | `twilight_spellbooks:aurora_phylactery` | Uncommon, fire-resistant. Use on `twilight_spellbooks:snow_queen_soul` at its restriction point to respawn `twilightforest:snow_queen`. Shaped: `twilight_spellbooks:frost_essence`, `twilight_spellbooks:snow_silver_ingot`. |
| Aurora Shard | `twilight_spellbooks:aurora_shard` | Uncommon, fire-resistant. Loot: `twilightforest:entities/snow_queen` (50% base, +5% per Looting above I, killed by player). Used in `boreal_bow` and `boreal_staff`. |
| Carminite Heart | `twilight_spellbooks:carminite_heart` | Uncommon, fire-resistant. Use on `twilight_spellbooks:urghast_soul` at its restriction point to respawn `twilightforest:ur_ghast`. Shaped: `minecraft:iron_ingot`, `twilightforest:carminite`. |
| Vanishing Cloak | `twilight_spellbooks:carminite_mantle` | Curio (`body`). +15% sneaking speed, +5% Lightning Spell Power. Passive (80 t cooldown): casting any Lightning spell grants True Invisibility I and Charged I for 60 ticks (3 s). Shaped: `twilightforest:vanishing_block`, `irons_spellbooks:mithril_scrap`. |
| Carminite Golem Blueprint | `twilight_spellbooks:carminite_spell_book` | Curio (`spellbook`), 10 slots, Uncommon, fire-resistant. +10% Lightning Spell Power, +200 Max Mana. Loot table `additional_carminite_golem_loot.json.json` (1% + 1%/Looting above I), **unobtainable in-pack** because `carminite_golem_modifier` is missing from `global_loot_modifiers.json`. |
| Deaths Essence | `twilight_spellbooks:deaths_essence` | Uncommon, fire-resistant. Loot: `twilight_spellbooks:entities/ominous_lich_bag` (2 rolls of 2–3, +4–6 Looting bonus). Used in `ominous_blazer` and `exanimated_lich_*` smithing. |
| Exanimated Lich Shoes | `twilight_spellbooks:exanimated_lich_boots` | Armor (feet), Epic, 624 dur, 3 armor / 3 toughness, +125 Max Mana, +10% Blood/Ender/Fire Spell Power, -0.75 stamina. Smithing: `irons_spellbooks:netherite_mage_boots` + `irons_spellbooks:arcane_rune` (tpl `twilight_spellbooks:deaths_essence`). |
| Exanimated Lich Robe | `twilight_spellbooks:exanimated_lich_chestplate` | Armor (chest), Epic, 768 dur, 8 armor / 3 toughness, +125 Max Mana, +10% Blood/Ender/Fire Spell Power, -2.25 stamina. Includes cape texture. Smithing: `irons_spellbooks:netherite_mage_chestplate` + `irons_spellbooks:arcane_rune` (tpl `twilight_spellbooks:deaths_essence`). |
| Exanimated Lich Crown | `twilight_spellbooks:exanimated_lich_helmet` | Armor (head), Epic, `NETHERITE_BATTLEMAGE` base, 528 dur, 3 armor / 3 toughness, +125 Max Mana, +10% Blood/Ender/Fire Spell Power, -0.75 stamina. Smithing: `irons_spellbooks:netherite_mage_helmet` + `irons_spellbooks:arcane_rune` (tpl `twilight_spellbooks:deaths_essence`). |
| Exanimated Lich Pants | `twilight_spellbooks:exanimated_lich_leggings` | Armor (legs), Epic, 720 dur, 6 armor / 3 toughness, +125 Max Mana, +10% Blood/Ender/Fire Spell Power, -2.25 stamina. Smithing: `irons_spellbooks:netherite_mage_leggings` + `irons_spellbooks:arcane_rune` (tpl `twilight_spellbooks:deaths_essence`). |
| Exanimated Lich Loot Bag | `twilight_spellbooks:exanimated_lich_loot_bag` | Loot bag (`LootBagItem`, stack 8, Cosmic rarity, fire-resistant). Guaranteed drop from `twilight_spellbooks:ominous_lich`. Rolls `twilight_spellbooks:entities/ominous_lich_bag` (`deaths_essence`, `irons_spellbooks:legendary_ink`, and 50% base chance for `lich_greatsword` or `exanimated_spell_book`). |
| Exanimated Grimoire | `twilight_spellbooks:exanimated_spell_book` | Unique curio (`spellbook`), 12 slots, Cosmic rarity, fire-resistant. Pre-slotted: `exanimated_ray` 6, `exanimated_step` 4, `exanimated_trident` 5. +10% Blood/Ender/Fire Spell Power, +250 Max Mana. Loot: `ominous_lich_bag` (shared 50% base pool with `lich_greatsword`). Passive (shared 200 t cooldown): Blood/Ender hits apply `ominous_burn` (100 t, sets 100 t cd); Fire/Ender hits heal 25% of damage (sets 200 t cd). |
| Fiery Warmage Boots | `twilight_spellbooks:fiery_mage_boots` | Armor (feet), Uncommon, 624 dur, 3 armor / 3 toughness, +125 Max Mana, +0.15 Fire Spell Power (flat), +5% Spell Power, -0.75 stamina, +12 poise. Smithing: `irons_spellbooks:netherite_mage_boots` + `#twilightforest:fiery_vial` (tpl `irons_spellbooks:fire_rune`). |
| Fiery Warmage Chestplate | `twilight_spellbooks:fiery_mage_chestplate` | Armor (chest), Uncommon, 768 dur, 8 armor / 3 toughness, +125 Max Mana, +0.15 Fire Spell Power (flat), +5% Spell Power, -2.25 stamina, +32 poise. Tooltip lists full-set passive. Smithing: `irons_spellbooks:netherite_mage_chestplate` + `#twilightforest:fiery_vial` (tpl `irons_spellbooks:fire_rune`). |
| Fiery Warmage Mask | `twilight_spellbooks:fiery_mage_helmet` | Armor (head), Uncommon, `NETHERITE_BATTLEMAGE` base, 528 dur, 3 armor / 3 toughness, +125 Max Mana, +0.15 Fire Spell Power (flat), +5% Spell Power, -0.75 stamina, +12 poise. Full set grants `hydra_revenge`. Smithing: `irons_spellbooks:netherite_mage_helmet` + `#twilightforest:fiery_vial` (tpl `irons_spellbooks:fire_rune`). |
| Fiery Warmage Leggings | `twilight_spellbooks:fiery_mage_leggings` | Armor (legs), Uncommon, 720 dur, 6 armor / 3 toughness, +125 Max Mana, +0.15 Fire Spell Power (flat), +5% Spell Power, -2.25 stamina, +24 poise. (Recipe filename typo: `fiery_mage_leggings_leggings_smithing.json`.) Smithing: `irons_spellbooks:netherite_mage_leggings` + `#twilightforest:fiery_vial` (tpl `irons_spellbooks:fire_rune`). |
| Fiery Ring | `twilight_spellbooks:fiery_ring` | Curio (`ring`), Uncommon. Passive: +25% melee (`player` attack) damage against burning targets. Shaped: `twilightforest:fiery_ingot`, `irons_spellbooks:mithril_scrap`, `minecraft:blaze_rod`. |
| Fiery Chronicles | `twilight_spellbooks:fiery_spell_book` | Curio (`spellbook`), 12 slots, Uncommon, fire-resistant. +15% Fire Spell Power, +250 Max Mana. Passive: `SpellDamageSource` hits set targets on fire for 40 ticks (2 s). Uses an AzureLib 1.21.110 geo file. Shapeless: `irons_spellbooks:iron_spell_book`, 4× `#twilightforest:fiery_vial`, 3× `#c:rods/blaze`; Shaped: `#c:rods/blaze`, `twilightforest:fiery_ingot`, `minecraft:paper`. |
| Frost Essence | `twilight_spellbooks:frost_essence` | Loot: 1 guaranteed on player kill from `ice_crystal`, `stable_ice_core`, `unstable_ice_core`, `snow_guardian`. Used in `aurora_phylactery`, `tarnished_queen_crown`, and alt `irons_spellbooks:frostward_ring` recipe. |
| Ironwood Helve | `twilight_spellbooks:ironwood_helve` | Crafting component (Rare, fire-resistant). Used in `twilight_spellbooks:steeleaf_staff`. Shaped: `twilightforest:ironwood_ingot`, `irons_spellbooks:arcane_ingot`. |
| Ironwood Ring | `twilight_spellbooks:ironwood_ring` | Curio (`ring`), Rare. +5% total Armor (`add_multiplied_total`). Shaped: `twilightforest:ironwood_ingot`, `irons_spellbooks:mithril_scrap`. |
| Ironwood Rooted Spell Book | `twilight_spellbooks:ironwood_spellbook` | Curio (`spellbook`), 8 slots, Rare, fire-resistant. +5% Nature Magic Resist, +150 Max Mana. Passive: reduces all incoming damage by 15%. Shaped: `twilightforest:ironwood_ingot`, `twilightforest:tanned_leather`, `minecraft:paper`. |
| Knightmetal Brace | `twilight_spellbooks:knightmetal_brace` | Curio (`bracelet`). +3 Armor Pierce. Shaped: `twilightforest:knightmetal_ingot`, `irons_spellbooks:mithril_scrap`. |
| Knightmetal Warmage Boots | `twilight_spellbooks:knightmetal_mage_boots` | Armor (feet), 624 dur, 3 armor / 3 toughness, +125 Max Mana, +0.05 Spell Res Penetration, +5% Spell Power, -0.75 Epic Fight stamina, +12 poise. Smithing: `irons_spellbooks:netherite_mage_boots` + `twilightforest:knightmetal_ingot` (tpl `irons_spellbooks:protection_rune`). |
| Knightmetal Warmage Chestplate | `twilight_spellbooks:knightmetal_mage_chestplate` | Armor (chest), 768 dur, 8 armor / 3 toughness, +125 Max Mana, +0.05 Spell Res Penetration, +5% Spell Power, -2.25 Epic Fight stamina, +32 poise. Smithing: `irons_spellbooks:netherite_mage_chestplate` + `twilightforest:knightmetal_ingot` (tpl `irons_spellbooks:protection_rune`). |
| Knightmetal Warmage Mask | `twilight_spellbooks:knightmetal_mage_helmet` | Armor (head), `NETHERITE_BATTLEMAGE` base, 528 dur, 3 armor / 3 toughness, +125 Max Mana, +0.05 Spell Res Penetration, +5% Spell Power, -0.75 Epic Fight stamina, +12 poise. Smithing: `irons_spellbooks:netherite_mage_helmet` + `twilightforest:knightmetal_ingot` (tpl `irons_spellbooks:protection_rune`). |
| Knightmetal Warmage Leggings | `twilight_spellbooks:knightmetal_mage_leggings` | Armor (legs), 720 dur, 6 armor / 3 toughness, +125 Max Mana, +0.05 Spell Res Penetration, +5% Spell Power, -2.25 Epic Fight stamina, +24 poise. Smithing: `irons_spellbooks:netherite_mage_leggings` + `twilightforest:knightmetal_ingot` (tpl `irons_spellbooks:protection_rune`). |
| item.twilight_spellbooks.knightmetal_ring | `twilight_spellbooks:knightmetal_ring` | Curio (`ring`). Missing lang key (`item.twilight_spellbooks.knightmetal_ring`). +3 Armor Pierce. **No recipe, loot table, or trade** — unobtainable in survival. |
| Knight's Honor Codex | `twilight_spellbooks:knightmetal_spellbook` | Curio (`spellbook`), 10 slots, fire-resistant. +2 Armor Pierce, +200 Max Mana. Passive intends +20% spell damage vs armored targets, but integer cast bug zeros/reduces damage (see Problems found). Shaped: `twilightforest:knightmetal_ingot`, `twilightforest:naga_scale`, `minecraft:paper`. |
| Twilight Lich Phylactery | `twilight_spellbooks:lich_phylactery` | Uncommon, fire-resistant. Use on `twilight_spellbooks:lich_soul` once it reaches its restriction point to respawn `twilightforest:lich` — or `twilight_spellbooks:ominous_lich` if the player has Bad Omen. Shaped: `twilightforest:exanimate_essence`, `twilightforest:wrought_iron_bar`. |
| Naga Scale Mantle | `twilight_spellbooks:naga_mantle` | Curio (`body`), Rare. -15% burning time, +10% Fire Magic Resist. Passive: grants Resistance I and Speed I for 100 ticks (5 s) when taking fire or `FIRE_MAGIC` damage. Shaped: `twilightforest:naga_scale`, `irons_spellbooks:mithril_scrap`. |
| Exanimated Brazier | `twilight_spellbooks:ominous_blazer` | Curio (`necklace`), Uncommon. +5% Blood/Ender/Fire Spell Power, +0.1 Summon Damage. Passive: hits from the wearer's `IMagicSummon` entities inflict `ominous_burn` I for 60 ticks (3 s). Shaped: `twilight_spellbooks:deaths_essence`, `twilightforest:exanimate_essence`, `twilightforest:wrought_iron_bar`, `irons_spellbooks:conjurers_talisman`. |
| Regenerating Chop | `twilight_spellbooks:regenerating_chop` | Uncommon, fire-resistant. Use on `twilight_spellbooks:hydra_soul` at its restriction point to respawn `twilightforest:hydra`. Shaped: `minecraft:blaze_powder`, `irons_spellbooks:cinder_essence`, `twilightforest:hydra_chop`. |
| Snow Queen Diary | `twilight_spellbooks:snow_queen_spell_book` | Curio (`spellbook`), 12 slots, Glacial rarity, fire-resistant. +10% Ice Spell Power, +10% Holy Spell Power, +250 Max Mana. Passive (200 t cooldown, undocumented in tooltip): `ICE_MAGIC` hits apply `twilightforest:frosty` III for 100 ticks (5 s). Smithing: `irons_spellbooks:ice_spell_book` + `twilight_spellbooks:aurora_shard` (tpl `irons_spellbooks:holy_rune`). |
| Snow Silver Ingot | `twilight_spellbooks:snow_silver_ingot` | Tagged `#c:ingots`. Loot: `twilightforest:aurora_cache` and `aurora_room` (50% chance, 2–3 rolls of 4–8). Used in `aurora_phylactery`, `tarnished_queen_crown`, and 13 `#c:ingots` recipes across other mods; also an Iron's Jewelry metal. |
| Steeleaf Sheath | `twilight_spellbooks:steeleaf_sheath` | Curio (`sheath`), Rare. +10% Nature Spell Power, +5% Attack Damage, +5% Crit Damage. Passive (100 t cooldown): tooltip says 25% crit chance on `NATURE_MAGIC`, code rolls 1-in-5 (**20%**) for 1.5× damage. Shaped: `#c:ingots/mithril`, `twilightforest:steeleaf_ingot`. |
| Tarnished Mystical Crown | `twilight_spellbooks:tarnished_lich_crown` | Helmet, Uncommon, `TARNISHED` base, 528 dur, 0 armor/toughness, 1 imbuable spell slot, +250 Max Mana, +30% Mana Regen, +5% Eldritch/Fire/all Spell Power, **-75% Attack Damage** (code attribute). Smithing: `irons_spellbooks:tarnished_helmet` + `twilightforest:exanimate_essence` (tpl `twilightforest:mystic_crown`). |
| Tarnished Aurora Crown | `twilight_spellbooks:tarnished_queen_crown` | Helmet, Uncommon, `TARNISHED` base, 528 dur, 0 armor/toughness, 1 imbuable spell slot, +250 Max Mana, +30% Mana Regen, +5% Eldritch/Ice/all Spell Power, **-75% Attack Damage** (code attribute). Smithing: `irons_spellbooks:tarnished_helmet` + `twilight_spellbooks:frost_essence` (tpl `twilight_spellbooks:snow_silver_ingot`). |
| Thorn Rose Ring | `twilight_spellbooks:thorn_rose_ring` | Curio (`ring`), Verdant rarity, fire-resistant. Passive: deals 4 `twilightforest:thorns` damage to direct living attackers. Shaped: `irons_spellbooks:nature_rune`, `irons_spellbooks:mithril_scrap`, `twilightforest:thorn_rose`. |
| Yeti Wristband | `twilight_spellbooks:yeti_brace` | Curio (`bracelet`), Rare. +2 Attack Damage. Passive (100 t cooldown): melee (`player` attack) clears target `invulnerableTime` and drops an `ice_chunk` projectile (5 dmg, radius 4.5) from 7 blocks above. Shaped: `twilightforest:alpha_yeti_fur`, `irons_spellbooks:mithril_scrap`. |

## Weapons and vehicles

Staves, scepter, magic melee weapons, and mana-powered bow. Five weapons include Better Combat `weapon_attributes` JSON files (`mace`, `katana`, or `axe` parents).

| Name | ID | Stats & acquisition |
| --- | --- | --- |
| Boreal Bow | `twilight_spellbooks:boreal_bow` | Magic bow (Glacial rarity, fire-resistant, 451 dur overriding tier's 951). +10% Ice Spell Power, +50% Magic Projectile Damage, +0.1 Arrow Damage. Fires `ice_arrow` without consuming arrows. Server consumes up to 90 mana (`50 + 40` × draw) and deals `draw × icePower × 20 × arrowDamage`; client tooltip shows 50 mana and `10 × icePower × arrowDamage`. Shaped: `twilight_spellbooks:aurora_shard`, `twilightforest:ice_bow`, `irons_spellbooks:frosted_helve`, `irons_spellbooks:mithril_weave`. |
| Boreal Staff | `twilight_spellbooks:boreal_staff` | Staff (Rare, Better Combat `mace` parent). +6 Attack Damage, -2.5 speed, +10% Ice/Holy Spell Power, +25% Mana Regen, +5% Spell Power, +110 poise dmg. Smithing: `irons_spellbooks:ice_staff` + `twilight_spellbooks:aurora_shard` (tpl `irons_spellbooks:holy_rune`). |
| Knightmetal Staff | `twilight_spellbooks:knightmetal_staff` | Staff (Forbidden rarity, Better Combat `mace` parent). +9 Attack Damage, -3.0 speed, +10% Spell Power, +2 Armor Pierce, -3 stamina, +200 poise dmg / +10 stance dmg. Passive intends +20% vs unarmored, but is broken (`target.getArmorValue() == 0 && target.getArmorCoverPercentage() > 0` → multiplies by `0.2F`). Broken model parent (`"knightmetal_staff"`). Shaped: `twilightforest:dark_log`, `irons_spellbooks:arcane_ingot`, `twilightforest:knightmetal_ingot`. |
| Lich Greatsword | `twilight_spellbooks:lich_greatsword` | Magic sword (Cosmic rarity, fire-resistant, unbreakable via `isDamageable=false`). +13 Attack Damage, -2.6 speed, +5% Blood/Ender/Fire Spell Power, -3 stamina, +200 poise dmg. Pre-slotted `exanimated_fireball` 3. Loot: `ominous_lich_bag` (shared 50% base pool with `exanimated_spell_book`). Client-only `ModifySpellLevelEvent` tries to grant +1 to `AbstractExanimatedSpell`. |
| Maze Butcher | `twilight_spellbooks:maze_butcher` | Magic axe (`MagicSwordItem`, Epic, fire-resistant, unbreakable via `isDamageable=false`, Better Combat `axe` parent). +11 Attack Damage, -3.2 speed, +15% Movement Speed, -4.5 stamina, +300 poise dmg / +15 stance dmg. Pre-slotted `minotaur_lunge` 3. Deals +10 flat bonus damage when sprinting (`player`/`mob` hit). Shaped: `#c:ingots/mithril`, `twilightforest:diamond_minotaur_axe`, `twilightforest:maze_slime_ball`, `irons_spellbooks:weapon_parts`. |
| Razor Leaf | `twilight_spellbooks:steeleaf_staff` | Staff (Rare, Better Combat `katana` parent). +6 Attack Damage, -2.5 speed, +15% Nature Spell Power, +0.25 Magic Crit Damage, +5% Spell Power, +110 poise dmg / +6 stance dmg. Shaped: `twilightforest:steeleaf_ingot`, `twilight_spellbooks:ironwood_helve`. |
| Ultimate Scepter | `twilight_spellbooks:ultimate_scepter` | Staff / heavy `MagicGunItem` (Cosmic rarity, fire-resistant, Better Combat `mace` parent, `upgrade_whitelist`). +6 Attack Damage, -2.5 speed, +10% Blood, +5% Ender/Holy/all Spell Power, +0.25 Mana Steal. Client-only `ModifySpellLevelEvent` tries to grant +1 to `AbstractScepterSpell`. Uses AzureLib 1.21.110 geo and missing particle texture `twilight_spellbooks:item/ultimate_scepter`. Shaped: `twilightforest:fortification_scepter`, `twilightforest:lifedrain_scepter`, `twilightforest:zombie_scepter`, `twilightforest:twilight_scepter`, `twilightforest:exanimate_essence`, `twilight_spellbooks:deaths_essence`. |

## Abilities and progression

Registers the `Exanimated Flame` spell school (uses `FIRE_SPELL_POWER` / `FIRE_MAGIC_RESIST`, focus tag `#twilight_spellbooks:exanimated_focus` = `twilightforest:exanimate_essence`, damage type `twilight_spellbooks:exanimated_magic`), 22 spells, and 3 mob effects.

| Name | ID | Details |
| --- | --- | --- |
| Exanimated Flame | `twilight_spellbooks:exanimated` | Custom Iron's Spells school. Focus: `twilightforest:exanimate_essence` (removed from `#irons_spellbooks:lootable_focus`). Damage type `twilight_spellbooks:exanimated_magic` is tagged under `blood_magic`, `ender_magic`, and `fire_magic`. |

### Mob effects

| Name | ID | Effect |
| --- | --- | --- |
| Hydra Fire | `twilight_spellbooks:hydra_fire` | Harmful magic effect (`-5%` total Armor per level). Deals `0.5` damage every `40 >> amp` ticks using `neoforge:poison` (fallback `irons_spellbooks:poison_cloud`). Stackable via `addFireStack` (300 t). |
| Hydra Revenge | `twilight_spellbooks:hydra_revenge` | Registered as `HARMFUL` (bug/mismatch) even though full `fiery_mage_*` armor grants it continuously (200 t hidden). Reflects 25% of incoming damage back to a direct living attacker as `irons_spellbooks:fire_magic`. |
| Exanimating Burn | `twilight_spellbooks:ominous_burn` | Harmful magic effect. Halves all healing (`LivingHealEvent × 0.5`). Deals `1.0` damage every `40 >> amp` ticks using `neoforge:poison` (fallback `twilightforest:ominous_fire`). |

### Spells

| Name | ID | School / Tier / Cost / Mechanics |
| --- | --- | --- |
| Aurora Missile | `twilight_spellbooks:aurora_missile` | Ice, Epic, max 6, mana 10+2/lvl, cd 1 s, Instant. Cursor-homing projectile, 80 t freeze. Damage: `1.5×(ice+holy)` if `ice==holy`, else `0.5×(ice+holy)`. |
| Avalanche | `twilight_spellbooks:avalanche` | Ice, Common, max 6, mana 50+10/lvl, cd 45 s, Long (20 t). Drops `ice_chunk` projectiles in radius `6 + 0.5×lvl`; dmg `0.5×power`. |
| Carminite Pull | `twilight_spellbooks:carminite_pull` | Lightning, Common, max 10, mana 3+1/lvl, cd 12 s, Continuous (100 t). Pulls & stalls targets; dmg `1 + 0.25×power`. |
| Druid Bolt | `twilight_spellbooks:druid_bolt` | Nature, Common, max 10, mana 10+2/lvl, cd 1 s, Instant. Fires `extended_nature_bolt` (poisons); dmg `0.5×power`. |
| Exanimated Fireball | `twilight_spellbooks:exanimated_fireball` | Exanimated, Legendary, max 5, mana 60+15/lvl, cd 25 s, Long (40 t). `allowLooting=false`, 10% lifesteal, radius `2+int(power)`. Dmg `5+5×(2×sum)` if F==B==E, else `5+5×sum`. |
| Exanimated Ray | `twilight_spellbooks:exanimated_ray` | Exanimated, Rare, max 5, mana 25+15/lvl, cd 25 s, Instant. `allowLooting=false`, 25% lifesteal, range `4+1.5×power`, applies `ominous_burn` for `20×power` t. Dmg `3×(1.5×sum)` if F==B==E, else `3×sum`. |
| Exanimated Step | `twilight_spellbooks:exanimated_step` | Exanimated, Rare, max 3, mana 30+10/lvl, cd 12 s, Instant. `allowLooting=false`, 10% lifesteal, radius `2.5+0.5×lvl`, teleport + ignite 100 t + `ominous_burn` 100 t. Dmg `5×(0.75×sum)` if F==B==E, else `5×(0.5×sum)`. |
| Exanimated Trident | `twilight_spellbooks:exanimated_trident` | Exanimated, Epic, max 4, mana 50+10/lvl, cd 8 s, Long (35 t). `allowLooting=false`, recast `2+lvl`, throws `exanimated_trident`, dmg `5×(0.75×sum)` if F==B==E, else `5×(0.5×sum)`. Lang guide erroneously copies `exanimated_step`. |
| Fire Bette Spit | `twilight_spellbooks:fire_bettle_spit` | Fire, Common, max 10, mana 10+2/lvl, cd 1 s, Instant. Typo in ID (`bettle`) & name (`Fire Bette Spit`). Raycast range `4+1.5×power`, dmg `power`, ignites `15×power` ticks. |
| Fortifying Shields | `twilight_spellbooks:fortifying_shields` | Holy, Legendary, max 1, mana 120, cd 25 s, Long (30 t). `allowCrafting=false`, `allowLooting=false`. Grants 6 TF fortification shields. Scroll recipe: `twilightforest:fortification_scepter` + 8× `irons_spellbooks:magic_cloth`. |
| Hydra Mortar Shot | `twilight_spellbooks:hydra_mortar` | Nature, Rare, max 6, mana 50+5/lvl, cd 16 s, Long (45 t). Launches 3 `hydra_fireball` projectiles leaving `hydra_fire_field`. Dmg `5+5×(1.5×(fire+nature))` if `fire==nature`, else `5+5×(fire+nature)`. |
| Ice Bomb | `twilight_spellbooks:ice_bomb` | Ice, Uncommon, max 8, mana 30+5/lvl, cd 12 s, Long (20 t). Throws `extended_ice_bomb` leaving a small freeze area on impact. |
| Jet Eruption | `twilight_spellbooks:jet_eruption` | Fire, Common, max 6, mana 50+10/lvl, cd 45 s, Long (20 t). Spawns `jet_eruption` pillars under nearby entities in radius `6+0.5×lvl`; dmg `0.5×power`. |
| Life Sacrifice | `twilight_spellbooks:life_sacrifice` | Blood, Legendary, max 1, mana 35+15/lvl, cd 30 s, Instant. `allowCrafting=false`, `allowLooting=false`, 50% lifesteal. Kills own summon to heal `power + 50% HP` (tooltip says 100%). On other targets: dmg `power + 5% HP`. Scroll recipe: `lifedrain_scepter` + 8× `magic_cloth`. |
| Minotaur Lunge | `twilight_spellbooks:minotaur_lunge` | Nature, Common, max 5, mana 30+15/lvl, cd 15 s, Long (10 t). Forward dash; dmg `power × (1 + entitySpeed)`. |
| Mosquito Swarm | `twilight_spellbooks:mosquito_swarm` | Blood, Uncommon, max 10, mana 40+10/lvl, cd 20 s, Long (30 t). Spawns `mosquito_swarm` homing entity; AoE dmg `power/3`, 25% lifesteal. |
| Summon Carminite Golem | `twilight_spellbooks:summon_carminite_golem` | Lightning, Rare, max 4, mana 75+10/lvl, cd 80 s, Long (30 t). Recast 2; summons `lvl` `summoned_carminite_golem` entities. |
| Summon Death Library | `twilight_spellbooks:summon_death_library` | Ender, Uncommon, max 4, mana 50+10/lvl, cd 150 s, Long (30 t). Recast 2; summons `summoned_death_tome` entities. |
| Summon Loyal Zombie | `twilight_spellbooks:summon_loyal_zombie` | Blood, Legendary, max 1, mana 19+1/lvl, cd 10 s, Long (10 t). `allowCrafting=false`, `allowLooting=false`, recast 5; summons `lvl` `advanced_loyal_zombie`. Scroll recipe: `zombie_scepter` + 8× `magic_cloth`. |
| Summon Minotaur Herd | `twilight_spellbooks:summon_minotaurs` | Nature, Rare, max 5, mana 75+10/lvl, cd 80 s, Long (30 t). Recast 2; summons `summoned_minotaur` entities. |
| Summon Winter Wolves | `twilight_spellbooks:summon_winter_wolves` | Ice, Rare, max 5, mana 75+10/lvl, cd 80 s, Long (30 t). Recast 2; summons `summoned_winter_wolf` entities. |
| Twilight Bolt | `twilight_spellbooks:twilight_bolt` | Ender, Legendary, max 1, mana 30+5/lvl, cd 0 s, Instant. `allowCrafting=false`, `allowLooting=false`. Fires `twilight_bolt` (dmg `power`). Scroll recipe: `twilight_scepter` + 8× `magic_cloth`. |

## Resources, machines and logistics

Adds seven [Iron's Jewelry](irons-jewelry.md) material definitions (`irons_jewelry:material`). Also adds a shapeless recipe producing `5× twilightforest:exanimate_essence` from 1× `cinder_essence`, 4× `arcane_essence`, and 4× `exanimate_essence`, plus an alternative shaped recipe for `irons_spellbooks:frostward_ring` (`frost_essence` + `mithril_scrap`).

| Name | ID | Quality, ingredient & bonuses |
| --- | --- | --- |
| Carminite | `twilight_spellbooks:carminite` | Gem (`#irons_jewelry:material/gem`), quality `1.5`, ingredient `twilightforest:carminite`. +5% Movement Speed, Speed/Slowness effects, lightning bolt damage action (1+1×scalar). |
| Fiery | `twilight_spellbooks:fiery` | Metal (`#irons_jewelry:material/metal`), quality `2.5`, ingredient `twilightforest:fiery_ingot`. +5% Attack Damage, Fire Resistance / `rend`, ignite action (80 t). |
| Ironwood | `twilight_spellbooks:ironwood` | Metal (`#irons_jewelry:material/metal`), quality `0.75`, ingredient `twilightforest:ironwood_ingot`. +1 Armor. |
| Knightmetal | `twilight_spellbooks:knightmetal` | Metal (`#irons_jewelry:material/metal`), quality `2.0`, ingredient `twilightforest:knightmetal_ingot`. +1 `irons_lib:armor_pierce`, self Resistance (80 t), negative `rend`. |
| Naga Scale | `twilight_spellbooks:naga_scale` | Metal (`#irons_jewelry:material/metal`), quality `1.5`, ingredient `twilightforest:naga_scale`. -5% burning time, self Fire Resistance (80 t), negative Poison. |
| Snow Silver | `twilight_spellbooks:snow_silver` | Metal (`#irons_jewelry:material/metal`), quality `2.5`, ingredient `twilight_spellbooks:snow_silver_ingot`. +5% Attack Damage, apply freeze (80 t), positive `irons_spellbooks:frostbite` (data quirk), negative `chilled`. |
| Steeleaf | `twilight_spellbooks:steeleaf` | Metal (`#irons_jewelry:material/metal`), quality `1.5`, ingredient `twilightforest:steeleaf_ingot`. +5% `irons_lib:crit_damage`, self Strength (80 t), negative `slowed`. |

## In this pack

- Installed at `pack/mods/spellbooks-of-twilight-irons-spells-x-the-twilight.pw.toml` with `side = "both"` and no pack overrides under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/`.
- Generated `twilight_spellbooks-common.toml` is only the unmodified NeoForge MDK template (`logDirtBlock`, `magicNumber`, `magicNumberIntroduction`, `items`).
- `twilight_spellbooks:snow_silver_ingot` participates in `#c:ingots`, pulling it into 13 external recipes (e.g. Advanced AE / ExtendedAE upgrades, Hephaestus ingot cast, Industrial Foregoing, Iron's Spellbooks arcane ingot, Neo Vitae) plus 2 mod recipes.
- Grants players extra [Curios](curios.md) slots: `body` and `bracelet` (`data/twilight_spellbooks/curios/entities/slots.json`).
- Adds `twilightforest:snowy_forest` to `#irons_spellbooks:has_structure/ice_spider_den` and `snowy_forest` + `glacier` to `#irons_spellbooks:ice_spider_patrols`.

### Problems found

- **`twilight_spellbooks:carminite_spell_book` is unobtainable**: `data/twilight_spellbooks/loot_modifiers/entities/carminite_golem_modifier.json` is omitted from `data/neoforge/loot_modifiers/global_loot_modifiers.json`, so Carminite Golems never roll `additional_carminite_golem_loot.json.json` (which also carries a double `.json` extension).
- **`twilight_spellbooks:knightmetal_ring` is unobtainable and untranslated**: registered with +3 Armor Pierce and tagged in `#curios:ring`, but has no recipe, loot table, trade, or `en_us.json` entry.
- **`twilight_spellbooks:knightmetal_spellbook` breaks spell damage vs armored targets**: `ServerEvents.livingIncomingDamage` casts `(int)(0.2F * target.getArmorCoverPercentage())`, which truncates to `0` for any worn armor (zeroing damage) and multiplies by `0.2F` when cover is `0` instead of adding +20%.
- **`twilight_spellbooks:knightmetal_staff` reduces instead of boosting damage**: `KnightmetalStaff.increaseDamage` checks `target.getArmorValue() == 0 && target.getArmorCoverPercentage() > 0.0F` and multiplies by `0.2F` (80% reduction) instead of `1.2F`.
- **Client-only `+1` spell level events**: `LichGreatswordItem.SpellEvents` and `UltimateScepterItem.SpellEvents` use `@EventBusSubscriber({Dist.CLIENT})`, so their `ModifySpellLevelEvent` bonuses do not run on a dedicated server.
- **Inverted `min`/`max` counts in boss loot tables**: `additional_hydra_loot.json`, `additional_snow_queen_loot.json`, and `additional_ur_ghast_loot.json` set `min > max` on essence/rod/frozen_bone/lightning_bottle uniform counts (e.g. `min: 32.0, max: 16.0`).
- **Missing/broken client assets**: `models/item/knightmetal_staff.json` has self-referential `"parent": "knightmetal_staff"`; `models/item/ultimate_scepter.json` references nonexistent particle texture `twilight_spellbooks:item/ultimate_scepter` (actual file is `textures/item/staffs/ultimate_scepter.png`); `geo/item/fiery_spell_book.geo.json` and `geo/item/staffs/ultimate_scepter.geo.json` use format version `1.21.110` (newer than supported; the other 4 geo files are `1.12.0`).
- **Tooltip/code mismatches**: `life_sacrifice` tooltip says 100% of summon HP healed, code heals `spellPower + 50% HP`; `steeleaf_sheath` tooltip says 25% crit chance, code rolls 1-in-5 (20%); `boreal_bow` tooltip shows 50 mana and `10 × icePower × arrowDamage`, while server deducts up to 90 mana and deals `20 × icePower × arrowDamage` (`getManaOnUse` / `getSpiritPowerScale` check `instanceof ServerLevel`); `exanimated_trident` lang guide copy-pastes `exanimated_step`; `fire_bettle_spit` has a typo in ID and display name; `hydra_revenge` is registered as `HARMFUL` despite being a full-set buff; `ominous_burn` and `hydra_fire` both deal `neoforge:poison` because `POISON_DAMAGE` is always present before their fallback.
- **Null-safety risk on boss death**: `ServerEvents.onLivingDeathEvent` dereferences `getRestrictionPoint().pos()` before checking for null when a non-spawn-egg Twilight Forest boss dies.
- **Metadata and config left at MDK template**: `META-INF/neoforge.mods.toml` says `Example mod description.` and omits required dependencies (`irons_spellbooks`, `twilightforest`, `aces_spell_utils`, `curios`, `geckolib`, `azurelib`, `irons_jewelry`), and `twilight_spellbooks-common.toml` is the NeoForge MDK example config. `data/twilight_spellbooks/neoforge/biome_modifier/` is empty, and `twilight_generic_loot_modifier.json` lists `twilightforest:aurora_room` twice.
- **Minor data quirk**: `snow_silver.json` sets `irons_spellbooks:frostbite` as `positive_effect`.

## Technical behaviour

- **Loader metadata**: `modId = "twilight_spellbooks"`, `version = "0.0.4"`, license `All Rights Reserved`, no mixins, no access transformer, no bundled jar-in-jar dependencies.
- **Networking**: `PayloadHandler` registers optional clientbound channel `twilight_spellbooks` (`1.0.0`) with three particle packets (`CarminiteTrapPullParticlePacket`, `ExanimatedExplosionParticlePacket`, `ExanimatedStepParticlePacket`).
- **Loot modifiers**: `twilight_spellbooks:add_to_table` (`AddItemModifier`) appends a referenced loot table directly via `getRandomItemsRaw`. 13 modifiers are active in `global_loot_modifiers.json` (8 chest modifiers appending Iron's Spells loot and `snow_silver_ingot` to Twilight Forest structures; 5 entity modifiers for ice mobs, Lich, Hydra, Ur-Ghast, and Snow Queen).
- **Rendering**: Armors and crowns use GeckoLib (`GenericCustomArmorRenderer` / `EmissiveGenericCustomArmorRenderer`); `fiery_spell_book` and `ultimate_scepter` use AzureLib (`AzItemRendererRegistry`).

## Integrations

- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md): spell school, 22 spells, 6 spellbooks, 3 armors + 2 crowns, staves, damage type tags, loot injection, and `ice_spider_den` / `ice_spider_patrols` biome tags.
- [The Twilight Forest](the-twilight-forest.md): boss-soul resurrection hooks, Transformation Powder entry (`necromancer` → `advanced_druid`), `lich_deflects_phase_2` tag (`twilight_bolt`), and loot/crafting materials.
- [Ace's Spell Utils](aces-spell-utils.md): base classes for curios, passive spellbooks, loot bag, `MagicGunItem` (`ultimate_scepter`), `ImbuableExtendedGeoArmorItem`, rarities, and attributes.
- [Curios](curios.md): registers player `body` and `bracelet` slots and tags items into `body`, `bracelet`, `necklace`, `ring`, `sheath`, and `spellbook`.
- [Iron's Jewelry](irons-jewelry.md): 7 material entries (`carminite`, `fiery`, `ironwood`, `knightmetal`, `naga_scale`, `snow_silver`, `steeleaf`).
- [Iron's Lib](irons-lib.md): `armor_pierce`, `crit_damage`, and `arrow_damage` attributes.
- **JEI**: `ModJeiPlugin` registers item info pages for `lich_phylactery`, `aurora_phylactery`, `carminite_heart`, `regenerating_chop`, `frost_essence`, and `aurora_shard`.
- **Better Combat**: 5 `weapon_attributes` JSONs (`boreal_staff`, `knightmetal_staff`, `maze_butcher`, `steeleaf_staff`, `ultimate_scepter`).
- **Epic Fight**: runtime poise/stamina attributes appear in the TSV from [Epic Fight](epic-fight-mod.md) / [Epic Fight Poise](epic-fight-bks-poise-stance.md).

## Needs a runtime test

- Confirm exact rendering of `fiery_spell_book`, `ultimate_scepter` (AzureLib 1.21.110 geo + missing particle texture), and `knightmetal_staff` (self-referential parent) in-client.
- Verify `knightmetal_spellbook` and `knightmetal_staff` damage math against armored/unarmored targets in-game.
- Verify whether `ominous_lich`'s `LichGreatswordItem` / `UltimateScepterItem` `+1` spell level bonus applies server-side (source indicates client-only).
- Confirm `ominous_lich` Phase 3 transition behaviour at ≤25% HP and boss-soul respawn coordinates when killed by commands or outside structure bounds.
- Check actual rolled counts from `additional_hydra_loot.json`, `additional_snow_queen_loot.json`, and `additional_ur_ghast_loot.json` given inverted `min > max`.

## Evidence

- Pack entry: `pack/mods/spellbooks-of-twilight-irons-spells-x-the-twilight.pw.toml` (`twilight_spellbooks-0.0.4.jar`, `side = "both"`, `sha1:2694de983c609a661228dbbcf41e357082acfe11`, CurseForge project `1683668` / file `9014615`).
- Jar metadata & assets inspected directly from `.cache/mod-files/2694de983c609a661228dbbcf41e357082acfe11` (`META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `assets/twilight_spellbooks/models/item/*.json`, `assets/twilight_spellbooks/geo/**/*.json`, all `data/` JSON files, and `assets/twilight_spellbooks/lang/en_us.json` via `.cache/mod-reference/kit/lang/spellbooks-of-twilight-irons-spells-x-the-twilight.json`).
- Decompiled source inspected under `.cache/mod-reference/src/spellbooks-of-twilight-irons-spells-x-the-twilight/main/` (init, events, effects, entities, items, spells, loot modifier, JEI plugin, network payloads, armor models).
- Pack & runtime checks: `rg -l 'twilight_spellbooks' pack/kubejs pack/global_packs pack/config` (no hits), `.cache/mod-reference/server-config/twilight_spellbooks-common.toml`, `docs/mods/known-client-asset-issues.md`, `docs/mods/reference/data/spellbooks-of-twilight-irons-spells-x-the-twilight.tsv`, and `python3 scripts/mod_reference.py show` for `carminite_spell_book`, `knightmetal_ring`, and `snow_silver_ingot`.
