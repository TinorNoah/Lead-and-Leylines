+++
path = "mods/morethermalevaporation.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Mekanism: More Thermal Evaporation

Mekanism: More Thermal Evaporation (`morethermalevaporation`, `morethermalevaporation-3.2.2-1.21.1.jar`, `both` sides, MIT License, author `A8`) adds five higher-capacity Thermal Evaporation Plant tiers (`Basic`, `Advanced`, `Elite`, `Ultimate`, `Creative`) including compact single-block variants (`20` items, `87` data files, `165` asset files, `115` lang keys, `31` decompiled source files).

## In this pack

- **Build:** `morethermalevaporation-3.2.2-1.21.1.jar` (`sha1:bbc39fbf49c085e3bbe69db8879430fdc6273af3`, CurseForge `1406469` / file `9117275`, `side = "both"`, `pack/mods/morethermalevaporation.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "morethermalevaporation"`, `version = "3.2.2-1.21.1"`, `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`), `minecraft` (`[1.21.1,1.22)`, `BOTH`), and `mekanism` (`[10.7.17,]`, `BOTH`). Optional: `jei` (`[19.21.0.247,]`, `CLIENT`).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/Mekanism/more-thermal-evaporations.toml`):**
  - Temperature caps (`K`): Basic `6000.0`, Advanced `12000.0`, Elite `24000.0`, Ultimate `48000.0`, Creative `2.147483646E9`.
  - Max height: `18` blocks on all tiers; input tank capacity: `64000` mB/block (Creative `29826161` mB/block).
  - Output tank capacity (mB): Basic `20000`, Advanced `80000`, Elite `640000`, Ultimate `10240000`, Creative `2147483646`.
  - `RenderFluid = true`, `EnabledLargeType = true`, `LargeMultiplier = 6`.

### Problems found

- **Metadata hygiene:** `META-INF/neoforge.mods.toml` uses closing bracket `[10.7.17,]` / `[19.21.0.247,]` instead of open `)` on version ranges and retains commented `change.me.*` placeholder URLs.

## Resources, machines and logistics

### Thermal evaporation tiers and compact blocks (20)

| Name | ID | Notes |
|---|---|---|
| Advanced Thermal Evaporation Block | `morethermalevaporation:advanced_thermal_evaporation_block` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:advanced_thermal_evaporation_block]; mined morethermalevaporation:advanced_thermal_evaporation_block; Used in: 3: morethermalevaporation:advanced_thermal_evaporation_controller, morethermalevaporation:advanced_thermal_evaporation_valve (+1) |
| Advanced Thermal Evaporation Compact | `morethermalevaporation:advanced_thermal_evaporation_compact` | Obtain: recipe mekanism:mek_data×1 [morethermalevaporation:advanced_thermal_evaporation_compact]; mined morethermalevaporation:advanced_thermal_evaporation_compact; Used in: 1: morethermalevaporation:elite_thermal_evaporation_compact |
| Advanced Thermal Evaporation Controller | `morethermalevaporation:advanced_thermal_evaporation_controller` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:advanced_thermal_evaporation_controller]; mined morethermalevaporation:advanced_thermal_evaporation_controller; Used in: 1: morethermalevaporation:elite_thermal_evaporation_controller |
| Advanced Thermal Evaporation Valve | `morethermalevaporation:advanced_thermal_evaporation_valve` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:advanced_thermal_evaporation_valve]; mined morethermalevaporation:advanced_thermal_evaporation_valve; Used in: 1: morethermalevaporation:elite_thermal_evaporation_valve |
| Basic Thermal Evaporation Block | `morethermalevaporation:basic_thermal_evaporation_block` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:basic_thermal_evaporation_block]; mined morethermalevaporation:basic_thermal_evaporation_block; Used in: 3: morethermalevaporation:advanced_thermal_evaporation_block, morethermalevaporation:basic_thermal_evaporation_controller (+1) |
| Basic Thermal Evaporation Compact | `morethermalevaporation:basic_thermal_evaporation_compact` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:basic_thermal_evaporation_compact]; mined morethermalevaporation:basic_thermal_evaporation_compact; Used in: 1: morethermalevaporation:advanced_thermal_evaporation_compact |
| Basic Thermal Evaporation Controller | `morethermalevaporation:basic_thermal_evaporation_controller` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:basic_thermal_evaporation_controller]; mined morethermalevaporation:basic_thermal_evaporation_controller; Used in: 1: morethermalevaporation:advanced_thermal_evaporation_controller |
| Basic Thermal Evaporation Valve | `morethermalevaporation:basic_thermal_evaporation_valve` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:basic_thermal_evaporation_valve]; mined morethermalevaporation:basic_thermal_evaporation_valve; Used in: 1: morethermalevaporation:advanced_thermal_evaporation_valve |
| Creative Thermal Evaporation Block | `morethermalevaporation:creative_thermal_evaporation_block` | Obtain: mined morethermalevaporation:creative_thermal_evaporation_block |
| Creative Thermal Evaporation Compact | `morethermalevaporation:creative_thermal_evaporation_compact` | Obtain: mined morethermalevaporation:creative_thermal_evaporation_compact |
| Creative Thermal Evaporation Controller | `morethermalevaporation:creative_thermal_evaporation_controller` | Obtain: mined morethermalevaporation:creative_thermal_evaporation_controller |
| Creative Thermal Evaporation Valve | `morethermalevaporation:creative_thermal_evaporation_valve` | Obtain: mined morethermalevaporation:creative_thermal_evaporation_valve |
| Elite Thermal Evaporation Block | `morethermalevaporation:elite_thermal_evaporation_block` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:elite_thermal_evaporation_block]; mined morethermalevaporation:elite_thermal_evaporation_block; Used in: 3: morethermalevaporation:elite_thermal_evaporation_controller, morethermalevaporation:elite_thermal_evaporation_valve (+1) |
| Elite Thermal Evaporation Compact | `morethermalevaporation:elite_thermal_evaporation_compact` | Obtain: recipe mekanism:mek_data×1 [morethermalevaporation:elite_thermal_evaporation_compact]; mined morethermalevaporation:elite_thermal_evaporation_compact; Used in: 1: morethermalevaporation:ultimate_thermal_evaporation_compact |
| Elite Thermal Evaporation Controller | `morethermalevaporation:elite_thermal_evaporation_controller` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:elite_thermal_evaporation_controller]; mined morethermalevaporation:elite_thermal_evaporation_controller; Used in: 1: morethermalevaporation:ultimate_thermal_evaporation_controller |
| Elite Thermal Evaporation Valve | `morethermalevaporation:elite_thermal_evaporation_valve` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:elite_thermal_evaporation_valve]; mined morethermalevaporation:elite_thermal_evaporation_valve; Used in: 1: morethermalevaporation:ultimate_thermal_evaporation_valve |
| Ultimate Thermal Evaporation Block | `morethermalevaporation:ultimate_thermal_evaporation_block` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:ultimate_thermal_evaporation_block]; mined morethermalevaporation:ultimate_thermal_evaporation_block; Used in: 3: morethermalevaporation:basic_thermal_evaporation_compact, morethermalevaporation:ultimate_thermal_evaporation_controller (+1) |
| Ultimate Thermal Evaporation Compact | `morethermalevaporation:ultimate_thermal_evaporation_compact` | Obtain: recipe mekanism:mek_data×1 [morethermalevaporation:ultimate_thermal_evaporation_compact]; mined morethermalevaporation:ultimate_thermal_evaporation_compact |
| Ultimate Thermal Evaporation Controller | `morethermalevaporation:ultimate_thermal_evaporation_controller` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:ultimate_thermal_evaporation_controller]; mined morethermalevaporation:ultimate_thermal_evaporation_controller; Used in: 1: morethermalevaporation:basic_thermal_evaporation_compact |
| Ultimate Thermal Evaporation Valve | `morethermalevaporation:ultimate_thermal_evaporation_valve` | Obtain: recipe crafting_shaped×1 [morethermalevaporation:ultimate_thermal_evaporation_valve]; mined morethermalevaporation:ultimate_thermal_evaporation_valve; Used in: 1: morethermalevaporation:basic_thermal_evaporation_compact |

## Technical behaviour

- Each tier provides a multiblock block, controller, valve, and compact unit, scaling temperature-multiplier cap and output tank capacity cleanly above vanilla Mekanism's Thermal Evaporation Plant.

## Integrations

- **Required:** [Mekanism](mekanism.md).
- **Optional:** [Just Enough Items (JEI)](jei.md).

## Evidence

- `pack/mods/morethermalevaporation.pw.toml` (`morethermalevaporation-3.2.2-1.21.1.jar`, sha1 `bbc39fbf49c085e3bbe69db8879430fdc6273af3`, CurseForge `1406469` / `9117275`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and runtime `.cache/mod-reference/server-config/Mekanism/more-thermal-evaporations.toml`.
- `docs/mods/reference/data/morethermalevaporation.tsv` (`20` rows).
