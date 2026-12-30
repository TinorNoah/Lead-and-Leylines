+++
path = "mods/born-in-chaos-jade-compat.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Born in Chaos Jade compat

Born in Chaos Jade compat (`infected_ore_info`, `infected_ore_info-1.1.0.jar`, `client` only, MIT License) disguises [Born in Chaos](born-in-chaos.md) infected diamond ore as vanilla diamond ore in [Jade](jade.md) tooltips (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `0` mixins, `2` decompiled source files).

## In this pack

- **Build:** `infected_ore_info-1.1.0.jar` (`sha1:199f144aeded02cf2461cfb61eb3e8d85ab70e4d`, CurseForge `1510842` / file `8700301`, `side = "client"`, `pack/mods/born-in-chaos-jade-compat.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "infected_ore_info"`, `version = "1.1.0"`, template `authors = "YourName"`.
- **Dependencies:** Requires `neoforge` (`[21.1,21.2)`, `BOTH`), `minecraft` (`[1.21.1,1.21.2)`, `BOTH`), `jade` (`[15.3,16)`, `AFTER`, `BOTH`), and `born_in_chaos_v1` (`[1.7,2)`, `AFTER`, `BOTH`).
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Minimal 2-class Jade plugin preventing infected diamond ore from being spoiled by HUD block tooltips before mining.
- Upstream `META-INF/neoforge.mods.toml` retains the template placeholder `authors = "YourName"`.

## Integrations

- **Required:** [Born in Chaos](born-in-chaos.md) (`born_in_chaos_v1`), [Jade](jade.md).

## Evidence

- `pack/mods/born-in-chaos-jade-compat.pw.toml` (`infected_ore_info-1.1.0.jar`, sha1 `199f144aeded02cf2461cfb61eb3e8d85ab70e4d`, CurseForge `1510842` / `8700301`, `side = "client"`).
- `META-INF/neoforge.mods.toml` and dossier `.cache/mod-reference/kit/dossier/born-in-chaos-jade-compat.md`.
