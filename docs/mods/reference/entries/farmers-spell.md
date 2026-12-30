+++
path = "mods/farmers-spell.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "pack-override", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Farmer's Spell 'n Spell Book

Dual crossover addon for [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) and [Farmer's Delight](farmers-delight.md) adding the **Gluttony** spell school (`farmers_spell:gluttony`), 8 spells, 8 status effects, the passive **Foodgeist** helper mob, the scroll-gated **Arcane Cooking Pot**, magical crops, gear, and 60+ culinary foods and drinks.

## Creatures and NPCs

Spawning is driven by placed `alchemist_pot` and `cinderous_stove` block entities rather than natural biome spawns. `bad_apple` is a living taunt entity created by the Wicked Apple spell.

| Name | ID | Notes |
| --- | --- | --- |
| Foodgeist | `farmers_spell:foodgeist` | Passive creature, 20 HP, GeckoLib model. Spawns within 16 blocks of `alchemist_pot` or `cinderous_stove` (interval 1200t base, −300t per nearby `wisewood_cabinet`, −300t per nearby `#farmers_spell:foodgeist_food_blocks` block within ±10×±5×±10). Accepts `#farmers_spell:foodgeist_food` (right-click or dropped within 8 blocks): 33% chance per item, guaranteed on the 5th. Drops `farmers_spell:gameplay/foodgeist_gift` (`2x foodgeist_seasoning`, 50% `foodgeist_cheese`, 1–2 `irons_spellbooks:rare_ink`, 12.5% `mithril_cheese`) and increments `foodgeist_satisfied_count` (at 10 triggers `food_shaman` -> `tiramisu`). Once gifted, right-click clears harmful effects and restores full HP and max mana on a 15s (300t) cooldown; sneak-right-click sits/stands before gifting. |
| Wicked Apple | `farmers_spell:bad_apple` | Living taunt entity (`misc`, 100 base HP, 10 armor, 1.0 knockback resistance; spawned with `spellPower` HP and 30s Regeneration II, max lifetime 6228t). Zero physics/gravity; sets nearby `Mob` targets within `8 + 2*(level-1)` blocks onto itself and sends `BadApplePacket` audio. Note: `farmers_spell:bad_apple` also exists as a registered display block with no block-item or loot table. |

## Items and gear

Equipment, spellbooks, knives, staves, Gluttony progression items, crafting materials, and Ember building blocks. All seven knives/blades join `#c:tools/knife`, `#farmersdelight:tools/knives`, and `#minecraft:tools`. Armor pieces join vanilla armor tags; rings join `#curios:ring`; spellbooks join `#curios:spellbook`.

| Name | ID | Notes |
| --- | --- | --- |
| Gluttonous Chef Hat | `farmers_spell:gluttony_chef_hat` | Armor (head), `ArmorMaterialRegistry.SCHOOL`, 407 dur, +3 armor, +125 max mana, +10% Gluttony spell power, +5% spell power. Shapeless craft. |
| Gluttonous Chef Apron | `farmers_spell:gluttony_chef_apron` | Armor (chest, imbuable), 592 dur, +8 armor, +125 max mana, +10% Gluttony spell power, +5% spell power. Shapeless craft. |
| Gluttonous Chef Trousers | `farmers_spell:gluttony_chef_leggings` | Armor (legs), 555 dur, +6 armor, +125 max mana, +10% Gluttony spell power, +5% spell power. Shapeless craft. |
| Gluttonous Chef Boots | `farmers_spell:gluttony_chef_boots` | Armor (feet), 481 dur, +3 armor, +125 max mana, +10% Gluttony spell power, +5% spell power. Shapeless craft. |
| Foodgeist Ring | `farmers_spell:foodgeist_ring` | Curio ring (`#curios:ring`). Doubles eating speed. While Nourished & Comforted: +75 max mana, +10% move/attack/mining speed. While Cleansed: +10% cooldown & cast time reduction. Shapeless craft (`glutton_rune` + `irons_spellbooks:mithril_scrap`). |
| Gluttonous Bond Ring | `farmers_spell:affinity_ring_glutton` | Curio ring (`#curios:ring`). Doubles eating speed. While Nourished & Comforted: +150 max mana, +20% move/attack/mining speed. While Cleansed: +15% cooldown & cast time reduction. Shaped craft (`foodgeist_ring`, 4× `bowl_of_glutton_hotchpotch`, 4× `foodgeist_cheese`). |
| Recipe Tome | `farmers_spell:wheat_book` | Curio spellbook (`#curios:spellbook`), Uncommon, 6 spell slots. 30% in village/pillager outpost chests or Arcane Pot; cuts to 3× `wheat_dough` + 5× `arcane_essence`. |
| Knowledge Lasagna | `farmers_spell:lasagnowledge` | Curio spellbook (`#curios:spellbook`), Rare, 10 slots, +10% spell power, +100 max mana. Arcane Pot. |
| Tiramisscroll | `farmers_spell:tiramisu` | Unique curio spellbook (`#curios:spellbook`), Epic, 11 slots, built-in `phantom_loot` Lv.1, +15% Gluttony spell power, +150 max mana, +10% cooldown reduction. Reward from `food_shaman` advancement (10 Foodgeists). |
| Gospel Butterknife | `farmers_spell:gospel` | Magic sword / knife (`#c:tools/knife`, `#farmersdelight:tools/knives`). Built-in `wisp` Lv.8, +2.5 bonus damage vs undead, repaired with `irons_spellbooks:divine_pearl`. Shapeless craft. (Runtime dur 250 from `Tiers.IRON`, overriding `.durability(1561)` in `Properties`.) |
| Inferno Chef's Blade | `farmers_spell:hell_knife` | Magic sword / knife, Epic, unbreakable (`isDamageable=false`), built-in `chaos_slash` Lv.5, `HELLRAZOR` tier. 5% in `irons_spellbooks:chests/citadel/citadel_vault`. |
| Harvest Sickle | `farmers_spell:grow_knife` | Magic sword / knife, built-in `goodberry` Lv.1. Right-click harvests mature crops/bushes/canes/bamboo/cactus/vines/kelp/seagrass in 3×2×3 (respects `#farmers_spell:grow_knife_blacklist`). 2% `amethyst_beetroot_seeds` from grass/tall grass, 10% from beetroots. Shaped craft. |
| Twilight Slasher | `farmers_spell:twilight_blade` | Magic sword / knife, Rare, 1 empty spell slot, `TWILIGHT_GALE` tier. Shaped craft. |
| Boreal Paring Knife | `farmers_spell:boreal_knife` | Magic sword / knife, Rare, 1 empty spell slot, `ICE_GREATSWORD` tier. Shaped craft. |
| Echo Dagger | `farmers_spell:echoing_knife` | Magic sword / knife, Rare, 1 empty spell slot, `AMETHYST_RAPIER` tier. Shaped craft. |
| Mithril Knife | `farmers_spell:mithril_knife` | Fire-resistant Farmer's Delight `KnifeItem`, Netherite tier (+0.5 base dmg, −2.0 speed). Shaped craft. |
| Cherrywood Ladle | `farmers_spell:cherry_spoon` | GeckoLib staff (`StaffItem`), Rare, +3 dmg, −3 speed, +10% spell power, +20% cast time reduction, +10% cooldown reduction. Shaped craft. (Geo file uses `format_version: 1.21.110` — fails to load in GeckoLib 4.9.3.) |
| Iris Tine Fork | `farmers_spell:iris_fork` | GeckoLib staff (`StaffItem`), +8 dmg, −3 speed, +15% spell power, +15% cast time reduction, +15% cooldown reduction. Shaped craft. |
| Glutton Rune | `farmers_spell:glutton_rune` | Inscribed rune (`#irons_spellbooks:inscribed_rune`). Shaped craft (8× `foodgeist_seasoning` around `irons_spellbooks:blank_rune`). |
| Gluttony Upgrade Orb | `farmers_spell:upgrade_orb_gluttony` | Upgrade orb for `farmers_spell:gluttony_power` (+5% `gluttony_spell_power`, `add_multiplied_base`). Shaped craft (8× `glutton_rune` around `irons_spellbooks:upgrade_orb`). |
| Foodgeist Spice Vial | `farmers_spell:foodgeist_seasoning` | Gluttony school focus (`#farmers_spell:gluttony_focus`, `#irons_spellbooks:school_focus`). Guaranteed 2× from Foodgeist gift. |
| Tattered Scrap | `farmers_spell:decrepit_scrap` | Guaranteed 1× drop from `irons_spellbooks:citadel_keeper`; also 4× from uncrafting `ember_block`. |
| Sliced Hogskin | `farmers_spell:hogskin_slice` | Cutting board: `irons_spellbooks:hogskin` → 3×. |
| Primal Nectar | `farmers_spell:original_nectar` | Alchemist Cauldron brew (`irons_spellbooks:timeless_slurry` + `foodgeist_seasoning`). Fluid `farmers_spell:original_nectar`. |
| Foodgeist Spawn Egg | `farmers_spell:foodgeist_spawn_egg` | Spawn egg for `farmers_spell:foodgeist`. Creative / commands only. |
| Ember Block | `farmers_spell:ember_block` | 4× `decrepit_scrap`. Smelts (1200t) to `minecraft:netherite_scrap`; polishes via Create: Dragons Plus to `polished_ember_block`. |
| Ember Pillar | `farmers_spell:ember_pillar` | Rotated pillar. 2× from 2 `ember_block`. |
| Ember Bars | `farmers_spell:ember_bars` | IronBarsBlock. 16× from 6 `decrepit_scrap`. |
| Ember Slab | `farmers_spell:ember_block_slab` | Slab. 6× from 3 `ember_block`. |
| Glyphed Ember Block | `farmers_spell:glyphed_ember_block` | Shaped craft from 2 `ember_block_slab`. |
| Polished Ember Block | `farmers_spell:polished_ember_block` | 4× from 4 `ember_block`, or Create sandpaper polishing `ember_block`. |
| Chiseled Ember Block | `farmers_spell:chiseled_ember_block` | Decorative block. **No recipe or loot source** (creative/commands only). |
| Fufu | `farmers_spell:fufu` | Block-only (no block-item). Placed by using `frosted_ice_cream_bucket` on a surface (returns empty bucket, triggers `miku_fufu`). No collision; bucket-pickup restores `frosted_ice_cream_bucket`. |

## Abilities and progression

Registers the **Gluttony** spell school (`farmers_spell:gluttony`), damage type `farmers_spell:gluttony_magic` (tagged `#irons_spellbooks:gluttony_magic` and `#neoforge:is_magic`), attributes `farmers_spell:gluttony_spell_power` and `farmers_spell:gluttony_magic_resist`, 8 spells, 8 status effects, and 4 non-living spell/projectile entities.

| Name | ID | Notes |
| --- | --- | --- |
| Gluttony (school) | `farmers_spell:gluttony` | Spell school; focus item `#farmers_spell:gluttony_focus` (`foodgeist_seasoning`), rune `glutton_rune`, upgrade orb `upgrade_orb_gluttony`. |

### Spells

| Spell | ID | Stats & behaviour |
| --- | --- | --- |
| Goodberry | `farmers_spell:goodberry` | Gluttony · Common · Max Lv 1 · LONG (60t) · 50 mana · 10s CD · power 4. `allowLooting=false`, `allowCrafting=false`. Out of combat: converts held `#c:foods/berry` stack into `goodberry` or gives 10 `goodberry`. In combat (hurt by mob within 100t): heals `spellPower` HP and grants Luck I (10s). |
| Ubiquitous | `farmers_spell:phantom_loot` | Gluttony · Rare · Max Lv 1 · LONG (5t) · 200 mana · 10s CD. Targets a `Mob` within 32 blocks (not in `#farmers_spell:phantom_loot_blacklist`, max HP ≤ `phantomLootMaxHp` [default 100.0], hitbox not both >3×3). Rolls target's default loot table into caster inventory (once per mob when `phantomLootOncePerMob=true`), agitates target, triggers `phantom_loot` advancement. |
| Seal Coat | `farmers_spell:seal_coat` | Gluttony · Common · Max Lv 5 · LONG (20t) · 30+5/lv mana · 35s CD · power 300 (15s). Applies `seal_oil` (amplifier = level−1) for `spellPower` ticks. |
| Wicked Apple | `farmers_spell:bad_apple` | Gluttony · Common · Max Lv 5 · LONG (100t) · 50 mana · 30s CD · power 50+10/lv. Raycasts up to 30 blocks and spawns `farmers_spell:bad_apple` with `spellPower` HP and taunt radius `8 + 2*(level-1)`. |
| Butcher's Fury Slash | `farmers_spell:chaos_slash` | Gluttony · Common · Max Lv 5 · INSTANT · 18+2/lv mana · 1s CD · power 5+1/lv. Fires `farmers_spell:chaos_slash` dealing `spellPower` damage. |
| Brining Ward | `farmers_spell:preserve_circle` | Gluttony · Common · Max Lv 10 · LONG (`min(20+10*lv, 160)`t) · 30+2/lv mana · 40s CD · power 250+50/lv. Spawns `preserve_circle_aoe` with radius `6 + 0.5*lv + elapsed/20` and duration `spellPower` ticks. |
| Frying Pan | `farmers_spell:pan` | Gluttony · Common · Max Lv 5 · INSTANT · 30+2/lv mana · 5s CD. Spawns `farmers_spell:pan` dealing `8 + lv` magic damage and applying `claw_break`. |
| White Altar Bloom | `farmers_spell:white_case_bloom` | Gluttony · Common · Max Lv 5 · LONG (10t) · 100+10/lv mana · 5s CD · power 5+1/lv. Fires 8 horizontal `chaos_slash` (type 0) projectiles at 45° steps in BOTH `onServerPreCast` and `onCast`. |

### Status effects

| Effect | ID | Actual code behaviour |
| --- | --- | --- |
| Crippled Claw | `farmers_spell:claw_break` | Attribute modifier: `−3.0` Attack Damage per level (`ADD_VALUE`). |
| Cleansed | `farmers_spell:cleanse` | Blocks Slowness, Hunger, Weakness, Mining Fatigue, Darkness, Blindness, and Iron's `SLOWED` (each blocked hit deducts 600t/30s from duration). Restores 15% max mana every 300t (15s). With `irons_spellbooks:visibility_ring`, grants Night Vision + Haste on application. |
| Druidic Mending | `farmers_spell:druid_heal` | Blocks Poison. Every 60t (3s), if food ≥ 2, removes the last harmful effect, applies bonemeal in Manhattan radius 5, and drains 2 food. With `irons_spellbooks:poisonward_ring`, grants Regeneration I on application. |
| Frostveil | `farmers_spell:frost_shield` | Attribute: `+0.25` knockback resistance per level (`ADD_VALUE`). Zeroes `FREEZE` damage. Reduces incoming damage by `0.5 * level`; if reduced damage > 6.0, spawns 8 radial `IcicleProjectile`s. |
| Smoke-Quenched Golden Plate | `farmers_spell:golden_armor` | Extinguishes fire continuously. Grants `+3.0 * level` Armor and `+1.0 * level` Armor Toughness (`ADD_VALUE`). (Lang tooltip claims Resistance with Flameward Ring; no ring check exists in code.) |
| Sanctified Coating | `farmers_spell:holy_spirit_oil` | Cancels one incoming non-fall, non-bypass-invulnerability/evasion hit per level, decrementing level by 1 with gold dust particles and amethyst chime. |
| Enchanted Ingredient | `farmers_spell:magical_ingredient` | Multiplies incoming Gluttony spell damage by `1 + 0.05 * level`. Only applies Slowness II + Weakness II if target also has `claw_break`. |
| Sealing Grease | `farmers_spell:seal_oil` | Attribute: `−50%` Attack Speed (`ADD_MULTIPLIED_BASE`), `−0.25` Iron's Cooldown Reduction (`ADD_VALUE`), friction `0.98F` via `LivingEntityMixin`. On damage (`LivingDamageEvent.Pre`), heals `maxHealth * 0.02 * level + 4.0`. |

### Spell and projectile entities

| Entity | ID | Behaviour |
| --- | --- | --- |
| Sanctified Butter | `farmers_spell:butter_projectile` | Throwable projectile from sneak-right-clicking `farmers_spell:wsip_butter`. On hit: applies Iron's `GUIDING_BOLT` III (3m) and Slowness V (5s), triggers `butter_hit` advancement. |
| Chaos Slash | `farmers_spell:chaos_slash` | GeckoLib expanding slash projectile (radius 0.5 → 3.0, max 80t, 3 slash types) fired by `chaos_slash` and `white_case_bloom` (8-way volley, type 0). Deals spell damage and applies `claw_break` (default `effectDuration = 10` → 200t / 10s). |
| Frying Pan | `farmers_spell:pan` | GeckoLib animated pan entity spawned by `farmers_spell:pan` (lives 25t, hits at tick 12 in a 3×1×3 box in front of caster). Deals magic damage (`8 + level`) and applies `claw_break` (bug: `effectDuration * 20` = 12,000t / 10m instead of 600t / 30s). |
| Brining Aura | `farmers_spell:preserve_circle_aoe` | AoeEntity spawned by `farmers_spell:preserve_circle` (reapplication delay 20t). Applies Iron's `SLOWED` I (3s), `magical_ingredient` (60s, level = spell level), and Iron's `REND` (60s, level = spell level). |

## Resources, machines and logistics

Registers 4 flowing fluid pairs (`farmers_spell:{original_nectar,amethyst_tequila,catacombs_wine,ice_venom_wine}` and `*_flowing`) with `irons_spellbooks:alchemist_cauldron_{brew,empty,fill}` (4 each) and `create:{emptying,filling}` (4 each) recipes.

| Block | ID | Notes |
| --- | --- | --- |
| Arcane Cooking Pot | `farmers_spell:alchemist_pot` | Farmer's Delight cooking pot extension with an extra scroll slot (`IScroll`). Runs `farmers_spell:alchemist_cooking` (38 recipes) and vanilla FD `cooking` recipes. Any **Fire** school scroll removes the need for heat below (`isBlazeScroll()`). Scroll school gates 6 recipes (`lightning`, `ice`, `holy`, `gluttony`). Ticks `FoodgeistSpawnHelper` to attract Foodgeists. Shaped craft (`cooking_pot`, `arcane_ingot`, `arcane_essence`, `hogskin_slice`). |
| Cinder Hearth | `farmers_spell:cinderous_stove` | 6-slot campfire-cooking stove (`#farmersdelight:heat_sources`). Light 13 when lit. Ticks `FoodgeistSpawnHelper`. Sneak-right-click holding `#farmers_spell:foodgeist_food` calls/teleports nearest Foodgeist within 16 blocks or summons a new one. Shaped craft (`decrepit_scrap`, `nether_brick_pillar`, `cinder_essence`). |
| Wisewood Cabinet | `farmers_spell:wisewood_cabinet` | 27-slot FD-style cabinet (hopper/ItemHandler capable). Speeds up nearby `FoodgeistSpawnHelper` spawn interval by −300t. Shaped craft (`#farmersdelight:cabinets/wooden` + 4× `arcane_essence`). |

## Food and farming

### Crops and storage crates

| Name | ID | Notes |
| --- | --- | --- |
| Amethyst Beetroot (block) | `farmers_spell:amethyst_beetroot` | Wall/floor/ceiling `CropBlock` (`age` 0–3, `facing`, light 2 at age 3). Planted on `#farmers_spell:amethyst_beetroot_plantable` (`amethyst_block`, `budding_amethyst`, `calcite`). Drops `amethyst_beetroot_seeds`, 1–2 `amethyst_beetroot`, and 1 `amethyst_shard` at age 3. Blacklisted from Kaleidoscope Cookery sickles. |
| Amethyst Beetroot Seeds | `farmers_spell:amethyst_beetroot_seeds` | Plants `amethyst_beetroot` on any sturdy face of amethyst/calcite. Harvest Sickle: 2% from grass/tall grass, 10% from vanilla beetroots. Also Botany Pots crop. |
| Frost Egg Bush | `farmers_spell:ice_egg_bush` | Ground `CropBlock` (`age` 0–3) planted with `icy_egg` on `#farmers_spell:ice_egg_bush_plantable` (dirt, grass, podzol, coarse dirt, farmland, snow block). At age 3 slows/freezes entities inside like powder snow; right-click harvests 3× `icy_egg` + 1–3 `cobweb` and resets to age 1. |
| Crate of Amethyst Beetroot | `farmers_spell:amethyst_beetroot_crate` | Storage block (9× `amethyst_beetroot`). |
| Crate of Goodberries | `farmers_spell:goodberry_crate` | Storage block (9× `goodberry`). Compostable (1.0). |
| Crate of Frost Eggs | `farmers_spell:icy_egg_crate` | Slab storage block (`SlabBlock`, 6× `icy_egg`). |

### Placeable feasts, pies, and served portions

| Name | ID | Stats, effects & obtain |
| --- | --- | --- |
| Bowl of Gluttonous Hodgepodge | `farmers_spell:bowl_of_glutton_hotchpotch` | nutrition 32, saturation 64; Nourishment (5m), Smoke-Quenched Golden Plate IV (5m); Obtain: Served from placed `farmers_spell:glutton_hotchpotch` with `minecraft:bowl` |
| Bowl of Oak-Skin Pumpkin Soup | `farmers_spell:bowl_of_pumpkin_soup` | nutrition 20, saturation 24; Nourishment (5m), Oakskin (Iron's) VI (3m), Resistance II (3m); Obtain: Served from placed `farmers_spell:pumpkin_soup` with `minecraft:bowl` |
| Bowl of Sage Chicken | `farmers_spell:bowl_of_saingezi_chicken` | nutrition 30, saturation 60; Nourishment (5m), Hastened (Iron's) VIII (5m), Sanctified Coating II (5m); Obtain: Served from placed `farmers_spell:saingezi_chicken` (2×2 feast, 4 bowls) with `minecraft:bowl` |
| Dragon-Skin Aspic | `farmers_spell:dragonskin_aspic` | placeable / drinkable; placeable feast; serves `dragonskin_aspic_slice`; Obtain: Arcane Pot |
| Slice of Dragon-Skin Aspic | `farmers_spell:dragonskin_aspic_slice` | nutrition 16, saturation 25.6; Nourishment (5m), Evasion (Iron's) V (1m); Obtain: Served from placed `farmers_spell:dragonskin_aspic` with `minecraft:bowl` |
| Golden Eden Apple Tart | `farmers_spell:eden_apple_tart` | placeable / drinkable; placeable sparkling pie; cut → 4 slices; Obtain: Shaped craft |
| Slice of Golden Eden Apple Tart | `farmers_spell:eden_apple_tart_slice` | nutrition 6, saturation 2.4; Fortify (Iron's) VI (2m), Instant Health III, Sanctified Coating II (5m); Obtain: Cutting board (`farmers_spell:eden_apple_tart`) |
| Gluttonous Hodgepodge | `farmers_spell:glutton_hotchpotch` | placeable / drinkable; placeable feast; serves `bowl_of_glutton_hotchpotch`; Obtain: Arcane Pot (scroll: `farmers_spell:gluttony`) |
| Goodberry Pie | `farmers_spell:goodberry_pie` | placeable / drinkable; placeable pie; cut → 4 slices; Obtain: Shaped craft |
| Slice of Goodberry Pie | `farmers_spell:goodberry_pie_slice` | nutrition 6, saturation 2.4; Druidic Mending I (3m), Regeneration II (20s); Obtain: Cutting board (`farmers_spell:goodberry_pie`) |
| Icebreaker Cream Sandwich Boat | `farmers_spell:icebergcream_sandwich` | nutrition 8, saturation 12; Resistance II (3m), Water Breathing I (8m), Frostveil III (5m); Obtain: Served from placed `farmers_spell:icebreaker_bread` stages 2–8 (empty hand) |
| Icebreaker Bread Boat | `farmers_spell:icebreaker_bread` | placeable / drinkable; 2-block feast; stages 0–1 serve `icebergcream` (bowl), 2–8 serve `icebergcream_sandwich`; Obtain: Shaped craft |
| Oak-Skin Pumpkin Soup | `farmers_spell:pumpkin_soup` | placeable / drinkable; placeable feast; serves `bowl_of_pumpkin_soup`; Obtain: Arcane Pot |
| Red Velvet Cake | `farmers_spell:red_velvet_cake` | placeable / drinkable; placeable (8 bites); cut → 7 slices; Obtain: Shaped craft |
| Slice of Red Velvet Cake | `farmers_spell:red_velvet_cake_slice` | nutrition 2, saturation 0.6; Vigor (Iron's) V (5m); Obtain: Cutting board (`farmers_spell:red_velvet_cake`) |
| Sage Chicken | `farmers_spell:saingezi_chicken` | placeable / drinkable; 2×2 feast; serves 4× `bowl_of_saingezi_chicken`; Obtain: Arcane Pot |

### Dishes, ingredients, and sweets

| Name | ID | Stats, effects & obtain |
| --- | --- | --- |
| Amethyst Burger | `farmers_spell:amethyst_burger` | nutrition 20, saturation 32; Hastened (Iron's) III (3m), Cleansed I (1m), Angel Wings (Iron's) I (30s); Obtain: Shapeless craft |
| Amethyst Mooncake | `farmers_spell:amethyst_mooncake` | nutrition 10, saturation 16; Cleansed I (3m); Obtain: Arcane Pot |
| Amethyst Sugar | `farmers_spell:amethyst_sugar` | nutrition 6, saturation 7.2; Cleansed I (1m); Obtain: Arcane Pot |
| Crimson Tofu | `farmers_spell:blood_tofu` | nutrition 6, saturation 7.2; Vigor (Iron's) II (8m); Obtain: Arcane Pot ×2 |
| Sacred Cheese Baked Potato | `farmers_spell:butter_potato` | nutrition 16, saturation 25.6; Nourishment (3m), Sanctified Coating II (5m), Hastened (Iron's) VIII (3m); Obtain: Arcane Pot ×3 |
| Shimmer Cross Bun | `farmers_spell:ceric_cross_bun` | nutrition 12, saturation 19.2; Hastened (Iron's) VIII (3m), Cleansed I (3m), Angel Wings (Iron's) I (1m); Obtain: Arcane Pot ×2 |
| Cinder-Seared Ham | `farmers_spell:cinderoous_ham` | nutrition 24, saturation 36; Smoke-Quenched Golden Plate III (8m); Obtain: 50% drop when `irons_spellbooks:citadel_keeper` kills a `minecraft:pig` |
| Cinder Spicy Hotpot | `farmers_spell:cinderous_hotpot` | nutrition 24, saturation 36; Nourishment (3m), Smoke-Quenched Golden Plate III (5m); Obtain: Arcane Pot |
| Cleric's Heart | `farmers_spell:cleric_heart` | nutrition 4, saturation 0.8; Instant Health III; Obtain: Arcane Pot ×3 |
| Dragon-Skin Blackhole Pizza | `farmers_spell:dragon_pizza` | nutrition 32, saturation 51.2; Evasion (Iron's) V (1m); Obtain: Arcane Pot |
| Eden Baked Apple | `farmers_spell:eden_baked_apple` | nutrition 6, saturation 7.2; Fortify (Iron's) VI (2m), Instant Health III; Obtain: Arcane Pot |
| Charged Gummy Candy | `farmers_spell:energized_candy` | nutrition 6, saturation 7.2; Charged (Iron's) III (2m), Cleansed I (3m); Obtain: Arcane Pot |
| Charged Caramel | `farmers_spell:energized_caramel` | nutrition 4, saturation 4; Charged (Iron's) III (30s), Cleansed I (3m); Obtain: Arcane Pot ×6 (scroll: `irons_spellbooks:lightning`) |
| Pan-Fried Frost Egg | `farmers_spell:fired_ice_egg` | nutrition 4, saturation 2.56; Obtain: Arcane Pot |
| Foodgeist Cheese | `farmers_spell:foodgeist_cheese` | nutrition 6, saturation 7.2; Obtain: Arcane Pot; Foodgeist gift (50%) |
| Frosted Tamago Sushi | `farmers_spell:frosted_tamago_sushi` | nutrition 14, saturation 27.4; Obtain: Shapeless craft ×2 |
| Gilded Divine Sauce | `farmers_spell:gilded_divine_sauce` | nutrition 0, saturation 0; Sanctified Coating I (5m); Obtain: Arcane Pot ×4 |
| Gilded Divine Ice Cream | `farmers_spell:glided_divine_ice_cream` | nutrition 6, saturation 5.04; always edible, Sanctified Coating III (5m); Obtain: Arcane Pot |
| Goodberry Muffin | `farmers_spell:goodberry_muffin` | nutrition 10, saturation 16; Druidic Mending I (3m), Cleansed I (3m), Regeneration II (30s); Obtain: Arcane Pot ×2 |
| Hogskin Sausage | `farmers_spell:hogskin_sausage` | nutrition 20, saturation 30; Nourishment (3m), Fire Resistance I (3m); Obtain: Arcane Pot |
| Iceberg Cream | `farmers_spell:icebergcream` | nutrition 6, saturation 1.2; Frostveil I (5m), Resistance I (3m); Obtain: Arcane Pot (scroll: `irons_spellbooks:ice`); Also served from `icebreaker_bread` stages 0–1 with `minecraft:bowl` |
| Frost Egg | `farmers_spell:icy_egg` | nutrition 6, saturation 2.4; places `ice_egg_bush`; Obtain: Shapeless craft ×6; Stray (5%), Ice Spider (100%); harvest `ice_egg_bush` |
| Mithril Cheese | `farmers_spell:mithril_cheese` | nutrition 6, saturation 7.2; Obtain: Shaped craft; Foodgeist gift (12.5%) |
| Thunder Puff | `farmers_spell:paofu` | nutrition 8, saturation 12.8; Charged (Iron's) III (2m30s), Speed I (1m30s); Obtain: Arcane Pot ×2 |
| Boreal Salmon Burger | `farmers_spell:salmon_burger` | nutrition 10, saturation 16; Strength III (5m), Frostveil I (3m); Obtain: Shapeless craft |
| Snow Tart | `farmers_spell:snowy_tart` | nutrition 10, saturation 16; Cleansed I (3m), Frostveil I (3m), Frostbitten Strikes (Iron's) XI (1m); Obtain: Arcane Pot ×4 |
| Thundercloud Cotton Candy | `farmers_spell:thunder_cotton_candy` | nutrition 6, saturation 6; Charged (Iron's) V (2m), Speed II (1m); Obtain: Arcane Pot (scroll: `irons_spellbooks:lightning`) |
| Vex Gingerbread | `farmers_spell:vex_ginger` | consumable (non-food item, 32t use); summons 3× `irons_spellbooks:summoned_vex` (5m); Obtain: Loot from `irons_spellbooks:archevoker` (2–3, player kill) |
| Wine-Braised Beef Stew | `farmers_spell:wine_beef_stew` | nutrition 24, saturation 36; Nourishment (3m), Vigor (Iron's) V (5m); Obtain: Arcane Pot |
| Red Wine Blood Risotto | `farmers_spell:wine_rice` | nutrition 24, saturation 36; Nourishment (3m), Vigor (Iron's) V (5m); Obtain: Arcane Pot |
| Sanctified Butter | `farmers_spell:wsip_butter` | nutrition 4, saturation 4.8; sneak-right-click throws `butter_projectile`; Obtain: Arcane Pot ×4 (scroll: `irons_spellbooks:holy`) |

### Drinks and frozen treats

| Name | ID | Stats, effects & obtain |
| --- | --- | --- |
| Amethyst Tequila | `farmers_spell:amethyst_tequila` | nutrition 0, saturation 0; always edible, Nausea V (5s), Cleansed I (3m); Obtain: Alchemist Cauldron brew (`irons_spellbooks:potion`); Create filling |
| Arcane Hot Cocoa | `farmers_spell:arcane_cocoa` | nutrition 0, saturation 0; always edible; +15% max mana; clears harmful effects; Obtain: Arcane Pot |
| Butter Beer | `farmers_spell:butter_beer` | nutrition 0, saturation 0; always edible, Fortify (Iron's) V (3m), Angel Wings (Iron's) I (2m); +10% max mana; Obtain: Arcane Pot |
| Catacomb Wine | `farmers_spell:catacombs_wine` | nutrition 0, saturation 0; always edible, Nausea IV (5s), Vigor (Iron's) III (3m); Obtain: Alchemist Cauldron brew (`irons_spellbooks:blood`); Create filling; 15% (1–4) in `irons_spellbooks:chests/catacombs/wall_loot` |
| Evasion Latte | `farmers_spell:evasion_milk` | nutrition 0, saturation 0; always edible, Evasion (Iron's) V (1m), Slow Falling I (1m); +15% max mana; Obtain: Arcane Pot |
| Frost Ice Cream Bucket | `farmers_spell:frosted_ice_cream_bucket` | nutrition 12, saturation 10.1; always edible, Frostveil I (3m); eating sets half freeze ticks; use-on places `fufu` (returns bucket); Obtain: Arcane Pot (scroll: `irons_spellbooks:ice`) |
| Frost Shaved Ice Cup | `farmers_spell:frosted_shaved_ice` | nutrition 6, saturation 4.32; always edible, Frostveil I (5m), Frostbitten Strikes (Iron's) XI (5m); Obtain: Shapeless craft |
| Goodberry Juice | `farmers_spell:goodberry_juice` | nutrition 0, saturation 0; always edible, Druidic Mending I (3m), Gluttony (Iron's) V (5m); +10% max mana; Obtain: Arcane Pot |
| Holy Milkshake | `farmers_spell:holy_milkshake` | nutrition 6, saturation 4.32; always edible, Sanctified Coating II (5m); Obtain: Shapeless craft ×3 |
| Spiderfang Ice Wine | `farmers_spell:ice_venom_wine` | nutrition 0, saturation 0; always edible, Nausea V (5s), Frostveil III (8m), Frostbitten Strikes (Iron's) XI (8m); Obtain: Alchemist Cauldron brew (`irons_spellbooks:ice_venom`); Create filling |
| Ink Beer | `farmers_spell:ink_beer` | nutrition 0, saturation 0; always edible, Darkness I (5s), Planar Sight (Iron's) I (10m); +50% max mana; Obtain: Wandering Trader generic trade (`6x irons_spellbooks:arcane_essence`, max 4) |
| Thunderclaw | `farmers_spell:mozhao` | nutrition 0, saturation 0; always edible, Charged (Iron's) V (30s), Speed II (1m); +15% max mana; Obtain: Arcane Pot |
| Permafrost Popsicle | `farmers_spell:permafrost_popsicle` | nutrition 0, saturation 0; always edible, Frostveil II (45s), Resistance II (45s); infinite (20s CD), +25% max mana; Obtain: Shaped craft |
| Pumpkin Juice | `farmers_spell:pumpkin_juice` | nutrition 0, saturation 0; always edible, Nourishment (3m), Oakskin (Iron's) III (3m); +5% max mana; Obtain: Arcane Pot ×2 |

### Additional recipe note

`data/farmers_spell/recipe/alchemist_cooking/oakskin_elixir.json` adds an Arcane Cooking Pot recipe outputting `irons_spellbooks:oakskin_elixir`. `data/farmers_spell/recipe/smelting/netherite_scrap.json` smelts `farmers_spell:ember_block` into `minecraft:netherite_scrap` in 1200t.

## In this pack

- **Distribution rule**: listed in `docs/mods/rules.md` (line 55) as `allowModDistribution = false` on CurseForge.
- **Pack config (`farmers_spell-common.toml`)**: uses defaults — `phantomLootMaxHp = 100.0`, `phantomLootOncePerMob = true` (no pack override under `pack/config/`).
- **AttributeFix runtime configs**: default untouched ranges (`modify_range = false`) generated for `farmers_spell:{gluttony_magic_resist,gluttony_spell_power}` (`-100..100`), `additional_attributes/school/farmers_spell/gluttony.json` (`0..100`), and `additional_attributes/innate_spell/farmers_spell/{bad_apple,chaos_slash,goodberry,pan,phantom_loot,preserve_circle,seal_coat,white_case_bloom}.json` (`0..100`).
- **Orphan-loot stub**: `pack/global_packs/required_data/lead-leylines-orphan-loot/data/farmers_spell/loot_table/rewards/foodgeist_satisfied.json` is an empty loot table (`{"type": "minecraft:empty"}`). In this build (`1.0.7.1-1.21.1`), `FoodgeistEntity` rolls `farmers_spell:gameplay/foodgeist_gift` and the `food_shaman` advancement rewards `farmers_spell:rewards/tiramisu_book`; nothing references `rewards/foodgeist_satisfied`.
- **Pack runtime integrations**: `ars_unification` auto-generates cutting recipes mirroring all 5 pie/cake/book cutting recipes; `create_dragons_plus` adds sandpaper polishing `farmers_spell:ember_block` → `farmers_spell:polished_ember_block`.
- **Global loot modifiers** (7 entries): `archevoker_loot_modifier` (`vex_ginger`), `catacombs_wine_loot_modifier` (`catacombs_wine` via `irons_spellbooks:append_loot`), `cinderous_vault_modifier` (`hell_knife`), `citadel_keeper_loot_modifier` (`decrepit_scrap`), `ice_spider_loot_modifier` (`icy_egg`), `stray_loot_modifier` (`icy_egg`), `wheat_book_chest_modifier` (`wheat_book`).

### Problems found

- **Unobtainable decorative block**: `farmers_spell:chiseled_ember_block` has a block loot table (self-drop) but 0 crafting/stonecutting recipes and 0 chest/mob loot sources.
- **Frying Pan duration bug (`PanEntity.java`)**: `PanSpell.getEffectDuration` returns `600` (displayed in tooltip as 30s ticks), and `PanEntity.performDamage()` multiplies it by `20` again — inflicting `12,000` ticks (10 minutes) of `claw_break` per hit.
- **Foodgeist combat-check clock mismatch (`FoodgeistEntity.java`)**: blessing cooldown check compares `level.getGameTime()` against `player.getLastHurtByMobTimestamp()` (which counts `player.tickCount`, not world game time), so in older worlds the check treats players as out of combat immediately.
- **Foodgeist rare-gift particle bug (`FoodgeistEntity.java`)**: `giveGiftsToPlayer()` checks `gift.is(Items.NETHERITE_SCRAP)` for soul particles, though `gameplay/foodgeist_gift.json` only rolls `mithril_cheese` (12.5%) and never netherite scrap.
- **Effect lang/code mismatches (`EffectsEventHandler.java` & `en_us.json`)**: `golden_armor` tooltip claims Resistance with a "Flameward Ring" (not implemented); `druid_heal` says "Venom Ring" (code checks `irons_spellbooks:poisonward_ring`); `seal_oil` says "lowering attack and spell cast speed" (code applies `−0.25` Iron's `COOLDOWN_REDUCTION`, not `CAST_TIME_REDUCTION`); `magical_ingredient` says "and moves slower" (only slows when combined with `claw_break`).
- **Swapped cutting recipe filenames**: `cutting/eden_apple_tart_slice.json` cuts `goodberry_pie` into `goodberry_pie_slice`, while `cutting/goodberry_pie_slice.json` cuts `eden_apple_tart` into `eden_apple_tart_slice`. Recipes work in-game; `ars_unification` mirrors the swapped names.
- **Outdated/contradictory tooltips & unused keys**: EMI tooltip for `cinderoous_ham` claims it comes from feeding Foodgeists (code drops 50% from `citadel_keeper` killing pigs, matching JEI); `butter` advancement describes phantoms turning into butter (actually crafted in Arcane Pot); `message.farmers_spell.cast_error_scroll` claims `white_case_bloom` cannot be cast from a scroll (no code restriction exists); `butter_chicken` and `bowl_of_dragon_skin_aspic` have unused textures/models/lang keys; `en_us.json` still marks `item.farmers_spell.icebreaker_bread` as `(WIP)`.
- **Offhand use bug**: `ButterItem`, `PermafrostPopsicle`, and `VexGinger` call `player.getMainHandItem()` instead of `player.getItemInHand(hand)` inside `use()`.
- **Client GeckoLib asset warnings**: `assets/farmers_spell/geo/item/cherry_spoon.geo.json` uses `format_version: "1.21.110"` (unsupported by GeckoLib 4.9.3; model fails to load — logged in `docs/mods/known-client-asset-issues.md`). `assets/farmers_spell/animations/gluttony_chef_armor_animation.json` uses `_animation.json` instead of `.animation.json`.
- **Stale 1.20.1 empty directories & duplicate tag entry**: jar contains empty plural directories (`data/farmers_spell/{advancements,loot_tables,recipes}/`, `data/irons_spellbooks/tags/items/`, `data/minecraft/tags/blocks/`, nested `loot_table/loot_tables/`, `recipe/recipes/`), and `foodgeist_food.json` lists `farmers_spell:butter_potato` twice.
- **Stale pack doc note**: `docs/mods/phase2-followups.md` treats the 1 `farmers_spell` empty stub in `lead-leylines-orphan-loot` (`rewards/foodgeist_satisfied.json`) as load-bearing; in the current jar it is unreferenced.

## Technical behaviour

- **Mixins (`farmers_spell.mixins.json`)**: common — `LivingEntityMixin` (`@ModifyVariable` on `LivingEntity.travel`, sets friction `0.98F` when `seal_oil` is active), `CreativeModeTabAccessor`, `CreativeModeTabMixin` (custom section layout for the mod's creative tab). Client — `CreativeModeInventoryScreenMixin`, `CustomCreativeSlotMixin`, `ItemPickerMenuMixin` (renders collapsible section banners in the creative inventory).
- **Events**: `EffectsEventHandler` (effect immunities, mana regen, damage/healing hooks, armor/cooldown attribute sync, ring eating-speed doubling), `FoodgeistStoveSummonHandler` (sneak-right-click `cinderous_stove` summon), `KeeperKillHandler` (`citadel_keeper` killing pig → 50% `cinderoous_ham`), `WanderingTradesHandler` (generic trade `6x arcane_essence` → `ink_beer`), `ItemTooltipEventHandler` (shift-description tooltips).
- **Advancement triggers**: `farmers_spell:{blaze_scroll,butter_hit,foodgeist_satisfied,miku_fufu,phantom_loot}`.
- **Networking**: `BadApplePacket` / `BadAppleInstance` (syncs Bad Apple music/entity state).
- **Data maps**: `data/neoforge/data_maps/item/compostables.json` (`goodberry`: 0.3, `goodberry_crate`: 1.0).
- **Recipes in jar (117 total)**: 38 `farmers_spell:alchemist_cooking`, 26 `crafting_shaped`, 18 `crafting_shapeless`, 6 `farmersdelight:cutting`, 1 `smelting`, 12 `irons_spellbooks:alchemist_cauldron_*`, 8 `create:{emptying,filling}`, 4 `botanypots:block_derived_*`.

## Integrations

- **[Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md)**: required dependency (`[1.21.1-3.16.0,)`); registers Gluttony school/spells/attributes/upgrade orb, scroll slot integration, Alchemist Cauldron fluid recipes, mob/chest loot modifiers, and ring synergies (`poisonward_ring`, `visibility_ring`).
- **[Farmer's Delight](farmers-delight.md)**: required dependency (`[1.3.2,)`); pot/stove/cabinet subclasses, `ConsumableItem`/`DrinkableItem`, cutting board recipes, heat source tag, Nourishment/Comfort ring synergies.
- **[GeckoLib](geckolib.md)**: required dependency (`[4.9.2,)`); renders `foodgeist`, `pan`, `chaos_slash`, `gluttony_chef_armor`, `cherry_spoon`, and `iris_fork` (note `cherry_spoon.geo.json` and `gluttony_chef_armor_animation.json` warnings).
- **[Curios](curios.md)**: tags rings (`#curios:ring`) and spellbooks (`#curios:spellbook`).
- **[Botany Pots](botany-pots.md)**: adds `amethyst_beetroot_seeds` crop and `calcite` / `amethyst_block` / `budding_amethyst` soils.
- **[Create](create.md) / [Create: Dragons Plus](create-dragons-plus.md)**: 4 `emptying` and 4 `filling` fluid recipes in jar; runtime `sandpaper_polishing` for `ember_block` → `polished_ember_block`.
- **[Ars Unification](ars-unification.md)**: generates mirrored `ars_unification:cut/farmers_spell/cutting/*` recipes.
- **Kaleidoscope Cookery**: blacklists `farmers_spell:amethyst_beetroot` from `#kaleidoscope_cookery:sickle_harvest_blacklist`.
- **JEI / EMI**: registers Arcane Cooking recipe category and item info tooltips.

## Evidence

- `pack/mods/farmers-spell.pw.toml` — `farmers-spell-n-spellbook-1.0.7.1-1.21.1.jar`, `sha1:ce0ab69210e38da89aabc6f1a0993c6526b30517`, CurseForge project `1631240` / file `9419045`, `side = "both"`.
- Jar metadata (`META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `farmers_spell.mixins.json`) and `assets/farmers_spell/{geo,animations,lang}/`.
- Decompiled sources under `.cache/mod-reference/src/farmers-spell/main/` (`ModItems`, `ModBlocks`, `ModFoods`, `ModEntities`, `ModFluids`, `ModSpells`, `spells/*`, `effects/*`, `entity/*`, `event/*`, `block/*`, `item/*`, `mixins/*`).
- Jar data (`data/farmers_spell/`, `data/botanypots/`, `data/neoforge/`, `data/c/`, `data/curios/`, `data/farmersdelight/`, `data/irons_spellbooks/`, `data/kaleidoscope_cookery/`), `docs/mods/reference/data/farmers-spell.tsv` (128 rows / 123 unique IDs), and `.cache/mod-reference/kit/lang/farmers-spell.json`.
- Pack files & runtime data: `pack/global_packs/required_data/lead-leylines-orphan-loot/data/farmers_spell/loot_table/rewards/foodgeist_satisfied.json`, `.cache/mod-reference/server-config/farmers_spell-common.toml`, `.cache/mod-reference/server-config/attributefix/**`, `docs/mods/rules.md`, `docs/mods/phase2-followups.md`, `docs/mods/known-client-asset-issues.md`, and `scripts/mod_reference.py show` checks.
