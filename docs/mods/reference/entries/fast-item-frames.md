+++
path = "mods/fast-item-frames.pw.toml"
kind = "performance"
status = "verified"
evidence = ["data", "runtime-data", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Fast Item Frames

Fast Item Frames (`fastitemframes`, `FastItemFrames-v21.1.6-1.21.1-NeoForge.jar`, `both` sides, MPL-2.0, author `Fuzs`) replaces item frame entities with block-backed frames that can be colored and made invisible (`2` `block` TSV rows, `0` lang keys, `0` configs).

## In this pack

- **Build:** `FastItemFrames-v21.1.6-1.21.1-NeoForge.jar` (`sha1:76bf4f0ae0117c86e0d5fda598d459537576ed2e`, CurseForge `1210171` / file `6963018`, `side = "both"`, `displayTest = "MATCH_VERSION"`, `pack/mods/fast-item-frames.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.21,)`), `minecraft` (`[1.21.1]`), and `puzzleslib` (`[21.1.7,)`).
- **Mixins:** `fastitemframes.common.mixins.json` (`3` common: `GlowItemFrameMixin`, `HangingEntityItemMixin`, `ItemFrameMixin`; `1` client: `client.ItemFrameRendererMixin`). `fastitemframes.neoforge.mixins.json` is empty.
- **Pack overrides / configs:** None.

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Glow Item Frame | `fastitemframes:glow_item_frame` | block, hardness `0` |
| Item Frame | `fastitemframes:item_frame` | block, hardness `0` |

## Technical behaviour

- `pack.mcmeta` declares `pack_format = 34`.
- Matches `docs/mods/utility.md:98` and `docs/mods/configs.md:21` (keep `moreculling`'s `useCustomItemFrameRenderer = true`, as Fast Item Frames skips empty frames and delegates filled ones).

## Integrations

- **Required library:** `puzzleslib` (`[21.1.7,)`).

## Evidence

- `pack/mods/fast-item-frames.pw.toml` (`FastItemFrames-v21.1.6-1.21.1-NeoForge.jar`, sha1 `76bf4f0ae0117c86e0d5fda598d459537576ed2e`, CurseForge `1210171` / `6963018`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin config lists from dossier.
- Runtime inventory: `docs/mods/reference/data/fast-item-frames.tsv` (`2` blocks).
