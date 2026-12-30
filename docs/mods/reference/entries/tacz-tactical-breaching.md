+++
path = "mods/tacz-tactical-breaching.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# TaCZ Tactical Breaching

TaCZ Tactical Breaching (`tacz_tactical_breaching`, `tactical_breaching-tacz-sbw-neoforge-1.21.1-1.0.7.jar`, `both` sides, `GPL-3.0-only`, author(s) `Team SmartStreamLabs`) adds tactical breaching tools, charges, and breaching projectile entities for TaCZ (`13` TSV rows, `280` jar entries, `9` data, `54` assets).

## In this pack

- **Build:** `tactical_breaching-tacz-sbw-neoforge-1.21.1-1.0.7.jar` (`sha1:24801f3f0d0008006d2248b2a6c4119e080cbe4a`, direct URL (`https://mediafilez.forgecdn.net/files/9231/797/tactical_breaching-tacz-sbw-neoforge-1.21.1-1.0.7.jar`), `side = "both"`, `pack/mods/tacz-tactical-breaching.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "tacz_tactical_breaching"`, `version = "1.0.7"`, `displayName = "TaCZ Tactical Breaching"`.
- **Declared non-loader dependencies:** `tacz` (REQUIRED, `[1.1.8,)`).
- **Mixins:** `tacz_tactical_breaching.mixins.json` (`7` common / `3` client / `0` server).
- **Runtime config:** `config/tacz_tactical_breaching-common.toml`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| entity.tacz_tactical_breaching.dropped_magazine | `tacz_tactical_breaching:dropped_magazine` | misc |
| entity.tacz_tactical_breaching.flashbang_grenade | `tacz_tactical_breaching:flashbang_grenade` | misc |
| entity.tacz_tactical_breaching.frag_grenade | `tacz_tactical_breaching:frag_grenade` | misc |
| entity.tacz_tactical_breaching.shell_casing | `tacz_tactical_breaching:shell_casing` | misc |

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| Advanced NBC Filter | `tacz_tactical_breaching:advanced_nbc_filter` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:advanced_nbc_filter] |
| Basic Filter | `tacz_tactical_breaching:basic_filter` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:basic_filter] |
| Tactical Magazine | `tacz_tactical_breaching:dropped_magazine` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:dropped_magazine] |
| Flashbang Grenade | `tacz_tactical_breaching:flashbang_grenade` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:flashbang_grenade] |
| Frag Grenade | `tacz_tactical_breaching:frag_grenade` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:frag_grenade] |
| Gas Mask | `tacz_tactical_breaching:gas_mask` | armor +0 head, armor_toughness +0 head; Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:gas_mask] |
| Handcuff Key | `tacz_tactical_breaching:handcuff_key` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:handcuff_key] |
| Handcuffs | `tacz_tactical_breaching:handcuffs` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:handcuffs] |
| Military Filter | `tacz_tactical_breaching:military_filter` | Obtain: recipe tacz:gun_smith_table_crafting×1 [tacz_tactical_breaching:military_filter] |

## Integrations

- **Requires:** TaCZ (`[1.1.8,)`).

## Evidence

- `pack/mods/tacz-tactical-breaching.pw.toml` (`tactical_breaching-tacz-sbw-neoforge-1.21.1-1.0.7.jar`, sha1 `24801f3f0d0008006d2248b2a6c4119e080cbe4a`, direct URL (`https://mediafilez.forgecdn.net/files/9231/797/tactical_breaching-tacz-sbw-neoforge-1.21.1-1.0.7.jar`), `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/tacz-tactical-breaching.tsv` (`13` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/tacz_tactical_breaching-common.toml`.
