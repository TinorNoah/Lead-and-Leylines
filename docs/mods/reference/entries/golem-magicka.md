+++
path = "mods/golem-magicka.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# Golem Magicka

Golem Magicka (`golemmagicka`, `golemmagicka-1.1.2.jar`, `both` sides, `LGPL-2.1`, author `lcy0x1`) lets [Modular Golems](modulargolems.md) cast spells from [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md) (`1` TSV row, `23` data files, `9` asset files, `17` lang keys, `49` main decompiled source files).

## In this pack

- **Build:** `golemmagicka-1.1.2.jar` (`sha1:df98ba2cf46bf93cae9c8082d30ead9fb369bbda`, CurseForge `1501988` / file `8444132`, `side = "both"`, `pack/mods/golem-magicka.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "golemmagicka"`, `version = "1.1.2"`, `pack_format = 9` (`"modular golem resources"`), `1`-line `META-INF/accesstransformer.cfg`.
- **Dependencies:** Requires `neoforge` (`[21.1.4,)`, `BOTH`), `minecraft` (`[1.21,1.22)`, `BOTH`), `l2library` (`[3.0.0,)`, `BOTH`), `modulargolems` (`[3.1.29,)`, `BOTH`), and `irons_spellbooks`.
- **Bundled jar-in-jar:** `mob_weapon_api` `3.0.16` (`98` decompiled files).
- **Mixins (`golemmagicka.mixins.json`, `defaultRequire = 1`):** `2` common (`AbstractGolemMixin`, `UtilsMixin`), `0` client, `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/l2configs/golemmagicka-server.toml`):** `manaMendingRate = 10.0`.

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Mana Mending | `golemmagicka:mana_mending` | Modular Golems modifier (`modulargolems:modifier` registry) regenerating golem health using mana (`manaMendingRate = 10.0`). |

## Technical behaviour

- Bridges Modular Golems AI/weapon hooks with Iron's Spells casting via bundled `mob_weapon_api`.

## Integrations

- **Required:** [L2 Library](l2library.md), [Modular Golems](modulargolems.md), [Iron's Spells 'n Spellbooks](irons-spells-n-spellbooks.md).

## Evidence

- `pack/mods/golem-magicka.pw.toml` (`golemmagicka-1.1.2.jar`, sha1 `df98ba2cf46bf93cae9c8082d30ead9fb369bbda`, CurseForge `1501988` / `8444132`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `golemmagicka.mixins.json`, and runtime `.cache/mod-reference/server-config/l2configs/golemmagicka-server.toml`.
- `docs/mods/reference/data/golem-magicka.tsv` (`1` row).
