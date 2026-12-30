+++
path = "mods/almostunified.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Almost Unified

Almost Unified (`almostunified`, `almostunified-neoforge-1.21.1-1.5.0.jar`, `both` sides, `All Rights Reserved`, author `Almost Reliable`) unifies duplicate mod ores, ingots, dusts, plates, gears, rods, recipes, and loot drops by tag priority (`0` TSV rows, `187` jar files, `1` data, `10` assets, `130` decompiled Java files).

## In this pack

- **Build:** `almostunified-neoforge-1.21.1-1.5.0.jar` (`sha1:cf3afa169fca0be440c92ab6266179a01a2a6996`, CurseForge `633823` / file `10435418`, `side = "both"`, `pack/mods/almostunified.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "almostunified"`, `version = "1.21.1-1.5.0"`, `displayName = "AlmostUnified"`, `pack_format = 34`.
- **Dependencies:** Requires `neoforge` `[21.1.37,)` and `minecraft` `[1.21.1,)`; optional `jei` `[19.10.0.126,)`, `roughlyenoughitems` `[16.0.762,)`, and `emi` `[1.1.13,)`.
- **Mixins (`11` common + `1` client = `12` total, `required: true`, `defaultRequire = 1`):**
  - `almostunified-common.mixins.json`: `8` common (`loot.CompositeEntryBaseMixin`, `loot.LootItemMixin`, `loot.LootPoolMixin`, `loot.LootTableMixin`, `runtime.RecipeManagerMixin`, `runtime.TagLoaderMixin`, `unification.ArmorItemMixin`, `unification.TieredItemMixin`) + `1` client (`runtime.ClientPacketListenerMixin`).
  - `almostunified-neoforge.mixins.json`: `3` common (`ContextAwareReloadListenerAccessor`, `worldgen.OreConfigurationAccessor`, `worldgen.ServerLifecycleHooksMixin`).
- **Pack override (`pack/config/almostunified/unification/materials.json`):**
  - `mod_priorities` (12 mods in order): `minecraft`, `kubejs`, `alltheores`, `modern_industrialization`, `mekanism`, `create`, `oritech`, `reinhardtshbm`, `industrial_core`, `iceandfire`, `eternal_starlight`, `deeperdarker`.
  - `stone_variants` (7): `stone`, `andesite`, `deepslate`, `diorite`, `granite`, `netherrack`, `end_stone`.
  - `tags` (13 `c:` `{material}` templates): `dusts`, `gears`, `gems`, `ingots`, `nuggets`, `ores`, `plates`, `raw_materials`, `rods`, `storage_blocks/raw`, `storage_blocks`, `tiny_dusts`, `wires`.
  - `recipe_viewer_hiding: true`, `loot_unification: true`, `ignored_recipe_types: ["cucumber:shaped_tag"]`.
- **Runtime configs (`.cache/mod-reference/server-config/almostunified/`):** `startup.json` (`server_only: false`, `world_gen_unification: false`), `placeholders.json` (`44` materials), `duplicates.json`, `tags.json`, `debug.json` (`cache_recipe_conditions: true`). `docs/audit/plan.md:19` records `652` duplicate items hidden across `185` tag groups at runtime.
- **Doc drift:** `docs/mods/utility.md:78` still lists `almostunified-neoforge-1.21.1-1.4.2.jar`, whereas the installed jar is `1.5.0`.

## Technical behaviour

- Rewrites recipe inputs/outputs, tags, and loot tables at reload time to the highest-priority mod per material tag while hiding superseded duplicate entries from JEI (`recipe_viewer_hiding: true`). Worldgen ore unification remains off (`world_gen_unification: false`).

## Integrations

- **ATO - All the Ores:** [ATO - All the Ores](ato.md) is `#3` in `mod_priorities` (first modded namespace after `minecraft` and `kubejs`), unifying overlapping ores and intermediates from Modern Industrialization, Mekanism, Create, Oritech, and other content mods.

## Evidence

- `pack/mods/almostunified.pw.toml` (`almostunified-neoforge-1.21.1-1.5.0.jar`, sha1 `cf3afa169fca0be440c92ab6266179a01a2a6996`, CurseForge `633823` / `10435418`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `almostunified-*.mixins.json`.
- `pack/config/almostunified/unification/materials.json` and runtime configs under `.cache/mod-reference/server-config/almostunified/`.
