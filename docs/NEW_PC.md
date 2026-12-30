# Set up on a new computer

Everything the pack needs is in this repository. Mods are not stored here: the scripts download them. A few private files are not in Git, because this repository is public. Copy those across by hand (step 3).

## 1. Install the tools

| Tool | Needed for |
|---|---|
| [Git](https://git-scm.com/) and [GitHub CLI](https://cli.github.com/) (`gh`) | Getting the code, pull requests, releases |
| [Python](https://www.python.org/) 3.11 or newer | Every script in `scripts/`. No extra packages needed |
| Java 21 | Running the game and the local test server |
| [Go](https://go.dev/), then packwiz | Editing the mod list |
| [Prism Launcher](https://prismlauncher.org/) | Playing and testing |
| [Bun](https://bun.sh/) | Only for the website in `site/` |

Install packwiz with Go, then make sure `packwiz help` works. If it is not found, add Go's `bin` folder (`~/go/bin`) to your `PATH`.

```bash
go install github.com/packwiz/packwiz@latest
```

On Windows, use `python` wherever these steps say `python3`.

## 2. Get the code

```bash
gh auth login
```

```bash
git clone https://github.com/TinorNoah/Lead-and-Leylines.git
```

```bash
cd Lead-and-Leylines
```

```bash
git config core.hooksPath .githooks
```

The compatibility mod is a separate repository. Clone it beside this one only if you will change it:

```bash
git clone https://github.com/TinorNoah/Lead-and-Leylines-Patches.git ../Lead-and-Leylines-Patches
```

## 3. Copy the private files

Unpack your private bundle (`lead-and-leylines-private.zip`) and copy everything inside its `repo` folder into the repository folder. Some names start with a dot, so show hidden files first. All of it is ignored by Git, so it cannot be committed by accident.

| File | What it is | Without it |
|---|---|---|
| `.env` | Passwords and keys. [`.env.example`](../.env.example) lists them | Building and playing work. Releasing does not |
| `docs/story/` | Private story drafts | Nothing breaks, but the drafts exist nowhere else |
| `.cache/mod-reference/` | Decompiled mod code and game data behind the [mod reference](mods/reference/README.md) | `mod_reference.py show` does not work until you run `python3 scripts/mod_reference.py export`. The decompiled code has to be made again |

Then open `.env` and fix `PRISM_INSTANCE_DIR`, which is a path on the old computer. Set it to the new instance folder, the one that holds `instance.cfg`. On a Mac or Linux this line is required, so if you have no bundle, copy `.env.example` to `.env` and fill in just that. On Windows you can leave it empty.

## 4. Set up the game

1. In Prism, create an instance named `Lead and Leylines`. Use the Minecraft and NeoForge versions in [`pack/pack.toml`](../pack/pack.toml), Java 21, and 10 GB of memory.
2. Close the game, then run the command below. The first run downloads several gigabytes.

```bash
python3 scripts/update_prism.py
```

3. Start the instance from Prism.

The bundle's `prism` folder holds your worlds, maps, screenshots, and game options. Copy them into the new instance's `.minecraft` folder.

## 5. Check that it works

```bash
python3 scripts/installed_catalog.py --check
```

```bash
python3 scripts/mod_reference.py check
```

```bash
python3 scripts/smoke_test.py --skip-bench
```

The last one starts a local test server. It takes a few minutes, longer the first time.

## Where to pick up

- [TODO.md](TODO.md): open work.
- [Connection check](mods/reference/CONNECTIONS.md): known pack problems, worst first. P1 and P2 stop the story from being finished.
- [HANDOFF.md](mods/reference/HANDOFF.md): state of the mod documentation. Four menu mods still need their files read, which step 4 downloads.
- [CONTRIBUTING.md](../CONTRIBUTING.md) and [AGENTS.md](../AGENTS.md): how work is done here.
