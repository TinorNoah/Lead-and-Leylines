+++
path = "mods/mekanism-atomic-additions.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "pack-override", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mekanism: Atomic Additions

A [Mekanism](mekanism.md) addon (`atomicadditions` 1.1.1) that adds the **Atomic Material Reprocessor** (AMR) multiblock, six gaseous chemicals, and an **Activated Crystal** injection chain capable of multiplying Mekanism ore crystals up to 3.2× at the shard step (16× from raw ore at Mekanism's 5× crystal rate).

## Resources, machines and logistics

### Multiblock blocks

| Name | ID | Notes |
|---|---|---|
| AMR Casing | `atomicadditions:casing` | Shell block (`§dAMR Casing`) for the 7×7×7 AMR multiblock. Crafted via `atomicadditions:casing` (`CBC` / `B B` / `CBC`; `C` = `#c:ingots/lead`, `B` = `#c:ingots/bronze` at runtime, originally Mekanism ingots in jar). Registered in `CreativeModeTabs.BUILDING_BLOCKS`. Also used to craft the manual. |
| AMR Port | `atomicadditions:casing_port` | Valve/port block (`§dAMR Port`) for the AMR (`mode=input` / `mode=output`). Crafted via `atomicadditions:casing_port` (`CTC` / `BPB` / `CTC`; `C` = `#c:ingots/lead`, `B` = `#c:ingots/bronze`, `T` = `mekanism:ultimate_control_circuit`, `P` = `mekanism:ultimate_pressurized_tube`). Sneak + right-click toggles between Input (accepts energy and gases into `inputTank1`/`inputTank2`) and Output (exposes and auto-ejects `outputTank`). Has `AttributeEnergy` capacity of 1,000,000,000 FE internally, though energy only transfers into the formed AMR when the port is in Input mode and has a `mekanism:supercharged_coil` directly behind it inside the structure. |

### Chemicals (gases)

All six chemicals are registered in `mekanism:chemical` and tagged in `mekanism:gaseous` via `data/mekanism/tags/mekanism/chemical/gaseous.json`.

| Name | ID | Notes |
|---|---|---|
| Niobium | `atomicadditions:niobium` | Color `0xC9A127`. Made in a Pressurized Reaction Chamber (`atomicadditions:niobium`): 10 `#c:ingots/iron` + 1,000 mB `minecraft:water` + 1,000 mB `mekanism:chlorine` (100 ticks) → 1 `mekanism:dirty_dust_iron` + 1,000 mB Niobium. Accepted by AMR `inputTank1`. |
| Germanium | `atomicadditions:germanium` | Color `0xE01022`. Made in a Pressurized Reaction Chamber (`atomicadditions:germanium`): 10 `#c:ingots/iron` + 1,000 mB `minecraft:water` + 1,000 mB `mekanism:oxygen` (100 ticks) → 1 `mekanism:dirty_dust_iron` + 1,000 mB Germanium. Accepted by AMR `inputTank2`. |
| Tantalum | `atomicadditions:tantalum` | Color `0x005C23`. Made in the AMR (`data/atomicadditions/amr_recipes/amr_tantalum.json`): 1,000 mB `atomicadditions:niobium` + 1,000 mB `atomicadditions:germanium` → 1,000 mB Tantalum (500,000 FE/t × 200 ticks = 100,000,000 FE total). Used in the Chemical Injection Chamber at 1 mB/t to activate ore crystals. |
| Copper | `atomicadditions:copper` | Color `0xD47B4A`. Made in a Pressurized Reaction Chamber (`atomicadditions:copper_gas`): 10 `#c:ingots/copper` + 2,000 mB `minecraft:water` + 2,000 mB `mekanism:uranium_hexafluoride` (100 ticks) → 1 `mekanism:dirty_dust_copper` + 1,000 mB Copper. Accepted by AMR `inputTank2`. |
| Palladium | `atomicadditions:palladium` | Color `0x294366`. Made in a Pressurized Reaction Chamber (`atomicadditions:palladium`): 10 `#c:dusts/sulfur` + 2,000 mB `minecraft:water` + 1,000 mB `atomicadditions:copper` (100 ticks) → 1,000 mB Palladium. Accepted by AMR `inputTank1`. |
| Rhenium | `atomicadditions:rhenium` | Color `0xFF8800`. Made in the AMR (`data/atomicadditions/amr_recipes/amr_rhenium.json`): 2,000 mB `atomicadditions:palladium` + 2,000 mB `atomicadditions:copper` → 1,000 mB Rhenium (500,000 FE/t × 400 ticks = 200,000,000 FE total). Used in the Chemical Injection Chamber at 1 mB/t to turn 8 matching Activated Crystals into 16 shards. |

## Items and gear

| Name | ID | Notes |
|---|---|---|
| Activated Crystal | `atomicadditions:activated_crystal` | Dynamic item storing `atomicadditions:source_crystal` (and `atomicadditions:source_crystal_stack`) in `minecraft:custom_data`. Renders via `ActivatedCrystalBakedModel` using the source crystal model plus `atomicadditions:item/activated_crystal_overlay` and inherits the source item's tint colors and display name (`"%s Activated"`). Dynamically generated Chemical Injection Chamber recipes (`AtomicActivatedCrystalRecipeInjector`) cover 35 crystals in this pack: 5 source crystals + 1 mB/t `atomicadditions:tantalum` → 8 Activated Crystals; then either 1 Activated Crystal + 1 mB/t `mekanism:hydrogen_chloride` → 1 shard (8 shards per 5 crystals, 1.6× shard yield) or 8 Activated Crystals + 1 mB/t `atomicadditions:rhenium` → 16 shards (3.2× shard yield, 16× from raw ore). See Problems found for static wildcard recipes that bypass source-crystal matching. |
| Advancement Icon | `atomicadditions:advancement_icon` | Internal dummy item with 12 `minecraft:custom_model_data` overrides (1–12) used as advancement and Patchouli manual icons. Hidden from JEI via `AtomicAdditionsJEIPlugin.onRuntimeAvailable`. Has no recipes or loot drops. |

## Lore and guidance

- **Atomic Manual** (`patchouli:guide_book` with `patchouli:book = "atomicadditions:atomic_manual"`): 3 categories (`basics`, `gases`, `crystals`) and 9 entries (`welcome`, `blocks`, `structure`, `operation`, `niobium_germanium`, `copper_palladium`, `fusion`, `activation`, `paths`) gated behind this mod's advancements. Craftable shapelessly from `minecraft:book` + `atomicadditions:casing` (`atomicadditions:manual`, conditioned on `patchouli` being loaded).
- **Advancements**: 14 advancement files under `data/atomicadditions/advancement/` (`root`, `engineering`, `formed`, `operating`, `gas_niobium`, `gas_germanium`, `tantalum`, `activated_crystal`, `easy_path`, `gas_copper`, `gas_palladium`, `rhenium`, `great_multiplication`, and `welcome`). Custom criterion trigger `atomicadditions:milestone` handles non-item milestones.
- **Note on manual wording**: `entries/fusion.json` states Tantalum takes 200 ticks and Rhenium takes 400 ticks at 500,000 FE/t; in code, processing is energy-budgeted rather than tick-capped (see Technical behaviour).

## In this pack

- **Starting kit override**: `pack/global_packs/required_data/lead-leylines-starting-kit/data/atomicadditions/loot_table/manual.json` replaces the mod's `atomicadditions:manual` advancement reward loot table with `{"type": "minecraft:empty"}` so the `atomicadditions:welcome` first-tick advancement does not grant a loose manual on join. Instead, the manual is bundled into the pack's [Akashic Tome](akashic-tome.md) in `pack/config/ftbquests/quests/chapters/getting_started.snbt` (lines 32–33 and 471–472).
- **Generated crystal coverage (35 total)**: At datapack sync, `AtomicActivatedCrystalRecipeInjector` generates `activate`, `hydrogen_chloride`, and `rhenium` recipes (105 generated recipes total) for every crystal that appears as a `mekanism:crystallizing` output, has a non-`AtomicActivatedCrystalRecipe` `mekanism:injecting` recipe with `mekanism:hydrogen_chloride`, and whose shard has a `mekanism:purifying` recipe with `mekanism:oxygen`:
  - 13 from `alltheores`: `aluminum`, `copper`, `gold`, `iridium`, `iron`, `lead`, `nickel`, `osmium`, `platinum`, `silver`, `tin`, `uranium`, `zinc`.
  - 7 from [Mekanism](mekanism.md): `copper`, `gold`, `iron`, `lead`, `osmium`, `tin`, `uranium`.
  - 1 from [Mekanism: Extras](mekanism-extras.md): `naquadah`.
  - 1 from [Mekanism: More Machine](mekanism-more-machine.md): `silver`.
  - 13 from `mekanism_utilities`: `amethyst`, `certus_quartz`, `coal`, `diamond`, `emerald`, `entro`, `fluorite`, `lapis_lazuli`, `netherite`, `overload`, `quartz`, `redstone`, `silicon`.
- **Recipe tag unification**: `almostunified` rewrites the static jar recipes' item inputs (`mekanism:ingot_bronze`, `mekanism:ingot_lead`, `minecraft:iron_ingot`, `minecraft:copper_ingot`, `mekanism:dust_sulfur`) to `#c:ingots/bronze`, `#c:ingots/lead`, `#c:ingots/iron`, `#c:ingots/copper`, and `#c:dusts/sulfur` in the final runtime recipe dump.
- **Distribution rule**: Listed in `docs/mods/rules.md` as `allowModDistribution = false`, so `pack/mods/mekanism-atomic-additions.pw.toml` pins a direct CurseForge CDN URL instead of `metadata:curseforge`.
- No mod-specific config file is generated under `pack/config/`, `.cache/mod-reference/server-config/`, or the Prism instance config directory.

### Problems found

- **Missing block loot tables and zero hardness/blast resistance**: `AtomicAdditions.createCasing()` and `createCasingPort()` use bare `BlockBehaviour.Properties.of().mapColor(MapColor.METAL)` with no `.strength(...)` or `.requiresCorrectToolForDrops()`, and the jar ships no `data/atomicadditions/loot_table/blocks/*.json` files. Runtime `blocks.json` confirms both `atomicadditions:casing` and `atomicadditions:casing_port` have `hardness: 0.0`, `resistance: 0.0`, and point to non-existent loot tables (`atomicadditions:blocks/casing`, `atomicadditions:blocks/casing_port`) — both break instantaneously by hand, offer no blast resistance, and drop nothing when broken.
- **Unscoped static injection recipes (`atomicadditions:activated_crystal_rhenium` and `atomicadditions:activated_crystal_hcl`)**: Both static JSON files under `data/atomicadditions/recipe/` load alongside the 105 generated per-crystal recipes because `AtomicActivatedCrystalRecipeInjector` only strips IDs under `generated/activated_crystal/`:
  - `atomicadditions:activated_crystal_rhenium` (misnamed: it uses `atomicadditions:tantalum`, not Rhenium) turns 1 `#c:crystals` + 1 mB/t `atomicadditions:tantalum` into 1 **untagged** `atomicadditions:activated_crystal` (no `atomicadditions:source_crystal`). In this pack `#c:crystals` holds 56 items, including 31 `reinhardtshbm:crystal_*` items from [Reinhardt's HBM](reinhardts-hbm-neoforgeport.md) that have no generated recipes, plus 25 of the 35 generated crystals.
  - `atomicadditions:activated_crystal_hcl` matches **any** 1 `atomicadditions:activated_crystal` (ignoring `atomicadditions:source_crystal`) + 1 mB/t `mekanism:hydrogen_chloride` and outputs **8 `mekanism:shard_iron`**. Any untagged activated crystal (including any of the 31 `reinhardtshbm:crystal_*` items) turns into 8 iron shards, and depending on recipe iteration order, tagged non-iron activated crystals can match this recipe before their own 1-shard HCl recipe.
- **JEI displays hardcoded jar AMR recipes**: `AtomicRecipeManager.getRecipesForJEI()` reads only the hardcoded classpath list `{"amr_tantalum.json", "amr_rhenium.json"}` instead of `this.recipes`, so datapack or KubeJS changes to `data/atomicadditions/amr_recipes/` are ignored in JEI.
- **Unused JEI category and missing lang key**: `AtomicActivatedCrystalRecipeCategory` exists in the jar and references `jei.atomicadditions.activated_crystal` (absent from `en_us.json`), but `AtomicAdditionsJEIPlugin.registerCategories()` never registers it; generated crystal recipes appear in Mekanism's Chemical Injection Chamber category instead.
- **Hardcoded Portuguese messages**: Multiblock failure text in `AtomicValidator.postcheck` (`"Atomic Additions: Supercharged Coil desconectada de uma Port."`) and server/loader logs in `AtomicAdditions`, `AtomicRecipeManager`, and `AtomicActivatedCrystalRecipeInjector` are hardcoded in Portuguese rather than localized.

## Technical behaviour

- **AMR structure (`AtomicValidator`)**: Hollow 7×7×7 cuboid (`VoxelCuboid(7, 7, 7)`, `StructureHelper.fetchCuboid(..., 72)`). Each face uses a rounded 7×7 mask where the 12 corner cells are ignored (`0`), the 16-block rim must be `atomicadditions:casing` (`1`), and the 21-block center accepts `atomicadditions:casing` or `atomicadditions:casing_port` (`2`). Interior positions may only be air or `mekanism:supercharged_coil`; every coil must sit directly adjacent (inward) to an `atomicadditions:casing_port`, or formation fails.
- **AMR processing and buffers (`AtomicMultiblockData`)**:
  - Three 8,000 mB chemical tanks: `inputTank1` accepts only `atomicadditions:niobium` or `atomicadditions:palladium`; `inputTank2` accepts only `atomicadditions:germanium` or `atomicadditions:copper`; `outputTank` accepts only `atomicadditions:tantalum` or `atomicadditions:rhenium`. Output auto-ejects through `mode=output` ports via `ChemicalUtil.emit`.
  - One 80,000,000 FE internal energy container. External energy enters only via `mode=input` ports that have an attached `mekanism:supercharged_coil` behind them (`AtomicPortBlockEntity.onUpdateServer`).
  - Recipe matching (`AtomicAMRRecipe.matches`) accepts the two input gases in either order across the two input tanks. Processing is energy-budgeted with no per-tick energy cap: each tick computes `totalEnergyPerRecipe = energyPerTick * duration`, extracts as much energy as available up to the limiting input/output amount, adds `extractedEnergy / totalEnergyPerRecipe` to `processProgress`, and executes a `while (processProgress >= 1.0)` loop. With a full 80,000,000 FE buffer, Tantalum (100,000,000 FE total) finishes in 2 ticks and Rhenium (200,000,000 FE total) finishes in 3 ticks rather than 200/400 ticks.
- **AMR rendering and audio**: `AtomicCasingRenderer` draws orbiting spheres colored by `renderInput1Color`/`renderInput2Color` using `MekanismRenderType.MEK_LIGHTNING`, with trails, surface arcs, and random flashes scaled by `renderEnergy / 80_000_000`. `AtomicSoundHandler` plays looping `atomicadditions:tile.machine.amr` (`assets/atomicadditions/sounds/amr.ogg`, attenuation 16, scaled by `MekanismConfig.client.baseSoundVolume`), stepping pitch from `1.0` (< 200 mB/t) to `1.5` (200–499.999 mB/t) to `2.0` (≥ 500 mB/t).
- **Dynamic recipe injection (`AtomicActivatedCrystalRecipeInjector`)**: Runs on `OnDatapackSyncEvent` (server reload / player login), calls `recipeManager.replaceRecipes(...)` to inject `generated/activated_crystal/<ns>/<path>/{activate,hydrogen_chloride,rhenium}`, and calls `MekanismRecipeType.clearCache()`. Custom NeoForge ingredient `atomicadditions:partial_custom_data` (`PartialCustomDataIngredient`) matches `minecraft:custom_data` subsets so each generated HCl/Rhenium recipe requires the matching `atomicadditions:source_crystal`. Three `RecipeSerializer` IDs are registered: `atomicadditions:activated_crystal`, `atomicadditions:activated_crystal_hydrogen_chloride`, and `atomicadditions:activated_crystal_rhenium`.
- **Advancement progress scanner (`AtomicProgressScanner`)**: Subscribes to `PlayerTickEvent.Post` and every 40 ticks scans every `TileEntityMekanism` within 24 blocks of each `ServerPlayer` (across all 7 sides for chemical and item capabilities) plus the player's inventory/offhand to grant `gas_niobium`, `gas_germanium`, `gas_copper`, `gas_palladium`, `easy_path`, and `great_multiplication`. Multiblock milestones (`formed`, `operating`, `tantalum`, `rhenium`) fire for players within 32 blocks of the AMR center (`AtomicAdvancements.grantNear`).
- **Registered non-item IDs**: Block entities `atomicadditions:casing` and `atomicadditions:casing_port`; menu `atomicadditions:atomic`; sound event `atomicadditions:tile.machine.amr`; criterion trigger `atomicadditions:milestone`; ingredient serializer `atomicadditions:partial_custom_data`.

## Integrations

- **[Mekanism](mekanism.md)** (`required`, `[10.7,)`): Provides the multiblock framework, chemical registry, `mekanism:supercharged_coil`, `mekanism:reaction` (PRC), `mekanism:injecting` (Chemical Injection Chamber), `mekanism:purifying`, `mekanism:crystallizing`, GUI widgets, and `MekanismRenderType.MEK_LIGHTNING`.
- **[JEI](jei.md)** (`AtomicAdditionsJEIPlugin`): Registers `AtomicAMRRecipeCategory` (`atomicadditions:amr`, catalysts `casing` and `casing_port`), subtype interpreter on `atomicadditions:activated_crystal` keyed by `atomicadditions:source_crystal`, hides `atomicadditions:advancement_icon`, and injects all 35 activated crystal variants into JEI at runtime.
- **[Patchouli](patchouli.md)**: Hosts `atomicadditions:atomic_manual`; `atomicadditions:manual` crafting recipe is gated on `neoforge:mod_loaded` for `patchouli`.
- **[Akashic Tome](akashic-tome.md)**: Holds `atomicadditions:atomic_manual` in the pack's starting-kit quest chapter (`getting_started.snbt`).
- **`fusion-connected-textures`**: `pack.mcmeta` declares `fusion.min_version = "1.2.0"` and `overrides_folder = "fusion-overwrites"` providing `fusion:model` connecting block models and `layout: "pieced"` textures (`casing.png`, `casingin.png`, `casingout.png`) for `casing` and both port modes.
- **[Mekanism: Extras](mekanism-extras.md)**, **[Mekanism: More Machine](mekanism-more-machine.md)**, `ato` (`alltheores`), `mekanism_utilities`: Contribute 28 of the 35 crystals that receive generated Activated Crystal recipes.
- **[Reinhardt's HBM](reinhardts-hbm-neoforgeport.md)**: Contributes 31 `reinhardtshbm:crystal_*` items in `#c:crystals` that lack generated recipes but are matched by the unscoped static `atomicadditions:activated_crystal_rhenium` recipe.
- **`almostunified`**: Rewrites the static jar recipes' metal/sulfur inputs to `#c:` tags at runtime.

## Needs a runtime test

- Verify in a Chemical Injection Chamber which recipe wins when a **tagged** non-iron `atomicadditions:activated_crystal` (e.g., `alltheores:gold_crystal`) is supplied with `mekanism:hydrogen_chloride` — whether `atomicadditions:activated_crystal_hcl` (8 `mekanism:shard_iron`) shadows the generated 1-shard recipe.
- Confirm in-game whether breaking `atomicadditions:casing` or `atomicadditions:casing_port` drops nothing and breaks instantaneously, as indicated by `hardness: 0.0` and missing `atomicadditions:blocks/casing` and `atomicadditions:blocks/casing_port` loot tables in `blocks.json`/`loot.json`.
- Check visual rendering of `ActivatedCrystalBakedModel` and Fusion connected textures on `casing` / `casing_port` on the client (not exercised by the headless server smoke test).

## Evidence

- Packwiz entry: `pack/mods/mekanism-atomic-additions.pw.toml` (`AtomicAdditions-1.21.1-1.1.1.jar`, `side = "both"`, `sha1:644db179e80e88a802be70d19c6704823e2fe750`, CurseForge CDN file `9866/234`; no CurseForge project ID recorded in packwiz).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `pack.mcmeta`, `fusion-overwrites/`, `assets/atomicadditions/blockstates/*.json`, `assets/atomicadditions/models/**/*.json`, `assets/atomicadditions/lang/en_us.json`, `assets/atomicadditions/sounds.json`, `assets/atomicadditions/patchouli_books/atomic_manual/en_us/**/*.json`.
- Jar data files: `data/atomicadditions/amr_recipes/*.json`, `data/atomicadditions/recipe/*.json`, `data/atomicadditions/advancement/*.json`, `data/atomicadditions/loot_table/manual.json`, `data/atomicadditions/patchouli_books/atomic_manual/book.json`, `data/mekanism/tags/mekanism/chemical/gaseous.json`.
- Decompiled source under `.cache/mod-reference/src/mekanism-atomic-additions/main/com/lucas/atomicadditions/` (all 28 classes inspected: `AtomicAdditions`, `AtomicGases`, `ActivatedCrystalItem`, `ActivatedCrystalBakedModel`, `AtomicMultiblockData`, `AtomicValidator`, `AtomicCasingBlock`, `AtomicCasingBlockEntity`, `AtomicPortBlock`, `AtomicPortBlockEntity`, `PortMode`, `AtomicContainerTypes`, `AtomicScreen`, `AtomicCasingRenderer`, `AtomicSoundHandler`, `AtomicAMRRecipe`, `AtomicActivatedCrystalRecipe`, `AtomicActivatedCrystalRecipeInjector`, `AtomicRecipeManager`, `AtomicRecipeSerializers`, `AtomicRecipes`, `PartialCustomDataIngredient`, `AtomicAdvancements`, `AtomicProgressScanner`, `AtomicTrigger`, `AtomicAdditionsJEIPlugin`, `AtomicAMRRecipeCategory`, `AtomicActivatedCrystalRecipeCategory`).
- Pack overrides and references: `pack/global_packs/required_data/lead-leylines-starting-kit/data/atomicadditions/loot_table/manual.json`, `pack/config/ftbquests/quests/chapters/getting_started.snbt`, `docs/mods/rules.md`, `docs/installed/catalog.toml`.
- Runtime data and inventory: `docs/mods/reference/data/mekanism-atomic-additions.tsv` (6 chemicals, 4 items), `.cache/mod-reference/runtime/{recipes,blocks,items,loot,all_registries,tags_item,trades}.json`, and `python3 scripts/mod_reference.py show`.
