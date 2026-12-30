+++
path = "mods/mekanism-the-factory-must-grow-compatibility.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "data", "runtime-data"]
checked = 2026-12-30
gaps = []
+++

# Mekanism The Factory Must Grow Compatibility

Data-driven compatibility addon (`mekanism_tfmg_compat`) that rewrites [mekanism](mekanism.md), [mekanism-generators](mekanism-generators.md), `mekanismtools`, [create](create.md), and [create-industry](create-industry.md) (TFMG) recipes to bridge the two tech trees and unify lead/steel/sulfur outputs. It registers no items, blocks, entities, or active Java logic — its single class (`Mekanism_TFMG_Compat`) contains only empty lifecycle handlers.

## In this pack

- Installed on `side = "both"` (`pack/mods/mekanism-the-factory-must-grow-compatibility.pw.toml`, CurseForge `1087826` / `8334108`).
- Ships **134 data JSON files**: **14 empty `{}` files** that suppress base recipes, **118 non-empty recipe files**, and **2 worldgen `configured_feature` overrides**.
- No pack files under `pack/kubejs/`, `pack/global_packs/`, or `pack/config/` explicitly reference `mekanism_tfmg_compat`.
- **Runtime unification effect:** Across the booted pack, Almost Unified rewrites item/tag inputs and outputs on many of this mod's recipes (e.g. `tfmg:heavy_plate` → `#c:plates/steel` / `alltheores:steel_plate`, `tfmg:lead_ingot` → `alltheores:lead_ingot`, `tfmg:aluminum_ingot` → `#c:ingots/aluminum`, `mekanism:dust_sulfur` → `alltheores:sulfur`) and drops **14** duplicate recipes. Of the 118 non-empty recipes in the jar, **104** survive in `.cache/mod-reference/runtime/recipes.json` (29 verbatim/equivalent + 75 normalized/unified), and **14** are absent. All **14** empty `{}` suppression files are absent in runtime as intended.
- [ars-unification](ars-unification.md) automatically mirrors `mekanism_tfmg_compat:lithium/lithium_ingot_crushing` as `ars_unification:crush/mekanism_tfmg_compat/lithium/lithium_ingot_crushing`.

### Problems found

- **Free steel ingot ↔ plate conversion (bypassing rolling/pressing):** `data/mekanism/recipe/storage_blocks/steel.json` crafts `9× #c:plates/steel` → `alltheores:steel_block` (jar: `tfmg:heavy_plate` → `mekanism:block_steel`), and `data/mekanism/recipe/processing/steel/ingot/from_block.json` uncrafts `1× #c:storage_blocks/steel` → `9× alltheores:steel_plate` (jar: `mekanism:block_steel` → `9× tfmg:heavy_plate`). Because `alloyed`, [createnuclear](createnuclear.md), and `reinhardtshbm` also craft `alltheores:steel_block` from `9× #c:ingots/steel`, and `createnuclear:crafting/crafting/steel_ingot_from_decompacting` uncrafts `1× #c:storage_blocks/steel` → `9× alltheores:steel_ingot`, players can convert steel ingots ↔ steel plates 1:1 in a crafting table.
- **Lead plates craft into lead blocks/ingots:** `data/mekanism/recipe/processing/lead/storage_blocks/from_ingots.json` crafts `9× #c:plates/lead` → `alltheores:lead_block` (jar: `tfmg:lead_sheet` → `mekanism:block_lead`), which `createnuclear:crafting/crafting/lead_ingot_from_decompacting` uncrafts to `9× alltheores:lead_ingot`. (`mekanism:processing/lead/ingot/from_block` is absent in runtime, though `theoreticalsciences:crafting/r38_lead_shielding_plates_from_block` separately uncrafts lead blocks into 9 lead plates.)
- **No-op self-conversion recipe:** `data/mekanism_tfmg_compat/recipe/raw_lead_block_mekanism.json` originally converted `tfmg:raw_lead_block` → `mekanism:block_raw_lead`; after tag/output unification in runtime, it reads `#c:storage_blocks/raw_lead` → `alltheores:raw_lead_block`.
- **Finished output used as Sequenced Assembly transitional item:** `data/mekanism/recipe/teleportation_core.json` and all 7 `data/mekanism/recipe/upgrade/*.json` recipes use the completed output item itself as `transitional_item` (instead of an incomplete item), so mid-assembly items visually appear finished and share the final item ID.
- **Legacy 1.20.x item ID in jar:** `data/mekanism/recipe/upgrade/chemical.json` still references `mekanism:upgrade_gas` (removed in Mekanism 10.7). It works in runtime only because Mekanism registers `ITEMS.addAlias(Mekanism.rl("upgrade_gas"), CHEMICAL_UPGRADE.getId())` in `MekanismItems.java:418`, resolving it to `mekanism:upgrade_chemical`.
- **Template metadata left in jar:** `META-INF/neoforge.mods.toml` lists `authors = ["YourName"]`, `license = "All rights reserved"`, and the jar ships empty `assets/mod_template/textures/` directories.
- **Non-standard recipe disabling:** The 14 disabled base recipes are overridden with empty `{}` JSON files rather than `neoforge:conditions`. All 14 are absent from runtime recipes, so suppression succeeds here, though NeoForge logs parse warnings/errors for empty recipe JSONs when reloading.

## Resources, machines and logistics

### New `mekanism_tfmg_compat:*` recipes (26 files; 24 active in runtime)

| Group | Recipe IDs | Behaviour in this pack |
|---|---|---|
| Fluid/chemical bridging (6) | `mekanism_tfmg_compat:chemical/{mek_ethen2tfmg_ethen,tfmg_ethen2mek_ethen,mek_hydrogen2tfmg_hydrogen,tfmg_hydrogen2mek_hydrogen,mek_sulfuric_acid2tfmg_sulfuric_acid,tfmg_sulfuric_acid2mek_sulfuric_acid}` | Unheated `create:mixing` 1:1 conversions (`500 mB` ↔ `500 mB`) between Mekanism fluid forms (`mekanism:ethene`, `mekanism:hydrogen`, `mekanism:sulfuric_acid`) and TFMG fluids (`tfmg:ethylene`, `tfmg:hydrogen`, `tfmg:sulfuric_acid`). All 6 fluids exist in `fluids.json`. |
| Lithium processing (10) | `mekanism_tfmg_compat:lithium/lithium_{ore,deepslate_ore}_{smelting,blasting,enriching}`, `lithium_raw_ore_enriching`, `lithium_ingot_{smelting,blasting,crushing}` | Bridges TFMG lithium ores/raw/ingots with `mekanism:dust_lithium`: smelting/blasting ores or dust gives `1× tfmg:lithium_ingot`; enriching ore gives `2× mekanism:dust_lithium`; enriching `3× tfmg:raw_lithium` gives `4× mekanism:dust_lithium`; crushing `tfmg:lithium_ingot` gives `1× mekanism:dust_lithium` (also mirrored by `ars_unification`). |
| Sawdust crushing (3) | `mekanism_tfmg_compat:sawdust_crushing_{logs,planks,sticks}` | `create:crushing` produces `mekanism:sawdust`: logs → `16` (+4 sticks 50%), planks → `4` (+1 stick 50%), sticks → `1` (+1 sawdust 50%). |
| Lead ore combining (2) | `mekanism_tfmg_compat:lead_{from_raw,deepslate_from_raw}` | `mekanism:combining` turns `8× #c:raw_materials/lead` + `1× #c:cobblestones/{normal,deepslate}` into `alltheores:{lead_ore,deepslate_lead_ore}` (jar targeted `tfmg:` ores). |
| Andesite alloy (1) | `mekanism_tfmg_compat:andesite_alloy` | `mekanism:combining` turns `1× #c:nuggets/iron` + `1× minecraft:andesite` → `1× create:andesite_alloy`. |
| Sturdy sheet (1) | `mekanism_tfmg_compat:sturdy_sheet` | `mekanism:injecting` turns `1× #c:dusts/obsidian` + `5 mB/t` `#mekanism:water_vapor` (`per_tick_usage: true`) → `1× create:sturdy_sheet`. |
| Raw lead block swap (1 active, 1 dropped) | `mekanism_tfmg_compat:raw_lead_block_{mekanism,tfmg}` | `raw_lead_block_mekanism` survives as a no-op (`#c:storage_blocks/raw_lead` → `alltheores:raw_lead_block`); `raw_lead_block_tfmg` is dropped in runtime. |
| Steel block (1 dropped) | `mekanism_tfmg_compat:steel_block` | `9× tfmg:steel_ingot` → `tfmg:steel_block`; dropped in runtime (replaced by unified steel block recipes from other mods). |

### Overridden recipes by namespace (92 non-empty + 14 empty)

- **`mekanism` (76 recipe files: 69 non-empty + 7 empty):**
  - **Progression gates (core machines):**
    - `mekanism:steel_casing`: `tfmg:steel_casing` center, `4× #c:plates/obsidian` (jar: `create:sturdy_sheet`), `4× #c:ingots/steel`. Replaces base Mekanism's glass + osmium + steel recipe.
    - `mekanism:metallurgic_infuser`: `mekanism:steel_casing` center, `6× #c:plates/steel` (jar: `tfmg:heavy_plate`), `2× #c:ingots/aluminum` (jar: `tfmg:aluminum_ingot`). Replaces base Mekanism's furnace + iron + osmium + redstone recipe.
    - `mekanism:metallurgic_infusing/alloy/infused`: `1× create:andesite_alloy` + `10` `#mekanism:redstone` → `1× mekanism:alloy_infused` (replaces copper ingot).
    - `mekanism:antiprotonic_nucleosynthesizer`: 5×5 `create:mechanical_crafting` requiring `5× tfmg:plastic_block`, `2× mekanism:sps_port`, `4× mekanism:alloy_atomic`, `4× mekanism:ultimate_control_circuit`, `4× mekanism:pellet_antimatter`, and `1` each of Ultimate Infusing, Injecting, and Combining Factories.
  - **Control circuits (3 active, 3 suppressed):** `mekanism:control_circuit/infused_{advanced,elite,ultimate}` are empty (suppressed). Shaped recipes replace `ACA` with:
    - `advanced`: `2× #c:ingots/tin` + `2× #mekanism:alloys/infused` + `#c:circuits/basic`
    - `elite`: `2× #c:ingots/aluminum` (jar: `tfmg:aluminum_ingot`) + `2× #mekanism:alloys/reinforced` + `#c:circuits/advanced`
    - `ultimate`: `4× #c:ingots/bronze` + `2× mekanism:hdpe_sheet` + `2× #mekanism:alloys/atomic` + `#c:circuits/elite`
  - **Tier installers (4):** Changed to require the previous tier installer in the center (instead of planks): `basic` uses `4× create:andesite_alloy` + `2× #c:ingots/aluminum` + `2× #mekanism:alloys/basic` + `#c:circuits/basic`; `advanced` adds `#c:ingots/iron`; `elite` adds `tfmg:plastic_sheet`; `ultimate` adds `mekanism:hdpe_sheet`.
  - **Factories (36 `mekanism:mek_data` recipes):** All 9 factory types × 4 tiers (`basic`, `advanced`, `elite`, `ultimate`) are simplified from base Mekanism's 3×3 pattern (`ACA / IPI / ACA`) to a 2-slot `PU` pattern: previous machine/factory + matching Tier Installer.
  - **Sequenced assembly (`teleportation_core` + 7 upgrades):**
    - `mekanism:teleportation_core` (1 loop): `tfmg:industrial_aluminum_casing` → deploy `ultimate_control_circuit` → deploy `tfmg:accumulator` → deploy `tfmg:circuit_board` → deploy `ultimate_tier_installer` → fill `1000 mB tfmg:molten_plastic` → deploy `ingot_refined_obsidian`.
    - `mekanism:upgrade/{anchor,chemical,energy,filter,muffling,speed,stone_generator}`: start from `#c:ingots/cast_iron` (`loops: 2` for `energy` and `speed`, `1` for others), deploy dust/core + `alloy_reinforced` (plus `water` and `lava` filling for `stone_generator`), then press.
  - **Lead & steel processing (17 files: 13 non-empty, 4 empty):** Empty/suppressed: `nuggets/steel`, `processing/lead/ingot/from_nuggets`, `processing/lead/nugget/from_ingot`, `processing/steel/ingot/from_nuggets`. Runtime drops 9 more as duplicates (`lead/ingot/{from_block,from_dust_*,from_raw_*}`, `lead/ore/*`, `steel/ingot/from_dust_*`). Surviving in runtime: `lead/ingot/from_ore_{blasting,smelting}` (→ `alltheores:lead_ingot`), plus the broken plate↔block recipes `storage_blocks/steel`, `processing/steel/ingot/from_block`, and `processing/lead/storage_blocks/from_ingots` noted under Problems found.
- **`mekanismgenerators` (5 files, all active):**
  - `generator/heat`: replaces planks with `2× #c:plates/steel` (`tfmg:heavy_plate`).
  - `generator/wind`: 4-row `create:mechanical_crafting` using `3× tfmg:aluminum_sheet`, `create:mechanical_bearing`, `mekanism:steel_casing`, `mekanism:basic_energy_cube`, `2× mekanism:alloy_infused`.
  - `generator/gas_burning`: `2× #c:plates/steel`, `elite_control_circuit`, `2× electrolytic_core`, `advanced_induction_cell`, `2× steel_casing`, `tfmg:heavy_cable_hub`.
  - `fission_reactor/fuel_assembly`: 4-row `create:mechanical_crafting` using `6× tfmg:steel_pipe`, `2× #c:storage_blocks/lead`, `2× alloy_atomic`, `2× elite_chemical_tank`.
  - `fission_reactor/control_rod_assembly`: `6× #c:ingots/lead`, `#c:circuits/ultimate`, `steel_casing`, `fission_fuel_assembly`.
- **`mekanismtools` (7 files, all active):**
  - `steel/tools/{axe,hoe,pickaxe,shovel,sword}`: use `#c:plates/steel` (jar: `tfmg:heavy_plate`) instead of steel ingots.
  - `steel/nugget_from_{blasting,smelting}`: recycle all 10 `mekanismtools:steel_*` armor/tool/paxel items into `alltheores:steel_nugget` (jar: `tfmg:steel_nugget`).
- **`tfmg` (15 files: 10 active, 5 empty):**
  - Suppresses `tfmg:crafting/materials/steel_{axe,hoe,pickaxe,shovel,sword}` (empty JSONs) so `mekanismtools` steel tools are the crafted set.
  - Runtime drops `lead_block_from_compacting`, `lead_ingot_from_decompacting`, and `steel_ingot_from_decompacting` as duplicates.
  - Updates `compacting/bitumen`, `crushing/sulfur`, `mixing/gunpowder`, `mixing/n_semiconductor`, `vat_machine_recipe/rubber`, `vat_machine_recipe/sulfuric_acid`, and `crafting/materials/zinc_grenade` to use `#c:dusts/sulfur` and output unified `alltheores:sulfur` (jar: `mekanism:dust_sulfur`).
- **`create` (3 files: 1 active, 2 empty):**
  - Suppresses `create:{blasting,smelting}/ingot_lead_compat_mekanism` (empty JSONs).
  - Overrides `create:splashing/mekanism/crushed_raw_lead` (jar outputs `9× tfmg:lead_nugget`; runtime has `9× alltheores:lead_nugget` + `2× alltheores:zinc_nugget` at 50% chance).

### Worldgen overrides (2 files, both active)

- `data/mekanism/worldgen/configured_feature/ore_lead_normal.json` and `ore_lead_normal_retrogen.json` replace Mekanism's lead ore targets with `tfmg:lead_ore` (stone) and `tfmg:deepslate_lead_ore` (deepslate). Both configured features match `.cache/mod-reference/runtime/configured_features.json` and remain referenced by `placed_features.json` (`mekanism:ore_lead_normal` and `mekanism:ore_lead_normal_retrogen`).

## Technical behaviour

- `net.akaciobahno.mekanism_tfmg_compat.Mekanism_TFMG_Compat` registers empty `commonSetup`, `addCreative`, `onServerStarting`, and `ClientModEvents.onClientSetup` handlers and adds no runtime code, mixins, or configs. All behaviour is delivered through `data/`.

## Integrations

- Requires [mekanism](mekanism.md) (`>= 1.21.1-10.7.15.81`) and [create-industry](create-industry.md) (`tfmg >= 1.1.0`).
- Optionally integrates with [mekanism-generators](mekanism-generators.md) (`>= 1.21.1-10.7.17.83`, installed) and `mekanismtools` (`>= 1.21.1-10.7.15.81`, installed).
- Uses [create](create.md) recipe types (`mechanical_crafting`, `sequenced_assembly`, `mixing`, `crushing`, `compacting`, `splashing`).
- Interacts heavily with Almost Unified (output/tag unification and duplicate removal) and [ars-unification](ars-unification.md) (1 mirrored crushing recipe).
- Steel/lead block decompacting exploits involve [createnuclear](createnuclear.md), `alloyed`, `reinhardtshbm`, and `theoreticalsciences`.

## Needs a runtime test

- Confirm in-game that Create's Sequenced Assembly belt handles `mekanism:teleportation_core` and the 7 `mekanism:upgrade/*` recipes cleanly despite using the final item as `transitional_item` (specifically checking whether step 1 accepts the base input item and whether incomplete loops preserve progress).
- Confirm that Mekanism's `ore_lead_normal` worldgen spawns `tfmg:lead_ore` / `tfmg:deepslate_lead_ore` as intended without missing drops or tag issues (`tfmg:lead_ore` is present in `#c:ores/lead`).
- Confirm the `create:mixing` fluid conversions between Mekanism and TFMG `ethene`/`ethylene`, `hydrogen`, and `sulfuric_acid` actually accept piped Mekanism chemical fluid forms in-world.

## Evidence

- `pack/mods/mekanism-the-factory-must-grow-compatibility.pw.toml` — `mekanism_tfmg_compat-0.4-1.21.1.jar`, `sha1:c9d5b74e44335f32014feac0b42eed35df1f184a`, CurseForge project `1087826`, file `8334108`, `side = "both"`.
- Jar metadata: `META-INF/neoforge.mods.toml`, full zip listing (208 entries, 134 data JSONs: 14 empty, 118 non-empty recipes, 2 worldgen configured features).
- Decompiled source: `.cache/mod-reference/src/mekanism-the-factory-must-grow-compatibility/main/net/akaciobahno/mekanism_tfmg_compat/Mekanism_TFMG_Compat.java`.
- Compared overrides against base jars: `Mekanism-1.21.1-10.7.20.86.jar`, `MekanismGenerators-1.21.1-10.7.20.86.jar`, and `create-1.21.1-6.0.10.jar`.
- Verified final pack state against `.cache/mod-reference/runtime/{recipes,configured_features,placed_features,items,fluids,tags_item}.json` and confirmed `upgrade_gas` alias at `.cache/mod-reference/src/mekanism/main/mekanism/common/registries/MekanismItems.java:418`.
- Confirmed `tfmg:steel_casing` remains craftable via `tfmg:item_application/steel_casing` (no circular lock on `mekanism:steel_casing` / `mekanism:metallurgic_infuser`).
