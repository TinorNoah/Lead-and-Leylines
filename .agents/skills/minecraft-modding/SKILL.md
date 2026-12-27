---
name: minecraft-modding
description: Use before adding, removing, updating, recommending, or troubleshooting any mod in this pack (including crash logs). Research, conflict checks, and approval; add-mod does the install.
---

# Mod changes in this pack

One NeoForge pack managed with packwiz. Versions: `pack/pack.toml` `[versions]`. Read [docs/mods/rules.md](../../../docs/mods/rules.md) first: it lists the chosen mod per role, bans, pins, sides, and configs to keep.

Four rules:

- Nothing is installed without research and the user's approval of the specific file. Asking for a mod by name is not that approval.
- Never bump Minecraft, NeoForge, or a shared library to make one mod fit. Propose that separately.
- Start from the saved research: the mod's page in [docs/mods/reference/](../../../docs/mods/reference/README.md), or `python3 scripts/mod_reference.py show <id>`. `check` says whether that page still matches the installed build and overrides.
- For new or changed behavior, confirm claims in the code of the exact build: `javap` or a decompiler, `neoforge.mods.toml`, `*.mixins.json`, data files, then this pack's configs, KubeJS, datapacks, and patches. Wikis and changelogs are leads. A registered ID or lang key is not proof.

## Add: research

1. **Need.** What should it do for players? Check [rules.md](../../../docs/mods/rules.md), [manifest.md](../../../docs/mods/manifest.md), and [deferred.md](../../../docs/mods/deferred.md) for a mod that already does it or an earlier rejection. A config, datapack, or KubeJS change may be enough.
2. **File.** `python3 scripts/lookup_mod.py <slug>` prints versions, loaders, dependencies, license, and `allowModDistribution`. Find a file for this exact Minecraft version and loader.
3. **Jar.** Download to the scratchpad, not the repo (ask first), and check:
   - `neoforge.mods.toml`: required and optional dependencies, version ranges, incompatibilities. Missing required deps are part of the proposal.
   - `*.mixins.json`: targets another installed mod already patches, especially `@Redirect` and `@Overwrite`.
   - Common code that loads client classes (crashes the dedicated server).
   - Textures `>=1024px` and `assets/minecraft/atlases/blocks.json`. The blocks atlas is at the GPU limit.
4. **Side.** `client` or `both`. Server logic is `both` so singleplayer matches.
5. **World data.** Blocks, items, entities, dimensions, worldgen: what is lost if it is removed later?
6. **First join.** Guidebooks, login messages, and keybind clashes. The rules turn guidebooks off and put them in the quest tomes.

## Add: approval

Recommend one file: what it adds and why this one, exact version and source, side, required deps, conflicts, config changes, performance and world-data cost, license and distribution flag. Then stop and wait.

- Approved: `add-mod`.
- Not a fit: add a row to `docs/mods/deferred.md` with the reason and what would change it.

## Update

1. `python3 scripts/check_outdated.py` reports what `packwiz update --all` would change without touching `pack/`. It cannot see direct-URL mods (no `[update]` block); check those by hand.
2. Check each candidate against "Pins and holds" in rules.md. `leylines_patches` exact-pins several mods; read the [patch README](https://github.com/TinorNoah/Lead-and-Leylines-Patches) before moving one.
3. If an update breaks something, do not silently hold or revert it. Ask: write a `leylines_patches` fix (preferred), pin, or update anyway.
4. A resource pack's exact filename is also listed in `pack/config/global_packs.toml`. Change both together, or the client can crash.
5. Compare the old and new jars, code and data. Release notes leave things out.
6. Finish with the records and checks in `add-mod`.

## Remove

1. State what players lose, including blocks and items in existing worlds, and get approval.
2. Read its reference page and the pages that link to it, then search for its mod ID in `pack/config/` (quests included), `pack/kubejs/`, and `pack/global_packs/`. Clean up what refers to it.
3. Drop a dependency only when no other mod needs it (`python3 scripts/mod_inventory.py --audit` lists libraries nothing depends on).
4. `packwiz remove <name>` from `pack/`. Record the reason in `docs/mods/deferred.md` or `rules.md`, then do the records and checks in `add-mod`.

## Troubleshoot

1. Get the actual log:
   - Client: `logs/latest.log`, `logs/kubejs/`, and `crash-reports/` in the Prism instance's `.minecraft`.
   - Smoke test: `dist/_smoke-test/logs/` and `crash-reports/`. Kept after a failure until the next run; `--keep` keeps them after a pass.
   - Dedicated server: read-only `ssh myubuntu`, then `docker logs <server-uuid>`.
2. Find the first real `Caused by`, not the last error. Name the mod and the class.
3. Check [known-client-asset-issues.md](../../../docs/mods/known-client-asset-issues.md), [load-fixes-inventory.md](../../../docs/mods/load-fixes-inventory.md), the patch README, and the mod's issue tracker.
4. Fix in this order: upstream update, config or datapack, `leylines_patches`. Removing a mod is the last resort and needs approval.
5. Reproduce the failure, apply the fix, and show it is gone. A dedicated-server boot cannot prove a client fix.
