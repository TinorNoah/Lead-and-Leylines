+++
path = "mods/gateways-to-eternity.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# gateways-to-eternity

Gateways to Eternity (`gateways`, `GatewaysToEternity-1.21.1-5.1.0.jar`, `both` sides) is a data-driven combat-portal framework. Right-clicking a `gateways:gate_pearl` summons a wave-based normal or endless portal entity that drops loot or executes rewards when waves are cleared and triggers failure penalties on timeout, leash break, death, or spawn failure.

Dependencies: [apothic-attributes](apothic-attributes.md), [placebo](placebo.md).

## In this pack

- **Total Gate Pearl recipes:** `runtime/recipes.json` records `60` shaped crafting recipes producing `gateways:gate_pearl`: `7` built-in (`gateways`), `46` from [more-gateways](more-gateways.md) (`gatewaysgalore`), `4` tiered gateways from [apotheosis](apotheosis.md) (`frontier`, `ascent`, `summit`, `pinnacle`), and `3` pack story gateways (`lead_leylines`).
- **Bastion Zero ward protection:** `pack/kubejs/server_scripts/bastion_zero.js:259` blocks using `gateways:gate_pearl` within `FIELD` blocks of Bastion Zero in the Overworld (`"Beyond the ward first. Go 100 blocks past the south gate."`) so players cannot waste a pearl where the ward would erase the encounter.
- **Custom story gateways (`lead-leylines-fractured-realities`):**
  - `lead_leylines:convergence_breach` (large, `#55FFFF`): 4 waves (pillagers/vindicators → `born_in_chaos_v1:bonescaller` + `dark_vortex` → `singulo:blade_android` + `gunner_android` → `armageddon_mod:bringer_of_doom` with +50% HP / +25% AD), rewards `kubejs:shattered_anchor_fragment` and grants `lead_leylines:act1_anchor_failed`. Failure: strength-4 fire explosion (`block_damage: false`).
  - `lead_leylines:gauntlet_of_rupture` (large, `#AA00FF`): 4 waves (`fdbosses:fire_malkuth_warrior` + `ice_malkuth_warrior` → `the_famine`, `the_chaos`, `the_discord` → `singulo:echo_sentinel` → `armageddon_mod:nyxaris_the_veil_of_oblivion` with +75% HP / +35% AD), rewards `kubejs:sovereigns_crown` and grants `lead_leylines:act2_sovereigns_crown`. Failure: strength-5 fire explosion (`block_damage: false`).
  - `lead_leylines:zero_point_purge` (large, `#FFAA00`): 3 waves (`singulo:axe_android` + `bit_android` + `celestech:combat_drone` → `zoranth_newborn_of_the_zenith` + `sanghor_lord_of_blood` → `singulo:ergosphere_leviathan` + `nyxaris_the_veil_of_oblivion` with +100% HP / +50% AD), rewards `kubejs:omniversal_core` and grants `lead_leylines:act3_omniversal_victory`. Failure: strength-6 fire explosion (`block_damage: false`).
- **Quests:** `pack/config/ftbquests/quests/chapters/useful_mods.snbt:1243` has a `gateways:gate_pearl` item task awarding `150` XP.
- **No generated config file:** All tuning lives in gateway JSON datapacks.

### Problems found

- **Global spawner NBT permission override:** `SpawnerBlockEntityMixin.java:14-22` injects into `SpawnerBlockEntity.onlyOpCanSetNbt()` at `HEAD` and unconditionally returns `false`, letting non-op players modify spawner NBT across the whole server.
- **Snapshot mismatch on custom pearl recipes:** Current pack JSON files under `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/recipe/` use cross patterns (`[" C ", "DAK", " C "]` for `convergence_breach_pearl`, `[" C ", "TDK", " C "]` for `gauntlet_of_rupture_pearl`, `[" S ", "ARK", " S "]` for `zero_point_purge_pearl`), whereas `.cache/mod-reference/runtime/recipes.json` still reflects older full-corner patterns (`["ACA", "DKD", "ACA"]`, `["DCD", "TKT", "DCD"]`, `["RSR", "AKA", "RSR"]`).

## Technical behaviour

- **Opening a portal:** `GatePearlItem.useOn` (`GatePearlItem.java:40-79`) checks the `gateways:gateway` data component, calls `Gateway.canOpen`, enforces `rules.spacing()` against nearby `GatewayEntity` instances, shifts the spawn box up to 4 blocks to avoid collisions (`error.gateways.no_space` otherwise), spawns the entity, calls `onGateCreated()`, and consumes 1 pearl in survival.
- **Default `GateRules` (`GateRules.java:39-50`):** `spawn_range = 8.0`, `leash_range = 32.0`, `allow_discarding = false`, `allow_dim_change = false`, `player_damage_only = false`, `remove_mobs_on_failure = true`, `fail_on_out_of_bounds = false`, `spacing = 0.0`, `follow_range_boost = 32.0`, `default_drop_chance = 0.0`, `requires_nearby_player = false`, `lives = -1` (unlimited).
- **Event enforcement (`GatewayEvents.java`):** Denies natural despawning for wave mobs (`MobDespawnEvent` at `LOWEST`), cancels non-player / `FakePlayer` damage when `player_damage_only` is true, pulls teleporting mobs back to the gate when `fail_on_out_of_bounds` is true and they target beyond `leash_range`, tracks mob conversions (`LivingConversionEvent.Post`), and notifies gates within `100` blocks when a player dies (`lives`).
- **Failure reasons (`GatewayEntity.java:602-609`):** `SPAWN_FAILED`, `ENTITY_TOO_FAR`, `TIMER_ELAPSED`, `ENTITY_DISCARDED`, `ENTITY_LEFT_DIMENSION`, `NO_NEARBY_PLAYER`, `OUT_OF_LIVES`. On failure, mobs are discarded if `remove_mobs_on_failure` is true, all configured failure actions fire, and the gate entity is discarded.
- **Endless gateways (`EndlessGatewayEntity.java`):** Repeat `base_wave` indefinitely (`isCompleted()` always returns `false`), applying accumulating `EndlessModifier` spawns, stat modifiers, wave/setup time deltas, and extra rewards each cycle.
- **Recipe serializer (`GatewayRecipeSerializer.java:29-37`):** `gateways:gate_recipe` wraps a shaped recipe and attaches the `gateway` holder component onto the resulting `GatePearlItem`.
- **Command:** `/open_gateway <pos|entity> <type>` (permission level 2, `GatewayCommand.java:27`).
- **No villager trades:** No `VillagerTradesEvent` or `WandererTradesEvent` handlers exist in `gateways-to-eternity`.

## Bosses, raids and events

| Name | ID | Type & size | Waves & mobs | Failures / rules |
| --- | --- | --- | --- | --- |
| Normal Gateway | `gateways:normal_gateway` | `misc` entity | Finite wave portal spawned by normal `gate_pearl` items. | Enforces `GateRules` and fires `failures` on fail. |
| Endless Gateway | `gateways:endless_gateway` | `misc` entity | Infinite `base_wave` portal with stacking `EndlessModifier`s. | Never completes; fails on rule violation. |
| Blaze (Basic) | `gateways:basic/blaze` | Normal, `small`, `#FFFF84` | 5 waves: 3 → 4 → 5 → 6 → 7 `minecraft:blaze`. | Defaults; no failures. |
| Enderman (Basic) | `gateways:basic/enderman` | Normal, `small`, `#662266` | 5 waves: 3 → 3 → 4 → 4 → 1+3 `minecraft:enderman`. | Defaults; no failures. |
| Slime (Basic) | `gateways:basic/slime` | Normal, `small`, `#33AE53` | 5 waves: 3 → 3 → 3 → 3 → 1+2+2 `minecraft:slime`. | Defaults; no failures. |
| Emerald Grove | `gateways:emerald_grove` | Normal, `medium`, `#056608` | 4 waves: zombies, spiders, mixed, ending with zombie villager + zombies + spiders. | Failure: explosion (power 2, fire, `block_damage: true`). |
| Blaze (Endless) | `gateways:endless/blaze` | Endless, `medium`, `#FFFF84` | Base wave: 3 `minecraft:blaze` (scales infinitely with modifiers). | Defaults; no failures. |
| Hellish Fortress | `gateways:hellish_fortress` | Normal, `large`, `#CF352E` | 4 waves: zombified piglins, wither skeletons, blazes, ending with piglin brute + wither skeletons + blazes. | Failure: explosion (power 4, fire, `block_damage: true`) + 2 `minecraft:blaze`. |
| Overworldian Nights | `gateways:overworldian_nights` | Normal, `medium`, `#5C54A4` | 4 waves: zombies, skeletons, spiders, creepers, witches. | `allow_discarding: true`. Failure: 400t Blindness + 2 `minecraft:witch`. |

## Items and gear

| Name | ID | Category | Obtain | Purpose |
| --- | --- | --- | --- | --- |
| Gate Pearl | `gateways:gate_pearl` | Consumable summoner | `60` shaped crafting recipes (`gateways:7`, `gatewaysgalore:46`, `apotheosis:4`, `lead_leylines:3`) | Carries a `gateways:gateway` component specifying which portal to open on right-click. |

## Integrations

- **Companion & addon mods:** [more-gateways](more-gateways.md) adds 46 craftable gateways; [immersive-gateways](immersive-gateways.md) adds looted gateways (`archaeology/desert_pyramid`, `chests/default`); [apotheosis](apotheosis.md) adds 4 tiered gateways (`frontier`, `ascent`, `summit`, `pinnacle`).
- **JEI & Jade:** Built-in plugins `GatewayJEIPlugin.java` and `GatewayJadePlugin.java`.
- **Bastion Zero:** `pack/kubejs/server_scripts/bastion_zero.js` prevents activating `gateways:gate_pearl` inside the Bastion Zero ward.

## Needs a runtime test

- Verify that the updated cross-shaped `lead_leylines:*_pearl.json` recipes load properly after a fresh smoke test (reconciling the difference with the older `runtime/recipes.json` snapshot).
- Verify whether `SpawnerBlockEntityMixin` returning `false` from `onlyOpCanSetNbt()` has any unwanted multiplayer impact alongside [apothic-spawners](apothic-spawners.md).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/gateways-to-eternity/main/dev/shadowsoffire/gateways/`: `mixin/SpawnerBlockEntityMixin.java`, `item/GatePearlItem.java`, `gate/GateRules.java`, `GatewayEvents.java`, `entity/GatewayEntity.java`, `entity/EndlessGatewayEntity.java`, `recipe/GatewayRecipeSerializer.java`, `command/GatewayCommand.java`.
- Jar gateway definitions: `GatewaysToEternity-1.21.1-5.1.0.jar` (`data/gateways/gateways/*.json`).
- Runtime data: `.cache/mod-reference/runtime/{recipes,loot}.json` and `docs/mods/reference/data/gateways-to-eternity.tsv`.
- Pack files: `pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/gateways/{convergence_breach,gauntlet_of_rupture,zero_point_purge}.json`, `.../recipe/{convergence_breach,gauntlet_of_rupture,zero_point_purge}_pearl.json`, `pack/kubejs/server_scripts/bastion_zero.js`, `pack/config/ftbquests/quests/chapters/useful_mods.snbt`.
