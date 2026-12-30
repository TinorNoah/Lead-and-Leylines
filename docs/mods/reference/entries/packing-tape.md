+++
path = "mods/packing-tape.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Packing Tape

Packing Tape (`packingtape`, `PackingTape-1.21.1-0.15.6.jar`, `both` sides, `BSD (3 clause)`, author `gigaherz`) lets players wrap and move tile-entity containers without dropping their contents (`2` TSV rows, `40` jar files, `10` data, `9` assets, `8` decompiled Java files).

## In this pack

- **Build:** `PackingTape-1.21.1-0.15.6.jar` (`sha1:441bf7b310813643662aee4dc2086b86c03e865b`, CurseForge `238659` / file `6667874`, `side = "both"`, `pack/mods/packing-tape.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "packingtape"`, jar version `0.15.6`, `displayName = "Packing Tape"`, `pack_format = 5`, `0` mixins.
- **Dependencies:** Requires `neoforge` `[21.0.0-alpha,)` and `minecraft` `[1.21-alpha,1.22)`.
- **Pack overrides / runtime config:** None under `pack/`; runtime `config/packingtape-server.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Packaged Block | `packingtape:packaged_block` | Obtain: mined packingtape:packaged_block |
| Packing Tape | `packingtape:tape` | durability 8; Obtain: recipe crafting_shapeless×1 [packingtape:tape] |

## Evidence

- `pack/mods/packing-tape.pw.toml` (`PackingTape-1.21.1-0.15.6.jar`, sha1 `441bf7b310813643662aee4dc2086b86c03e865b`, CurseForge `238659` / file `6667874`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `docs/mods/reference/data/packing-tape.tsv` (`2` rows).
