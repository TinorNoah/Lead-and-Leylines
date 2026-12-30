+++
path = "mods/ftb-essentials.pw.toml"
kind = "addon"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# FTB Essentials (Forge & Fabric)

FTB Essentials (`ftbessentials`, `ftb-essentials-neoforge-2101.1.10.jar`, `both` sides, All Rights Reserved, author `FTB Team`) adds server utility commands for homes, warps, TPA, RTP, kits, and admin actions (`0` TSV rows, `94` lang keys).

## In this pack

- **Build:** `ftb-essentials-neoforge-2101.1.10.jar` (`sha1:fa7b3d1b06c0285dcbe8e53a27d44cd7f8d15726`, CurseForge `410811` / file `8442866`, `side = "both"`, `displayTest = "IGNORE_SERVER_VERSION"`, `pack/mods/ftb-essentials.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.0,)`), `minecraft` (`[1.21.1,)`), and `ftblibrary` (`[2101.1.4,)`). Optional: `ftbranks` (`[2100.1.0,)`, `AFTER`), `luckperms` (`[5.4.83,)`, `AFTER`, `SERVER`).
- **Mixins (`ftbessentials-common.mixins.json`, `1` common, `0` client, `0` server):** `PlayerListAccess`.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`ftbessentials.snbt`):**
  - `admin` (all enabled): `extinguish`, `feed`, `fly`, `god`, `heal`, `invsee`, `kit`, `mute`, `speed`, `tp_offline`.
  - `misc` (all enabled): `anvil`, `crafting`, `enderchest`, `hat`, `kickme`, `leaderboard`, `near`, `nick`, `rec`, `smithing`, `stonecutter`, `trashcan`.
  - `teleportation` (all enabled): `back` (max `10`, `30s` cd), `home` (max `1`, `10s` cd), `jump`, `playerspawn` (`10s` cd), `rtp` (`600s` cd, `500..25000` blocks, `100` tries, `dimension_blacklist = ["minecraft:the_end"]`), `spawn` (`10s` cd), `tpa` (`10s` cd), `tpl`, `tpx`, `warp` (`10s` cd).

## Technical behaviour

- **Legacy metadata & folders:** `pack.mcmeta` declares `pack_format = 9`; jar carries legacy plural `data/ftbessentials/tags/blocks/`.
- **Doc alignment:** Matches `docs/mods/content.md:50` and `docs/mods/utility.md:81`.

## Integrations

- **Required:** `ftblibrary`.
- **Optional:** `ftbranks`, `luckperms`.

## Evidence

- `pack/mods/ftb-essentials.pw.toml` (`ftb-essentials-neoforge-2101.1.10.jar`, sha1 `fa7b3d1b06c0285dcbe8e53a27d44cd7f8d15726`, CurseForge `410811` / `8442866`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and mixin list from dossier.
- Runtime config: `ftbessentials.snbt`.
