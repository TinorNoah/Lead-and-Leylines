+++
path = "mods/ftb-quests-forge.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# FTB Quests (NeoForge)

FTB Quests (`ftbquests`, `ftb-quests-neoforge-2101.1.42.jar`, `both` sides) powers the pack's progression questbook (`pack/config/ftbquests/quests/`), task screens, loot crates, and quest/stage barriers. It registers 14 TSV IDs: 1 block (`ftbquests:aux_task_screen`) and 13 items.

Required dependencies: `architectury`, `ftblibrary`, `ftbteams`. Bundled JarJar libraries: none.

## In this pack

- **Pack questbook (`pack/config/ftbquests/quests/`, detailed in `docs/mods/reference/pack/quests.md`):**
  - `9` chapter groups (`chapter_groups.snbt`), **`22` chapters** (`getting_started`, `act1_{astral_shatter,chromatic_abyss,fallen_metropolis,scorched_crucible,verdant_veil}`, `act2_{crown_of_dominion,starlight_reckoning}`, `act3_{orbital_frontier,zero_point_purge}`, `steam_age`, `oil_age`, `electric_age`, `tech_{applied_energistics,create_storage,nuclear_quantum}`, `magic_arcane_schools`, `combat_arsenal_bosses`, `powers_fracture_shards`, `field_surveys`, `lore_and_relics`, `useful_mods`).
  - `data.snbt`: `default_autoclaim_rewards: "disabled"`, `default_consume_items: false`, `default_quest_shape: "circle"`, `default_reward_team: false`, `fallback_locale: "en_us"`, icon `kubejs:leyline_anchor_core`.
- **Empty `obtain` items (6 in TSV):** `barrier`, `stage_barrier`, `detector`, `custom_icon`, `missing_item` (creative/editor authoring and placeholder items), and `lootcrate` (reward/table item).

### Problems found

- **Dead legacy plural block tags:** All 4 mining/tool-tier tags (`mineable/axe`, `mineable/pickaxe`, `needs_iron_tool`, `needs_stone_tool`) are placed under legacy `data/minecraft/tags/blocks/` instead of 1.21's singular `data/minecraft/tags/block/`, so `loot_crate_opener`, `screen_{1,3,5,7}`, and `aux_task_screen` lose their intended tool tags on NeoForge 1.21.1.

## Technical behaviour

- **Mixins (`ftbquests-common.mixins.json`):** `1` common (`ServerGamePacketListenerImplMixin`) and `1` client (`KeyMappingMixin`).
- **Data footprint:** 8 recipes, 7 loot tables, 2 entity type tags, 4 non-loading legacy `minecraft/tags/blocks/` JSONs.
- **Lang:** 802 keys (`131` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Block (1) | `ftbquests:aux_task_screen` | Auxiliary multiblock part for task screens (`hardness 0.3`). |
| Player items & screens (7) | `ftbquests:{book,loot_crate_opener,screen_1,screen_3,screen_5,screen_7,task_screen_configurator}` | All craftable; `screen_1` upgrades to `3x3`, `5x5`, `7x7`. |
| Editor & reward items (6) | `ftbquests:{barrier,custom_icon,detector,lootcrate,missing_item,stage_barrier}` | Empty `obtain` in TSV (creative/editor tools, placeholder, and loot crate reward item). |

## Integrations

- **Required dependencies:** [architectury-api](architectury-api.md), [ftb-library-forge](ftb-library-forge.md), [ftb-teams-forge](ftb-teams-forge.md).

## Needs a runtime test

- Confirm whether `ftbquests:screen_*` and `loot_crate_opener` break slowly or drop correctly without singular `data/minecraft/tags/block/` tags.

## Evidence

- Jar metadata & data: `ftb-quests-neoforge-2101.1.42.jar` (`ftbquests-common.mixins.json`, `data/minecraft/tags/blocks/{mineable/axe,mineable/pickaxe,needs_iron_tool,needs_stone_tool}.json`).
- Pack files: `pack/config/ftbquests/quests/{data.snbt,chapter_groups.snbt,chapters/*.snbt}`, `docs/mods/reference/pack/quests.md`.
- Runtime data: `docs/mods/reference/data/ftb-quests-forge.tsv` (14 rows).
