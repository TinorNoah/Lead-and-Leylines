---
name: modpack-audit
description: Read-only comparison of this pack with a reference modpack in one area (performance, conflicts and fixes, configs, startup and memory, or maintenance). Use only when the user names a reference pack to compare against. Not for installing mods or general code review.
---

# Modpack audit

Compare one area, write a report, change nothing else.

## Before starting

1. You need a **reference pack** and **one area** from the table below. Ask if either is missing.
2. Read what is already known, and do not repeat it:
   - [docs/audit/](../../../docs/audit/): current audit, five-pack research, and the optimization plan.
   - `docs/audit_atm-10_phase1.md` to `phase5.md`: all five areas against ATM-10, at pack 0.1.24. Historical.
   - [docs/mods/rules.md](../../../docs/mods/rules.md): deliberate choices. A difference listed there is not a gap.
3. Clone outside the repo: `git clone --depth 1 <url> ../_reference_<name>`. If the folder exists, check its remote and update it.
4. Get the reference's real mod list. Many packs, ATM-10 included, commit only configs, and a committed config does not prove the mod is installed. Take the list from the published CurseForge or Modrinth manifest, or state that it is unknown.

| # | Area | Look at |
|---|---|---|
| 1 | Performance | Optimizer mods and configs, JVM flags, entity, chunk, and render tuning |
| 2 | Conflicts and fixes | KubeJS, datapack overrides, patch mods, removed mods |
| 3 | Configs | Server and client configs, `defaultconfigs`, datapacks, resource packs |
| 4 | Startup and memory | Launch scripts, caches, load time, heap |
| 5 | Maintenance | Versioning, changelog, tests, update process |

## Rules

- The report is the only file you create in this repo.
- Cite a path and line or key for every finding. Mark each `VERIFIED` (seen in files), `INFERRED` (with the reasoning), or `UNKNOWN`.
- Before recommending a mod, config key, or flag, confirm it exists for this Minecraft version, loader, and installed mod version.
- Say which findings do not transfer and why. Never recommend copying configs wholesale.
- Use this pack's own measurements (`docs/smoke-runs/`, `docs/audit/*.json`) over general claims.

## Report

Write `docs/audit/<reference>-<area>.md`:

1. Versions, mod counts, and sources for both packs, plus what could not be determined.
2. Comparison table: `Area | Reference | This pack | Difference | Evidence | Confidence`.
3. Recommendations ranked by impact against risk, each with how to test it.
4. What this pack does differently on purpose.
5. Open questions.

In chat, give the top five findings and the main uncertainties, then stop. Approved items are separate work through `minecraft-modding`, `add-mod`, and `local-smoke-test`.
