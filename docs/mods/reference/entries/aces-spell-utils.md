+++
path = "mods/aces-spell-utils.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data", "pack-docs"]
checked = 2026-12-30
gaps = []
+++

# Ace's Spell Utils

Library and API mod for [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) addons (`aces_spell_utils-1.2.7.5-1.21.1.jar`, side `both`). It registers 19 entity attributes, 3 spell schools, 3 damage types, 8 custom `Rarity` enum extensions, a `sheath` Curios slot, base classes for bosses, weapons, spellbooks, and VFX, an op-only `/roar` command, and 27 unobtainable example items plus 2 disabled example spells that ship registered in production.

## Abilities and progression

Three Iron's Spells schools (`irons_spellbooks:schools`) are registered unconditionally with matching damage types (`aces_spell_utils:{hydro,ritual,technomancy}_magic`), damage-type tags, and `*_spell_power` / `*_magic_resist` attributes. Two example spells (`irons_spellbooks:spells`) are also registered but marked deprecated and disabled unless `Enable Dev mode` is `true`.

| Name | ID | Notes |
| --- | --- | --- |
| Hydro (`aces_spell_utils:hydro`) | `aces_spell_utils:hydro` | Spell school (`ASSchoolRegistry.ABYSSAL`, color `0x36156c` / `3544428`, focus tag `#aces_spell_utils:hydro_focus`, populated by [hazen-n-stuff](hazen-n-stuff.md) with `hazennstuff:arcane_sea_shell`). Missing `school.aces_spell_utils.hydro` lang key. |
| Occult | `aces_spell_utils:ritual` | Spell school (`ASSchoolRegistry.RITUAL`, color `8850226`, focus tag `#aces_spell_utils:ritual_focus`). Localized as "Occult". |
| Technomancy (`aces_spell_utils:technomancy`) | `aces_spell_utils:technomancy` | Spell school (`ASSchoolRegistry.TECHNOMANCY`, color `11779781`, focus tag `#aces_spell_utils:technomancy_focus`). Missing `school.aces_spell_utils.technomancy` lang key. |
| Example Extended Spell | `aces_spell_utils:example_advanced_spells` | Evocation, `LEGENDARY`, max level 1, 15 s cooldown, 200 base mana (+20/lvl), deprecated; `isEnabled()` returns `AcesSpellUtilsConfig.devMode` (`false` in this pack). Spawns sculk charge pop particles in a circle. |
| Example Advanced TP Spell | `aces_spell_utils:example_advanced_tp` | Evocation, `LEGENDARY`, max level 1, 15 s cooldown, 200 base mana (+20/lvl), deprecated; `isEnabled()` returns `AcesSpellUtilsConfig.devMode` (`false` in this pack). Directional 5-block teleport using `AdvancedTeleportSpell`. |

### Attributes (`ASAttributeRegistry`)

All 19 attributes are added to every entity type via `EntityAttributeModificationEvent` and marked syncable:

- **School power & resist (6):** `{hydro,ritual,technomancy}_spell_power` and `{hydro,ritual,technomancy}_magic_resist` (`MagicPercentAttribute`, default `1.0`, range `-100.0` to `100.0`).
- **Combat & magic stats (13):** `mana_steal` (`MagicPercentAttribute`, `0.0`, `-100.0`..`10000.0`), `mana_rend` (`MagicPercentAttribute`, `0.0`, `-100.0`..`100.0`), `goliath_slayer` (`PercentageAttribute`, `0.0`, `-100.0`..`100.0`), `hunger_steal` (`RangedAttribute`, `0.0`, `-100.0`..`100.0`), `spell_res_penetration` (`PercentageAttribute`, `0.0`, `0.0`..`1.0`), `evasive` (`RangedAttribute`, `0.0`, `0.0`..`100.0`), `magic_damage_crit_chance` (`0.05`, `0.0`..`10.0`), `magic_damage_crit_damage` (`1.5`, `1.0`..`100.0`), `magic_projectile_crit_chance` (`0.05`, `0.0`..`10.0`), `magic_projectile_crit_damage` (`1.5`, `1.0`..`100.0`), `magic_projectile_damage` (`0.0`, `0.0`..`1.0`), `life_recovery` (`0.0`, `0.0`..`1.0`), and `vigor_reap` (`0.0`, `0.0`..`1.0`).

### Custom Curios slot and rarities

- Adds the `sheath` ("Blade Sheath") slot to `player` (`data/aces_spell_utils/curios/slots/sheath.json`: size `1`, order `6`, cosmetic slot enabled, render toggle enabled, icon `aces_spell_utils:slot/sheath`).
- Extends `net.minecraft.world.item.Rarity` via `META-INF/enumextensions.json` (`ASRarities`) with 8 entries: `GLACIAL`, `AQUATIC`, `VERDANT`, `COSMIC`, `FORBIDDEN`, `ARID`, `ACCURSED`, and `SCULK`.

## Items and gear

All 27 registered items live in `ExampleItemRegistry` and have **0 recipes, 0 loot tables, and 0 trades** in the final runtime data; only 10 are listed in `data/c/tags/item/hidden_from_recipe_viewers.json`. The creative tab `creative_tab.aces_spell_utils.items` is gated behind `!FMLEnvironment.production`, but the items themselves are registered unconditionally. All repair ingredients on example gear are `irons_spellbooks:mithril_ingot`.

| Name | ID | Notes |
| --- | --- | --- |
| Darkpulse | `aces_spell_utils:example_ap_magic_sword` | `ActiveAndPassiveAbilityMagicSwordItem`; 1680 dur, +7.5 dmg, -3 spd, Eldritch +25%, Spell Power +10%, Spell Projectile Crit Chance +0.7, Crit Damage +1.5, poise dmg +110; preset `telekinesis` L10 & `abyssal_shroud` L10; Sculk rarity; hidden from recipe viewers. Tooltip placeholders only (no active/passive event handler). |
| Night Edge | `aces_spell_utils:example_ap_sword` | `ActiveAndPassiveAbilitySwordItem`; 1680 dur, +7.5 dmg, -3 spd, Ender +25%, Spell Power +10%, Spell Crit Chance +0.7, Crit Damage +1.5, poise dmg +110; Cosmic rarity; hidden from recipe viewers. Tooltip placeholders only. |
| Boltripper Plasma-Rifle | `aces_spell_utils:example_gun` | Heavy `MagicGunItem` (mainhand-only right-click cast); 1680 dur, +7.5 dmg, -3 spd, Lightning +25%, Spell Power +10%, Cooldown Reduction +10%, Spell Projectile Damage +0.5, Life Recovery +0.1; preset `ball_lightning` L10; Aquatic rarity; hidden from recipe viewers. |
| Silver Staff | `aces_spell_utils:example_staff` | `PresetImbueStaffItem`; +1.5 dmg, -2.5 spd, Ender +15%, Mana Regen +10%, CDR +10%, Mana Steal +0.1, poise dmg +110; preset `black_hole` L6 & `starfall` L10; Cosmic rarity; hidden from recipe viewers. |
| Forsaken Staff | `aces_spell_utils:example_imbue_staff` | `ImbueableStaffItem`; +1.5 dmg, -2.5 spd, Spell Resist +15%, Spell Power +10%, CDR +10%, Mana Rend +0.1, poise dmg +110; Forbidden rarity; hidden from recipe viewers. |
| Silver Sheath | `aces_spell_utils:example_sheath` | `SheathCurioItem` (`#curios:sheath`); Cosmic rarity; Ender +10%, Evasive +50, Attack Speed +5%; spawns a 5 dmg / 4.5 radius comet above targets on hit (100-tick cooldown); hidden from recipe viewers. |
| Skull Pendant | `aces_spell_utils:example_curio` | `PresetImbueCurio` (`#curios:necklace`); preset `raise_dead` L10; hidden from recipe viewers. |
| Burning Core | `aces_spell_utils:example_imbue_curio` | `ImbueableCurioItem` (`#curios:necklace`); Arid rarity; Fire +10%, Spell Res Penetration +0.25, Attack Speed +5%; hidden from recipe viewers. |
| Cosmonomicon | `aces_spell_utils:example_passive_ability_spellbook` | `PassiveAbilitySpellbook` (`#curios:spellbook`, 12 slots); Arid rarity; Max Mana +300, Spell Power +25%; spawns a 5 dmg comet on hit (100-tick cooldown); hidden from recipe viewers. |
| Nexicon | `aces_spell_utils:example_unqiue_ability_spellbook` | `PassiveAbilityUniqueSpellbook` (`#curios:spellbook`, 6 slots); Accursed rarity; Max Mana +200, preset `arcane_shackle` L5 with +2 affinity. Registry ID typo (`unqiue`). Description says "On hit, do smth evil", but `SpellbookAbilities.exampleAbility2` spawns the same 5 dmg comet as Cosmonomicon. **Not** in `hidden_from_recipe_viewers`. |
| Echo of Tyros Loot Bag | `aces_spell_utils:example_loot_bag` | `LootBagItem` (stack 8, fire-resistant, Cinderous rarity); rolls `irons_spellbooks:entities/fire_boss`; hidden from recipe viewers. |
| Example Armor Helmet | `aces_spell_utils:example_armor_helmet` | `ExampleWarlockArmorItem` (440 dur, +4 armor, +3 toughness, +0.1 KB res, +150 max mana, Eldritch +10%, Mana Regen +5%, Spell Power +5%). Missing item model & lang key; **not** in `hidden_from_recipe_viewers`. |
| Example Armor Chestplate | `aces_spell_utils:example_armor_chestplate` | Same warlock armor bonuses (640 dur, +9 armor). Missing item model & lang key; **not** in `hidden_from_recipe_viewers`. |
| Example Armor Leggings | `aces_spell_utils:example_armor_leggings` | Same warlock armor bonuses (600 dur, +7 armor). Missing item model & lang key; **not** in `hidden_from_recipe_viewers`. |
| Example Armor Boots | `aces_spell_utils:example_armor_boots` | Same warlock armor bonuses (520 dur, +4 armor). Missing item model & lang key; **not** in `hidden_from_recipe_viewers`. |
| Example Impact Frame (White) | `aces_spell_utils:example_impact_frame_white` | VFX test item; right-click triggers white impact frame shader (`16777215`, 0 aberration). **Not** in `hidden_from_recipe_viewers`. |
| Example Impact Frame (Red) | `aces_spell_utils:example_impact_frame_red` | VFX test item; bright color `16726832`. **Not** in `hidden_from_recipe_viewers`. |
| Example Impact Frame (Blue) | `aces_spell_utils:example_impact_frame_blue` | VFX test item; bright color `3049215`. **Not** in `hidden_from_recipe_viewers`. |
| Example Impact Frame (Green) | `aces_spell_utils:example_impact_frame_green` | VFX test item; bright color `3800938`. **Not** in `hidden_from_recipe_viewers`. |
| Example Impact Frame (Purple) | `aces_spell_utils:example_impact_frame_purple` | VFX test item; bright color `11875071`. **Not** in `hidden_from_recipe_viewers`. |
| Example Impact Frame (White, Aberration) | `aces_spell_utils:example_impact_frame_white_aberration` | VFX test item; white impact frame with `0.4F` chromatic aberration. **Not** in `hidden_from_recipe_viewers`. |
| Example Chromatic Aberration | `aces_spell_utils:example_chromatic_aberration` | VFX test item; triggers chromatic aberration (`0.8F`, 30 ticks). **Not** in `hidden_from_recipe_viewers`. |
| Example Trail | `aces_spell_utils:example_trail` | VFX test item; toggles `aces_spell_utils:trail` particle trail (`3800938`) on the user. **Not** in `hidden_from_recipe_viewers`. |
| Example Ribbon Trail | `aces_spell_utils:example_ribbon` | VFX test item; toggles entity-attached ribbon trail (`RibbonHandler`) on the user. **Not** in `hidden_from_recipe_viewers`. |
| Example Roar Distortion | `aces_spell_utils:example_roar` | VFX test item; triggers zoom roar distortion (`RoarConfig.zoom`, 30 ticks). **Not** in `hidden_from_recipe_viewers`. |
| Example Roar Distortion (Ring) | `aces_spell_utils:example_roar_ring` | VFX test item; triggers ring roar distortion (`RoarConfig.ring`, 30 ticks). **Not** in `hidden_from_recipe_viewers`. |
| Example Roar Dome | `aces_spell_utils:example_dome` | VFX test item; spawns a 3-block-radius dome 12 blocks ahead (200 ticks). **Not** in `hidden_from_recipe_viewers`. |

## In this pack

- **Overrides and configs:** No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` modify or configure `aces_spell_utils`.
- **Runtime server config:** `.cache/mod-reference/server-config/aces_spell_utils-common.toml` (actually registered as `ModConfig.Type.SERVER` despite its `-common.toml` filename) keeps all defaults: `"Mana Steal drains mana" = true`, `"Refinement victory factor" = 1.5`, `"Enable Dev mode" = false`, `"Mana Rend entity blacklist" = true`, `"Mana Steal entity blacklist" = true`.
- **Runtime client config:** Prism `config/aces_spell_utils-client.toml` keeps `[VFX.Shaders] impact_frame_toggle = true`.
- **AttributeFix configs:** `.cache/mod-reference/server-config/attributefix/aces_spell_utils/` contains 19 generated JSON files (one per attribute), all with `modify_range.value = false`.

### Problems found

- **Upstream PvP mana-steal sync bug (`AcesSpellUtilsServerEvents.manaStealEvent`):** When draining mana from a victim `ServerPlayer`, line 163 sends `new SyncManaPacket(victimMagicData)` to `serverPlayer` (the attacker) instead of `victim`, leaving the victim's client HUD out of sync and temporarily flashing the victim's mana on the attacker.
- **Upstream PvP hunger-steal bug (`AcesSpellUtilsServerEvents.hungerStealEvent`):** Line 262 reads `int targetFoodLevel = playerFood.getFoodLevel();` (the **attacker's** already-incremented food level) instead of `targetFood.getFoodLevel()` before setting the victim's food level.
- **Upstream Evasive i-frame double-handling & truncation (`evasiveEvent` + `LivingEntityMixin`):** `AcesSpellUtilsServerEvents.evasiveEvent` computes `postInvulTicks *= (int)evasiveAttr` (so fractional values `< 1.0` truncate to `0` and wipe i-frames), while `LivingEntityMixin` also adds `(int)evasiveAttr` directly to `entity.invulnerableTime` after assignment in both `LivingEntity.hurt` and `LivingEntity.handleDamageEvent`.
- **Upstream server-side `playLocalSound` no-op:** Both `magicDamageCriticalStrike` and `magicProjectileDamageCriticalStrike` call `attacker.level().playLocalSound(...)` inside `if (!attacker.level().isClientSide())`, so the crit sound never plays.
- **Upstream keep-inventory proximity rule (`keepInvEntityPlayerDeathEvent`):** Any `ServerPlayer` dying within a 256-block inflated bounding box of any `IKeepInventoryEntity` receives the `aces_spell_utils:keep_inv_on_death` attachment (preventing drops/XP/curios loss via `PlayerMixin` and events) even if that entity did not kill them.
- **Upstream example registrations & missing assets/translations:** Only `ASCreativeModeTabs` is gated by `registerExamplesInDev()`; `ExampleItemRegistry`, `ExampleArmorMaterialRegistry`, and `ExampleSpellRegistry` register unconditionally in production. `data/c/tags/item/hidden_from_recipe_viewers.json` omits 17 of the 27 example items (including `example_unqiue_ability_spellbook`, the 4 `example_armor_*`, and all 12 VFX test items). `example_armor_{helmet,chestplate,leggings,boots}` have no item models (`docs/mods/known-client-asset-issues.md` logs 8 warnings / 4 distinct paths) and no `en_us.json` keys; `school.aces_spell_utils.{hydro,technomancy}` also lack `en_us.json` keys; `example_unqiue_ability_spellbook` misspells `unique` and spawns a comet instead of the hinted "evil" effect.
- **Misleading config naming/type:** `AcesSpellUtils` registers `aces_spell_utils-common.toml` with `ModConfig.Type.SERVER`. The keys `"Mana Rend entity blacklist"` and `"Mana Steal entity blacklist"` actually toggle **whitelists** (`#aces_spell_utils:mana_{rend,steal}_whitelist`, though `directEntity.is(attacker)` always bypasses them), matching the comments rather than the key names.
- **Pack catalog blurb understates usage:** `docs/installed/catalog.toml` line 492 describes Ace's Spell Utils as *"Library the Twilight spellbooks need."* Bytecode scanning shows it is also directly referenced by [hazen-n-stuff](hazen-n-stuff.md), `mana-sub-zero`, and `mana-unifier-ars-irons-spells`.

## Technical behaviour

- **Mixins (`aces_spell_utils.mixins.json`, common only, `JAVA_17`):**
  - `server.LivingEntityMixin`: Injects into `LivingEntity.hurt` and `LivingEntity.handleDamageEvent` after `invulnerableTime` field writes to add `(int)EVASIVE`.
  - `server.PlayerMixin`: Cancels `Player.dropEquipment` when `ServerPlayer` has `ASAttachmentRegistry.KEEP_INV_ON_DEATH`.
- **Event handlers:** `AcesSpellUtilsServerEvents` implements right-click casting for `MagicGunItem` (light guns in either hand, heavy guns mainhand-only), attribute combat mechanics (`mana_steal`, `mana_rend`, `goliath_slayer`, `hunger_steal`, `spell_res_penetration`, `evasive`, `magic_damage_crit_*`, `magic_projectile_crit_*`, `magic_projectile_damage`, `life_recovery`, `vigor_reap`), `IKeepInventoryEntity` death preservation, and server tick cleanup for trails/ribbons. `SpellbookAbilities` wires comet-on-hit for the two example spellbooks. `ConfigServerStarting` copies `SERVER` config values into static fields on `ServerStartingEvent`.
- **Network payloads (`PayloadHandler`, optional channel `aces_spell_utils` v`4.0.0`):** 8 play-to-client packets (`AddShaderEffectPacket`, `RemoveShaderEffectPacket`, `TriggerImpactFramePacket`, `TriggerChromaticAberrationPacket`, `TriggerRibbonPacket`, `TriggerRoarPacket`, `TriggerDomePacket`, `TriggerShakePacket`).
- **Client systems (`AcesSpellUtilsClient`):** Ticks and renders post-processing shaders (`chromatic_aberration`, `dome_warp`, `grayscale`, `grayscale_darker`, `impact_frame`, `roar`), world-space ribbons and domes, camera shake, `aces_spell_utils:trail` particles, and `BossMusicManager` / `UniqueBossMusicManager`. Also registers Curios renderers for example spellbooks and `SheathCurioItem`.
- **Command (`RoarCommand`, permission level 2):** `/roar {zoom|ring} <source|at pos> [...]`, `/roar shake at <pos> [radius] [magnitude] [duration]`, `/roar dome at <pos> [radius] [duration]`.
- **Reusable API classes:** `AbstractDomainEntity` (domain-clash refinement ratio checked against `REFINEMENT_DIFFERENCE`), `GenericBossEntity` / `GenericUniqueBossEntity`, `IKeepInventoryEntity`, `IPhaseEntity`, `IPhaseMusicEntity`, `WizardSpellComboGoal`, `MerchantTradeUtils`, `ExtendedGeoArmorItem` / `ImbuableExtendedGeoArmorItem`, `MagicGunItem`, `MagicSpearLikeItem`, `MaceCastingItem` family, `ExtendedAbstractSpell`, `AdvancedTeleportSpell`, `AbstractSummonSpell`, `LootBagItem`.
- **Data tags shipped:** `#aces_spell_utils:boss_like_entities` (`#c:bosses`, optional `discerning_the_eldritch:ascended_one`), `#aces_spell_utils:mana_{rend,steal}_whitelist` (`irons_spellbooks:{magic_missile,firebolt,icicle}`), `#aces_spell_utils:slash_like_spell` and `#aces_spell_utils:stomp_like_spell`.

## Integrations

Installed mods verified by bytecode/data scan to reference `aces_spell_utils`:

- **`spellbooks-of-twilight-irons-spells-x-the-twilight`** (`twilight_spellbooks-0.0.4.jar`): 28 classes use `GenericBossEntity`, `IPhaseEntity`, `IPhaseMusicEntity`, `WizardSpellComboGoal`, `EmissiveGenericCustomArmorRenderer`, `SheathCurioItem` / renderer, `FlatCooldownPassiveAbilityCurio`, `PassiveAbilitySpellbook` / `UniqueSpellbook`, `LootBagItem`, `ImbuableExtendedGeoArmorItem`, `ASWeaponTiers`, `MagicGunItem`, `ASAttributeRegistry`, `ASSpellAnimations`, `ASRarities`, `ASUtils`, `BossMusicManager`, and ribbon VFX.
- **[hazen-n-stuff](hazen-n-stuff.md)** (`hazennstuff-1.4.0.14.jar`): 24 classes use `SheathCurioItem` / renderer, `LootBagItem`, `ASAttributeRegistry`, `ASSchoolRegistry`, `ASTags`, and `ASUtils`; ships `data/aces_spell_utils/tags/item/hydro_focus.json` (`hazennstuff:arcane_sea_shell`) and item models for `aces_spell_utils:{affinity_ring_hydro,scroll_hydro}`.
- **`mana-sub-zero`** (`mana_sub_zero-1.0.1.jar`): 5 classes use `ImbuableExtendedGeoArmorItem`, `ASAttributeRegistry`, and ribbon VFX.
- **`mana-unifier-ars-irons-spells`** (`ManaUnifier-2.0.5.jar`): `dev/universalelements/SchoolMappings` maps `aces_spell_utils:{hydro,ritual,technomancy}`.
- **[additional-attributes](additional-attributes.md)**: Dynamically generates `school/*`, `innate_school/*` for the 3 schools and `spell/*`, `innate_spell/*` for the 2 example spells.
- **[attributefix](attributefix.md)**: Generates 19 default (inactive) attribute clamp JSONs under `attributefix/aces_spell_utils/`.
- **[irons-spells-n-spellbooks](irons-spells-n-spellbooks.md)**, **[curios](curios.md)**, **[geckolib](geckolib.md)**, and **[irons-lib](irons-lib.md)**: Required APIs/integrations used by the library (no hard deps declared in `neoforge.mods.toml` besides `neoforge` `[21.1.186,)` and `minecraft` `[1.21.1]`).

## Needs a runtime test

- Confirm in-game whether the PvP `manaStealEvent` packet target bug and `hungerStealEvent` attacker-food-read bug trigger with any installed items from dependent mods granting `mana_steal` or `hunger_steal`.
- Confirm whether any dependent mod's armor/curio grants fractional `evasive` (`0 < x < 1`), which would wipe post-hit invulnerability frames in `evasiveEvent`.
- Confirm whether the 17 unhidden example items appear in JEI/EMI recipe viewers.

## Evidence

- `pack/mods/aces-spell-utils.pw.toml` (CurseForge project `1299492`, file `9300944`, `aces_spell_utils-1.2.7.5-1.21.1.jar`, `sha1:1890b948a0e4456b8d4df6c501170be03130759a`, side `both`).
- Jar contents at `.cache/mod-files/1890b948a0e4456b8d4df6c501170be03130759a`: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `META-INF/enumextensions.json`, `aces_spell_utils.mixins.json`, 17 `data/**/*.json` files, 96 `assets/` files (34 models, 6 shaders, `en_us.json`).
- Decompiled source under `.cache/mod-reference/src/aces-spell-utils/main/` (143 Java files): `AcesSpellUtils.java`, `registries/AS{Attribute,School,CreativeModeTabs,Attachment,DamageTypes,Particle}Registry.java`, `registries/Example{Item,Spell}Registry.java`, `events/{AcesSpellUtilsServerEvents,AcesSpellUtilsClient,SpellbookAbilities}.java`, `mixins/server/{LivingEntityMixin,PlayerMixin}.java`, `commands/RoarCommand.java`, `network/PayloadHandler.java`, `utils/{ASRarities,ASTags,AcesSpellUtilsConfig,AcesSpellUtilsClientConfig,ConfigServerStarting}.java`, `entity/spells/AbstractDomainEntity.java`, `spells/examples/*.java`, `items/weapons/{MagicGunItem,ActiveAndPassiveAbilitySwordItem,ActiveAndPassiveAbilityMagicSwordItem}.java`, and `items/example/items/**/*.java`.
- Inventory & lang: `docs/mods/reference/data/aces-spell-utils.tsv` (32 rows: 27 items, 2 spells, 3 spell schools), `.cache/mod-reference/kit/lang/aces-spell-utils.json` (91 keys), `python3 scripts/mod_reference.py show` checks for `aces_spell_utils:example_ap_sword` and `aces_spell_utils:hydro`.
- Configs & cross-mod checks: `.cache/mod-reference/server-config/aces_spell_utils-common.toml`, `.cache/mod-reference/server-config/attributefix/aces_spell_utils/*.json` (19 files), Prism `config/aces_spell_utils-client.toml`, `docs/installed/catalog.toml` line 492, `docs/mods/known-client-asset-issues.md` line 36, and bytecode/data scan of installed jars (`hazennstuff-1.4.0.14.jar`, `twilight_spellbooks-0.0.4.jar`, `mana_sub_zero-1.0.1.jar`, `ManaUnifier-2.0.5.jar`).
