+++
path = "mods/anthology.pw.toml"
kind = "library"
status = "verified"
evidence = ["code", "data", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# Anthology: Time & Space API

Anthology (`anthology`, `anthology-1.2.1-1.21.1-neoforge.jar`, `both` sides) is a gravity-flipping, time-dilation, beam, multipart-entity, camera-shake, and see-through portal API library required by `integrated-superheroes`. It registers 6 TSV IDs: 1 block (`turning_slab_collision`), 3 mob effects (`contracted`, `dilated`, `inverted`), and 2 `entity-other` entities (`time_dilation_field`, `turning_slab`).

No required dependencies. No generated runtime config files.

## In this pack

- **No pack overrides or KubeJS scripts:** Loaded as a required dependency of [integrated-superheroes](integrated-superheroes.md).

### Problems found

- **Massive mixin footprint for a library:** Registers **111 common + 43 client** mixins across 3 configs (`anthology-common.mixins.json`: `108` common + `39` client; `anthology-neoforge.mixins.json`: `3` common + `1` client; `anthology-sodium.mixins.json`: `3` client), touching core entity physics, camera rendering, sound engine, Sodium render sections, Ars Nouveau projectiles, and Iron's Spellbooks spells/projectiles. (The dossier truncated `anthology-common.mixins.json`'s common list at 60 entries.)

## Technical behaviour

- **Mixin suites (`JAVA_21`):**
  - `anthology-common.mixins.json`: 108 common mixins (gravity frames, projectiles, mounted/slab movement, explosions, Ars Nouveau projectile gravity, Iron's Spellbooks projectile/spell gravity, time dilation, anti-magic, counterspell, and raycast portals, plus soft Alex's Caves hooks) and 39 client mixins (gravity camera/rendering, time dilation on particles/sounds/items/animations, see-through portal shader passes, and soft Better Combat hooks).
  - `anthology-neoforge.mixins.json`: 3 common + 1 client mixins (multipart entity bridge/level registries).
  - `anthology-sodium.mixins.json`: 3 client mixins (`SodiumWorldRendererAccessor`, `RenderSectionManagerAccessor`, `RenderSectionManagerPortalTasksMixin`).
- **No data files or GLMs:** `data/` is empty.

## Creatures and NPCs

| Group | IDs | Notes |
| --- | --- | --- |
| Helper entities (`entity-other`) | `anthology:{time_dilation_field,turning_slab}` | Time-dilation zone entity and turning gravity slab entity. |

## Abilities and progression

| Group | IDs | Notes |
| --- | --- | --- |
| Mob effects | `anthology:{contracted,dilated,inverted}` | Time contraction, time dilation, and gravity inversion effects. |

## Items and gear

| Name | ID | Notes |
| --- | --- | --- |
| Turning Slab Collision | `anthology:turning_slab_collision` | Technical collision block backing `turning_slab`. |

## Integrations

- **Installed dependent:** [integrated-superheroes](integrated-superheroes.md).
- **Soft-patched mods via mixins:** [ars-nouveau](ars-nouveau.md), [irons-spells-n-spellbooks](irons-spells-n-spellbooks.md), [sodium](sodium.md). (Also contains soft compat mixins for uninstalled `alexscaves` and `bettercombat`.)

## Needs a runtime test

- Confirm `anthology-sodium.mixins.json` portal section mixins work cleanly with the installed Sodium/Iris/Colorwheel versions.
- Confirm Iron's Spellbooks and Ars Nouveau projectiles behave normally under time-dilation fields and inverted gravity.

## Evidence

- Jar metadata: `anthology-1.2.1-1.21.1-neoforge.jar` (`anthology-common.mixins.json` — 108 common, 39 client; `anthology-neoforge.mixins.json` — 3 common, 1 client; `anthology-sodium.mixins.json` — 3 client).
- Runtime data: `docs/mods/reference/data/anthology.tsv` (6 rows).
