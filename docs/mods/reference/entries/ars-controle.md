+++
path = "mods/ars-controle.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Controle

Ars Controle adds spell-control glyphs (Y-level filters, random filter, adaptive boolean filters, and tick-accurate delay), remote Dominion Wand linking, a portable ritual relay, cross-dimensional spell warping and capability linking blocks, a warp scroll portal frame block, and an MSPT comparator sensor for [ars-nouveau](ars-nouveau.md).

## Items and gear

Both handheld tools stack to 1, are tagged `#c:enchantables` and `#c:tools`, and are crafted at an Enchanting Apparatus (`sourceCost: 0`).

| Name | ID | Notes |
| --- | --- | --- |
| Remote | `ars_controle:remote` | `ars_nouveau:dominion_wand` + 4× `#c:ender_pearls` + 4× `minecraft:popped_chorus_fruit`. Remotely links `IWandable` blocks and entities across dimensions via component `ars_controle:remote_data`. Shift-right-click stores a block or living entity when empty; left-clicking air clears it (`PacketClearRemote`). Radial menu selects `Single`/`Multiple` (box via `BlockPos.betweenClosed`) without Shift, or `Lock First`/`Lock Last` with Shift. Sends server-side wand highlights every 5 ticks while held (`IDimensionalHighlighter` aware) and renders client-side target and selection-box outlines. |
| Portable Brazier Relay | `ars_controle:portable_brazier_relay` | `ars_nouveau:brazier_relay` + 2× `#c:ender_pearls` + 2× `minecraft:popped_chorus_fruit` + 2× `ars_nouveau:manipulation_essence` + `minecraft:nether_star` + `ars_nouveau:wilden_tribute`. Right-click a `RitualBrazierTile` to bind (`ars_controle:portable_brazier` component; `ars_controle:relay_uuid` and `ars_controle:association` attachments on the brazier); click the same brazier again to unlink. Refuses `ConjureBiomeRitual`, `StructureRitual`, `FeaturePlacementRitual`, and `#ars_controle:ritual_blacklist` (`ars_nouveau:{ritual_burrowing,ritual_awakening,ritual_sunrise,ritual_moonfall,ritual_challenge}`). Requires the brazier chunk to stay loaded (no chunk ticket) and supplied with Source. |

## Abilities and progression

All 9 glyphs are registered through `GlyphRegistry` (`enabled = true`, `cost = 0`, `starter = false`, `per_spell_limit = 2147483647`, `invalid_combos = []`).

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Filter: Above | `ars_controle:glyph_filter_above` | Tier 1 (`exp: 27`). `ars_nouveau:allow_scroll` + `minecraft:feather`. Resolves when target Y is strictly greater than `(int)(caster.y - 1.0)`. |
| Glyph of Filter: Below | `ars_controle:glyph_filter_below` | Tier 1 (`exp: 27`). `ars_nouveau:allow_scroll` + `minecraft:cobbled_deepslate`. Resolves when target Y is strictly less than `(int)(caster.y - 1.0)`. |
| Glyph of Filter: Level | `ars_controle:glyph_filter_level` | Tier 1 (`exp: 27`). `ars_nouveau:allow_scroll` + `minecraft:short_grass`. Resolves when target Y equals `(int)(caster.y - 1.0)`. |
| Glyph of Filter: NOT | `ars_controle:glyph_filter_not` | Tier 1 (`exp: 27`). `ars_nouveau:allow_scroll` + `minecraft:redstone_torch`. Adaptive unary filter (`IAdaptiveFilter`): negates the next `IFilter`. Cannot adapt another adaptive filter (`UnaryFilterValidator`). |
| Glyph of Filter: OR | `ars_controle:glyph_filter_or` | Tier 1 (`exp: 27`). `minecraft:comparator` + `minecraft:redstone`. Adaptive binary filter (`IAdaptiveFilter`): resolves if either of the next 2 filters is true (`a \|\| b`). Cannot chain adaptive filters (`BinaryFilterValidator`). |
| Glyph of Filter: Random | `ars_controle:glyph_filter_random` | Tier 1 (`exp: 27`). Base 50% resolve chance (`ThreadLocalRandom.nextDouble() <= chance`). Amplified overall: `1.0 - 0.5 / 2^amp`; dampened overall: `0.5 / 2^damp`. Compatible augments: `ars_nouveau:glyph_amplify`, `ars_nouveau:glyph_dampen` (both cost override `0`). Pack recipe is overridden by `not-enough-glyphs` (see *In this pack*). |
| Glyph of Filter: XNOR | `ars_controle:glyph_filter_xnor` | Tier 1 (`exp: 27`). `minecraft:comparator` + `minecraft:redstone` + `minecraft:redstone_torch`. Adaptive binary filter: resolves when the next 2 filters return the same boolean (`a == b`). Cannot chain adaptive filters. |
| Glyph of Filter: XOR | `ars_controle:glyph_filter_xor` | Tier 1 (`exp: 27`). `minecraft:comparator` + `minecraft:redstone_torch`. Adaptive binary filter: resolves when the next 2 filters differ (`a != b`). Cannot chain adaptive filters. |
| Glyph of Precise Delay | `ars_controle:glyph_precise_delay` | Tier 2, Manipulation (`exp: 55`). `ars_nouveau:manipulation_essence` + `minecraft:clock` + `minecraft:comparator`. Delays the remainder of the spell by `1 << extendTimeCount` (`2^Extend Time`) ticks, or `duration + 1` if `spellContext.getDelayedSpellEvent() != null`. Augment: `ars_nouveau:glyph_extend_time` (limit `20`, cost override `0`). |

## Resources, machines and logistics

All four blocks drop themselves (`survives_explosion`) and are tagged `#minecraft:mineable/pickaxe`.

| Name | ID | Notes |
| --- | --- | --- |
| Warp Scroll Holder | `ars_controle:scroll_holder` | Shaped crafting: 8× `ars_nouveau:sourcestone_slab` in a hollow square (recipe advancement unlocks on `ars_nouveau:sourcestone`). Tagged `#ars_nouveau:an_decorative`. Holds 1 valid warp scroll (`DataComponentRegistry.WARP_SCROLL`, `IItemHandler` slot limit 1) and outputs comparator signal `15` when filled, else `0`. When `enableWarpPortals = true` (enabled in this pack), scans rectangular `#ars_nouveau:an_decorative` / scroll-holder frames (inner edge distance 2–22 blocks), consumes `scroll_holder.cost` (`1000`) Source within radius 10 once to fill air with `ars_nouveau:portal_block`, and clears portal blocks when the scroll is removed. |
| Scryer's Linkage | `ars_controle:scryers_linkage` | Enchanting Apparatus (`sourceCost: 0`): `ars_nouveau:scryers_crystal` + 4× `#c:ender_pearls` + 4× `minecraft:popped_chorus_fruit`. Links to a target block via Dominion Wand or Remote (`onLastConnection` / `onFinishedConnectionLast`). Empty-hand right-click prints the target and outlines it for 200 ticks client-side if in the same dimension. Proxies all registered `BlockCapability` lookups (1-minute Guava cache over `BlockCapabilityCache`), weak/direct redstone signals, `canConnectRedstone`, and comparator output (including `ContextualAnalogSignalling`). Self-clears its link on `StackOverflowError`. Blocked blocks (`#ars_controle:scryers_linkage_blacklist`): `ars_nouveau:storage_lectern`, `ars_controle:scryers_linkage`. Blocked capability classes (`ars_controle-startup.toml`): `com.hollingsworth.arsnouveau.common.block.tile.LecternInvWrapper`, `appeng.api.networking.IInWorldGridNodeHost`. |
| Temporal Stability Sensor | `ars_controle:temporal_stability_sensor` | Enchanting Apparatus (`sourceCost: 0`): `minecraft:clock` + `minecraft:ender_eye` + `ars_nouveau:source_gem_block`. Outputs comparator signal `round(averageTickTimeNanos * 15.0 / 50.0 / NANOSECONDS_PER_MILLISECOND)` (15 ≈ 50 ms MSPT; un-clamped above 15). Reschedules a high-priority tick every 10 ticks to update adjacent comparators. |
| Warping Spell Prism | `ars_controle:warping_spell_prism` | Enchanting Apparatus (`sourceCost: 0`): `ars_nouveau:spell_prism` + 4× `#c:ender_pearls` + 4× `minecraft:popped_chorus_fruit`. Empty-hand right-click prints target (outlines blocks for 200 ticks in the same dimension); shift-right-click binds to self. Linking other players is blocked outside Creative unless `allow_linking_other_players = true` (`false` default). Adds a radius-3 chunk ticket (`"warping_spell_prism"`) for `load_time` ticks (`600`) when > 0; otherwise discards spells aimed at unloaded chunks. For block targets, teleports the spell (re-creating `EntityProjectileSpell` across dimensions), deducts Source within radius 19 equal to `max(0, min(max_cost, dimension_cost + sqrt(distSqr - cost_min_distance^2) * cost_per_block))` when beyond `cost_min_distance` (else `dimension_cost` if cross-dimension), and triggers `ANCriteriaTriggers.PRISMATIC` at `prismRedirect >= 3`. |

## In this pack

- No files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` reference `ars_controle`.
- Generated runtime configs match mod defaults:
  - `ars_controle-server.toml`: `warping_spell_prism.{max_cost = -1, cost_min_distance = 1024, cost_per_block = 0.03125, dimension_cost = 2000, load_time = 600, allow_linking_other_players = false}`, `scroll_holder.cost = 1000`, `scryers_linkage.load_time = 600`.
  - `ars_controle-startup.toml`: `scryers_linkage.blacklisted_capabilities = ["com.hollingsworth.arsnouveau.common.block.tile.LecternInvWrapper", "appeng.api.networking.IInWorldGridNodeHost"]`.
  - `ars_controle/*.toml`: all 9 glyph configs present at defaults (`glyph_filter_random.toml` has `augment_cost_overrides = ["ars_nouveau:glyph_amplify=0", "ars_nouveau:glyph_dampen=0"]`; `glyph_precise_delay.toml` has `glyph_tier = 2`, `augment_limits = ["ars_nouveau:glyph_extend_time=20"]`, `augment_cost_overrides = ["ars_nouveau:glyph_extend_time=0"]`).
  - `ars_nouveau-server.toml`: `warp_portals.enableWarpPortals = true`, so `ars_controle:scroll_holder` is active.
- **Data/asset override from `not-enough-glyphs`:** `not_enough_glyphs-1.21.1-4.6.4.jar` skips registering its own `FilterRandom` when `ars_controle` is loaded, but still ships colliding files for `ars_controle:glyph_filter_random`:
  - `data/ars_controle/recipe/glyph_filter_random.json` wins in this pack's final recipe dump, changing the inputs from `ars_nouveau:allow_scroll` + `ars_nouveau:glyph_randomize` (jar) to `ars_nouveau:glyph_randomize` alone.
  - `assets/ars_controle/models/item/glyph_filter_random.json` and the lang key `ars_controle.glyph_name.glyph_filter_random` (`"Random Filter"` vs `"Filter: Random"`) also collide with Ars Controle's files.
- **CC: Tweaked absent:** `ACPeripherals` gates `WarpingSpellPrismPeripheral` and `ScrollHolderPeripheral` on `ModList.get().isLoaded("computercraft")`, which is not installed in this pack.

### Problems found

- **Recipe/asset collision on `ars_controle:glyph_filter_random`:** `not_enough_glyphs-1.21.1-4.6.4.jar` overrides `data/ars_controle/recipe/glyph_filter_random.json` in the final pack data, dropping `ars_nouveau:allow_scroll` from the recipe, and also ships a competing item model and `"Random Filter"` lang key.
- **`[scryers_linkage].load_time` config is dead:** `ACServerConfig.SCRYERS_LINKAGE_LOAD_TIME` (default `600`, also carrying a copy-pasted `"Config for Warp Scroll Holder"` comment) is never referenced outside `ACServerConfig.java`; `ScryersLinkageTile` never adds chunk-loading tickets.
- **`WarpingSpellPrismBlock.onHit` skips Source cost for entity targets:** the `EntityHitResult` branch resolves the spell directly on the entity and discards it without calling `getSourceRequired(hit)` or consuming Source (even though `WarpingSpellPrismTile.getSourceRequired` handles `EntityHitResult`). It also skips incrementing `spell.prismRedirect` on entity hits.
- **`FilterBinary.getFilters()` reads the wrong augment index for a second `FilterRandom`:** line 172 calls `spell.getAugments(idx, caster)` (the first filter's index) instead of `idx + skip` (the second filter's index).
- **Mutable state on singleton instances:** `FilterYLevel` (`y`), `FilterRandom` (`chance`), `FilterBinary` (`res`), `FilterUnary` (`res`), and `PortableBrazierRelayItem` (`cachedRitual`) all keep per-cast or per-player state in fields on shared singletons. For `PortableBrazierRelayItem`, two players carrying different relays will overwrite each other's `cachedRitual` during `inventoryTick`.
- **`TemporalStabilitySensorBlock` comparator output is unclamped:** `getAnalogOutputSignal` returns `round(mspt * 15 / 50)` directly without clamping to `0..15`.

## Technical behaviour

- **Mixins (`ars_controle.mixins.json`, plugin `ArsControleMixinPlugin`):**
  - `AbstractRitualInvoker`: invokes `AbstractRitual#tick()` from `PortableBrazierRelayItem#inventoryTick`.
  - `AbstractRitualMixin`: redirects `AbstractRitual#getWorld` and `getPos` to the carrying player's level and block position for relayed rituals.
  - `ComparatorBlockMixin`: wraps `BlockState#hasAnalogOutputSignal` inside `ComparatorBlock#getInputSignal` to support `ContextualAnalogSignalling` (used by `ScryersLinkageBlock`).
  - `RitualBrazierTileMixin` (`remap = false`): suppresses `AbstractRitual#tryTick` on relayed braziers, appends `"Relayed to: <name>"` tooltip from `ASSOCIATION`, and redirects `getInventoryManager()` to the associated player (`PlayerCaster`).
  - `RitualEventQueueMixin` (`remap = false`): excludes relayed rituals from world-brazier results in `getRituals` / `getRitual` and injects active relayed rituals from `PortableBrazierRelayItem.getRelayedRituals()` (cache refreshes every 60 ticks).
  - `StandardSpellValidatorMixin` (`remap = false`): appends `BinaryFilterValidator.INSTANCE` and `UnaryFilterValidator.INSTANCE` to `StandardSpellValidator`.
  - `LevelRendererInvoker` (client): exposes `LevelRenderer.renderShape` for target/box outlines.
- **Registry objects beyond items:** 4 blocks, 3 block entity types (`warping_spell_prism`, `scryers_linkage`, `scroll_holder`), 2 data components (`remote_data`, `portable_brazier`), 4 attachments (`relay_uuid`, `association`, `block_target`, `entity_target`), creative tab `ars_controle:general` (contains the 6 non-glyph items).
- **Worn Notebook documentation (`ACDocumentation`):** registers crafting/item pages for all 4 blocks and both handheld items, and adds cross-relations on Ars Nouveau's `spell_prism`, `dominion_wand`, `ritual_brazier`, and `brazier_relay`.
- **Network packets (`ACNetworking`):** clientbound `enqueue_render_task` (`PacketRenderBlockOutline`), `sync_association` (`PacketSyncAssociation`); serverbound `clear_remote` (`PacketClearRemote`), `set_remote_lock_mode` (`PacketSetRemoteLockMode`), `set_remote_selection_mode` (`PacketSetRemoteSelectionMode`).
- **Scryer's Linkage ticker:** calls `level.updateNeighborsAt` and `level.updateNeighbourForOutputSignal` every tick while linked to a loaded target.

## Integrations

- **[ars-nouveau](ars-nouveau.md):** required dependency (`[5.13.1,)`). Provides glyphs, rituals, Enchanting Apparatus, warp scrolls/portals, spell prisms, `IWandable`, `IRadialProvider`, Source utilities, and Worn Notebook entries.
- **[curios](curios.md):** declared required dependency in `META-INF/neoforge.mods.toml` (`[1.21-9.0.0,)`), though no decompiled `ars_controle` class directly references Curios.
- **`not-enough-glyphs` (and nested `sauce`):** skips registering duplicate `FilterRandom` when `ars_controle` is loaded; `com.alexthw.sauce.util.ControleCompat` handles `FilterBinary` / `FilterUnary` offsets inside `GlyphEffectUtil.getFilters`. Ships overriding recipe/model/lang entries for `ars_controle:glyph_filter_random` (see *In this pack*).
- **[applied-energistics-2](applied-energistics-2.md):** `appeng.api.networking.IInWorldGridNodeHost` is blacklisted by default from Scryer's Linkage capability forwarding.
- **[ars-conflux](ars-conflux.md):** ships `assets/ars_controle/lang/zh_cn.json` (Chinese localization only).
- **CC: Tweaked (not installed):** optional peripheral support (`warping_spell_prism`, `scroll_holder`) is inactive in this pack.

## Needs a runtime test

- Verify which display name (`"Filter: Random"` vs `"Random Filter"`) and item model actually win for `ars_controle:glyph_filter_random` on the client against `not_enough_glyphs-1.21.1-4.6.4.jar`.
- Verify `ars_controle:temporal_stability_sensor` redstone behavior when server MSPT exceeds 50 ms (unclamped value > 15).
- Verify `ars_controle:portable_brazier_relay` behavior in multiplayer with two players carrying different relayed rituals (`cachedRitual` singleton overwrite).
- Verify `ars_controle:warping_spell_prism` Source deduction on cross-dimensional entity hits (expected free due to skipped `getSourceRequired` call).

## Evidence

- `pack/mods/ars-controle.pw.toml` — CurseForge project `1061812`, file `8847869`, filename `ars_controle-1.21.1-1.6.16.jar`, `side = "both"`, `sha1:795567371450debec83fe634fd0114c295f7da5a` (verified with `shasum`).
- Archive metadata from `ars_controle-1.21.1-1.6.16.jar`: `META-INF/neoforge.mods.toml` (`modId = "ars_controle"`, `version = "1.21.1-1.6.16"`, `license = "LGPLv3"`, `authors = "Qther"`, `issueTrackerURL = "https://github.com/Qther/Ars-Controle/issues"`), `ars_controle.mixins.json`, `pack.mcmeta`, and all JSONs under `data/` (15 recipes, 4 block loot tables, 1 recipe advancement, 6 tag files).
- Decompiled source under `.cache/mod-reference/src/ars-controle/main/dev/qther/ars_controle/` (`ArsControle`, `ArsControleClient`, `ACRegistry`, `ACDocumentation`, all 4 blocks, 3 tiles, 2 items, 5 glyph classes, 2 validators, 7 mixin classes, `ACServerConfig`, `ACStartupConfig`, `ACClientConfig`, 3 CC peripheral classes, `Cached`, and network packets).
- Runtime configs under `.cache/mod-reference/server-config/` (`ars_controle-server.toml`, `ars_controle-startup.toml`, all 9 `ars_controle/glyph_*.toml`, `ars_nouveau-server.toml`) and Prism instance `config/ars_controle/`.
- Pack data via `python3 scripts/mod_reference.py show` for all 15 IDs in `docs/mods/reference/data/ars-controle.tsv`, plus cross-jar inspection of `not_enough_glyphs-1.21.1-4.6.4.jar` (`assets/ars_controle/models/item/glyph_filter_random.json`, `data/ars_controle/recipe/glyph_filter_random.json`, `.cache/mod-reference/src/not-enough-glyphs/` `ArsNouveauRegistry.java`, `ControleCompat.java`, `GlyphEffectUtil.java`) and `ars-conflux-0.1.59-mc1.21.1-neoforge.jar`.
- `rg -n 'ars[_-]controle' pack/` (only `pack/index.toml` and `pack/mods/ars-controle.pw.toml`).
