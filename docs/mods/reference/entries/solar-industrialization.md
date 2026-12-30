+++
path = "mods/solar-industrialization.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Solar Industrialization

Solar Industrialization (`solar_industrialization`, `solar_industrialization-1.1.0.jar`, `both` sides, All Rights Reserved, author `MIK0os`) adds five tiers of [modern-industrialization](modern-industrialization.md) solar panels (`LV`, `MV`, `HV`, `EV`, and `SV`/Superconductor), panel upgrades and dust/cleaning mechanics, a **Solar Farm** multiblock, a Steam-age **Solar Concentrator** multiblock, and `solar_industrialization:process_water`. It registers **28** runtime items (`1` empty-obtain row: `solar_industrialization:process_water_bucket`, produced as fluid `solar_industrialization:process_water` by the Solar Farm and tagged under `#c:buckets`).

Required dependencies: `neoforge` `[21.1,22)`, `minecraft` `[1.21.1]`, `modern_industrialization` `[2.4,)`, `guideme` `[21.1,)`. Optional dependency: `jade` `[1.0,)`. Note `META-INF/neoforge.mods.toml` still reports `version="1.0.0"` inside the `1.1.0` jar, and ships `0` mixins. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no config file shipped, no KubeJS or quest references).
- **Cross-mod tag usage:** `solar_industrialization:process_water_bucket` is registered in `#c:buckets`, making it satisfy `industrialforegoingextra:shaped/big_dissolution_chamber` (`docs/mods/reference/data/solar-industrialization.tsv`).
- **Guidebook:** Ships 12 GuideME markdown files under `assets/solar_industrialization/si_guidebook/` (`concentrator.md`, `modpack.md`, `pollution.md`, etc.).
- **No mixins:** Zero mixin configs in jar.
- **Server config defaults** (`.cache/mod-reference/server-config/solar_industrialization-server.toml`, no pack override):
  - `[panels]`: LV `16` EU/t (`3,200` EU buffer), MV `64` EU/t (`12,800`), HV `256` EU/t (`51,200`), EV `1,024` EU/t (`102,400`), SV `4,096` EU/t (`512,000`).
  - `[sunlight]`: `rain_output_percent = 50`, `thunder_output_percent = 5`, `altitude_bonus_percent = 25` (full bonus at Y `256`), `dimension_output_percent = []` (dimensions without sky light produce `0`).
  - `[biomes]`: `hot_biome_output_percent = 120`, `cold_biome_output_percent = 85`, `biome_output_overrides = ["#c:is_desert=125", "#c:is_icy=75"]`.
  - `[dirt]`: `days_to_dirty_normal = 10.0`, `days_to_dirty_harsh = 2.0`, `rain_days_to_clean = 2.0`, `thunder_days_to_clean = 1.0` (1 day = 20 minutes).
  - `[upgrades]`: `basic_energy_upgrade_percent = 10`, `advanced_energy_upgrade_percent = 20`, `turbo_energy_upgrade_percent = 30`; `basic_filter_percent = 20`, `advanced_filter_percent = 50`, `turbo_filter_percent = 70`; `tracker_eu_per_tick = 2`.
  - `[concentrator]`: `steam_per_mirror = 4.0` mB/t per mirror at noon in clear weather (`4` mB steam per `1` mB water).

## Technical behaviour

- **Solar Panel tick (`SolarPanelBlockEntity`):**
  - Requires clear sky above `pos.above()` (or a block in `#solar_industrialization:panel_covers`: `#minecraft:impermeable`, optional `#c:glass_blocks`/`#c:glass_panes`), skylight dimension, and `dayTime % 24000 < 12000`.
  - **Energy upgrades** multiply exponentially up to 4 stacked in slot 3 (`Math.pow(base, Math.min(count, 4))`), e.g. 4× Turbo (`1.3^4 ≈ 2.86×`). **Filters** (slot 4) scale pollution rate. **Redstone Control Module** (slot 2) disables generation and tracking on redstone signal.
  - **Tracker** (slot 1, `SolarTrackerItem`) drains `tracker_eu_per_tick` (default `2` EU/t) from its internal battery while sunlight > 0 to maintain morning/evening output.
  - **Pollution & cleaning:** Accumulates `0..1` (displayed as blockstate `DIRT` `0..4`). Rain/thunder washes panels automatically; brushes (`SoftBrushItem`, `ElectricSoftBrushItem`) clean `10%` (`0.1F`) per use only while `wetTicks > 0` (100 ticks after applying a water bucket). `ElectricSoftBrushItem` holds `3,200` EU (`10` EU per use; Shift+RMB an energy storage to charge).
  - **Output:** Pushes EU via `EnergyApi.SIDED` from its facing face.
- **Solar Farm (`SolarFarmControllerBlockEntity` & `SolarFarmStructure`):** Joins a field of same-tier panels (`depth` `1..11`, odd `width` `1..7`). Automatic cleaning uses `10` mB water per clean tick (`ITEM_CLEAN_RATE = 0.004F` with `solar_industrialization:panel_cleaner` / MI `robot_arm` in input) and outputs `1` mB `solar_industrialization:process_water` per `100` mB water accumulated. Accepts non-bronze MI fluid input/output hatches and matching-tier `modern_industrialization:<tier>_energy_output_hatch`.
- **Solar Concentrator (`SolarConcentratorBlockEntity` & `SolarConcentratorStructure`):** Steam-age multiblock (`3×3` up to `11×11`) made of `modern_industrialization:bronze_plated_bricks` (or MI fluid input/output hatches) on the bottom, `modern_industrialization:bronze_tank` in the middle, and `solar_industrialization:solar_mirror` on top. Converts water into `modern_industrialization:steam` at `4:1` (`steam_per_mirror = 4.0` mB/t per mirror at peak sun).
- **Fluid (`ModFluids`):** `solar_industrialization:process_water` (density `1100`, viscosity `1200`, temp `300`, tinted vanilla water textures). Centrifuging `1,000` mB (`solar_industrialization:process_water_centrifuge`, `4` EU/t, `600` ticks) yields `14× minecraft:quartz`, `11× modern_industrialization:coal_tiny_dust`, `50%` `2× alltheores:aluminum_nugget`, and `25%` `1× modern_industrialization:stainless_steel_nugget`.
- **Biome & item tags:** `#solar_industrialization:dry_biomes`, `cold_biomes`, `mild_biomes`, `#c:tools/brush` (3 brushes), `#c:buckets` (`process_water_bucket`), `#minecraft:mineable/pickaxe` (8 blocks), `#minecraft:needs_stone_tool` (6 blocks).
- **Lang:** 150 keys (22 tooltip/description/message keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Solar panels (5) | `solar_industrialization:lv_solar_panel` | LV (`CableTier.LV`): default `16` EU/t, `3,200` EU buffer. MI Assembler + mined. |
| Solar panels (5) | `solar_industrialization:mv_solar_panel` | MV (`CableTier.MV`): default `64` EU/t, `12,800` EU buffer. MI Assembler + mined. |
| Solar panels (5) | `solar_industrialization:hv_solar_panel` | HV (`CableTier.HV`): default `256` EU/t, `51,200` EU buffer. MI Assembler + mined. |
| Solar panels (5) | `solar_industrialization:ev_solar_panel` | EV (`CableTier.EV`): default `1,024` EU/t, `102,400` EU buffer. MI Assembler + mined. |
| Solar panels (5) | `solar_industrialization:sv_solar_panel` | SV (`CableTier.SUPERCONDUCTOR`): default `4,096` EU/t, `512,000` EU buffer. MI Assembler + mined. |
| Solar components (5) | `solar_industrialization:lv_solar_component` | Crafting component for `lv_solar_panel` (MI Assembler). |
| Solar components (5) | `solar_industrialization:mv_solar_component` | Crafting component for `mv_solar_panel` (MI Assembler). |
| Solar components (5) | `solar_industrialization:hv_solar_component` | Crafting component for `hv_solar_panel` (MI Assembler). |
| Solar components (5) | `solar_industrialization:ev_solar_component` | Crafting component for `ev_solar_panel` (MI Assembler). |
| Solar components (5) | `solar_industrialization:sv_solar_component` | Crafting component for `sv_solar_panel` (MI Assembler). |
| Multiblock blocks (3) | `solar_industrialization:solar_farm_controller` | Solar Farm controller (MI Assembler + mined). |
| Multiblock blocks (3) | `solar_industrialization:solar_concentrator` | Solar Concentrator controller (shaped + mined). |
| Multiblock blocks (3) | `solar_industrialization:solar_mirror` | Mirror roof block for Solar Concentrator (shaped + mined). |
| Energy upgrades (3) | `solar_industrialization:basic_energy_upgrade` | `+10%` output, stacks up to `4×` multiplicatively (MI Assembler). |
| Energy upgrades (3) | `solar_industrialization:advanced_energy_upgrade` | `+20%` output, stacks up to `4×` multiplicatively (MI Assembler). |
| Energy upgrades (3) | `solar_industrialization:turbo_energy_upgrade` | `+30%` output, stacks up to `4×` multiplicatively (MI Assembler). |
| Dust filters (3) | `solar_industrialization:basic_solar_filter` | `-20%` pollution accumulation rate (MI Assembler). |
| Dust filters (3) | `solar_industrialization:advanced_solar_filter` | `-50%` pollution accumulation rate (MI Assembler). |
| Dust filters (3) | `solar_industrialization:turbo_solar_filter` | `-70%` pollution accumulation rate (MI Assembler). |
| Tracker (1) | `solar_industrialization:solar_tracker` | Holds a battery; drains `2` EU/t during sunlight to maintain morning/evening output (MI Assembler). |
| Brushes & cleaner (4) | `solar_industrialization:soft_brush` | Durability `64`; cleans `10%` pollution from wet panels (`#c:tools/brush`, MI Assembler). |
| Brushes & cleaner (4) | `solar_industrialization:bronze_soft_brush` | Durability `256`; cleans `10%` pollution from wet panels (`#c:tools/brush`, MI Assembler). |
| Brushes & cleaner (4) | `solar_industrialization:electric_soft_brush` | `3,200` EU buffer, `10` EU/use; cleans `10%` pollution from wet panels (`#c:tools/brush`, MI Assembler). |
| Brushes & cleaner (4) | `solar_industrialization:panel_cleaner` | Durability `1,024`; automatic cleaning consumable for Solar Farm controller (MI Assembler). |
| Materials & fluid (4) | `solar_industrialization:hot_tempered_glass` | Intermediate from MI Blast Furnace; cooled to `tempered_glass`. |
| Materials & fluid (4) | `solar_industrialization:tempered_glass` | Intermediate from MI Vacuum Freezer; used in all 5 solar components. |
| Materials & fluid (4) | `solar_industrialization:polyethylene_sheet` | Intermediate from MI Centrifuge; used in panels and upgrades. |
| Materials & fluid (4) | `solar_industrialization:process_water_bucket` | Bucket of `solar_industrialization:process_water` (`#c:buckets`); no direct recipe (fluid output of Solar Farm, centrifuges into quartz/coal/Al/stainless nuggets). |

## Integrations

- **Required dependencies:** [modern-industrialization](modern-industrialization.md) (`CableTier`, `EnergyApi`, hatches, steam, bronze bricks/tanks, machine recipes) and [guideme](guideme.md) (12-page guidebook).
- **Optional dependency:** [jade](jade.md) (`SolarJadePlugin`, `SolarPanelJadeProvider`).
- **JEI:** `SolarJeiPlugin` registers JEI integration on the client.
- **Cross-mod recipes:** `process_water_centrifuge` outputs `alltheores:aluminum_nugget` (`50%`); `#c:buckets` matches `industrialforegoingextra:shaped/big_dissolution_chamber`.

## Needs a runtime test

- None.

## Evidence

- Jar metadata & data: `solar_industrialization-1.1.0.jar` (`META-INF/neoforge.mods.toml`, `data/solar_industrialization/tags/`, `data/c/tags/`, `data/minecraft/tags/`).
- Decompiled source: `.cache/mod-reference/src/solar-industrialization/main/com/solarindustrialization/` (`blockentity/SolarPanelBlockEntity.java`, `blockentity/SolarConcentratorBlockEntity.java`, `multiblock/SolarFarmControllerBlockEntity.java`, `multiblock/SolarFarmStructure.java`, `multiblock/SolarConcentratorStructure.java`, `item/SoftBrushItem.java`, `item/ElectricSoftBrushItem.java`, `registration/ModItems.java`, `registration/ModFluids.java`).
- Config defaults: `.cache/mod-reference/server-config/solar_industrialization-server.toml`.
- Runtime data: `docs/mods/reference/data/solar-industrialization.tsv` (28 rows), `.cache/mod-reference/runtime/recipes.json` (`solar_industrialization:process_water_centrifuge`).
