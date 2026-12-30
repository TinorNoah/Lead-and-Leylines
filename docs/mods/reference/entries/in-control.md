+++
path = "mods/in-control.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# In Control!

In Control! (`incontrol`, `incontrol-1.21-10.5.0.jar`, `both` sides, MIT License, author `McJty`) provides rule-driven mob spawn filtering and per-player spawn caps (`0` TSV rows, `3` data files, `1` asset file, `2` lang keys, `114` decompiled source files).

## In this pack

- **Build:** `incontrol-1.21-10.5.0.jar` (`sha1:5cbc7d4652965384277e171e319b2f5756719f86`, CurseForge `257356` / file `10471864`, `side = "both"`, `pack/mods/in-control.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "incontrol"`, `version = "${file.jarVersion}"` (`10.5.0`), `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.0,)`, `BOTH`). Optional: `lostcities` (`[1.21-8.2.1,)`, not installed), `kubejs` (`[2101,)`, `AFTER`, installed).
- **Pack override (`pack/config/incontrol/spawn.json`):**
  1. Denies Overworld `hostile` spawns (`when: "position"`) within `maxspawndist: 96` blocks of world spawn.
  2. Denies `iceandfire:ice_dragon` and `iceandfire:lightning_dragon` (`when: "onjoin"`) in the Overworld within `maxspawndist: 1500` blocks of world spawn.
  3. Denies `50%` (`random: 0.5`) of `born_in_chaos_v1` and `tacz_bandits` spawns (`when: "position"`) in the Overworld within `maxspawndist: 800` blocks of world spawn.
  4. Caps Nether `hostile` spawns (`when: "position"`) at `45` per player (`perplayer: true`).
- **Runtime config (`config/incontrol-server.toml`):** `[general]` `cacheRetentionTicks = 10`, `perPlayerRadius = 100`.

## Technical behaviour

- Enforces spawn safety around the world spawn / Bastion Zero hub and prevents early dragon or Nether mob-cap saturation (`docs/mods/configs.md:57`, `docs/mods/rules.md:47`).

## Integrations

- **Optional:** [KubeJS](kubejs.md) (installed), `lostcities` (not installed).
- **Rules target:** `iceandfire`, [Born in Chaos](born-in-chaos.md) (`born_in_chaos_v1`), and `tacz_bandits`.

## Evidence

- `pack/mods/in-control.pw.toml` (`incontrol-1.21-10.5.0.jar`, sha1 `5cbc7d4652965384277e171e319b2f5756719f86`, CurseForge `257356` / `10471864`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack/config/incontrol/spawn.json`, and runtime `.cache/mod-reference/server-config/incontrol-server.toml`.
