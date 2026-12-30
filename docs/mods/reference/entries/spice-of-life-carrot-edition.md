+++
path = "mods/spice-of-life-carrot-edition.pw.toml"
kind = "content"
status = "verified"
evidence = ["decompiled", "data", "runtime-data", "config", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Spice of Life: Carrot Edition

Spice of Life: Carrot Edition (`solcarrot`, `solcarrot-1.21.1-1.16.6.jar`, `both` sides, LGPL-2.1, authors `Cazsius, Talonos, juliand665, Mrbysco`) rewards dietary variety with bonus max health milestones (`1` TSV row, `60` lang keys, `0` mixins).

## In this pack

- **Build:** `solcarrot-1.21.1-1.16.6.jar` (`sha1:32e9bbe18ae1f2f7f672ce08af51ec1928599182`, CurseForge `277616` / file `7374098`, `side = "both"`, `pack/mods/spice-of-life-carrot-edition.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** Requires `neoforge` (`[21.1.1,)`).
- **Mixins:** None.
- **Pack overrides:** None under `pack/`.
- **Runtime configs:**
  - `solcarrot-server.toml`: `baseHearts = 10`, `heartsPerMilestone = 2`, `milestones = [5, 10, 15, 20, 25]` (`+10` max bonus hearts at `25` unique foods), `blacklist = []`, `whitelist = []`, `minimumFoodValue = 1`, `resetOnDeath = false`, `limitProgressionToSurvival = false`.
  - `solcarrot-client.toml`: `shouldPlayMilestoneSounds = true`, `shouldSpawnIntermediateParticles = true`, `shouldSpawnMilestoneParticles = true`, `isFoodTooltipEnabled = true`, `shouldShowProgressAboveHotbar = true`, `shouldShowUneatenFoods = true`.

## Food and farming

| Name | ID | Obtain / notes |
| --- | --- | --- |
| Food Book | `solcarrot:food_book` | `crafting_shapeless` ×1 (`solcarrot:food_book`); tracks eaten and uneaten foods |

## Technical behaviour

- **Commands (`FoodListCommand.java`):** `/foodlist size`, `/foodlist sync`, `/foodlist clear` (optional player argument or sender).
- **Metadata & docs:** `pack.mcmeta` declares `pack_format = 34`. Matches `docs/mods/utility.md:41`.

## Evidence

- `pack/mods/spice-of-life-carrot-edition.pw.toml` (`solcarrot-1.21.1-1.16.6.jar`, sha1 `32e9bbe18ae1f2f7f672ce08af51ec1928599182`, CurseForge `277616` / `7374098`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `pack.mcmeta`, and decompiled `FoodListCommand.java`.
- Runtime configs: `solcarrot-{server,client}.toml`.
- Runtime inventory: `docs/mods/reference/data/spice-of-life-carrot-edition.tsv` (`1` item).
