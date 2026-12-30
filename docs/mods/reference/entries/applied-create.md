+++
path = "mods/applied-create.pw.toml"
kind = "addon"
status = "verified"
evidence = ["source", "data", "config", "runtime-data"]
checked = 2026-12-29
gaps = []
+++

# Applied Create

Applied Create (`appliedcreate`, `appliedcreate-1.21.1-1.1.8.jar`, `both` sides, Kotlin for Forge `[5,)`, ARR, author `loliball`) bridges [create](create.md) and [applied-energistics-2](applied-energistics-2.md). It registers **38** runtime items (`7` blocks: `andesite_pattern_provider`, `brass_pattern_provider`, `kinetic_energy_acceptor`, `me_blueprint_cannon`, `me_gearbox`, `spatial_assembler`, `whichball_skin_doll`), including a custom `appliedcreate:stress` ME key type, stress storage cells (`1k`–`256M` + creative), a Kinetic Energy Acceptor (SU → AE), an ME Gearbox (bidirectional SU ↔ ME), Stress P2P Tunnels, and Andesite/Brass Pattern Providers for Create Mechanical Crafter grids.

Required dependencies: `neoforge`, `minecraft`, `create` `[6.0,)`, `ae2` `[19.0,)`, `kotlinforforge` `[5,)`. Bundled JarJar libraries: none.

## In this pack

- **Pack overrides:** None under `pack/` (no KubeJS, quest, or config overrides).
- **Server config (`.cache/mod-reference/server-config/appliedcreate-server.toml`, all defaults):**
  - `amountPerOperation = 16384` (SU per ME operation), `amountPerByte = 1048576` (SU per cell byte).
  - `defaultSpeed = 32` RPM (`1`–`256`), `defaultStress = 64.0`, `maxStress = 65536.0` (ME Gearbox).
  - `aePer256Rpm = 640.0`, `baseStressSu = 16384`, `maxMultiplier = 16` (Kinetic Energy Acceptor).
- **Empty TSV obtain rows (2):**
  - `appliedcreate:stress_p2p_tunnel` — obtained by in-world attunement of `ae2:me_p2p_tunnel` using any of the 11 items in `#appliedcreate:p2p_attunements/stress_p2p_tunnel` (`create:shaft`, `create:cogwheel`, `create:large_cogwheel`, `create:gearbox`, `create:clutch`, `create:gearshift`, `create:encased_chain_drive`, `create:adjustable_chain_gearshift`, `create:hand_crank`, `create:mechanical_bearing`, `create:windmill_bearing`).
  - `appliedcreate:creative_stress_cell` — jar ships shapeless round-trip recipes with `create:creative_motor` (`creative_stress_cell.json`, `creative_motor_from_stress_cell.json`), though neither appears in `runtime/recipes.json`; `create:creative_motor` itself has no survival recipe.
- **Unobtainable WIP blocks (2):** `appliedcreate:me_blueprint_cannon` and `appliedcreate:spatial_assembler` have block loot tables only and no crafting recipes in the jar or runtime data.
- **In-game guide:** Ships 16 AE2 GuideME pages under `assets/appliedcreate/ae2guide/`.

## Technical behaviour

- **Mixins (`appliedcreate.mixins.json`):** `1` common mixin, `0` client, `0` server:
  - `RotationPropagatorMixin` (`RotationPropagator`, `remap = false`) — injects bridged remote `BlockPos` targets from `KineticBridgeRegistry` into `getPotentialNeighbourLocations`, forces `isConnected` to `true`, and returns `1.0F` from `getRotationSpeedModifier` for bridged Stress P2P Tunnel pairs.
- **Key type:** `StressKeyType` registers `appliedcreate:stress` with unit symbol `SU` and reads `amountPerOperation` / `amountPerByte` from `ACConfig.SERVER`.
- **Pattern logic:** `MechanicalCraftingPatternLogic` uses Java reflection on AE2 `PatternProviderLogic` (`mainNode`, `sendList`, `onPushPatternSuccess`) to push shaped and `create:mechanical_crafting` patterns directly onto adjacent `MechanicalCrafterBlockEntity` grids.
- **Known bug (dead legacy tag):** Ships `data/minecraft/tags/blocks/mineable/pickaxe.json` (1.20 plural `blocks/` path ignored in 1.21.1, listing `andesite_pattern_provider`, `brass_pattern_provider`, and `spatial_assembler`), so the tag does not apply in 1.21.1.

## Items and gear

### Pattern providers and upgrades

| Name | ID | Notes |
| --- | --- | --- |
| Andesite Pattern Provider | `appliedcreate:andesite_pattern_provider` | 9 pattern slots; `create:mechanical_crafting` recipe; pushes shaped/mechanical patterns into adjacent Create Mechanical Crafters (`MechanicalCraftingPatternLogic`). |
| Andesite Pattern Provider | `appliedcreate:andesite_pattern_provider_part` | Cable-part form of `appliedcreate:andesite_pattern_provider`; shapeless round-trip conversion. |
| Brass Pattern Provider | `appliedcreate:brass_pattern_provider` | 36 pattern slots; `create:mechanical_crafting` recipe; pushes shaped/mechanical patterns into adjacent Create Mechanical Crafters. |
| Brass Pattern Provider | `appliedcreate:brass_pattern_provider_part` | Cable-part form of `appliedcreate:brass_pattern_provider`; shapeless round-trip conversion. |
| Brass Pattern Provider Upgrade | `appliedcreate:brass_pattern_provider_upgrade` | Upgrades an installed Andesite Pattern Provider (block or part) to the 36-slot Brass tier. |

### Energy, kinetics, and P2P

| Name | ID | Notes |
| --- | --- | --- |
| Kinetic Energy Acceptor | `appliedcreate:kinetic_energy_acceptor` | Converts Create rotational energy into AE power (`create:mechanical_crafting`). Multiplier `0`–`maxMultiplier` (`16`); stress impact = `baseStressSu / 256 * multiplier`; output = `aePer256Rpm * multiplier * |speed| / 256` AE/t. |
| ME Gearbox | `appliedcreate:me_gearbox` | Bidirectional Kinetic ↔ ME Stress bridge (`2.0` AE/t idle, requires channel, `create:mechanical_crafting`). Export defaults: `32` RPM, `64.0` stress multiplier (max `65536.0`). |
| Stress P2P Tunnel | `appliedcreate:stress_p2p_tunnel` | Carries Create rotational networks over AE2 channels (`KineticBridgeRegistry`). **Empty TSV obtain:** in-world attunement of `ae2:me_p2p_tunnel` using any item in `#appliedcreate:p2p_attunements/stress_p2p_tunnel`. |

### Unobtainable / WIP blocks

| Name | ID | Notes |
| --- | --- | --- |
| ME Blueprint Cannon | `appliedcreate:me_blueprint_cannon` | **Unobtainable WIP block:** loot table `blocks/me_blueprint_cannon` only, **no crafting recipe**. |
| Spatial Assembler | `appliedcreate:spatial_assembler` | **Unobtainable WIP block:** loot table `blocks/spatial_assembler` only, **no crafting recipe**. Listed in dead legacy tag `data/minecraft/tags/blocks/mineable/pickaxe.json`. |

### Processors, housings, and misc

| Name | ID | Notes |
| --- | --- | --- |
| Andesite Stress Circuit Board | `appliedcreate:stress_circuit_board` | Inscribed from `create:andesite_alloy` (AE2 Inscriber, Ars Nouveau Crush, or ExtendedAE Circuit Cutter). |
| Brass Stress Circuit Board | `appliedcreate:advanced_stress_circuit_board` | Inscribed from `#c:ingots/brass` (AE2 Inscriber or ExtendedAE Circuit Cutter). |
| Andesite Stress Processor | `appliedcreate:stress_processor` | Pressed from `appliedcreate:stress_circuit_board` + `create:cinder_flour` + `ae2:printed_silicon` (Inscriber, Crystal Assembler, or Mekanism MoreMachine pressing). |
| Brass Stress Processor | `appliedcreate:advanced_stress_processor` | Pressed from `appliedcreate:advanced_stress_circuit_board` + `create:cinder_flour` + `ae2:printed_silicon` (Inscriber, Crystal Assembler, or Mekanism MoreMachine pressing). |
| Andesite Stress Cell Housing | `appliedcreate:andesite_stress_cell_housing` | Housing for `1k`–`256k` stress storage cells. |
| Brass Stress Cell Housing | `appliedcreate:brass_stress_cell_housing` | Housing for `1M`–`256M` stress storage cells. |
| Whichball Skin Doll | `appliedcreate:whichball_skin_doll` | Easter-egg decorative block crafted from 8 `minecraft:golden_carrot`; reversible back to 8 golden carrots via ExtendedAE `circuit_cutter` (`whichball_skin_doll_to_golden_carrot`). |

### Stress storage cells

| Name | ID | Notes |
| --- | --- | --- |
| 1k Stress Storage Cell | `appliedcreate:stress_storage_cell_1k` | `1` KiB (`1024` bytes), `1` type (`8` B/type), `0.5` AE/t idle drain; `andesite` housing. |
| 4k Stress Storage Cell | `appliedcreate:stress_storage_cell_4k` | `4` KiB (`4096` bytes), `1` type (`8` B/type), `1.0` AE/t idle drain; `andesite` housing. |
| 16k Stress Storage Cell | `appliedcreate:stress_storage_cell_16k` | `16` KiB (`16384` bytes), `1` type (`8` B/type), `1.5` AE/t idle drain; `andesite` housing. |
| 64k Stress Storage Cell | `appliedcreate:stress_storage_cell_64k` | `64` KiB (`65536` bytes), `1` type (`8` B/type), `2.0` AE/t idle drain; `andesite` housing. |
| 256k Stress Storage Cell | `appliedcreate:stress_storage_cell_256k` | `256` KiB (`262144` bytes), `1` type (`8` B/type), `2.5` AE/t idle drain; `andesite` housing. |
| 1M Stress Storage Cell | `appliedcreate:stress_storage_cell_1m` | `1024` KiB (`1048576` bytes), `1` type (`8` B/type), `3.0` AE/t idle drain; `brass` housing. |
| 4M Stress Storage Cell | `appliedcreate:stress_storage_cell_4m` | `4096` KiB (`4194304` bytes), `1` type (`8` B/type), `3.5` AE/t idle drain; `brass` housing. |
| 16M Stress Storage Cell | `appliedcreate:stress_storage_cell_16m` | `16384` KiB (`16777216` bytes), `1` type (`8` B/type), `4.0` AE/t idle drain; `brass` housing. |
| 64M Stress Storage Cell | `appliedcreate:stress_storage_cell_64m` | `65536` KiB (`67108864` bytes), `1` type (`8` B/type), `4.5` AE/t idle drain; `brass` housing. |
| 256M Stress Storage Cell | `appliedcreate:stress_storage_cell_256m` | `262144` KiB (`268435456` bytes), `1` type (`8` B/type), `5.0` AE/t idle drain; `brass` housing. |
| Creative Stress Cell | `appliedcreate:creative_stress_cell` | Infinite stress storage cell (`0.0` AE/t idle drain). **Empty TSV obtain:** jar ships shapeless round-trip recipes with `create:creative_motor` (`creative_stress_cell.json`, `creative_motor_from_stress_cell.json`), though neither appears in `runtime/recipes.json` (and `create:creative_motor` is creative-only). |

### Stress storage components

| Name | ID | Notes |
| --- | --- | --- |
| 1k Stress Storage Assembly | `appliedcreate:stress_storage_component_1k` | Component for `1` KiB stress storage cell (and next tier component). |
| 4k Stress Storage Assembly | `appliedcreate:stress_storage_component_4k` | Component for `4` KiB stress storage cell (and next tier component). |
| 16k Stress Storage Assembly | `appliedcreate:stress_storage_component_16k` | Component for `16` KiB stress storage cell (and next tier component). |
| 64k Stress Storage Assembly | `appliedcreate:stress_storage_component_64k` | Component for `64` KiB stress storage cell (and next tier component). |
| 256k Stress Storage Assembly | `appliedcreate:stress_storage_component_256k` | Component for `256` KiB stress storage cell (and next tier component). |
| 1M Stress Storage Assembly | `appliedcreate:stress_storage_component_1m` | Component for `1024` KiB stress storage cell (and next tier component). |
| 4M Stress Storage Assembly | `appliedcreate:stress_storage_component_4m` | Component for `4096` KiB stress storage cell (and next tier component). |
| 16M Stress Storage Assembly | `appliedcreate:stress_storage_component_16m` | Component for `16384` KiB stress storage cell (and next tier component). |
| 64M Stress Storage Assembly | `appliedcreate:stress_storage_component_64m` | Component for `65536` KiB stress storage cell (and next tier component). |
| 256M Stress Storage Assembly | `appliedcreate:stress_storage_component_256m` | Component for `262144` KiB stress storage cell (and next tier component). |

## Integrations

- **Required dependencies:** [create](create.md), [applied-energistics-2](applied-energistics-2.md), [kotlin-for-forge](kotlin-for-forge.md).
- **Optional integrations present in pack:** [ex-pattern-provider](ex-pattern-provider.md) (Circuit Cutter & Crystal Assembler recipes for stress boards/processors and doll reversal), [advancedae](advancedae.md), [ae2-jei-integration](ae2-jei-integration.md), [ars-nouveau](ars-nouveau.md) (`ars_nouveau:crush` recipe for `stress_circuit_board`), `mekmm` (`mekmm:pressing` recipes for stress processors).

## Needs a runtime test

- Confirm why `appliedcreate:creative_stress_cell` and `appliedcreate:creative_motor_from_stress_cell` are absent from `runtime/recipes.json` (no recipe condition in the jar JSON).
- Verify whether `appliedcreate:me_gearbox` and `appliedcreate:kinetic_energy_acceptor` are breakable at normal speed without a working `data/minecraft/tags/block/mineable/pickaxe.json` tag.

## Evidence

- Jar metadata & data: `appliedcreate-1.21.1-1.1.8.jar` (`META-INF/neoforge.mods.toml`, `appliedcreate.mixins.json`, `data/appliedcreate/recipe/`, `data/appliedcreate/tags/item/p2p_attunements/stress_p2p_tunnel.json`, `data/minecraft/tags/blocks/mineable/pickaxe.json`).
- Decompiled source: `.cache/mod-reference/src/applied-create/main/com/loliball/appliedcreate/` (`AppliedCreate.java`, `RotationPropagatorMixin.java`, `StressStorageCell.java`, `CreativeStressCell.java`, `StressKeyType.java`, `MEGearboxBlockEntity.java`, `KineticEnergyAcceptorBlockEntity.java`, `AndesitePatternProviderBlockEntity.java`, `BrassPatternProviderBlockEntity.java`, `MechanicalCraftingPatternLogic.java`).
- Config: `.cache/mod-reference/server-config/appliedcreate-server.toml`.
- Runtime data: `docs/mods/reference/data/applied-create.tsv` (38 rows), `.cache/mod-reference/runtime/recipes.json`, `.cache/mod-reference/runtime/blocks.json`.
