---
name: test-server
description: Deploy the pack to the panel-hosted dedicated test server, or check that server's status and boot log. Use only when the user asks for the dedicated server; deploying deletes its world. Local checks use local-smoke-test.
---

# Dedicated test server

Details: [server/README.md](../../../server/README.md). Secrets come from `.env`; never print or commit them.

## Check only

- `python3 scripts/deploy_server.py --status`
- Boot log: `ssh myubuntu`, then `docker ps` and `docker logs --tail 300 <server-uuid>`. Read-only: never change the server over SSH.

## Before deploying

- **It deletes the world.** Pass `--keep-world` only when the user explicitly says to keep it.
- **It deploys the GitHub Release, not your working tree.** If Release `v<pack.toml version>` already has a server zip, that zip is deployed and local changes are ignored. If the Release exists without a zip, the script builds one from `pack/` and attaches it publicly. With no Release, it fails. To test unreleased changes, use `local-smoke-test` or cut a new version.
- `python3 scripts/deploy_server.py --from-local --dry-run` shows which case applies.

## Deploy

1. Pass `local-smoke-test` first.
2. `python3 scripts/deploy_server.py --from-local`
3. The script does not wait for boot. Follow the container log until NeoForge prints `Done (`, or it crashes. A new world builds Bastion Zero after `Done`, so expect lag at first.
4. Report the deployed version, whether the world was reset, and any crash, `Exception`, or mod-load error.

## Common failures

| Symptom | Cause |
|---|---|
| HTTP 401 | Wrong `PANEL_URL` or `PANEL_API_KEY` |
| `GH_TOKEN is required` | Missing from `.env`; Pelican can only pull from the Release |
| `unix_args.txt is missing` | The NeoForge egg install failed; read the panel's install log |
| Startup is `java … @unix_args.txt` | The egg's default startup is active, so the pack's JVM flags are ignored. It must be `bash run.sh` |
| Exit 137 | Out of memory; compare the heap with the container limit in `server/run.sh` |

For friends without a store listing: `python3 scripts/deploy_server.py --share-only` writes `dist/*.mrpack` for ATLauncher and does not touch the server.
