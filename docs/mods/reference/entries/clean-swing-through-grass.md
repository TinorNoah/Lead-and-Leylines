+++
path = "mods/clean-swing-through-grass.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Clean Swing Through Grass

Clean Swing Through Grass (`cleanswing`, `cleanswing-1.10-1.21.jar`, `both` sides, All Rights Reserved, author `Raycoms`) redirects left-clicks through zero-collision plants to attack entities behind them (`0` TSV rows, `0` lang keys, `0` mixins, `0` configs).

## In this pack

- **Build:** `cleanswing-1.10-1.21.jar` (`sha1:1df3892b57ad00a75c5bb4a6f6b2749aa126e548`, CurseForge `915308` / file `8746293`, `side = "both"`, `pack/mods/clean-swing-through-grass.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.0.40-beta,)`) and `minecraft` (`[1.21,1.21z)`).
- **Mixins / configs / overrides:** None.

## Technical behaviour

- Single class (`CleanSwing.java`): listens to `PlayerInteractEvent.LeftClickBlock` on blocks with empty collision shapes not tagged `#cleanswing:ignore_block`, ignoring `FakePlayer`, owned `OwnableEntity` pets, and `Villager`s.
- Queries entities inside the block's interaction shape bounds and calls `Minecraft.getInstance().gameMode.attack(...)` on the client (multi-target when the held item supports `ItemAbilities.SWORD_SWEEP`), canceling the block click.
- Matches `docs/mods/utility.md:59`.

## Evidence

- `pack/mods/clean-swing-through-grass.pw.toml` (`cleanswing-1.10-1.21.jar`, sha1 `1df3892b57ad00a75c5bb4a6f6b2749aa126e548`, CurseForge `915308` / `8746293`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and decompiled `CleanSwing.java`.
