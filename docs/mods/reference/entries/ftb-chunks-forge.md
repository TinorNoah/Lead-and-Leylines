+++
path = "mods/ftb-chunks-forge.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "jar-meta", "config", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# FTB Chunks (NeoForge)

FTB Chunks (`ftbchunks`, `ftb-chunks-neoforge-2101.1.25.jar`, `both` sides, All Rights Reserved, author `FTB Team`) provides team chunk claiming, force-loading, land protection, and a chunk map (`0` TSV rows, `349` lang keys).

## In this pack

- **Build:** `ftb-chunks-neoforge-2101.1.25.jar` (`sha1:41188aab15ee24572ed045e3af9ff49732fae227`, CurseForge `314906` / file `10122163`, `side = "both"`, `pack/mods/ftb-chunks-forge.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), `architectury` (`[13.0.11,)`, `AFTER`), `ftblibrary` (`[2101.1.41,)`, `AFTER`), and `ftbteams` (`[2101.1.9,)`, `AFTER`). Optional: `ftbbackups3` (`[21.1.3,)`, `AFTER`).
- **Mixins (`ftbchunks-common.mixins.json`, `11` common, `3` client, `0` server):**
  - Common: `ArmorStandMixin`, `BiomeMixin`, `BlockStateMixin`, `ChunkMapMixin`, `FireBlockMixin`, `FlowingFluidMixin`, `ItemFrameMixin`, `NetherPortalBlockMixin`, `PistonBaseBlockMixin`, `PortalForcerAccessor`, `VehicleEntityMixin`.
  - Client: `ClientPacketListenerMixin`, `GuiMixin`, `UtilMixin`.
- **Pack overrides (via [Default Options](default-options.md)):** `pack/config/defaultoptions/keybindings.txt` binds `key_key.ftbchunks.map:key.keyboard.f8` (leaving `M` for [Xaero's World Map](xaeros-world-map.md)).
- **Runtime config (`ftbchunks-world.snbt`):**
  - Claiming & force-loading: `max_claimed_chunks = 500`, `max_force_loaded_chunks = 25`, `party_limit_mode = "largest"`, `force_load_mode = "default"`, `hard_team_claim_limit = 0`, `hard_team_force_limit = 0`.
  - Protection & rules: `disable_protection = false`, `fire_spread_protection = false`, `flowing_fluid_protection = false`, `piston_protection = true`, `protect_unknown_explosions = true`, `pvp_mode = "always"`, `nether_portal_creation = "no_portal"`, `force_disable_minimap = false`, `no_wilderness = false`, `fake_players = "check"`, `long_range_tracker_interval = 20`, `waypoint_sharing_* = true`.

## Technical behaviour

- **Metadata note:** `pack.mcmeta` ships legacy `pack_format = 6`.
- **Data:** Ships `ftbchunks/tags/` (`block`, `entity_type`, `item`, `3` files each).

## Integrations

- **Required:** `architectury`, `ftblibrary`, `ftbteams`.
- **Optional:** `ftbbackups3`.
- **Pack patch ([Leylines Patches](leylines-patches.md)):** `FtbChunksClaimGuard` / `FtbChunksClaimChecker` query `FTBChunksAPI.api().getManager().getChunk(...)` to guard claimed chunks during fluid handling.

## Evidence

- `pack/mods/ftb-chunks-forge.pw.toml` (`ftb-chunks-neoforge-2101.1.25.jar`, sha1 `41188aab15ee24572ed045e3af9ff49732fae227`, CurseForge `314906` / `10122163`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin list from dossier.
- `leylines_patches` source: `FtbChunksClaimGuard.java`, `FtbChunksClaimChecker.java`.
- Pack override: `pack/config/defaultoptions/keybindings.txt`.
- Runtime config: `ftbchunks-world.snbt`.
