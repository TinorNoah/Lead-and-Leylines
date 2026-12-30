+++
path = "resourcepacks/ars-nouveau-refresh.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Ars Nouveau Refresh

Ars Nouveau Refresh (`Ars Nouveau Refresh 1.2.0.zip`, `client` side, CurseForge `1080571 / 6068071`) is a client-only texture resource pack that replaces 166 item textures and 19 mob-effect icons under the `ars_nouveau` namespace. It adds no blocks, items, entities, models, sounds, shaders, lang keys, or world data (`0` TSV rows).

## In this pack

- **Build:** `Ars Nouveau Refresh 1.2.0.zip` (`side = "client"`, `pack/resourcepacks/ars-nouveau-refresh.pw.toml`, 134,382 bytes).
- **Force-enabled:** Listed in `pack/config/global_packs.toml` line 38 under `[resourcepacks].required` as `"resourcepacks/Ars Nouveau Refresh 1.2.0.zip",` (7th zip entry, 8th element overall after `"global_packs/required_resources/"`).
- **Load order conflicts:** No other entry in `pack/config/global_packs.toml` `[resourcepacks].required` or `pack/global_packs/required_resources/` contains any `assets/ars_nouveau/` files, so none of its textures are overridden.
- **Scope mismatch in existing docs:** `docs/installed/catalog.toml` (line 478) and `docs/installed/magic.md` (line 22) describe it as *"Refreshed Ars item textures."*, omitting the 19 replaced `mob_effect` icons.
- **Unreplaced Ars Nouveau textures:** Against `ars_nouveau-1.21.1-5.14.0.jar`, all 185 PNGs in the pack match existing jar paths and differ byte-for-byte from the jar defaults (0 orphan or duplicate textures). It leaves 168 of the jar's 334 item PNGs and 1 of its 20 `mob_effect` PNGs (`assets/ars_nouveau/textures/mob_effect/looting.png`, Drygmy's Blessing) unreplaced.
- **Version-pinned filename warning:** As noted in `pack/config/global_packs.toml`, updating this zip without updating line 38 in the same change causes Global Packs to create an empty directory under the stale filename. All zip entries in `[resourcepacks].required` also log a cosmetic `FileAlreadyExistsException` on launch because Global Packs calls `Files.createDirectories()` on file paths; they still register and load.

## Technical behaviour

- **`pack.mcmeta`:** Valid JSON with `"pack_format": 34` and `"description": "§7By: me1ow\n§r§71.21.1"`. No `supported_formats` range or overlays are declared.
- **Archive contents (`194` zip entries, `189` files, namespace `ars_nouveau`):**
  - `186` `.png` files and `3` `.mcmeta` files total.
  - `assets/ars_nouveau/textures/item/`: `166` PNGs + `2` `.mcmeta` files (`168` files) — covers glyphs, `24` `ritual_*.png`, `7` `*_essence.png`, `6` `familiar_*.png`, `7` `*_charm.png`, `3` `*_pod.png`, `9` scroll textures (`allow_scroll`, `deny_scroll`, `mimic_scroll`, `mod_scroll`, `scroll_inscribed`, `scroll_runes`, `scryer_scroll`, `stable_warp_scroll`, `warp_scroll`), and miscellaneous items (`blank_parchment`, `caster_tome`, `experience_gem`, `greater_experience_gem`, `potion_flask`, `flask_overlay`, `glyph_template`, `runic_chalk`, `source_berry`, `wilden_horn`, `wilden_spike`, `wilden_tribute`, `worn_notebook`, shards/tokens, etc.).
  - `assets/ars_nouveau/textures/mob_effect/`: `19` PNGs (`blasting`, `bounce`, `familiar_sickness`, `flight`, `freezing`, `glide`, `gravity`, `hex`, `immolate`, `magic_find`, `mana_regen`, `recovery`, `scrying`, `shield`, `shielding`, `shocked`, `snared`, `spell_damage`, `summoning_sickness`).
  - Root metadata: `pack.mcmeta` and `pack.png` (`800×800`).
- **Dimensions:** `183` PNGs are `16×16`, `2` animated strips (`stable_warp_scroll.png`, `warp_scroll.png`) are `16×304` (`19` frames of `16×16`), and `pack.png` is `800×800`.
- **Animations:** `stable_warp_scroll.png.mcmeta` and `warp_scroll.png.mcmeta` are valid JSON with `"interpolate": true`, `19` indexed frames (`0..18`) totalling `73` ticks (`3.65 s` per loop). Both match the corresponding `.mcmeta` files in `ars_nouveau-1.21.1-5.14.0.jar` identically after CRLF-to-LF normalization.
- **Absent asset types:** No `lang/`, `models/`, `blockstates/`, `font/`, `particles/`, `shaders/`, `sounds/`, or `optifine/` directories.

## Integrations

- **Target mod:** [ars-nouveau](ars-nouveau.md) (`ars_nouveau-1.21.1-5.14.0.jar`). Replaces 166/334 item textures and 19/20 mob-effect icons; `ars_nouveau:looting` retains its jar icon (`looting.png`).
- **Force-loader:** [globalpacks](globalpacks.md) (`pack/config/global_packs.toml`).

## Needs a runtime test

- Confirm in-game that the animated `stable_warp_scroll` and `warp_scroll` textures render and interpolate cleanly with the rest of the pack's resource reload.

## Evidence

- `pack/resourcepacks/ars-nouveau-refresh.pw.toml` (`Ars Nouveau Refresh 1.2.0.zip`, `sha1:72b50baaa0fff8fd76eb71f5c4571ebb852c7168`, `side = "client"`, CurseForge project `1080571`, file `6068071`).
- `pack/config/global_packs.toml` (line 38, `config_version=3`; runtime Prism copy has `config_version = 4` with the same required entry order).
- `Ars Nouveau Refresh 1.2.0.zip` (`134,382` bytes, verified `sha1:72b50baaa0fff8fd76eb71f5c4571ebb852c7168`): `pack.mcmeta`, `pack.png`, `166` item PNGs + `2` `.mcmeta` animation files, `19` mob-effect PNGs; PNG header dimensions and byte comparisons against `ars_nouveau-1.21.1-5.14.0.jar` (`pack/mods/ars-nouveau.pw.toml`, CurseForge `401955 / 9924713`).
- `docs/installed/catalog.toml` (line 478) and `docs/installed/magic.md` (line 22) for the doc-drift comparison.
