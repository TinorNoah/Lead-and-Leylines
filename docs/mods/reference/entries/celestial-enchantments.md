+++
path = "mods/celestial-enchantments.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Celestial Enchantments

Adds 84 custom enchantments (including 9 curses), 3 harmful mob effects, the Celestial Enchanting Table, and 3 tiered catalysts for applying them.
Enchantment combat hooks run through L2 Damage Tracker and depend on Celestial Core utilities, with optional Celestial Artifacts synergy via the Chaotic Pendant.

## Resources, machines and logistics

All 4 items/blocks belong to the Celestial Core creative tab (`CelestialCore.TAB`). Crafting ingredients use three item tags referencing [Celestial Core](celestial-core.md) and optional [Celestial Artifacts](celestial-artifacts.md) drops.

| Name | ID | Crafting & role |
| --- | --- | --- |
| Celestial Enchanting Table | `celestial_enchantments:celestial_enchanting_table` | Shaped: `" B " / "TRT" / "OOO"` (`minecraft:enchanted_book`, `minecraft:redstone_block`, `celestial_enchantments:basic_celestial_catalyst`, `minecraft:crying_obsidian`). Pickaxe-mineable (`needs_diamond_tool`), self-drops via `celestial_enchantments:blocks/celestial_enchanting_table`. Only survival source of Celestial Enchantments. |
| Basic Celestial Catalyst | `celestial_enchantments:basic_celestial_catalyst` | Shapeless: `#c:gems/lapis`, `minecraft:redstone`, `#c:ingots/gold`, `minecraft:amethyst_shard`, `#celestial_enchantments:basic_ingredients`. Fuels tier 1 (Basic) table button. |
| Advanced Celestial Catalyst | `celestial_enchantments:advanced_celestial_catalyst` | Shapeless: 2× `celestial_enchantments:basic_celestial_catalyst`, `#c:gems/diamond`, `#celestial_enchantments:advanced_ingredients`. Fuels tier 2 (Advanced) and lower buttons. |
| Legendary Celestial Catalyst | `celestial_enchantments:legendary_celestial_catalyst` | Shapeless: 2× `celestial_enchantments:advanced_celestial_catalyst`, `minecraft:netherite_scrap`, `#celestial_enchantments:legendary_ingredients`. Fuels tier 3 (Legendary) and lower buttons. |

Catalyst ingredient tags resolved at runtime (`.cache/mod-reference/runtime/tags_item.json`):
- `#celestial_enchantments:basic_ingredients` (6): `celestial_core:treasure_fragment`, `celestial_core:void_essence`, `celestial_core:fire_essence`, `celestial_core:ocean_essence`, `celestial_core:death_essence`, `celestial_artifacts:the_end_dust`.
- `#celestial_enchantments:advanced_ingredients` (4): `celestial_core:midnight_fragment` (listed twice in jar JSON), `celestial_core:shulker_scrap`, `celestial_core:warden_sclerite`, `celestial_artifacts:nebula_cube`.
- `#celestial_enchantments:legendary_ingredients` (3): `celestial_core:heart_fragment`, `celestial_core:pure_nether_star`, `celestial_core:soaring_wings`.

## Abilities and progression

Every enchantment sets `discoverable = false` / `isTreasure() = true` in `EnchLevel`, and none are added to vanilla enchanting table, villager trade, or loot tags. All values below reflect default server config (`celestial_enchantments-server.toml`); `lv` is enchantment level (capped at `max_level` in `IEnchUtils`). Note that 4 custom `supported_items` tags (`ce:axe`, `ce:bow_and_crossbow`, `ce:hoe`, `ce:shield`) are empty at runtime, affecting 12 enchantments.

### Mob effects

All 3 effects are `MobEffectCategory.HARMFUL` with color `16750848`. When applied by this mod's enchantments, `EnchEffectEntry` hides particles and HUD icons for `celestial_enchantments:` effects.

| Name | ID | Effect |
| --- | --- | --- |
| Corruption | `celestial_enchantments:corruption` | Attribute modifier `celestial_enchantments:soul_shatter`: `-3.0` `minecraft:generic.armor` (`ADD_VALUE`) per level. Applied by `corruption_body`. |
| Destructed | `celestial_enchantments:destructed` | Intended to set `invulnerableTime = 0` in `applyEffectTick`, but does not override `shouldApplyEffectTickThisTick` (see Problems found). Applied by `destruction_crack`. |
| Suppressed | `celestial_enchantments:suppressed` | Cancels `LivingHealEvent` in `CEMiscEventHandler`. Applied by `suppression_blade`. |

### Weapon enchantments (22)

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Cluster Awareness | `celestial_enchantments:cluster_awareness` | 3 | Basic / Shredding | `weapon` | `+3%*lv` base damage per other same-type entity within 12 blocks (vertical ±2) of the attacker. |
| Death Blade | `celestial_enchantments:death_blade` | 5 | Legendary (45+) / Master | `weapon` | Adds `0.8%*lv` of the target's max health as extra damage. |
| Destruction Crack | `celestial_enchantments:destruction_crack` | 3 | Legendary (45+) / Infused | `weapon` | Applies `celestial_enchantments:destructed` for `5*lv` s (no icon/particles; see Problems found). |
| Fatal Blow | `celestial_enchantments:fatal_blow` | 3 | Advanced / Shredding | `weapon` | `+0.25*lv` `l2damagetracker:crit_dmg` (`ADD_VALUE`) in main hand. |
| Fierce Slash | `celestial_enchantments:fierce_slash` | 3 | Basic / Blade | `weapon` | `+8%*lv` base damage when hitting the same `lastHurtMob` target again. |
| Hand of Thief | `celestial_enchantments:hand_of_thief` | 1 | Advanced / Infused | `weapon` | Sets all `EquipmentSlot` drop chances to `1.0` on killed `Mob` targets. |
| Hidden Blade | `celestial_enchantments:hidden_blade` | 3 | Basic / Blade | `weapon` | `+10%*lv` base damage while the attacker has Invisibility. |
| Knight Slash | `celestial_enchantments:knight_slash` | 3 | Basic / Blade | `weapon` | `+15%*lv` base damage while riding a mount/passenger. |
| Light Armor Killer | `celestial_enchantments:light_armor_killer` | 3 | Advanced / Shredding | `weapon` | `+25%*lv` base damage vs targets with `<= 8` armor. |
| Magic Blade | `celestial_enchantments:magic_blade` | 3 | Legendary / Master | `weapon` | Schedules bonus `magic` damage equal to `20%*lv` of final damage. |
| Misfortune Blade | `celestial_enchantments:misfortune_blade` | 3 | Basic / Blade | `weapon` | `+12%*lv` base damage against targets with Poison. |
| Quenched Blade | `celestial_enchantments:quenched_blade` | 3 | Advanced / Master | `weapon` | Extinguishes burning targets; `+0.8%*lv` base damage per remaining fire second (capped at 60 s). |
| Quick Step Puncture | `celestial_enchantments:quick_step_puncture` | 5 | Advanced / Shredding | `weapon` | While sprinting: `+16%*lv` base damage and `0.3*lv` knockback. |
| Revenge | `celestial_enchantments:revenge` | 3 | Advanced / Blade | `weapon` | `+8%*lv` base damage against the attacker's `lastAttacker`. |
| Shadow Touch | `celestial_enchantments:shadow_touch` | 5 | Legendary / Master | `weapon` | When block light at the user is `<= 5`, schedules `2*lv` extra `abyss` damage (`LightLayer.BLOCK` only). |
| Suppression Blade | `celestial_enchantments:suppression_blade` | 3 | Legendary / Infused | `weapon` | Applies `celestial_enchantments:suppressed` for `10*lv` s, canceling `LivingHealEvent`. |
| Unstable Blade | `celestial_enchantments:unstable_blade` | 3 | Basic / Blade | `weapon` | `10%*lv` chance to add `+25%*lv` base damage. |
| Upward Pick | `celestial_enchantments:upward_pick` | 3 | Basic / Infused | `weapon` | Inflicts Levitation (amp `lv-1`, `1*lv` s). |
| Vampire Slash | `celestial_enchantments:vampire_slash` | 5 | Advanced / Infused | `weapon` | Heals `10%*lv` of final damage dealt. |
| Void Chain | `celestial_enchantments:void_chain` | 3 | Legendary / Master | `weapon` | Deals `10%*lv` of final damage as `abyss` damage to all other `LivingEntity` targets within 6 blocks (vertical ±2) of the **user** (excludes `minecraft:sweeping_edge`). |
| Withering Blade | `celestial_enchantments:withering_blade` | 3 | Basic / Infused | `weapon` | Inflicts Wither (amp `lv-1`, `2*lv` s). |
| Words of Wisdom | `celestial_enchantments:words_of_wisdom` | 3 | Advanced / Master | `weapon` | `+0.2%*lv` base damage per player XP level (capped at 300 levels). |

### Armor enchantments (34)

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Abyssal Contact | `celestial_enchantments:abyssal_contact` | 4 | Basic (Double-Edge) / Shelter | `armor` | Double-edge: reduces `BYPASSES_ENCHANTMENTS` damage by `6%*lv` but increases other non-`BYPASSES_INVULNERABILITY` damage by `12%*lv`. |
| Celestial Shelter | `celestial_enchantments:celestial_shelter` | 1 | Legendary (45+) / Shelter | `chest_armor` | Caps any single non-enchantment-bypassing hit at `25%` of max HP. |
| Corrupt Scholar | `celestial_enchantments:corrupt_scholar` | 3 | Basic (Double-Edge) / Experience | `head_armor` | Double-edge: `+80%*lv` XP pickup, with `25%*lv` chance to apply Poison, Wither, or Weakness (5 s). |
| Corruption Body | `celestial_enchantments:corruption_body` | 5 | Basic / Reactive | `leg_armor` | On direct hit, inflicts `celestial_enchantments:corruption` (amp `lv-1`, 30 s, no icon/particles). |
| Death Hatred | `celestial_enchantments:death_hatred` | 3 | Basic / Death | `chest_armor` | On player death, deals `15*lv` `magic` damage to `Enemy` entities within 6 blocks. |
| Death Pact | `celestial_enchantments:death_pact` | 5 | Basic (Double-Edge) / Death | `chest_armor` | Double-edge: on player death, checks other players within 12 blocks wearing Death Pact; **code is inverted** — `20%*lv` chance **kills** them instead of buffing, otherwise grants Resistance II, Absorption III, Strength II, Speed III (`10*lv` s). |
| Destroy Resonance | `celestial_enchantments:destroy_resonance` | 3 | Legendary / Reactive | `armor` | When hit (unless `BYPASSES_COOLDOWN`), schedules `10%*lv` of final damage with the same `DamageSource` to monsters within 6 blocks (respects `AVOIDS_GUARDIAN_THORNS`). |
| Dimension Explorer | `celestial_enchantments:dimension_explorer` | 3 | Basic / Coating | `foot_armor` | On dimension change, grants Luck, Strength, and Haste (amp `lv-1`, 60 s). |
| Dolphin Assimilation | `celestial_enchantments:dolphin_assimilation` | 1 | Basic / Coating | `leg_armor` | When in water or rain, refreshes Dolphin's Grace I. |
| Echo Effect | `celestial_enchantments:echo_effect` | 3 | Legendary (45+) / Shelter | `leg_armor` | Server player lethal-hit guard: cancels killing damage, heals `5%*lv` max HP, 600 s cooldown stored via L2 `ConditionalData` (shows cooldown on tooltip). |
| Eyes in the Shadows | `celestial_enchantments:eyes_in_the_shadows` | 1 | Basic / Coating | `head_armor` | Grants Night Vision when `CCUtils.getLight <= 5` (refreshed every 4 ticks). |
| Fireproof Boots | `celestial_enchantments:fireproof_boots` | 1 | Basic / Coating | `foot_armor` | Cancels `HOT_FLOOR` damage and reduces `IS_FIRE` damage by `85%`. |
| Flame Strike | `celestial_enchantments:flame_strike` | 5 | Basic / Reactive | `armor` | Sets direct attackers' fire ticks to `2*lv` **ticks** (missing `*20`; lang says seconds). Excludes `minecraft:thorns`. |
| Fleet of Foot | `celestial_enchantments:fleet_of_foot` | 3 | Advanced / Coating | `foot_armor` | `+10%*lv` `movement_speed` (`ADD_MULTIPLIED_BASE`) on feet slot. |
| Frost Thorns | `celestial_enchantments:frost_thorns` | 5 | Advanced / Reactive | `armor` | On direct hit, inflicts Slowness (amp `lv-1`, `2*lv` s) and deals `1*lv` freeze damage (unless `AVOIDS_GUARDIAN_THORNS`). Excludes `minecraft:thorns`. |
| Gift of Thunder God | `celestial_enchantments:gift_of_thunder_god` | 3 | Advanced / Coating | `chest_armor` | Blocks `IS_LIGHTNING` damage, heals `10%*lv` of missing HP, grants Speed and Resistance (amp `lv-1`, 10 s). |
| Have a Nice Dream | `celestial_enchantments:have_a_nice_dream` | 3 | Basic / Coating | `head_armor` | On `wakeUpAllPlayers` (`ServerLevelMixin`), grants Regeneration and Haste (amp `lv-1`, 60 s). |
| Holy Prayer | `celestial_enchantments:holy_prayer` | 3 | Advanced / Coating | `leg_armor` | When damaged while crouching, grants Regeneration (amp `lv-1`, `2*lv` s). |
| Knowledge Scholar | `celestial_enchantments:knowledge_scholar` | 3 | Basic / Experience | `head_armor` | `+10%*lv` XP pickup. |
| Leopard Assimilation | `celestial_enchantments:leopard_assimilation` | 3 | Basic (Double-Edge) / Coating | `leg_armor` | Double-edge: while sprinting, refreshes Speed (amp `lv-1`) and Hunger (amp `2*lv-1`). |
| Life Shield | `celestial_enchantments:life_shield` | 5 | Advanced / Coating | `chest_armor` | On heal, adds Absorption equal to `20%*lv` of healed amount, capped at `20%*lv` of max HP. |
| Moon Blessing | `celestial_enchantments:moon_blessing` | 2 | Basic / Coating | `head_armor` | At night, refreshes Regeneration (amp `lv-1`). |
| Origin of Life | `celestial_enchantments:origin_of_life` | 3 | Basic / Coating | `chest_armor` | On heal, `10%*lv` chance to grant either Speed or Resistance (amp `lv-1`, 5 s, 50/50 split). |
| Parting Wish | `celestial_enchantments:parting_wish` | 3 | Basic / Death | `head_armor` | On player death, heals other players within 12 blocks for `30%*lv` of their max HP. |
| Potion Affinity | `celestial_enchantments:potion_affinity` | 3 | Advanced / Coating | `leg_armor` | Multiplies duration of newly applied `MobEffectInstance` by `1 + 15%*lv` (via `MobEffectEvent.Added`). |
| Pure Body | `celestial_enchantments:pure_body` | 1 | Basic (Double-Edge) / Coating | `leg_armor` | Double-edge: continuously removes all active effects curable by `EffectCures.MILK` every 4 ticks. |
| Rabbit Assimilation | `celestial_enchantments:rabbit_assimilation` | 4 | Basic / Coating | `leg_armor` | While sneaking, refreshes Jump Boost (amp `lv-1`). |
| Rain and Dew Grace | `celestial_enchantments:rain_and_dew_grace` | 3 | Basic / Coating | `head_armor` | When in water or rain, refreshes Regeneration (amp `lv-1`). |
| Solid Armor | `celestial_enchantments:solid_armor` | 4 | Advanced / Shelter | `armor` | Below 50% HP, reduces incoming damage by `3%*lv`. |
| Sun Blessing | `celestial_enchantments:sun_blessing` | 2 | Basic / Coating | `head_armor` | During daytime, refreshes Strength (amp `lv-1`). |
| The Source of Sin | `celestial_enchantments:the_source_of_sin` | 3 | Legendary / Reactive | `chest_armor` | `10%*lv` chance on damage to redirect `lastHurtByMob`/`lastHurtMob` of entities within 3 blocks toward the attacker. |
| Trauma Absorption | `celestial_enchantments:trauma_absorption` | 5 | Legendary / Shelter | `armor` | When damaged, heals `4%*lv` of missing health. |
| Turtle Assimilation | `celestial_enchantments:turtle_assimilation` | 3 | Basic (Double-Edge) / Coating | `chest_armor` | Double-edge: while sneaking, refreshes Resistance (amp `lv-1`) and Slowness (amp `2*lv-1`). |
| Void Protection | `celestial_enchantments:void_protection` | 4 | Basic / Shelter | `armor` | Reduces `minecraft:fell_out_of_world` damage by `4%*lv`. |

### Ranged enchantments (6)

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Arrow of Traction | `celestial_enchantments:arrow_of_traction` | 3 | Basic / Dipped | `ce:bow_and_crossbow` **(empty tag)** | Teleports entities within `lv` blocks (vertical ±2) to the struck target. Bow-only hook (`ArrowLooseEvent`). |
| Arrow Storm | `celestial_enchantments:arrow_storm` | 3 | Legendary / Archery | `ce:bow_and_crossbow` **(empty tag)** | Schedules `10%*lv` of incoming damage as `magic` damage to entities within 5 blocks (vertical ±2) of target. Excludes `minecraft:power`. |
| Divine Projection | `celestial_enchantments:divine_projection` | 1 | Advanced / Archery | `ce:bow_and_crossbow` **(empty tag)** | `+3%` arrow damage per block distance between arrow owner and target. Excludes `minecraft:power`. |
| Explosive Arrow | `celestial_enchantments:explosive_arrow` | 3 | Advanced / Dipped | `ce:bow_and_crossbow` **(empty tag)** | `20%*lv` chance to trigger a strength-3 non-block-breaking explosion at arrow impact. Excludes `minecraft:flame`. |
| Lightning Arrow | `celestial_enchantments:lightning_arrow` | 3 | Basic / Dipped | `ce:bow_and_crossbow` **(empty tag)** | `25%*lv` chance to spawn lightning on the struck target. Excludes `minecraft:flame`. |
| Sharp Arrow | `celestial_enchantments:sharp_arrow` | 3 | Basic / Archery | `ce:bow_and_crossbow` **(empty tag)** | `+20%*lv` arrow damage multiplier. Excludes `minecraft:power`. |

### Shield enchantments (4)

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Constraints Shield | `celestial_enchantments:constraints_shield` | 3 | Advanced / Shielding | `ce:shield` **(empty tag)** | Stores block counter in L2 `ConditionalData`; after 4 blocks, next block schedules `20%*lv` of blocked damage as `magic` damage to attacker. |
| Holy Shield | `celestial_enchantments:holy_shield` | 3 | Basic / Shielding | `ce:shield` **(empty tag)** | On shield block, grants Absorption (amp `lv-1`, 5 s). |
| Reactive Block | `celestial_enchantments:reactive_block` | 3 | Basic / Shielding | `ce:shield` **(empty tag)** | On shield block, knocks attacker back with strength `1*lv`. |
| Scorching Shield | `celestial_enchantments:scorching_shield` | 3 | Basic / Shielding | `ce:shield` **(empty tag)** | On shield block, sets attacker fire ticks to `20*lv` **ticks** (1 s/lv, missing `*20`; lang says seconds). |

### Trident enchantments (2)

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Explosive Halberd | `celestial_enchantments:explosive_halberd` | 5 | Basic / Trident | `trident` | Thrown trident has `20%*lv` chance to trigger a level-3 explosion on target. |
| Sharp Halberd Tip | `celestial_enchantments:sharp_halberd_tip` | 5 | Basic / Trident | `trident` | `+20%*lv` damage on both melee and thrown trident hits. |

### Tool and general enchantments (7)

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Accelerate Growth | `celestial_enchantments:accelerate_growth` | 1 | Advanced / Utility (multi) | `ce:hoe` **(empty tag)** | Right-clicking a `CropBlock` applies bonemeal for `20` durability. |
| Born in Shadow | `celestial_enchantments:born_in_shadow` | 5 | Basic / Generic | `durability` | Every 10 s, repairs `1*lv` durability when `CCUtils.getLight <= 5` (any equipped slot). |
| Experience Prospector | `celestial_enchantments:experience_prospector` | 4 | Legendary (45+) / Utility (multi) | `mining` | `20%*lv` chance on block break to drop `+2*lv` bonus XP. |
| Leaf Cutting | `celestial_enchantments:leaf_cutting` | 1 | Basic / Utility (multi) | `ce:axe` **(empty tag)** | Multiplies break speed on `#minecraft:leaves` by `100.0`. |
| Moon Power | `celestial_enchantments:moon_power` | 3 | Advanced / Utility (multi) | `mining` | Scales break speed by `1 + moonFactor * 1.0` (does not scale with `lv`). |
| Photo Dynamic | `celestial_enchantments:photo_dynamic` | 3 | Basic / Utility (multi) | `mining` | `+12%*lv` break speed when `LightLayer.BLOCK >= 10` (ignores sky light). |
| Photosynthesis | `celestial_enchantments:photosynthesis` | 5 | Basic / Generic | `durability` | Every 10 s, repairs `1*lv` durability when `CCUtils.getLight >= 10` (any equipped slot). |

### Curses (9)

All 9 curses are listed in `data/minecraft/tags/enchantment/curse.json` and use `#celestial_enchantments:exclusive/curse`.

| Enchantment | ID | Max lv | Tier / Group | Target | Effect & notes |
| --- | --- | --- | --- | --- | --- |
| Cures of Corrosion | `celestial_enchantments:cures_of_corrosion` | 5 | Curse / Curse | `durability` | Typo in ID/lang ("Cures of Corrosion"); every 5 s while worn/held, deals `1*lv` durability damage down to 50% max durability. |
| Curse of Gravity | `celestial_enchantments:curse_of_gravity` | 5 | Curse / Curse | `weapon` | `-10%*lv` `attack_speed` (`ADD_MULTIPLIED_TOTAL`) in main hand. |
| Curse of Illiteracy | `celestial_enchantments:curse_of_illiteracy` | 3 | Curse / Curse | `head_armor` | `-15%*lv` XP pickup. |
| Curse of Weakness | `celestial_enchantments:curse_of_weakness` | 5 | Curse / Curse | `weapon` | Multiplies melee damage by `max(0, 1 - 15%*lv)`. |
| Curse of Withering | `celestial_enchantments:curse_of_withering` | 4 | Curse / Curse | `armor` | `-min(90%, 5%*lv)` `max_health` (`ADD_MULTIPLIED_BASE`) on armor slot. |
| Destruction Curse | `celestial_enchantments:destruction_curse` | 3 | Curse / Curse | `armor` | Amplifies incoming explosion damage by `+40%*lv` and other damage by `+25%*lv`. |
| Dragging Curse | `celestial_enchantments:dragging_curse` | 5 | Curse / Curse | `leg_armor` | Refreshes Slowness (amp `lv-1`) every 4 ticks. |
| Overeating Curse | `celestial_enchantments:overeating_curse` | 5 | Curse / Curse | `chest_armor` | Refreshes Hunger (amp `lv-1`) every 4 ticks. |
| Powerless Curse | `celestial_enchantments:powerless_curse` | 5 | Curse / Curse | `mining` | Multiplies block break speed by `1 - 15%*lv`. |

## In this pack

- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `celestial_enchantments`.
- Generated runtime configs match default values identically between `.cache/mod-reference/server-config/` and Prism's `config/` folder (`celestial_enchantments-common.toml` enables all 84 toggles; `celestial_enchantments-server.toml` holds table and per-enchantment tuning).
- `docs/installed/catalog.toml` and `docs/mods/manifest.md` describe it as `"81 combat and adventure enchantments."`; the jar actually ships **84** enchantments (plus 3 mob effects and 4 items/blocks = 91 IDs).
- Villager trades (`trades.json`), loot tables (`loot.json`, apart from the table's self-drop), and `global_loot_modifiers.json` (`entries: []`) add no Celestial Enchantment sources. Only the Celestial Enchanting Table and creative tabs provide them.

### Problems found

- **4 empty `supported_items` tags break 12 enchantments**: `celestial_enchantments:enchantable/axe` (`leaf_cutting`), `celestial_enchantments:enchantable/hoe` (`accelerate_growth`), `celestial_enchantments:enchantable/shield` (`constraints_shield`, `holy_shield`, `reactive_block`, `scorching_shield`), and `celestial_enchantments:enchantable/bow_and_crossbow` (`arrow_of_traction`, `arrow_storm`, `divine_projection`, `explosive_arrow`, `lightning_arrow`, `sharp_arrow`) are not shipped in the jar or any other pack jar and resolve to `[]` in `.cache/mod-reference/runtime/tags_item.json`. They can only roll on books in the Celestial Enchanting Table and cannot be applied to gear.
- **No `exclusive/*` enchantment tag JSONs shipped**: 79 enchantments reference `#celestial_enchantments:exclusive/*` in `exclusive_set`, but no `data/celestial_enchantments/tags/enchantment/exclusive/*.json` files exist in the jar or any other cached jar (so mutual exclusivity within Celestial groups is unpopulated unless generated elsewhere; vanilla exclusions like `minecraft:power`, `minecraft:flame`, `minecraft:thorns`, and `minecraft:sweeping_edge` are direct IDs).
- **`death_pact` chance is inverted**: lang states a `20%*lv` chance to gain buffs and otherwise die together, but `DeathPact.java` calls `pl.kill()` when `chance(entity, lv * 0.2)` succeeds and grants buffs in the `else` branch (so level 5 guarantees killing nearby pact-wearers).
- **`flame_strike` and `scorching_shield` use ticks instead of seconds**: both pass `lv * fireTime()` directly to `setRemainingFireTicks(...)` without multiplying by `20`, giving 0.1 s/lv and 1 s/lv instead of the advertised 2 s/lv and 20 s/lv.
- **`destructed` missing `shouldApplyEffectTickThisTick`**: `Destructed.java` overrides `applyEffectTick` but not `shouldApplyEffectTickThisTick` (which defaults to `false` in Minecraft 1.21.1), so `invulnerableTime = 0` is unlikely to run.
- **Table tier fallthrough and tooltip mismatch**: `CelestialEnchantmentHelper.selectEnchantment` returns immediately if slot 2 (Legendary) or slot 1 (Advanced) rolls an empty list instead of continuing to lower tiers. `CelestialTableScreen` checks `experienceLevel < costs[slot]` for its red-text tooltip warning, while the button check and displayed number require `costs[slot] * (slot + 1)` and `onEnchant` deducts a flat `(slot + 1) * 10` levels.
- **Bow hooks miss crossbows**: `CEGeneralEventHandler` tracks arrows via `ArrowLooseEvent` (bows only), so crossbow shots never carry `Celestial-BowInfo` NBT.
- **`void_chain` description mismatch**: code hits all `LivingEntity` targets within 6 blocks of the **user**, not only monsters around the target.
- **Undeclared hard dependencies**: `META-INF/neoforge.mods.toml` lists only `neoforge` and `minecraft`, omitting `celestial_core`, `celestial_invoker`, `l2core`, and `l2damagetracker` which the mod imports directly.
- **Typo in ID/lang**: `celestial_enchantments:cures_of_corrosion` (`"Cures of Corrosion"` instead of `"Curse of Corrosion"`).
- **Doc drift**: `docs/installed/catalog.toml` says 81 enchantments instead of 84.
- **Minor config/behavior mismatches**: `moon_power` ignores enchantment level (`1 + moonFactor * 1.0`); `photo_dynamic` and `shadow_touch` read `LightLayer.BLOCK` only (ignoring sky light); `data/celestial_enchantments/tags/item/advanced_ingredients.json` lists `celestial_core:midnight_fragment` twice.

## Technical behaviour

- **Celestial Enchanting Table** (`CelestialTableBlock` / `CelestialTableMenu` / `CelestialEnchantmentHelper`):
  - Scans vanilla enchanting-power bookshelf positions (`BOOKSHELF_OFFSETS`, 2-block ring at y=0..1 with `#minecraft:enchantment_power_transmitter` air/gap check).
  - Enchanted books inside nearby `ChiseledBookShelfBlockEntity` containers blacklist any Celestial Enchantment they contain and subtract 1 from displayed `costs[rank]` per distinct forbidden enchantment (clamped to `1` if `< 10` and raw `lv > 0`).
  - Button requirements and costs: Basic consumes 1 `basic_celestial_catalyst` + 10 XP levels (requires `costs[0] * 1` levels); Advanced consumes 1 `advanced_celestial_catalyst` (or Legendary) + 20 XP levels (requires `costs[1] * 2` levels); Legendary consumes 1 `legendary_celestial_catalyst` + 30 XP levels (requires `costs[2] * 3` levels).
  - Books receive `bookCurseChance = 0.15` (reduced by `0.02 * extraWeight`), roll at most 1 enchantment, and remove one entry randomly if more than one somehow appears.
  - Gear curse chance per rank is `min(0.15, (30 - affinity) * 0.01) * (slot + 1) - 0.02 * extraWeight`.
  - `EnchCompat` checks Curios for `celestial_artifacts:chaotic_pendant`, adding `+10` weight bonus (`chaoticPendantWeightBonus`) and `chaoticPendantEnchantLevel` extra enchantment levels.
- **Event & combat wiring**:
  - Registers `CEAttackListener` on L2 Damage Tracker's `AttackEventHandler` at priority `3560`.
  - `CEGeneralEventHandler` runs `LivingTickEnch` and `ToolTickEnch` every 4 ticks (`tickCount % 4 == 0`), plus `ItemAttributeModifierEvent`, `BreakSpeed`, `PickupXp`, `LivingHealEvent`, `LivingDeathEvent` (LOW priority for armor `DeathEnch`, default for weapon `onKillEntity`), `LivingShieldBlockEvent`, `ArrowLooseEvent`, and `EntityJoinLevelEvent`.
  - `CEMiscEventHandler` (`DimensionExplorer`, `PotionAffinity`, `AccelerateGrowth`, `ExperienceProspector`), `ServerLevelMixin` (`HaveNiceDream`), `onItemAttributes`, and bow/trident branches of `CEAttackListener` do not check `CEBaseEnchantment.isEnabled()`, so disabling those toggles in `celestial_enchantments-common.toml` does not stop their effects.
- **Mixins & Access Transformers**:
  - `celestial_enchantments.mixins.json`: common `ServerLevelMixin` (`@Inject(HEAD)` on `wakeUpAllPlayers` for `have_a_nice_dream`); no client or server-only mixins.
  - `META-INF/accesstransformer.cfg`: makes `PoisonMobEffect`, `RegenerationMobEffect`, `WitherMobEffect`, and `MobEffect.attributeModifiers` public.
- **Client**: `CEClientEventHandler` tints Celestial enchanted-book tooltip borders (`-7876870`) and appends the Alt-key formula prompt. Two creative tabs exist (`min_enchantment`, `max_enchantment`) listing books for every Celestial enchantment.
- **Unused code**: `TransfusionHelper` (`transfuse`, `clean`, `split`) is present in the jar but unreferenced anywhere in the mod.

## Integrations

- [Celestial Core](celestial-core.md): hard runtime dependency providing `CelestialCore.TAB`, `CCDamageTypes` (`magic`, `abyss`), `EntityUtils`, `CCUtils`, and catalyst tag ingredients.
- [Celestial Artifacts](celestial-artifacts.md) + [Curios](curios.md): optional integration in `EnchCompat` for `celestial_artifacts:chaotic_pendant` (adds weight and level bonus at the Celestial Enchanting Table), plus optional catalyst ingredients `the_end_dust` and `nebula_cube`.
- **L2 libraries / Celestial Invoker**: hard runtime imports from `celestial_invoker` (`ConfigWrapper`, `RegistrateExtra`), `l2core` (`L2Registrate`, `EnchReg`, `LegacyEnchantment`, `SchedulerHandler`, `EffectBuilder`, `ConditionalData`), and `l2damagetracker` (`AttackEventHandler`, `L2DamageTypes`, `CRIT_DMG`).

## Needs a runtime test

- Confirm in-game whether the 4 empty `celestial_enchantments:enchantable/*` tags prevent applying those 12 enchantments via both Celestial Enchanting Table and anvil (and verify whether any fix datapack should populate them).
- Check whether `celestial_enchantments:exclusive/*` tags behave as empty at runtime (allowing stacking multiple Celestial enchantments from the same group) or are injected dynamically.
- Verify `destructed` effect behavior (`shouldApplyEffectTickThisTick` missing), `death_pact` inverted kill chance, `flame_strike` / `scorching_shield` tick durations, and `void_chain` hit radius/targets.
- Test the Celestial Enchanting Table GUI with Chiseled Bookshelf blacklisting, tooltip level-warning mismatch, tier fallthrough when Legendary/Advanced returns empty, and Chaotic Pendant bonus.

## Evidence

- Packwiz entry: `pack/mods/celestial-enchantments.pw.toml` (`celestial_enchantments-2.0.0.jar`, `side = "both"`, `sha1:e0447690410ca6c599ab12cb2bcff48be2e04534`, CurseForge project `988897` / file `9810334`).
- Jar metadata (`.cache/mod-files/e0447690410ca6c599ab12cb2bcff48be2e04534`): `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/accesstransformer.cfg`, `celestial_enchantments.mixins.json`, 4 recipes, 4 recipe advancements, 1 block loot table, 3 item tags, 2 block tags, 1 enchantment tag (`minecraft:curse`), 84 enchantment JSONs, `data/neoforge/loot_modifiers/global_loot_modifiers.json`.
- Inventory & lang: `docs/mods/reference/data/celestial-enchantments.tsv` (91 IDs: 84 enchantments, 3 effects, 4 items), `.cache/mod-reference/kit/lang/celestial-enchantments.json`.
- Decompiled source: `.cache/mod-reference/src/celestial-enchantments/main/` (`CelestialEnchantments`, `EnchCompat`, `ServerLevelMixin`, `CEItems`, `CEEffects`, `CEEnchantments`, `CEModConfig`, `CETagGen`, `CEAttackListener`, `CEGeneralEventHandler`, `CEMiscEventHandler`, `CEClientEventHandler`, `IEnchUtils`, `CEBaseEnchantment`, `EnchType`, `EnchGroup`, `EnchLevel`, `EnchData`, `EnchEffectEntry`, `TransfusionHelper`, `content/effects/*`, `content/table/*`, `content/generic/*`, and all 84 classes under `content/enchantments/`).
- Configs & runtime dumps: `.cache/mod-reference/server-config/celestial_enchantments-{common,server}.toml` (identical to Prism `config/`), `.cache/mod-reference/runtime/{enchantments,tags_item,effects,loot,trades}.json`.
- Pack search: `rg` across `pack/kubejs`, `pack/global_packs`, `pack/config` (no hits); `docs/installed/catalog.toml`, `docs/mods/manifest.md`.
- Helper script: `.cache/mod-reference/kit/gen_celestial-enchantments_page.py`.
