+++
path = "mods/ars-arcane-matrix.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "config", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Ars Arcane Matrix

Ars Nouveau add-on (`ars_arcane_matrix` 0.5.8, by `xuemo3rd`, MIT) that adds Source multiblock generators and mineral processors, Wixie autocrafting networks, Starbuncle logistics, component-preserving fluid storage, two glyphs, two rituals, creature enhancements, and an optional skyblock world preset. It requires Ars Nouveau (`>=5.13.4`) and NeoForge (`>=21.1.205`).

## Dimensions, biomes and structures

No new dimensions, biomes, or worldgen structures are added. The jar registers one world preset and two void noise settings:

- `ars_arcane_matrix:skyblock` (`world_preset/skyblock.json`, tagged into `minecraft:worldgen/world_preset/normal.json`) using `ars_arcane_matrix:skyblock_overworld` and `ars_arcane_matrix:skyblock_nether` noise settings, handled by `MatrixSkyblock`, `SkyblockTerrainMixin`, and `SkyblockGeneratedEntitiesMixin`.
- Global loot modifier `ars_arcane_matrix:ruined_portal_archwood_sapling` adds Ars Nouveau archwood saplings to `minecraft:chests/ruined_portal` (1 roll).

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Enchanter's Pocket Watch | `ars_arcane_matrix:enchanters_pocket_watch` | `#curios:charm` curio (`stacksTo(1)`). Scribe a spell without a cast method at a Scribe's Table; `MethodSelf` is prepended automatically. Right-click to open config GUI (interval 5–3,600 s, default 31 s, pause toggle). Casts periodically while equipped in a curio slot using normal mana; pauses on spell exception. **No survival recipe/loot/trade exists in jar or runtime data.** |
| Matrix Construction Wand | `ars_arcane_matrix:matrix_construction_wand` | Shaped craft. Auto-places/previews multiblock frames for Matrix Core, Arcane Mine, Processor, Smelter, Crusher, Super Source Jar Core, and Dimension Anchor using `MultiblockClearance` and inventory access. |
| Device Tier Debug Tool | `ars_arcane_matrix:device_tier_debug_tool` | Creative-only utility (`instabuild` required; no survival recipe). Right-click raises, sneak-right-click lowers tier on Arcane Order Pedestal (0–3), Wixie Pattern Provider (0–3), Automatic Stock Requester (0–3), and Starbuncle Logistics Hub (0–4). |
| Hub Filter Scroll | `ars_arcane_matrix:hub_filter_scroll` | Internal `ItemScroll` created by `StarbuncleLogisticsHubBlockEntity.createFilterScroll()` with `Allow` and `Mode` (`EXACT`, `ITEM`, `TAG`, `MOD`) custom data; no crafting recipe. Dynamic `getName()` shows `Allowlist Mode` or `Denylist Mode`. |

## Abilities and progression

| Name | ID | Notes |
| --- | --- | --- |
| Glyph of Acceleration | `ars_arcane_matrix:glyph_acceleration` | Tier 3 Manipulation spell effect (`cost = 4000`, `glyph_acceleration.toml`). Accelerates random-ticking blocks or block entities with a ticker for 600 ticks (30 s) at 2× speed; each `glyph_amplify` (max 8) doubles rate up to 512×. Duration augments unsupported; recasting refreshes. Sends HUD updates (`AccelerationStatusPayload`) within 8 blocks. Default blacklist: `ars_arcane_matrix:matrix_core`. |
| Glyph of Capture | `ars_arcane_matrix:glyph_capture` | Tier 3 Conjuration/Manipulation spell effect (`cost = 250`, `glyph_capture.toml`). Captures touched non-boss mobs into an empty `ars_nouveau:mob_jar` in caster's inventory, respecting `RitualMobCapture.canJar` and detaching leashes/raids/villager POIs. `glyph_amplify` switches to boss-only mode matching `#ars_arcane_matrix:capture_bosses` (`wither`, `ender_dragon`, `wilden_boss`, `#c:bosses`). |
| Tablet of Deep Excavation | `ars_arcane_matrix:chunk_excavation` | Shapeless craft (`ritual_burrowing` + `sourcebound_copper_alloy` + `source_gem_block`). Ritual excavates one full chunk layer below the brazier every 20 ticks for 1,000 Source/layer into adjacent containers (`3×3×3`). Optional augments: Diamond (diamond-tier pickaxe), Sponge (fluid removal), Emerald (Silk Touch). Preserves block entities and unbreakable blocks. TSV name double-prefixes to `Tablet of Tablet of Deep Excavation`. |
| Tablet of Forgotten Call | `ars_arcane_matrix:rare_creature_summoning` | Shapeless craft (`purple_archwood_log` + `manipulation_essence`). One-shot ritual costing 1,000 Source; summons a Breeze by default, or selects Zombie Villager (`rotten_flesh`), Guardian (`prismarine_shard`), Warden (`reinforced_deepslate`), Elder Guardian (`nautilus_shell`), Piglin Brute (`gilded_blackstone`), or Shulker (`purpur_block`). Lang key value is `Forgotten Call`. |

Additional progression and data-driven systems (no standalone item IDs):

- **Creature enhancements**:
  - **Drygmy** (`DrygmyTileEnhancementMixin`, enabled): an adjacent Arcane Pedestal holding a weapon applies Sharpness acceleration (up to V) and Looting/weapon drops via `ANFakePlayer`, and refreshes `needsMana` within 7 blocks. Also removes `minecraft:iron_golem` from `ars_nouveau:drygmy_blacklist`.
  - **Whirlisprig** (`WhirlisprigEnhancements` + `WhirlisprigTileMixin`): scans containers within 3 blocks; `ars_nouveau:earth_essence` enables **Normal** mode (all archwood blocks, 4× roll multiplier) and `ancient_grove_catalyst` enables **Advanced** mode (archwood logs only, 8× roll multiplier).
  - **Amethyst Golem** (`AmethystGolemEnhancements` + `HarvestClusterGoal*` / `GrowClusterGoal` / `GoBackHomeGoal` mixins): supports tool-pedestal Fortune and Efficiency acceleration (skips returning home in tool mode).
  - **Alakarkinos expeditions** (`AlakarkinosExpeditions`, enabled): 12 data-driven expedition routes (`ancient_city`, `bastion`, `buried_treasure`, `desert_pyramid`, `end`, `jungle_temple`, `nether`, `ominous_trial`, `overworld_ruins`, `stronghold`, `trial_chambers`, `village`) consuming 1,728 blocks and 10,000 Source with a Brush on a pedestal to roll chest loot tables (blacklisting `enigmaticlegacyplus:enigmatic_eye`).
  - **Cow Mob Jar milk** (`MobJarMilkOutputMixin` + `cow_milk_imbuement.json`): outputs up to 1,000 mB/s milk downward without Source, or imbues a bucket with 20 Source.
  - **Harvest ritual ancient crops** (`RitualHarvestAncientCropMixin`): lets Ars Nouveau's `RitualHarvest` harvest `torchflower_crop` and `pitcher_crop` within radius 4 every 200 ticks.
  - **Potion Melder / Wixie potion speedups**: `PotionMelderTileMixin` reduces mix ticks 160→40 and glow ticks 120→20; `CompleteCraftingGoalMixin` reduces potion finish delay 40→5 ticks; `WixieCauldronTileMixin` adjusts potion-jar handling in `rotateCraft`.
- **Conditional and utility recipes**:
  - `ars_arcane_matrix:unbreakable_apparatus` (`unbreakable_item.json`): **disabled** (`enableUnbreakableRefinement = false`).
  - `enchanted_golden_apple.json`: **disabled** (`enableEnchantedGoldenApple = false`).
  - `budding_amethyst.json`: **enabled** (`enableBuddingAmethyst = true`, 10,000 Source apparatus).
  - Five creature token stonecutting recipes (`enableCreatureTokens = true`): `enchanted_crystal` → Starbuncle / Whirlisprig shards; `casting_crystal` → Drygmy / Wixie shards; `enriched_mineral_crystal` → Alakarkinos token.
  - Six `skyblock_*` recipes (crushing/imbuing): **disabled** (`enableSkyblock = false`).
  - Other recipes: `trial_key`, `ominous_trial_key`, `netherite_ingot_from_{casting,enriched}_crystal`, `lapis_block_imbuement`, `raw_{copper,iron,gold}_block_{smelting,blasting}`, `{basalt,blackstone,netherrack}_from_essence`, `{torchflower_seed,pitcher_pod}_restoration`, `luck_of_the_sea_{1,2,3}`, and `lure_{1,2,3}` enchantment apparatus recipes.

## Resources, machines and logistics

### Multiblocks, Source, fluids and utility machines

| Name | ID | Notes |
| --- | --- | --- |
| Arcane Matrix Core | `ars_arcane_matrix:matrix_core` | Enchanting Apparatus (50,000 Source; all 5 Sourcelinks + 3 processing crystals). Conduit-like 3-axis 5×5 `#ars_arcane_matrix:matrix_frame_blocks` frame (16–42 blocks; ≥1 full ring required). Stores 10,000,000 Source, outputs up to 100,000 Source/s within ≥16 blocks. Base 1,000 Source/s + 250/s per extra frame (capped at 100,000 before amplifiers); up to 6 axial Arcane Amplifiers add +25% each (+150% max). |
| Arcane Mine Core | `ars_arcane_matrix:arcane_mine_core` | Enchanting Apparatus (10,000 Source; `arcane_core` + 8 vanilla ore storage blocks). Inverted-beacon layers (`3/5/7/9` above core). Pulls Source in 5 blocks (32 blocks at 4 layers) and material points from up to 4 linked containers (`allowCrossDimension = true`). Produces `#c:ores/*` from 13 JSON rules plus `autoDiscoverOres = true` (`requireModdedOreWhitelist = false`). Layer cooldowns: 400/300/200/100 ticks. Up to 4 center Amplifiers add +1 ore and +50% cost each (5× output at 3× cost). Rolls 1% Arcane Amplifier per 128 material points at 4 layers (pity 12,800). |
| Arcane Amplifier | `ars_arcane_matrix:arcane_amplifier` | No crafting recipe; rare byproduct of a 4-layer Arcane Mine (1% per 128 material points, pity at 12,800). Used on Matrix Core (up to 6 axial vertices, +25% Source/s each), Arcane Mine (up to 4 layer centers, +1 ore / +50% cost), `fluid_speed_upgrade`, or recycled in Imbuement Chamber / Arcane Imbuement Core into 4 Source Gem Blocks (16 Gems) for 2,000 Source. |
| Arcane Structural Frame | `ars_arcane_matrix:arcane_structural_frame` | Shaped craft (×4). Frame block tagged into Matrix, Arcane Mine, Processor, Smelter, and Crusher frame tags; also used in `advanced_storage_lectern`, `grid_expansion_warehouse`, `storage_grid_directory`, and `super_source_jar_core`. |
| Arcane Processor Core | `ars_arcane_matrix:arcane_processor_core` | Enchanting Apparatus (5,000 Source; `arcane_core` + 2 `sourcestone` + `diamond_pickaxe` + `#ars_nouveau:magic_food`). Processes `#c:ores` in batches up to 20 per 100-tick cycle using food fuel and an optional tool pedestal. In `#ars_nouveau:magic_food` mode, rolls a 12.5% `enchanted_crystal` chance every 5 ores (guaranteed on roll 8 / ≤40 ores). |
| Arcane Smelter Core | `ars_arcane_matrix:arcane_smelter_core` | Enchanting Apparatus (7,500 Source; includes 2 `enchanted_crystal`, `blast_furnace`, `enchanted_archwood_charcoal`). Bulk-smelts `#c:ores`, `#c:raw_materials`, and `#c:dusts` in batches up to 64 per 100-tick cycle (200 fuel units/item). When fueled with `enchanted_archwood_charcoal` (or its block), rolls a 12.5% `casting_crystal` chance every 16 items (pity 8 / ≤128 items). |
| Arcane Crusher Core | `ars_arcane_matrix:arcane_crusher_core` | Enchanting Apparatus (10,000 Source; includes 4 ore storage blocks + `casting_crystal`). Uses dynamic `CrusherRecipeResolver` on `#c:raw_materials/*` (2 base / 3 Air Essence dust), `#c:ores/*` (1 base / 2 Air Essence dust), and `minecraft:ancient_debris` (2 / 3 `ancient_debris_dust`) in batches up to 64 per 100-tick cycle. Water Essence mode rolls a 12.5% `enriched_mineral_crystal` chance every 16 items (pity 8). Unsupported raw materials pass through unchanged. |
| Arcane Imbuement Core | `ars_arcane_matrix:arcane_imbuement_core` | Enchanting Apparatus (25,000 Source). Standalone bulk converter (does not need an Imbuement Chamber) pulling Source within 5 blocks. Processes up to 4 inputs per 100-tick cycle: Lapis Lazuli / Amethyst Shard (500 Source → 1 Source Gem), Lapis Block (4,500 → 9), Amethyst Block (2,000 → 4), Arcane Amplifier (2,000 → 16). Empty-hand toggles loose vs compact (Source Gem Block) output. |
| Advanced Imbuement Chamber | `ars_arcane_matrix:advanced_imbuement_chamber` | Enchanting Apparatus (25,000 Source; includes `enchanted_crystal` and `casting_crystal`). Reuses Ars Nouveau's `ImbuementTile` via `BlockEntityTypeMixin` and removes recipe backoff via `ImbuementTileMixin` (custom texture via `GenericModelMixin`). |
| Arcane Hunting Grounds | `ars_arcane_matrix:drygmy_arena` | Enchanting Apparatus (10,000 Source; `netherite_block` + `nether_star`, `wilden_tribute`, `dragon_breath`, `drygmy_charm`, `casting_crystal`, `enriched_mineral_crystal`). Reads a `mob_jar` directly above and consumes catalysts from nearby inventory (`conjuration_essence` = 10 pts, `condensed_summoning_catalyst` = 100 pts) without spawning entities or consuming Source. 3 rules: Wither (1,500 pts → Nether Star), Wilden Chimera (2,000 pts → Wilden Tribute), Ender Dragon (3,000 pts → Dragon Egg). 6,000-tick (5 min) cycle; paying 100% with Condensed Summoning Cores gives 4× speed and 4× output. |
| Source Stone Generator | `ars_arcane_matrix:source_stone_generator` | Shaped craft. Produces 64 Cobblestone by default (200 progress; 20 passive progress/s without Source, or fixed 5 s batch with Source in `3×3×3`). Non-empty Arcane Pedestals in `3×3×3` select 15 data-driven stone/soil/sand/sculk recipes without consuming samples. Pushes into inventory below; redstone pauses. |
| Source Stone Furnace | `ars_arcane_matrix:source_stone_furnace` | Shaped craft (8 `sourcestone`). Source-powered furnace: 100 ticks/operation, 20 Source/item, 200 Source buffer, pulls Source within 5 blocks. |
| Arcane Reaction Vessel | `ars_arcane_matrix:arcane_reaction_vessel` | Shaped craft (`smooth_sourcestone`, `cauldron`, `source_gem`, `source_jar`, `hopper`). 16,000 mB fluid tank, 5-block Source pull; runs 40 data-driven `arcane_reaction` recipes (including renewable skyblock/pod/nylium/charcoal block/damaged elytra/reinforced deepslate/bucket-fill recipes; `flashpine_pod` gated on `ars_elemental`). |
| Arcane Source Jar | `ars_arcane_matrix:arcane_source_jar` | Enchanting Apparatus (5,000 Source). Stores 1,000,000 Source; pulls up to 50,000 Source/s total (10,000/provider) within 12 blocks. |
| Matrix Source Reservoir Core | `ars_arcane_matrix:super_source_jar_core` | Shaped craft (`matrix_core` + 2 `arcane_source_jar` + `arcane_structural_frame` + `enriched_mineral_crystal`). Stores 100,000,000 Source, transfer rate 1,000,000, pulls within 24 blocks (20,000/provider). |
| Integrated Source Relay | `ars_arcane_matrix:integrated_source_relay` | Shaped craft (2 recipes: standard and enriched). Unlimited-rate (`Integer.MAX_VALUE`) `ISourceTile` relay integrating with `SourceNetworkLinking` / `SourceNetworkSavedData`. |
| Dimensional Anchor | `ars_arcane_matrix:dimension_anchor` | Shaped craft (2 recipes: diamond/source-gem/lodestone, or mineral-processing crystals + lodestone). Chunk-loads self (or expanded radius 1) for 100 Source/s pulled within 8 blocks. |
| Arcane Vacuum Hopper | `ars_arcane_matrix:arcane_vacuum_hopper` | Enchanting Apparatus (5,000 Source). 18 drop slots, 9 filter slots, 10,000,000 XP buffer (auto-converts to `experience_gem` / `greater_experience_gem`). Selectable range modes: 4 (5 t), 8 (10 t), 12 (20 t), or full chunk (40 t). |
| Arcane Fluid Controller | `ars_arcane_matrix:arcane_fluid_reservoir` | Shaped craft. Multi-tank fluid collector/router (base 1 tank, up to 3 via 2 `arcane_fluid_tank` module slots; 4 upgrade slots). Base 64,000 mB per tank, 8-block world collection radius (max 32), 20-tick interval (min 5), 1,000 mB/op. Preserves fluid data components (e.g. potions). Supports Range (world fluid/infinite water) and bound-target modes. |
| Arcane Fluid Reservoir | `ars_arcane_matrix:arcane_fluid_tank` | Shaped craft (+ shapeless clearing recipe). 64,000 mB standalone tank preserving fluid components; also inserted empty into `arcane_fluid_reservoir` module slots to unlock tanks 2 and 3. |
| Arcane Reservoir Capacity Upgrade | `ars_arcane_matrix:fluid_capacity_upgrade` | Shaped craft. Each upgrade adds +64,000 mB capacity per tank in `arcane_fluid_reservoir` (`64000 * (1 + count)`). |
| Arcane Reservoir Range Upgrade | `ars_arcane_matrix:fluid_range_upgrade` | Shaped craft. Each upgrade adds +8 world-collection radius (capped at 32) and +1 wireless range tier (max +3) in `arcane_fluid_reservoir`. |
| Arcane Reservoir Speed Upgrade | `ars_arcane_matrix:fluid_speed_upgrade` | Shaped craft (uses `arcane_amplifier`). Reduces tick interval by 5 (20 → min 5) and adds +1,000 mB/op (`1000 * (1 + count)`) in `arcane_fluid_reservoir`. |

### Storage, Wixie autocrafting and logistics

| Name | ID | Notes |
| --- | --- | --- |
| Storage Grid Directory | `ars_arcane_matrix:storage_grid_directory` | Shaped craft (`repository_controller` + `arcane_structural_frame` + `enriched_mineral_crystal`). Bulk item storage connectable to a Storage Lectern via Bookwyrm. Base 16 types / 4,096 items; up to 4 expansion upgrade slots (+64 types / +262,144 items each, max 272 types / 1,052,672 items). Preserves contents when broken. |
| Grid Expansion Repository | `ars_arcane_matrix:grid_expansion_warehouse` | Shaped craft (`repository` + `arcane_structural_frame` + `enriched_mineral_crystal`). Upgrade for `storage_grid_directory` (+64 types, +262,144 items); also used to upgrade `starbuncle_logistics_hub` to tier 4. |
| Advanced Storage Lectern | `ars_arcane_matrix:advanced_storage_lectern` | Shaped craft (`storage_lectern` + `wixie_order_terminal` + `arcane_structural_frame` + `source_gem_block` + diamond). Extends Ars Nouveau's `CraftingLecternTile` (via `CraftingLecternTileTypeMixin`) with connected fluid-reservoir visibility and remote access within `ServerConfig.LECTERN_LINK_RANGE`. |
| Wixie Order Terminal | `ars_arcane_matrix:wixie_order_terminal` | Shaped craft. Autocrafting coordinator across a 16-block radius (27-slot buffer, max recursion depth 24). Also used in `advanced_storage_lectern`. |
| Wixie Pattern Provider | `ars_arcane_matrix:wixie_pattern_provider` | Shaped craft; upgrades tiers 1–3 via `arcane_machine_upgrade`. Holds `crafting_guide` patterns for workstations within 8×8×8 radius (50 Source/craft, 1-tick network dispatch). Capacity by tier 0–3: 27 / 81 / 243 / 729 slots. |
| Wixie Order Pedestal | `ars_arcane_matrix:arcane_order_pedestal` | Shaped craft; upgrades tiers 1–3 via `arcane_machine_upgrade`. Auto-dispatches queued orders. Dispatch interval by tier 0–3: 40 / 20 / 10 / 5 ticks; max parallel jobs: 1 / 2 / 4 / unlimited (`Integer.MAX_VALUE`). |
| Wixie Automatic Stock Request Display | `ars_arcane_matrix:automatic_stock_requester` | Enchanting Apparatus (5,000 Source); upgrades tiers 1–3 via `arcane_machine_upgrade`. Keeps stocked targets ordered (check every 20 ticks, 100-tick settle). Amount limit by tier 0–3: 64 / 256 / 1,024 / 9,999. |
| Starbuncle Logistics Hub | `ars_arcane_matrix:starbuncle_logistics_hub` | Enchanting Apparatus (5,000 Source); upgrades tiers 1–4 via `arcane_machine_upgrade` (tier 4 consumes `grid_expansion_warehouse`). Manages Starbuncle transport in a 32-block radius (20-tick scan, 600-tick reload recovery, 1,200-tick auto-recall, up to 512 bulk ops). Throughput by tier 0–4: 256 / 1,024 / 4,096 / 16,384 / 32,768 items. Uses internal `hub_filter_scroll` profiles. |
| Wixie Crafting Guide | `ars_arcane_matrix:crafting_guide` | Shapeless craft (2 recipes + clear recipe). Encodes crafting, cooking, enchanting apparatus, imbuement, stonecutting, and arcane reaction recipes (with JEI transfer handlers) for `wixie_pattern_provider`. |
| Enchanted Machine Upgrade Component | `ars_arcane_matrix:enchanted_machine_upgrade_component` | Enchanting Apparatus (5,000 Source; gold block + `enchanted_crystal` + `sourcebound_copper_alloy`). Tier-1 upgrade component in the mod's machine-upgrade chain. |
| Casting Machine Upgrade Component | `ars_arcane_matrix:casting_machine_upgrade_component` | Enchanting Apparatus (10,000 Source; diamond block + `casting_crystal` + `sourcebound_copper_alloy`). Tier-2 upgrade component in the mod's machine-upgrade chain. |
| Enriched Machine Upgrade Component | `ars_arcane_matrix:enriched_machine_upgrade_component` | Enchanting Apparatus (20,000 Source; netherite block + `enriched_mineral_crystal` + `sourcebound_copper_alloy`). Tier-3 upgrade component in the mod's machine-upgrade chain. |

### Crystals, alloys, dusts, fuel and catalysts

| Name | ID | Notes |
| --- | --- | --- |
| Enchanted Crystal | `ars_arcane_matrix:enchanted_crystal` | No standard recipe; exclusive byproduct of `arcane_processor_core` in `#ars_nouveau:magic_food` mode (12.5% per 5 ores, pity 8). Gates Smelter Core, Advanced Imbuement Chamber, `ancient_grove_catalyst`, `enchanted_archwood_charcoal`, advanced alloy, tier-1 upgrades, and Starbuncle/Whirlisprig token stonecutting. |
| Casting Crystal | `ars_arcane_matrix:casting_crystal` | No standard recipe; exclusive byproduct of `arcane_smelter_core` fueled by `enchanted_archwood_charcoal` (12.5% per 16 items, pity 8). Gates Crusher Core, Matrix Core, Hunting Grounds, Advanced Imbuement Chamber, `condensed_summoning_catalyst`, Reinforced Deepslate reaction, Trial Keys, Netherite Ingot shortcut, tier-2 upgrades, and Drygmy/Wixie token stonecutting. |
| Enriched Mineral Crystal | `ars_arcane_matrix:enriched_mineral_crystal` | No standard recipe; exclusive byproduct of `arcane_crusher_core` in Water Essence mode (12.5% per 16 items, pity 8). Gates Matrix Core, Hunting Grounds, Super Source Jar Core, Storage Grid Directory, Grid Expansion Repository, Arcane Fluid Tank, `condensed_summoning_catalyst`, Netherite Ingot shortcut, Trial Keys, tier-3/4 upgrades, and Alakarkinos token stonecutting. |
| Sourcebound Copper Alloy | `ars_arcane_matrix:sourcebound_copper_alloy` | Tagged `#c:ingots/sourcebound_copper_alloy`. Shapeless craft: 3 Copper + 1 Gold + 1 Source Gem → 2 (or +1 `enchanted_crystal` → 8); also smelted from `sourcebound_copper_alloy_dust`. Used in 21 recipes (tiers, upgrades, tablets, vacuum hopper, unbreakable refinement). |
| Sourcebound Copper Alloy Dust | `ars_arcane_matrix:sourcebound_copper_alloy_dust` | Tagged `#c:dusts/sourcebound_copper_alloy` and `#supplementaries:hourglass_dusts`. Smelts into `sourcebound_copper_alloy` and accepted by `irons_spellbooks:filling/arcane_essence`. **No recipe, loot table, or crusher rule creates it.** |
| Copper Dust | `ars_arcane_matrix:copper_dust` | Tagged `#c:dusts/copper`, `#almostunified:hide`, `#supplementaries:hourglass_dusts`. Produced dynamically by `arcane_crusher_core` (`CrusherRecipeResolver`, preferring `ars_arcane_matrix` dusts). Smelts to Copper Ingot; usable in 44 pack recipes. |
| Iron Dust | `ars_arcane_matrix:iron_dust` | Tagged `#c:dusts/iron`, `#almostunified:hide`, `#supplementaries:hourglass_dusts`, `#theoreticalsciences:ferromagnetic`. Produced dynamically by `arcane_crusher_core`. Smelts to Iron Ingot; usable in 56 pack recipes. |
| Gold Dust | `ars_arcane_matrix:gold_dust` | Tagged `#c:dusts/gold`, `#almostunified:hide`, `#supplementaries:hourglass_dusts`. Produced dynamically by `arcane_crusher_core`. Smelts to Gold Ingot; usable in 36 pack recipes. |
| Ancient Debris Dust | `ars_arcane_matrix:ancient_debris_dust` | Tagged `#c:dusts/netherite_scrap`, `#supplementaries:hourglass_dusts`. Produced exclusively by `arcane_crusher_core` (`special/ancient_debris`: 2 base / 3 Air Essence per Ancient Debris). Smelts/blasts to Netherite Scrap (`celestech` + self) and feeds `irons_spellbooks:filling/arcane_essence`. |
| Enchanted Archwood Charcoal | `ars_arcane_matrix:enchanted_archwood_charcoal` | Shaped craft (8 `#c:logs/archwood` + `enchanted_crystal`). Burn time 25,600 ticks (128 items). Enables `casting_crystal` generation in `arcane_smelter_core`; used to craft `arcane_smelter_core` and `arcane_crusher_core`. |
| Enchanted Archwood Charcoal Block | `ars_arcane_matrix:enchanted_archwood_charcoal_block` | Crafted in `arcane_reaction_vessel` (`enchanted_archwood_charcoal_block.json`: 4 charcoal + 4 `fire_essence` + 1,000 mB lava + 2,000 Source). Burn time 256,000 ticks (1,280 items). |
| Ancient Grove Catalyst | `ars_arcane_matrix:ancient_grove_catalyst` | Shapeless craft (`earth_essence` + `torchflower` + `pitcher_plant` + `enchanted_crystal` → 8). Consumed by Whirlisprigs (`WhirlisprigEnhancements`, 3-block container scan) for **Advanced** mode: filters production to `archwood` logs with 8× drop-roll multiplier (`(native + 3) * 8 - 3`). |
| Condensed Summoning Core | `ars_arcane_matrix:condensed_summoning_catalyst` | Shapeless craft (`conjuration_essence` + 4 `greater_experience_gem` + `casting_crystal` + `enriched_mineral_crystal`). Worth 100 catalyst points in `drygmy_arena` (paying full cost grants 4× speed and 4× output); also used to craft `minecraft:ominous_trial_key`. |
| Formless Essence | `ars_arcane_matrix:formless_essence` | Imbuement (`amethyst_cluster` + all 7 Ars Essences + `wilden_tribute` on unconsumed pedestals, 2,000 Source → 4). Shapelessly duplicates any Ars Nouveau Essence (plus `sauce:anima_essence` when `ars_elemental` is loaded) into 2 copies. |

## In this pack

No pack overrides, KubeJS scripts, or custom datapacks under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` target `ars_arcane_matrix`; it ships at upstream defaults.

- **Common config** (`ars_arcane_matrix-common.toml`): `enableSkyblock = false`, `recipes.enableUnbreakableRefinement = false`, `recipes.enableEnchantedGoldenApple = false`, `recipes.enableBuddingAmethyst = true`, `recipes.enableCreatureTokens = true`.
- **Server config** (`ars_arcane_matrix-server.toml`): `acceleration.blockBlacklist = ["ars_arcane_matrix:matrix_core"]`; `matrix_core` capacity 10,000,000 / base 1,000 / +250 per frame / cap 100,000 / +0.25 per amplifier; `arcane_mine` layers `[3, 5, 7, 9]`, cooldowns `[400, 300, 200, 100]`, `allowCrossDimension = true`, `autoDiscoverOres = true`, `requireModdedOreWhitelist = false`, `amplifierByproductChance = 0.01`, `amplifierPityMaterialPoints = 12800`; `arcane_imbuement_core` `maxCompressedInputsPerCycle = 4`, `cycleTicks = 100`; `source_stone_generator` `defaultProcessingCost = 200`, `passiveProgressPerSecond = 20`; `drygmy_arena` `cycleTicks = 6000`, `condensedSpeedDivisor = 4`, `condensedOutputMultiplier = 4`; `creatures.enableAlakarkinosExpeditions = true`, `creatures.enableDrygmyToolEnhancements = true`.
- **Glyph configs**: `glyph_acceleration.toml` (`enabled = true`, `cost = 4000`, `glyph_tier = 3`, `augment_limits = ["ars_nouveau:glyph_amplify=8"]`), `glyph_capture.toml` (`enabled = true`, `cost = 250`, `glyph_tier = 3`).
- **Existing docs**: `docs/mods/content.md:84` accurately records `ars_arcane_matrix-0.5.8.jar`, side `both`, machines/storage/logistics, and skyblock world type.

### Problems found

- **`ars_arcane_matrix:enchanters_pocket_watch` is unobtainable in survival**: registered as a `#curios:charm` item with full Scribe's Table/GUI code and a Worn Notebook entry, but zero recipes, loot tables, or trades grant it in the jar or pack runtime data.
- **`ars_arcane_matrix:sourcebound_copper_alloy_dust` has no production route**: has a smelting recipe and `#c:dusts/sourcebound_copper_alloy` tag (used in `irons_spellbooks:filling/arcane_essence`), but no recipe, loot table, or `CrusherRecipeResolver` rule outputs it (`c:ores/sourcebound_copper_alloy` and `c:raw_materials/sourcebound_copper_alloy` do not exist).
- **Hidden dust emission conflict (`#almostunified:hide`)**: runtime data tags `ars_arcane_matrix:{copper,iron,gold}_dust` with `#almostunified:hide`, yet `CrusherRecipeResolver.preferredDust()` explicitly selects `ars_arcane_matrix` dusts ahead of every other mod's dust for `#c:ores/*` and `#c:raw_materials/*`. The Arcane Crusher will therefore output AlmostUnified-hidden dusts.
- **Skyblock world preset remains selectable while disabled**: `data/minecraft/tags/worldgen/world_preset/normal.json` unconditionally exposes `ars_arcane_matrix:skyblock` even with `enableSkyblock = false` in `ars_arcane_matrix-common.toml` (void terrain generates without the gated skyblock starter/crushing recipes).
- **Minor lang/TSV quirks**: `ars_arcane_matrix:chunk_excavation` displays as `Tablet of Deep Excavation` in `en_us.json`, which `ars-arcane-matrix.tsv` double-prefixes as `Tablet of Tablet of Deep Excavation`; `ars_arcane_matrix:hub_filter_scroll` dynamically names itself `Allowlist Mode` / `Denylist Mode`.

## Technical behaviour

- **Mixins** (`ars_arcane_matrix.mixins.json`, `defaultRequire = 1`):
  - Common (16): `BlockEntityTypeMixin` (allows `advanced_imbuement_chamber` to use `ars_nouveau:imbuement_chamber` tile), `CraftingLecternTileTypeMixin` (redirects `advanced_storage_lectern` tile type), `ImbuementTileMixin` (removes backoff on advanced chamber; hooks `formless_essence_imbuement`), `DrygmyTileEnhancementMixin`, `WhirlisprigTileMixin`, `HarvestClusterGoalMixin`, `HarvestClusterGoalTimingMixin`, `GrowClusterGoalMixin`, `GoBackHomeGoalMixin`, `MobJarMilkOutputMixin`, `PotionMelderTileMixin`, `CompleteCraftingGoalMixin`, `WixieCauldronTileMixin`, `RitualHarvestAncientCropMixin`, `SkyblockTerrainMixin`, `SkyblockGeneratedEntitiesMixin`.
  - Client (4): `client.GenericModelMixin`, `client.RitualTabletTooltipMixin`, `client.SkyblockWorldTabMixin`, `client.SkyblockWorldUiStateMixin`.
- **Network packets** (`ModNetworking`): `AccelerationStatusPayload`, `FluidContentsPayload`, `GuideChainEncodePayload`, `OrderDiagnosticsPayload`, `StorageCraftingFillPayload`, `StorageEntriesDeltaPayload`, `StorageExtractionPayload`.
- **Data components** (`ModDataComponents`): `pattern_provider_tier`, `order_pedestal_tier`, `logistics_hub_tier`, `stock_requester_tier`.
- **Custom recipe/condition types** (`ModRecipeTypes`): `arcane_machine_upgrade`, `unbreakable_apparatus`, `cow_mob_jar` ingredient, `unbreakable_enabled` and `optional_recipe` conditions.
- **Chunk loading** (`ModChunkLoading` + `DimensionAnchorBlockEntity`): server-side ticketed loading paid in Source (100/s).
- **Server-side blacklist override**: removes `minecraft:iron_golem` from `ars_nouveau:drygmy_blacklist`; adds spell books to `ars_nouveau:interact_jar_blacklist` and `minecraft:amethyst_cluster` to `ars_nouveau:golem/shard`.

## Integrations

- **[Ars Nouveau](ars-nouveau.md)** (required, `>=5.13.4`): extends `ImbuementTile`, `CraftingLecternTile`, `DrygmyTile`, `WhirlisprigTile`, `AmethystGolem`, `MobJarTile`, `PotionMelderTile`, `WixieCauldronTile`, `RitualHarvest`, Patchouli Worn Notebook (85 guide files), spell caster registry, and `ISourceTile` networks.
- **[Ars Elemental](ars-elemental.md)** (optional): `formless_to_anima_essence.json` and `arcane_reaction/flashpine_pod.json` load only when `ars_elemental` is present; `#ars_arcane_matrix:whirlisprig_controlled_grove` optionally includes yellow archwood and `flashpine_pod`.
- **[JEI](jei.md)** (optional, client): `ArsMatrixJeiPlugin` registers categories for Arcane Mining, Arcane Crusher, Arcane Hunting, Arcane Reaction, Arcane Machine Upgrades, Source Stone Generator, Alakarkinos Expeditions, and Unbreakable Refinement, plus crafting-guide recipe transfer handlers. EMI plugin (`ArsMatrixEmiPlugin`) is bundled in the jar if EMI is ever added.
- **[Jade](jade.md)** (optional, both): `ArsMatrixJadePlugin` adds status, Source, frame/amplifier, layer, cooldown, and pity readouts for Matrix Core and Arcane Mine.
- **[Curios API](curios.md)** (optional): `ars_arcane_matrix:enchanters_pocket_watch` is tagged `#curios:charm` (`data/curios/tags/item/charm.json`).
- **[Cloth Config API](cloth-config.md)** (optional, client): powers the in-game settings screen.
- **[Apotheosis](apotheosis.md)** (soft reflective bridge): `ApotheosisCompat` attempts to reroll affix loot drops in Arcane Arena mode using reflection against `AffixHelper`/`LootController` (logs a warning if API mismatches).
- **[Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md)** & **[Celestech](celestech.md)** (runtime data consumers): accept `ars_arcane_matrix` dusts via `#c:dusts/*` (`irons_spellbooks:filling/arcane_essence`, `celestech:polvos/netherite_scrap_dust_{smelting,blasting}`).
- Optional soft tags reference `enigmaticlegacyplus` (`etherium` ore/ingot/nugget/raw/block tags and `enigmatic_eye` expedition blacklist), `arsnumerichud`, and `jecharacters` (`JustEnoughCharactersCompat`).
- `docs/mods/reference/data/ars-arcane-matrix.tsv` reports 11 items with no standard recipe/loot/trade; 9 are accounted for by code/custom systems (`casting_crystal`, `enchanted_crystal`, `enriched_mineral_crystal`, `copper_dust`, `iron_dust`, `gold_dust`, `ancient_debris_dust`, `hub_filter_scroll`, `device_tier_debug_tool`), leaving 2 genuine gaps (`enchanters_pocket_watch`, `sourcebound_copper_alloy_dust`).

## Needs a runtime test

- Verify `ApotheosisCompat` reflective bridge loads cleanly (or logs its mismatch warning) with the pack's installed Apotheosis version.
- Verify `CrusherRecipeResolver` output item identity with AlmostUnified active (whether hidden `ars_arcane_matrix:{copper,iron,gold}_dust` items are unified on output or left un-unified).
- Verify `glyph_acceleration` interactions with Modern Industrialization / Create / Ars Nouveau machines (only `matrix_core` is blacklisted by default).

## Evidence

- `pack/mods/ars-arcane-matrix.pw.toml` — `ars_arcane_matrix-0.5.8.jar`, side `both`, `sha1:e08acd61aa09f8f85af3e95e8ea6f0147451a095`, CurseForge project `1620690` / file `9536832`.
- Jar metadata & mixins: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `ars_arcane_matrix.mixins.json`.
- Decompiled source under `.cache/mod-reference/src/ars-arcane-matrix/main/` (`FeatureFlags`, `ModItems`, `ModDataComponents`, `ModRecipeTypes`, `CrusherRecipeResolver`, `EnchantersPocketWatchItem`, `DeviceTierDebugToolItem`, `HubFilterScrollItem`, `EnchantedArchwoodCharcoalItem`, `EnchantedArchwoodCharcoalBlockItem`, `EffectAcceleration`, `EffectCapture`, `ChunkExcavationRitual`, `RareCreatureSummoningRitual`, `Arcane{Processor,Smelter,Crusher,Imbuement,Mine}CoreBlockEntity`, `MatrixCoreBlockEntity`, `DrygmyArenaBlockEntity`, `SourceStone{Generator,Furnace}BlockEntity`, `Arcane{SourceJar,FluidTank,FluidReservoir,ReactionVessel,VacuumHopper}BlockEntity`, `SuperSourceJarCoreBlockEntity`, `IntegratedSourceRelayBlockEntity`, `DimensionAnchorBlockEntity`, `StorageGridDirectoryBlockEntity`, `AdvancedStorageLecternBlockEntity`, `Wixie{OrderTerminal,PatternProvider}BlockEntity`, `ArcaneOrderPedestalBlockEntity`, `AutomaticStockRequesterBlockEntity`, `StarbuncleLogisticsHubBlockEntity`, `WhirlisprigEnhancements`, `AmethystGolemEnhancements`, `AlakarkinosExpeditions`, `ApotheosisCompat`, and all 20 mixins).
- Jar data folders: 114 `recipe/`, 40 `arcane_reaction/`, 15 `source_stone_generator/`, 13 `arcane_mine/`, 12 `alakarkinos_expedition/`, 3 `arcane_hunting/`, `worldgen/`, `loot_modifiers/`, and `tags/`.
- Lang & runtime: `.cache/mod-reference/kit/lang/ars-arcane-matrix.json` and `assets/ars_arcane_matrix/lang/en_us.json`; `docs/mods/reference/data/ars-arcane-matrix.tsv` (57 IDs); `python3 scripts/mod_reference.py show` checks on uncrafted items and tags.
- Runtime configs: `.cache/mod-reference/server-config/ars_arcane_matrix-{common,server}.toml`, `.cache/mod-reference/server-config/ars_arcane_matrix/glyph_{acceleration,capture}.toml`, and Prism `config/ars_arcane_matrix-client.toml`.
- Existing pack doc: `docs/mods/content.md:84`.
