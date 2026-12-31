# To do

The single list of open work. Details live in the linked docs — this file is the index, not a duplicate. For the **Fractured Realities** full pack design, implemented progression ledger, and future mod-wave roadmap, see [`docs/plan/README.md`](plan/README.md).

## Needs your input (blocking)

- [ ] **The story cannot be finished in survival** — two hard blocks: the Elvenite Paladin needs the End, which opens only after it dies (P1), and `oritech:black_hole_block` cannot be obtained (P2). Proof, and 16 smaller problems, in the [connection check](mods/reference/CONNECTIONS.md).
- [ ] **Finish four mod reference pages** — Konkrete, Melody, FancyMenu, and Drippy Loading Screen need their jars, which `scripts/update_prism.py` downloads. See [HANDOFF.md](mods/reference/HANDOFF.md).
- [ ] **Balance-tuning values + placement** — 6 mods from the phase 3 follow-up (Oritech energy ~2–4×, MI FE:EU 10→16, Create Enchantment Industry 30→50/60→100, Apotheosis `miners_fervor` 5→1, Just Dire Things time-wand 100→750 RF, Curios offset skipped). Oritech and MI interact through FE, so decide those two together. Placement is part of the same decision: server-balance items belong in `defaultconfigs/`, which does not exist yet.
- [ ] **R2: want server-operator policy in the pack at all?** (Ultimine permissions, spawn rules, machine tick speeds.) If no, document *why* there is no `defaultconfigs/` so the absence reads as a decision. Overlaps the placement question above — answer once.
- [ ] **R1: permission for a scratch packwiz test** — does `side` work on non-mod index entries? Decides whether the 5 client-only configs in the server zip get a manifest fix or a `pack_artifacts.py` filter.

## Audits & Optimization Roadmap

- [ ] **Client baseline measurement (3 cold/warm runs + 12+ JEI-family mods + Spark heap)** — protocol and template in [`docs/audit/plan.md`](audit/plan.md).

## Parked (deferred, not blocking any release)

- [ ] **Verify the FancyMenu menus in the full pack** — checked 2026-12-26 in a real client with 24 mods (window shapes, GUI scales 2 to 4, Mods button, world loading, pause menu). Still to check: a client boot with every mod, hover and disabled buttons in other mods' screens, the start-up picture on a first launch, and blank textures (FancyMenu #1938) on a second machine.
- [ ] **Play [The Night Ferry](bastion-zero-hub.md) in co-op** — Recheck cold first login with JEI after a minute-long pause in local testing. Fight both Keepers in survival, compare party credit and NPC conversations, try each survey entrance and finish both phases of the Breach.
- [ ] **Check GunsmithLib upgrade reports** — The local boot logged repeated upgrade failures for Arcana CCRP, Destiny and WaT Fifth Gate. Check their workbench recipes in game before changing the bundled packs.
- [ ] **Verify the 2026-10-25 mod wave in game** — Animal Pens accepting entities it should not (Ice and Fire dragons, bosses) and Tool Belt's belt bar beside Curios both need a real client session; a dedicated boot cannot show either. Also confirm the starting-kit iron backpack arrives on a fresh join.
- [ ] **Verify the 2026-10-25 tech wave in game** — the second wave of that day needs a client session for things a boot cannot show: Superb Warfare's gun and vehicle keys against TaCZ and Vic's Point Blank (three firearm systems now share the keyboard), SKY ACES' aircraft controls, whether Grim Storage's network and Smartstock's terminals read AE2/Refined Storage inventories correctly, and whether the Grim trio plus Voltex/Singulo/HBM overlap enough in recipes to confuse players. Balance between those tech trees is unmeasured.
- [ ] **One-off client startup crash, 2026-10-25 06:32** — `Failed to wait for future Common setup` from `ExceptionInInitializerError: ClosedWatchServiceException` at `fzzy_config ThreadingUtils.register`, triggered by `simplyswords config.LootConfig.<clinit>`. Fzzy Config 0.7.7 is the newest 1.21.1 build, so there is no update path; the immediate relaunch booted clean. If it recurs, it is a race between Fzzy's shared config watcher being closed and a late config class-init, and needs an upstream report rather than a pack change.
- [ ] **Epitaphs graves in existing worlds** — the Epitaphs→Graveless swap (2026-10-25) orphans Epitaphs grave blocks. Any grave still holding items in the test world is item loss; clear or empty them before updating that world, or accept it.
- [ ] **Override revalidation boot tests** — `scripts/audit_overrides.py --inventory --items` reports **0** re-enable candidates, so the rest needs boots batched per namespace. Plan and batches: `docs/mods/load-fixes-inventory.md` ("TODO — deferred, not started").
- [ ] **`smoke_test.py` join measurement** — the 2026-10-10 Mineflayer spike was removed after proving NeoForge rejects vanilla-protocol bots at negotiation (`vanilla.client.not_supported`), so no login timing. Remaining paths: HeadlessMc real client (Linux+Xvfb, not set up) or fake-player mods (skip login sync itself).

## Upstream (waiting on others)

- [ ] **Ice and Fire CE × Epic Fight Armor Compat** — removed 2026-11-14; only file wants `iceandfire` below 2.2. Recheck CurseForge project `1634414` around **2026-11-21** for a NeoForge 1.21.1 build that accepts CE 2.2 ([deferred.md](mods/deferred.md)).
