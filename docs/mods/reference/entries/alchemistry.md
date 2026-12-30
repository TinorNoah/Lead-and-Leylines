+++
path = "mods/alchemistry.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Alchemistry

Alchemistry (`alchemistry`, `alchemistry-1.21.1-2.4.5.jar`, `both` sides, `LGPLv2.1`, author `DarkArcana`) is a Minechem-inspired tech mod that dissolves items into ChemLib elements and recombines, compacts, liquefies, atomizes, fissions, or fuses them (`14` TSV rows, `8,356` jar files, `8,002` data, `148` assets, `151` decompiled Java files).

## In this pack

- **Build:** `alchemistry-1.21.1-2.4.5.jar` (`sha1:1d21bf0216a9993f6b50ac27dc80f8dda17976c6`, CurseForge `293425` / file `8234610`, `side = "both"`, `pack/mods/alchemistry.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "alchemistry"`, `version = "2.4.5"`, `displayName = "Alchemistry"`, `pack_format = 32` (`[32, 41]`), `1`-line access transformer, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.1,)`, `minecraft` `[1.21.1,1.21.2)`, `chemlib` `[2.1.5,)`, and `alchemylib` `[1.1.6,)`; optional `patchouli` `[1,)`.
- **Pack overrides (`pack/kubejs/server_scripts/fractured_realities_recipes.js`):**
  - Anti-bypass combiner removals: strips `alchemistry:combiner` recipes producing `minecraft:diamond`, `minecraft:emerald`, `minecraft:netherite_ingot`, `minecraft:netherite_scrap`, and all `armageddon_mod` outputs (matched by regex `/^armageddon_mod:/`).
  - Tier 5 progression gates: replaces `alchemistry:dissolver` (`lead_leylines:gated_alchemistry_dissolver` using `modern_industrialization:digital_circuit`, `oritech:energite_ingot`, `mekanism:steel_casing`, `minecraft:magma_block`, `minecraft:iron_ingot`, `deeperdarker:reinforced_echo_shard`) and `alchemistry:combiner` (`lead_leylines:gated_alchemistry_combiner` using `modern_industrialization:digital_circuit`, `oritech:energite_ingot`, `mekanism:steel_casing`, `minecraft:diamond_block`, `oritech:adamant_ingot`, `bosses_of_mass_destruction:obsidian_heart`).
- **Runtime config (`.cache/mod-reference/server-config/alchemistry-common.toml`):** All `7` machines default to `100,000` FE capacity:
  - Atomizer: `50` FE/t, `50` ticks, `16,000` mB fluid capacity.
  - Compactor: `50` FE/t, `50` ticks.
  - Combiner: `200` FE/t, `50` ticks.
  - Dissolver: `100` FE/t, `50` ticks.
  - Liquifier: `50` FE/t, `100` ticks, `16,000` mB fluid capacity.
  - Fission multiblock: `300` FE/t, `50` ticks.
  - Fusion multiblock: `300` FE/t, `50` ticks.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Atomizer | `alchemistry:atomizer` | Obtain: recipe crafting_shaped×1 [alchemistry:atomizer]; mined alchemistry:atomizer |
| Combiner | `alchemistry:combiner` | Obtain: recipe kubejs:shaped×1 [lead_leylines:gated_alchemistry_combiner]; mined alchemistry:combiner |
| Compactor | `alchemistry:compactor` | Obtain: recipe crafting_shaped×1 [alchemistry:compactor]; mined alchemistry:compactor |
| Dissolver | `alchemistry:dissolver` | Obtain: recipe kubejs:shaped×1 [lead_leylines:gated_alchemistry_dissolver]; mined alchemistry:dissolver |
| Fission Chamber Controller | `alchemistry:fission_chamber_controller` | Obtain: recipe crafting_shaped×1 [alchemistry:fission_chamber_controller]; mined alchemistry:fission_chamber_controller |
| Fission Core | `alchemistry:fission_core` | Obtain: recipe crafting_shaped×1 [alchemistry:fission_core]; mined alchemistry:fission_core |
| Fusion Chamber Controller | `alchemistry:fusion_chamber_controller` | Obtain: recipe crafting_shaped×1 [alchemistry:fusion_chamber_controller]; mined alchemistry:fusion_chamber_controller |
| Fusion Core | `alchemistry:fusion_core` | Obtain: recipe crafting_shaped×1 [alchemistry:fusion_core]; mined alchemistry:fusion_core |
| Liquifier | `alchemistry:liquifier` | Obtain: recipe crafting_shaped×1 [alchemistry:liquifier]; mined alchemistry:liquifier |
| Reactor Casing | `alchemistry:reactor_casing` | Obtain: recipe crafting_shaped×1 [alchemistry:reactor_casing]; mined alchemistry:reactor_casing; Used in: 5: alchemistry:fission_chamber_controller, alchemistry:fusion_chamber_controller (+3) |
| Reactor Energy | `alchemistry:reactor_energy` | Obtain: recipe crafting_shaped×1 [alchemistry:reactor_energy]; mined alchemistry:reactor_energy |
| Reactor Glass | `alchemistry:reactor_glass` | Obtain: recipe alchemistry:combiner×1 [alchemistry:combiner/reactor_glass]; mined alchemistry:reactor_glass |
| Reactor Input | `alchemistry:reactor_input` | Obtain: recipe crafting_shaped×1 [alchemistry:reactor_input]; mined alchemistry:reactor_input |
| Reactor Output | `alchemistry:reactor_output` | Obtain: recipe crafting_shaped×1 [alchemistry:reactor_output]; mined alchemistry:reactor_output |

## Integrations

- **Required libraries:** [AlchemyLib](alchemylib.md) and [ChemLib](chemlib.md).
- **Pack progression:** Dissolver and Combiner are gated behind Modern Industrialization, Mekanism, Oritech, Deeper and Darker, and Bosses of Mass Destruction materials in `fractured_realities_recipes.js`.

## Evidence

- `pack/mods/alchemistry.pw.toml` (`alchemistry-1.21.1-2.4.5.jar`, sha1 `1d21bf0216a9993f6b50ac27dc80f8dda17976c6`, CurseForge `293425` / `8234610`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and runtime `.cache/mod-reference/server-config/alchemistry-common.toml`.
- `pack/kubejs/server_scripts/fractured_realities_recipes.js` and `docs/mods/reference/data/alchemistry.tsv` (`14` rows).
