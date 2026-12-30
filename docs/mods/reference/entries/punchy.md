+++
path = "mods/punchy.pw.toml"
kind = "client"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Punchy! - First person animations

Punchy! (`punchy`, `punchy-3.2c-neoforge-1.21.1.jar`, `client` side, ARR license, author `Punchy`) replaces vanilla first-person hand, item, camera, and action animations. In this pack its arms are automatically hidden while Epic Fight battle mode is active (`0` TSV rows).

## In this pack

- **Build:** `punchy-3.2c-neoforge-1.21.1.jar` (`side = "client"`, `pack/mods/punchy.pw.toml`).
- **Existing docs:** Matches `docs/mods/rules.md:89` and `docs/mods/content.md:61`.
- **Pack overrides:** None under `pack/config/`. Generated client runtime configs live under `config/punchy/`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.229,)` and `minecraft` `[1.21.1, 1.22)` (`side = "CLIENT"`). No access transformer and no nested JarJar libraries.
- **Mixins (`JAVA_21`, `44` registered client mixins):**
  - `punchy.mixins.json`: `41` client mixins covering hands/items/models, mining/attack/use, boats/minecarts/rafts, spatial GUI, Iris light/hand, camera, and accessors.
  - `punchy.compat.mixins.json`: `3` client compat mixins (`ExposureCameraClientMixin`, `SwordBlockingMechanicsHandlerMixin`, `SwordBlockingMechanicsFirstPersonRenderMixin`).
  - Note: `punchy.mixins.modefite.json` (`ModefiteUseDurationMixin`) is packaged in the jar but not registered in `META-INF/neoforge.mods.toml`.
- **Client runtime configs (`config/punchy/`):**
  - `punchy_config.json`: `enableMod = true`, `animationSpeed = 5.5`, `renderArmorArmsFP = true`, `firstPersonModelHideEnabled = true`, `firstPersonModelHidePitch = 60.0`, default `itemBlacklist` covering Create handheld tools, PowerGrid, and Superb Warfare firearms.
  - `triggerable-keybindings.json`: `punchy_sword_inspect_old: "key.keyboard.j"`, `punchy_sword_inspect_rework: "key.keyboard.g"`.
  - `merged_animation_selection.json`: per-item-definition animation selections (`SWORD`, `SPEAR`, `BOW`, `CROSSBOW`, `SHIELD`, `MACE`, `SHOVEL`, `FISHING_ROD`, `FULL_BLOCK`, etc.).

## Integrations

- **Bridged to:** [epic-fight-mod](epic-fight-mod.md) via [epic-fight-x-punchy-neo](epic-fight-x-punchy-neo.md) (hides Punchy arms in battle mode).

## Evidence

- `pack/mods/punchy.pw.toml` (`punchy-3.2c-neoforge-1.21.1.jar`, sha1 `531ec97da41bab8212ba3dbae4525bfea9e908be`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `punchy.mixins.json`, `punchy.compat.mixins.json`, `punchy.mixins.modefite.json`.
- Client runtime configs: `config/punchy/{punchy_config,triggerable-keybindings,merged_animation_selection}.json`.
- `docs/mods/rules.md:89`, `docs/mods/content.md:61`.
