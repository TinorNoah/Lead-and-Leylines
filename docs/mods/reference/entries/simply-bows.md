+++
path = "mods/simply-bows.pw.toml"
kind = "addon"
status = "verified"
evidence = ["code", "data", "config", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Simply Bows

Simply Bows (`simplybows`, `SimplyBows-neoforge-0.1.4.jar`, `both` sides) is a Simply Swords companion mod adding 7 ability-driven bows (`bee_bow`, `blossom_bow`, `bubble_bow`, `earth_bow`, `echo_bow`, `ice_bow`, `vine_bow`), 6 bow upgrade items (string, frame, and 4 rune etchings: `bounty`, `chaos`, `grace`, `pain`), and 25 arrow/visual helper entities. It registers 65 TSV IDs: 25 `entity-other` entities and 40 items (`13` playable + `27` visual/inventory dummy items).

Required dependencies: `architectury`, `simplytooltips`.

## In this pack

- **No pack overrides or KubeJS scripts:** No Armageddon gear locks apply to Simply Bows.
- **Config (`.cache/mod-reference/server-config/simplybows/config.toml`):** 287 lines tuning per-bow arrow counts, speeds, base damage, homing radii/acceleration, cooldowns, and rune etching multipliers.
- **Empty `obtain` items (27 in TSV):** All 27 are rendering/inventory dummy items (`*_inventory` and `*_visual_pull_{0,1,2}`) backing bow draw animations and inventory icons — none are meant to be crafted or looted.

### Problems found

- **No Armageddon gear locks** on Simply Bows.
- **Rule contradiction inherited from Simply Swords (`docs/mods/rules.md:18`):** Requires `simplytooltips`, which `rules.md` lists under Keep out.

## Technical behaviour

- **Mixins (`simplybows.mixins.json`, `JAVA_21`):** 10 common mixins (`AbstractSkeletonEntityMixin`, `AnvilScreenHandlerMixin`, `BowAttackGoalMixin`, `EntityAccessor`, `ItemStackMixin`, `LivingEntityMixin`, `MobEntityMixin`, `ProjectileEntityMixin`, `ServerPlayerEntityMixin`, `ServerWorldMixin`) and 2 client mixins (`client.DrawContextMixin`, `client.ItemRendererMixin`).

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Arrows & VFX entities (`entity-other`) | `simplybows:{bee_arrow,bee_grace_visual,bee_hive_visual,blossom_arrow,bubble_arrow,bubble_bounty_visual,bubble_chaos_wave_visual,bubble_grace_visual,bubble_pain_arrow,cosmic_arrow,cosmic_bounty_visual,cosmic_orbit_visual,cosmic_strike_visual,cosmic_tether_visual,earth_arrow,earth_spike_visual,echo_arrow,echo_chaos_black_hole_visual,homing_arrow,homing_spectral_arrow,ice_chaos_wall_visual,koi_fish_visual,shoulder_bow,vine_arrow,vine_flower_visual}` | 25 special arrows and rune/bow effect visuals (`bee_*`, `blossom_*`, `bubble_*`, `cosmic_*`, `earth_*`, `echo_*`, `ice_*`, `vine_*`). |

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Bows & upgrades | `simplybows:{bee_bow/bee_bow,blossom_bow/blossom_bow,bubble_bow/bubble_bow,earth_bow/earth_bow,echo_bow/echo_bow,ice_bow/ice_bow,upgrades/enchanted_bow_string,upgrades/reinforced_bow_frame,upgrades/rune_etching_bounty,upgrades/rune_etching_chaos,upgrades/rune_etching_grace,upgrades/rune_etching_pain,vine_bow/vine_bow}` | 7 unique bows and 6 upgrade components (`enchanted_bow_string`, `reinforced_bow_frame`, 4 `rune_etching_*`); full stats in `simply-bows.tsv`. |
| Visual/inventory dummy items | `simplybows:{bee_bow/bee_bow_inventory,bee_bow_visual_pull_0,bee_bow_visual_pull_1,bee_bow_visual_pull_2,blossom_bow/blossom_bow_inventory,blossom_bow_visual_pull_0,blossom_bow_visual_pull_1,blossom_bow_visual_pull_2,bubble_bow/bubble_bow_inventory,bubble_bow_visual_pull_0,bubble_bow_visual_pull_1,bubble_bow_visual_pull_2,earth_bow/earth_bow_inventory,earth_bow_visual_pull_0,earth_bow_visual_pull_1,earth_bow_visual_pull_2,echo_bow/echo_bow_inventory,echo_bow_visual_pull_0,echo_bow_visual_pull_1,echo_bow_visual_pull_2,ice_bow/ice_bow_inventory,ice_bow_visual_pull_0,ice_bow_visual_pull_1,ice_bow_visual_pull_2,vine_bow_visual_pull_0,vine_bow_visual_pull_1,vine_bow_visual_pull_2}` | 27 internal pull-frame and inventory-icon dummy items (empty `obtain` by design). |

## Integrations

- **Required dependencies:** [architectury-api](architectury-api.md), [simply-tooltips](simply-tooltips.md).
- **Related mod:** [simply-swords](simply-swords.md).

## Needs a runtime test

- Confirm all 7 bows and 4 rune etchings display cleanly with Tooltip Overhaul alongside Simply Tooltips.

## Evidence

- Jar metadata: `SimplyBows-neoforge-0.1.4.jar` (`simplybows.mixins.json`).
- Config: `.cache/mod-reference/server-config/simplybows/config.toml`.
- Runtime data: `docs/mods/reference/data/simply-bows.tsv` (65 rows).
