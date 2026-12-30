+++
path = "mods/autochefs-delight.pw.toml"
kind = "addon"
status = "verified"
evidence = ["decompiled", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Autochef's Delight

Autochef's Delight (`autochefsdelight`, `AutochefsDelight-1.21.1-NeoForge-2.1.1.jar`, `both` sides, ARR license, author `Snownee`) automates [Farmer's Delight](farmers-delight.md) Cooking Pot interactions via mixins (`0` TSV rows, `0` lang keys, `0` configs).

## In this pack

- **Build:** `AutochefsDelight-1.21.1-NeoForge-2.1.1.jar` (`sha1:458b1b460cfc17ffc829775ba26fd0c434163483`, CurseForge `964282` / file `10119439`, `side = "both"`, `pack/mods/autochefs-delight.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `minecraft` `[1.21, 1.22)` (`mandatory = true`) and [Farmer's Delight](farmers-delight.md) (`farmersdelight` `*`, `mandatory = true`). Uses `version = "${file.jarVersion}"`.
- **Mixins (`autochefsdelight.mixins.json`, `6` common, `1` client, `0` server):**
  - Common: `CookingPotBlockEntityMixin` (`7` `@Inject`/`@WrapOperation` hooks), `CookingPotMenuMixin` (`1` `@Inject`), `CookingPotRecipeMixin` (`1` `@Inject`), `RecipeWrapperAccess` (`@Accessor`), `ReloadableServerResourcesMixin` (`1` `@Inject`), `SyncedBlockEntityMixin` (`1` `@Inject`).
  - Client: `AbstractContainerScreenMixin` (`1` `@Inject`).
- **Pack overrides / configs:** None.

## Technical behaviour

- Pure mixin addon (`14` decompiled classes); adds no registry items, blocks, data files, or configs.
- Matches `docs/mods/content.md:52`.

## Integrations

- **Required:** [Farmer's Delight](farmers-delight.md).

## Evidence

- `pack/mods/autochefs-delight.pw.toml` (`AutochefsDelight-1.21.1-NeoForge-2.1.1.jar`, sha1 `458b1b460cfc17ffc829775ba26fd0c434163483`, CurseForge `964282` / `10119439`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and decompiled mixin headers under `.cache/mod-reference/src/autochefs-delight/main/`.
