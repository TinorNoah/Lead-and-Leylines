+++
path = "mods/lootr.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data"]
checked = 2026-12-30
gaps = []
+++

# Lootr

Lootr (`lootr`, `lootr-neoforge-1.21.1-1.11.38.128.jar`, `both` sides, author `Noobanidus`) converts worldgen loot chests, barrels, carts, and shulkers into per-player instanced loot containers (`11` TSV rows, `613` jar files, `79` data, `118` assets, `285` decompiled Java files).

## In this pack

- **Build:** `lootr-neoforge-1.21.1-1.11.38.128.jar` (`sha1:29c6b2b42aa3e6b6fd5df8a9277871185c859fd6`, CurseForge `361276` / file `10428478`, `side = "both"`, `pack/mods/lootr.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "lootr"`, `version = "1.21.1-1.11.38.128"`, `6`-line access transformer.
- **Dependencies:** Requires `minecraft` `1.21.1` and `neoforge` `[21.1.195,)`.
- **Mixins (`34` common + `3` client = `37` total):** `lootr-common.mixins.json` (`31` common + `3` client), `lootr-neoforge.mixins.json` (`2` common), `lootr-neoforge-digsite_workshop.mixins.json` (`1` common).
- **Runtime config:** `config/lootr-common.toml`.

## Resources, machines and logistics

| Name | ID | Notes |
|---|---|---|
| Item Frame with Loot | `lootr:item_frame` | misc |
| Minecart with Loot Chest | `lootr:lootr_minecart` | misc |
| Decorated Loot Pot | `lootr:decorated_pot` | Registered in pack data. |
| Loot Barrel | `lootr:lootr_barrel` | Registered in pack data. |
| Loot Chest | `lootr:lootr_chest` | Registered in pack data. |
| Loot Chest | `lootr:lootr_inventory` | Registered in pack data. |
| Loot Shulker | `lootr:lootr_shulker` | Registered in pack data. |
| Loot Chest | `lootr:lootr_trapped_chest` | Registered in pack data. |
| Gravel | `lootr:suspicious_gravel` | Registered in pack data. |
| Sand | `lootr:suspicious_sand` | Registered in pack data. |
| Centennial Trophy | `lootr:trophy` | Obtain: mined lootr:trophy; loot lootr:reward/trophy |

## Evidence

- `pack/mods/lootr.pw.toml` (`lootr-neoforge-1.21.1-1.11.38.128.jar`, sha1 `29c6b2b42aa3e6b6fd5df8a9277871185c859fd6`, CurseForge `361276` / file `10428478`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `lootr*.mixins.json`, and `docs/mods/reference/data/lootr.tsv` (`11` rows).
