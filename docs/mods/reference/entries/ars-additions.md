+++
path = "mods/ars-additions.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Additions

Ars Additions (`ars_additions`, `ars_additions-1.21.1-21.4.0.jar`, `both` sides) is an [Ars Nouveau](ars-nouveau.md) addon by Jarva adding quality-of-life blocks, Curios protection charms, remote Storage Lectern access, Mark/Recall spell mechanics, a rideable Magic Carpet, three worldgen structures, bulk scribing and spell-parchment imbuing, the Spellweave enchantment, and Wixie automation helpers. It registers 74 unique runtime IDs (75 rows in `data/ars-additions.tsv`, since `ars_additions:magic_carpet` is both an item and an entity): 1 effect, 1 enchantment, 1 vehicle entity, 4 structures, and 68 items/blocks/glyphs/ritual tablets.

Required dependencies: `ars_nouveau`, `curios`. No bundled JarJar dependencies.

## In this pack

- **No direct pack overrides:** No file under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` overrides or references `ars_additions` directly.
- **Global structure spacing doubled (`pack/config/structurify.json`):** `enable_global_spacing_and_separation_modifier = true` with `global_spacing_and_separation_modifier = 2.0` doubles all three `ars_additions` structure sets at runtime compared to the jar and Cristel Lib defaults (`arcane_library`: `100/50` vs `50/25`, `nexus_tower`: `160/40` vs `80/20`, `ruined_portal`: `80/30` vs `40/15`).
- **Common config (`.cache/mod-reference/server-config/ars_additions-common.toml` and Prism `config/ars_additions-common.toml`):** `ritual_enabled = false` disables the default crafting recipe for `ars_additions:ritual_chunk_loading`; all three structure toggles (`ruined_warp_portals_enabled`, `nexus_tower_enabled`, `arcane_library_enabled`) are `true`.
- **Server config (`.cache/mod-reference/server-config/ars_additions-server.toml`):**
  - `[chunkloading]`: `has_cost = true`, `repeat_cost = true`, `cost = 10000`, `interval = 24000` ticks (1 in-game day), `initial_radius = 0` (`1×1` chunk, capped at `4`), `radius_incremental = false` (`radius_increment_item = "ars_nouveau:source_gem_block"`, `radius_increment_max = 1`), `require_online = true`, `max_rituals = 2147483647`, `log_chunkloading = false`.
  - `[locator]`: `threads = 1`.
  - `[mark_and_recall]`: `cost_player = 1000`, `cost_entity = 250`, `cost_location = 50`, `effect_duration = 300` seconds.
  - `[wixie]`: `max_batch_size = 16`.
- **Glyph configs (`.cache/mod-reference/server-config/ars_additions/glyph_*.toml`):** All three glyphs (`glyph_mark`, `glyph_recall`, `glyph_retaliate`) are enabled, Tier `3`, non-starter. Costs: `glyph_mark = 25` (`per_spell_limit = 1`), `glyph_recall = 50`, `glyph_retaliate = 25`.
- **Charm configs (`.cache/mod-reference/server-config/ars_additions/charms.toml`):** All 12 charms keep their default durability/charges (listed under Items and gear).
- **Empty `obtain` items in final runtime data (7 in TSV):**
  - `ars_additions:enchanting_wixie_cauldron`: Created in-world by right-clicking an `ars_nouveau:enchanting_apparatus` with a Wixie Charm (`WixieCharmMixin.useOnBlock`). Breaking it drops `ars_nouveau:enchanting_apparatus` instead of itself.
  - `ars_additions:imbued_spell_parchment`: Created in an Imbuement Chamber via the Java-defined `ImbueSpellScrollRecipe` (`ars_additions:imbue_spell_scroll/imbue_scroll.json`; costs `spell.getCost() * 10` Source, no pedestal items), and also injected into `DungeonLootTables.BASIC_LOOT` by `CasterTomeRegistryMixin`.
  - `ars_additions:nexus_warp_scroll`: Stored inside the `Warp Nexus` blocks in all 8 `nexus_tower/*.nbt` structure templates; right-clicking a populated `Warp Nexus` extracts and binds it (`WarpNexusTile.removeItemNoUpdate`).
  - `ars_additions:ritual_chunk_loading`: Intentionally disabled by `ritual_enabled = false` in `ars_additions-common.toml` (its recipe is gated by `ars_additions:config`), and blacklisted from ritual loot and Shady Wizard trades via `#ars_nouveau:ritual_loot_blacklist` and `#ars_nouveau:ritual_trade_blacklist`.
  - `ars_additions:memory_crystal`: **Unobtainable** — no recipe, loot table, or structure spawn (see Problems found).
  - `ars_additions:ancient_codex_entry`, `ars_additions:lost_codex_entry`: **Unobtainable** — no recipe, loot table, or structure spawn (see Problems found).
- **Cristel Lib configs (`.cache/mod-reference/server-config/cristellib/ars_additions/`):** All four structure entries (`arcane_library`, `nexus_tower`, `ruined_portal`, `ruined_portal_large`) are enabled at the jar's base spacing/separation before Structurify doubles them.

### Problems found

- **`ars_additions:memory_crystal` has no recipe or loot source:** The item is fully implemented (10-slot configuration copier with radial menu and 5 `MemoryHandler` classes) and registered in `AddonDocumentation.java:190` with `.withCraftingPages(AddonItemRegistry.MEMORY_CRYSTAL)`, but no recipe JSON exists in the jar or pack. Players cannot obtain it in survival.
- **`ars_additions:ancient_codex_entry` and `ars_additions:lost_codex_entry` have no obtain source:** Both are registered, tagged `#minecraft:bookshelf_books`, and have working Tier 3 / Tier 2 glyph-unlock logic (`480` / `160` XP fallback), but neither appears in any recipe, loot table, or structure NBT. Only Tier 1 `ars_additions:codex_entry` spawns in chests.
- **Client GeckoLib animation filenames and blockstate variant errors:** Per `docs/mods/known-client-asset-issues.md:57` and `:67`, `assets/ars_additions/animations/magic_carpet_animations.json` and `warp_nexus_animations.json` use `*_animations.json` instead of `*.animation.json` so GeckoLib skips them, and `ars_additions` blockstates enumerate variants their blocks do not register.
- **Decompiled-source anomaly in `SourceSpawner.java:123`:** The lambda inside `getEntities` calls `this.recipes.put(type, recipe)` where `type` is the `BlockEntity` (`MobJarTile`) rather than `typex` (`EntityType<?>`), which would prevent `calculateSource` from matching custom `SourceSpawnerRecipe` source overrides (unverified in bytecode; `javap` is unavailable in this environment).
- **Stale jar metadata:** `pack.mcmeta` retains placeholder text (`"Resources for examplemod"`, `pack_format: 9`), and `META-INF/neoforge.mods.toml` uses legacy `mandatory=true` on the `curios` and `ars_nouveau` dependencies instead of `type="required"`.

## Technical behaviour

- **Mixins (`ars_additions.mixins.json`, compatibility `JAVA_17`):**
  - Common (21): `CasterTomeRegistryMixin` (adds `ImbuedSpellParchment` versions of all `CasterTomeRegistry` entries to `DungeonLootTables.BASIC_LOOT`), `EffectBlinkMixin` (prevents Blink from warping an offhand `exploration_warp_scroll`), `LivingEntityAccessor`, `MagicCarpetDismountMixin` (double-tap Sneak confirmation before midair dismount on `MagicCarpetEntity`), `charms.PiglinAiMixin` / `charms.PiglinBruteAiMixin` (neutrality for `golden_charm`), `ritual.RitualBrazierBlockMixin` / `ritual.RitualBrazierTileMixin` (Arcane Permanence chunk-loading lifecycle and relay warnings), `spellweave.AlterationTableMixin` / `EnchantmentMixin` / `PerkRegistryMixin` (grants thread slots on non-Ars armor enchanted with `spellweave`), `wixie.CraftingManagerMixin` / `EntityWixieMixin` / `FindNextItemGoalMixin` / `WixieCauldronAccessor` / `WixieCauldronBlockMixin` / `WixieCauldronMixin` / `WixieCharmMixin` (Wixie Enchanting Apparatus creation, output storage binding, and helper Wixie stacking up to `max_batch_size = 16`), and `worldgen.ChunkGeneratorMixin` / `WorldGenRegionMixin` / `TreeFeatureMixin`.
  - Client (1): `GuiAccessor` (used by `MemoryCrystal` to display the selected slot on the action bar).
- **Custom recipe types (`data/ars_additions/recipe/`):** `133` JSON files total (`apparatus×24`, `crafting/stonecutter×18`, `locate_structure×15`, `crafting/lanterns×12`, `imbuement_charging×12`, `(root)×8`, `crafting/revert×6`, `crafting/chains×5`, `crafting/walls×4`, `crafting/trapdoors×3`, `crafting/buttons×2`, `crafting/doors×2`, `ritual×2`, `bulk_scribing×1`, `imbue_spell_scroll×1`, `source_spawner×1`).
- **Imbuement Chamber additions (`ArsNouveauRegistry.init`):** Registers `charm_charging` (recharges charms using Source), `bulk_scribing` (places a Spell Book/scribed parchment on an adjacent pedestal to copy onto items inside the chamber), and `imbue_spell_scroll` (imbues a valid `ars_nouveau:spell_parchment` into an `imbued_spell_parchment`).
- **Curios slots (`data/ars_additions/curios/`):** Grants players `3` `charm` slots and adds `belt` compatibility (`warp_index`, `stabilized_warp_index`).
- **Global Loot Modifiers (`data/neoforge/loot_modifiers/global_loot_modifiers.json`):** Registers `ars_additions:arcane_library` (`common 0.8×8`, `uncommon 0.5×4`, `rare 0.2×2`), `ars_additions:nexus_tower` (`common 0.8×8`, `uncommon 0.5×4`, `rare 0.2×1`), and `ars_additions:ruined_portal` (`common 0.3×5`, `uncommon 0.2×2`, `rare 0.1×1`), all using `ars_nouveau:dungeon_loot`.
- **Painting variant:** Registers `ars_additions:snoozebuncle` (`2×2`, added to `#minecraft:placeable`, author Gootastic).
- **Commands:** Registers `ArsChunksCommand` and `SetLootTableCommand` under `common/commands/`.
- **Memory Crystal handlers (`common/memory/handlers/`):** Supports `ItemDetector`, `Rune`, `SpellSensor`, `SpellTurret`, and `Starbuncle` (5 handlers).
- **MethodRetaliate note:** Lang claims damage must be within the last 5 seconds; `MethodRetaliate.cast` delegates directly to `caster.getKillCredit()`.

## Dimensions, biomes and structures

All structures are enabled in both `ars_additions-common.toml` and Cristel Lib, with runtime spacing/separation doubled by `pack/config/structurify.json` (`2.0×`).

| Name | ID | Notes |
| --- | --- | --- |
| Arcane Library | `ars_additions:arcane_library` | Custom `ArcaneLibraryStructure` (surface, `beard_thin`, avoids villages and steep terrain/fluids). Base spacing `50/25`, runtime `100/50` (`salt 41285528`). Tag `#ars_additions:has_structure/arcane_library` targets `ars_nouveau:archwood_forest`; runtime resolves 6 biomes (`ars_nouveau:archwood_forest`, `ars_elemental:{blazing_forest,cascading_forest,flashing_forest,flourishing_forest,vexing_caves}`). Spawns Wilden Guardians, Stalkers, and Hunters (weight `5`, `5–10` each). Contains a `warp_nexus` and `chests/arcane_library` (1–4 `codex_entry` + 1–8 Archwood pods). |
| Nexus Tower | `ars_additions:nexus_tower` | Custom `NexusTowerStructure` (surface in Overworld/End or dry-ground cavern in Nether, `beard_thin`). Base spacing `80/20`, runtime `160/40` (`salt 72147935`). Resolves 256 biomes (`#minecraft:has_structure/ruined_portal_*`, `#minecraft:is_nether`, `#minecraft:has_structure/end_city`, excluding oceans). 4 color variants (`blue`, `green`, `purple`, `red` + `_empty` variants), each containing a `warp_nexus` holding a `nexus_warp_scroll`; non-empty variants also include `chests/nexus_tower` (1–4 `codex_entry` + 1–8 Archwood pods). |
| Ruined Warp Portal | `ars_additions:ruined_portal` | `minecraft:jigsaw` surface structure (`beard_thin`). Shares structure set `ars_additions:ruined_portal` with `ruined_portal_large` (weight `1` each; base `40/15`, runtime `80/30`, `salt 30981980`, `10`-chunk exclusion from `minecraft:ruined_portals`). Resolves 221 biomes (`#minecraft:has_structure/ruined_portal_*`). Chest (`chests/ruined_portal`) contains 1 `exploration_warp_scroll` (`search_radius: 100`, `#ars_additions:on_explorer_warp_scroll`), 4–64 `ars_nouveau:sourcestone`, and 1–4 `codex_entry`. |
| Large Ruined Warp Portal | `ars_additions:ruined_portal_large` | `minecraft:jigsaw` surface variant sharing set `ars_additions:ruined_portal` (runtime `80/30`, weight `1`). Scoped to `ars_nouveau:archwood_forest` (1 biome). Uses `chests/ruined_portal`. |

## Weapons and vehicles

| Name | ID | Notes |
| --- | --- | --- |
| Magic Carpet (entity) | `ars_additions:magic_carpet` | Rideable `VehicleEntity` (`GeckoLib`, no gravity, up to 2 player passengers). Max horizontal speed `0.9`, max vertical speed `0.3`. Look up/down while moving forward to climb/descend (`10°` dead zone), hold Jump to climb, Sneak (`5` ticks) to descend; double-tap Sneak to dismount midair (`MagicCarpetDismountMixin`). Drops `ars_additions:magic_carpet`. Note: animation filename mismatch skips its idle/move GeckoLib animations. |
| Magic Carpet (item) | `ars_additions:magic_carpet` | Enchanting Apparatus (`5000` Source): `ars_additions:magebloom_carpet` reagent + 2× `magebloom_fiber`, 2× `air_essence`, `wilden_wing`, `#c:gems/diamond`, `wind_charge`, `ghast_tear`. Places `ars_additions:magic_carpet`. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Marked (effect) | `ars_additions:marked` | Applied to players hit by `glyph_mark` for `effect_duration` seconds (`300` s in server config). While the target player lacks `marked`, an `EntityMarkData` reliquary breaks its tether on `inventoryTick`. |
| Spellweave (enchantment) | `ars_additions:spellweave` | Armor enchantment (`max_level = 3`, `#minecraft:enchantable/armor`, excludes items already holding `ars_nouveau:armor_perks` or `#ars_additions:spellweave_compatible`). Grants thread slots via `AlterationTableMixin` + `PerkRegistryMixin`. Apparatus enchantment recipes: I (`10000` Source), II (`20000` Source), III (`30000` Source, requires `wilden_tribute`). |
| Glyph of Mark | `ars_additions:glyph_mark` | Tier `3` effect (`25` Source, `per_spell_limit = 1`). Stores the hit block (`LocationMarkData`) or entity (`EntityMarkData`, applying `marked` to players) in an `unstable_reliquary`. Incompatible with `glyph_recall` in the same spell. Recipe (`160` XP): `manipulation_essence`, `ender_pearl`, `mob_jar`, `ritual_containment`. |
| Glyph of Recall | `ars_additions:glyph_recall` | Tier `3` cast method (`50` Source). Casts the rest of the spell at the target stored in an `unstable_reliquary` (works in spell turrets). Recipe (`160` XP): `conjuration_essence`, `ender_pearl`, `scryer_scroll`, `enchanters_eye`. |
| Glyph of Retaliate | `ars_additions:glyph_retaliate` | Tier `3` cast method (`25` Source). Resolves the spell onto `caster.getKillCredit()` (if non-null and not self). Recipe (`160` XP): `netherite_sword`, `enchanted_book`. |
| Thread of Reach | `ars_additions:thread_reach` | Armor thread (`ReachPerk`) adding `+1` `BLOCK_INTERACTION_RANGE` and `+1` `ENTITY_INTERACTION_RANGE` per slot level. Apparatus (`0` Source): `blank_thread` + 3× `alakarkinos_token`, 3× `manipulation_essence`. |
| Codex Entry | `ars_additions:codex_entry` | Tier `1` glyph unlock (`55` XP fallback if all Tier 1 glyphs known). Loot in `chests/{arcane_library,nexus_tower,ruined_portal}` (`1–4` per chest). Tagged `#minecraft:bookshelf_books`. |
| Lost Codex Entry | `ars_additions:lost_codex_entry` | Tier `2` glyph unlock (`160` XP fallback). Tagged `#minecraft:bookshelf_books`. **Unobtainable** in this pack (no recipe, loot, or structure placement). |
| Ancient Codex Entry | `ars_additions:ancient_codex_entry` | Tier `3` glyph unlock (`480` XP fallback). Tagged `#minecraft:bookshelf_books`. **Unobtainable** in this pack (no recipe, loot, or structure placement). |
| Tablet of Arcane Permanence | `ars_additions:ritual_chunk_loading` | Force-loads chunks around the brazier (or a linked `BrazierRelayTile`) for `10000` Source every `24000` ticks, requiring the starter online (`initial_radius = 0`, `1×1` chunk). **Disabled** by `ritual_enabled = false` in `ars_additions-common.toml`; blacklisted from ritual loot/trades. Default recipe (when enabled): `blue_archwood_log`, `nether_star`, `source_gem`, `earth_essence`. |
| Tablet of Locate Structure | `ars_additions:ritual_locate_structure` | Starts an async search (`LocateStructureRecipe`, 15 targets including `arcane_library`, `#ars_nouveau:wilden_den`, `stronghold`, `ancient_city`, `bastion`, `fortress`, `end_city`, `trial_chambers`, `woodland_mansion`, etc.) and drops a bound `wayfinder`. Refunds augments and tablet on failure/destruction. Shapeless craft: `purple_archwood_log`, `compass`, `#c:gems/source`, `wayfinder`. |

## Items and gear

All 12 charms are Curios (`#curios:charm`), crafted at the Enchanting Apparatus, and recharged in an Imbuement Chamber (`charm_charging`).

| Name | ID | Notes |
| --- | --- | --- |
| Charm of Unyielding Magic | `ars_additions:dispel_protection_charm` | `3` charges, `1000` Source/charge. Cancels `ars_nouveau` Dispel cast by someone other than the wearer. |
| Charm of Ender Serenity | `ars_additions:ender_mask_charm` | `100` charges, `10` Source/charge. Masks wearer from Enderman gaze (`1` charge per `20` ticks while looked at). |
| Charm of Featherlight | `ars_additions:fall_prevention_charm` | `20` charges, `20` Source/charge. Grants Slow Falling (`100` ticks) when `fallDistance > 3.0`. |
| Charm of Emberward | `ars_additions:fire_resistance_charm` | `1000` charges, `5` Source/charge. Nullifies `IS_FIRE` damage (drains up to 1 charge batch per `20` ticks). |
| Charm of Gilded Friendship | `ars_additions:golden_charm` | `1000` charges, `5` Source/charge. Makes Piglins and Piglin Brutes neutral (`PiglinAiMixin`, `PiglinBruteAiMixin`). |
| Charm of Darkvision | `ars_additions:night_vision_charm` | `20` charges, `10` Source/charge. Applies Night Vision (`600` ticks) when raw brightness `< 5`. |
| Charm of Snowstride | `ars_additions:powdered_snow_walk_charm` | `1000` charges, `5` Source/charge. Lets wearer walk on powdered snow (`1` charge per `20` ticks). |
| Charm of Resonant Shield | `ars_additions:sonic_boom_protection_charm` | `3` charges, `1000` Source/charge. Nullifies Warden `SONIC_BOOM` damage (`1` charge/hit). |
| Charm of Second Wind | `ars_additions:undying_charm` | `1` charge, `2000` Source/charge. Totem-style death save for players (1 HP, clears effects, Regen II `900`t, Absorption II `100`t, Fire Res `800`t). |
| Charm of Void's Salvation | `ars_additions:void_protection_charm` | `1` charge, `2000` Source/charge. Saves last sturdy ground pos; on `FELL_OUT_OF_WORLD` damage, cancels hit and teleports back. |
| Charm of Ocean's Breath | `ars_additions:water_breathing_charm` | `1000` charges, `5` Source/charge. Nullifies `IS_DROWNING` damage. |
| Charm of Decay's End | `ars_additions:wither_protection_charm` | `10` charges, `100` Source/charge. Blocks `WITHER` effect (`1` charge per `20` ticks). |
| Advanced Dominion Wand | `ars_additions:advanced_dominion_wand` | Upgraded Dominion Wand with radial menu toggling link order (`First`/`Second`), link count (`Single`/`Multi`), and clear. Multi mode links connected blocks/nearby entities at once. Apparatus (`0` Source): `dominion_wand` + `amethyst_block`, 2× `gold_ingot`. Shapeless clear recipe. |
| Explorer's Warp Scroll | `ars_additions:exploration_warp_scroll` | Chest loot in `chests/ruined_portal` (bound to a structure from `#ars_additions:on_explorer_warp_scroll` within radius `100`). Right-click to teleport or throw into a ruined warp portal frame to activate it and grant the `Ancient Gateway` / `How does this still work?` advancements. |
| Handy Haversack | `ars_additions:handy_haversack` | Shift-right-click a container to bind; right-click items onto it in inventory to deposit remotely while chunk-loaded. Filter items via offhand use or Scribe's Table for auto-deposit on pickup. Shaped craft (`string`, `gold_ingot`, `purple_wool`, `ender_pearl`). Shapeless clear recipe. |
| Imbued Spell Parchment | `ars_additions:imbued_spell_parchment` | One-time zero-mana spell scroll; hold use to charge (`10` ticks per `100` mana cost, rounded up). Made in Imbuement Chamber (`spell.getCost() * 10` Source) or dropped as dungeon loot (`CasterTomeRegistryMixin`). |
| Memory Crystal | `ars_additions:memory_crystal` | 10-slot configuration copier (radial menu + Shift+radial for clear/lock) supporting `ItemDetector`, `Rune`, `SpellSensor`, `SpellTurret`, and `Starbuncle`. **Unobtainable** (no recipe or loot in jar/pack). |
| Nexus Warp Scroll | `ars_additions:nexus_warp_scroll` | Stable warp scroll variant (`stacksTo(1)`, non-expiring as entity item). Extracted from a `Warp Nexus` in a Nexus Tower; binds to `blockPos.north(2)`. |
| Stabilized Warp Index | `ars_additions:stabilized_warp_index` | Cross-dimension remote Storage Lectern opener (`#curios:belt`, requires lectern chunk-loaded). Apparatus (`0` Source): `warp_index` + `netherite_ingot`, `nether_star`, `ender_chest`. |
| Unstable Reliquary | `ars_additions:unstable_reliquary` | `1000` durability target container for `glyph_mark` / `glyph_recall`. Recall durability costs in server config: `50` (location), `250` (entity), `1000` (player). Apparatus (`0` Source): `mob_jar` + `conjuration_essence`, `manipulation_essence`, `ender_pearl`. |
| Warp Index | `ars_additions:warp_index` | Same-dimension remote Storage Lectern opener (`#curios:belt`, keybind `key.ars_additions.open_lectern`, requires lectern chunk-loaded). Apparatus (`0` Source): `mundane_belt` + `enchanters_eye`, `scryers_crystal`, `starbuncle_charm`, `bookwyrm_charm`. |
| Wayfinder | `ars_additions:wayfinder` | Displays distance to a `LODESTONE_TRACKER` target (produced by `ritual_locate_structure`). Shaped craft: 4× `gold_ingot` around `amethyst_shard`. |
| Jar of Miner's Wisdom | `ars_additions:xp_jar` | Extends `VoidJar`; voids filtered picked-up items while in hotbar, granting `0.5` XP per item (remainder tracked in `XP_JAR_REMAINDER`). Apparatus (`0` Source): `glass_bottle` + `allow_scroll`, `furnace`, `cobblestone`, `#minecraft:coals`, `lapis_lazuli`. Shapeless clear recipe. |

## Resources, machines and logistics

| Name | ID | Notes |
| --- | --- | --- |
| Wixie's Enchanting Apparatus | `ars_additions:enchanting_wixie_cauldron` | Automates Enchanting Apparatus crafts like a Wixie Cauldron. Created by using a Wixie Charm on an `ars_nouveau:enchanting_apparatus` (`WixieCharmMixin`). Breaks into `ars_nouveau:enchanting_apparatus`. |
| Ender Source Jar | `ars_additions:ender_source_jar` | Owner-scoped shared Source pool stored per UUID in `EnderSourceData`; all placed jars owned by a player sync to the same pool. Apparatus (`0` Source): `source_jar` + 4× `ender_pearl`, 4× `popped_chorus_fruit`. |
| Source Spawner | `ars_additions:source_spawner` | Reads `MobJarTile` entities within Manhattan radius `10`, spawns them (respecting `#ars_additions:source_spawner_denylist`: `#ars_nouveau:jar_release_blacklist`, `#c:bosses`) consuming Source within range `5` (`200` base + `1000` persistent + `50 × maxHealth` + `10000` if `#c:bosses`). Redstone disables; comparator outputs spawn delay (`0–15`). Apparatus (`0` Source): `drygmy_charm` + `summon_focus`, `conjuration_essence`. |
| Warp Nexus | `ars_additions:warp_nexus` | Two-block tall interdimensional teleporter storing 9 Warp Scrolls (Sneak+Right-click to open menu, Right-click to warp). Natural towers use `requires_source = false` (`0` Source); moved blocks cost `1,000` Source/teleport. Found in `arcane_library` and `nexus_tower`; blacklisted from Carry On, AE2 spatial, Mekanism cardboard box, and gravity/relocation tags. |
| Magebloom Carpet | `ars_additions:magebloom_carpet` | Decorative carpet crafted from Magebloom; reagent for `magic_carpet`. |
| Archwood Chain | `ars_additions:archwood_chain` | Decorative chain (`crafting/chains/archwood_chain`). |
| Golden Chain | `ars_additions:golden_chain` | Decorative chain (`crafting/chains/golden_chain`). |
| Sourcestone Chain | `ars_additions:sourcestone_chain` | Decorative chain; reversible/stonecuttable and polishable via Create Dragons Plus. |
| Polished Sourcestone Chain | `ars_additions:polished_sourcestone_chain` | Polished variant (`crafting/chains/reversed_polished_sourcestone_chain`, sandpaper polishing). |
| Archwood Lantern | `ars_additions:archwood_lantern` | Decorative lantern (`crafting/lanterns/archwood_lantern`). |
| Archwood Magelight Lantern | `ars_additions:archwood_magelight_lantern` | Magelight lantern (`crafting/lanterns/archwood_magelight_lantern`). |
| Golden Lantern | `ars_additions:golden_lantern` | Decorative lantern (`crafting/lanterns/golden_lantern`). |
| Golden Magelight Lantern | `ars_additions:golden_magelight_lantern` | Magelight lantern (`crafting/lanterns/golden_magelight_lantern`). |
| Magelight Lantern | `ars_additions:magelight_lantern` | Magelight lantern (`crafting/lanterns/magelight_lantern`). |
| Soul Magelight Lantern | `ars_additions:soul_magelight_lantern` | Soul magelight lantern (`crafting/lanterns/soul_magelight_lantern`). |
| Sourcestone Lantern | `ars_additions:sourcestone_lantern` | Decorative lantern; reversible and polishable via Create Dragons Plus (incl. Amendments wall lantern compat). |
| Sourcestone Magelight Lantern | `ars_additions:sourcestone_magelight_lantern` | Magelight lantern; reversible and polishable via Create Dragons Plus. |
| Polished Sourcestone Lantern | `ars_additions:polished_sourcestone_lantern` | Polished variant; reversible and polishable. |
| Polished Sourcestone Magelight Lantern | `ars_additions:polished_sourcestone_magelight_lantern` | Polished variant; reversible and polishable. |
| Cracked Sourcestone | `ars_additions:cracked_sourcestone` | Decorative block (`#ars_nouveau:an_decorative`); stonecuttable, revertible, polishable. |
| Cracked Sourcestone: Large Bricks | `ars_additions:cracked_sourcestone_large_bricks` | Decorative block (`#ars_nouveau:an_decorative`); stonecuttable, revertible, polishable. |
| Cracked Sourcestone: Small Bricks | `ars_additions:cracked_sourcestone_small_bricks` | Decorative block (`#ars_nouveau:an_decorative`); stonecuttable, revertible, polishable. |
| Cracked Sourcestone Wall | `ars_additions:cracked_sourcestone_wall` | Decorative wall; stonecuttable and polishable. |
| Cracked Polished Sourcestone | `ars_additions:cracked_polished_sourcestone` | Polished cracked block (`#ars_nouveau:an_decorative`); stonecuttable, revertible, sandpaper polishing. |
| Cracked Polished Sourcestone: Large Bricks | `ars_additions:cracked_polished_sourcestone_large_bricks` | Polished cracked bricks (`#ars_nouveau:an_decorative`); stonecuttable, revertible, sandpaper polishing. |
| Cracked Polished Sourcestone: Small Bricks | `ars_additions:cracked_polished_sourcestone_small_bricks` | Polished cracked small bricks (`#ars_nouveau:an_decorative`); stonecuttable, revertible, sandpaper polishing. |
| Cracked Polished Sourcestone Wall | `ars_additions:cracked_polished_sourcestone_wall` | Polished cracked wall; stonecuttable, sandpaper polishing. |
| Sourcestone Button | `ars_additions:sourcestone_button` | Stone button; stonecuttable and polishable. |
| Sourcestone Door | `ars_additions:sourcestone_door` | Stone door; stonecuttable and polishable. |
| Sourcestone Trapdoor | `ars_additions:sourcestone_trapdoor` | Stone trapdoor; stonecuttable and polishable. |
| Sourcestone Wall | `ars_additions:sourcestone_wall` | Stone wall; stonecuttable and polishable. |
| Polished Sourcestone Button | `ars_additions:polished_sourcestone_button` | Polished stone button; stonecuttable, sandpaper polishing. |
| Polished Sourcestone Door | `ars_additions:polished_sourcestone_door` | Polished stone door; stonecuttable, sandpaper polishing. |
| Polished Sourcestone Trapdoor | `ars_additions:polished_sourcestone_trapdoor` | Polished stone trapdoor; stonecuttable, sandpaper polishing. |
| Polished Sourcestone Wall | `ars_additions:polished_sourcestone_wall` | Polished stone wall; stonecuttable, sandpaper polishing. |

## Integrations

- **[Ars Nouveau](ars-nouveau.md):** Required dependency; adds glyphs, rituals, threads, Imbuement recipes, Wixie stacking/automation, Alteration Table Spellweave support, and `#ars_nouveau:an_decorative` / ritual blacklist tags.
- **[Curios](curios.md):** Required dependency; adds `3` `charm` slots, registers all 12 charms in `#curios:charm`, and registers `warp_index` / `stabilized_warp_index` in `#curios:belt`.
- **[Create: Dragons Plus](create-dragons-plus.md):** Runtime recipe data adds `create:sandpaper_polishing` recipes converting `ars_additions` sourcestone blocks, walls, buttons, doors, trapdoors, chains, and lanterns into their polished variants (including `amendments/ars_additions/wall_sourcestone_lantern`).
- **[Amendments](amendments.md):** Adds wall-lantern variant compatibility for `ars_additions:sourcestone_lantern` (seen in Create Dragons Plus sandpaper-polishing outputs).
- **Structurify:** `pack/config/structurify.json` doubles spacing and separation (`2.0×`) for all three `ars_additions` structure sets.
- **Carry On / AE2 / Mekanism / Construction Stick:** `data/carryon/tags/block/block_blacklist.json` (plus runtime tags `#ae2:blacklisted/spatial`, `#c:relocation_not_supported`, `#constructionstick:non_replaceable`, `#mekanism:cardboard_blacklist`) blocks moving `ars_additions:warp_nexus`.
- **Ars Elemental:** Runtime structure biomes for `ars_additions:arcane_library` include `ars_elemental:{blazing_forest,cascading_forest,flashing_forest,flourishing_forest,vexing_caves}`.
- **Mod reference note:** No direct patch in [Leylines Patches](leylines-patches.md) targets `ars_additions` (it only wraps `ars_nouveau`'s `SourceUtil`).

## Needs a runtime test

- Confirm whether `ars_additions:magic_carpet` and `ars_additions:warp_nexus` render with frozen/default poses due to the `*_animations.json` filename mismatch.
- Verify `ars_additions:source_spawner` Source cost deduction against a custom `SourceSpawnerRecipe` if any pack datapack adds one (due to the `this.recipes.put(type, recipe)` line in decompiled source).
- Confirm `ars_additions:arcane_library` and `ars_additions:nexus_tower` placement rates under Structurify's `2.0×` modifier (`100/50` and `160/40`).
- Verify `ars_additions:nexus_warp_scroll` extraction binds cleanly to `blockPos.north(2)` inside newly generated Nexus Towers.

## Evidence

- `pack/mods/ars-additions.pw.toml` — `ars_additions-1.21.1-21.4.0.jar`, `sha1:91f3a22f31e3b2d7e2d01b469ccdee0301b59ea3`, CurseForge project `974408` / file `10258461`, `side = "both"`.
- Jar archive `.cache/mod-files/91f3a22f31e3b2d7e2d01b469ccdee0301b59ea3` — `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `ars_additions.mixins.json`, `assets/ars_additions/animations/*.json`, `data/ars_additions/{curios,enchantment,loot_modifiers,loot_table,painting_variant,recipe,structure,tags,worldgen}/`, `data/{ars_nouveau,carryon,curios,minecraft,neoforge}/`.
- Decompiled source `.cache/mod-reference/src/ars-additions/main/` — `AddonItemRegistry`, `ArsNouveauRegistry`, `CharmRegistry`, `Charm`, `CodexEntry`, `CodexEntryAncient`, `CodexEntryLost`, `MemoryCrystal`, `ImbuedSpellParchment`, `NexusWarpScroll`, `ExplorationWarpScroll`, `HandyHaversack`, `XPJar`, `AdvancedDominionWand`, `WarpIndex`, `StabilizedWarpIndex`, `MagicCarpetEntity`, `SourceSpawner`, `SourceSpawnerTile`, `EnderSourceJar`, `EnderSourceJarTile`, `WarpNexus`, `WarpNexusTile`, `EnchantingWixieCauldron`, `RitualChunkLoading`, `RitualLocateStructure`, `EffectMark`, `MethodRecall`, `MethodRetaliate`, `EntityMarkData`, `LocationMarkData`, `ReachPerk`, `NexusTowerStructure`, `ArcaneLibraryStructure`, `ImbueSpellScrollRecipe`, `CharmChargingRecipe`, `BulkScribingRecipe`, and mixins under `mixin/`.
- Runtime & pack configs — `.cache/mod-reference/server-config/ars_additions-{common,server}.toml`, `.cache/mod-reference/server-config/ars_additions/{charms,glyph_mark,glyph_recall,glyph_retaliate}.toml`, `.cache/mod-reference/server-config/cristellib/ars_additions/structure_{toggle,placement}_config.json5`, Prism `config/ars_additions-common.toml`, `pack/config/structurify.json`, `docs/mods/known-client-asset-issues.md:57,67`.
- Runtime data — `docs/mods/reference/data/ars-additions.tsv` (75 rows / 74 unique IDs) and `python3 scripts/mod_reference.py show` for `ritual_chunk_loading`, `arcane_library`, `ancient_codex_entry`, `lost_codex_entry`, `enchanting_wixie_cauldron`, `imbued_spell_parchment`, `memory_crystal`, `nexus_warp_scroll`, `codex_entry`, `exploration_warp_scroll`, and `warp_nexus`.
