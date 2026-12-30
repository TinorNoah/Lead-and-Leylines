+++
path = "mods/additional-attributes.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Additional Attributes

Adds player and magic attributes for fishing, looting, crop harvesting, scroll retention, and [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) spell levels and innate spells. In this pack it ships no items, blocks, entities, or recipes of its own; it is required by `fallen_gems_affixes` (Fallen Gems & Affixes) for its spell-level and innate-spell gem bonuses.

## In this pack

- No file under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` overrides or configures it.
- Generated `additional_attributes-server.toml` matches defaults identically in both `.cache/mod-reference/server-config/` and Prism:
  - `allow_max_level_one_increase = false` (spells with max level 1 cannot be boosted above 1)
  - `innate_unlocks_eldritch = false` (innate spell/school attributes do not bypass `isLearned` for eldritch spells)
  - `skip_innate = false` (innate spell options are still added even when an equal or stronger copy is already present)
- `attributefix` generates 1,753 JSON files under `attributefix/additional_attributes/` (7 core + 41 `school/*` + 41 `innate_school/*` + 832 `spell/*` + 832 `innate_spell/*`), all with `modify_range.value = false`. Prism has the same 1,753 unmodified files.
- [Apotheosis Balance Configurator](apotheosis-balance-configurator.md) generates 1,741 `additional_attributes:*` blocks in `apotheosis_balance/attributes.cfg`, all left at default `S:multiplier=1.0`.
- Active mixins in this pack: `EnchantmentHelperMixin`, `EntityAccess`, `FishingHookAccess`, and the four `irons_spellbooks` mixins (`AbstractSpellMixin`, `AttributeMixin`, `ScrollMixin`, and client `ClientPacketListenerMixin`). `FishingHookMixin` is skipped because [Apotheosis](apotheosis.md) is installed, and `aquaculture.AquaFishingBobberEntityMixin` is skipped because `aquaculture` is not installed.

### Problems found

- **Upstream bug — dynamic `school/*` and `spell/*` attributes only attach to players:** In `ISAttributes.setAttributes`, `attribute.getRegisteredName().replace("attribute.additional_attributes.", "")` strips the translation prefix instead of `"additional_attributes:"`. Because `getRegisteredName()` returns `additional_attributes:school/...` and `additional_attributes:spell/...`, the `startsWith("school/") || startsWith("spell/")` check is always false, so those attributes are attached only to `EntityType.PLAYER` instead of all entity types. Only `additional_attributes:spell_general` attaches to non-player entities.
- **Incomplete translations:** The jar's `assets/additional_attributes/lang/en_us.json` covers 186 attributes (the 7 core attributes plus `irons_spellbooks`'s 9 `innate_school/*`, 106 `innate_spell/*`, and 64 `spell/*` entries) and omits `school/irons_spellbooks/*` plus all 14 addon namespaces.
- **Unused attribute:** `additional_attributes:respiration` is registered and attached to players but never referenced anywhere in code; its language entry marks it unused and replaced by `minecraft:generic.oxygen_bonus`.
- **Downstream/config mismatches (not caused by this jar):**
  - `fallen_gems_affixes` references `additional_attributes:innate_spell/cataclysm_spellbooks/desert_winds` in `data/fallen_gems_affixes/extra_gem_bonuses/compat/verdanite_shard_light.json`, while `cataclysm_spellbooks` is not installed (`cataclysm-spellbosses` uses the `cataclysm_spellbosses` namespace).
  - `apotheosis_balance/attributes.cfg` collapses the 7 dot-containing `bks_weapon_arts` spell IDs (`epicfight.*`) into two `epicfight` blocks (`additional_attributes:{spell,innate_spell}/bks_weapon_arts/epicfight`), accounting for the 1,741 vs 1,753 count difference against `attributefix`.

## Abilities and progression

All attributes are registered as syncable `RangedAttribute` values defaulting to `0.0`.

| Name | ID | Range | Entities | What it does |
|---|---|---|---|---|
| Fishing Lure | `additional_attributes:fishing_lure` | `0.0`–`1024.0` | Players | Modifies `EnchantmentHelper.getFishingTimeReduction` via `getIntValue` (stochastically rounding fractional values to an integer before casting back to `float`) |
| Fishing Luck | `additional_attributes:fishing_luck` | `0.0`–`1024.0` | Players | Modifies `EnchantmentHelper.getFishingLuckBonus` via `getIntValue` |
| Looting | `additional_attributes:looting` | `0.0`–`1024.0` | Players | Modifies `EnchantmentHelper.getEnchantmentLevel` for `minecraft:looting` via `getIntValue` |
| Respiration | `additional_attributes:respiration` | `0.0`–`1024.0` | Players | Unused and scheduled for removal (replaced by `minecraft:generic.oxygen_bonus`) |
| Harvesting | `additional_attributes:harvest` | `0.0`–`1024.0` | Players | Used by global loot modifier `additional_attributes:harvest_loot_amplifier` to scale dropped `c:crops` counts when a `ServerPlayer` breaks a `minecraft:crops` block |
| Keep Scroll | `additional_attributes:keep_scroll` | `0.0`–`1.0` | Players | Registered when `irons_spellbooks` is loaded; chance for a non-creative player to keep a spell scroll after casting |
| General Spell Level | `additional_attributes:spell_general` | `0.0`–`100.0` | All living entities | Registered when `irons_spellbooks` is loaded; modifies the effective level of all spells in `ModifySpellLevelEvent` |
| Dynamic school level | `additional_attributes:school/<ns>/<id>` | `0.0`–`100.0` | Players only (see bug above) | 41 generated across 9 namespaces; modifies spell levels for that school |
| Dynamic innate school | `additional_attributes:innate_school/<ns>/<id>` | `0.0`–`100.0` | Players | 41 generated across 9 namespaces; grants all spells of that school in the spell selection wheel at the computed integer level |
| Dynamic spell level | `additional_attributes:spell/<ns>/<id>` | `0.0`–`100.0` | Players only (see bug above) | 832 generated across 15 namespaces; modifies the level of that specific spell |
| Dynamic innate spell | `additional_attributes:innate_spell/<ns>/<id>` | `0.0`–`100.0` | Players | 832 generated across 15 namespaces; grants that specific spell in the spell selection wheel at the computed integer level |

Dynamic attribute counts by namespace (from generated `attributefix/additional_attributes/` files):

- **Schools (41 each of `school/*` and `innate_school/*`):** `aces_spell_utils` (3), `create_spellbook` (1), `eclipse_arcana` (11), `farmers_spell` (1), `hazentouvelib` (3), `irons_spellbooks` (9), `resonant_arcana` (11), `twilight_arcana` (1), `twilight_spellbooks` (1).
- **Spells (832 each of `spell/*` and `innate_spell/*`):** `aces_spell_utils` (2), `alshanex_familiars` (7), `arcane_mag` (20), `bks_weapon_arts` (139), `cataclysm_spellbosses` (6), `create_spellbook` (14), `eclipse_arcana` (181), `farmers_spell` (8), `grandsigil` (18), `hazennstuff` (38), `irons_spellbooks` (111), `iss_create_additions` (10), `resonant_arcana` (248), `twilight_arcana` (8), `twilight_spellbooks` (22).

## Technical behaviour

- **Dynamic base-value overwrite:** `AAttributes.getAttributeValue(entity, attribute, base)` calls `instance.setBaseValue(base)` whenever the stored base differs from the passed `base` (the enchantment level or item drop count), then returns `instance.getValue()`. Modifiers (`ADD_VALUE`, `ADD_MULTIPLIED_BASE`, `ADD_MULTIPLIED_TOTAL`) stack on that incoming value, while any manually set base value on `fishing_lure`, `fishing_luck`, `looting`, or `harvest` is overwritten on the next trigger.
- **Stochastic rounding:** `AAttributes.getIntValue` takes the integer floor and adds 1 if `entity.getRandom().nextFloat()` is less than the fractional remainder.
- **Spell level calculation:** `SpellUtils.calculateSpellLevel` (bound to `ModifySpellLevelEvent` at `EventPriority.LOWEST`) combines modifiers from `spell_general`, `school/<ns>/<id>`, and `spell/<ns>/<id>` in standard vanilla order (`ADD_VALUE`, then `ADD_MULTIPLIED_BASE`, then `ADD_MULTIPLIED_TOTAL`) starting from `originalLevel`. Results are clamped to `[0, max(100, originalLevel)]`; spells with `maxLevel == 1` are left at `originalLevel` unless `allow_max_level_one_increase` is `true`.
- **Zero-level cast guard:** `AbstractSpellMixin.canBeCastedBy` returns a failure `CastResult` (`ui.additional_attributes.cast_error_no_spell_level`: `"You do not possess the knowledge required to cast this spell"`) whenever `spellLevel == 0`.
- **Innate spell sync:** `AttributeMixin` flags `Attribute` instances whose `descriptionId` starts with `attribute.additional_attributes.innate_school/` or `attribute.additional_attributes.innate_spell/` via `InnateAttribute`. `ClientPacketListenerMixin` watches `handleUpdateAttributes` and calls `ClientMagicData.updateSpellSelectionManager()` when any flagged attribute changes.
- **Innate spell modifiers:** `ISEvents.modifySpellSelection` sums base values across matching `innate_school/*` and `innate_spell/*` attributes, deduplicates `AttributeModifier` instances into sets per operation, evaluates `ADD_VALUE` / `ADD_MULTIPLIED_BASE` / `ADD_MULTIPLIED_TOTAL`, and adds spells with integer level > 0 under source `"innate_spells"`.
- **Harvest loot modifier:** `data/additional_attributes/loot_modifiers/harvest_loot_amplifier.json` (registered in `data/neoforge/loot_modifiers/global_loot_modifiers.json`, `replace: false`, empty conditions) checks `LootContextParams.BLOCK_STATE` (`minecraft:crops`) and `LootContextParams.THIS_ENTITY` (`ServerPlayer`), then adjusts only loot stacks matching `c:crops`.
- **Conditional mixin plugin (`ApplyMixinPlugin`):** Skips `FishingHookMixin` if `apotheosis` is loaded; for two-segment mixin paths `<modid>.<Class>`, loads the mixin only if `<modid>` is present in `LoadingModList`.

## Integrations

- `fallen_gems_affixes`: only installed mod declaring `additional_attributes` (`[1.2.2,)`) as a required dependency. Uses `spell_general`, all 9 `school/irons_spellbooks/*` attributes, `innate_spell/irons_spellbooks/{devour,divine_smite}`, and (missing mod) `innate_spell/cataclysm_spellbooks/desert_winds` in its gem/bonus JSONs. Also bundles its own `assets/additional_attributes/lang/en_us.json` containing older `spell_type_*` keys and 7 addon innate-spell names.
- [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md): optional in `neoforge.mods.toml`, detected at runtime via `ModList.get().isLoaded("irons_spellbooks")`. Triggers registration of `keep_scroll`, `spell_general`, and dynamic per-spell/per-school attributes across all installed Iron's Spells addons (including [Alshanex's Familiars](alshanexs-familiars.md), [Apex Arcana](apex-arcana-irons-spells-n-spellbooks-addon.md), [Cataclysm Spellbosses](cataclysm-spellbosses.md), [Eclipse Arcana](eclipse-arcana-irons-spells-addon.md), [Hazen 'N Stuff](hazen-n-stuff.md), and [HazentouveLib](hazentouvelib.md)).
- [Apotheosis](apotheosis.md): presence disables `FishingHookMixin`.
- `attributefix`: generates default range configs for all 1,753 registered attributes.
- [Apotheosis Balance Configurator](apotheosis-balance-configurator.md): generates default multiplier entries (`1.0`) for `additional_attributes:*`.

## Needs a runtime test

- Confirm in-game how `additional_attributes:fishing_lure` interacts with vanilla 1.21.1's `EnchantmentHelper.getFishingTimeReduction` (which returns seconds as a float) while `FishingHookMixin` is disabled by Apotheosis.
- Confirm whether `additional_attributes:school/*` and `spell/*` modifiers fail to affect non-player casters (mobs/bosses/summons) as predicted from `ISAttributes.setAttributes`.

## Evidence

- Packwiz entry: `pack/mods/additional-attributes.pw.toml` — `additional_attributes-1.21.1-1.2.3.jar`, `sha1:ce0d8497fba2d52281f409e11327a1c0ada76aa6`, CurseForge project `986624`, file `9687889`, side `both`.
- Jar metadata & data: `META-INF/neoforge.mods.toml` (`modId = "additional_attributes"`, version `1.2.3`, MIT License, author `Cadentem`, deps `neoforge [21.1.1,)` and `minecraft [1.21]`), `META-INF/MANIFEST.MF`, `pack.mcmeta`, `additional_attributes.mixins.json`, `assets/additional_attributes/lang/en_us.json` (373 keys), `data/additional_attributes/loot_modifiers/harvest_loot_amplifier.json`, `data/neoforge/loot_modifiers/global_loot_modifiers.json`.
- Decompiled source (`.cache/mod-reference/src/additional-attributes/main/`): all 23 classes read (`AA`, `AAttributes`, `AALootModifiers`, `ServerConfig`, `HarvestLootAmplifier`, `Utils`, `ISAttributes`, `ISEvents`, `InnateAttribute`, `SpellUtils`, `ApplyMixinPlugin`, `EnchantmentHelperMixin`, `EntityAccess`, `FishingHookAccess`, `FishingHookMixin`, `AquaFishingBobberEntityMixin`, `AbstractSpellMixin`, `AttributeMixin`, `ClientPacketListenerMixin`, `ScrollMixin`, and datagen classes).
- Runtime configs: `.cache/mod-reference/server-config/additional_attributes-server.toml` (diffed identical to Prism config), `.cache/mod-reference/server-config/attributefix/additional_attributes/` (1,753 JSONs, verified identical count and unmodified in Prism), `.cache/mod-reference/server-config/apotheosis_balance/attributes.cfg` (1,741 `additional_attributes:*` blocks, all `1.0`).
- Dependent check: scanned cached `neoforge.mods.toml` across `pack/mods/*.pw.toml` and inspected `fallen_gems_affixes-1.21.1-1.0.0.jar` (`sha1:5cd3c5604e74ab5747df484c8f9c6a0b10138bfb`).
- Pack search: `rg` across `pack/kubejs`, `pack/global_packs`, `pack/config`, and `python3 scripts/mod_reference.py show additional_attributes` confirmed zero pack overrides, recipes, tags, or loot table references.
