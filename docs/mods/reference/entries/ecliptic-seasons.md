+++
path = "mods/ecliptic-seasons.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Ecliptic Seasons

Ecliptic Seasons (`eclipticseasons`, `EclipticSeasons-1.21.1-neoforge-0.15.6.2.jar`, `both` sides) replaces vanilla static biomes/weather with a 24-solar-term seasonal cycle, seasonal crops, greenhouses, solar weather, visual snow overlays, dynamic daylight duration, and 8 festival special days. It registers 55 TSV IDs: 17 blocks, 1 effect (`eclipticseasons:heat_stroke`), 29 items, and 8 `special-day` entries.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none. Ships 20 in-game guide files (Patchouli + GuideME `seasons_chronicle`).

## In this pack

- **Load-fix biome tags (`pack/global_packs/required_data/lead-leylines-load-fixes/data/eclipticseasons/tags/worldgen/biome/`):** 6 tag overrides (`{arid,monsoonal,rainless}.json` and `rain/{arid,monsoonal,rainless}.json`) marking optional biomes (e.g. `terralith:gravel_desert`) `"required": false`.
- **Pack rules (`docs/mods/rules.md:17,65`):**
  - Do **not** install Serene Seasons alongside Ecliptic Seasons + the Serene Seasons API stub.
  - Keep MoreCulling `leavesCullingMode = "DEFAULT"` (`"FAST"` culls snowy leaf overlays between touching leaves).
- **Startup config (`.cache/mod-reference/server-config/eclipticseasons-startup.toml`):** `ExtraSnowDefinitions = false`.
- **Common config (`.cache/mod-reference/server-config/eclipticseasons-common.toml`):**
  - **Core & seasons:** `SeasonalSimulationLevel = "AGRICULTURE"`, `LastingDaysOfEachTerm = 7` (24 terms = `168` Minecraft days/year), `InitialSolarTermIndex = 4`, `ValidDimensions = ["minecraft:overworld"]`, `DynamicDaylightDuration = true`, `EnableInform = true`, `BiomeBasedLocalCalendar = false`, `RealWorldSolarTerms = false`, `ForceServerConfig = true`.
  - **Weather & temperature:** `UseSolarWeather = true`, `AlternatingWeatherModel = true`, `NoRainInDeserts = false`, `HeatStroke = true`, `IceAndSnow = false`, `IceAndSnowMelt = false`, `WaterFreezesInFrozenBiomes = true`, `SnowKeepInSnowyBiomes = true`.
  - **Snow overlays:** `SnowyWinter = true`, `SnowyTree = true`, `SnowInWorld = false`, `NotSnowyNearGlowingBlock = true` (light ≥ `10`), `SnowfallTiming = "REGIONAL"`, `ChangeMapColorIfSnowy = false`, `ChangeMapColorMapItem = true`.
  - **Crops & greenhouses:** `EnableSeasonalCrop = true`, `EnableCropHumidityControl = false`, `RestrictBoneMeal = true`, `BoneMealConsumeOnFailure = true`, `ForceCompatMode = true`, `ForceCompatCropLeafWithering = true`, `GreenHouseMaxRadius = 32`, `GreenHouseMaxHeight = 10`, `GreenHouseCheckMode = "FULL"`, `SeasonCoreRange = 15`, `HumidityTankRange = 4.5`, `WanderingTraderSellsGreenhouseEssence = true`.
  - **Animals & compat:** `EnableSeasonalBreed = false`, `EnableSeasonalBee = false`, `EnableSeasonalFishing = false`, `SereneSeasonsCropTag = true` (`SereneSeasonsCropTagIgnoreSapling = true`, `SereneSeasonCropTagBasedHumidity = true`), `FixBiomePrecipitation = true`, `ShowCropGrowthInfoInProbe = true`.
- **Empty `obtain` items (3 in TSV):**
  - `eclipticseasons:hyetometer` and `eclipticseasons:thermometer`: recipes are gated by `eclipticseasons:seasonal_simulation_level` = `"survival"` (`SeasonalSimulationLevel` is `"AGRICULTURE"` in this pack).
  - `eclipticseasons:ice_wand`: no recipe or loot table in jar (creative/admin tool).

### Problems found

- **Doc drift:** `docs/mods/content.md:71` still cites `0.15.2.1`, whereas `0.15.6.2` is installed.
- **Heavy mixin surface:** `eclipticseasons.mixins.json` injects `34` common + `56` client mixins across chunk rendering, biomes, weather, models, and 6 renderer compatibility layers.
- **Bone meal consumed on seasonal failure:** `RestrictBoneMeal = true` + `BoneMealConsumeOnFailure = true` + `ForceCompatMode = true` means out-of-season bone meal fails and is consumed even on untagged crops (with a failure message).
- **Commented placeholder URLs:** `META-INF/neoforge.mods.toml` retains commented `example.invalid` URLs.

## Technical behaviour

- **Mixins (`eclipticseasons.mixins.json`):** `34` common (biome, block state, chunk section/paletted container, weather command, entity/player, dimension/level time, surface system, data/registry ops, bee/breed/cow/fishing) and `56` client (biome/block colors, chunk/model rendering, signs, music, plus compat mixins for Sodium, Embeddium, Iris, Distant Horizons, Fabric Renderer Indigo, and OptiFine).
- **Data folders:** 272 `eclipticseasons/eclipticseasons` files, 68 advancements, 50 biome tags, 39 loot tables, 28 season definitions, 25 recipes, 20 weather special effects, 4 NeoForge data maps.
- **Lang:** 955 keys (`250` tooltip/description/message/advancement keys).

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effect | `eclipticseasons:heat_stroke` | Applied in hot biomes during Summer noon (`HeatStroke = true`). |
| Special days (8) | `eclipticseasons:{chinese_valentines_day,christmas,easter,flower_festival,mid_autumn,new_year,spring_festival,spring_outing}` | Registry `eclipticseasons:special_days`. |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Blocks (17) | `eclipticseasons:{block_in_copper_grate_block,block_in_exposed_copper_grate_block,block_in_oxidized_copper_grate_block,block_in_weathered_copper_grate_block,ice_cauldron,season_quest_ceiling_hanging_sign,season_quest_wall_hanging_sign,snow_cauldron,snowy_block,snowy_leaves,snowy_slab,snowy_stairs,snowy_vine,waxed_block_in_copper_grate_block,waxed_block_in_exposed_copper_grate_block,waxed_block_in_oxidized_copper_grate_block,waxed_block_in_weathered_copper_grate_block}` | Humidifier copper grate variants, ice/snow cauldrons, quest hanging signs, and snowy overlay blocks. |
| Items (29) | `eclipticseasons:{autumn_greenhouse_core,autumn_greenhouse_essence,bamboo_wind_chimes,block_in_wooden_grate_block,broom,calendar,dehumidifier,greenhouse_core_container,growth_detector,humidity_tank,hyetometer,hygrometer,ice_wand,paper_wind_chimes,pinwheel_blue,pinwheel_lime,pinwheel_orange,salt_wand,season_sensor,seasonal_prayer_scroll,snowless_hometown,spring_greenhouse_core,spring_greenhouse_essence,summer_greenhouse_core,summer_greenhouse_essence,thermometer,wind_chimes,winter_greenhouse_core,winter_greenhouse_essence}` | Greenhouse cores/essences, sensors, wind chimes, pinwheels, prayer scroll, and wands; see above for the 3 empty-obtain items. |

## Integrations

- **Installed Ecliptic Seasons stack:** [ecliptic-seasons-bundles](ecliptic-seasons-bundles.md), [ecliptic-seasons-multimod-patch](ecliptic-seasons-multimod-patch.md), [serene-seasons-api-stub-ecliptic-seasons-bridge](serene-seasons-api-stub-ecliptic-seasons-bridge.md), [seasonhud](seasonhud.md).
- **Renderer & guide compatibility:** [sodium](sodium.md), [moreculling](moreculling.md) (must keep `leavesCullingMode = "DEFAULT"`), [patchouli](patchouli.md).

## Needs a runtime test

- Verify `ForceCompatMode = true` + `BoneMealConsumeOnFailure = true` feels fair with Farmer's Delight and modded crops.
- Confirm snowy leaf overlays render cleanly with MoreCulling `leavesCullingMode = "DEFAULT"` and Sodium `0.8.14-beta.2`.

## Evidence

- Jar metadata & data: `EclipticSeasons-1.21.1-neoforge-0.15.6.2.jar` (`META-INF/neoforge.mods.toml`, `eclipticseasons.mixins.json`, `data/eclipticseasons/recipe/{hyetometer,thermometer}.json`).
- Pack files: `pack/global_packs/required_data/lead-leylines-load-fixes/data/eclipticseasons/tags/worldgen/biome/`, `docs/mods/rules.md:17,65`, `docs/mods/content.md:71`.
- Configs: `.cache/mod-reference/server-config/eclipticseasons-{startup,common}.toml`.
- Runtime data: `docs/mods/reference/data/ecliptic-seasons.tsv` (55 rows).
