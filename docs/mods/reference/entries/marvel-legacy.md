+++
path = "mods/marvel-legacy.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Marvel Legacy

Marvel Legacy (`marvellegacy`, `marvellegacy-1.1.1-alpha.jar`, `both` sides) adds Spider-Man and Wolverine serums, suits crafted at the Tailoring Bench (`tailoring_bench`), 16 colored cloths, web shooters/cartridges, vials, bleed/webbed effects, and animation support. It registers 61 TSV IDs: 1 block (`tailoring_bench`), 2 mob effects (`bleed_effect`, `webbed_effect`), 7 `entity-other` effect/web entities, and 51 items.

Required dependencies: `curios`, `playeranimator`. Bundled JarJar library: `sablecompanion` (`sable-companion-common-1.21.1-1.6.0.jar`). Uses a direct CurseForge CDN URL (`allowModDistribution = false` per `docs/mods/rules.md:55`).

## In this pack

- **No pack overrides or KubeJS scripts:** No Armageddon gear locks apply to Marvel Legacy suits.
- **Common config (`.cache/mod-reference/server-config/marvellegacy-common.toml`):** `renderPowerHud = "True"`, `craftablePaperBags = "False"`.
- **Heavily modified by `integrated-superheroes`:** `integrated_superheroes-cleanup.toml` sets `legacyMerge = true`, `retireLegacyGadgets = true`, and `hideSerumCostumes = true`, and applies `Legacy*` mixins.
- **Empty `obtain` items (3 in TSV):**
  - `marvellegacy:vial_water`: filled in-world from water using `vial_empty` (`Vials.java:37-39`).
  - `marvellegacy:paper_bag`: uncraftable because `craftablePaperBags = "False"`, but spawns equipped on zombies via `MobSpawnLootEvent.java:19`.
  - `marvellegacy:sewing_kit`: consumed/checked in `TailoringBenchMenu` with no crafting recipe or loot table in the jar.

### Problems found

- **Alpha build:** Ships `marvellegacy-1.1.1-alpha.jar`.
- **Placeholder URLs in `META-INF/neoforge.mods.toml`:** Commented `example.invalid` URLs.
- **Missing recipe for `sewing_kit`:** Required/accepted by `TailoringBenchMenu`, yet has no recipe or loot entry in the jar.
- **Raw lang keys in TSV:** `bleed_effect`, `webbed_effect`, and all 7 `entity-other` entries lack English translations.

## Technical behaviour

- **Mixins (`marvellegacy.mixins.json`, `JAVA_21`):** 1 common mixin (`EntityTurnMixin`) and 4 client mixins (`HumanoidModelMixin`, `LivingEntityRendererMixin`, `ModelPartMixin`, `PlayerRendererMixin`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Visual & web entities (`entity-other`) | `marvellegacy:{blood_effect,blood_splatter_effect,web_end,web_impact,web_net_anchor,web_net_barrier,web_shot}` | 7 web-shooting and bleed visual entities. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `marvellegacy:{bleed_effect,webbed_effect}` | Bleed (Wolverine claws) and Webbed (Spider-Man web shooters). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Tailoring Bench | `marvellegacy:tailoring_bench` | Suit crafting workstation block (item ID: `marvellegacy:tailoring_bench_block`). |
| Tailoring Bench item & supplies | `marvellegacy:{tailoring_bench_block,sewing_kit,paper_bag}` | Workstation item, uncrafted sewing kit, and zombie-worn paper bag. |
| Dyed cloths | `marvellegacy:cloth_{black,blue,brown,cyan,gray,green,light_blue,light_gray,lime,magenta,orange,pink,purple,red,white,yellow}` | 16 cloth variants for Tailoring Bench suits. |
| Serums, vials & web gear | `marvellegacy:{syringe_empty,syringe_spider_powers_peter_parker,syringe_weapon_x_logan,vial_empty,vial_water,vial_web_fluid,web_cartridge,web_shooters}` | Syringes, vials, web fluid, cartridges, and shooters. |
| Spider-Man suits | `marvellegacy:spiderman_{bagman,classic,original,tasmii}_{helmet,chestplate,leggings,boots}` | 4 Spider-Man suit sets (16 items). |
| Wolverine suits | `marvellegacy:wolverine_{classic,original}_{helmet,chestplate,leggings,boots}` | 2 Wolverine suit sets (8 items). |

## Integrations

- **Required dependencies:** [curios](curios.md), [playeranimator](playeranimator.md).
- **Tightly coupled pack mods:** [integrated-superheroes](integrated-superheroes.md) (`legacyMerge`, `retireLegacyGadgets`, `hideSerumCostumes`), [marvel-superheroes](marvel-superheroes.md).

## Needs a runtime test

- Confirm how `marvellegacy:sewing_kit` is obtained in survival (or whether `integrated-superheroes` bypasses it via `legacyMerge = true`).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/marvel-legacy/main/`: `item/Vials.java:37-39`, `event/MobSpawnLootEvent.java:19`, `client/gui/menu/TailoringBenchMenu.java:116`, `Config.java:13`.
- Jar metadata: `marvellegacy-1.1.1-alpha.jar` (`marvellegacy.mixins.json`, `META-INF/neoforge.mods.toml`, bundled `sable-companion-common-1.21.1-1.6.0.jar`).
- Config: `.cache/mod-reference/server-config/marvellegacy-common.toml`.
- Runtime data: `docs/mods/reference/data/marvel-legacy.tsv` (61 rows).
