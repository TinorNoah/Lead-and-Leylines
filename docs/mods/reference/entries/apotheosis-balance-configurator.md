+++
path = "mods/apotheosis-balance-configurator.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# Apotheosis Balance Configurator

Apotheosis Balance Configurator (`apotheosis_balance` `2.1.0`) is a mixin-based multiplier and loot-rarity filter addon for [Apotheosis](apotheosis.md) that adds no items, blocks, entities, recipes, or lang keys. In this pack every config value is left at its neutral default (`1.0`, `0`, or enabled/default rounding), so the mod is currently a runtime no-op aside from generating `attributes.cfg` and syncing its config on player login.

## In this pack

- **No pack overrides shipped:** Neither `pack/config/apotheosis_balance-common.toml` nor `pack/config/apotheosis_balance/attributes.cfg` exists under `pack/config/`, and no files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `apotheosis_balance`.
- **Runtime config values are all defaults** (checked in both `.cache/mod-reference/server-config/apotheosis_balance-common.toml` and Prism `config/apotheosis_balance-common.toml`):
  - `apotheosisMultiplier = 1.0` (range `0.0`–`100.0`)
  - `affixRollChance = 1.0` (range `0.0`–`1.0`)
  - `dropLowestRarities = 0`, `dropHighestRarities = 0` (range `0`–`10`)
  - `enableAttributeBalance = true`, `enableEnchantmentBalance = true`, `enablePotionBalance = true`, `enableSpecialBalance = true`
  - `enchantmentRounding = "ALWAYS_CEIL"`, `potionRounding = "ALWAYS_CEIL"`
  - `enableDebugLogging = false`, `showCallerInfo = false`
- **Per-attribute multipliers (`attributes.cfg`):** Generated at `config/apotheosis_balance/attributes.cfg` in Placebo's `.cfg` format during `FMLCommonSetupEvent`. Every `S:multiplier` entry is `1.0` (2,124 entries in server config; 2,126 in Prism, which adds `sable:player` `sub_level_punch_cooldown` and `sub_level_punch_strength`).
- **Role in pack rules:** `docs/mods/rules.md` lists it as the chosen affix-tuning mod (with Apothic Nerf held to avoid double-rewriting affixes).

### Problems found

- **Latent global `StepFunctionMixin` side effect if `apotheosisMultiplier != 1.0`:** `StepFunctionMixin` injects into `dev.shadowsoffire.placebo.util.StepFunction.get(float)` and `getInt(float)` for all callers. When no known Apotheosis or Iron's Apothic class appears on the stack trace, `detectBonusType` returns `BonusType.UNKNOWN`, which `isBalancingEnabled` maps to `enableAttributeBalance` (`true` by default). Setting `apotheosisMultiplier` away from `1.0` would therefore also scale unrelated `StepFunction` calls across [Placebo](placebo.md) and its dependents.
- **No crash or broken content currently:** Because `apotheosisMultiplier = 1.0`, `affixRollChance = 1.0`, `dropLowestRarities = 0`, `dropHighestRarities = 0`, and all `attributes.cfg` multipliers are `1.0`, every mixin short-circuits without altering gameplay.

## Technical behaviour

- **Initialization & config sync (`ApotheosisBalancer`, `BalancerConfig`, `AttributeConfig`, `NetworkHandler`, `ConfigSyncPayload`):**
  - Registers `apotheosis_balance-common.toml` (`ModConfig.Type.COMMON`), creates `config/apotheosis_balance/`, and initializes `attributes.cfg` inside `FMLCommonSetupEvent` by iterating `BuiltInRegistries.ATTRIBUTE` (range `0.0`–`100.0`, default `1.0`, applied as `global_multiplier * attribute_multiplier * base_value`).
  - Registers a clientbound `PLAY` payload `apotheosis_balance:config_sync` (version `"1"`) via Placebo's `PayloadHelper`, sending active `BalancerConfig` values and local `AttributeConfig` multipliers on `PlayerLoggedInEvent`. On client logout (`PlayerLoggedOutEvent`), reverts to local config.
  - Note: `ConfigSyncPayload.Provider.handle` mutates static fields and `serverAttributeMultipliers` (`HashMap`) directly in the payload handler without `ctx.enqueueWork(...)`, and the payload is only sent on login (not on config reload).
- **Mixins (`apotheosis_balance.mixins.json`, common-only, `defaultRequire = 1`):**
  - `StepFunctionMixin` → `dev.shadowsoffire.placebo.util.StepFunction.{get(F)F, getInt(F)I}`: uses a `ThreadLocal<Boolean>` re-entrancy guard and stack-trace class-name matching to classify callers into `POTION` (`potionaffix`, `mobeffectaffix`), `ATTRIBUTE` (`attributebonus`, `attributeaffix`, `damagereductionbonus`, `damagereductionaffix`, `allstatsbonus`), `SPECIAL` (`durabilitybonus`, `droptransformbonus`, `mageslayerbonus`, `catalyzingaffix`, `cleavingaffix`, `enlightenedaffix`, `executingaffix`, `festiveaffix`, `psychicaffix`, `spectralshotaffix`, `thunderstruckaffix`, `manacostaffix`, `spelllevelaffix`, `spelleffectaffix`, `spelltriggeraffix`), or `UNKNOWN` (gated by `enableAttributeBalance`). Scales the return value by `apotheosisMultiplier` (truncated to `int` in `getInt`).
  - `AttributeAffixMixin` → `AttributeAffix$ModifierInst.build`: scales the returned `AttributeModifier` amount by the per-attribute multiplier only (when `enableAttributeBalance` is `true`). Because `AttributeAffix$ModifierInst.build` calls `StepFunction.get(float)` for its base value, global scaling comes from `StepFunctionMixin` and per-attribute scaling from `AttributeAffixMixin` without double-applying `apotheosisMultiplier`.
  - `AttributeBonusMixin` → `AttributeBonus.createModifier`: scales the returned `AttributeModifier` by `apotheosisMultiplier * attributeMultiplier` (when `enableAttributeBalance` is `true`). Apotheosis's `AttributeBonus` stores `Map<Purity, Float>` rather than `StepFunction`, so `apotheosisMultiplier` is applied once.
  - `MultiAttrBonusMixin` → `MultiAttrBonus$ModifierInst.build`: same `apotheosisMultiplier * attributeMultiplier` scaling (`MultiAttrBonus` also uses `Map<Purity, Float>`).
  - `EnchantmentBonusMixin` → `EnchantmentBonus.{getSocketBonusTooltip, getEnchantmentLevels}`: scales the local `int level` by `apotheosisMultiplier` using `enchantmentRounding` (`STANDARD`, `CEIL_IF_ABOVE_ONE`, `ALWAYS_CEIL`, `ALWAYS_FLOOR`), floored at minimum `1`.
  - `MobEffectBonusMixin` → `MobEffectBonus$EffectData.build`: scales `MobEffectInstance` duration (`Math.max(1, Math.round(duration * mult))`) and amplifier (via `potionRounding`, minimum `0`). Does **not** hook `EffectData.buildStacking`.
  - `SpecialBonusMixin$BloodyArrow` → `BloodyArrowBonus.onProjectileFired`: scales the `LivingEntity.hurt` amount (min `0.01F`) and `AbstractArrow.setBaseDamage` argument (min `0.0`, scaling total arrow damage rather than only the bonus multiplier).
  - `SpecialBonusMixin$LeechBlock` → `LeechBlockBonus.onShieldBlock`: scales the `LivingEntity.heal` amount (min `0.0`).
  - `AffixLootEntryMixin` → `AffixLootEntry.<init>`: sorts the allowed `Set<LootRarity>` by `LootRarity::sortIndex` and trims `dropLowestRarities` from the front and `dropHighestRarities` from the back; keeps the median element (`sorted.get(sorted.size() / 2)`) if the result would be empty.
  - `AffixLootRuleMixin` → `LootRule$AffixLootRule.execute`: cancels affix rolling when `affixRollChance <= 0.0` or `ctx.rand().nextFloat() >= affixRollChance`.

## Integrations

- **Required dependencies (`META-INF/neoforge.mods.toml`):** `neoforge` `[21.1.230,)`, `minecraft` `[1.21.1]`, [Placebo](placebo.md) `[9.9.1,)` (installed `9.9.4`), [Apotheosis](apotheosis.md) `[8.5.3,)` (installed `8.9.1`), `apothic_attributes` `[2.9.1,)` (installed `2.11.0`).
- **Optional dependency:** `irons_apothic` `[0,)` — **installed** (`apotheosis-x-irons-spellbooks-compat.pw.toml`, `irons_apothic-2.2.9.jar`). Its `ManaCostAffix`, `SpellEffectAffix`, `SpellLevelAffix`, `SpellTriggerAffix`, and `ImbuedSpellTriggerAffix` classes match `StepFunctionMixin`'s `SPECIAL` branch, and `SchoolAttributeAffix` matches `ATTRIBUTE`.
- **Coexistence with `apotheosis-no-flight`:** Both mods contain a class named `AttributeAffixMixin`, but they target different Apotheosis methods (`AttributeAffix$ModifierInst.build` here vs `AttributeAffix.canApplyTo` and `addModifiers` in `apotheosisnoflight`), so they do not conflict.

## Needs a runtime test

- Confirm before ever setting `apotheosisMultiplier != 1.0` that non-Apotheosis `StepFunction` callers (and `MobEffectBonus$EffectData.buildStacking`, which is unhooked) behave as intended.
- Verify `EnchantmentBonusMixin` rounding modes (`ALWAYS_CEIL` vs `STANDARD`) and `ConfigSyncPayload` login sync on a dedicated server if non-default values are later introduced in `pack/config/`.

## Evidence

- Packwiz entry: `pack/mods/apotheosis-balance-configurator.pw.toml` (`apotheosis_balance-1.21.1-2.1.0.jar`, `sha1:bd0a85827d1a23b80bf08f0f280fad94f32601dc`, `side = "both"`, CurseForge project `1379530` / file `8210944`).
- Jar metadata & mixins inspected from `.cache/mod-files/bd0a85827d1a23b80bf08f0f280fad94f32601dc`: `META-INF/neoforge.mods.toml` (authors `Ringo Studio`, license `MIT`), `META-INF/MANIFEST.MF`, `pack.mcmeta`, `apotheosis_balance.mixins.json` (no lang keys, no `data/` or `assets/` content).
- Decompiled source inspected under `.cache/mod-reference/src/apotheosis-balance-configurator/main/`: all 15 `.java` files (`ApotheosisBalancer`, `BalancerConfig`, `AttributeConfig`, `BonusType`, `ConfigSyncPayload`, `NetworkHandler`, and all 9 mixin files).
- Cross-checked target jars/sources: `Apotheosis-1.21.1-8.9.1.jar` (`AttributeAffix.java`, `AttributeBonus.java`, `MultiAttrBonus.java`, `EnchantmentBonus.java`, `MobEffectBonus.java`, `BloodyArrowBonus.java`, `LeechBlockBonus.java`, affix/bonus class list) and `irons_apothic-2.2.9.jar` (affix class list).
- Runtime configs inspected: `.cache/mod-reference/server-config/apotheosis_balance-common.toml`, `.cache/mod-reference/server-config/apotheosis_balance/attributes.cfg`, and Prism `config/apotheosis_balance-common.toml` + `config/apotheosis_balance/attributes.cfg`.
- Pack docs & override search: `rg` across `pack/kubejs/`, `pack/global_packs/`, and `pack/config/` returned zero matches; checked `docs/mods/rules.md` and `docs/mods/content.md`.
