---
name: local-smoke-test
description: Boot the pack on a local dedicated server to check a mod, config, datapack, or KubeJS change. Use after add-mod or any pack edit, and before test-server.
---

# Local smoke test

From the repo root:

| Need | Command |
|---|---|
| Does it still boot? | `python3 scripts/smoke_test.py --skip-bench` (300 s limit, no report) |
| Normal check after a mod or config change | `python3 scripts/smoke_test.py --note "<what changed>"` (900 s limit) |
| Keep the world and logs after a pass | add `--keep` |
| Find the cause of a slowdown | add `--profile` (Spark, throwaway server only, never a pack mod) |

Run it in the background; it can outlast a foreground command. Do not clear the packwiz cache or `.cache/mod-files`.

## Read the result

1. **Exit code.** Non-zero is a crash, timeout, or failed stop. Logs stay in `dist/_smoke-test/` until the next run. Take the first `Caused by` to `minecraft-modding`.
2. **Log.** Exit 0 only means it booted and stopped. With `--keep`, check `dist/_smoke-test/logs/latest.log` and `logs/kubejs/` for new errors from what you changed: recipe and loot parse errors, KubeJS errors, mixin warnings.
3. **Numbers.** Compare the new report with recent rows in [docs/smoke-runs/index.md](../../../docs/smoke-runs/index.md). CPS and boot time vary a lot between identical runs, so rerun on an idle machine before calling a regression.

The benchmark adds a report and an index row under `docs/smoke-runs/`. Commit them with the change they measured, not for throwaway runs.

## What it cannot show

- Client problems: rendering, screens, JEI, keybinds, client Mixins (including those in `leylines_patches`). Sync with `python3 scripts/update_prism.py` and boot the game. `scripts/client_boot_bench.py` times client startup.
- Joining: no player ever logs in, and protocol bots are rejected ([join-test README](../../../scripts/join-test/README.md)). Only a real client can check first-join behavior and quests.
- Existing worlds: every run starts a new world.

Report which of these the change still needs.
