# Implemented Inventory & Technical Quirks for Agents

> File-by-file record of everything shipped so far on branch `feat/fractured-realities-phase9`, verified smoke-test metrics, and jar-verified technical traps that future agents must know before editing scripts or datapacks.

---

## 1. Batch 1 Installed Mods (12 Jars)

All 12 entries are set to `side = "both"`, checked against the blocks-atlas `"source": "entity"` rule (`0` violations), and indexed in [`docs/installed/catalog.toml`](../installed/catalog.toml) (`623` mods across `30` categories).

| Packwiz File (`pack/mods/*.pw.toml`) | Name | Role | CF Project ID | Notes |
|---|---|---|---|---|
| `deeperdarker.pw.toml` | Deeper and Darker | `deeperdarker:otherside` realm, Warden tier gear | `659011` | Tier 4 Chromatic Abyss |
| `eternal-starlight.pw.toml` | Eternal Starlight | `eternal_starlight:starlight` realm, Aethersent tier | `1080592` | Act II Tier 6 Starlight Frontier |
| `lendercataclysm.pw.toml` | L_Ender's Cataclysm | Boss dungeons, Ignitium & Cursium endgame | `551586` | Requires `lionfish-api.pw.toml` |
| `lionfish-api.pw.toml` | Lionfish API | Cataclysm dependency | `1001614` | — |
| `easy-npc.pw.toml` | Easy NPC | Bastion Zero NPCs & Quest Dialogue | *(CDN pin)* | Uses direct `edge.forgecdn.net` URL (`allowModDistribution = false`) |
| `easy-npc-core.pw.toml` | Easy NPC: Core | Easy NPC dependency | `1308987` | — |
| `easy-npc-config-ui.pw.toml` | Easy NPC: Config UI | Easy NPC dependency | `1214728` | — |
| `towns-and-towers.pw.toml` | Towns and Towers | Varied biome settlements across Overworld | `626761` | Requires `cristel-lib.pw.toml` |
| `cristel-lib.pw.toml` | Cristel Lib | Towns and Towers dependency | `856996` | — |
| `medieval-buildings.pw.toml` | Medieval Buildings | Medieval keeps/structures matching fantasy realities | `924590` | — |
| `marvel-superheroes.pw.toml` | Marvel Superheroes | Tiered Craftable Superhero suits & weapons | `475642` | Mod namespace is `marvel` |
| `in-control.pw.toml` | In Control! | Spawn safe-zones, Dragon buffer, Nether mob cap | `257356` | Rules in `pack/config/incontrol/spawn.json` |

---

## 2. Phase 9 File Ledger

### KubeJS (`pack/kubejs/`)
- [`startup_scripts/fractured_realities_items.js`](../../pack/kubejs/startup_scripts/fractured_realities_items.js) — Registers **37 custom `kubejs:*` items** (`empowered_eye_of_fracture`, 6 `keystone_*`, `leyline_anchor_core`, `shattered_anchor_fragment`, 12 `fracture_seal_*`, `dormant_sovereigns_crown`, `sovereigns_crown`, 4 `ark_*`, `reality_recompiler_core`, `omniversal_core`, 8 `lore_*`) each with its own `16x16` texture in `pack/kubejs/assets/kubejs/textures/item/<id>.png`.
- [`server_scripts/armageddon_gear_tags.js`](../../pack/kubejs/server_scripts/armageddon_gear_tags.js) — Injects `+523` items across `forge:{iron,emerald,diamond,netherite,elvenite,voiderite}_{tools,armor}`.
- [`server_scripts/fractured_realities_recipes.js`](../../pack/kubejs/server_scripts/fractured_realities_recipes.js) — `55` added recipes, `31` removed recipes: anti-bypass gates, 7 cross-mod Armageddon summoners, Tri-Act Endgame trees, co-op Crown cloning, Post-Game Creative recipes.
- [`server_scripts/dimension_locks_and_collisions.js`](../../pack/kubejs/server_scripts/dimension_locks_and_collisions.js) — `EntityTravelToDimensionEvent` lock across 20 dimensions, `ll_unlocked_gates` co-op sync, Apotheosis `keeper_gate` award + `PlayerEvents.loggedIn` backfill, Live Reality Collision alerts, right-click Lore item reader.

### Required Datapack (`pack/global_packs/required_data/lead-leylines-fractured-realities/`)
- `pack.mcmeta` (`pack_format: 48`)
- `data/lead_leylines/gateways/{convergence_breach,gauntlet_of_rupture,zero_point_purge}.json`
- `data/lead_leylines/recipe/{convergence_breach_pearl,gauntlet_of_rupture_pearl,zero_point_purge_pearl}.json`
- `data/lead_leylines/advancement/{collision_1_nether,collision_2_orbital,act1_anchor_failed,act2_sovereigns_crown,act3_omniversal_victory}.json`
- `data/apotheosis/advancement/progression/{frontier,ascent,summit,pinnacle}.json` — World Tier `keeper_gate` overrides
- `data/neoforge/loot_modifiers/global_loot_modifiers.json` + 5 `data/lead_leylines/loot_modifiers/*_lore.json` + 5 `data/lead_leylines/loot_table/chests/*_lore.json`

### Configs & Quests (`pack/config/`)
- [`almostunified/unification/materials.json`](../../pack/config/almostunified/unification/materials.json) — Material unification & JEI hiding
- [`incontrol/spawn.json`](../../pack/config/incontrol/spawn.json) — 96-block spawn safe-zone, 1,500-block Ice/Lightning Dragon buffer, `<800` block 50% early hostile reduction, Nether `45`-mob per-player cap
- [`lostcities/common.toml`](../../pack/config/lostcities/common.toml) — `minecraft:overworld=rarecities`, `lostcities:lostcity=default`
- `ftbquests/quests/` — `chapter_groups.snbt`, `data.snbt`, `lang/en_us.snbt`, 2 new `reward_tables/*.snbt`, 15 new `chapters/*.snbt`

### Docs
- [`docs/bastion-zero-hub.md`](../bastion-zero-hub.md) — Hub build, placement & Easy NPC 3-Act dialogue
- [`docs/mods/manifest.md`](../mods/manifest.md), [`docs/mods/deferred.md`](../mods/deferred.md), [`docs/mods/rules.md`](../mods/rules.md), [`docs/installed/`](../installed/README.md), [`CHANGELOG.md`](../../CHANGELOG.md)

---

## 3. Verification Status

- **Catalog Check (`python3 scripts/installed_catalog.py --check`)**: Passed — `ok: 623 mods, 30 categories`.
- **Full Benchmark Smoke Run** ([`docs/smoke-runs/2026-11-29T045828Z.md`](../smoke-runs/2026-11-29T045828Z.md)): Passed (`exit 0`) — `85.1s` boot, `20.0 TPS` mid/post chunkgen (`8.5ms` / `3.0ms` tick), `289` chunks in `17.4s` (`16.575 CPS`), `0` "Can't keep up".
- **Post-Polish Boot Smoke Run (`scripts/smoke_test.py --skip-bench --keep`)**: Passed (`exit 0`):
  - `KubeJS`: `Loaded 5/5 KubeJS server scripts in 0.048 s with 0 errors and 0 warnings`
  - `Recipes`: `Added 55 recipes, removed 31 recipes, modified 6 recipes, with 0 failed recipes`
  - `Advancements / Loot`: `Loaded 26109 advancements`; `0` errors in `apotheosis:progression/*`, `lead_leylines:*` loot modifiers, or `lead_leylines:chests/*` loot tables.
- **Prism Sync**: `python3 scripts/update_prism.py` synced cleanly (`0.2.10` local instance). Pre-Polish client screenshot confirmed Act I & Fracture Powers load cleanly while Act II, Act III, and Collision nodes stay hidden until triggered; Polish pass is synced and awaiting quick `/reload` client check.

---

## 4. Jar-Verified Technical Quirks (Do Not Rediscover the Hard Way)

| Mod / System | Verified Quirk / Pitfall | Exact Rule |
|---|---|---|
| **Armageddon** | Tool/armor lock tags use `forge:`, NOT `armageddon_mod:` | Always write to `forge:{iron,emerald,diamond,netherite,elvenite,voiderite}_{tools,armor}`; Keepers are blocks for relics (`armageddon_mod:*_relic*`); Bringer advancement is spelled `armageddon_mod:bringer_od_doom_advancement` |
| **FTB Quests `lang/en_us.snbt`** | Unescaped `&` before whitespace causes red `"Invalid formatting! You must escape whitespace after & with \&!"` in UI | Escape **all** literal `&` as `\\&` inside `.snbt` strings (including `F\\&A`) |
| **Datapack Folder Names** | Modern NeoForge data packs use **singular** `advancement/` and `loot_table/`, while NeoForge GLM uses **plural** `loot_modifiers/` | Never create `advancements/` or `loot_tables/` under `data/<ns>/` |
| **Interdimensional Wireless Transmitter** | `coloring/*` dye recipes can output the default light-blue `interdimensional_wireless_transmitter` | Remove ONLY `{ id: 'interdimensionalwirelesstransmitter:interdimensional_wireless_transmitter' }`, NEVER `{ output: ... }` |
| **Mod Namespaces** | Mod ID != CurseForge slug for several pack mods | `Qliphoth Awakening` → `fdbosses`, `Voltex` → `industrial_core`, `Marvel Superheroes` → `marvel`, `Neo Vitae` → `neovitae`, `L_Ender's Cataclysm` → `cataclysm` (slug `lendercataclysm`) |
| **Almost Unified** | Config path changed from older versions | File path is `pack/config/almostunified/unification/materials.json` (not `unify.json`) |
| **Gateways to Eternity 5.x** | Stack/command schema changed from 1.20.1 | Use `"type": "gateways:stack"` with `{ "stack": { "id": "...", "count": 1 } }`, `"type": "gateways:command"` with `<summoner>`, and `"type": "gateways:gate_recipe"` |
| **In Control! 10.x** | Enum & player cap format | `when` uses `"position"`/`"onjoin"`/`"finalize"`/`"despawn"`; spawn buffer uses `maxspawndist`; `maxcount` uses `{ "amount": N, "hostile": true, "perplayer": true }` |
| **CurseForge `allowModDistribution = false`** | `packwiz-installer` aborts Prism/client downloads without a direct CDN `[download] url` | Check CurseForge API after installing mods; affected mods (including `easy-npc.pw.toml`) must pin `edge.forgecdn.net` direct URLs (listed in [`docs/mods/rules.md`](../mods/rules.md)) |
| **Branch Hygiene** | `feat/fractured-realities-phase9` was branched from a dirty working tree (~60 pre-existing uncommitted files) | **Never** run `git reset`, `git checkout --`, or `git clean` |
| **OpenJDK 21 Path** | `javap` / `java` for scripts may not be on default shell PATH on macOS | `/opt/homebrew/opt/openjdk@21/bin/java` and `javap` |
