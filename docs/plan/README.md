# Lead and Leylines: Fractured Realities — Master Design & Handoff Plan

Start with [The Night Ferry](story-and-realities.md) for the current story and [Bastion Zero](../bastion-zero-hub.md) for the playable settlement. The [quest map](quests-and-content-map.md) covers 249 quests, including nine optional expeditions. See [progression and gates](progression-and-gates.md) for the Keeper route and the separate travel rules. The original phase reports below record earlier builds.

---

## 1. Original design targets

**Lead and Leylines: Fractured Realities** transforms the modpack into a **500–800+ hour challenging/expert campaign** built around an ongoing dimensional catastrophe:

1. **Zero Mods Cut**: Every single content, tech, magic, combat, exploration, and utility mod in the pack is preserved and woven into progression (`623` entries indexed in [`docs/installed/catalog.toml`](../installed/catalog.toml)).
2. **Armageddon + Exploration Spine**: Exploration, dungeons, structures, and **Armageddon's 12-Keeper boss chain** lead progression; automation, tech, magic, and hero powers gate behind Keeper kills and cross-mod catalysts rather than bypassing them.
3. **Progressive Revelation (No Day-1 Spoilers)**:
   - On Day 1, players see only **Bastion Zero**, **Act I: The Repair**, and the visible side codices.
   - **Act II: Dominion**, **Act III: The Chronos-Singularity Ark**, and future **Live Reality Collisions** (`#1`–`#3`) remain hidden in the Quest Book until triggered in-world.
4. **Live Reality Collisions**: New realities keep crashing into Bastion Zero *during* the campaign (post-Eldorath, post-Ender Dragon, post-Anchor collapse), providing clean narrative & progression slots for future Ben 10 / Omnitrix and anime power waves.
5. **Solo & Multiplayer Safe**: Server-wide / team-compatible progression state (`server.persistentData.ll_unlocked_gates`), Gateway scaling, cloneable Sovereign's Crown, and server-side safe spawn tuning.
6. **Hardware & Performance Guardrails**: Built for `12+ GB` RAM / mid-to-high-end client PCs while honoring [`docs/mods/rules.md`](../mods/rules.md) (notably keeping blocks-atlas `"source": "entity"` mods out).

Minecraft and NeoForge loader versions live solely in [`pack/pack.toml`](../../pack/pack.toml) (pack version `0.2.10` during Phase 9 development on branch `feat/fractured-realities-phase9`).

---

## 2. Agent Onboarding Reading Order

If you are picking up work on this pack, read in this order:

1. [`AGENTS.md`](../../AGENTS.md) and [`docs/mods/rules.md`](../mods/rules.md) — non-negotiable mod pins, bans, side rules, and repo workflow.
2. This folder (`docs/plan/`):
   - Start here ([`README.md`](README.md)) for architecture and phase history.
   - Read [`implemented-inventory.md`](implemented-inventory.md) for every file created/modified and jar-verified technical quirks so you do not break existing mechanics.
   - Read [`roadmap-and-future-waves.md`](roadmap-and-future-waves.md) for immediate next actions and how to plug in future mod waves.
3. [`docs/TODO.md`](../TODO.md) and [`docs/mods/deferred.md`](../mods/deferred.md) — open tuning items and held/deferred mods.
4. [`docs/bastion-zero-hub.md`](../bastion-zero-hub.md) — in-world hub build & Easy NPC dialogue script.

---

## 3. Phase 9 history

| Workstream | Scope | Status | Source of Truth |
|---|---|---|---|
| **Phases 0–8: Full Pack Design** | Requirements, 591-mod audit, Story, Tri-Act Endgame, Tiers 0–9, Integration, Quests, Optimization | **Done** | [`story-and-realities.md`](story-and-realities.md), [`endgame-tri-act.md`](endgame-tri-act.md) |
| **Phase 9 Batch 1: Core Content Mods** | 8 new mods + 4 required deps (`Deeper & Darker`, `Eternal Starlight`, `Cataclysm`, `Easy NPC` bundle, `Towns & Towers`, `Medieval Buildings`, `Marvel Superheroes`, `In Control!`) | **Done & Cataloged** | [`implemented-inventory.md`](implemented-inventory.md#1-batch-1-installed-mods) |
| **Milestone A: Progression Infrastructure** | Almost Unified, Armageddon gear tier tags, 37 `kubejs:*` items, 49+ recipes, 20 dimension locks, 3 Gateways, 5 advancements, `In Control!` spawn rules | **Done & Smoke-Tested** | [`progression-and-gates.md`](progression-and-gates.md) |
| **Milestone B: Quests & Worldgen** | 9 chapter groups, 15 new chapters (+5 legacy preserved), 2 reward tables, hidden Act II/III & Collisions, Lost Cities `rarecities`, Easy NPC hub blueprint | **Done & Client-Loaded** | [`quests-and-content-map.md`](quests-and-content-map.md) |
| **Milestone C: Polish Pass** | Apotheosis World Tier Keeper gates (`frontier`→`pinnacle`), JDT `Time Wand` / `AEInfinityBooster` / RS `Interdimensional Wireless` / `Infinity Storage` gates, 5 NeoForge chest lore loot tables | **Done & Synced to Prism** | [`implemented-inventory.md`](implemented-inventory.md#2-phase-9-file-ledger) |
| **Next: Client Verification & Merge** | In-game QA pass across quests, JEI, dimension locks, Apotheosis tiers, lore items → commit & PR `feat/fractured-realities-phase9` | **Up Next** | [`roadmap-and-future-waves.md`](roadmap-and-future-waves.md#phase-a-immediate-next-steps-verification--shipping) |
| **Future: Power Waves & Batch 2** | Ben 10 / Omnitrix & anime power mods (Collisions #1–#3), Batch 2 integration addons, extra ruined-city worldgen, balance tuning, hub build | **Planned (Unapproved)** | [`roadmap-and-future-waves.md`](roadmap-and-future-waves.md#phase-b-future-power-mod-waves-ben-10--omnitrix--anime-powers) |

---

## 4. Document Map (`docs/plan/`)

| Document | Covers |
|---|---|
| [`story-and-realities.md`](story-and-realities.md) | The first watch, the eight residents’ clues, optional surveys and the three-act storyline. |
| [`bosses-mobs-dungeons.md`](bosses-mobs-dungeons.md) | Complete jar-verified roster of all dimensions, bosses/minibosses, mobs, and 638 structures/dungeons across all installed mods. |
| [`endgame-tri-act.md`](endgame-tri-act.md) | Full Tri-Act endgame architecture (Act I Repair → Failure Twist → Act II Dominion → Act III Chronos-Singularity Ark → Post-Game), custom items, recipes, Gateways, and flow diagram. |
| [`progression-and-gates.md`](progression-and-gates.md) | Linear Tiers 0–9 breakdown, all 19 travel locks, Armageddon gear tag mappings, Apotheosis World Tier locks, anti-bypass recipe gates, Almost Unified, and `In Control!` rules. |
| [`quests-and-content-map.md`](quests-and-content-map.md) | FTB Quests chapter groups, all 22 chapters, ID ranges, `&` escaping rule, hidden Collision quest IDs for future waves, and full cross-mod cluster integration map. |
| [`implemented-inventory.md`](implemented-inventory.md) | Exact file-by-file inventory, Batch 1 mod table, verification results, and jar-verified technical quirks / gotchas for future agents. |
| [`roadmap-and-future-waves.md`](roadmap-and-future-waves.md) | Actionable next steps: in-game QA checklist, PR/release steps, Ben 10 / anime Collision wave playbook, deferred Batch 2 addons, hub construction, and balance tuning backlog. |

---

## 5. Related Repository Docs

- [`docs/bastion-zero-hub.md`](../bastion-zero-hub.md) — Bastion Zero spawn plaza layout and 3-Act Easy NPC dialogue scripts.
- [`docs/installed/MAINTENANCE.md`](../installed/MAINTENANCE.md) — How to update `docs/installed/catalog.toml` and regenerate category docs after every mod change.
- [`docs/mods/rules.md`](../mods/rules.md) — Mod bans, pins, side rules, and blocks-atlas rule.
- [`docs/mods/deferred.md`](../mods/deferred.md) — Rejected, held, and deferred mods ledger.
- [`docs/RELEASING.md`](../RELEASING.md) — Tagging, changelog, and release policy.
- [`docs/TODO.md`](../TODO.md) — Open balance, configuration, and audit backlog.
