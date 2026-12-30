+++
path = "mods/jei-stuff.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# JEI Stuff

JEI Stuff (`jeistuff`, `jeistuff-1.21.1-1.4.0.jar`, `both` sides, All Rights Reserved, author `LobsterJonn`) adds extra JEI information pages and suppresses verbose vanilla anvil/grindstone recipe generation (`0` TSV rows, `66` lang keys).

## In this pack

- **Build:** `jeistuff-1.21.1-1.4.0.jar` (`sha1:b82df5cb3d805af4a4f27d38e30750f0ae48d09d`, CurseForge `978621` / file `9533556`, `side = "both"`, `pack/mods/jei-stuff.pw.toml`).
- **Access transformer:** `META-INF/accesstransformer.cfg`.
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.42-beta,)`) and `minecraft` (`[1.21,1.22)`). Optional: `jei` (`[19.54.0.0,)`), `emi` (`[1.1.8+1.21,)`).
- **Mixins (`4` common, `2` client, `0` server across `2` configs):**
  - `jeistuff.mixins.json`: common `FluidInteractionAccessor`, `LootModifierInvoker`; client `AnvilRecipeMakerMixin`, `GrindstoneRecipeMakerMixin`.
  - `jeistuff.compat.mixins.json`: common `RepurposedStructuresMapListingMixin`, `WandrousMapListingMixin`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`jeistuff-common.toml`):** `hide_grindstone_disenchanting = true`, `hide_grindstone_repair = true`, `hide_anvil_repair = true`.

## Technical behaviour

- **Doc drift (`docs/mods/utility.md:29`):** Still lists `1.2.1`; the pack installs `1.4.0`. Kept `side = "both"` alongside Just Enough Resources (`docs/mods/rules.md:15,60`).
- **Template metadata:** `pack.mcmeta` ships unexpanded `{"text":"${mod_id} resources"}` (`pack_format = 15`).

## Integrations

- **Optional:** `jei` (installed), `emi` (not installed).
- **Compat mixins:** `repurposed_structures` and Wandrous map listings.

## Evidence

- `pack/mods/jei-stuff.pw.toml` (`jeistuff-1.21.1-1.4.0.jar`, sha1 `b82df5cb3d805af4a4f27d38e30750f0ae48d09d`, CurseForge `978621` / `9533556`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin config lists from dossier.
- Runtime config: `jeistuff-common.toml`.
