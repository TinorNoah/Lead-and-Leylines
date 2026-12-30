+++
path = "mods/attributefix.pw.toml"
kind = "fix"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# AttributeFix

AttributeFix (`attributefix`, `attributefix-neoforge-1.21.1-21.1.3.jar`, `both` sides, LGPL 2.1, author `Darkhax`) raises Minecraft's default upper caps on five core `RangedAttribute` stats to `1000000.0` and writes per-attribute JSON configs so any registered `RangedAttribute` range can be edited (`0` TSV rows, `0` lang keys, `5` decompiled source files).

## In this pack

- **Build:** `attributefix-neoforge-1.21.1-21.1.3.jar` (`sha1:7aae849f6d2a6cb1368227407ea5deb552e100ba`, CurseForge `280510` / file `7115922`, `side = "both"`).
- **Dependencies:** Requires `neoforge` `[21.1.209,)`, `minecraft` `[1.21.1, 1.22)`, `bookshelf` `[21.1, 21.2)`, and `prickle` `[21.1, 21.2)` (all `BOTH`).
- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Active runtime configs:** `.cache/mod-reference/server-config/attributefix/` contains `2,119` generated JSON files across `50` namespaces (dominated by `additional_attributes` with `1,753`, `ars_nouveau` `41`, `minecraft` `31`, `irons_spellbooks` `26`, `eclipse_arcana` `22`, `resonant_arcana` `22`, `apothic_attributes` `21`, `aces_spell_utils` `19`, `additionalentityattributes` `19`, `artifacts` `12`, `epicfight` `12`, and `gunsmithlib` `11`). Exactly `5` files have `modify_range.value = true` — all five are the mod's hardcoded vanilla defaults; every other attribute stays at its registering mod's min/max.

| Attribute | ID | Default `min` | Raised `max` | Config file (`.cache/mod-reference/server-config/attributefix/`) |
|---|---|---|---|---|
| Max Health | `minecraft:generic.max_health` | `1.0` | `1000000.0` | `minecraft/generic.max_health.json` |
| Armor | `minecraft:generic.armor` | `0.0` | `1000000.0` | `minecraft/generic.armor.json` |
| Armor Toughness | `minecraft:generic.armor_toughness` | `0.0` | `1000000.0` | `minecraft/generic.armor_toughness.json` |
| Attack Damage | `minecraft:generic.attack_damage` | `0.0` | `1000000.0` | `minecraft/generic.attack_damage.json` |
| Attack Knockback | `minecraft:generic.attack_knockback` | `0.0` | `1000000.0` | `minecraft/generic.attack_knockback.json` |

- **Players notice it indirectly:** Stats that exceed vanilla's low caps (especially high armor, armor toughness, attack damage, max health, and knockback from Apotheosis affixes, Hardmode boss scaling, and late-game gear) are not silently clamped below `1000000.0`.

### Problems found

- **Existing doc drift:** `docs/installed/magic.md:65` (and the catalog blurb) state `"Fallen Gems needs it."`, and `docs/mods/utility.md:103` calls it `"Attribute id fixes."`. In reality, `fallen_gems_affixes-1.21.1-1.0.0.jar` lists `attributefix` as `type="optional"` (`[21.1.2,)`, `ordering="BEFORE"`, `side="BOTH"`) with no code references to it, and AttributeFix modifies `RangedAttribute` min/max caps rather than attribute IDs.
- **Local Prism instance drift (harmless):** Prism's `config/attributefix/` has `2,121` files across `51` namespaces (`2` extra files: `sable/player.sub_level_punch_cooldown.json` and `sable/player.sub_level_punch_strength.json`) and `4` differing `max.value` entries (`apothic_attributes/prot_shred.json` `1.0` vs server `0.9`; `ars_nouveau/ars_nouveau.perk.mana_regen.json` `2000.0` vs `100000.0`; `ars_nouveau/ars_nouveau.perk.max_mana.json` `10000.0` vs `1000000.0`; `neovitae/blood_shield.json` `10.0` vs `100.0`). Because `modify_range.value` is `false` on all six files, none take effect at runtime.

## Technical behaviour

- **Initialization (`NeoForgeMod`, `AttributeFixMod`):** Subscribes to `FMLLoadCompleteEvent` on `Bus.MOD`. Calls `AttributeFixMod.getInstance().init()` once (throws `IllegalStateException` if called twice).
- **Range patching (`RangeConfig`):** Iterates over `BuiltInRegistries.ATTRIBUTE`. For every `RangedAttribute` with a non-null registry key, it loads (or creates) `config/attributefix/<namespace>/<path>.json` via Prickle's `ConfigManager.load` with three fields: `modify_range` (`boolean`), `min` (`double`), and `max` (`double`). Only the 5 attributes in `RangeConfig.NEW_DEFAULT_VALUES` default to `modify_range = true` and `max = 1000000.0`; all other attributes default to `modify_range = false` and their existing `min`/`max`.
- **Applying values:** If `modify_range` is `true`, `RangeConfig.apply()` validates `min < max` (logging an error and throwing `IllegalStateException` if `min >= max`) and mutates `RangedAttribute.minValue` and `RangedAttribute.maxValue` through `AccessorRangedAttribute` when either differs from the current value.
- **Mixins:** `attributefix.mixins.json` (`JAVA_18`, `defaultRequire = 1`) registers one common mixin, `AccessorRangedAttribute` (`@Accessor` + `@Mutable` setters for `RangedAttribute.minValue` and `RangedAttribute.maxValue`). `attributefix.neoforge.mixins.json` (`JAVA_21`) registers no mixins.

## Integrations

- **[Bookshelf](bookshelf.md) & [Prickle](prickle.md):** Hard requirements (`[21.1, 21.2)`). Prickle supplies `ConfigManager` and `@Value` annotations used by `RangeConfig`.
- **[Fallen Gems & Affixes](fallen-gems-affixes.md):** Declares `attributefix` as an `optional` dependency (`[21.1.2,)`, `ordering="BEFORE"`, `side="BOTH"`) in `META-INF/neoforge.mods.toml`; no direct code reference exists in `fallen_gems_affixes`.
- **Attribute-heavy mods:** Generates default `modify_range = false` JSON stubs for registered `RangedAttribute` entries across installed mods including [Additional Attributes](additional-attributes.md) (`1,753` files), [Apothic Attributes](apothic-attributes.md) (`21` files), [Apothic Enchanting](apothic-enchanting.md) (`max_eterna.json`), [Artifacts](artifacts.md) (`12` files), and [Eternal Starlight](eternal-starlight.md) (`8` files).

## Evidence

- `pack/mods/attributefix.pw.toml` (`attributefix-neoforge-1.21.1-21.1.3.jar`, `sha1:7aae849f6d2a6cb1368227407ea5deb552e100ba`, CurseForge `280510` / `7115922`, `side = "both"`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `attributefix.mixins.json`, `attributefix.neoforge.mixins.json`.
- Decompiled source (`.cache/mod-reference/src/attributefix/main/`, 5 files): `NeoForgeMod`, `AttributeFixMod`, `Constants`, `RangeConfig`, `AccessorRangedAttribute`.
- Runtime configs: `.cache/mod-reference/server-config/attributefix/` (`2,119` files, `50` namespaces, `5` with `modify_range = true`) diffed against Prism instance `config/attributefix/` (`2,121` files, `51` namespaces, same `5` active).
- Cross-mod dependency scan across installed Prism jars (`fallen_gems_affixes-1.21.1-1.0.0.jar` `META-INF/neoforge.mods.toml` and `.cache/mod-reference/src/fallen-gems-affixes`).
- Upstream leads: `https://github.com/Darkhax-Minecraft/AttributeFix/issues`, `https://www.curseforge.com/minecraft/mc-mods/attributefix`, `https://modrinth.com/mod/attributefix`.
