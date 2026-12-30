+++
path = "mods/nether-remastered.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# nether-remastered

Nether Remastered (`nether_remastered`, `nether_remastered-2.6-neoforge-1.21.1.jar`, `both` sides) gates travel to `minecraft:the_nether` behind the `nether_remastered:seal_of_the_underworld` advancement, granted by consuming `seal_of_the_underworld_item`. It adds 9 items, 2 recipes, 2 global loot modifiers, and 6 archaeology loot table files (2 active vanilla overrides, 4 misplaced paths).

No required dependencies, no mixins, and no villager trades.

## In this pack

- **No pack overrides or scripts:** `nether_remastered` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Double Nether gate:** Players must satisfy BOTH `nether_remastered:seal_of_the_underworld` (cancelled in `NetherPortalTravelProcedure` on `EntityTravelToDimensionEvent` for `Level.NETHER`) AND `armageddon_mod:overworld_conqueror` (`pack/kubejs/server_scripts/dimension_locks_and_collisions.js:13-14`).
- **Config:** No generated config file was present in `.cache/mod-reference/server-config/`. Defaults in `NetherremasteredconfigConfiguration.java`: `CONSUME_SEAL = true`, `NOT_WORTHY = true`, `SEAL_MESSAGES = true`, `TOP_RIGHT_PIECE = "minecraft:witch"`, `BOTTOM_LEFT_PIECE = "minecraft:evoker"`, and 9 undead mobs for `NETHER_ESSENCE`.

### Problems found

- **Vanilla archaeology overrides (bypass shortcut):** Directly overrides `data/minecraft/loot_table/archaeology/desert_pyramid.json` (adds `seal_crystal`) and `data/minecraft/loot_table/archaeology/desert_well.json` (adds a complete `seal_of_the_underworld_item`, letting players skip the 4-shard quest).
- **4 misplaced vanilla loot table paths:** Ships `data/minecraft/loot_table/{oceanruincold,oceanruinwarm,trailruinscommon,trailruinsrare}.json` at the root instead of under `archaeology/` with underscores, so they do not override vanilla archaeology tables (also carries an empty legacy `data/minecraft/loot_tables/archaeology/` folder).
- **Config builder ordering bug:** `NetherremasteredconfigConfiguration.java` calls `BUILDER.push(...)` / `pop()` in a `static` block after `SPEC = BUILDER.build()` has already run, leaving config category sections ignored. `TOP_RIGHT_PIECE` and `BOTTOM_LEFT_PIECE` also carry copy-pasted `"Enable/Disable consuming of the seal when used."` comments.
- **Unused item (`nether_essence`):** `nether_remastered:nether_essence` is only used as the creative tab icon; no recipe, loot table, or procedure creates or consumes it.

## Technical behaviour

- **Portal gate (`NetherPortalTravelProcedure.java`):** Cancels `EntityTravelToDimensionEvent` to `Level.NETHER` for any `Player` lacking the `nether_remastered:seal_of_the_underworld` advancement (500 XP reward, `minecraft:impossible` trigger awarded by `SOTUConsumeProcedure`).
- **Unworthy warning (`NotworthymessageProcedure.java`):** On `PlayerTickEvent.Post`, displays `"You are unworthy of entering this dimension."` while standing in `minecraft:nether_portal` without the advancement.
- **Capturing essence (`CaptureEssenceProcedure.java`):** Killing any of the 9 configured undead mobs (`zombie`, `skeleton`, `husk`, `zombie_villager`, `zombified_piglin`, `zoglin`, `stray`, `skeleton_horse`, `drowned`) while holding `obsidian_infused_bottle` in the **offhand** removes 1 bottle via `clearOrCountMatchingItems` and grants 1 `bottled_nether_essence`.
- **Shard drops (10% each):**
  - `seal_piece_1`: `topleftpiecemodifier` adds `nether_remastered:chests/top_left_piece` (weight 10/100) to `minecraft:chests/abandoned_mineshaft`.
  - `seal_piece_2`: `TopRightPieceProcedure` rolls `nether_remastered:entities/top_right_piece` (weight 10/100) on `minecraft:witch` death.
  - `seal_piece_3`: `BottomleftpieceProcedure` rolls `nether_remastered:entities/bottom_left_piece` (weight 10/100) on `minecraft:evoker` death.
  - `seal_piece_4`: `bottomrightpiecemodifier` adds `nether_remastered:chests/bottom_right_piece` (weight 10/100) to `minecraft:chests/pillager_outpost`.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Seal | `nether_remastered:seal_of_the_underworld_item` | Crafted from all 4 shards + 3 `bottled_nether_essence` + `seal_crystal` (`sotu_recipe`), or found in `desert_well` archaeology (plus misplaced `oceanruincold`, `oceanruinwarm`, `trailruinscommon`). Consumed on use by default to unlock Nether entry. |
| Crystal | `nether_remastered:seal_crystal` | Found in `desert_pyramid` archaeology (plus misplaced `trailruinsrare`). Used in `sotu_recipe`. |
| Seal shards | `nether_remastered:seal_piece_{1,2,3,4}` | All named `"Mysterious Shard"`. 10% drop from Mineshaft chests (`1`), Witch (`2`), Evoker (`3`), Pillager Outpost chests (`4`). |
| Essence capture | `nether_remastered:{obsidian_infused_bottle,bottled_nether_essence}` | Bottle crafted 3× from 2 glass + crying obsidian. Offhand kill on configured undead mobs converts it to `bottled_nether_essence` (used ×3 in `sotu_recipe`). |
| Unused icon item | `nether_remastered:nether_essence` | Creative tab icon only; unobtainable in survival. |

## Integrations

- **Stacks with:** `pack/kubejs/server_scripts/dimension_locks_and_collisions.js` (`armageddon_mod:overworld_conqueror` gate on `minecraft:the_nether`), plus Nether content mods ([betternether-neoforge](betternether-neoforge.md), [jadens-nether-expansion](jadens-nether-expansion.md), [infernal-expansion-redux](infernal-expansion-redux.md), [just-in-nether](just-in-nether.md)).

## Needs a runtime test

- Confirm whether quests/progression intend players to complete both `nether_remastered:seal_of_the_underworld` and `armageddon_mod:overworld_conqueror` to enter the Nether, and decide whether to patch the `desert_well` archaeology shortcut.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/nether-remastered/main/net/mcreator/netherremastered/`: `configuration/NetherremasteredconfigConfiguration.java`, `procedures/{NetherPortalTravelProcedure,NotworthymessageProcedure,CaptureEssenceProcedure,SOTUConsumeProcedure,TopRightPieceProcedure,BottomleftpieceProcedure}.java`, `init/NetherRemasteredModTabs.java`.
- Jar data: `nether_remastered-2.6-neoforge-1.21.1.jar` (`data/minecraft/loot_table/**`, `data/nether_remastered/{loot_modifiers,loot_table,recipe,advancement}/**`).
- Pack script: `pack/kubejs/server_scripts/dimension_locks_and_collisions.js:13-14`.
- Runtime data: `docs/mods/reference/data/nether-remastered.tsv`.
