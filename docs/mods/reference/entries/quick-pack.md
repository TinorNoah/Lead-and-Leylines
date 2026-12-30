+++
path = "mods/quick-pack.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# quick pack

quick pack (`quick_pack`, `quick-pack-neoforge-1.5.2-1.21.1.jar`, `both` sides, `GPLv3`, author `Drex`) speeds up zip-based datapack and resource-pack loading (`0` TSV rows, `0` data files, `1` asset file `assets/quick-pack/icon.png`, `14` decompiled Java files).

## In this pack

- **Build:** `quick-pack-neoforge-1.5.2-1.21.1.jar` (`sha1:f833d01c80bf8774e84026fb101792b4c382b3d3`, CurseForge `1380888` / file `9718813`, `side = "both"`, `pack/mods/quick-pack.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "quick_pack"`, `version = "1.5.2"`, `displayName = "quick-pack"`.
- **Mixins (`quick-pack.mixins.json`, `required: true`, `defaultRequire = 1`):** `4` common (`FilePackResourcesAccessor`, `FilePackResourcesMixin`, `FileResourcesSupplierMixin`, `SharedZipFileAccessAccessor`) + `5` client (`FontManagerMixin`, `FontSetMixin`, `GuiMixin`, `LoadingOverlayMixin`, `SpriteLoaderMixin`) = `9` mixins (`0` server).
- **Pack overrides / runtime config:** None shipped under `pack/` and no runtime config file generated.

## Technical behaviour

- Optimizes zip resource-pack and datapack file access (`FilePackResourcesMixin`, `FileResourcesSupplierMixin`) alongside client font, sprite, and loading-overlay paths.

## Integrations

- **ModernFix:** Complements [ModernFix](modernfix.md) during datapack and resource-pack loading (`docs/mods/performance.md:53`).

## Evidence

- `pack/mods/quick-pack.pw.toml` (`quick-pack-neoforge-1.5.2-1.21.1.jar`, sha1 `f833d01c80bf8774e84026fb101792b4c382b3d3`, CurseForge `1380888` / `9718813`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `quick-pack.mixins.json`.
- Pack note in `docs/mods/performance.md:53`.
