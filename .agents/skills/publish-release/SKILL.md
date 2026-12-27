---
name: publish-release
description: Publish a pack version (GitHub Release, then the dedicated server, then local Prism; CurseForge only on request). Use only when the user explicitly types /publish-release.
disable-model-invocation: true
---

# Publish a release

Policy: [docs/RELEASING.md](../../../docs/RELEASING.md). Defaults: a GitHub prerelease (`--channel alpha`), no CurseForge, and **the server world is deleted**. Never mention the server, panel, or join address in the changelog, commits, PRs, or release notes.

## 1. Prepare the version (branch and PR)

1. `CHANGELOG.md` `[Unreleased]` must have real bullets. If it has none, stop; do not invent any.
2. Set `version = "X.Y.Z"` in `pack/pack.toml`, `modpackVersion = "X.Y.Z"` in `pack/config/bcc-common.toml`, and the same version in the README Pack details table. Never reuse a shipped version.
3. Rename `[Unreleased]` to `## [X.Y.Z] - YYYY-MM-DD` and add a new empty `[Unreleased]` with Added, Changed, Fixed, and Removed.
4. `packwiz refresh` from `pack/`.
5. Run the checks; CI is disabled, so nothing else will:

   ```bash
   python3 scripts/installed_catalog.py --check
   python3 scripts/mod_inventory.py --check
   ```

6. Confirm the shipped mods and configs have passed `local-smoke-test`.
7. Merge to `main`.

## 2. Release (from `main`)

`release.py` refuses to run off `main`, with a dirty tree (untracked files count), or when the tag exists.

1. `git pull`, then `python3 scripts/release.py vX.Y.Z --dry-run`. Check the notes and the plan.
2. `python3 scripts/release.py vX.Y.Z`

| The user asked for | Add |
|---|---|
| A public stable release | `--channel release` |
| CurseForge | `--upload-stores` (needs `CURSEFORGE_TOKEN` and `CURSEFORGE_PROJECT_ID` in `.env`). `--curseforge` fails while GitHub Actions is disabled |
| GitHub only | `--skip-server` |
| Keep the server world | `--skip-server`, then `python3 scripts/deploy_server.py --from-local --keep-world` |

Close the game first, or pass `--skip-prism`.

## 3. Confirm

1. The Release has the client zip, `.mrpack`, and server zip.
2. The server booted: see "Check only" in `test-server`.
3. Give the user the Release URL and list anything skipped or failed.

If a step fails after the tag exists, do not retag or re-upload. Finish the remaining step with its own script (`deploy_server.py --from-local`, `update_prism.py`), or cut a new version.
