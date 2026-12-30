+++
path = "mods/big-lost-city.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Big Lost City - Apocalyptic Structures!

Big Lost City (`big_lost_city`, `big_lost_city-1.0.1-neoforge-1.21.1.jar`, `both` sides) adds 42 standalone modern and apocalyptic city ruins (skyscrapers, houses, powerplant, warehouse, store, ferris wheel, cars, tents, shipping containers, and debris props). It registers 42 TSV structures (backed by 76 structure NBTs, 43 template pools, and 6 loot tables) with no items, blocks, entities, or mixins.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **Datapack override (`pack/global_packs/required_data/lead-leylines-big-lost-city/`):**
  - Widens the 13 major buildings (`blackskyscraper`, `redskyscraper`, `tallskyscraper`, `ruinedskyscraper`, `ruinedblackskyscraper`, `ruindedredskyscraper`, `house_1`, `house_2`, `house_3`, `powerplant`, `warehouse`, `store_1`, `ferriswheel`) from vanilla-only plains lists to `#c:is_plains` (`26` biomes in `big-lost-city.tsv`).
  - Lowers their pre-Structurify `structure_set` spacing/separation to `24/12` (`48/24` runtime after Structurify `2.0x`), overriding the jar defaults recorded in Cristel Lib (`55/35`–`80/60`).
  - Defines tag `big_lost_city:spawn_landmarks` with 9 major landmarks: `tallskyscraper`, `blackskyscraper`, `redskyscraper`, `ruinedskyscraper`, `ruinedblackskyscraper`, `ruindedredskyscraper`, `powerplant`, `warehouse`, `store_1`.
- **Bastion Zero world spawn (`pack/kubejs/server_scripts/bastion_zero.js:184-239`):** On first world load (`ll_big_lost_city_spawn_set` flag, `gameTime === 0`), searches within `100` chunks of `(0, 0)` for the nearest `big_lost_city:spawn_landmarks` structure, builds Bastion Zero beside it, sets world spawn and `spawnRadius 0`, and raises the Bastion Zero ward. Falls back to default spawn if no landmark is found.
- **Cristel Lib config (`.cache/mod-reference/server-config/cristellib/big_lost_city/`):** All 42 structures enabled in `structure_toggle_config.json5`; `structure_placement_config.json5` holds the jar's pre-override spacings (the 13 major buildings are superseded by `lead-leylines-big-lost-city/`).
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles runtime spacings (`24/12` → `48/24` for the 13 major buildings; `40/30` → `80/60` for `bigshippingcontainer`; `45/25` → `90/50` for cars/tents/`smallshippingcontainer`; `45/30` → `90/60` for `deco_*`).

### Problems found

- **Upstream ID typo:** `big_lost_city:ruindedredskyscraper` is misspelled (`ruinded` instead of `ruined`); pack overrides and `spawn_landmarks` must keep the misspelled ID.
- **Doc drift:** `docs/mods/worldgen.md:71` references the old script filename `pack/kubejs/server_scripts/big_lost_city_spawn.js` (now folded into `pack/kubejs/server_scripts/bastion_zero.js`).
- **29 props/containers stay vanilla-biome-only:** `car_1..10`, `deco_1..14`, `tent_1..3`, `bigshippingcontainer`, and `smallshippingcontainer` are not widened by `lead-leylines-big-lost-city/` (`1`, `6`, or `19` vanilla biomes) and keep large runtime spacings (`80/60`–`90/60`).

## Technical behaviour

- **Mixins:** None.
- **Code footprint:** 2 Java classes (`biglostcity/BigLostCityMod.java` decompiled). All 42 structures are standard `minecraft:jigsaw` surface structures.
- **Lang:** 0 keys.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Spawn landmarks (9) | `big_lost_city:{blackskyscraper,powerplant,redskyscraper,ruindedredskyscraper,ruinedblackskyscraper,ruinedskyscraper,store_1,tallskyscraper,warehouse}` | Tagged in `big_lost_city:spawn_landmarks`; `#c:is_plains` (`26` biomes), `24/12` override → `48/24` runtime. |
| Other major buildings (4) | `big_lost_city:{ferriswheel,house_1,house_2,house_3}` | `#c:is_plains` (`26` biomes), `24/12` override → `48/24` runtime. |
| Cars (10) | `big_lost_city:{car_1,car_10,car_2,car_3,car_4,car_5,car_6,car_7,car_8,car_9}` | `19` vanilla biomes, `90/50` runtime spacing. |
| Tents (3) | `big_lost_city:{tent_1,tent_2,tent_3}` | `19` vanilla biomes, `90/50` runtime spacing. |
| Deco props (14) | `big_lost_city:{deco_1,deco_10,deco_11,deco_12,deco_13,deco_14,deco_2,deco_3,deco_4,deco_5,deco_6,deco_7,deco_8,deco_9}` | `6` vanilla forest biomes, `90/60` runtime spacing. |
| Shipping containers (2) | `big_lost_city:{bigshippingcontainer,smallshippingcontainer}` | `minecraft:beach` only (`80/60` and `90/50` runtime spacing). |

## Integrations

- **Worldgen & spawn:** [cristel-lib](cristel-lib.md), [structurify](structurify.md). Pack KubeJS (`bastion_zero.js`) binds new-world spawn to `big_lost_city:spawn_landmarks`.

## Needs a runtime test

- Confirm new worlds consistently locate a `big_lost_city:spawn_landmarks` ruin within 100 chunks of `(0, 0)` after Structurify `2.0x` (`48/24`).
- Confirm `lead-leylines-big-lost-city/` wins over Cristel Lib's generated `structure_placement_config.json5` defaults on the 13 major buildings.

## Evidence

- Pack files: `pack/global_packs/required_data/lead-leylines-big-lost-city/` (13 `structure/`, 13 `structure_set/`, `spawn_landmarks.json`), `pack/kubejs/server_scripts/bastion_zero.js:184-239`, `pack/config/structurify.json`, `docs/mods/worldgen.md:71`.
- Jar data: `big_lost_city-1.0.1-neoforge-1.21.1.jar` (76 structure NBTs, 43 structure/structure_set/template_pool entries, 6 loot tables, 0 mixins, 0 `data/minecraft/` files).
- Configs: `.cache/mod-reference/server-config/cristellib/big_lost_city/structure_{placement,toggle}_config.json5`.
- Runtime data: `docs/mods/reference/data/big-lost-city.tsv` (42 rows).
