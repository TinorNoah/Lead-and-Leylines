+++
path = "mods/infinity-drives.pw.toml"
kind = "content"
status = "verified"
evidence = ["source", "data", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Infinity Drives

Infinity Storage (`infinitystorage`, `infinitystorage-1.21.1-1.0.1.jar`, `both` sides, MIT, author `benbenlaw`) adds a standalone infinite-supply/void drive block (`infinity_storage_drive`) plus infinite cobblestone, water, and lava drive items. It has **no dependency on AE2** (despite being grouped under AE2 in `docs/mods/content.md:53`); it exposes standard NeoForge `IItemHandler` / `IFluidHandler` capabilities (`Integer.MAX_VALUE` capacity, accepting and voiding matching inserts). It registers **5** runtime items (`0` empty-obtain rows).

Required dependencies: `neoforge` `[21.1.203,)`, `minecraft` `[1.21.1, 1.22)`. Bundled JarJar libraries: none.

## In this pack

- **KubeJS recipe gates (`pack/kubejs/server_scripts/fractured_realities_recipes.js:212-236`):**
  - `lead_leylines:gated_empty_infinity_drive` replaces `infinitystorage:empty_infinity_drive` (Tier 6–7): requires `4× armageddon_mod:bloody_ingot`, `2× mekanism:pellet_polonium`, `2× modern_industrialization:digital_circuit`, and `minecraft:nether_star`.
  - `lead_leylines:gated_infinity_storage_drive` replaces `infinitystorage:infinity_storage_drive` (Tier 7): requires `4× mekanism:pellet_antimatter`, `armageddon_mod:helionite_ingot`, `2× ae2:singularity`, `infinitystorage:empty_infinity_drive`, and `modern_industrialization:quantum_circuit`.
- **No mixins, no configs.**
- **Balance note:** Once the gated `empty_infinity_drive` and `infinity_storage_drive` are crafted, `infinity_cobblestone_drive`, `infinity_water_drive`, and `infinity_lava_drive` retain their default recipes (`8×` cobblestone / water bucket / lava bucket around an `empty_infinity_drive`).

## Technical behaviour

- **Standalone capability drive:** `InfinityStorageDriveBlockEntity` accepts `InfinityDrive` items via `InfinityDriveSlot` and exposes `InfinityDriveFluidHandler` (`getTankCapacity = Integer.MAX_VALUE`, `fill` voids matching/incoming fluid, `drain` returns infinite requested amount) and item handler equivalents. Can be connected to AE2 via a Storage Bus or any NeoForge pipe/conduit.
- **KubeJS plugin:** Ships `ISKubeJSPlugin` + `InfinityDriveBuilder` allowing custom item or fluid infinity drives to be registered from startup scripts (not currently used in `pack/kubejs/`).
- **Tags:** `data/minecraft/tags/block/mineable/pickaxe.json`.
- **Lang:** 6 keys (`0` tooltip/description/message/advancement keys).

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Drive block | `infinitystorage:infinity_storage_drive` | Gated by `lead_leylines:gated_infinity_storage_drive` (Tier 7). Houses `InfinityDrive` items and exposes infinite `IItemHandler` / `IFluidHandler` caps. |
| Crafting base | `infinitystorage:empty_infinity_drive` | Gated by `lead_leylines:gated_empty_infinity_drive` (Tier 6–7). |
| Infinite drives (3) | `infinitystorage:infinity_cobblestone_drive`, `infinitystorage:infinity_water_drive`, `infinitystorage:infinity_lava_drive` | Default recipes: `8×` cobblestone / water bucket / lava bucket + `empty_infinity_drive`. |

## Integrations

- **Progression gates:** [armageddon](armageddon.md) (`bloody_ingot`, `helionite_ingot`), [mekanism](mekanism.md) (`pellet_polonium`, `pellet_antimatter`), [modern-industrialization](modern-industrialization.md) (`digital_circuit`, `quantum_circuit`), [applied-energistics-2](applied-energistics-2.md) (`singularity`).
- **KubeJS:** Ships `ISKubeJSPlugin` (`InfinityDriveBuilder`).

## Needs a runtime test

- Confirm AE2 Storage Bus / pipe interactions with `infinitystorage:infinity_storage_drive` work without over-request loops (since `fill` voids incoming fluid).

## Evidence

- Jar metadata & data: `infinitystorage-1.21.1-1.0.1.jar` (`META-INF/neoforge.mods.toml`, `data/infinitystorage/recipe/`).
- Decompiled source: `.cache/mod-reference/src/infinity-drives/main/com/benbenlaw/infinitystorage/` (`InfinityDrive.java`, `InfinityDriveFluidHandler.java`, `InfinityDriveBuilder.java`, `InfinityDriveSlot.java`).
- Pack files: `pack/kubejs/server_scripts/fractured_realities_recipes.js:212-236`.
- Runtime data: `docs/mods/reference/data/infinity-drives.tsv` (5 rows).
