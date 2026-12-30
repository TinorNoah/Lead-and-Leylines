+++
path = "mods/amplified-nether.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Amplified Nether

Amplified Nether (`amplified_nether`, `Amplified_Nether_26.2_v1.2.16.jar`, `both` sides, `Stardust Labs License`, authors `Stardust Labs`, credits `Starmute, catter1`) is a data-only worldgen mod doubling Nether terrain height and amplifying 3D Nether topography (`0` TSV rows, `105` data files, `0` asset files, `0` lang keys).

## In this pack

- **Build:** `Amplified_Nether_26.2_v1.2.16.jar` (`sha1:66c053e74379607c614ad252b8f838d3a2533e32`, CurseForge `552176` / file `8425271`, `side = "both"`, `pack/mods/amplified-nether.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modLoader = "lowcodefml"`, `modId = "amplified_nether"`, `version = "1.2.16"`, `pack_format = 15` (`supported_formats = [15, 107]`, `0` mixins).
- **Dependencies:** Declares `minecraft` (`[1.20,)`, `BOTH`) using legacy Forge `mandatory = true` syntax.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Pure datapack-wrapped worldgen mod (`105` JSON files under `data/`) shaping taller Nether caves and terrain alongside the pack's Nether biome mods (`docs/mods/worldgen.md:47`, `docs/mods/nether.md:5,11`).

## Integrations

- Coexists with [BetterNether](betternether-neoforge.md) and [Jaden's Nether Expansion](jadens-nether-expansion.md).

## Evidence

- `pack/mods/amplified-nether.pw.toml` (`Amplified_Nether_26.2_v1.2.16.jar`, sha1 `66c053e74379607c614ad252b8f838d3a2533e32`, CurseForge `552176` / `8425271`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and archive count (`105` data files, `0` assets).
