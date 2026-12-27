---
name: add-mod
description: Install a mod file the user has approved with packwiz, then update the manifest, catalog, and changelog. Also use for the record-keeping after a mod is removed or updated. Not for research; minecraft-modding comes first.
---

# Install a mod and update the records

Needs an approved file from `minecraft-modding`. No approval, no install.

## Install (from `pack/`)

1. Confirm the approved file still matches `[versions]` in `pack.toml`.
2. Use the first source that applies ([distribution.md](../../../docs/mods/distribution.md) explains why):

   | Case | Command or file | Must end up with |
   |---|---|---|
   | On CurseForge | `packwiz curseforge install --addon-id <id> --file-id <id>` | `[update.curseforge]` |
   | On CurseForge, `allowModDistribution = false` | Hand-written `.pw.toml` with the CurseForge CDN `[download] url` and hash. Copy the shape of `pack/mods/subterrous.pw.toml`. | No `[update]` block and no `metadata:curseforge`, or `packwiz-installer` aborts |
   | Not on CurseForge | `packwiz modrinth install --project-id <id> --version-id <id> -y` (no slug) | `[update.modrinth]` |

   A slug search that finds nothing does not prove a mod is missing from CurseForge. Look up its ID.
3. Install the approved required deps only. Check that packwiz did not add or change anything else: `git status pack/`.
4. Set `side` in each new `.pw.toml`. Packwiz's guess is often wrong.
5. Apply the approved config changes under `pack/config/`. Do not commit every generated default.
6. `packwiz refresh`.

## Records (from the repo root)

1. Hand-edit `docs/installed/catalog.toml`: category, group, blurb, tags. Rules: [MAINTENANCE.md](../../../docs/installed/MAINTENANCE.md). Then `python3 scripts/installed_catalog.py`.
2. `docs/mods/manifest.md` is generated, so never edit it by hand. Close the game, run `python3 scripts/update_prism.py` to fetch the new jars, then `python3 scripts/mod_inventory.py --write`. It reads the catalog, so do step 1 first.
3. Add the reason to the matching decision log in `docs/mods/`. Add to `rules.md` only for a new ban, pin, side, or must-keep config.
4. Mod reference, for an add, an update, or a removal, dependencies included. Follow [MAINTENANCE.md](../../../docs/installed/MAINTENANCE.md#mod-reference): `python3 scripts/mod_reference.py check` names the pages, you update them from the code, then `stamp` those paths and `index`.
5. `update-changelog` if players will notice.

## Check

CI is disabled, so these are the only checks:

```bash
python3 scripts/installed_catalog.py --check
python3 scripts/mod_inventory.py --check
python3 scripts/mod_reference.py check
python3 scripts/mod_inventory.py --audit
```

In the audit, look for new side suspects, duplicate IDs, and atlas growth. Then run `local-smoke-test`. For anything client-side or a large content add, boot a client too.

Commit TOML, configs, docs, and generated catalog files. Never `.jar` files.
