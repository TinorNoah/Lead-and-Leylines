+++
path = "mods/mana-sub-zero.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mana Sub-Zero

Iron's Spells 'n Spellbooks and Aquamirae equipment addon adding one spellbook, two returning chakram weapons (with projectile entities), and two mage armor sets using Aquamirae's ability-set framework. Despite the catalog blurb and empty `MsZSpellRegistry`, it registers no spells.

## In this pack

- No pack file in `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` configures or overrides it. `Config.java` builds an empty `ModConfigSpec`, so no config file is generated.
- **Reachable:** `mana_sub_zero:abyssal_spellbook`, `mana_sub_zero:pyrium_chakram`, all four Terrible Warlock armor pieces, and all four Abyssal Warlock armor pieces have working crafting or smithing recipes in the final runtime data.
- **Unobtainable in survival:** `mana_sub_zero:mithril_chakram` has no recipe, loot table, or trade in the shipped jar or final runtime data.
- **Item tags (pack-wide):** The spellbook is added to `#curios:spellbook` (plus `#minecraft:bookshelf_books`, `#minecraft:lectern_books`, `#irons_spellbooks:add_to_lectern_and_bookshelf`, `#alshanex_familiars:familiar_weapons/summoner_pet`, `#ars_elemental:soulbound_extra`, and `#familiarslib:familiar_weapons`). All armor pieces are in their matching `#irons_spellbooks:armors/*` tags and receive standard armor/enchantability tags across installed mods.
- **Epic Fight runtime stats:** In final pack data, Abyssal Warlock pieces carry `epicfight:stamina` penalties (-0.75 head/feet, -2.25 chest/legs) and Terrible Warlock pieces carry `epicfight_poise:poise` bonuses (+8 head, +20 chest, +12 legs, +4 feet).
- **Smithing bases verified:** `#irons_spellbooks:wizard_base_{helmet,chestplate,leggings,boots}` resolves to `irons_spellbooks:wizard_{helmet,hat,chestplate,leggings,boots}`, and `#hazentouvelib:armors/netherite_battlemage/netherite_battlemage_{helmet,chestplate,leggings,boots}` resolves to `irons_spellbooks:netherite_mage_{helmet,chestplate,leggings,boots}`.
- **No downstream uses:** None of this mod's 11 items appear as ingredients in any recipe or in any loot table in the final runtime data.

### Problems found

- **No recipes shipped for `mana_sub_zero:mithril_chakram`:** `Datagen/HsZRecipeProvider.java` defines both `crafting/weapons/mithril_chakram` and `crafting/weapons/mithril_chakram_duplicate`, but neither JSON exists under `data/mana_sub_zero/recipe/` in the jar (only 11 recipe JSONs ship: the spellbook, 2 Pyrium Chakram recipes, and 8 armor smithing recipes). The item is creative-only in survival.
- **Self-recursive `onHurtEntity` and wrong attacker credit on both chakrams:** `MithrilChakram.onHurtEntity` and `PyriumChakram.onHurtEntity` build `damageSources().mobProjectile(this, owner)` using `target` instead of `this.getOwner()` (attributing hits to the victim), call `target.hurt(damageSource, 6.0F)` on top of `AbstractChakram.onHitEntity`'s `3.0F` hit, and then recursively call `this.onHurtEntity(result)` when `hurt(...)` returns `true` (instead of `super.onHurtEntity(result)` or returning). On normal `LivingEntity` targets, vanilla invulnerability frames raise `lastHurt` from `3.0F` to `6.0F` (+3.0F extra damage) and reject the recursive `6.0F` call; on any entity that does not reject equal damage during hurt cooldowns, this recurses into a `StackOverflowError`.
- **Full-set armor descriptions do not match implemented code:**
  - `ability.mana_sub_zero.terrible_warlock_armor.full` claims `"Damage underwater increases by 30%"`, with no `{amplifier}` or `{duration}` placeholders. `TerribleWarlockArmorFullSetAbility` actually copies Aquamirae's `TerribleArmorFullSetAbility`: taking damage while in water or bubble columns grants Dolphin's Grace II–IV (`DepthsFuryVariable(1.0F, 3.0F, true)`) for 6 seconds.
  - `ability.mana_sub_zero.abyssal_warlock_armor.full_helmet` claims `"Knocks back all mobs upon hit with abyssal shards firing out inflicting Armor Shatter 3 for 10 seconds."` `AbyssalWarlockArmorFullSetHelmetAbility` actually copies Aquamirae's `AbyssalArmorFullSetWithHeaumeAbility`: dealing damage provokes every `Mob` within a 32-block inflated bounding box that is targeting another `Player` to retarget the wearer.
- **Unused half-set lang keys (with typo):** `ability.mana_sub_zero.terrible_warlock_armor.half` (`"Reduces poison damage taken by 30% and decreases cooldown when hit by 10%"`) and `ability.mana_sub_zero.abyssal_warlock_armor.half` (`"Upon recieving a negative effect, cleanses all negative effects and goes on cooldown for 30 seconds."`, typo in `"recieving"`) are never referenced. `MsZAbilities` reuses Aquamirae's `TerribleArmorHalfSetAbility.SHARED` and `AbyssalArmorHalfSetAbility.SHARED`, so in-game tooltips show Aquamirae's actual half-set text.
- **Chakram tooltip mismatches:** `tooltip.mana_sub_zero.mithril_chakram` states `"Stack up to 6"`, but `MsZItemRegistry` sets `.stacksTo(5)`. `tooltip.mana_sub_zero.pyrium_chakram` states `"Inflicts Soul Rend on hit"`, but `PyriumChakram` applies `irons_spellbooks:soul_burn` (display name: **Soul Burn**) plus 30 ticks of soul fire.
- **Unregistered spellbook idle animation:** `AbyssalSpellbook` creates an `AnimationController` field for `"idle"` and references `irons_spellbooks:animations/wizard_armor_animation.json`, but `registerControllers(ControllerRegistrar)` is empty, so the controller is never registered.
- **Broken/empty mixin config & omitted dependencies:** `mana_sub_zero.mixins.json` is required with an empty `mixins` array and references `"plugin": "net.hazen.mana_sub_zero.Mixins.HLMixinPlugin"`, which does not exist in this jar (`HLMixinPlugin` lives under `net.hazen.hazentouvelib.Mixins` in [HazentouveLib](hazentouvelib.md)). `META-INF/neoforge.mods.toml` lists only `neoforge` and `minecraft` as dependencies, omitting `aquamirae`, `irons_spellbooks`, `aces_spell_utils`, `hazentouvelib`, `irons_lib`, `curios`, `fragmentum`, and `geckolib`.
- **Inaccurate catalog blurb / store description:** `docs/installed/catalog.toml` describes it as `"Aquamirae spells for Iron's Spells."`, and its metadata calls it `"An Iron's Spells 'n Spellbooks x Aquamirae addon."` `MsZSpellRegistry` registers 0 spells. Also `creativetab.mana_sub_zero.mana_sub_zero_materials` has no corresponding tab registered in `MsZCreativeTabs`.

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Abyssal Spellbook | `mana_sub_zero:abyssal_spellbook` | Curio spellbook (`maxSpells: 10`, `mustEquip: true`, `spellWheel: true`). Shaped recipe (`CMC / ARA / CNC`: 4x `irons_spellbooks:magic_cloth`, `irons_spellbooks:mithril_scrap`, 2x `aquamirae:abyssal_amethyst`, `irons_spellbooks:ruined_book`, `#c:ingots/netherite`). Attributes: `aquamirae:depths_fury` +10% (multiplied base), `aces_spell_utils:hydro_spell_power` +10%, `irons_spellbooks:eldritch_spell_power` +10%, `irons_spellbooks:max_mana` +200 |
| Terrible Warlock Helmet | `mana_sub_zero:terrible_warlock_helmet` | Rare, durability 407, armor +2, toughness 0, enchantability 20, repaired with `irons_spellbooks:magic_cloth`. Smithing: `aquamirae:terrible_upgrade_smithing_template` + `#irons_spellbooks:wizard_base_helmet` + `aquamirae:fin`. Attributes: `aquamirae:depths_resilience` +15%, `irons_spellbooks:ice_spell_power` +10%, `aces_spell_utils:hydro_spell_power` +10%, `irons_spellbooks:max_mana` +125; pack adds `epicfight_poise:poise` +8. Set: `aquamirae:terrible_warlock_armor` |
| Terrible Warlock Chestplate | `mana_sub_zero:terrible_warlock_chestplate` | Rare, durability 592, armor +5, toughness 0; imbuable with 1 spell slot (`irons_spellbooks:spell_container`, `maxSpells: 1`, `mustEquip: true`, `spellWheel: true`). Smithing: same template/addition + `#irons_spellbooks:wizard_base_chestplate`. Same piece attributes; pack adds `epicfight_poise:poise` +20. Set: `aquamirae:terrible_warlock_armor` |
| Terrible Warlock Leggings | `mana_sub_zero:terrible_warlock_leggings` | Rare, durability 555, armor +3, toughness 0. Smithing: same template/addition + `#irons_spellbooks:wizard_base_leggings`. Same piece attributes; pack adds `epicfight_poise:poise` +12. Set: `aquamirae:terrible_warlock_armor` |
| Terrible Warlock Boots | `mana_sub_zero:terrible_warlock_boots` | Rare, durability 481, armor +1, toughness 0. Smithing: same template/addition + `#irons_spellbooks:wizard_base_boots`. Same piece attributes; pack adds `epicfight_poise:poise` +4. Set: `aquamirae:terrible_warlock_armor` |
| Abyssal Warlock Helmet | `mana_sub_zero:abyssal_warlock_helmet` | Hydro rarity (`HLRarities.HYDRO_RARITY`), durability 704, armor +3, toughness +4, enchantability 20, repaired with `irons_spellbooks:mithril_weave`. Smithing: `aquamirae:abyssal_upgrade_smithing_template` + `#hazentouvelib:armors/netherite_battlemage/netherite_battlemage_helmet` + `aquamirae:abyssal_amethyst`. Attributes: `aquamirae:depths_resilience` +20%, `irons_spellbooks:eldritch_spell_power` +10%, `aces_spell_utils:hydro_spell_power` +10%, `irons_spellbooks:max_mana` +125; pack adds `epicfight:stamina` -0.75. Set: `aquamirae:abyssal_warlock_armor` (helmet unlocks 4-piece variant) |
| Abyssal Warlock Chestplate | `mana_sub_zero:abyssal_warlock_chestplate` | Hydro rarity, durability 1024, armor +8, toughness +4; imbuable with 1 spell slot (`irons_spellbooks:spell_container`, `maxSpells: 1`, `mustEquip: true`, `spellWheel: true`). Smithing: same template/addition + `#hazentouvelib:armors/netherite_battlemage/netherite_battlemage_chestplate`. Same piece attributes; pack adds `epicfight:stamina` -2.25. Set: `aquamirae:abyssal_warlock_armor` |
| Abyssal Warlock Leggings | `mana_sub_zero:abyssal_warlock_leggings` | Hydro rarity, durability 960, armor +6, toughness +4. Smithing: same template/addition + `#hazentouvelib:armors/netherite_battlemage/netherite_battlemage_leggings`. Same piece attributes; pack adds `epicfight:stamina` -2.25. Set: `aquamirae:abyssal_warlock_armor` |
| Abyssal Warlock Boots | `mana_sub_zero:abyssal_warlock_boots` | Hydro rarity, durability 832, armor +3, toughness +4. Smithing: same template/addition + `#hazentouvelib:armors/netherite_battlemage/netherite_battlemage_boots`. Same piece attributes; pack adds `epicfight:stamina` -0.75. Set: `aquamirae:abyssal_warlock_armor` |

Both armor sets extend Ace's Spell Utils' `ImbuableExtendedGeoArmorItem`, implement Iron's Spells' `IDisableJacket`, and carry `aquamirae:ability_set` data components. Their material armor maps match iron (2/5/3/1, toughness 0) for Terrible Warlock and netherite (3/8/6/3, toughness 4) for Abyssal Warlock, with durability multipliers 37 and 64 respectively.

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| Pyrium Chakram | `mana_sub_zero:pyrium_chakram` | Item + `misc` projectile entity (1.2×0.6, tracking range 64). Unbreakable, Cinderous rarity, max stack 6. Crafted from 4x `minecraft:netherite_scrap`, `irons_spellbooks:weapon_parts`, `irons_spellbooks:pyrium_ingot`, 3x `irons_spellbooks:mithril_scrap` (`SWS / MPM / SMS`). Duplicate recipe replaces bottom-center scrap with `irons_spellbooks:timeless_slurry` and center ingot with a Pyrium Chakram to yield 2 (net +1). Right-click throws at velocity 1.5, inaccuracy 0.5, cooldown `50 / stack.getCount()` ticks (50 ticks at 1, 8 ticks at 6), with Trident throw sound. Projectile homes back after tick 5 (`homingDuration = 20`), despawns within 1.0 block of owner, attaches an Ace's Spell Utils ribbon trail, deals 3.0F base damage + 3.0F delta (see Problems found), applies `irons_spellbooks:soul_burn` (60 ticks / 3s, amp 0), and calls `SoulFireHelper.igniteSoul` (30 ticks / 1.5s) |
| Mithril Chakram | `mana_sub_zero:mithril_chakram` | Item + `misc` projectile entity (1.2×0.6, tracking range 64). Unbreakable, Rare, max stack 5 (tooltip erroneously says 6). **Unobtainable in survival** — recipes in `HsZRecipeProvider.java` were not shipped as JSON. Right-click throws at velocity 1.5, inaccuracy 0.5, cooldown `30 / stack.getCount()` ticks (30 ticks at 1, 6 ticks at 5). Same homing/despawn/ribbon behaviour as Pyrium Chakram; applies `minecraft:weakness` and `minecraft:slowness` (60 ticks / 3s, amp 0 each) plus 3.0F base + 3.0F delta damage (see Problems found) |

## Abilities and progression

Both ability sets are registered via Fragmentum under the `aquamirae:` namespace (not `mana_sub_zero:`), using `EquipmentAbilitySetResolver.anyArmorSlot()`.

- **Terrible Warlock set (`aquamirae:terrible_warlock_armor`, icon `mana_sub_zero:textures/gui/ability/arcane_star.png`, display name from `ability_set.aquamirae.terrible`):**
  - **2 pieces:** Reuses `TerribleArmorHalfSetAbility.SHARED` (`ability.aquamirae.terrible_armor.half`). When taking damage from a direct `LivingEntity` attacker, inflicts Poison for 4 seconds at amplifier `DepthsFuryVariable(0, 2, true)` (Poison I at default `depths_fury = 1.0`).
  - **4 pieces:** `TerribleWarlockArmorFullSetAbility.SHARED` (tooltip shows false text `"Damage underwater increases by 30%"`). When taking damage while in water or bubble columns, grants Dolphin's Grace for 6 seconds at amplifier `DepthsFuryVariable(1, 3, true)` (Dolphin's Grace II at default `depths_fury = 1.0`).
- **Abyssal Warlock set (`aquamirae:abyssal_warlock_armor`, icon `mana_sub_zero:textures/gui/ability/purple_star.png`, display name from `ability_set.aquamirae.abyssal`):**
  - **2 pieces:** Reuses `AbyssalArmorHalfSetAbility.SHARED` (`ability.aquamirae.abyssal_armor.half`). Whenever a harmful `MobEffect` is added, grants Strength for `DepthsFuryVariable(30, 30)` seconds (30s at default `depths_fury = 1.0`, 33s with Abyssal Spellbook's +10%), stacking amplifier by +1 up to `2` (Strength III).
  - **4 pieces (requires `mana_sub_zero:abyssal_warlock_helmet` in HEAD slot):** `AbyssalWarlockArmorFullSetHelmetAbility.SHARED` (tooltip shows false text about knockback, abyssal shards, and Armor Shatter 3). On dealing damage, scans `Mob` entities in a 32-block inflated bounding box around the wearer; any mob currently targeting another `Player` switches its target to the wearer.

`DepthsFuryVariable(base, maxBonus)` computes `base + maxBonus * (depths_fury - 1.0)`.

## Technical behaviour

- **Access transformer:** `META-INF/accesstransformer.cfg` widens `net.minecraft.world.entity.Entity.level` to `public`.
- **Chakram flight (`dev.obscuria.aquamirae.common.entity.projectile.AbstractChakram`):** Runs with `noPhysics = true` during `super.tick()` and `setNoGravity(true)`, ignores targets without owner line-of-sight (`!owner.hasLineOfSight(target)`), ignores self/owner, starts homing back to `owner.position() + (0, eyeHeight * 0.5, 0)` after tick 5 using `turnFactor = clamp((tickCount - 5) / 20, 0, 1)`, and discards when within 1.0 block of owner after tick 5. If `owner` is `null` (e.g. unloaded or removed), the projectile has no lifetime cap and keeps travelling.
- **Client rendering:** Registers GeckoLib renderers for both chakram projectiles (`HnSClientSetup`), both armor sets (`AbyssalWarlockArmorItem`, `TerribleWarlockArmorItem`), and the spellbook (`AbyssalSpellbook`, with `AutoGlowingGeoLayer`), plus `SpellBookCurioRenderer` via `CuriosRendererRegistry` in `ManaSubZero.ClientModEvents`.
- **Creative tab:** Registers a single tab, `creativetab.mana_sub_zero.mana_sub_zero_gear`, listing all 11 items.
- **Spell registry:** `MsZSpellRegistry` creates a `DeferredRegister` for `SpellRegistry.SPELL_REGISTRY_KEY` under `mana_sub_zero`, with zero registered spells.
- **Mixins:** `mana_sub_zero.mixins.json` declares zero mixin classes and points at a plugin class absent from the jar.

## Integrations

- [Aquamirae](aquamirae.md): supplies `AbstractChakram`, `aquamirae:ability_set` and tooltip components, `depths_fury`/`depths_resilience` attributes, half-set ability singletons, smithing templates, `aquamirae:fin`, and `aquamirae:abyssal_amethyst`.
- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md): supplies `SpellBook`, `SpellBookCurioRenderer`, `CinderousRarity`, `soul_burn`, `IDisableJacket`, spell-power/max-mana attributes, `#irons_spellbooks:wizard_base_*` base tags, and crafting ingredients.
- [Ace's Spell Utils](aces-spell-utils.md): supplies `ImbuableExtendedGeoArmorItem`, `ASAttributeRegistry.HYDRO_MAGIC_POWER` (`aces_spell_utils:hydro_spell_power`), and `RibbonHandler` projectile trails.
- [HazentouveLib](hazentouvelib.md): supplies `HLRarities.HYDRO_RARITY` and `#hazentouvelib:armors/netherite_battlemage/*` smithing base tags.
- [Iron's Lib](irons-lib.md): supplies `SoulFireHelper.igniteSoul` used by `PyriumChakram`.
- [Fragmentum](fragmentum-neoforge.md): registers both `AbilitySet` entries via `FragmentumRegistry`.
- [GeckoLib](geckolib.md) and [Curios](curios.md): animated models/renderers and the `spellbook` curio slot.
- [Epic Fight](epic-fight-mod.md) and [Epic Fight Poise](epic-fight-bks-poise-stance.md): apply automatic stamina/poise stats to the armor pieces at runtime.

## Needs a runtime test

- Confirm whether throwing `mana_sub_zero:pyrium_chakram` or `mana_sub_zero:mithril_chakram` at a non-`LivingEntity` target or an entity that bypasses vanilla hurt cooldowns triggers a `StackOverflowError` via the recursive `this.onHurtEntity(result)` call.
- Confirm whether `mana_sub_zero.mixins.json` referencing the missing `net.hazen.mana_sub_zero.Mixins.HLMixinPlugin` produces any log warning at boot (the `mixins` array is empty).
- Confirm that `aquamirae:abyssal_warlock_armor` and `aquamirae:terrible_warlock_armor` activate their abilities properly in-game despite being registered under the `aquamirae:` namespace from a `mana_sub_zero` registrar and initialized lazily via `MsZItemRegistry`.

## Evidence

- `pack/mods/mana-sub-zero.pw.toml`: `mana_sub_zero-1.0.1.jar`, `side = "both"`, `sha1:61923fc571c3065d67b06ad5f7143c969c2ef975`, CurseForge project `1582698`, file `10184937`.
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/accesstransformer.cfg`, `META-INF/MANIFEST.MF`, `mana_sub_zero.mixins.json` (checked `net.hazen.hazentouvelib.Mixins.HLMixinPlugin` in `hazentouvelib-1.0.14.jar`, `sha1:ffa3dd3c59dfbcbce77779375a99522a5faac771`).
- Jar data & assets: all 11 JSONs in `data/mana_sub_zero/recipe/`, `data/curios/tags/item/spellbook.json`, `data/irons_spellbooks/tags/item/armors/*.json`, `assets/mana_sub_zero/lang/en_us.json`, `assets/mana_sub_zero/animations/**/*.json`.
- Dependency smithing base tags: `irons_spellbooks-1.21.1-3.16.5.jar` (`sha1:c64909cff66a7ed2ea5e932ca5e65d6cdcf6ad6c`) and `hazentouvelib-1.0.14.jar` (`sha1:ffa3dd3c59dfbcbce77779375a99522a5faac771`).
- Decompiled source under `.cache/mod-reference/src/mana-sub-zero/main/` (all logic, registry, datagen, entity, item, and renderer files), plus Aquamirae ability/projectile sources (`AbyssalArmorHalfSetAbility`, `TerribleArmorHalfSetAbility`, `AbyssalArmorFullSetWithHeaumeAbility`, `TerribleArmorFullSetAbility`, `AbstractChakram`, `DepthsFuryVariable`) and `irons-lib` `SoulFireHelper`.
- Runtime data: `docs/mods/reference/data/mana-sub-zero.tsv` and `python3 scripts/mod_reference.py show` for all 11 items.
- Pack check: `rg` across `pack/` (only `pack/index.toml` and `pack/mods/mana-sub-zero.pw.toml` match) and `docs/installed/catalog.toml:505`.
