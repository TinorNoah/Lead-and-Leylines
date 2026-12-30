+++
path = "mods/buff-mobs.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# BuffMobs

BuffMobs (`buffmobs`, `buffmobs-4.0.2-mc1.21.1-neoforge.jar`, `both` sides, MIT License) buffs hostile and neutral mobs with configurable attribute multipliers, optional day scaling, and harmful on-hit status effects (`0` TSV rows, `0` data files, `3` asset files, `716` lang keys including `234` tooltip/description/message/advancement keys, `31` decompiled source files).

## In this pack

- **Build:** `buffmobs-4.0.2-mc1.21.1-neoforge.jar` (`sha1:bdb0e0b45dcd84a1523053e0b1fb9cca6bb011df`, CurseForge `1325553` / file `9660555`, `side = "both"`, `pack/mods/buff-mobs.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "buffmobs"`, `version = "4.0.2+mc1.21.1-neoforge"`, `pack_format = 34`, `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.1.0,)`, `BOTH`) and `minecraft` (`[1.21.1,1.21.2)`, `BOTH`). Optional: `configured` (`[2.6.0,)`, `CLIENT`, not installed).
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/buffmobs.toml`):**
  - `[general]`: `enabled = true`, `visualEffects = true`.
  - `[dayScaling]`: `enabled = false` (`interval = 7`, `multiplier = 0.1`, `maxMultiplier = 5.0`).
  - `[attributes]`: `healthMultiplier = 1.5`, `damageMultiplier = 1.5`, `speedMultiplier = 1.0`, `attackSpeedMultiplier = 1.0`, `armorAddition = 5.0`, `armorToughnessAddition = 0.0`.
  - `[harmfulEffects]`: `enabled = true`, `chance = 0.15`, `poisonDuration = 5`, `slownessDuration = 3`, `witherDuration = 3` (all three enabled).
  - `[dimensionScaling]`: `mode = "SCALING"`, all slots unconfigured (`dimensionName = ""`).

## Technical behaviour

- Applies flat `+5.0` armor and `1.5×` health/damage scaling plus a `15%` chance to inflict Poison, Slowness, or Wither on hit; day-based progressive scaling is disabled (`dayScaling.enabled = false`).

## Integrations

- **Optional:** `configured` (not installed).

## Evidence

- `pack/mods/buff-mobs.pw.toml` (`buffmobs-4.0.2-mc1.21.1-neoforge.jar`, sha1 `bdb0e0b45dcd84a1523053e0b1fb9cca6bb011df`, CurseForge `1325553` / `9660555`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and runtime `.cache/mod-reference/server-config/buffmobs.toml`.
