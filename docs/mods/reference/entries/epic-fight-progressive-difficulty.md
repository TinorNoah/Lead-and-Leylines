+++
path = "mods/epic-fight-progressive-difficulty.pw.toml"
kind = "addon"
status = "verified"
evidence = ["data", "config"]
checked = 2026-12-30
gaps = []
+++

# Epic Fight Progressive Difficulty

Epic Fight Progressive Difficulty (`efprogressivediff`, `efprogressivediff-1.2.2.jar`, `both` sides, GPL-3.0 license, author `minhhjjj`) scales combat difficulty and experience bonuses over playtime, AFK time, kills, and deaths (`0` TSV rows, `0` mixins).

## In this pack

- **Build:** `efprogressivediff-1.2.2.jar` (`side = "both"`, `pack/mods/epic-fight-progressive-difficulty.pw.toml`).
- **Existing docs:** Matches `docs/mods/content.md:61`.
- **Pack overrides:** None under `pack/config/`. Generated runtime configs are `efprogressivediff-common.toml` and client `efprogressivediff-client.toml`.

## Technical behaviour

- **Dependencies (`META-INF/neoforge.mods.toml`):** Required `neoforge` `[21.1.219,)`, `minecraft` `[1.21.1]`, and `epicfight` `[20.15,)` ([epic-fight-mod](epic-fight-mod.md)). Retains template `example.invalid` placeholder URLs. No mixins, no access transformer, and no nested JarJar libraries.
- **Data files:** `data/efprogressivediff/mechanics/{attributes,difficulty,multipliers}.json`.
- **Runtime config defaults:**
  - `efprogressivediff-common.toml`: `maxDifficultyCap = 100.0`, `difficultyIncrement = 8.3E-4` per active tick, `afkIncrement = 8.3E-5` per tick after `afkTime = 120` s, `wakeUpIncrement = 0.0`, `respawnIncrement = -2.5`, `hostileIncrement = 0.003`, `neutralIncrement = 0.0`, `exp_bonus = 0.005`.
  - `efprogressivediff-client.toml`: `showHud = false`, `posX = 20`, `posY = 30`.

## Integrations

- **Required dependency:** [epic-fight-mod](epic-fight-mod.md).

## Evidence

- `pack/mods/epic-fight-progressive-difficulty.pw.toml` (`efprogressivediff-1.2.2.jar`, sha1 `9127b63660ad064c820ae9dd51b5049ce3cdfc4b`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `data/efprogressivediff/mechanics/{attributes,difficulty,multipliers}.json`.
- Runtime configs: `efprogressivediff-common.toml` and client `efprogressivediff-client.toml`.
- `docs/mods/content.md:61`.
