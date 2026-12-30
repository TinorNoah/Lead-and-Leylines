+++
path = "mods/shatterbyte-lib.pw.toml"
kind = "library"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# ShatterLib | OctoLib

ShatterLib / OctoLib (`octolib`, `OctoLib-NEOFORGE-0.6.3.3-1.21.jar`, `both` sides, All Rights Reserved, author `OctoStudios`) is a shared library for OctoStudios mods (`0` TSV rows, `0` data files, `3` asset files, `0` lang keys, `130` main decompiled source files).

## In this pack

- **Build:** `OctoLib-NEOFORGE-0.6.3.3-1.21.jar` (`sha1:13f9804713b57daf4b1f3a519dabd3225c51ef67`, CurseForge `916747` / file `9809320`, `side = "both"`, `pack/mods/shatterbyte-lib.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "octolib"`, `version = "0.6.3.3"`, no `pack.mcmeta`.
- **Dependencies:** Requires `neoforge` (`[21.0,)`, `BOTH`), `minecraft` (`[1.21,)`, `BOTH`), and `architectury` (`[13.0.2,)`, `AFTER`, `BOTH`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `org.yaml:snakeyaml` `2.2` (`META-INF/jars/snakeyaml-2.2.jar`, `[2.2,)`, `121` decompiled files), backing YAML configuration support for OctoStudios mods.
- **Mixins (`octolib-common.mixins.json`, `defaultRequire = 1`, `0` common, `11` client, `0` server):**
  - Client: `AbstractContainerScreenMixin`, `AbstractWidgetAccessor`, `AbstractWidgetMixin`, `ClientLevelMixin`, `GameRendererMixin`, `GuiMixin`, `MinecraftMixin`, `ParticleEngineMixin`, `ScreenMixin`, `chromatic_aberration.GameRendererMixin`, `post_effect.GameRendererMixin`.
- **Pack overrides / runtime configs:** None under `pack/` and no standalone runtime config generated.

## Technical behaviour

- Provides shared utilities, rendering/post-effect/screen mixins, and bundled SnakeYAML `2.2` for OctoStudios mods on NeoForge.

## Integrations

- **Required:** `architectury` (`[13.0.2,)`).
- **Used by:** [Not Enough Recipe Book](notenoughrecipebook.md) (`nerb`, requires `octolib` `[0.6.2,)`).

## Evidence

- `pack/mods/shatterbyte-lib.pw.toml` (`OctoLib-NEOFORGE-0.6.3.3-1.21.jar`, sha1 `13f9804713b57daf4b1f3a519dabd3225c51ef67`, CurseForge `916747` / `9809320`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/metadata.json`, and `octolib-common.mixins.json`.
- Decompiled source counts from `.cache/mod-reference/kit/dossier/shatterbyte-lib.md` (`130` main, `121` nested `snakeyaml-2.2`).
