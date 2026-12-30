+++
path = "datapacks/compat-epic-fight-ice-and-fire.pw.toml"
kind = "datapack"
status = "verified"
evidence = ["data"]
checked = 2026-12-29
gaps = []
+++

# Compat Ice and Fire/Community Edition + Epic Fight + Weapons of Miracles

Compat Ice and Fire/Community Edition + Epic Fight + Weapons of Miracles (`IceAndFire_fight.zip`, `both` sides) is a datapack supplying Epic Fight weapon capability mappings for 17 Ice and Fire weapons (`0` TSV rows).

## In this pack

- **Build:** `IceAndFire_fight.zip` (`side = "both"`, `pack/datapacks/compat-epic-fight-ice-and-fire.pw.toml`, downloaded via direct URL).
- **Loaded via:** `pack/config/global_packs.toml` (`[datapacks].required` includes `"datapacks/"`).

## Technical behaviour

- **`pack.mcmeta`:** `pack_format = 48`, description `IceAndFire_Fight_1211`.
- **Archive contents (`19` entries):**
  - `1` Epic Fight weapon type: `data/epicfight/capabilities/weapons/types/iceandfire_longsword.json`.
  - `17` Ice and Fire weapon capability JSONs under `data/iceandfire/capabilities/weapons/`: `dragonbone_sword`, `dragonbone_sword_fire`, `dragonbone_sword_ice`, `dragonbone_sword_lightning`, `dragonsteel_fire_sword`, `dragonsteel_ice_sword`, `dragonsteel_lightning_sword`, `dread_queen_sword`, `stymphalian_bird_dagger`, `tide_trident`, `troll_weapon_axe`, `troll_weapon_column`, `troll_weapon_column_forest`, `troll_weapon_column_frost`, `troll_weapon_hammer`, `troll_weapon_trunk`, and `troll_weapon_trunk_frost`.

## Integrations

- **Bridges:** [epic-fight-mod](epic-fight-mod.md) and [iceandfire-ce](iceandfire-ce.md).

## Evidence

- `pack/datapacks/compat-epic-fight-ice-and-fire.pw.toml` (`IceAndFire_fight.zip`, sha1 `08cb2c58a4ce68a90e2d64296fc34ab75bce431a`, `side = "both"`).
- `pack/config/global_packs.toml`.
- `IceAndFire_fight.zip` (`pack.mcmeta`, `18` capability JSON files).
