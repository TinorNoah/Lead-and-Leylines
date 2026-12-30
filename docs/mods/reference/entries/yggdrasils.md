+++
path = "mods/yggdrasils.pw.toml"
kind = "content"
status = "verified"
evidence = ["data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Yggdrasils

Yggdrasils (`mr_yggdrasil_structure`, `Yggdrasil-6.0.0.jar`, `both` sides) is a pure datapack mod (0 Java classes, 0 mixins) adding 18 massive Norse-themed dungeon structures across the Overworld and Nether, backed by 451 structure NBTs, 323 loot tables, 199 template pools, 52 enchantment tags, 25 advancements (including 5 custom-component relic items), and 2 mcfunctions.

Required dependencies: none beyond NeoForge/Minecraft. Bundled JarJar libraries: none.

## In this pack

- **No pack overrides or KubeJS rules:** Uses jar defaults plus pack-wide Structurify spacing (`2.0x`).
- **Cristel Lib config (`.cache/mod-reference/server-config/cristellib/mr_yggdrasil_structure/`):** All 18 structures enabled across 5 structure sets. Pre-Structurify placements:
  - `asflors`: `spacing: 50, separation: 35`, `frequency: 0.75`, `salt: 77660097` (`100/70` runtime).
  - `glaosheimr`: `spacing: 30, separation: 20`, `salt: 1213557098` (`60/40` runtime).
  - `kingdom`: `spacing: 45, separation: 35`, `frequency: 0.75`, `salt: 1469171028` (`90/70` runtime).
  - `nether_labyrinth`: `spacing: 30, separation: 25`, `frequency: 0.75`, `salt: 485184823` (`60/50` runtime).
  - `stele`: `spacing: 30, separation: 20`, `frequency: 0.45`, `salt: 52660097` (`60/40` runtime).
- **Structurify multiplier (`pack/config/structurify.json`):** `global_spacing_and_separation_modifier: 2.0` doubles all runtime spacings/separations.

### Problems found

- **Broad entity kill in `runic_fracture_door.mcfunction`:** Opens Runic Fracture doors by clearing a 3×3×3 cube around `@n[type=minecraft:interaction,limit=1]`, calling `kill @e[type=minecraft:interaction,distance=..5]` and `kill @e[type=minecraft:item_display,distance=..5]`, and clearing the player's mainhand slot. Using the key near other mods' `interaction`/`item_display` entities can delete them.
- **Zero-claim/protection check in `mcfunction`:** `fill ... air` runs directly from the advancement function without claim awareness.

## Technical behaviour

- **Mixins / code:** Pure datapack jar (0 `.class` files, 0 mixins, 0 `data/minecraft/` overrides).
- **Lang:** 480 keys (`81` tooltip/description/message/advancement keys).
- **Functions (`data/yggdrasil/function/`):**
  - `ran_fruit.mcfunction`: Teleports the player straight up/down onto `world_surface` at their current X/Z, then revokes `yggdrasil:ran_fruit`.
  - `runic_fracture_door.mcfunction`: Clears a 3×3×3 box around the nearest `interaction` entity, kills nearby `interaction`/`item_display` entities within 5 blocks, consumes the player's mainhand item, and revokes `yggdrasil:runic_fracture_door`.
- **Relic / obtain advancements (5, custom-component vanilla items):** `dark_elven_bow` (`minecraft:bow`), `gungnir` (`minecraft:trident`), `rune_of_reva` (`minecraft:amethyst_shard`), `twilight_of_yggdrasil_bow`, and `vanir_blessing`.

## Dimensions, biomes and structures

| Group | IDs | Notes |
| --- | --- | --- |
| `asflors` (1) | `yggdrasil:asflors` | `50/35` freq `0.75` → `100/70` runtime; 3 biomes (`meadow`, `plains`, `stony_shore`). |
| `glaosheimr` (1) | `yggdrasil:glaosheimr` | `30/20` → `60/40` runtime; `minecraft:cherry_grove` only. |
| `kingdom` (5) | `yggdrasil:{alfheim_tree,asgard,helheim,runic_fracture,vanaheim}` | `45/35` freq `0.75` → `90/70` runtime. `helheim` is underground (`268` biomes); `runic_fracture` spawns in 9 Overworld + Nether biomes; `vanaheim` is `dark_forest` only; `asgard` is 3 biomes (`desert`, `meadow`, `plains`). |
| `nether_labyrinth` (4) | `yggdrasil:{cubeoid,dokkalfar_ruins,nether_alfheim_tree,runic_labyrinth}` | `30/25` freq `0.75` → `60/50` runtime; Nether biomes (`4–5`). |
| `stele` (7) | `yggdrasil:{folkvangr,helblom,lifblom,neogard,proto_fracture,voroblom,zenflors}` | `30/20` freq `0.45` → `60/40` runtime; `57–62` biomes. |

## Integrations

- **Worldgen:** [cristel-lib](cristel-lib.md), [structurify](structurify.md).

## Needs a runtime test

- Confirm `yggdrasil:ran_fruit` behaves safely in the Nether (teleporting `over world_surface` in a roofed dimension can place players on the Nether roof if obtained/used there).
- Verify `runic_fracture_door.mcfunction` works cleanly on NeoForge 1.21.1 without deleting nearby non-Yggdrasil display/interaction entities.

## Evidence

- Jar data: `Yggdrasil-6.0.0.jar` (0 classes, 0 mixins, 451 structure NBTs, 323 loot tables, 199 template pools, 52 enchantment tags, `data/yggdrasil/function/{ran_fruit,runic_fracture_door}.mcfunction`, `data/yggdrasil/advancement/{obtain,explore}/*.json`).
- Configs: `.cache/mod-reference/server-config/cristellib/mr_yggdrasil_structure/structure_{placement,toggle}_config.json5`, `pack/config/structurify.json`.
- Runtime data: `docs/mods/reference/data/yggdrasils.tsv` (18 rows).
