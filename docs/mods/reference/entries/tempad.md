+++
path = "mods/tempad.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# tempad

Tempad (`tempad`, `tempad-1.21.1-3.0.4-all.jar`, `both` sides) adds pocket time-door travel powered by chronons: Tempad, Timedoor Projector, Chronometers/Metronome, Chronon cells/batteries, location cards/wallets, upgrades, and workstations. It adds 1 block (`workstation_child`), 1 helper entity (`timedoor`), and 21 items/blocks.

Required dependencies: `kotlinforforge`, `resourcefulconfig`, `resourcefullib`. Bundles `common_storage_lib_data` (`0.0.7`), `olympus` (`1.0.18`), and `resourcefullibkt` (`2.0.2`).

## In this pack

- **Gated recipe (`pack/kubejs/server_scripts/fractured_realities_recipes.js:102-115`):** Replaces `tempad:tempad` with Tier 5 `lead_leylines:gated_tempad` (`ae2:singularity`, `modern_industrialization:digital_circuit`, `ars_nouveau:warp_scroll`, `tempad:chronon_cell`, `bosses_of_mass_destruction:obsidian_heart`, `oritech:energite_ingot`).
- **Load-fix loot modifier (`pack/global_packs/required_data/lead-leylines-load-fixes/data/tempad/loot_modifiers/tempad_loot_modifier.json`):** Supplies a no-op `neoforge:add_table` (`chance: 0.0`, `minecraft:empty`) to silence Tempad 3.0.4's boot error (`Not a JSON object: null`; `docs/mods/load-fixes-inventory.md:330,342-345`).
- **Quests:** `tech_applied_energistics.snbt:770` and `useful_mods.snbt:324` (`tempad:tempad`); `reward_tables/useful_utilities.snbt:79` (`location_card`).
- **Default config (`.cache/mod-reference/server-config/tempad.jsonc`):** `allow_interdimensional_travel = true`, `allow_intradimensional_travel = true`, `allow_location_saving = true`, `max_history_size = 512`, `timedoor.cost_per_door = 1000` (`cost_to_persist = 10`, `time_in_world = 200`, `placement_distance = 3`), `tempad.capacity = 6000` (`max_offset = 5`), `chronon_cell.capacity = 2000`, `chronon_battery.capacity = 4000`, `metronome.capacity = 6000` (`should_scale_generation = true`).

### Problems found

- **Upstream missing loot modifier file:** Fixed in `lead-leylines-load-fixes`; delete the pack override once Tempad ships the file upstream.
- **Legacy plural `advancements/` folder:** Ships `data/tempad/advancements/{he_who_remains,tempad}.json` (ignored in 1.21.1).
- **1 accessor mixin unlisted in dossier:** `META-INF/tempad.mixins.json` contains `PlayerModelAccessor`.
- **1 creative-only item with empty `obtain`:** `tempad:creative_chronometer`.

## Technical behaviour

- **Curios:** Adds `#curios:{belt,bracelet,charm}` tags and the `charm` slot (`data/tempad/curios/`).
- **Dimension locks:** Interdimensional timedoors are enabled (`allow_interdimensional_travel = true`), but pack dimension locks (`dimension_locks_and_collisions.js`) still intercept `EntityTravelToDimensionEvent` on locked dimensions.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Helper (`entity-other`) | `tempad:timedoor` | Active teleport portal entity. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Core devices | `tempad:{chronometer,chronon_battery,chronon_cell,chronon_generator,creative_chronometer,metronome,screening_device,tempad,time_twister,timedoor_projector}` | `tempad` gated to Tier 5 in `fractured_realities_recipes.js:102-115`. |
| Cards, upgrades & blocks | `tempad:{card_wallet,chronomark,knowledge_projector,knowledge_repository_upgrade,location_broadcaster,location_card,new_location_upgrade,player_teleport_upgrade,time_steel,timedoor_marker,workstation}` | Location storage, upgrades, `time_steel` (Create mixing), and `workstation`. |
| Child block (`block`) | `tempad:workstation_child` | Multiblock child block (hardness `3`). |

## Integrations

- **Dependencies:** `kotlinforforge`, `resourcefulconfig`, `resourcefullib`; bundles `common_storage_lib_data`, `olympus`, `resourcefullibkt`.
- **Pack overrides/scripts/quests:** `lead-leylines-load-fixes` (`tempad_loot_modifier.json`), `fractured_realities_recipes.js`, `tech_applied_energistics.snbt`, `useful_mods.snbt`, `useful_utilities.snbt`.
- **Curios:** `belt`, `bracelet`, `charm`.

## Needs a runtime test

- Confirm Timedoors respect `dimension_locks_and_collisions.js` when targeting locked dimensions (e.g. Nether, HBM space dims).

## Evidence

- Jar metadata: `tempad-1.21.1-3.0.4-all.jar` (`META-INF/tempad.mixins.json`, `data/tempad/advancements/*.json`, `data/tempad/curios/**`).
- Pack files: `pack/global_packs/required_data/lead-leylines-load-fixes/data/tempad/loot_modifiers/tempad_loot_modifier.json`, `pack/kubejs/server_scripts/fractured_realities_recipes.js:102-115`, `pack/config/ftbquests/quests/{chapters/{tech_applied_energistics,useful_mods},reward_tables/useful_utilities}.snbt`.
- Config: `.cache/mod-reference/server-config/tempad.jsonc`.
- Runtime data: `docs/mods/reference/data/tempad.tsv`.
