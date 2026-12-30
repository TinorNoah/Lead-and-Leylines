+++
path = "mods/replication.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# replication

Replication (`replication`, `Replication-1.21.1-1.2.8.jar`, `both` sides) scans items into blueprints and duplicates them through a matter network using 9 matter types (`earth`, `empty`, `ender`, `living`, `metallic`, `nether`, `organic`, `precious`, `quantum`) and 18 items/blocks.

Required dependencies: `titanium`. **Zero mixins** and no villager trades.

## In this pack

- **Exact-pinned by `leylines_patches`:** `docs/mods/rules.md:53` pins `1.2.8` because `ClientReplicationCreativeTabRegistryMixin` targets `com.buuz135.replication.Replication` (`ReplicationRegistry.registryAccess()`).
- **Gated Replicator recipe (`pack/kubejs/server_scripts/fractured_realities_recipes.js:131-143`):** Replaces `replication:replicator` with Tier 8 `lead_leylines:gated_replication_replicator` (`pellet_antimatter`, `sovereigns_crown`, `replica_ingot`, `quantum_machine_hull`, `replicator_enclosure`). Also used in `lead_leylines:ark_apex_genome` and `postgame_mi_replicator` (`574,612`).
- **Quests:** `act3_orbital_frontier.snbt:110` references `replication:replicator`.
- **AllTheLeaks workaround:** `pack/config/alltheleaks.json:23` sets `"ingredientDedupe": false` due to Replication (`ATLUnsupportedOperation`; `docs/mods/performance.md:34`).
- **Default config (`.cache/mod-reference/server-config/replication/replication.toml`):** `IdentificationChamber` (`100`t, `5000` FE, `0.5`), `MatterPipe` (`2560` FE/t), `MatterTank` (`256000`), `Disintegrator` (`40`t, `1500` FE, `16000`), `Replicator` (`100`t, `80` FE/t, enclosure speed `0.8`, power `1.1`), `MAX_RECIPE_DEPTH = 11`, `MAX_VISITED_RECIPES = 50`, `IGNORED_RECIPE_MODS = ["ae2qolrecipes"]`.

### Problems found

- **No own mixins**, but requires `ClientReplicationCreativeTabRegistryMixin` (`leylines_patches`) and `alltheleaks.json` `"ingredientDedupe": false`.
- **2 creative-only items show empty `obtain` in TSV:** `creative_matter_tank`, `creative_memory_chip`.
- **Placeholder links:** Dossier scraped `my.issue.tracker` / `myurl.me` / `example.com` from `META-INF/neoforge.mods.toml`.

## Technical behaviour

- **Cross-mod recipes:** `replica_ingot` is used in 31 recipes (incl. `advanced_ae` upgrades) and has Hephaestus smeltery melting/casting compat; `disintegrator` and `identification_chamber` feed `replicatemekanism`.
- **Worldgen:** 2 biome modifiers add `deepslate_replica_ore`.

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Matter types (`matter`) | `replication:{earth,empty,ender,living,metallic,nether,organic,precious,quantum}` | 9 registered `replication:matter_types`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Network & machines | `replication:{chip_storage,disintegrator,identification_chamber,matter_network_pipe,matter_tank,replication_terminal,replicator,replicator_enclosure,replicator_motor}` | `replicator` gated in `fractured_realities_recipes.js:131-143`. |
| Blueprints, chips & creative | `replication:{creative_matter_tank,creative_memory_chip,matter_blueprint,memory_chip}` | 2 craftable + 2 creative items. |
| Replica ore & metal | `replication:{deepslate_replica_ore,raw_replica,raw_replica_block,replica_block,replica_ingot}` | Hephaestus smeltery, ReplicateMekanism, and AE2 bridge compat. |

## Integrations

- **Dependencies:** `titanium`.
- **Pack patches/configs/scripts:** `leylines_patches` (`ClientReplicationCreativeTabRegistryMixin`), `alltheleaks.json`, `fractured_realities_recipes.js`, `act3_orbital_frontier.snbt`.
- **Bridges in pack:** Replication AE2 Bridge (`docs/mods/rules.md:60`), ReplicateMekanism, Hephaestus.

## Needs a runtime test

- Confirm `MAX_RECIPE_DEPTH = 11` / `MAX_VISITED_RECIPES = 50` calculate matter values cleanly for modded items without boot-time lag or unexpected dupes.

## Evidence

- Decompiled sources: `.cache/mod-reference/src/leylines-patches/main/dev/leadandleylines/patches/mixin/ClientReplicationCreativeTabRegistryMixin.java`.
- Jar metadata: `Replication-1.21.1-1.2.8.jar` (0 mixins).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:131-143,574,612`, `pack/config/alltheleaks.json:23`, `pack/config/ftbquests/quests/chapters/act3_orbital_frontier.snbt:110`.
- Config: `.cache/mod-reference/server-config/replication/replication.toml`.
- Runtime data: `docs/mods/reference/data/replication.tsv`.
