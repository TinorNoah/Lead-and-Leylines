+++
path = "mods/uranus.pw.toml"
kind = "library"
status = "verified"
evidence = ["source-code"]
checked = 2026-12-28
gaps = []
+++

# uranus

Uranus (`uranus`, `uranus-3.0-1.21.1-neoforge.jar`, `both` sides) is a library required by [iceandfire-ce](iceandfire-ce.md), providing an animation engine (`com.iafenvoy.uranus.animation`), Tabula/basic model loaders, custom armor/item renderers, raycoms pathfinding, custom entity collision (`ICustomCollisions`), and functional/tuple utility helpers.

No items, blocks, entities, recipes, or generated config files.

## In this pack

- **No pack overrides or configs:** Used solely as a runtime dependency of [iceandfire-ce](iceandfire-ce.md).

### Problems found

- **Experimental lifecycle suppression:** `PrimaryLevelDataMixin` intercepts `PrimaryLevelData.worldGenSettingsLifecycle()` and coerces `Lifecycle.experimental()` to `Lifecycle.stable()`, suppressing the experimental worldgen warning globally.

## Technical behaviour

- **6 mixins (`uranus.mixins.json`, 3 common + 3 client):**
  - `PrimaryLevelDataMixin`: coerces `Lifecycle.experimental()` to `Lifecycle.stable()` with a warning log (`"Suppressing EXPERIMENTAL level lifecycle"`).
  - `EntityMixin`: delegates `Entity.collide` to `ICustomCollisions.getAllowedMovementForEntity` for implementing entities.
  - `LivingEntityMixin`: intercepts `LivingEntity.swing` to dispatch custom hand-swing logic on Uranus item interfaces.
  - Client: `HumanoidArmorLayerMixin` (custom armor layer rendering), `BlockEntityWithoutLevelRendererMixin` (dispatches `DynamicItemRenderer.RENDERERS`), and `ModelLoaderMixin` (calls `TabulaModelHandlerHelper.reloadModel` on `ModelBakery.<init>`).
- **Subsystems:** `animation` (5 classes), `client/model/{tabula,tools,basic,util}`, `client/render/armor`, `object/entity/pathfinding/raycoms` (21 classes), `object/entity/collision`, `network`, and `util/function/*`.

## Integrations

- **Dependents:** [iceandfire-ce](iceandfire-ce.md).

## Needs a runtime test

- None (library verified via dependent mod boot).

## Evidence

- Decompiled sources under `.cache/mod-reference/src/uranus/main/com/iafenvoy/uranus/`: `mixin/{BlockEntityWithoutLevelRenderer,Entity,HumanoidArmorLayer,LivingEntity,ModelLoader,PrimaryLevelData}Mixin.java`.
- Dossier: `.cache/mod-reference/kit/dossier/uranus.md`.
