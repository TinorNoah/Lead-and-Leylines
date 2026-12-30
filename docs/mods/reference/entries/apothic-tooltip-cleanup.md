+++
path = "mods/apothic-tooltip-cleanup.pw.toml"
kind = "client"
status = "verified"
evidence = ["jar-meta", "decompiled-src", "config"]
checked = 2026-12-30
gaps = []
+++

# Apothic Tooltip Cleanup

Apothic Tooltip Cleanup (`apothic_tooltip_cleanup`, `apothic_tooltip_cleanup-1.3.0.jar`, `client` only, MIT, author `Nightwielder23`) reformats, filters, sorts, and collapses Apotheosis affix, gem, and socket tooltips on the client (`0` TSV rows, `0` lang keys, `19` decompiled source files).

## In this pack

- **Build:** `apothic_tooltip_cleanup-1.3.0.jar` (`sha1:e0ad23e54a3b2b2d294d3bf6af01c7eb3c5050dd`, CurseForge `1536956` / file `8270836`, `side = "client"`, `displayTest = "IGNORE_SERVER_VERSION"`).
- **Dependencies:** Requires `neoforge` `[21.1.187,)` and `minecraft` `[1.21.1]`. Optional client dependencies: `apotheosis` `[8.0.0,)` (`AFTER`) and `apothic_attributes` `[2.0.0,)` (`AFTER`).
- **Pack overrides:** None under `pack/config/`, `pack/kubejs/`, or `pack/global_packs/`.
- **Active client config:** Generated at Prism instance `config/apothic_tooltip_cleanup-client.toml` using all mod defaults (see table below). Because `pack/` does not ship a config override, players get the mod's default settings unless they edit their local file.

| Config key (`[features]`) | Default | Effect in code |
|---|---|---|
| `affix_display_mode` | `"all"` | `"all"` shows every affix line; `"top_n"` keeps the first `affix_visible_count` lines; `"alt_only"` hides all affix lines unless Alt is held (skipped on gems). |
| `affix_visible_count` | `3` | Range `0`–`99`. Number of affix lines kept when `affix_display_mode = "top_n"`. |
| `affix_sort_order` | `"default"` | `"default"` preserves tooltip order; `"alphabetical"` sorts matched affix lines case-insensitively (`AffixSorter`). |
| `affix_prefixes_mode` | `"show"` | `show`/`alt`/`delete`. Replaces `misc.apotheosis.affix_name*` item title line with the base item name (`stack.getItem().getName(stack)`). |
| `hidden_affix_ids` | `[]` | Removes lines whose key equals `"affix.apotheosis:" + id + ".desc"` (`HiddenAffixHandler`). |
| `summarization_mode` | `"alt"` | `show`/`alt`/`delete`. Removes `attributeslib.modifier*` lines on any item, and removes `attribute.modifier.*` lines if any line matches `TooltipMatcher.isApotheosisLine`. |
| `durability_bonus_mode` | `"alt"` | `show`/`alt`/`delete`. Removes bullet lines containing both `"ignores"` and `"durability damage"` (`DurabilityHider`). |
| `potion_descriptions_mode` | `"show"` | `show`/`alt`/`delete`. On `PotionItem` stacks (when `apothic_attributes` is loaded), removes lines whose key starts with `apothic_attributes:`. |
| `affix_extras_mode` | `"alt"` | `show`/`alt`/`delete`. Strips `affix.apotheosis.cooldown` (`[⌛ %s]`) and `affix.apotheosis.stacking` (`[Stacking]`) markers inside bullet lines (`AffixMarkerStripper`). |
| `gem_tooltip_mode` | `"compact"` | `"full"` keeps layout (still filtering `hidden_gem_categories`); `"compact"` drops `text.apotheosis.unique`, rewrites `Fits In:` to literal `Fits in:` (`#0AFF0A`), and strips `" level(s) to existing "` phrasing; `"ultra"` collapses categories and bonuses to one line each (grouped Weapons / Armor / Mining Tools / Other); `"hidden"` removes `text.apotheosis.socketable_into` and `text.apotheosis.when_socketed_in` blocks and `Unique`. |
| `hidden_gem_categories` | `[]` | Case-insensitive category IDs or display names stripped from `Fits In:` and `When Socketed in:` gem lines (ignored in `"hidden"` mode). |
| `merge_empty_sockets` | `true` | Collapses `2+` empty sockets into one literal `"◇ x<N> empty sockets"` gray line (both text `socket.apotheosis.empty` lines and `SocketTooltipRenderer$SocketComponent` render components). |
| `hide_apoth_marker` | `false` | Removes tooltip lines containing the literal substring `"APOTH_SOCKET_MARKER"`. |

### Problems found

- **Config comment mismatch on `hidden_affix_ids`:** `Config.java:53` documents it as `"Translation key prefixes of affixes to hide."`, but `HiddenAffixHandler.java:16-18` checks exact equality against `"affix.apotheosis:" + id + ".desc"`, not a prefix match.
- **Default `summarization_mode = "alt"` hides vanilla/modded `attribute.modifier.*` lines and targets a legacy key:** `SummarizationDisabler.java:20-25` checks for `attributeslib.modifier` (not present in `ApothicAttributes-1.21.1-2.11.0.jar`, which uses `apothic_attributes:`), and whenever any line matches `TooltipMatcher.isApotheosisLine` (including `apothic_attributes:` lines), it strips every `attribute.modifier.*` line unless Alt is held.
- **Case-sensitive check in `DurabilityHider`:** `DurabilityHider.java:29-30` checks `text.contains("ignores") && text.contains("durability damage")`. That matches `affix.apotheosis:durable.desc` (`"This item ignores %s%% of durability damage."`) but misses `bonus.apotheosis:durability.desc` (`"Ignores %s%% of durability damage"`).
- **`PotionDescriptionToggle` key mismatch:** `PotionDescriptionToggle.java:24` checks `TooltipMatcher.keyStartsWith(c, "apothic_attributes:")` on `PotionItem` stacks, whereas `AttributesLibClient.potionTooltips` in `ApothicAttributes-1.21.1-2.11.0.jar` adds `effect.getDescriptionId() + ".desc"` (`effect.<namespace>.<path>.desc`).
- **Unconditional `SourceLineRemover`:** `SourceLineRemover.java:13-15` always deletes `item.apotheosis.potion_charm.desc3` (`"Source: %s"`) with no config option and always returns `false`, so `"Hold Alt for full details"` is never triggered for it.

## Technical behaviour

- **Registration:** `ApothicTooltipCleanup` registers `Config.SPEC` as `ModConfig.Type.CLIENT`. `TooltipHandler` subscribes to `ItemTooltipEvent` at `EventPriority.LOWEST` on `Dist.CLIENT` and exits early if `apotheosis` is not loaded (`ApotheosisDetector`).
- **Handler execution order (`TooltipHandler.onTooltip`):**
  1. `AffixMarkerStripper` (strips `affix.apotheosis.cooldown` and `affix.apotheosis.stacking` markers from bullet-prefixed `TranslatableContents` args and their siblings; bytecode verified with `javap`, weird casts in decompiled output are decompiler artifacts).
  2. `FitsInRemover` (filters `hidden_gem_categories` and reformats raw gem tooltips per `gem_tooltip_mode`).
  3. `HiddenAffixHandler` (when `hidden_affix_ids` is non-empty).
  4. `AffixSorter` (when `affix_sort_order` is not `"default"`).
  5. `EmptySocketMerger` (when `merge_empty_sockets` is `true`, merges `2+` `socket.apotheosis.empty` lines).
  6. `PrefixCleaner`, `SourceLineRemover`, `SummarizationDisabler`, `PotionDescriptionToggle` (only when `apothic_attributes` is loaded), and `DurabilityHider`.
  7. `AltExpandHandler` (applies `affix_display_mode` on non-gem items and inserts the hardcoded dark-gray literal `"Hold Alt for full details"` after the last affix line or before `item.modifiers.*` when any `"alt"`-mode handler hid content).
  8. `MarkerCleaner` (only when `hide_apoth_marker` is `true`).
- **Socket component compaction (`SocketCompactor`):** Subscribes to `RenderTooltipEvent.GatherComponents` at `EventPriority.LOW` without checking `ApotheosisDetector.isApotheosisLoaded()`. Matches tooltip elements whose class name is `dev.shadowsoffire.apotheosis.client.SocketTooltipRenderer$SocketComponent` (verified present in `Apotheosis-1.21.1-8.9.1.jar`, with `SocketedGems(List)` and `SocketComponent(ItemStack, SocketedGems)` constructors). On `2+` empty sockets it rebuilds the component with only valid gems and appends `"◇ x<N> empty sockets"` (or replaces it with that line when all sockets are empty). Any `Throwable` logs a warning and sets `reflectionFailed = true` permanently for the session.
- **Line matching (`TooltipMatcher`):** `isApotheosisLine` matches translation keys starting with `apotheosis:`, `affix.apotheosis`, `text.apotheosis`, `tooltip.apotheosis`, `bonus.apotheosis`, `misc.apotheosis`, `apothic_attributes:`, `attributeslib.modifier`, or `apotheotic_additions`. `isBulletPrefix` matches `text.apotheosis.dot_prefix` (`• %s`) or `text.apotheosis.star_prefix` (`🌟 %s`). `isAffixLine` requires a bullet prefix and scans until `:`, treating lines with no `:` (or punctuation before `:`) as affix lines.
- **Localization:** `assets/apothic_tooltip_cleanup/lang/en_us.json` is empty (`{}`). User-facing injected strings (`"Hold Alt for full details"`, `"◇ x<N> empty sockets"`, `"Fits in:"`) are hardcoded English literals, and `DurabilityHider` / `stripExisting` rely on English substrings.

## Integrations

- **[Apotheosis](apotheosis.md) (`Apotheosis-1.21.1-8.9.1.jar`):** Soft client dependency (`[8.0.0,)`). All `TooltipHandler` steps are gated on `apotheosis` being loaded. Confirmed present in Apotheosis lang/code: `text.apotheosis.dot_prefix`, `text.apotheosis.star_prefix`, `text.apotheosis.socketable_into`, `text.apotheosis.when_socketed_in`, `text.apotheosis.unique`, `socket.apotheosis.empty`, `misc.apotheosis.affix_name.{two,three,four}`, `item.apotheosis.potion_charm.desc3`, `affix.apotheosis.cooldown`, `affix.apotheosis.stacking`, literal `"APOTH_SOCKET_MARKER"` (`AdventureModuleClient`), and `SocketTooltipRenderer$SocketComponent`.
- **[Apothic Attributes](apothic-attributes.md) (`ApothicAttributes-1.21.1-2.11.0.jar`):** Soft client dependency (`[2.0.0,)`). Gates `PotionDescriptionToggle`; see Problems found for key mismatches (`attributeslib.modifier` and `apothic_attributes:` on potions).
- **[Tooltip Overhaul](tooltip-overhaul.md):** Coexists by modifying tooltip text/components at `ItemTooltipEvent` / `GatherComponents` rather than drawing frames; Tooltip Overhaul still renders the panel frame.

## Needs a runtime test

- Confirm in-game how `SummarizationDisabler` (`summarization_mode = "alt"`) affects vanilla/modded `attribute.modifier.*` lines on affixed gear and Apothic Attributes items before and while holding Alt.
- Confirm `SocketCompactor` reflection succeeds cleanly in `Apotheosis-1.21.1-8.9.1.jar` when rendering items with `2+` empty sockets (both all-empty and mixed filled/empty) inside Tooltip Overhaul frames.
- Confirm whether `"Hold Alt for full details"` and `"◇ x<N> empty sockets"` render cleanly alongside Tooltip Overhaul styling.

## Evidence

- `pack/mods/apothic-tooltip-cleanup.pw.toml` (`apothic_tooltip_cleanup-1.3.0.jar`, `sha1:e0ad23e54a3b2b2d294d3bf6af01c7eb3c5050dd`, CurseForge `1536956` / `8270836`, `side = "client"`).
- Jar metadata: `META-INF/neoforge.mods.toml`, `META-INF/MANIFEST.MF`, `assets/apothic_tooltip_cleanup/lang/en_us.json` (`{}`).
- Decompiled source (`.cache/mod-reference/src/apothic-tooltip-cleanup/main/`, 19 files): `ApothicTooltipCleanup`, `Config`, `ApotheosisDetector`, `HideMode`, `TooltipMatcher`, `TooltipHandler`, `AffixMarkerStripper` (bytecode checked via `javap -c -p`), `AffixSorter`, `AltExpandHandler`, `DurabilityHider`, `EmptySocketMerger`, `FitsInRemover`, `HiddenAffixHandler`, `MarkerCleaner`, `PotionDescriptionToggle`, `PrefixCleaner`, `SocketCompactor`, `SourceLineRemover`, `SummarizationDisabler`.
- Runtime client config: `~/Library/Application Support/PrismLauncher/instances/Lead and Leylines/.minecraft/config/apothic_tooltip_cleanup-client.toml`.
- Cross-mod verification: `Apotheosis-1.21.1-8.9.1.jar` (`assets/apotheosis/lang/en_us.json`, `javap` on `SocketTooltipRenderer$SocketComponent` and `SocketedGems`, `AdventureModuleClient.java`), `ApothicAttributes-1.21.1-2.11.0.jar` (`assets/apothic_attributes/lang/en_us.json`, `AttributesLibClient.java`).
- Upstream issue tracker lead: `https://github.com/Nightwielder23/apothic_tooltip_cleanup/issues`.
