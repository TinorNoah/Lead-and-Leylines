+++
path = "mods/ars-elemental.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "pack-override", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Elemental

An Ars Nouveau addon (bundling `sauce` 0.0.78.121) centered on the four elemental schools (Fire, Water, Air, Earth) plus Anima/Necromancy. It adds five Overworld biomes, Flashing Archwood trees, one structure, 40 glyphs, 8 rituals, 48 upgradeable elemental armor pieces, 9 spell foci, 7 bangles, 4 companions/familiars, 4 rogue mage enemies, 9 alternate summons, elemental turrets/relays/elevators, advanced spell prisms with lenses, a Soul Brazier, and a Hexlicht disenchanting altar.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Rogue Air Mage | `ars_elemental:air_mage` | Hostile monster; 150 HP, 1 melee damage, 0.25 speed, 48 follow range. Spawns in `flashing_forest` and `vexing_caves` (weight 4, 1–3). Wears medium Air armor, fights rival-school mages and monsters, and attacks players unless wearing an Air focus (`magesAggro = true`). Drops no loot (`shouldDropLoot() == false`), 15 XP. |
| Rogue Earth Mage | `ars_elemental:earth_mage` | Hostile monster; 150 HP, 1 melee damage, 0.25 speed, 48 follow range. Spawns in `flourishing_forest` and `vexing_caves` (weight 4, 1–3). Wears medium Earth armor, neutral to players wearing an Earth focus. Drops no loot, 15 XP. |
| Rogue Fire Mage | `ars_elemental:fire_mage` | Hostile monster; 150 HP, 1 melee damage, 0.25 speed, 48 follow range. Spawns in `blazing_forest` and `vexing_caves` (weight 4, 1–3). Wears medium Fire armor, neutral to players wearing a Fire focus. Drops no loot, 15 XP. |
| Flarecannon | `ars_elemental:firenando_entity` | Construct/sentry creature; 80 HP, 20 armor, immune to fire, cactus, and berry bushes. Obtained only by crafting/placing `ars_elemental:firenando_charm` (no natural spawn). Patrols its Dominion Wand home and fires homing Ignite + Sensitive + Conflagrate + Amplify + Knockback spells (range 55). Regenerates 1 HP/s when active; if defeated by non-owner, deactivates at 0.1 HP and regens 1 HP every 5s until full (reactivate with Blaze Powder or Magma Cream). If killed by owner (`flarecannon_owner_kill = true`), drops its charm. Recolorable with Magma Block or Soul Sand. Has a 0.1% trophy entry (`data/ars_elemental/trophies/flarecannon.json`). |
| Flashing Weald Walker | `ars_elemental:flashing_weald_walker` | Creature; 60 HP, 10.5 damage. Spawns in `flashing_forest` (weight 10, 1–3) or via Ars Nouveau Ritual of Awakening on a Flashing Archwood tree (50+ log/leaf blocks). Casts Launch followed by Wind Shear. |
| Flashjack | `ars_elemental:flashjack_entity` | Flying creature (parrot-based); 36 HP, 6 damage, immune to spell projectiles. Spawns across 33 biomes (`#ars_elemental:flashjack_spawn`, weight 7, 1–2; also weight 35 in `flashing_forest`). Wild: feed `ars_elemental:flashpine_pod` to start a 60-tick helix ritual, yielding 1–2 `ars_elemental:flashjack_shards` and a `flash_lightning` bolt before despawning. Tamed: patrols home, hijacks linked rotating/elemental turrets within 30 blocks, excludes mobs via Dominion Wand, recolorable with yellow/red/blue dye (`flashjack`/`flapjack`/`bluejay`), drops its charm on death or Dispel. |
| Siren | `ars_elemental:siren_entity` | Water creature; 10 HP. Spawns in 10 biomes (`#ars_elemental:siren_spawn`, weight 3, 1–3). Wild: feed `minecraft:sea_pickle` to make it jump and drop 1–2 `ars_elemental:siren_shards` before despawning. Tamed: channels a nearby `ars_elemental:mermaid_rock` (Siren Shrine) to generate fishing loot; recolorable with kelp/corals (or rainbow if named `jeb_`). Drops charm on death/Dispel. Has a 0.1% trophy entry (`data/ars_elemental/trophies/siren.json`). |
| Rogue Water Mage | `ars_elemental:water_mage` | Hostile monster; 150 HP, 1 melee damage, 0.25 speed, 48 follow range. Spawns in `cascading_forest` and `vexing_caves` (weight 4, 1–3). Wears medium Water armor, self-casts Mana Shield when below 80% HP, neutral to players wearing a Water focus. Drops no loot, 15 XP. |
| Hexlicht | `ars_elemental:wraith_entity` | Flying monster; 20 HP. Spawns in `vexing_caves` and `minecraft:soul_sand_valley` (`#ars_elemental:wraith_spawn`, weight 5, 1–1; dark-spawn rules). Wild: dispel at `< 25%` max HP (`< 5` HP) to drop 1 `ars_elemental:wraith_shards`. Tamed: channels a `ars_elemental:wraith_altar` (Hexlicht Altar) to disenchant items; recolorable with dyes (red, green, blue, purple). Drops charm on Dispel. |

Note: Wild `ars_elemental:flashjack_entity` in `flashing_forest` uses the biome JSON spawn (weight 35) in addition to the `#ars_elemental:flashjack_spawn` biome modifier (weight 7).

## Dimensions, biomes and structures

TerraBlender registers an Overworld region (`ars_elemental:overworld`, weight `extra_biomes = 1`) carrying Ars Nouveau's `archwood_forest` plus the five biomes below. Surface rules apply Grass over Dirt in `flourishing_forest` and `vexing_caves`.

| Name | ID | Notes |
|---|---|---|
| Blazing Archwood Forest | `ars_elemental:blazing_forest` | Overworld; temp 0.9, downfall 0.1, no rain. Fiery archwood forest with volcanic mounds. Spawns `ars_nouveau:blazing_weald_walker` (weight 10, 1–3) and `ars_elemental:fire_mage` (weight 4, 1–3), plus starbuncle/drygmy/whirlisprig (weight 2). |
| Cascading Archwood Forest | `ars_elemental:cascading_forest` | Overworld; temp 0.7, downfall 0.8, rain. Watery archwood forest with waterfalls/rivers. Spawns `ars_nouveau:cascading_weald_walker` (weight 10, 1–3) and `ars_elemental:water_mage` (weight 4, 1–3), plus Ars critters. |
| Flashing Archwood Forest | `ars_elemental:flashing_forest` | Overworld; temp 0.4, downfall 0.8, rain. Golden glowing archwood forest. Spawns `ars_elemental:flashing_weald_walker` (10), `ars_elemental:flashjack_entity` (35), `ars_elemental:air_mage` (4), and `minecraft:breeze` (5, 1–1; spawn-blocked below Y 45, in dark spots, or over air). `ServerLevelMixin` strikes `flash_lightning` during rain (1/2000 chunk tick, `always_thunder = true`). |
| Flourishing Archwood Forest | `ars_elemental:flourishing_forest` | Overworld; temp 0.7, downfall 0.6, rain. Earthy archwood forest with blossoms and lush caves. Spawns `ars_nouveau:flourishing_weald_walker` (10) and `ars_elemental:earth_mage` (4), plus Ars critters. |
| Vexing Caves | `ars_elemental:vexing_caves` | Overworld underground (depth 0.1–0.8); temp 0.5, downfall 0.5. Source-rich cave biome with `source_vines`. Spawns `ars_nouveau:vexing_weald_walker` (10), wilden hunter/stalker/guardian (100/100/80), and all four rogue mages (4 each). |
| Starbuncle Shrine | `ars_elemental:starbuncle_shrine` | Jigsaw surface structure (`surface_structures`, size 2, max distance 80, spawns 1–3 `ars_nouveau:starbuncle` weight 5) across 70 biomes (`#ars_elemental:has_structure/starbuncle_shrine`). Jar spacing/separation is `100/50`; doubled in this pack to `200/100`. |

## Companions, mounts and golems

Perform Ars Nouveau's Ritual of Binding near a wild or tamed creature to obtain its bound script item (see Items and gear) and register the familiar.

| Name | ID | Notes |
|---|---|---|
| Bound Script: Flarecannon | `ars_elemental:firenando_familiar` | Familiar; 100 HP. Adds +2 damage to Fire spells. Reduces spell cost by **50%** (`* 0.5` in code; lang tooltip incorrectly says 20%) when the first glyph is a projectile (`arc_projectile`, `homing_projectile`, `projectile`, `propagator_homing`, `propagator_arc`). Feed Magma Cream for Fire Resistance (60s). Recolor with Magma Block / Soul Sand. |
| Bound Script: Flashjack | `ars_elemental:flashjack_familiar` | Flying familiar; 100 HP. Adds +2 damage to Air spells. Reduces spell cost by **50%** (`* 0.5` in code; lang tooltip incorrectly says 20%) when the first glyph is a movement glyph (`leap`, `launch`, `pull`, `knockback`, `blink`, `glide`). Feed `flashpine_pod` for Speed I + Night Vision (300s). Recolor with dye. |
| Bound Script: Siren | `ars_elemental:siren_familiar` | Flying/aquatic familiar; 100 HP, cannot drown. Adds +2 damage to Water spells. While in water, grants owner and self Dolphin's Grace II (30s, refreshed every 3s). Recolor with kelp/corals (or `jeb_`). |
| Bound Script: Wraith | `ars_elemental:wraith_familiar` | Flying familiar; 100 HP. Adds +2 damage to Anima/Necromancy spells. Give a Totem of Undying to arm it: on player lethal damage it cancels death, sets HP to 1, clears effects, grants Regeneration II (45s), Absorption II (5s), Fire Resistance (40s), and consumes the totem flag. Recolor with dye. |
| Summoned Bee | `ars_elemental:summon_bee` | Summoned creature; 10 HP, 2 damage. Summoned in groups of 3 by `glyph_summon_bee` (Split adds more). |
| Summoned Slime | `ars_elemental:summon_slime` | Summoned creature; 20 HP, 2 damage. Summoned in groups of 3 by `glyph_summon_slime` (Split adds more). |
| Summoned Camel | `ars_elemental:summon_camel` | Summoned mount; 53 HP. Replaces Ars Nouveau's Summon Steed horse when wearing an Earth focus (not mentioned in advancements or guide text). |
| Summoned Dolphin | `ars_elemental:summon_dolphin` | Summoned mount; 10 HP, 3 damage, 1.5 move speed. Replaces Summon Steed when wearing a Water focus. |
| Summoned Strider | `ars_elemental:summon_strider` | Summoned mount; 20 HP, 0.2 move speed. Replaces Summon Steed when wearing a Fire focus. |
| Summoned Skeletal Steed | `ars_elemental:summon_skelehorse` | Summoned undead mount; 53 HP. Replaces Summon Steed when wearing the Necrotic focus; walks and breathes underwater. |
| Summoned Direwolf | `ars_elemental:summon_direwolf` | Undead summon; 20 HP, 6 damage. Automatically re-raised when a player's `SummonWolf` dies while wearing `necrotic_focus` (inherits stats, casts homing spells, heals owner on kill). |
| Summoned Vhex | `ars_elemental:summon_vhex` | Undead summon; 20 HP, 8 damage. Automatically re-raised when a player's `EntityAllyVex` dies while wearing `necrotic_focus`. |
| Summoned Revenant | `ars_elemental:summon_wskeleton` | Undead summon; 20 HP, 2 damage. Automatically re-raised when a player's `SummonSkeleton` dies while wearing `necrotic_focus`. |

## Items and gear

### Elemental armor (48 pieces)

Every piece is crafted with `sauce:armor_upgrade` (7000 Source; 1 `mark_of_mastery` + 1 Netherite Ingot + 2 matching school essences) over a **tier-2-ready** Ars Nouveau base piece (`arcanist_*` -> medium, `sorcerer_*` -> light, `battlemage_*` -> heavy; `ElementalArmorRecipe` checks `perkHolder.getTier() == 2`, preserving components/enchants/threads and repairing durability). Per piece (configurable): `+100` max mana, `+4` mana regen, `+15%` matching-school mana discount, and resistance trade-offs. Two+ pieces trigger the weight bonus (light: spell crit chance; medium: mana discount + mana gain at 4; heavy: mana gain + heal on overflow at 4); four same-element pieces trigger the school bonus (Air: reduced fall damage; Water: air refill; Earth: underground food; Fire: extinguish fire). All three weights share medium armor textures/models in this version.

Perk slots (all 4 armor tiers): **Medium** `1/2/3` on all pieces; **Light** `1/2/3` hat/boots, `2/2/3` chest/legs; **Heavy** `1/2/2` hat/boots, `1/2/3` chest/legs.

| Set (weight) | IDs | Per-piece armor / toughness / KB / resistances (H/C/L/B) |
|---|---|---|
| Air medium (Aethermancer) | `ars_elemental:air_{hat,robes,leggings,boots}` | 3/8/6/3 armor, +2 toughness, +0.025 KB, -12.5 Earth resist; durability 385/560/525/455 |
| Air light (Olympian) | `ars_elemental:air_{hood,tunic,pants,shoes}` | 2/6/5/2 armor, +1 toughness, +12.5 Air / -25 Earth resist; durability 330/480/450/390 |
| Air heavy (Thunderguard) | `ars_elemental:air_{helmet,chestplate,leggings_heavy,boots_heavy}` | 4/10/7/4 armor, +4 toughness, +0.05 KB, +25 Water resist; durability 550/800/750/650 |
| Water medium (Aquamancer) | `ars_elemental:aqua_{hat,robes,leggings,boots}` | 3/8/6/3 armor, +2 toughness, +0.025 KB, -12.5 Air resist; durability 385/560/525/455 |
| Water light (Nereid) | `ars_elemental:aqua_{hood,tunic,pants,shoes}` | 2/6/5/2 armor, +1 toughness, +12.5 Water / -25 Air resist; durability 330/480/450/390 |
| Water heavy (Winterguard) | `ars_elemental:aqua_{helmet,chestplate,leggings_heavy,boots_heavy}` | 4/10/7/4 armor, +4 toughness, +0.05 KB, +25 Fire resist; durability 550/800/750/650 |
| Earth medium (Geomancer) | `ars_elemental:earth_{hat,robes,leggings,boots}` | 3/8/6/3 armor, +2 toughness, +0.05 KB, -12.5 Fire resist; durability 385/560/525/455 |
| Earth light (Nymph/Dryad) | `ars_elemental:earth_{hood,tunic,pants,shoes}` | 2/6/5/2 armor, +1 toughness, +12.5 Earth / -25 Fire resist; durability 330/480/450/390 |
| Earth heavy (Wealdguard) | `ars_elemental:earth_{helmet,chestplate,leggings_heavy,boots_heavy}` | 4/10/7/4 armor, +4 toughness, +0.1 KB, +25 Air resist; durability 550/800/750/650 |
| Fire medium (Pyromancer) | `ars_elemental:fire_{hat,robes,leggings,boots}` | 3/8/6/3 armor, +2 toughness, +0.025 KB, -12.5 Water resist; durability 385/560/525/455 |
| Fire light (Pyromaniac) | `ars_elemental:fire_{hood,tunic,pants,shoes}` | 2/6/5/2 armor, +1 toughness, +12.5 Fire / -25 Water resist; durability 330/480/450/390 |
| Fire heavy (Netherguard) | `ars_elemental:fire_{helmet,chestplate,leggings_heavy,boots_heavy}` | 4/10/7/4 armor, +4 toughness, +0.05 KB, +25 Earth resist; durability 550/800/750/650 |

### Foci, bangles, charms, tools, threads, and misc items

| Name | ID | Notes |
|---|---|---|
| Lesser Focus of Air | `ars_elemental:lesser_air_focus` | Curio (`an_focus`). +1 Air amp, -1 other elemental amp, 15% Air mana discount. Imbuement (5000 Source): amethyst_shard + [air_essence, air_essence, air_essence, gold_ingot, gold_ingot, gold_ingot] |
| Lesser Focus of Earth | `ars_elemental:lesser_earth_focus` | Curio (`an_focus`). +1 Earth amp, -1 other elemental amp, 15% Earth mana discount. Imbuement (5000 Source): amethyst_shard + [earth_essence, earth_essence, earth_essence, gold_ingot, gold_ingot, gold_ingot] |
| Lesser Focus of Fire | `ars_elemental:lesser_fire_focus` | Curio (`an_focus`). +1 Fire amp, -1 other elemental amp, 15% Fire mana discount. Imbuement (5000 Source): amethyst_shard + [fire_essence, fire_essence, fire_essence, gold_ingot, gold_ingot, gold_ingot] |
| Lesser Focus of Water | `ars_elemental:lesser_water_focus` | Curio (`an_focus`). +1 Water amp, -1 other elemental amp, 15% Water mana discount. Imbuement (5000 Source): amethyst_shard + [water_essence, water_essence, water_essence, gold_ingot, gold_ingot, gold_ingot] |
| Focus of Air | `ars_elemental:air_focus` | Curio (`an_focus`). +2 Air amp, 25% Air discount, no malus; Mana Regen I above Y 200 or when Shocked; empowers Launch (Levitation), Cut (beheading), Summon Wolf (Shocked II). Apparatus (5000 Source): lesser_air_focus + [mark_of_mastery] |
| Focus of Earth | `ars_elemental:earth_focus` | Curio (`an_focus`). +2 Earth amp, 25% Earth discount; Mana Regen I below Y 0, 1.5× healing, knockback resistance; empowers Grow (undead damage + spore blossom), Gravity+Sensitive (gravity well), Summon Steed (camel), Summon Wolf (Poison). Apparatus (5000 Source): lesser_earth_focus + [mark_of_mastery] |
| Focus of Fire | `ars_elemental:fire_focus` | Curio (`an_focus`). +2 Fire amp, 25% Fire discount; Spell Damage II while on fire/lava; empowers Ignite (Magic Burn), Ignite+Evaporate (sublimate ice), Summon Steed (strider), Summon Wolf (burn 5s); bypasses mob fire immunity with fire damage. Apparatus (5000 Source): lesser_fire_focus + [mark_of_mastery] |
| Focus of Water | `ars_elemental:water_focus` | Curio (`an_focus`). +2 Water amp, 25% Water discount; Mana Regen I when wet, Mana Regen II + Dolphin's Grace swimming; empowers Freeze (buildup/Frozen + ice), Summon Steed (dolphin), Summon Wolf (Freezing II); converts drowning vs water mobs to magic. Apparatus (5000 Source): lesser_water_focus + [mark_of_mastery] |
| Focus of Necromancy | `ars_elemental:necrotic_focus` | Curio (`an_focus`). Grants Anima glyphs +2 Extend Time, Heal +2 Amplify, higher Charm chance on undead; Summon Steed -> Skeletal Steed; summons re-raise once as undead (`summon_direwolf`, `summon_vhex`, `summon_wskeleton`). Apparatus: summon_focus + [wither_rose, wither_rose, wither_skeleton_skull, #sauce:anima_essence] |
| Enchanter's Bangle | `ars_elemental:base_bangle` | Curio (`bracelet`, 2 slots). Unstable spell damage boost. Apparatus: ring_of_potential + [#c:storage_blocks/source, gold_block, gold_block, end_crystal] |
| Air Bangle | `ars_elemental:air_bangle` | Curio (`bracelet`). Boosts Air spell damage; passive speed + attack knockback. Apparatus: base_bangle + [air_essence, air_essence, piston, air_essence] |
| Earth Bangle | `ars_elemental:earth_bangle` | Curio (`bracelet`). Boosts Earth spell damage; inflicts Snare (3s) on hit, immune to cactus/sweet berry/source berry damage, knockback resist. Apparatus: base_bangle + [earth_essence, earth_essence, cobweb, earth_essence] |
| Fire Bangle | `ars_elemental:fire_bangle` | Curio (`bracelet`). Boosts Fire spell damage; sets hit targets on fire (5s), speed boost in hot biomes. Apparatus: base_bangle + [fire_essence, fire_essence, fire_charge, fire_essence] |
| Water Bangle | `ars_elemental:water_bangle` | Curio (`bracelet`). Boosts Water spell damage; adds 100 freeze ticks on hit, speed boost in water/rain. Apparatus: base_bangle + [water_essence, water_essence, powder_snow_bucket, water_essence] |
| Anima Bangle | `ars_elemental:anima_bangle` | Curio (`bracelet`). Boosts Anima spell damage; 50% Wither (3s) or heal target+self 1 HP on hit; small max HP boost. Apparatus: base_bangle + [#sauce:anima_essence, #sauce:anima_essence, ghast_tear, wither_rose] |
| Summoner's Bangle | `ars_elemental:summon_bangle` | Curio (`bracelet`). Boosts Summon damage; directs owned summons within 30×20×30 to attack hit target with Speed II (4s). Apparatus: base_bangle + [conjuration_essence, conjuration_essence, bone, wilden_horn] |
| Trinkets Pouch | `ars_elemental:curio_bag` | Curio (`bundle`). 27-slot container (`DataComponents.CONTAINER`), opened with keybind `key.ars_elemental.open_pouch`. Shaped (chest, magebloom_fiber) |
| Spellcaster Bag | `ars_elemental:caster_bag` | Curio (`bundle`). 54-slot dyeable upgrade to Trinkets Pouch. Apparatus: curio_bag + [manipulation_essence, manipulation_essence, blaze_powder, blaze_powder, gold_block, gold_block] |
| Enchanter's Horn | `ars_elemental:spell_horn` | Caster tool inscribed via Scribing Table (`set_horn_sound`, dyeable). Casts methodless spells around player; charging increases radius and grants Spell Damage (`maxUse * 4` ticks) at full charge. Apparatus: wilden_horn + [air_essence, gold_ingot, gold_ingot, gold_ingot, #c:gems/source, #c:gems/source, #c:gems/source, #c:gems/source] |
| Mark of Mastery | `ars_elemental:mark_of_mastery` | Core progression ingredient (yields 5 per craft; used in 298 recipes incl. Ars Elemancy). Imbuement (10000 Source): wilden_tribute + [earth_essence, fire_essence, water_essence, air_essence, abjuration_essence, conjuration_essence, manipulation_essence, anima_essence] -> 5 |
| Thread of Shocking | `ars_elemental:thread_shock` | Armor perk thread. On damaging spell hit: Shocked (5s, lvl = tier) below tier 3; Static Charged II (5s) at tier 3. Apparatus: blank_thread + [air_essence, air_essence, lightning_rod, flashpine_pod] |
| Thread of Spores | `ars_elemental:thread_spore` | Armor perk thread. On damaging spell hit: Poison (or Hunger on undead) for `tier*5`s, amplifier `tier-1`. Apparatus: blank_thread + [earth_essence, earth_essence, spore_blossom, spider_eye] |
| Thread of Summoning | `ars_elemental:thread_summon` | Armor perk thread. Adds `tier - 1` `SUMMON_POWER` attribute (damage bonus). **Bug:** Summon Sickness reduction uses integer division `count / 10`, doing nothing below 10 total tiers (see Problems found). Apparatus: blank_thread + [conjuration_essence, conjuration_essence, echo_shard, #ars_nouveau:wilden_drop, #ars_nouveau:wilden_drop] |
| Flashjack Token | `ars_elemental:flashjack_shards` | Token; no recipe/loot JSON — dropped (1–2) when feeding a wild `flashjack_entity` a `flashpine_pod`. Used in `flashjack_charm`. |
| Siren Token | `ars_elemental:siren_shards` | Token; no recipe/loot JSON — dropped (1–2) when feeding a wild `siren_entity` a `minecraft:sea_pickle`. Used in `siren_charm`. |
| Hexlicht Token | `ars_elemental:wraith_shards` | Token; no recipe/loot JSON — dropped (1) when dispelling a wild `wraith_entity` at `< 25%` HP. Used in `wraith_charm`. |
| Flarecannon Charm | `ars_elemental:firenando_charm` | Spawns a tamed `firenando_entity`. Apparatus: magma_block + [fire_essence, fire_essence, netherite_scrap, nether_brick, nether_brick] |
| Flashjack Charm | `ars_elemental:flashjack_charm` | Spawns a tamed `flashjack_entity`. Apparatus: flashjack_shards + [air_essence, air_essence, gold_ingot, gold_ingot] |
| Siren Charm | `ars_elemental:siren_charm` | Spawns a tamed `siren_entity`, or converts Prismarine into `mermaid_rock`. Apparatus: siren_shards + [prismarine_shard, #minecraft:fishes, #minecraft:fishes, #minecraft:fishes, #c:gems/source, #c:gems/source, #c:gems/source] |
| Hexlicht Charm | `ars_elemental:wraith_charm` | Spawns a tamed `wraith_entity`, or converts an Enchanting Table into `wraith_altar`. Apparatus: wraith_shards + [#sauce:anima_essence, #sauce:anima_essence, gold_ingot, gold_ingot, lantern] |
| Focus of Debug | `ars_elemental:debug` | Creative/dev Necromancy focus (tab icon). Applies `hymn_of_order` (320s) only if swung by hardcoded developer UUID `0e918660-22bf-4bed-8426-ece3b4bbd01d`. No recipe/loot. |
| Flashjack Spawn Egg | `ars_elemental:spawn_egg_flashjack` | Creative-only spawn egg (no recipe/loot). |
| Siren Spawn Egg | `ars_elemental:spawn_egg_siren` | Creative-only spawn egg (no recipe/loot). |
| Hexlicht Spawn Egg | `ars_elemental:spawn_egg_wraith` | Creative-only spawn egg (no recipe/loot). |

Spellbook upgrade: `data/ars_elemental/recipe/invincible_book.json` (`ars_elemental:netherite_upgrade`, 2000 Source: any `#ars_nouveau:spellbook` + Netherite Ingot + 4 elemental essences) sets `ElementProtectionFlag` (`P4E`) — prevents item despawn and all damage except void/`BYPASSES_INVULNERABILITY`, and renders netherite-black (`Enable BlackBookTexture = true`).

### Bound scripts and caster tomes

The four `*_familiar` items have no recipe/loot JSON because Ars Nouveau's Ritual of Binding produces them from the matching entity. The six `*_caster_tome` items have no direct recipe JSON; instead 12 `ars_nouveau:caster_tome` data entries define pre-built spell variants for Ars Nouveau's tome pool.

| Name | ID | Notes |
|---|---|---|
| Bound Script: Flarecannon | `ars_elemental:firenando_familiar` | Bound script from Ritual of Binding near `firenando_entity`. |
| Bound Script: Flashjack | `ars_elemental:flashjack_familiar` | Bound script from Ritual of Binding near `flashjack_entity`. |
| Bound Script: Siren | `ars_elemental:siren_familiar` | Bound script from Ritual of Binding near `siren_entity`. |
| Bound Script: Wraith | `ars_elemental:wraith_familiar` | Bound script from Ritual of Binding near `wraith_entity`. |
| Caster Tome of Air | `ars_elemental:air_caster_tome` | 2 variants: *Leviosa!* (`leviosa_tome`), *Static Discharge* (`zap_tome`). |
| Caster Tome of Anima | `ars_elemental:anima_caster_tome` | 1 variant: *Undead Steed* (`skelehorse_tome`). |
| Caster Tome of Earth | `ars_elemental:earth_caster_tome` | 3 variants: *Humpday* (`camel_tome`), *Poison Blossom* (`flower_tome`), *Magnet* (`magnet_tome`). |
| Caster Tome of Fire | `ars_elemental:fire_caster_tome` | 2 variants: *Hellflare* (`hellflare_tome`), *It's Striding Time* (`strider_tome`). |
| Caster Tome of Manipulation | `ars_elemental:manipulation_caster_tome` | 1 variant: *Safety Jar* (`glassmaker_tome`). |
| Caster Tome of Water | `ars_elemental:water_caster_tome` | 3 variants: *Poseidon's Steed* (`dolphin_tome`), *Frostbite* (`frostbite_tome`), *Shrimp Pistol* (`shrimp_pistol_tome`). |

### Enchantments

| Name | ID | Notes |
|---|---|---|
| Curse of Mana Sealing | `ars_elemental:curse_mana` | Max lvl 1, `#c:armors` (armor slot, weight 1). Reserves 25% of max mana per cursed worn piece (capped at 100%). |
| Spell Reflection | `ars_elemental:mirror_shield` | Max lvl 3, `#c:tools/shield` (offhand, weight 5). On Enchanter's Shield block: `25% * level` chance to reflect spell projectiles (costs `resolveCost / (level * 2)` mana, `20 * level` tick cooldown) or **Warden Sonic Boom** (deals 10 damage, costs 150 mana; undocumented in tooltip). Note: homing-ignore check requires `level > 3` (unreachable). Crafted: lvl 1 (Apparatus (2000 Source): spell_prism, manipulation_essence, abjuration_essence); lvl 2 (Apparatus (5000 Source): air_essence, fire_essence, earth_essence, water_essence, spell_mirror); lvl 3 (Apparatus (8000 Source): enchanters_mirror, totem_of_undying, #c:storage_blocks/source). |
| Soulbound | `ars_elemental:soulbound` | Max lvl 1, `#ars_elemental:soulbound_extra` (any slot, weight 5). Preserves normal items and Curios on death (`keepInventory` off). `soulbound_loot = true`. Crafted: Apparatus (10000 Source): #sauce:anima_essence, totem_of_undying, lapis_block, #c:storage_blocks/source. |

## Abilities and progression

### Glyphs (40)

Every glyph reads its runtime cost and tier from `ars_elemental/glyph_*.toml`. `ars_elemental:glyph_nullify_defense` is gated by `sauce:ae_config` (`frame_skip_recipe = false`), and `ars_elemental:glyph_carian_phalanx` has **no recipe file at all** in the jar or pack.

| Name | ID | Notes |
|---|---|---|
| Glyph of Filter:Aerial | `ars_elemental:glyph_aerial_filter` | (T1, 0 mana) Stops the spell from resolving if target an aerial creature Glyph: 27 XP; allow_scroll, phantom_membrane |
| Glyph of Filter:Aquatic | `ars_elemental:glyph_aquatic_filter` | (T1, 0 mana) Stops the spell from resolving if target an aquatic creature Glyph: 27 XP; allow_scroll, #minecraft:fishes |
| Glyph of Arc Projectile | `ars_elemental:glyph_arc_projectile` | (T2, 10 mana) This projectile is affected by gravity. Every Pierce applied will make it bounce one time when it hit the ground. Glyph: 55 XP; arrow, snowball, slime_ball, ender_pearl |
| Glyph of Bubble Shield | `ars_elemental:glyph_bubble_shield` | (T2, 400 mana, 30s) Creates a protective coating that consumes mana to reduce incoming damage. This shielding bubble might also prevent debuff to affect the entity and will dissipate if the mana exhausts while defending. The effect will also shield from magic fire. Glyph: 55 XP; heart_of_the_sea, prismarine_shard, bastion_pod, water_essence |
| Glyph of Carian Phalanx | `ars_elemental:glyph_carian_phalanx` | (T3, 175 mana) Summons floating magical projectiles that orbit around you. When an enemy gets close or their timer run out, they automatically launch and home in on the target. You can have up to 5 projectiles orbiting at once - casting more will dismiss the oldest ones. **No recipe JSON** (registered in code, 175 mana, T3, unobtainable in survival). |
| Glyph of Cauterize | `ars_elemental:glyph_cauterize` | (T3, 80 mana, dmg 3.0) Cauterize wounds with fire, dealing a small amount of fire damage to remove harmful effects. Can only remove effects that are curable with milk. Glyph: 160 XP; fire_essence, abjuration_essence, blaze_powder, ghast_tear |
| Glyph of Cavitate | `ars_elemental:glyph_cavitate` | (T3, 80 mana, dmg 8.0, 30s) Makes the target's bubble implode from rapid changes in pressure, causing a violent shockwave that causes damage in an area and soaks the targets. Glyph: 160 XP; water_essence, heart_of_the_sea, pufferfish, sponge |
| Glyph of Charm | `ars_elemental:glyph_charm` | (T2, 30 mana, 30s) Try to dominate the mind of enemy, making them fight for you as a temporary ally, a tamable mob, to tame it, or a wild animal, to make it fall in love. Each Amplify and damage dealt raises the chance of successfully charming the target, as stronger mobs will have higher resistance to your control. Glyph: 55 XP; anima_essence, golden_carrot, source_berry_pie, cake |
| Glyph of Conflagrate | `ars_elemental:glyph_conflagrate` | (T3, 80 mana, dmg 9.0) When it hits a target on fire, it causes a detonation that deals damage to all entities in range and sets them on fire. That explosion might spread explosive powder on them, causing them to explode after a while. Glyph: 160 XP; gunpowder, fire_essence, bombegranate_pod, netherite_scrap |
| Glyph of Conjure Terrain | `ars_elemental:glyph_conjure_terrain` | (T1, 20 mana) Places Dirt or other terrain blocks. Can be augmented with AoE and Pierce to place more blocks, one Amplify to place cobblestone, two for cobbled deepslate, or one of the following combinations: Followed by ConjureWater, it will place Mud. If augmented with Amplify(s) and followed by Smelt, it will place Stone or Deepslate. If followed by Crush it will place Sand or, if amplified, Sandstone. Glyph: 27 XP; earth_essence, dirt |
| Glyph of Discharge | `ars_elemental:glyph_discharge` | (T2, 40 mana, dmg 7.0, 15s) Discharge an entity affected by static charge or shocked, damaging it and shocking surrounding enemies. If the damage was triggered by static charge, it will be empowered. If the main target had energy-based armors, some of the energy in it will be absorbed to boost damage. Glyph: 55 XP; lightning_rod, flashpine_pod, air_essence |
| Glyph of Envenom | `ars_elemental:glyph_envenom` | (T2, 20 mana, 5s) Poisons the target, dealing damage over time. If the target is already poisoned, the poison will become a more deadly venom. An envenomed target takes more damage from poison spores. Glyph: 55 XP; poisonous_potato, fermented_spider_eye, suspicious_stew |
| Glyph of Filter:Fiery | `ars_elemental:glyph_fiery_filter` | (T1, 0 mana) Stops the spell from resolving if target a fire immune or fiery creature Glyph: 27 XP; allow_scroll, blaze_powder |
| Glyph of Create Geyser | `ars_elemental:glyph_geyser` | (T2, 40 mana, 5s) Creates a Geyser on the spot that soaks and propels entities upwards for a small time. Height controlled by Amplify, size controlled by AoE, can be horizontal if Sensitive. If combined with a fire focus, it will set on fire the entities too Glyph: 55 XP; fire_essence, water_essence, magma_block, wind_charge |
| Glyph of Homing Projectile | `ars_elemental:glyph_homing_projectile` | (T3, 75 mana) This projectile seeks the nearest entity and follows it, will behave as a classic projectile while there are no valid targets. Players will be targeted only if augmented by Sensitive, use the Book of Friends to avoid friendly fire. Glyph: 160 XP; nether_star, manipulation_essence, dowsing_rod, ender_eye |
| Glyph of Filter:Insect | `ars_elemental:glyph_insect_filter` | (T1, 0 mana) Stops the spell from resolving if target an arthropod creature Glyph: 27 XP; allow_scroll, spider_eye |
| Glyph of Life Link | `ars_elemental:glyph_life_link` | (T3, 30 mana, 30s) You create a link between your life force and the target's. Any damage dealt to you will be shared with the target and any healing of the target will be shared with you equally. Using sensitive reverses the direction of the link. Cut can sever the life link, ending the effect on both sides. Glyph: 160 XP; lead, anima_essence, sculk_sensor |
| Glyph of Mist Cloud | `ars_elemental:glyph_mist` | (T2, 40 mana) Conjures a lingering cloud of mist that obscures vision for anyone inside and cause mobs to lose their target. Glyph: 55 XP; water_essence, air_essence, phantom_membrane, blue_ice |
| Glyph of Filter:Not Aerial | `ars_elemental:glyph_not_aerial_filter` | (T1, 0 mana) Stops the spell from resolving unless target an aerial creature Glyph: 27 XP; deny_scroll, phantom_membrane |
| Glyph of Filter:Not Aquatic | `ars_elemental:glyph_not_aquatic_filter` | (T1, 0 mana) Stops the spell from resolving unless target an aquatic creature Glyph: 27 XP; deny_scroll, #minecraft:fishes |
| Glyph of Filter:Not Fiery | `ars_elemental:glyph_not_fiery_filter` | (T1, 0 mana) Stops the spell from resolving unless target a fire immune or fiery creature Glyph: 27 XP; deny_scroll, blaze_powder |
| Glyph of Filter:Not Insect | `ars_elemental:glyph_not_insect_filter` | (T1, 0 mana) Stops the spell from resolving unless target an arthropod creature Glyph: 27 XP; deny_scroll, spider_eye |
| Glyph of Filter:Not Summon | `ars_elemental:glyph_not_summon_filter` | (T1, 0 mana) Stops the spell from resolving unless target a summoned creature Glyph: 27 XP; deny_scroll, bone |
| Glyph of Filter:Not Undead | `ars_elemental:glyph_not_undead_filter` | (T1, 0 mana) Stops the spell from resolving unless target an undead creature Glyph: 27 XP; deny_scroll, rotten_flesh |
| Glyph of Nullify Defense | `ars_elemental:glyph_nullify_defense` | (T3, 1000 mana) Nullifies the target's innate immunity after taking damage, making it vulnerable to damage again. **Uncraftable** (`frame_skip_recipe = false`; recipe would take Nether Star, 2 Mark of Mastery, Netherite Block, 160 XP). |
| Glyph of Oxidize | `ars_elemental:glyph_oxidize` | (T3, 80 mana, 30s) Oxidizes the target's armor, temporarily reducing its armor value. If used on blocks it might speed up the oxidation process. Glyph: 160 XP; water_essence, air_essence, oxidized_copper, abjuration_essence |
| Glyph of Phantom Grasp | `ars_elemental:glyph_phantom_grasp` | (T2, 50 mana) Heals a small amount of health to undead. When used on living beings, the spell will deal an equal amount of magic and exhaustion damage, depleting their saturation or hunger. Glyph: 55 XP; phantom_membrane, phantom_membrane, anima_essence |
| Glyph of Poison Spores | `ars_elemental:glyph_poison_spores` | (T2, 30 mana, dmg 6.0, 10s) A fog of poison spores erupts from the target, damaging it and causing poison and hunger to spread to nearby entities. It can only damage mobs poisoned or afflicted by hunger. Glyph: 55 XP; spore_blossom, red_mushroom, earth_essence |
| Glyph of Propagate Arc | `ars_elemental:glyph_propagator_arc` | (T2, 150 mana) Convert the remainder of the spell into an Arc Projectile and shoot it from where it lands. Glyph: 55 XP; manipulation_essence, glyph_arc_projectile |
| Glyph of Propagate Homing | `ars_elemental:glyph_propagator_homing` | (T3, 400 mana) Convert the remainder of the spell into an Homing Projectile and shoot it from where it lands, oriented toward the caster's look. Glyph: 160 XP; manipulation_essence, glyph_homing_projectile |
| Glyph of Rage | `ars_elemental:glyph_rage` | (T3, 100 mana) Fills the target with rage, causing them to attack nearby entities, even allied, and deal more damage. Glyph: 160 XP; fire_essence, anima_essence, wilden_horn, red_carpet, fermented_spider_eye |
| Glyph of Sliding | `ars_elemental:glyph_slip_feet` | (T2, 20 mana) Applies the Slippery Feet status, making the target slide as if on ice on any surface. Glyph: 55 XP; water_essence, abjuration_essence, slime_ball, ice |
| Glyph of Spark | `ars_elemental:glyph_spark` | (T1, 15 mana, dmg 3.0, 15s) Damages the target with a spark of static energy and shocks it. Deals more damage to wet entities Glyph: 27 XP; air_essence, #minecraft:wool, iron_bars |
| Glyph of Spike | `ars_elemental:glyph_spike` | (T2, 30 mana, dmg 8.0) Creates a spike of dripstone that will damage entities that touch it. Can be augmented with AoE and Pierce to make it wider or taller, with ExtendTime to make it last longer or with Amplify to make it deal more damage. If a spike can't be placed, a falling spike will be summoned instead, which only can be augmented with Amplify to increase the damage it deals based on the height it falls from. Glyph: 55 XP; pointed_dripstone, netherite_ingot, earth_essence |
| Glyph of Summon Bee | `ars_elemental:glyph_summon_bee` | (T2, 100 mana) Summons three bees that will fight with you. Extend Time will increase the amount of time on the summons. Applies Summoning Sickness to the caster, preventing other summoning magic. Glyph: 55 XP; earth_essence, conjuration_essence, magebloom, honeycomb |
| Glyph of Filter:Summon | `ars_elemental:glyph_summon_filter` | (T1, 0 mana) Stops the spell from resolving if target a summoned creature Glyph: 27 XP; allow_scroll, bone |
| Glyph of Summon Slime | `ars_elemental:glyph_summon_slime` | (T2, 100 mana) Summons three slimes that will fight with you. Extend Time will increase the amount of time on the summons. Applies Summoning Sickness to the caster, preventing other summoning magic. Glyph: 55 XP; water_essence, conjuration_essence, slime_ball, slime_ball |
| Glyph of Filter:Undead | `ars_elemental:glyph_undead_filter` | (T1, 0 mana) Stops the spell from resolving if target an undead creature Glyph: 27 XP; allow_scroll, rotten_flesh |
| Glyph of Water Jet | `ars_elemental:glyph_water_jet` | (T3, 80 mana, dmg 4.0) Creates a high pressure water jet that pierce trough the closest target, ignoring armor, after few seconds. Split can be used to spawn multiple at the same time, using randomize on top will make each jet target a different entity if possible. Glyph: 160 XP; water_essence, manipulation_essence, prismarine_shard, wilden_spike, breeze_rod |
| Glyph of Watery Grave | `ars_elemental:glyph_watery_grave` | (T2, 25 mana, dmg 5.0, 30s) Dooms a creature to drown. Reduces the target air supply and causes drowning damage when depleted. When augmented with Extend Time, they will be dragged down and unable to swim up for a short period. Glyph: 55 XP; kelp, prismarine_shard, water_essence |

### Rituals (8)

| Name | ID | Notes |
|---|---|---|
| Tablet of Conjure Island: Archwood Forest | `ars_elemental:ritual_archwood_forest` | Creates a radius-7 Archwood Forest island (+1 radius per Source Gem; Elemental Archfruit picks biome variant). Consumes Source. Shapeless (#c:logs/archwood, abjuration_essence, conjuration_essence) |
| Tablet of Forestation - Archwood | `ars_elemental:ritual_archwood_forestation` | Grows Archwood trees and applies bonemeal in a 7×7 circle (+1 radius per Source Gem; archwood sapling picks biome resources). Shapeless (#c:logs/archwood, ritual_forestation, air_essence, earth_essence, water_essence, fire_essence) |
| Tablet of Attraction | `ars_elemental:ritual_attraction` | 10 Source. Magnetizes non-player, non-boss entities in radius 8 every 10 ticks (Earth Essence increases radius). Shapeless (green_archwood_log, #c:ingots/iron, #c:ingots/iron, earth_essence) |
| Detection | `ars_elemental:ritual_detection` | 250 Source. Applies Glowing (10 min) to all monsters within radius 128. Shapeless (yellow_archwood_log, spider_eye, spider_eye, glowstone_dust, #c:storage_blocks/source) |
| Tablet of Pollination | `ars_elemental:ritual_pollination` | 10 Source. Speeds nectar gathering for bees in radius 15 (does not speed beehive processing). Shapeless (green_archwood_log, honeycomb, honeycomb, #minecraft:flowers, #minecraft:flowers, earth_essence) |
| Repulsion | `ars_elemental:ritual_repulsion` | 10 Source. Applies `repel` (10s) to mobs in radius 15 (Bone limits to undead; ignores players/bosses). Shapeless (yellow_archwood_log, air_essence, air_essence, piston) |
| Tablet of Fast Squirrels | `ars_elemental:ritual_squirrels` | 150 Source. Grants Starbuncles within radius 15 (30 with Gold Block) Speed II + Jump I (120s), refreshed every 30s (`squirrelRefreshRate = 600` ticks). Shapeless (yellow_archwood_log, starbuncle_shards, sugar, rabbit_foot) |
| Tablet of Zapping | `ars_elemental:ritual_tesla_coil` | 500 Source. Fires `LightningEntity` every 5s in an 11×7×11 box centered on the brazier (Air Essence includes players). Shapeless (yellow_archwood_log, air_essence, #c:gems/diamond, #c:gems/diamond, lightning_rod, #c:storage_blocks/source) |

### Status effects (14) and potions

Brewing recipes (`ModPotions`): Awkward + Twisting Vines -> `enderference_potion` (20s), + Glowstone Dust -> `enderference_potion_long` (60s). Awkward + `flashpine_pod` -> `shock_potion` (30s), + Glowstone Dust -> `shock_potion_long` (**20s** — shorter than base!).

| Name | ID | Notes |
|---|---|---|
| Enderference | `ars_elemental:enderference` | Makes the target unable to teleport or be teleported. |
| Enthralled | `ars_elemental:enthralled` | Enthralled mobs won't attack the caster but defend them. |
| Frozen | `ars_elemental:frozen` | The target is frozen and can't heal, next fire damage taken is increased but dispels the effect. Cancels healing; incoming Fire damage is `1.5×` and clears Frozen. |
| Magic Burn | `ars_elemental:hellfire` | The magic flames burns even nether creatures making them vulnerable to fire. It slighly decrease damage taken from earth, but let magic damage pierce through some of the armor. Category `NEUTRAL`; reduces incoming Earth damage by 15%, lets magic damage pierce 50% of armor reduction, bypasses Fire Resistance on Fire spells, and lets `Flare` hit afflicted targets. |
| Hymn of Order | `ars_elemental:hymn_of_order` | Unobtainable potion, for Admin use. Sets the punished player's mana to 1 and disables spellcasting, greatly reducing their chances to create chaos in the server. |
| Life Linked | `ars_elemental:life_link` | Caster will split incoming damage with the target and the target will split incoming healing with the caster. Using Cut will dispel the effect on both sides. |
| Mana Shield | `ars_elemental:mana_shield` | Use mana to mitigate damage taken and add a chance to not suffer from negative effects. Reduces incoming damage by `1 + amp` (350 mana/dmg default), 10% chance to block harmful effects (costs 700/2 mana), always blocks `hellfire`. Note: `WaterMage` takes `0.75×` damage without a mana cap. |
| Mist | `ars_elemental:mist` | Similar to blindness, mist reduces the field of vision of mobs and players Code: `-75%` Follow Range (`ADD_MULTIPLIED_TOTAL`). |
| Repelled | `ars_elemental:repel` | The target is repelled from one or more places by a magic force. |
| Rust | `ars_elemental:rust` | Makes the entity armor rust temporarily, dropping its armor points. Code: `-15%` Armor (`ADD_MULTIPLIED_TOTAL`) per level. |
| Slippery Feet | `ars_elemental:slip_feet` | Makes the entity slide as if on ice while on normal blocks, increased slipperiness on ice blocks. Code (`LivingEntityMixin`): adds `+0.38` block friction, clamped to `1.075`. |
| Static Charged | `ars_elemental:static_charged` | Calls a lightning to hit the afflicted when the duration ends. |
| Envenomed | `ars_elemental:venom` | The target is poisoned with a deadly venom and takes more damage from poison spores. |
| Watery Grave | `ars_elemental:watery_grave` | Makes the target sink and run out of air quicker. |

### Spell projectile / effect entities (12)

| Name | ID | Notes |
|---|---|---|
| Falling Spike | `ars_elemental:conjured_dripstone` | Falling dripstone projectile summoned by `glyph_spike` when placement fails. |
| Falling Ice Spike | `ars_elemental:conjured_ice_spike` | Falling ice spike variant. |
| Earth Spike | `ars_elemental:dripstone_spike` | Ground earth spike entity created by `glyph_spike`. |
| Flash Lightning | `ars_elemental:flash_lightning` | Custom lightning bolt spawned in `flashing_forest` storms and Flashjack taming/interaction. |
| Geyser | `ars_elemental:geyser` | Water geyser entity created by `glyph_geyser`. |
| Ice Spike | `ars_elemental:ice_spike` | Ground ice spike entity. |
| Lava Geyser | `ars_elemental:lava_geyser` | Fire-focus-empowered lava geyser created by `glyph_geyser`. |
| Interpolated Source Effect | `ars_elemental:lerp` | Interpolated Source visual projectile. |
| Gravity Well | `ars_elemental:linger_magnet` | Gravity well entity created by `EffectGravity` + `AugmentSensitive` with Earth focus. |
| Mist Cloud | `ars_elemental:mist_cloud` | Lingering mist cloud created by `glyph_mist`. |
| Carian Phalanx Projectile | `ars_elemental:phalanx_projectile` | Orbiting homing sword/projectile spawned by `glyph_carian_phalanx` (uncraftable). |
| Water Jet Origin | `ars_elemental:water_jet` | Delayed high-pressure piercing jet created by `glyph_water_jet` (bypasses armor). |

## Resources, machines and logistics

### Blocks, functional devices, turrets, relays, and prisms

| Name | ID | Notes |
|---|---|---|
| Flashing Archwood Log | `ars_elemental:yellow_archwood_log` | Flashing Archwood log; emits light 6 (`flashingWoodLight`). Grows in `flashing_forest` and across Overworld outside `#ars_nouveau:archwood_biome`. Also via AgriTech Evolved / Mekanism More Machines / Botany Trees. |
| Flashing Archwood Wood | `ars_elemental:yellow_archwood` | Flashing Archwood wood; emits light 6. Shaped (yellow_archwood_log) -> 3 |
| Stripped Flashing Archwood Log | `ars_elemental:stripped_yellow_archwood_log` | Stripped log; emits light 8 (`flashingWoodStripLight`). Produced by cutting recipes (Ars Unification, Create, Farmer's Delight). |
| Stripped Flashing Archwood Wood | `ars_elemental:stripped_yellow_archwood` | Stripped wood; emits light 8. Shaped (stripped_yellow_archwood_log) -> 3 |
| Flashing Archwood Leaves | `ars_elemental:yellow_archwood_leaves` | Emits light 6 (`flashingLeavesLight`). Drops saplings and used in Create Shimmer. |
| Flashing Archwood Sapling | `ars_elemental:yellow_archwood_sapling` | Grows Flashing Archwood tree (used for Awakening `flashing_weald_walker`). |
| Potted Yellow Archwood Sapling | `ars_elemental:potted_yellow_archwood_sapling` | Flower pot block state registered in `loadComplete` (no item form). |
| Sparkflower | `ars_elemental:sparkflower` | Naturally generated flower; crafts to Glowstone Dust (`sparkflower_to_glowstone`). |
| Potted Sparkflower | `ars_elemental:potted_sparkflower` | Flower pot block state registered in `loadComplete` (no item form). |
| Source Vines | `ars_elemental:source_vines` | Cave vine tip block in `vexing_caves`; loot table drops air (no item form). |
| Source Vines Plant | `ars_elemental:source_vines_plant` | Cave vine body block in `vexing_caves`; loot table drops air (no item form). |
| Spore Blossom (ground) | `ars_elemental:spore_blossom_up` | Ground-placed Spore Blossom; 20% drop on undead kill with Earth-focus `Grow`, or crafted (`spore_blossom_up` / reversible via `alt_blossom`). |
| Urn of Endless Waters | `ars_elemental:everfull_urn` | Converts 100 Source (radius 6, `waterUrnCost`) into water to refill linked cauldrons/apothecary blocks. Apparatus: flower_pot + [#c:gems/source, water_essence, water_essence, prismarine_shard, prismarine_shard] |
| Soul Brazier | `ars_elemental:soul_brazier` | Absorbs dropped XP within radius 8 (or player XP when redstone-powered), condensing into Experience Gems for 50 Source (radius 6). Item Scroll filters allowed gem tiers. Shaped (sculk_catalyst, gold_ingot, sourcestone_large_bricks) |
| Hexlicht Altar | `ars_elemental:wraith_altar` | Created by using `wraith_charm` on an Enchanting Table (drops `minecraft:enchanting_table` when broken). Extracts enchantments using tamed Hexlichts. Success = `max(0.15, 0.95 - 0.25*fractures - 0.25*missingDurabilityRatio)`. Costs `500*lvl*(2 if treasure)` Source (radius 6) + Greater XP Gems + Book. Failure: 50% destroy (to gems), 30% damage 33% max durability, 20% cursed book. |
| Siren Shrine | `ars_elemental:mermaid_rock` | Created by using `siren_charm` on Prismarine (drops `minecraft:prismarine` when broken; also acts as a Conduit frame). Costs 1000 Source (radius 7) per 30 channels for `1 + min(bonus/25, 2)` fishing rolls (cap 5), treasure chance `max(0.10, bonus * 0.002)`. |
| Air Infused Turret | `ars_elemental:air_turret` | Focus-enhanced rotating turret (Air): 65% discount on matching-school spells, 40% discount on non-matching spells (`* 0.6` in `FocusEnhancedSpellTurretTile`), triggers Air focus combos. Imbuement (5000 Source): spell_turret + [air_essence, air_essence, air_essence, air_focus] |
| Earth Infused Turret | `ars_elemental:earth_turret` | Focus-enhanced rotating turret (Earth): 65%/40% discount + Earth focus combos. Imbuement (5000 Source): spell_turret + [earth_essence, earth_essence, earth_essence, earth_focus] |
| Fire Infused Turret | `ars_elemental:fire_turret` | Focus-enhanced rotating turret (Fire): 65%/40% discount + Fire focus combos. Imbuement (5000 Source): spell_turret + [fire_essence, fire_essence, fire_essence, fire_focus] |
| Water Infused Turret | `ars_elemental:water_turret` | Focus-enhanced rotating turret (Water): 65%/40% discount + Water focus combos. Imbuement (5000 Source): spell_turret + [water_essence, water_essence, water_essence, water_focus] |
| Manipulation Infused Turret | `ars_elemental:manipulation_turret` | Focus-enhanced rotating turret (Manipulation): 65%/40% discount. Imbuement (5000 Source): spell_turret + [manipulation_essence, manipulation_essence, manipulation_essence, shapers_focus] |
| Wind Warper Relay | `ars_elemental:air_relay` | Upgraded Warper Relay: 3000 capacity / 3000 in / 3000 out; lossless over distance. Apparatus: relay_warp + [air_essence, air_essence, #c:gems/diamond, #c:gems/diamond] |
| Deep Depositor Relay | `ars_elemental:earth_relay` | Upgraded Depositor Relay: 5000 capacity / 5000 in / 2500 out. Apparatus: relay_deposit + [earth_essence, earth_essence, #c:gems/diamond, #c:gems/diamond] |
| Fiery Collector Relay | `ars_elemental:fire_relay` | Upgraded Collector Relay: 4000 capacity / 4000 in / 3500 out. Apparatus: relay_collector + [fire_essence, fire_essence, #c:gems/diamond, #c:gems/diamond] |
| Flow Splitter Relay | `ars_elemental:water_relay` | Upgraded Splitter Relay: 3500 capacity / 3500 in / 3500 out. Apparatus: relay_splitter + [water_essence, water_essence, #c:gems/diamond, #c:gems/diamond] |
| Slipstream Current Elevator | `ars_elemental:air_upstream` | Slipstream elevator: grants Levitation II (or Slow Falling II crouching) for 2.5s; costs `10 * power` Source (`airElevatorCost`). Stack to extend height. Apparatus: gold_block + [air_essence, air_essence, air_essence, air_essence, wilden_wing, shulker_shell, shulker_shell] |
| Bubble Current Elevator | `ars_elemental:water_upstream` | Bubble elevator: pushes entities upward in water, grants Water Breathing (5s); 0 Source (`waterElevatorCost`). Apparatus: soul_sand + [air_essence, water_essence, prismarine_shard, prismarine_shard, prismarine_shard, prismarine_shard] |
| Magmatic Current Elevator | `ars_elemental:magma_upstream` | Magmatic elevator: pushes entities upward in lava, grants Fire Resistance (5s); 0 Source (`lavaElevatorCost`). Apparatus: soul_sand + [air_essence, fire_essence, magma_block, magma_block, magma_block, magma_block] |
| Advanced Spell Prism | `ars_elemental:advanced_prism` | Aimable Spell Prism (Dominion Wand sets target block; not piston-movable; accepts 1 lens). Shaped (spell_prism, quartz, #c:gems/source) |
| Spell Mirror | `ars_elemental:spell_mirror` | Wall/floor/ceiling mirror reflecting spell projectiles at mirrored angles. Apparatus: #c:storage_blocks/source + [#c:logs/archwood, #c:logs/archwood, #c:gems/quartz, #c:gems/quartz, gold_ingot, gold_ingot] |
| Acceleration Prism Lens | `ars_elemental:acceleration_prism_lens` | Increases redirected projectile speed. Imbuement (2000 Source): #c:gems/quartz + [manipulation_essence, glyph_accelerate] |
| Deceleration Prism Lens | `ars_elemental:deceleration_prism_lens` | Decreases redirected projectile speed. Imbuement (2000 Source): #c:gems/quartz + [manipulation_essence, glyph_decelerate] |
| Arc Prism Lens | `ars_elemental:arc_prism_lens` | Converts redirected projectile to Arc Projectile. Imbuement (2000 Source): #c:gems/quartz + [manipulation_essence, glyph_arc_projectile] |
| Homing Prism Lens | `ars_elemental:homing_prism_lens` | Converts redirected projectile to Homing Projectile (drops original targeting filters). Imbuement (2000 Source): #c:gems/quartz + [manipulation_essence, glyph_homing_projectile] |
| Piercing Prism Lens | `ars_elemental:piercing_prism_lens` | Adds Pierce using Source (radius 6, up to `pierceLensLimit = 10`). Imbuement (2000 Source): #c:gems/quartz + [manipulation_essence, glyph_pierce] |
| Chaining Prism Lens | `ars_elemental:chaining_prism_lens` | Inscribable lens appending glyphs to redirected projectiles using Source (radius 10, max `chainLensLimit = 15` total glyphs). Apparatus: #c:gems/quartz + [manipulation_essence, source_gem_block, blank_parchment] |
| Rainbow Prism Lens [REMOVED] | `ars_elemental:rainbow_prism_lens` | **Deprecated/removed** item (`Rainbow Prism Lens [REMOVED]`). Cycles projectile colors in code (`rgb`), has no recipe/loot. |

## Food and farming

| Name | ID | Notes |
|---|---|---|
| Flashpine | `ars_elemental:flashpine_pod` | Food: nutrition 4, saturation 4.8. Dynamic light 14 (`Config.ITEM_LIGHTMAP`). Drops 3 when harvested at age 2 from Flashing Archwood trees; also produced via AgriTech Evolved / Mekanism More Machines. Used to brew `shock_potion`, tame `flashjack_entity`, feed `flashjack_familiar`, and craft 14 recipes (incl. `glyph_discharge`, `thread_shock`). |

Additional processing recipes (no new items): Ars Nouveau `crush` converts Blaze Rod -> Blaze Powder, Bone -> 3–5 Bone Meal, and Wool -> 3–4 String; `sparkflower_to_glowstone` converts `sparkflower` to Glowstone Dust; `imbuement_anima_essence` makes `sauce:anima_essence` (3000 Source: Source Gem + Wither Skeleton Skull + Bone Meal + Golden Apple).

## In this pack

- **Worldgen override:** `pack/global_packs/required_data/lead-leylines-no-vanilla-stone/data/leadleylines/tags/worldgen/biome/disabled_stone_hosts.json` lists all five `ars_elemental` biomes (`blazing_forest`, `cascading_forest`, `flashing_forest`, `flourishing_forest`, `vexing_caves`) to strip vanilla `ore_andesite_*`, `ore_diorite_*`, and `ore_granite_*` placed features (matching Terralith's stone handling).
- **Structure spacing:** `ars_elemental:starbuncle_shrine` is doubled by the pack from jar `100/50` to runtime **`200/100`** (`cristellib/ars_elemental/structure_placement_config.json5` still records the default `100/50`).
- **Runtime configs:** All options in `.cache/mod-reference/server-config/ars_elemental-common.toml`, `ars_elemental-startup.toml`, and `ars_elemental-client.toml` are at mod defaults (`frame_skip_recipe = false`, `extra_biomes = 1`, `always_thunder = true`, `magesAggro = true`, `homing_nerf = false`, `soulbound_loot = true`, `flarecannon_owner_kill = true`, `armorMaxMana = 100`, `armorManaRegen = 4`, `elemental_less_focus_discount = 0.15`, `elemental_maj_focus_discount = 0.25`).
- **No KubeJS or quest overrides:** `pack/kubejs/`, `pack/config/ftbquests/`, and `pack/config/` contain no direct `ars_elemental` scripts or custom quest tasks.

### Problems found

- **Uncraftable registered glyph (`ars_elemental:glyph_carian_phalanx`):** Registered in `ArsNouveauRegistry.registerGlyphs()` with a runtime config (`cost = 175`, `glyph_tier = 3`), but has **no recipe JSON** anywhere in the jar or pack.
- **Config-disabled glyph (`ars_elemental:glyph_nullify_defense`):** Its recipe requires `sauce:ae_config` (`frame_skip_recipe`), which is `false` in `ars_elemental-common.toml`. Unobtainable in survival.
- **Broken `Thread of Summoning` cooldown reduction (`SummonEvents.java:138`):** `effectInstance.duration * (1 - PerkUtil.countForPerk(SummonPerk.INSTANCE, entity) / 10)` uses integer division. Counts 1–9 yield `0` reduction; 10–19 delete the effect entirely; 20+ would yield a negative duration. Tooltip claims 10% per tier.
- **Familiar cost-discount tooltip mismatch (`FirenandoFamiliar.java:64`, `FlashjackFamiliar.java:128`):** Both code paths subtract `spell.getCost() * 0.5` (**50%**) when the first glyph matches, while both lang descriptions claim **20%**.
- **Inverted `shock_potion_long` duration (`ModPotions.java:61-66,73-74`):** `LONG_SHOCK_POTION` is brewed with Glowstone Dust (not Redstone) and sets duration to **400 ticks (20s)** vs base `SHOCK_POTION` **600 ticks (30s)** (making lightning strike sooner). `LONG_ENDERFERENCE_POTION` also brews with Glowstone Dust. Lang also defines unused `*_strong` potion keys (including typo `splash_potion.effect.shock_potion_potion_strong`).
- **Dead homing-reflection check (`ShieldEvents.java:56`):** `homing && level > 3` can never trigger because `ars_elemental:mirror_shield` has `max_level: 3`.
- **Cut/beheading tooltip & message mismatch (`DamageEvents.java:339`, `data/ars_elemental/damage_type/beheading.json`):** Lang claims up to 4 Luck augments boost drop chance, while code caps `looting = Math.min(3, luckLevel)` (1–4 rolls). Damage type `beheading.json` uses `"message_id": "cut"`, leaving `death.attack.beheading` / `.item` lang keys unused.
- **Focus turret undocumented discount (`FocusEnhancedSpellTurretTile.java:62`):** Tooltip mentions only the 65% matching-school discount; code also applies a 40% discount (`* 0.6`) to non-matching spells.
- **Removed item still registered (`ars_elemental:rainbow_prism_lens`):** Present in the item registry with display name `Rainbow Prism Lens [REMOVED]` and no recipe/loot.

## Technical behaviour

- **Embedded library:** Bundles `sauce-1.21.1-0.0.78.121.jar` via JarJar (`META-INF/jarjar/metadata.json`). On load, `ArsElemental` sets `Sauce.ENABLE_ENTHRALL = true` and `Sauce.ENABLE_SPELL_CRIT = true`.
- **Mixins (`ars_elemental.mixins.json`):**
  - Common (14): `ChillingPerkMixin` (Chilling tier-3 applies `frozen`), `CutMixin` (Air-focus Cut deals `beheading` damage), `DynamicLightMixin` (entity lighting hook for `ModPotions`), `EvaporateMixin` (Evaporate dries Mud into Clay), `FlareMixin` (Flare can damage `hellfire` targets), `FoxInvoker`, `GrowMixin` (Earth-focus Grow implements `IDamageEffect` vs undead), `ItemEntityMixin` (`P4E` spellbook damage immunity), `KindlingPerkMixin` (Ignite tier-3 applies `hellfire`), `LightningMixin` (summoned `LightningEntity` spares items/XP orbs), `LivingEntityMixin` (`slip_feet` friction `+0.38` clamped to `1.075`), `RitualAwakeningMixin` (recognizes Flashing Archwood trees >= 50 blocks for `flashing_weald_walker`), `ServerLevelMixin` (lightning strikes in `flashing_forest` rain), `ZombieInvoker`.
  - Client (3): `EntityRenderDispatcherMixin` (renders Magic Burn overlay), `ParticleOverviewScreenMixin` (adds projectile timeline variants for Arc/Homing Projectile), `SpellBookTextureMixin` (netherite-black texture when `P4E` is set).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `LightningBolt` fields/methods, `DamageSources.source`, `MobEffectInstance.{duration,visible}`, `Entity.level`, `RecipeManager.byKeyTyped`, `Bee` / `Parrot` AI goals, `GoalSelector.availableGoals`, and `SingleQuadParticle.renderVertex`.
- **Curios slots:** Adds `bracelet` (size 2) and `bundle` (size 1) to `minecraft:player`, defines `an_focus`, and registers foci/bangles/bags in `data/curios/tags/item/`.
- **Custom damage types (6 files):** `beheading`, `cavitation`, `hellfire`, `poison`, `spark`, `water_jet` (all tagged `#neoforge:is_magic`; `water_jet` in `#minecraft:bypasses_armor`; `spark` in `#minecraft:is_lightning`).
- **Custom recipe types:** `ars_elemental:head_cut` (5 vanilla skull entries: creeper 10%, dragon 20%, skeleton 10%, wither skeleton 5%, zombie 10%; player heads 20% in code), `ars_elemental:netherite_upgrade` (`invincible_book`), `ars_elemental:set_horn`, and `sauce:armor_upgrade` (48 entries).
- **Dynamic lights:** `flashpine_pod` item light 14; Flashjack/Wraith/Firenando entities emit light 8–10 (Firenando/Wraith when block light < 6).

## Integrations

- **Required:** [Ars Nouveau](ars-nouveau.md) (`[1.21.1-5.14,)`). Adds school assignments (`ELEMENTAL_AIR` to Cut, `ELEMENTAL_FIRE` to Evaporate, `NECROMANCY` to Heal/SummonVex/Wither/Hex/LifeLink/Charm/SummonUndead), turret behaviors for Arc/Homing Projectile, and 24 advancements + Patchouli `worn_notebook` entries.
- **Bundled:** `sauce` 0.0.78.121 provides `IElementalArmor`, `ISchoolFocus`, `ISchoolBangle`, `FocusEnhancedSpellTurret`, `ElementalArmorRecipe`, `anima_essence`, and the `sauce:ae_config` recipe condition.
- **Optional / soft:** [Ars Creo](ars-creo.md) (train conductor hats on mobs), [Curios](curios.md) (focus/bracelet/bundle slots and `Soulbound` retention), `terrablender` (`ars_elemental:overworld` biome region), `jeed` (5 effect-provider recipes gated by `neoforge:mod_loaded`), [Patchouli](patchouli.md) (in-game notebook templates).
- **Downstream / pack cross-mod:** [Ars Elemancy](ars-elemancy.md) consumes Elemental foci, bangles, and armor across hundreds of hybrid recipes; `botanytrees`, `agritechevolved`, `mekmm`, `create`, `farmersdelight`, and `ars_unification` add recipes/drops for Flashing Archwood and Flashpine; `excessive_utilities` Quantum Quarry can mine in all five biomes.

## Needs a runtime test

- All three client mixins (`EntityRenderDispatcherMixin`, `ParticleOverviewScreenMixin`, `SpellBookTextureMixin`) and Curio focus rendering (`Enable SpellFocusRender = true`) are not exercised by the headless smoke test.
- Confirm whether Ars Nouveau's chest loot actually rolls Ars Elemental's 12 `ars_nouveau:caster_tome` entries in worldgen chests (no loot table JSON directly references `*_caster_tome`).
- Confirm `ars_elemental:soulbound` retention on Curios slots when dying with `keepInventory = false` alongside other death-protection mods.

## Evidence

- `pack/mods/ars-elemental.pw.toml`: `ars_elemental-1.21.1-0.7.12.4.jar`, `sha1:7197f332e76d325b825734f0598a5908a36eb32d`, side `both`, CurseForge project `561470` / file `10384458`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `META-INF/jarjar/metadata.json` (`sauce-1.21.1-0.0.78.121.jar`), `ars_elemental.mixins.json`.
- Decompiled source: `.cache/mod-reference/src/ars-elemental/main/` (291 Java files) and `nested-sauce-1.21.1-0.0.78.121/` (91 Java files).
- Data/lang: `docs/mods/reference/data/ars-elemental.tsv` (235 IDs), `.cache/mod-reference/kit/lang/ars-elemental.json` (693 keys), and jar JSONs under `data/ars_elemental/` (189 recipes, 33 loot tables, 5 biomes, 1 structure, 3 enchantments, 6 damage types, 2 trophy configs, Curios definitions).
- Runtime configs: `.cache/mod-reference/server-config/ars_elemental-common.toml`, `ars_elemental-startup.toml`, `ars_elemental/*.toml`, `cristellib/ars_elemental/*.json5`, and Prism `config/ars_elemental-client.toml`.
- Pack override & runtime lookup: `pack/global_packs/required_data/lead-leylines-no-vanilla-stone/data/leadleylines/tags/worldgen/biome/disabled_stone_hosts.json`, `python3 scripts/mod_reference.py show ars_elemental:starbuncle_shrine` (`200/100`), `glyph_carian_phalanx`, `glyph_nullify_defense`.
- Generated by `.cache/mod-reference/kit/gen_ars-elemental_page.py`.
