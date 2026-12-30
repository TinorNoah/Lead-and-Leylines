+++
path = "mods/mana-unifier-ars-irons-spells.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mana Unifier (Ars & Iron's Spells)

Bridges [Ars Nouveau](ars-nouveau.md) and [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) by merging both mods' mana pools into one shared value, letting each mod's HUD toggle replace the other, and bundling the Universal Elements bridge for cross-mod spell damage, summon damage, and selected Holy/Abjuration healing. Players notice both mana bars reporting one combined maximum and spell scaling carrying across the two magic systems.

## In this pack

- Adds no items, blocks, entities, recipes, enchantments, or loot.
- Nothing under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` overrides or configures it, and no generated server config file exists.
- The mod's jar declares `universal_elements` incompatible because Universal Elements is bundled inside `ManaUnifier-2.0.5.jar` under package `dev.universalelements`; no separate `universal_elements` jar is installed.
- Both optional Ars school-power addons (`ars_elemental` and `ars_elemancy`) are installed. The Sauce API classes Mana Unifier reflects on (`AttributeEventHandler`, `SauceTags`, `ISchoolFocus`) are present in `META-INF/jarjar/sauce-1.21.1-0.0.78.121.jar` bundled inside [Ars Elemental](ars-elemental.md).
- Of the extra Iron's Spells addon schools listed in `SchoolMappings`, only [Ace's Spell Utils](aces-spell-utils.md) (`aces_spell_utils:hydro`, `aces_spell_utils:technomancy`, `aces_spell_utils:ritual`) is installed. `somakespells`, `traveloptics`, `cataclysm_spellbooks`, `wind_spellbooks`, `gtbcs_geomancy_plus`, `cursespells`, and `esoteric_spell` are not installed.
- Without this mod, Ars Nouveau and Iron's Spells keep separate mana pools, separate HUD bars, and unbridged spell power, summon damage, and healing.
- Pack server defaults affecting the combined pool (from `.cache/mod-reference/server-config/`): `ars_nouveau-server.toml` sets `baseMax = 100`, `baseRegen = 5`, `glyphmax = 15`, `tierMax = 50`, `tierRegen = 1`, `manaBoost = 25`, `manaRegenEnchantment = 2`, `updateInterval = 5`; `irons_spellbooks-server.toml` sets `manaRegenMultiplier = 1.0` and `manaSpawnPercent = 0.0`.

## Technical behaviour

### Unified mana pool and HUD

- **Canonical storage:** Ars Nouveau's `ManaCap` is the authoritative current-mana value.
- **Combined maximum (`MaxManaCalcEvent`, server players):** reads Ars's native max (`event.getMax()`), reads Iron's `irons_spellbooks:max_mana` after subtracting any prior `manaunifier:ars_max_mana` modifier, applies a transient `ADD_VALUE` modifier `manaunifier:ars_max_mana` equal to Ars's native max onto Iron's `max_mana`, and sets Ars's max to `arsNativeMax + ironNativeMax` (capped at `Integer.MAX_VALUE`).
- **One-time login merge (`PlayerLoggedInEvent`):** guarded by player persistent data boolean `manaunifier_initialized`. Sums current Ars and Iron mana, clamps to the combined maximum, writes Ars `ManaCap`, and pushes the same value into Iron `MagicData` inside an `INTERNAL_IRON_UPDATE` guard set.
- **Continuous sync:**
  - `ChangeManaEvent` (Iron's Spells, server players, skipped when inside `INTERNAL_IRON_UPDATE`): applies `newMana - oldMana` to Ars `ManaCap`, then writes the clamped Ars value back to `event.setNewMana(...)`.
  - `PlayerTickEvent.Post` (server players): whenever `|iron.getMana() - ars.getCurrentMana()| > 0.001F`, pushes Ars's current mana into Iron's `MagicData`.
- **HUD toggle (client-only, `manaunifier.mixins.json`):** `ArsManaHudMixin` cancels `GuiManaHUD.renderOverlay` when Iron's bar is selected; `IronManaHudMixin` cancels `ManaBarOverlay.render` when Ars's bar is selected. Default is `ars`, saved as plain text (`ars` or `iron`) in `config/manaunifier-client.txt`.

### School mappings (`SchoolMappings`)

| Ars Nouveau school | Mapped Iron's Spells schools (`irons_spellbooks` + addons in pack) | Inactive addon IDs (not installed) |
|---|---|---|
| `fire` | `irons_spellbooks:fire` | — |
| `water` | `irons_spellbooks:ice`, `aces_spell_utils:hydro` | `somakespells:aqua`, `traveloptics:aqua`, `cataclysm_spellbooks:abyssal` |
| `air` | `irons_spellbooks:lightning`, `aces_spell_utils:technomancy` | `wind_spellbooks:wind`, `cataclysm_spellbooks:technomancy` |
| `earth` | `irons_spellbooks:nature` | `gtbcs_geomancy_plus:geo`, `cataclysm_spellbooks:sand` |
| `conjuration` | `irons_spellbooks:evocation` | — |
| `necromancy` | `irons_spellbooks:blood`, `aces_spell_utils:ritual` | `cursespells:curse` |
| `abjuration` | `irons_spellbooks:holy` | `esoteric_spell:esoteric` |
| `manipulation` | `irons_spellbooks:ender` | — |

### Spell damage bridge (`SpellDamageBridge`)

- **Iron → Ars (`com.hollingsworth.arsnouveau.api.event.SpellDamageEvent.Pre`):** server-side, excludes Ars summons (`ISummon` and not `IMagicSummon`). Multiplies `event.damage` by Iron's `irons_spellbooks:spell_power` (default `1.0`) and by every mapped Iron school's `getPowerFor(caster)` (including installed addon schools in `SchoolRegistry.REGISTRY`). Ars schools come from Sauce's `SauceTags.SCHOOL_TO_DAMAGE_TYPES` (including sub-schools) plus the active glyph's `spellSchools` for `conjuration`, `necromancy`, `abjuration`, and `manipulation`.
- **Ars → Iron (`io.redspace.ironsspellbooks.api.events.SpellDamageEvent`):** server-side, excludes Iron summons (`IMagicSummon` and not `ISummon`). Reads Ars `PerkAttributes.SPELL_DAMAGE_BONUS` (`generalBonus`) plus the matching Ars school power attribute from Sauce's `AttributeEventHandler.schoolToPowerAttribute` (`schoolBonus`, `0.0` if absent). Multiplies `event.getAmount()` by `max(0.0, 1.0 + (generalBonus + schoolBonus) * 0.1)`.
- **Diagnostics hook (`LivingDamageEvent.Post`):** records final post-reduction Iron spell damage and impact-time attributes into `BridgeDiagnostics` (in-memory per player UUID).

### Summon bridge (`SummonBridge`)

- **Origin tagging:**
  - Ars `SummonEvent` (`LOWEST`): saves normalized Ars school IDs (always includes `conjuration`; stops recursion at `SpellSchools.ELEMENTAL`) to entity persistent data `universalelements:ars_summon_schools`.
  - Iron `SpellSummonEvent` (`LOWEST`): saves Iron spell school ID to `universalelements:iron_summon_school`.
- **Focus buffs on Iron summons (`SpellSummonEvent`):**
  - Holding a Sauce necromancy focus (`ISchoolFocus.getFociSchools` contains `SpellSchools.NECROMANCY`): Strength II (`amplifier = 1`) and Speed II (`amplifier = 1`) for `500` ticks (25 s).
  - Holding an Ars Nouveau `SummoningFocus`: Strength III (`amplifier = 2`) and Speed II (`amplifier = 1`) for `500` ticks (25 s).
- **Iron → Ars summons (`LivingIncomingDamageEvent`, `LOWEST`):** multiplies Ars summon damage by `max(0, spell_power) * max(0, schoolPower) * max(0, summon_damage)`, where `schoolPower` multiplies all mapped Iron schools for the saved Ars schools (always including `conjuration`).
- **Ars → Iron summons (`LivingDamageEvent.Pre`, `LOWEST`, player owners only):** adds flat damage equal to the sum of Ars school power attributes for the Iron school's mapped Ars schools (always including `conjuration`).

### Healing bridge (`HealingBridge` and `universalelements.mixins.json`)

The mixin config sets `"required": false` (each injector uses `defaultRequire: 1`) and patches five spells:

- **Ars `EffectHeal` (`ArsHealMixin`):** multiplies heal amount by Iron's `spell_power * holy_power` (and `esoteric_spell:esoteric` when installed).
- **Iron Holy `HealSpell` (`IronHealPowerMixin`):** adds `arsPower("abjuration") * 1.0` to `getSpellPower` inside `onCast`.
- **Iron Holy `BlessingOfLifeSpell` (`IronBlessingHealPowerMixin`):** adds `arsPower("abjuration") * 1.0` to `getSpellPower` inside `onCast`.
- **Iron Holy `CloudOfRegenerationSpell` (`IronCloudHealMixin`):** adds `arsPower("abjuration") * 0.5` to `getHealing` return value.
- **Iron Holy `HealingCircleSpell` (`IronHealingCircleMixin`):** adds `arsPower("abjuration") * 0.25` to `getHealing` return value.

### Commands

| Command | Side | What it outputs |
|---|---|---|
| `/manaunifier regen` | Server | Ars regen/s, Iron regen/s (`maxMana * manaRegen * 0.01 * manaRegenMultiplier * 2.0`), total regen/s, and current/max shared mana. |
| `/manaunifier totalmana`, `/manaunification totalmana` | Server | Ars max, Iron native max, and combined max mana. |
| `/universalelements [status]`, `/ue [status]` | Server | Active addon detection, live Iron→Ars multipliers, Ars→Iron bonuses, and last recorded bridge events. |
| `/universalelements last`, `/ue last` | Server | Only the last recorded Ars/Iron spell damage, summon hit, and healing bridge events for the player. |
| `/show ars`, `/show iron` | Client | Switches which mana HUD bar is rendered and persists to `config/manaunifier-client.txt`. |

## Integrations

- **Required:** [Ars Nouveau](ars-nouveau.md) (`>= 5.13.3`) and [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (`>= 1.21.1-3.16.3`).
- **Optional (installed):** [Ars Elemental](ars-elemental.md) (`>= 0.7.0.9`, bundles Sauce `0.0.78.121` used by reflection) and [Ars Elemancy](ars-elemancy.md) (`>= 1.18.3`).
- **Cross-mod schools (installed):** [Ace's Spell Utils](aces-spell-utils.md) registers `aces_spell_utils:hydro`, `aces_spell_utils:technomancy`, and `aces_spell_utils:ritual`, all mapped in `SchoolMappings`.
- **Related mana tuning:** [Ars Conflux](ars-conflux.md) alters Ars mana costs/caps; see its page for interaction notes.
- **Incompatible:** `universal_elements` (bundled inside this jar; not installed separately).

## Needs a runtime test

- Confirm `universalelements.mixins.json` (which is marked `"required": false`) applies cleanly to `EffectHeal`, `HealSpell`, `BlessingOfLifeSpell`, `CloudOfRegenerationSpell`, and `HealingCircleSpell` in this pack's installed versions of Ars Nouveau and Iron's Spells.
- Confirm shared mana max/current values stay accurate across death/respawn, dimension changes, and server restarts (only `PlayerLoggedInEvent` runs the initial merge; subsequent sync relies on `MaxManaCalcEvent`, `ChangeManaEvent`, and `PlayerTickEvent.Post`).
- Confirm `/show ars` and `/show iron` hide only the intended bar and do not conflict with other HUD mods.
- Confirm `BridgeDiagnostics` via `/ue status` reports Ars school power attributes as `yes` from the Sauce jar bundled inside Ars Elemental.
- Confirm Ace's Spell Utils (`hydro`, `technomancy`, `ritual`) school power multipliers apply as expected in both directions.

## Evidence

- Packwiz entry: `pack/mods/mana-unifier-ars-irons-spells.pw.toml` (`ManaUnifier-2.0.5.jar`, `sha1:7b9c0ff20c55754b1650f600eb2d3d16d66c07e9`, CurseForge project `1768147`, file `9354737`, side `both`).
- Jar metadata: `META-INF/MANIFEST.MF`, `META-INF/neoforge.mods.toml` (`modId="manaunifier"`, version `2.0.5`, MIT), `manaunifier.mixins.json`, `universalelements.mixins.json`.
- Decompiled source under `.cache/mod-reference/src/mana-unifier-ars-irons-spells/main/`: `dev/manaunifier/ManaUnifier.java`, `dev/manaunifier/client/ClientHudPreference.java`, `dev/manaunifier/mixin/client/{ArsManaHudMixin,IronManaHudMixin}.java`, and `dev/universalelements/{BridgeDiagnostics,HealingBridge,HealingScaling,IronSpellDamageScaling,SchoolMappings,SpellDamageBridge,SummonBridge,SummonScaling,SummonSchools,UniversalElements,UniversalElementsCommands}.java` plus `mixin/{ArsHealMixin,IronHealPowerMixin,IronBlessingHealPowerMixin,IronCloudHealMixin,IronHealingCircleMixin}.java`.
- Reflection targets verified with `javap` in `ars-elemental`'s nested `META-INF/jarjar/sauce-1.21.1-0.0.78.121.jar`: `com.alexthw.sauce.event.AttributeEventHandler.schoolToPowerAttribute`, `com.alexthw.sauce.registry.SauceTags.SCHOOL_TO_DAMAGE_TYPES`, `com.alexthw.sauce.api.item.ISchoolFocus.getFociSchools(LivingEntity)`.
- Addon school IDs verified in `.cache/mod-reference/src/aces-spell-utils/main/net/acetheeldritchking/aces_spell_utils/registries/ASSchoolRegistry.java`.
- Runtime configs inspected: `.cache/mod-reference/server-config/ars_nouveau-server.toml` and `.cache/mod-reference/server-config/irons_spellbooks-server.toml`.
