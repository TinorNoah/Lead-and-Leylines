+++
path = "mods/open-together.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Open Together

Open Together (`opentogether`, `OpenTogether-v21.1.2-mc1.21.1-NeoForge.jar`, `both` sides, MPL-2.0, author `Fuzs`) toggles matching adjacent doors, trapdoors, and fence gates together on manual or redstone activation (`0` TSV rows, `4` lang keys).

## In this pack

- **Build:** `OpenTogether-v21.1.2-mc1.21.1-NeoForge.jar` (`sha1:f56ea5e1d51b203f42d9ed4b13190a58f308736d`, CurseForge `1572988` / file `8852729`, `side = "both"`, `pack/mods/open-together.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`, uppercase `type = "REQUIRED"`):** `minecraft` (`[1.21.1,1.21.2)`), `neoforge` (`[21.1.21,)`), and `puzzleslib` (`[21.1.48,)`).
- **Mixins:** `opentogether.common.mixins.json` (`4` common: `DoorBlockMixin`, `FenceGateBlockMixin`, `LevelMixin`, `TrapdoorBlockMixin`). `opentogether.neoforge.mixins.json` is empty.
- **Pack overrides:** None under `pack/`.
- **Runtime configs (`opentogether-{server,common,client}.toml`):** `trapdoors_update_limit = 32`, `fence_gates_update_limit = 32`, `doors_update_limit = 512`, `open_doors_together = true`, `open_trapdoors_together = true`, `open_fence_gates_together = true`, `open_any_blocks_together = true`, fallback tags `#minecraft:fence_gates`, `#minecraft:doors`, `#minecraft:trapdoors`.

## Technical behaviour

- `pack.mcmeta` declares `pack_format = 48` (`supported_formats = [0, 2147483647]`).
- Ships `4` block tags under `data/opentogether/tags/block/`.

## Integrations

- **Required library:** `puzzleslib` (`[21.1.48,)`).

## Evidence

- `pack/mods/open-together.pw.toml` (`OpenTogether-v21.1.2-mc1.21.1-NeoForge.jar`, sha1 `f56ea5e1d51b203f42d9ed4b13190a58f308736d`, CurseForge `1572988` / `8852729`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin config lists from dossier.
- Runtime configs: `opentogether-{server,common,client}.toml`.
