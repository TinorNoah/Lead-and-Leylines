+++
path = "mods/clumps.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta", "code"]
checked = 2026-12-30
gaps = []
+++

# Clumps

Clumps (`clumps`, `Clumps-neoforge-1.21.1-19.0.0.1.jar`, `both` sides, `MIT`, author `Jared`) merges nearby experience orbs into single entities and removes pickup delay (`0` TSV rows, `0` data files, `0` asset files, `15` decompiled Java files).

## In this pack

- **Build:** `Clumps-neoforge-1.21.1-19.0.0.1.jar` (`sha1:fa2576297c7bd12b28aa7070e8141792bd66da4c`, CurseForge `256717` / file `5623731`, `side = "both"`, `pack/mods/clumps.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "clumps"`, `version = "19.0.0.1"`, `displayName = "Clumps"`, `pack_format = 6`, `0` access transformer lines.
- **Dependencies:** Requires `neoforge` `[4,)` and `minecraft` `[1.21.1]`.
- **Mixins (`clumps.mixins.json`):** `2` common mixins (`0` client, `0` server): `ExperienceOrbAccess`, `MixinExperienceOrb`.
- **Pack overrides / runtime config:** None shipped under `pack/` and no runtime config file generated.

## Technical behaviour

- `MixinExperienceOrb` implements `IClumpedOrb` on `ExperienceOrb`, aggregating nearby orbs into a clumped value/count map to reduce entity count and tick overhead.
- `Clumps` wires `ClumpsCommon.pickupXPEvent` to post NeoForge's `PlayerXpEvent.PickupXp` and respect cancellation when awarding clumped orbs without vanilla pickup delay.

## Evidence

- `pack/mods/clumps.pw.toml` (`Clumps-neoforge-1.21.1-19.0.0.1.jar`, sha1 `fa2576297c7bd12b28aa7070e8141792bd66da4c`, CurseForge `256717` / `5623731`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `clumps.mixins.json`, `Clumps.java`, and `MixinExperienceOrb.java`.
- Pack note in `docs/mods/performance.md:33`.
