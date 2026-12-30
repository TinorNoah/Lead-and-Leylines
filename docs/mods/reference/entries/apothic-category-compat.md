+++
path = "mods/apothic-category-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "pack-override", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Apothic Category Compat

Adds an [Apotheosis](apotheosis.md) `loot_category_overrides` item data map for modded ranged weapons, bidents, dual-purpose pickaxe weapons, staffs, and scythes, plus a config-driven affix blacklist command. It adds no items, blocks, entities, recipes, or lang keys of its own.

## In this pack

- Shipped as `apothic_category_compat-2.1.0.jar` (`side = "both"` for singleplayer parity; jar metadata sets `displayTest = "IGNORE_SERVER_VERSION"`).
- Default runtime config `apothic_category_compat-common.toml` is identical in both the server-config snapshot and the local Prism instance: `weapon_pickaxes_as_melee = true` and `affix_blacklist = []`. No custom config override exists under `pack/config/`, and no KubeJS scripts or FTB Quests reference `apothic_category_compat`.
- The pack datapack `pack/global_packs/required_data/lead-leylines-load-fixes/` (see [datapacks](../pack/datapacks.md)) also ships `data/apotheosis/data_maps/item/loot_category_overrides.json` without `"replace": true`, duplicating three bow entries (`born_in_chaos_v1:pumpkinhandgun`, `twilightforest:block_and_chain`, `twilightforest:cube_of_annihilation`). Because it merges rather than replaces, the rest of this jar's data map remains active.
- Of the 57 entries in the jar's `loot_category_overrides.json`:
  - **8 unconditional entries** match items present in this pack and apply `apotheosis:bow`.
  - **1 tag entry** (`#apothic_category_compat:weapon_pickaxes`) is enabled by `weapon_pickaxes_as_melee = true` and applies `apotheosis:melee_weapon` to **9 items**, all present in this pack.
  - **12 unconditional entries** target absent mods and fail to resolve during data-map loading.
  - **36 conditional entries** (`apothic_compats:staff` and `apothic_compats:scythe`, 15 present in this pack and 21 absent) are inactive because they require both `apothic_compats` and `malum`, and Malum is not installed.
- The affix blacklist is empty (`affix_blacklist = []`), so it currently disables no affixes.

### Problems found

1. **12 dead unconditional data-map entries log `DataMapLoader` errors every boot.** `data/apotheosis/data_maps/item/loot_category_overrides.json` unconditionally references 5 absent ranged weapons (`alexscaves:raygun`, `alexscaves:dreadbow`, `alexsmobs:hemolymph_blaster`, `alexsmobs:blood_sprayer`, `undergarden:slingshot`) and 7 absent bidents (`landsoficaria:{chert,chalkos,kassiteros,orichalcum,vanadiumsteel,sideros,molybdenumsteel}_bident`). The local Prism `latest.log` confirms 12 `Object with ID ... specified in data map for registry minecraft:item doesn't exist` ERROR lines from `net.neoforged.neoforge.registries.DataMapLoader` (lines 13144–13155).
2. **Stale pack docs say the mod is removed.** `docs/mods/deferred.md` (line 33) and `docs/mods/load-fixes-inventory.md` (lines 247–254, 369) still state that Apothic Category Compat was removed on 2026-09-27 (`apothic_compat-2.0.2.jar`) and that its affix-blacklist config is gone, while `pack/mods/apothic-category-compat.pw.toml` ships `apothic_category_compat-2.1.0.jar` and `lead-leylines-load-fixes` still carries the duplicate 3-item `loot_category_overrides.json` remnant.
3. **Catalog and manifest blurb misstate scope.** `docs/installed/catalog.toml` (line 529) and generated `docs/mods/manifest.md` (line 58) say `"Apotheosis loot categories for Cataclysm, Twilight Forest, and Epic Fight."`, but `apothic_category_compat-2.1.0.jar` contains no Epic Fight references. Its active in-pack overrides cover Cataclysm, Born in Chaos, Twilight Forest, and Forbidden & Arcanus.
4. **Emptying `affix_blacklist` does not re-enable affixes on `/acc reload`.** In `AffixBlacklist.apply()`, an empty blacklist returns `0` immediately instead of rebuilding `AffixRegistry.INSTANCE.byType`. If operators add an affix ID, reload, and later clear the list back to `[]`, previously removed affixes remain excluded from new rolls until `/reload` or a server restart runs `AffixRegistry.onReload`. (No effect while `affix_blacklist = []`.)

## Technical behaviour

### Loot category overrides

Apotheosis resolves an item's category in `LootCategory.forItem(ItemStack)` by checking `BuiltInRegistries.ITEM.getData(Apoth.DataMaps.LOOT_CATEGORY_OVERRIDES, key)` before falling back to each category's predicate. This mod supplies `data/apotheosis/data_maps/item/loot_category_overrides.json` (57 entries total) and tag `data/apothic_category_compat/tags/item/weapon_pickaxes.json` (9 optional entries, `"replace": false`).

| Target category | Condition | Count (in pack / absent) | Entries |
|---|---|---|---|
| `apotheosis:bow` | None | 8 / 5 | In pack: `born_in_chaos_v1:pumpkinhandgun`, `cataclysm:{cursed_bow,wrath_of_the_desert,void_assault_shoulder_weapon,wither_assault_shoulder_weapon,laser_gatling}`, `twilightforest:{block_and_chain,cube_of_annihilation}`. Absent: `alexscaves:{raygun,dreadbow}`, `alexsmobs:{hemolymph_blaster,blood_sprayer}`, `undergarden:slingshot`. |
| `apotheosis:trident` | None | 0 / 7 | Absent: `landsoficaria:{chert,chalkos,kassiteros,orichalcum,vanadiumsteel,sideros,molybdenumsteel}_bident`. |
| `apotheosis:melee_weapon` | `apothic_category_compat:config_flag` (`weapon_pickaxes_as_melee`) | 9 / 0 (1 tag entry) | Tag `#apothic_category_compat:weapon_pickaxes` (all `"required": false`, all present in runtime `tags_item.json`): `cataclysm:{void_forge,infernal_forge}`, `forbidden_arcanus:{wooden,stone,iron,golden,diamond,netherite,reinforced_deorum}_blacksmith_gavel`. |
| `apothic_compats:staff` | `mod_loaded: apothic_compats` and `mod_loaded: malum` | 15 / 14 (inactive) | In pack: `irons_spellbooks:staff_of_the_nines`, `twilightforest:{lifedrain,twilight,zombie,fortification}_scepter`, `iceandfire:{cockatrice_scepter,dread_queen_staff,lich_staff,pixie_wand}`, `forbidden_arcanus:{draco_arcanus_scepter,draco_arcanus_staff,magic_wand}`, `deeperdarker:sonorous_staff`, `born_in_chaos_v1:{bonescaller_staff,staffof_blindness}`. Absent: `ice_and_fire_spellbooks:{dragon_priest,draconic_inferno,draconic_cryonic,draconic_tempest}_staff`, `mahoutsukai:{mystic_staff,spatial_disorientation_staff,staff_emrys}`, `aether:{cloud,nature}_staff`, `alexscaves:{sea,sugar}_staff`, `traveloptics:{titanlord_scepter,titanlord_scepter_retro,titanlord_scepter_tectonic}`. |
| `apothic_compats:scythe` | `mod_loaded: apothic_compats` and `mod_loaded: malum` | 0 / 7 (inactive) | Absent: `landsoficaria:{chert,chalkos,kassiteros,orichalcum,vanadiumsteel,sideros,molybdenumsteel}_scythe`. |

### Condition codec, config, and commands

- **Condition codec (`apothic_category_compat:config_flag`)**: Registered on `NeoForgeRegistries.Keys.CONDITION_CODECS` via `ConfigFlagCondition`. Only recognizes `"weapon_pickaxes_as_melee"`; any unknown key logs a warning and returns `true`. Because it runs during datapack loading, changing `weapon_pickaxes_as_melee` requires `/reload` or a restart rather than `/acc reload`.
- **Config file (`config/apothic_category_compat-common.toml`)**: Managed directly with NightConfig (`ApothicCategoryCompatConfig`), not NeoForge's `ModConfigSpec`. If missing and legacy `apothic_compat-common.toml` exists, the legacy file is renamed into place. Tolerates a trailing EOF `ParsingException` containing `"Not enough data available"`.
  - `weapon_pickaxes_as_melee` (boolean, default `true`): Controls whether `#apothic_category_compat:weapon_pickaxes` resolves to `apotheosis:melee_weapon`.
  - `affix_blacklist` (string array of `namespace:path` IDs, default `[]`): Affix IDs excluded from `AffixRegistry.INSTANCE.byType`. Invalid IDs and non-string entries log warnings and are skipped.
- **Affix blacklist (`AffixBlacklist`)**: Runs on `ServerStartedEvent`, on `OnDatapackSyncEvent` when `event.getPlayer() == null`, and via the reload command. Reflectively replaces the private `byType` `ImmutableMultimap` field on `AffixRegistry.INSTANCE` (confirmed present in installed Apotheosis 8.9.1 at `AffixRegistry.java:34`, used by `AffixHelper.byType` / `LootController.java:85`). Unknown affix IDs are logged as warnings; existing items keep already-rolled affixes.
- **Commands**: `/apothiccategorycompat reload` and alias `/acc reload` (both require permission level 2). Checks mtime and byte-array hash before reapplying, returning `"No changes detected."` if unchanged or `"Affix blacklist reloaded: <n> disabled"` with optional added/removed counts. Note that `lastFileMtime`, `lastFileHash`, and `reloadStateCaptured` are not initialized on `ServerStartedEvent`, so the first `/acc reload` after boot always runs.

## Integrations

| Mod | Relationship |
|---|---|
| [Apotheosis](apotheosis.md) | Required dependency (`[8.5,9)`, installed `8.9.1`). Consumes `data/apotheosis/data_maps/item/loot_category_overrides.json` and exposes `AffixRegistry.byType` that `AffixBlacklist` rewrites. |
| [Apothic Compats](apothic-compats.md) | Soft target (`0.2.6.1` installed). Its `Comp.java` registers `apothic_compats:staff` and `apothic_compats:scythe` only when `malum` is loaded; because Malum is absent, all 36 staff/scythe entries in this jar stay disabled. |
| [L_Ender's Cataclysm](lendercataclysm.md) | Soft target. 5 ranged weapons get `apotheosis:bow`; `cataclysm:void_forge` and `cataclysm:infernal_forge` get `apotheosis:melee_weapon`. |
| [Born in Chaos](born-in-chaos.md) | Soft target. `born_in_chaos_v1:pumpkinhandgun` gets `apotheosis:bow`. Its two staffs remain uncategorized by this mod (gated on Malum). |
| [The Twilight Forest](the-twilight-forest.md) | Soft target. `twilightforest:block_and_chain` and `twilightforest:cube_of_annihilation` get `apotheosis:bow`. Its four scepters remain gated on Malum. |
| [Forbidden & Arcanus](forbidden-arcanus.md) | Soft target. All 7 blacksmith gavels get `apotheosis:melee_weapon`. Its two Draco Arcanus items and magic wand remain gated on Malum. |
| [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md), [Ice and Fire CE](iceandfire-ce.md), [Deeper and Darker](deeperdarker.md) | Soft targets whose staff/scepter/wand entries are present in this pack but disabled by the `malum` load condition. |
| `lead-leylines-load-fixes` ([datapacks](../pack/datapacks.md)) | Duplicates the 3 Born in Chaos / Twilight Forest bow overrides without `"replace": true`. |

No other installed jar (`apotheosis`, `apothic_compats`, `hephaestus_tools`, `neovitae`) overrides the same item IDs in `loot_category_overrides.json`.

## Needs a runtime test

- Confirm in-game that the 8 active bow overrides and 9 active `weapon_pickaxes` melee overrides actually roll the expected Apotheosis affixes on drops and at a reforging table (especially `cataclysm:void_forge`, `cataclysm:infernal_forge`, and `forbidden_arcanus:*_blacksmith_gavel`).
- Confirm whether `AffixBlacklist` works cleanly against Apotheosis 8.9.1 when populated, including confirming that clearing `affix_blacklist` back to `[]` leaves previously removed affixes disabled until `/reload` or restart.

## Evidence

- Pack entry: `pack/mods/apothic-category-compat.pw.toml` (`apothic_category_compat-2.1.0.jar`, `sha1:da85ef9f6e9d7caf9da4b66eda4bc443e75ee3c7`, `side = "both"`, CurseForge project `1516278` / file `8264124`).
- Jar metadata: `META-INF/neoforge.mods.toml` (`modId = "apothic_category_compat"`, `version = "2.1.0"`, author `Nightwielder23`, `license = "MIT"`, `displayTest = "IGNORE_SERVER_VERSION"`, requires `neoforge [21.1.0,)`, `minecraft [1.21.1,1.22)`, `apotheosis [8.5,9)`), `META-INF/MANIFEST.MF`, `pack.mcmeta` (`pack_format = 48`). No mixins, access transformers, jar-in-jar entries, assets, or lang keys.
- Decompiled source under `.cache/mod-reference/src/apothic-category-compat/main/`: `ApothicCategoryCompat.java`, `command/ReloadCommand.java`, `compat/AffixBlacklist.java`, `condition/ConfigFlagCondition.java`, `config/ApothicCategoryCompatConfig.java`.
- Jar data files: `data/apotheosis/data_maps/item/loot_category_overrides.json` (57 entries) and `data/apothic_category_compat/tags/item/weapon_pickaxes.json` (9 optional entries).
- Runtime verification: `.cache/mod-reference/runtime/items.json`, `.cache/mod-reference/runtime/tags_item.json` (`apothic_category_compat:weapon_pickaxes`), `.cache/mod-reference/server-config/apothic_category_compat-common.toml`, Prism instance config `apothic_category_compat-common.toml`, and Prism `logs/latest.log` lines 13144–13155 (`DataMapLoader` ERRORs for all 12 absent unconditional items).
- Cross-mod verification: `.cache/mod-reference/src/apotheosis/main/dev/shadowsoffire/apotheosis/affix/AffixRegistry.java` (`byType` field), `loot/LootCategory.java` (`forItem`), `loot/LootController.java` (line 85), `.cache/mod-reference/src/apothic-compats/main/ianm1647/apothic_compats/Comp.java` (lines 75, 138–139), and scan of `loot_category_overrides.json` across installed jars in `LL-claude-test/.minecraft/mods/`.
- Pack overrides and docs: `pack/global_packs/required_data/lead-leylines-load-fixes/data/apotheosis/data_maps/item/loot_category_overrides.json`, `docs/mods/deferred.md` (line 33), `docs/mods/load-fixes-inventory.md` (lines 247–254, 369), `docs/installed/catalog.toml` (line 529), `docs/mods/manifest.md` (line 58).
