+++
path = "mods/bmaddon.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# BloodMagic AE2 Addition (and NeoVitae)

BloodMagic Additions (`bmaddon`, `bmaddon1.21.1-beta2.jar`, `both` sides, GPLv3, author `edgemq`) bridges [applied-energistics-2](applied-energistics-2.md) and [neovitae](neovitae.md). It registers **26** runtime items (`2` empty-obtain rows): a FE → Essentia Vitae Blood Generator, an ME-integrated Blood Assembler for Ara Vitae / Tabula Vitae automation, Blood Patterns, Tier II–V cards, a parallel card, a speed card, a virtual requirement marker, and `1M`–`2048M` Essentia Vitae storage cells and components.

Required dependencies: `neoforge` `[21.1.0,)`, `minecraft` `[1.21.1,1.22)`, `neovitae` `[1.1.1,1.2.0)`, `ae2` `[19.2.17,20.0.0)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS or quest references).
- **Stale doc note:** `docs/mods/content.md:75` still says Neo Vitae and BMAddon were removed on 2026-09-26, whereas both are currently installed in `pack/mods/`.
- **Common config (`.cache/mod-reference/server-config/bmaddon-common.toml`, all defaults):**
  - `[blood_generator]`: `energyCapacity = 100000`, `maxEnergyInput = 2000`, `lifeTankCapacity = 16000` mB, `energyPerOperation = 1000` FE → `lifeEssencePerOperation = 10` mB every `workIntervalTicks = 1` tick (`autoOutput = true`, `maxFluidOutputPerTick = 100` mB/t).
  - `[blood_altar_assembler]`: `baseCraftTimeTicks = 200`, `minCraftTimeTicks = 20`, `aePerTickBase = 8.0`, `aePerTickPerAccelerationCard = 12.0`, `lifeEssenceMultiplier = 1.0`, `baseParallelCrafts = 1`, `parallelCraftsPerCard = 2`, `maxParallelCrafts = 8`.
  - `[recipe_filter]`: `enableBloodAltarRecipes = true`, `enableAlchemyTableRecipes = true`, `mode = "blacklist"`, `recipes = []`, `showRequirementsInCraftingPlan = true`. Also supports datapack/KubeJS rules in `data/<namespace>/bmaddon_recipe_filters/<name>.json`.
- **Empty TSV obtain rows (2):**
  - `bmaddon:blood_altar_tier_card_5` — assets exist (`items/`, `models/item/`, `textures/item/`) but **no recipe** exists in the jar (only Tier II–IV have `data/bmaddon/recipe/ara_vitae/blood_altar_tier_card_{2,3,4}.json`).
  - `bmaddon:craft_requirement` — virtual barrier-textured marker item inserted into AE2 crafting plans when `showRequirementsInCraftingPlan = true`.
- **In-game guide:** Adds 7 Modonomicon entries into `neovitae:guide` under `bmaddon_me_automation` (`data/neovitae/modonomicon/`).

## Technical behaviour

- **Mixins (`bmaddon.mixins.json`):** `4` common + `1` client (`0` server):
  - `AnointmentApplyRecipeMixin` (common) — replaces `AnointmentApplyRecipe.STREAM_CODEC` at `<clinit>` tail with a no-op codec (`new AnointmentApplyRecipe()`).
  - `PatternEncodingLogicMixin` (common) — expands `blankPatternInv`'s filter to accept unencoded `bmaddon:blood_altar_pattern`.
  - `PatternEncodingTermMenuMixin` & `RestrictedInputSlotMixin` (common) — support encoding and inserting Blood Altar patterns in AE2's Pattern Encoding Terminal.
  - `client.CraftConfirmScreenMixin` (client) — surfaces `CraftRequirementItem` failure/requirement warnings inside AE2's Craft Confirm screen `cpu_status` text.
- **Unregistered mixin classes in jar:** `UpgradeInventoryMixin` (which would count `bmaddon:blood_magic_speed_card` as `4×` `ae2:speed_card` — note method name says `AsTwo` while code multiplies by `4`!) and `UpgradesMixin` exist in the jar/source but are **omitted from `bmaddon.mixins.json`**, so they are never applied at runtime.
- **Lang:** 107 keys (`61` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Machines | `bmaddon:blood_generator` | Converts `1000` FE → `10` mB Essentia Vitae per tick (default); auto-outputs up to `100` mB/t. |
| Machines | `bmaddon:blood_altar_assembler` | ME-integrated Ara Vitae / Tabula Vitae crafter (`200`→`20` ticks, `1`–`8` parallel). |
| Patterns & virtual | `bmaddon:blood_altar_pattern` | Blank/encoded pattern for Blood Assembler recipes (shaped craft). |
| Patterns & virtual | `bmaddon:craft_requirement` | **Empty TSV obtain:** virtual crafting-plan marker item (barrier texture) for unmet tier/filter checks. |
| Upgrade cards | `bmaddon:blood_altar_tier_card_2`, `bmaddon:blood_altar_tier_card_3`, `bmaddon:blood_altar_tier_card_4` | Ara Vitae Tier Cards II–IV (`neovitae:ara_vitae_recipe`). |
| Upgrade cards | `bmaddon:blood_altar_tier_card_5` | **Empty TSV obtain / missing recipe:** Ara Vitae Tier Card V has no recipe in the jar. |
| Upgrade cards | `bmaddon:blood_altar_parallel_card` | Adds `+2` parallel crafts per card (capped at `maxParallelCrafts = 8`). |
| Upgrade cards | `bmaddon:blood_magic_speed_card` | Blood Speed Card (`neovitae:ara_vitae_recipe`). Note: `UpgradeInventoryMixin` / `UpgradesMixin` are omitted from `bmaddon.mixins.json`. |
| Essentia Vitae components (8) | `bmaddon:life_essence_cell_component_{1m,4m,16m,64m,128m,256m,1024m,2048m}` | Crafting chain for Essentia Vitae storage cells (`1M`–`2048M`). |
| Essentia Vitae cells (8) | `bmaddon:life_essence_storage_cell_{1m,4m,16m,64m,128m,256m,1024m,2048m}` | High-capacity ME storage cells for Essentia Vitae with AE2 upgrade recipes. |

## Integrations

- **Required dependencies:** [applied-energistics-2](applied-energistics-2.md), [neovitae](neovitae.md).
- **Guide book:** [modonomicon](modonomicon.md) (`neovitae:guide` category `bmaddon_me_automation`).

## Needs a runtime test

- Confirm whether `bmaddon:blood_altar_tier_card_5` should receive a custom recipe or stay unobtainable.
- Verify `bmaddon:blood_magic_speed_card` behavior in the Blood Assembler vs regular AE2 machines (since `UpgradeInventoryMixin` and `UpgradesMixin` are not in `bmaddon.mixins.json`).
- Update stale line `docs/mods/content.md:75` noting Neo Vitae and BMAddon are currently installed.

## Evidence

- Jar metadata & data: `bmaddon1.21.1-beta2.jar` (`META-INF/neoforge.mods.toml`, `bmaddon.mixins.json`, `data/bmaddon/recipe/ara_vitae/`).
- Decompiled source: `.cache/mod-reference/src/bmaddon/main/com/edgemq/bmaddon/mixin/` (all 7 mixin classes; 5 loaded via `bmaddon.mixins.json`).
- Config: `.cache/mod-reference/server-config/bmaddon-common.toml`.
- Runtime data: `docs/mods/reference/data/bmaddon.tsv` (26 rows).
