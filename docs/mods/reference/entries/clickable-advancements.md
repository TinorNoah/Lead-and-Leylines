+++
path = "mods/clickable-advancements.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Clickable advancements

Clickable advancements (`clickadv`, `clickadv-1.21-3.8.jar`, `both` sides, All Rights Reserved, author `Someaddon`) turns advancement announcements in chat into clickable links that open the advancements screen (`0` TSV rows, `0` data files, `0` asset files, `0` lang keys, `7` decompiled source files).

## In this pack

- **Build:** `clickadv-1.21-3.8.jar` (`sha1:1aeae5774513fdc82fa52d544edcd72b26c498b8`, CurseForge `511733` / file `5551404`, `side = "both"`, `pack/mods/clickable-advancements.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`, `pack.mcmeta`):** `modId = "clickadv"`, `version = "3.8"`, `pack_format = 6` (`"examplemod resources"`).
- **Dependencies:** Declares `minecraft` (`[1.21,1.30)`, `BOTH`) and `cupboard` (`[1.21-1.4,)`, `BOTH`) using legacy Forge `mandatory = true` syntax.
- **Access transformer (`META-INF/accesstransformer.cfg`):** Exposes `AdvancementTab` (`minX`, `maxX`, `minY`, `maxY`), `ClientAdvancements.progress`, and `AdvancementsScreen.selectedTab`, plus stale pre-1.17 `ActiveRenderInfo` entries (`move`, `getMaxZoom`).
- **Mixins (`clickadv.mixins.json`, `required: false`, `defaultRequire = 1`, `JAVA_17`):** `2` common (`PlayerAdvancementsMixin`, `AdvancementClickableMixin`), `1` client (`ScreenMixin`), `0` server.
- **Pack overrides:** None under `pack/`.
- **Runtime config (`config/clickadv.json`):** `showAllInLocalChat = true` (displays non-broadcasted advancements in local chat so players can click them).

## Technical behaviour

- **Doc inaccuracy (`docs/mods/utility.md:69`):** Describes this mod as *"Click toast to open advancement"*, whereas the jar description and `clickadv.json` target clickable **chat** advancement messages.
- **Metadata hygiene:** Uses legacy Forge `mandatory = true` dependency entries, retains `"examplemod resources"` in `pack.mcmeta`, retains commented `change.me.*` placeholder URLs in `neoforge.mods.toml`, and keeps stale `ActiveRenderInfo` AT lines.

## Integrations

- **Required:** `cupboard` (`[1.21-1.4,)`).

## Evidence

- `pack/mods/clickable-advancements.pw.toml` (`clickadv-1.21-3.8.jar`, sha1 `1aeae5774513fdc82fa52d544edcd72b26c498b8`, CurseForge `511733` / `5551404`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, `META-INF/accesstransformer.cfg`, and `clickadv.mixins.json`.
- Runtime `.cache/mod-reference/server-config/clickadv.json`.
