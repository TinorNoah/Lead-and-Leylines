# Roadmap, Next Steps & Future Mod Waves

---

## Phase A: Immediate Next Steps (Verification & Shipping)

### 1. In-Game Client Verification Checklist
Reload the synced Prism world (`/reload` and `/ftbquests reload`, or relaunch):
1. **Quest Book UI**: Confirm all group/chapter/quest titles render with zero `&` errors, Act I + side codices are visible, and **Act II**, **Act III**, plus **Collision `#1`–`#3`** stay hidden until unlocked.
2. **JEI & Custom Items (`@kubejs`)**: Spot-check Keystones, Fracture Seals, Sovereign's Crown, Ark Subsystems, Lore items, and gated recipes (`ae2:controller`, `marvel:suit_table`, `justdirethings:time_wand`, `aeinfinitybooster:dimension_card`, `reinhardtshbm:launch_pad_rocket`, and that `interdimensionalwirelesstransmitter` dye variants still exist).
3. **Dimension Locks**: Attempt entering Twilight Forest, Nether, or Otherside in Survival to verify `EntityTravelToDimensionEvent` blocks travel and prints the Keeper lock prompt.
4. **Apotheosis World Tiers (`Ctrl+T`)**: Verify `Frontier`, `Ascent`, `Summit`, and `Pinnacle` show the updated Armageddon Keeper lock descriptions and cannot be activated prematurely.
5. **Lore Reader & Worldgen**: Right-click `kubejs:lore_datapad_bastion` to confirm chat log formatting; confirm Lost Cities `rarecities` spawns cleanly alongside `Towns and Towers` and `Medieval Buildings`.

### 2. Commit & PR (`feat/fractured-realities-phase9` → `main`)
1. Inspect `git status` and separate (or explicitly bundle with user confirmation) the pre-existing uncommitted `main` changes from Phase 9 files.
2. Confirm `python3 scripts/installed_catalog.py --check` passes and run a quick smoke check if anything under `pack/` changes.
3. Ensure `CHANGELOG.md` `[Unreleased]` has zero private server/panel references (`AGENTS.md`), open a PR into `main`, and merge cleanly.
4. *(When ready to ship)* Cut a new release tag (e.g. `v0.3.0`) via [`docs/RELEASING.md`](../RELEASING.md) only on an explicit `/publish-release`.

---

## Phase B: Future Power Mod Waves (Ben 10 / Omnitrix & Anime Powers)

The user explicitly intends to add **Ben 10 / Omnitrix mods and popular anime power mods** later, timed to crash into the world mid-campaign via the pre-wired **Live Reality Collisions** so early-game stays grounded and Day 1 never spoils future waves.

### Wave-Addition Rules (`minecraft-modding` + `add-mod` Skills)
- Never bulk-install without researching NeoForge compatibility and explicit user approval on exact files.
- Check every candidate jar for `"source": "entity"` in `assets/minecraft/atlases/blocks.json` (`docs/mods/rules.md`) — reject/patch if it expands the blocks atlas ceiling.
- Check CurseForge `allowModDistribution`; pin CDN URLs when excluded.

### Target Collision Slots

| Power Wave Type | Trigger Slot | Advancement Hook | Parent Quest ID (`powers_fracture_shards`) | Narrative Framing |
|---|---|---|---|---|
| **Anime Cursed / Magic / Martial Powers** *(Tier 3–4)* | **Collision #1: Nether Breach** | `lead_leylines:collision_1_nether` *(after Eldorath falls)* | `200000000000117B` | Foreign spiritual & cursed energy leaks out of the cracked Nether seal |
| **Ben 10 / Omnitrix & Alien DNA Tech** *(Tier 5–6)* | **Collision #2: Orbital Impact** | `lead_leylines:collision_2_orbital` *(after Ender Dragon dies)* | `200000000000117E` | An unidentified orbital pod punches through the Astral Shatter carrying alien DNA matrices |
| **Apex / Endgame Anime Powers** *(Tier 6–7)* | **Collision #3: Anchor Collapse** | `lead_leylines:act1_anchor_failed` *(after Act I fails)* | `2000000000001181` | Hardmode breaches flood Bastion Zero with god-tier combat/transformation artifacts |

### 6-Step Integration Checklist Per Power Mod
1. **Gear / Weapon Locks**: Map any new weapons/armor/morph-gear into `pack/kubejs/server_scripts/armageddon_gear_tags.js` (`forge:diamond_*` / `netherite_*` / `elvenite_*` / `voiderite_*`) so players cannot bypass Keepers.
2. **Crafting / Acquisition Gate**: Remove trivial early recipes in `fractured_realities_recipes.js` and gate Omnitrix/power catalysts behind that Collision's tier (e.g., `obsidian_heart` + `digital_circuit` + `aeternium_ingot` for Collision #2; `eternal_starlight` / `cataclysm` / `polonium` for Collision #3). If the mod grants powers via structures/drops, consider `In Control!` spawn/zone restrictions or Keeper advancement checks.
3. **Collision Alert Text**: Expand the `server.tell(...)` broadcast in `dimension_locks_and_collisions.js` and Dr. Aris Solis's dialogue in `docs/bastion-zero-hub.md` to name the newly arrived reality.
4. **Quest Tree Branch (`2000000000002000+`)**: Add child quests in `powers_fracture_shards.snbt` depending on `117B`, `117E`, or `1181` with `hide_until_deps_complete: true` (and remember `\\&` escaping in `lang/en_us.snbt`).
5. **Endgame Tie-In (Optional)**: Optionally weave one signature catalyst from the new power mod into `kubejs:ark_apex_genome` or `kubejs:fracture_seal_oblivion` if players should master it before Act III Finale.
6. **Verify**: Run `installed_catalog.py`, `installed_catalog.py --check`, `smoke_test.py`, and test the abilities in a real Prism client session.

---

## Phase C: Deferred Candidate Mod Waves *(Unapproved — Require Fresh Research & Approval)*

Previously shortlisted during Phase 8 and explicitly deferred by the user (`"we will do them later for now proceed with what we have"`). **Do NOT install without verifying current builds & getting explicit approval**:

1. **Batch 2 Mod Integration Addons** *(bridge installed mods more deeply)*:
   - *Cataclysm & Nouveau* (Ars × Cataclysm boss spells)
   - *P1nero's Epic X Cataclysm* (Epic Fight animations/compat for Cataclysm weapons)
   - *Deeper and Darker: Spellbooks* (Iron's Spells × Deeper & Darker)
   - *Eternal Starlight's Delight* (Farmer's Delight × Eternal Starlight)
   - *Guard Villagers* (Village/hub defense AI)
2. **Additional Ruined-City / Post-Apocalyptic Worldgen**:
   - *Big Lost City*, *The Lost City by Berezka*, *Minepunk* (evaluate carefully against `Lost Cities` + `Towns and Towers` + `Structurify` structure spacing and CPS benchmarks).

---

## Phase D: Hub Construction, Assets & Balance Backlog

1. **In-World Bastion Zero Build & Hub Template**:
   - Build Bastion Zero's central Shattered Rift Anchor plaza + 4 NPC stations following [`docs/bastion-zero-hub.md`](../bastion-zero-hub.md), spawn the 4 invulnerable Easy NPC liaisons with Act I/II/III/Collision conditional dialogues, and export/bundle the hub build or Easy NPC `.npc.nbt` presets once verified in-game.
2. **Custom Item Textures (Optional Visual Polish)**:
   - The 29 `kubejs:*` items currently reuse clean vanilla parent models (`nether_star`, `golden_helmet`, `music_disc_5`, etc.). Replacing them with bespoke `16x16` / `32x32` assets under `pack/kubejs/assets/kubejs/` will immediately elevate Quest Book and JEI presentation (keep clear of blocks-atlas issues).
3. **Hephaestus Forge Native Recipe Upgrade (Optional)**:
   - `kubejs:dormant_sovereigns_crown` currently binds 7 of the 12 Fracture Seals in a shapeless crafting ritual (with the other 5 Seals required inside Act III `ark_*` recipes). Once Forbidden & Arcanus's `forbidden_arcanus:hephaestus_forge` datapack schema is verified against the installed jar, upgrade `dormant_sovereigns_crown` to a true Hephaestus Forge ritual.
4. **Playtest Balance & Existing `docs/TODO.md` Tuning**:
   - Tune **Gateway wave HP/damage multipliers & timers** in `convergence_breach.json`, `gauntlet_of_rupture.json`, and `zero_point_purge.json` after real solo and 3–4 player co-op runs.
   - Resolve open tuning & audit items tracked in [`docs/TODO.md`](../TODO.md): Oritech/MI FE:EU ratio (`10->16`), RS energy, Time Wand RF cost (`100->750`), Create Enchantment Industry rates, Apotheosis `miners_fervor` cap, `defaultconfigs/` server-policy decision, firearm keybind conflicts (`TaCZ` vs `Point Blank` vs `Superb Warfare`), and Audit Phases 4–5.
