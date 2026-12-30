+++
path = "mods/irons-jewelry.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Iron's Gems 'n Jewelry

Iron's Gems 'n Jewelry (`irons_jewelry`, `irons_jewelry-1.21.1-2.0.3.jar`, `both` sides) adds a data-driven jewelcrafting system with rings and necklaces crafted from modular patterns and materials on a Jewelcrafting Station, a Jeweler villager profession, 6 gem items, Artisan Scrolls, and dynamic jewelry loot injection. It registers 51 TSV IDs: 12 items, 23 jewelry materials, 15 jewelry patterns, and 1 villager profession (`irons_jewelry:jeweler`).

Required dependencies: `atlas_api`, `curios`, `irons_lib`.

## In this pack

- **Missing-tag load fix (`pack/global_packs/required_data/lead-leylines-load-fixes/data/irons_jewelry/tags/irons_jewelry/pattern/nether_findable.json`):** Supplies an empty tag (`{"values": []}`) to clear the missing-tag load error tracked in `docs/mods/load-fixes-inventory.md:337`.
- **Server config (`.cache/mod-reference/server-config/irons_jewelry-server.toml`):** `enableDynamicJewelryLoot = true`, `jewelerHouseWeight = 2`.
- **No KubeJS or Armageddon overrides.**

### Problems found

- **Placeholder URLs in `META-INF/neoforge.mods.toml`:** Commented `example.invalid` URLs.
- **Uninstalled-mod materials registered:** Includes `allthemodium`, `unobtainium`, `vibranium`, `platinum`, and `example` as `jewelry-material` definitions (no ATM mods installed).
- **Empty `nether_findable` workaround:** `lead-leylines-load-fixes` empties `irons_jewelry:pattern/nether_findable`, so Nether pattern chest rolls rely on the jar's remaining tags/loot tables.

## Technical behaviour

- **Mixins (`irons_jewelry.mixins.json`, `JAVA_17`):** 4 common mixins (`EntityMixin`, `LivingEntityAccessor`, `VillagerMixin`, `WanderingTraderMixin`), 0 client mixins.
- **Global Loot Modifiers (11 files):** `inject_jewelry` (dynamic loot injection), 4 gem chest modifiers (`compat_generic`, `compat_wealthy`, `vanilla_generic`, `vanilla_wealthy`), 5 pattern chest modifiers (`compat_generic`, `nether`, `nether_treasure`, `stronghold`, `vanilla_generic`), and `entity_drops/piglin_barter_replacement.json` (replaces piglin barter drops with `0.25%` chance: `chanceToReplace: 0.0025`).
- **Jeweler villager trades (`SetupEvents.setupProfessionTrades`):**
  - Novice: buys `gold_ingot` (6) and `copper_ingot` (9) for emeralds; sells `trades/sell_default_jewelry`.
  - Apprentice: buys `#jeweler_buyable_gems` (6) and sells `#jeweler_sellable_gems` (4).
  - Journeyman: sells `trades/sell_basic_pattern` and `trades/sell_jewelry`.
  - Expert: sells `trades/sell_jewelry` and `#jeweler_sellable_gems` (6).
  - Master: sells `trades/sell_jewelry` and `trades/sell_advanced_pattern`.
- **Wandering Trader (`SetupEvents.addWanderingTrades`):** Adds 2× `trades/sell_jewelry` generic trades and 2× `trades/wandering_trader_sell_pattern` rare trades.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| Villager profession | `irons_jewelry:jeweler` | Spawns with Jeweler houses (`jewelerHouseWeight = 2`). |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Jewelry materials | `irons_jewelry:{allthemodium,amethyst,brass,bronze,copper,diamond,emerald,example,garnet,gold,iron,lapis,moonstone,netherite,onyx,peridot,platinum,ruby,sapphire,silver,topaz,unobtainium,vibranium}` | 23 material definitions (plus addon materials from `irons-spells-n-spellbooks` and `hazen-n-stuff`). |
| Jewelry patterns | `irons_jewelry:{amulet_of_protection,bane_ring,barbed_band,gemset_ring,haggler_ring,improved_gemset_ring,piglin_signet_ring,rhinestone_amulet,sharpshooter_loop,simple_amulet,simple_band,simple_chain,stalwart_ring,superior_gemset_ring,tearstone_ring}` | 15 ring and necklace patterns crafted via `jewelcrafting_station`. |

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Garnet | `irons_jewelry:garnet` | Gem material. |
| Jewelcrafting and You | `irons_jewelry:jewelcrafting_guide` | In-game guide item. |
| Jewelcrafting Station | `irons_jewelry:jewelcrafting_station` | Crafting station for dynamic jewelry. |
| Moonstone | `irons_jewelry:moonstone` | Gem material. |
| Invalid Jewelry (Necklace) | `irons_jewelry:necklace` | Dynamic Curios necklace item (reads data components for pattern/materials). |
| Onyx | `irons_jewelry:onyx` | Gem material. |
| Peridot | `irons_jewelry:peridot` | Gem material. |
| Artisan Scroll | `irons_jewelry:recipe` | Pattern scroll unlocking jewelry designs. |
| Invalid Jewelry (Ring) | `irons_jewelry:ring` | Dynamic Curios ring item (reads data components for pattern/materials). |
| Ruby | `irons_jewelry:ruby` | Gem material. |
| Sapphire | `irons_jewelry:sapphire` | Gem material. |
| Topaz | `irons_jewelry:topaz` | Gem material. |

## Integrations

- **Required dependencies:** [atlas-api](atlas-api.md), [curios](curios.md), [irons-lib](irons-lib.md).
- **Content addons registering materials/patterns:** [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), [hazen-n-stuff](hazen-n-stuff.md).

## Needs a runtime test

- Confirm whether `irons_jewelry`'s dynamic loot injection (`enableDynamicJewelryLoot = true`) produces valid items with `lead-leylines-load-fixes`'s emptied `nether_findable.json` tag.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/irons-jewelry/main/`: `event/SetupEvents.java:21-88`.
- Jar metadata & data: `irons_jewelry-1.21.1-2.0.3.jar` (`irons_jewelry.mixins.json`, `data/irons_jewelry/loot_modifiers/entity_drops/piglin_barter_replacement.json`, `inject_jewelry.json`, 11 GLM JSONs).
- Pack & configs: `pack/global_packs/required_data/lead-leylines-load-fixes/data/irons_jewelry/tags/irons_jewelry/pattern/nether_findable.json`, `.cache/mod-reference/server-config/irons_jewelry-server.toml`.
- Runtime data: `docs/mods/reference/data/irons-jewelry.tsv` (51 rows).
