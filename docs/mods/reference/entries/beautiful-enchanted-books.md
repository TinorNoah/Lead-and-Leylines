+++
path = "mods/beautiful-enchanted-books.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Beautiful Enchanted Books [MOD EDITION]

Beautiful Enchanted Books (`beb`, `BEB-NeoForge-1.21-7.0.0.jar`, `client` only, Apache License 2.0, author `CerbonXD`) gives enchanted books distinct per-enchantment textures and models (`0` TSV rows, `0` data files, `1755` asset files, `0` lang keys).

## In this pack

- **Build:** `BEB-NeoForge-1.21-7.0.0.jar` (`sha1:499ab0c3bdf30fa47dd03d4a458b0911c9508ece`, CurseForge `1083202` / file `10522158`, `side = "client"`, `pack/mods/beautiful-enchanted-books.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "beb"`, `version = "7.0.0"`, `pack_format = 15` (`"Beautiful Enchanted Books resources"`).
- **Dependencies:** Requires `neoforge` (`[21,)`, `BOTH`) and `minecraft` (`[1.21, 1.22)`, `BOTH`).
- **Bundled jar-in-jar (`META-INF/jarjar/metadata.json`):** `io.github.llamalad7:mixinextras-neoforge` `0.3.5` (`META-INF/jars/mixinextras-neoforge-0.3.5.jar`, `[0.3.5,)`).
- **Access transformer:** `META-INF/accesstransformer.cfg` is present in the jar but empty.
- **Mixins (`defaultRequire = 1`, `JAVA_17`):**
  - `beb-common.mixins.json`: `0` common, `1` client (`ItemRendererMixin`), `0` server.
  - `beb.mixins.json`: empty (`0` common, `0` client, `0` server).
- **Assets:** `877` JSON models and `877` PNG textures under `assets/<namespace>/{models,textures}/item/enchanted_book/` covering `119` vanilla and modded enchantment namespaces.
- **Pack overrides / runtime configs:** None under `pack/` and no runtime config file generated.

## Technical behaviour

- Replaces the OptiFine/CIT Resewn resource-pack edition (`969926`, deferred per `docs/mods/deferred.md:116`) with a native `ItemRendererMixin`-based book model switcher, requiring no CIT mod.
- **Doc drift (`docs/mods/utility.md:93`, `docs/mods/deferred.md:116`):** Both still list `BEB-NeoForge-1.21-6.0.0.jar`; the pack installs `7.0.0`.

## Integrations

- Standalone client visual mod; ships prebuilt book assets for `119` enchantment namespaces (only enchantments from installed mods appear in-game).

## Evidence

- `pack/mods/beautiful-enchanted-books.pw.toml` (`BEB-NeoForge-1.21-7.0.0.jar`, sha1 `499ab0c3bdf30fa47dd03d4a458b0911c9508ece`, CurseForge `1083202` / `10522158`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, `META-INF/accesstransformer.cfg`, `beb-common.mixins.json`, and `beb.mixins.json`.
- Jar asset scan (`1755` asset files: `877` JSON models, `877` PNG textures, `119` namespaces).
