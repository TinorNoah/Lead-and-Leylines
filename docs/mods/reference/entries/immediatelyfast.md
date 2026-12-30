+++
path = "mods/immediatelyfast.pw.toml"
kind = "performance"
status = "verified"
evidence = ["jar-meta"]
checked = 2026-12-30
gaps = []
+++

# ImmediatelyFast

ImmediatelyFast (`immediatelyfast`, `ImmediatelyFast-NeoForge-1.6.15+1.21.1.jar`, `client` side, `LGPL-3.0-or-later`, author `RK_01`) batches and optimizes immediate-mode rendering, HUD overlays, and GUI screens (`0` TSV rows, `91` outer jar files, `0` data, `1` asset, `74` main decompiled Java files).

## In this pack

- **Build:** `ImmediatelyFast-NeoForge-1.6.15+1.21.1.jar` (`sha1:f991166f7c82b493481c876e3c83c9fac4159671`, CurseForge `686911` / file `9165518`, `side = "client"`, `pack/mods/immediatelyfast.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "immediatelyfast"`, `version = "1.6.15+1.21.1"`, `displayName = "ImmediatelyFast"`, `pack_format = 13`, `29`-line access transformer. Bundles `Reflect 1.6.2` (`60` decompiled files).
- **Dependencies:** Requires `minecraft` `[1.21,1.21.1]` and `neoforge` `[21.0.0,)` (`side = "CLIENT"`).
- **Mixins (`net.raphimc.immediatelyfast.injection.ImmediatelyFastMixinPlugin`, `required: true`, `defaultRequire = 1`):** `41` client mixins (`0` common, `0` server):
  - `immediatelyfast-common.mixins.json`: `35` client.
  - `immediatelyfast-neoforge.mixins.json`: `6` client (`core.MixinNeoForgeRenderTypes`, `hud_batching.MixinGuiLayerManager`, `hud_batching.compat.appleskin.MixinAppleSkin_HUDOverlayHandler`, `hud_batching.compat.ftbchunks.MixinFTBChunks_FTBChunksClient`, `hud_batching.compat.irons_spellbooks.MixinIronsSpellbooks_SpellBarOverlay`, `screen_batching.MixinClientHooks`).
- **Pack overrides:** Intentionally NOT placed under `pack/config/defaultoptions/extra/config/` because `ImmediatelyFastMixinPlugin.onLoad()` writes `immediatelyfast.json` before `GameConfig.<init>()` executes (`docs/mods/configs.md:16`, `docs/audit/audit.md:195`).

## Technical behaviour

- Batches immediate-mode draw calls across HUD layers, screens, and entities, with NeoForge-specific compatibility mixins for AppleSkin, FTB Chunks, and Iron's Spellbooks HUD overlays.

## Evidence

- `pack/mods/immediatelyfast.pw.toml` (`ImmediatelyFast-NeoForge-1.6.15+1.21.1.jar`, sha1 `f991166f7c82b493481c876e3c83c9fac4159671`, CurseForge `686911` / `9165518`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/jarjar/metadata.json`, and `immediatelyfast-*.mixins.json`.
- `docs/mods/configs.md:16` and `docs/audit/audit.md:195`.
