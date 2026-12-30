+++
path = "mods/jupiter.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Jupiter

Jupiter (`jupiter`, `jupiter-2.3.7-1.21.1-neoforge.jar`, `both` sides, `LGPL-3.0`, author `IAFEnvoy`) is an auto-sync configuration library required by IceAndFire Community Edition (`0` TSV rows, `0` data files, `2` asset files, `45` lang keys, `114` decompiled source files).

## In this pack

- **Build:** `jupiter-2.3.7-1.21.1-neoforge.jar` (`sha1:569fb484ea5c8e8d690945ad4cd132131a719751`, CurseForge `1072905` / file `7738312`, `side = "both"`, `pack/mods/jupiter.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "jupiter"`, `version = "2.3.7"`, `pack_format = 15`.
- **Dependencies:** Requires `neoforge` (`[1,)`, `BOTH`) and `minecraft` (`[1.21],[1.21.1]`, `BOTH`).
- **Mixins (`jupiter.mixins.json`, `defaultRequire = 1`):** `1` common (`AutoConfigAccessor`), `1` client (`AutoConfigMixin`), `0` server.
- **Pack overrides:** None under `pack/`. Generates runtime `config/jupiter.json`.

### Problems found

- **Upstream log noise (`docs/mods/load-fixes-inventory.md:339,348`):** Jupiter emits `Cannot find suitable entry` WARN floods when flat key lookups encounter nested config tables (`IAFEnvoy/Jupiter#9`).

## Technical behaviour

- Provides server-to-client synced configuration screens and storage built on AutoConfig hooks.

## Integrations

- **Used by:** `iceandfire` (IceAndFire Community Edition) alongside [Uranus](uranus.md).

## Evidence

- `pack/mods/jupiter.pw.toml` (`jupiter-2.3.7-1.21.1-neoforge.jar`, sha1 `569fb484ea5c8e8d690945ad4cd132131a719751`, CurseForge `1072905` / `7738312`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `jupiter.mixins.json`.
