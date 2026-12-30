+++
path = "mods/waystones.pw.toml"
kind = "content"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Waystones

Waystones (`waystones`, `waystones-neoforge-1.21.1-21.1.48.jar`, `both` sides) adds teleportation waystones, sharestones, portstones, warp plates, scrolls, warp stones, and wild/village waystone generation across the Overworld, Nether, and End. It registers 57 TSV IDs: 2 blocks (`fleeting_memorial`, `warp_portal`) and 55 items.

Required dependency: `balm`. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses generated defaults.
- **Common config (`.cache/mod-reference/server-config/waystones-common.toml`):**
  - **Access & timing:** `restrictedWaystones = ["PLAYER"]`, `defaultVisibility = "ACTIVATION"`, `allowEveryoneToManageGlobalWaystones = false`, `warpStoneUseTime = 32` ticks, `scrollUseTime = 32` ticks, `warpPlateUseTime = 15` ticks, `warpPlateCooldownTime = 20` ticks, `inventoryButton = ""`.
  - **Worldgen:** `wildWaystoneStyle = "BIOME"`, `chunksBetweenWildWaystones = 25`, `wildWaystonesDimensionAllowList = ["minecraft:the_nether", "minecraft:the_end", "minecraft:overworld"]`, `spawnInVillages = "REGULAR"`, `nameGenerationMode = "PRESET_FIRST"`.
  - **Teleport costs & transport:** `enableCosts = true`, `enableCooldowns = true`, `enableDurability = true`, `enableModifiers = true`. Default `warpRequirements`: `0.01` XP/block intra-dimensional, `27` XP interdimensional, `0` XP for warp plates/scrolls/global/`fleeting_memorial`, capped at `27` XP (`300` cooldown on inventory button). `transportPets = "DISABLED"`, `transportLeashed = "ENABLED"`, `entityDenyList = ["minecraft:wither"]`.
- **Empty `obtain` items (4 in TSV):**
  - `waystones:bound_scroll` — created in-world when using `waystones:blank_scroll` on a waystone (`BlankScrollItem.java:27-28`, stores `BoundScrollComponent`).
  - `waystones:attuned_shard` — attuned in-world from `dormant_shard` on a Warp Plate (`AttunedShardJeiRecipe.java`).
  - `waystones:crumbling_attuned_shard` — crumbling state of an attuned shard (`CrumblingAttunedShardItem.java`).
  - `waystones:deepslate_shard` — registered as a plain `ShardItem` (`ModItems.java:44`) with no recipe or loot in jar.

### Problems found

- **Doc drift:** `docs/mods/utility.md:53` still cites `21.1.46`, whereas `21.1.48` is installed.

## Technical behaviour

- **Mixins (`waystones.mixins.json`):** `7` common (`EntityMixin`, `JigsawPlacementPlacerMixin`, `ServerChunkCacheInvoker`, `ServerEntityMixin`, `ServerScoreboardMixin`, `SinglePoolElementMixin`, `StructureTemplatePoolAccessor`) and `2` client (`ClientLevelAccessor`, `ItemPropertiesAccessor`). `waystones.neoforge.mixins.json` is empty.
- **Data footprint:** 58 advancements, 54 recipes, 46 `rs_pool_additions`, 44 loot tables, 7 `lithostitched` files, 7 structures.
- **Lang:** 360 keys (`90` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Special blocks (2) | `waystones:{fleeting_memorial,warp_portal}` | Hardness `2` and `-1` (unbreakable portal). |
| Waystones (10) | `waystones:{blackstone_waystone,deepslate_waystone,end_stone_waystone,mossy_waystone,mud_bricks_waystone,prismarine_waystone,purpur_waystone,red_nether_bricks_waystone,sandy_waystone,waystone}` | 10 biome-styled waystones (craftable and mineable). |
| Portstones (16) | `waystones:{black_portstone,blue_portstone,brown_portstone,cyan_portstone,gray_portstone,green_portstone,light_blue_portstone,light_gray_portstone,lime_portstone,magenta_portstone,orange_portstone,pink_portstone,purple_portstone,red_portstone,white_portstone,yellow_portstone}` | 16 dyed portstones (send-only teleport blocks). |
| Sharestones (15) | `waystones:{black_sharestone,blue_sharestone,brown_sharestone,cyan_sharestone,gray_sharestone,green_sharestone,light_blue_sharestone,light_gray_sharestone,lime_sharestone,magenta_sharestone,orange_sharestone,pink_sharestone,purple_sharestone,red_sharestone,yellow_sharestone}` | 15 dyed sharestones; note [spectrum](spectrum.md) adds alternate Pedestal recipes for them. |
| Scrolls, shards & tools (14) | `waystones:{attuned_shard,blank_scroll,bound_scroll,crumbling_attuned_shard,deepslate_shard,dormant_shard,epitaph,portal_scroll,return_scroll,twinbound_feather,warp_dust,warp_plate,warp_scroll,warp_stone}` | 14 items; full stats in `waystones.tsv`. |

## Integrations

- **Required dependency:** [balm](balm.md).
- **Cross-mod bridges & companions:** [spectrum](spectrum.md) (alternate pedestal recipes for all 15 dyed sharestones), [immersive-gateways](immersive-gateways.md) (complementary linked portals), [xaeros-minimap](xaeros-minimap.md), [xaeros-world-map](xaeros-world-map.md).

## Needs a runtime test

- Confirm `spawnInVillages = "REGULAR"` still places waystones inside Epic Structures: Villages' replaced village templates.
- Verify `wildWaystonesDimensionAllowList` stays restricted to Overworld/Nether/End and does not bypass dimension locks in `dimension_locks_and_collisions.js`.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/waystones/main/`: `item/{BlankScrollItem,CrumblingAttunedShardItem,BoundScrollItem,ModItems}.java`, `compat/jei/AttunedShardJeiRecipe.java`.
- Jar metadata & data: `waystones-neoforge-1.21.1-21.1.48.jar` (`waystones.mixins.json`, `waystones.neoforge.mixins.json`).
- Configs: `.cache/mod-reference/server-config/waystones-common.toml`.
- Runtime data: `docs/mods/reference/data/waystones.tsv` (57 rows).
