+++
path = "mods/botany-trees.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "data", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Botany Trees

Botany Trees (`botanytrees`, `botanytrees-neoforge-1.21.1-21.1.7.jar`, `both` sides, LGPL v2.1, author `Darkhax`) is a data-driven addon enabling [Botany Pots](botany-pots.md) to grow trees and saplings (`0` TSV rows, `0` lang keys, `0` mixins).

## In this pack

- **Build:** `botanytrees-neoforge-1.21.1-21.1.7.jar` (`sha1:9ed861d8a2405cfa75a9ef677f9d99eb5deed73f`, CurseForge `411357` / file `8188485`, `side = "both"`, `pack/mods/botany-trees.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.172,)`), `minecraft` (`[1.21.1, 1.22)`), `bookshelf` (`[21.1.67, 21.2)`), `prickle` (`[21.1.8, 21.2)`), and [Botany Pots](botany-pots.md) (`botanypots` `[21.1.34, 21.2)`).
- **Mixins:** Both `botanytrees.mixins.json` and `botanytrees.neoforge.mixins.json` are empty (`0` mixins).
- **Pack overrides / configs:** None.

## Technical behaviour

- **Code:** Decompiled source contains only `2` stub classes (`BotanyTrees.java` and `NeoForgeMod.java`); all gameplay content is JSON data.
- **Data:** `416` tree recipes across `47` mod namespaces (largest: `pamhc2trees` `50`, `biomeswevegone` `44`, `regions_unexplored` `37`, `natures_spirit` `22`, `biomesoplenty` `20`, `pastel` `17`, `spectrum` `17`, `terraqueous` `11`, `bloomingnature` `11`, `mysticsbiomes` `10`, `twilightforest` `10`, `gaiadimension` `10`, `atmospheric` `10`, `environmental` `9`, `herbsandharvest` `9`, `minecraft` `8`, `eternal_starlight` `7`, `deep_aether` `6`, `quark` `6`, `ars_nouveau` `4`) and `417` loot tables under `data/botanytrees/loot_table/`.
- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 8`.
- **Doc alignment:** Matches `docs/mods/storage.md:45`.

## Integrations

- **Required:** [Botany Pots](botany-pots.md), `bookshelf`, `prickle`.

## Evidence

- `pack/mods/botany-trees.pw.toml` (`botanytrees-neoforge-1.21.1-21.1.7.jar`, sha1 `9ed861d8a2405cfa75a9ef677f9d99eb5deed73f`, CurseForge `411357` / `8188485`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, decompiled stubs, and `data/botanytrees/recipe/` namespace tally.
