+++
path = "mods/better-advancements.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Better Advancements

Better Advancements (`betteradvancements`, `BetterAdvancements-NeoForge-1.21.1-0.4.3.21.jar`, `client` only, `"Don't Be a Jerk"` non-commercial care-free license, author `way2muchnoise`) replaces the vanilla advancements screen with a larger, clearer layout (`0` TSV rows, `0` data files, `6` asset files, `1` lang key, `32` decompiled source files).

## In this pack

- **Build:** `BetterAdvancements-NeoForge-1.21.1-0.4.3.21.jar` (`sha1:870521cfaa1a4cb6c830e2409e8b9e4cf179aff2`, CurseForge `272515` / file `5850587`, `side = "client"`, `pack/mods/better-advancements.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "betteradvancements"`, `version = "0.4.3.21"`, `displayTest = "NONE"`, `pack_format = 18` (`"BetterAdvancements Resources"`), `0` mixins.
- **Dependencies:** Requires `neoforge` (`[21.1.0,)`, `CLIENT`) and `minecraft` (`[1.21.1, 1.22)`, `CLIENT`).
- **Access transformer (`META-INF/accesstransformer.cfg`):** Opens `AbstractContainerScreen` (`imageWidth`, `leftPos`, `topPos`) and `AdvancementTabType`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`betteradvancements-client.toml`):** `uiScaling = 100`, `criteriaDetail = "Default"`, `criteriaDetailRequiresShift = false`, `doAdvancementsBackgroundFade = true`, `showDebugCoordinates = false`, `orderTabsAlphabetically = false`, `addInventoryButton = false`, `defaultDrawDirectLines = false`, `defaultHideLines = false`, `onlyUseAboveAdvancementTabs = false`, plus default hex icon/title/line colors (`#FFFFFF`, `#0489C1`, `#DBA213`).

## Technical behaviour

- Client-only GUI replacement using NeoForge's screen events and access-transformed container/tab fields rather than mixins.

## Integrations

- Standalone client UI improvement; no declared mod integrations.

## Evidence

- `pack/mods/better-advancements.pw.toml` (`BetterAdvancements-NeoForge-1.21.1-0.4.3.21.jar`, sha1 `870521cfaa1a4cb6c830e2409e8b9e4cf179aff2`, CurseForge `272515` / `5850587`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and `META-INF/accesstransformer.cfg`.
- Runtime `config/betteradvancements-client.toml`.
