+++
path = "mods/cosmetic-armor-reworked.pw.toml"
kind = "content"
status = "verified"
evidence = ["jar-meta", "config"]
checked = 2026-12-30
gaps = []
+++

# Cosmetic Armor Reworked

Cosmetic Armor Reworked (`cosmeticarmorreworked`, `cosmeticarmorreworked-1.21.1-v1-neoforge.jar`, `both` sides, Minecraft Mod Public License `1.0.1`, author `zlainsama`) adds cosmetic display armor slots and visibility toggles over functional armor (`0` TSV rows, `0` mixins, `5` lang keys).

## In this pack

- **Build:** `cosmeticarmorreworked-1.21.1-v1-neoforge.jar` (`sha1:5f1e699cd0888b857ec63f01adaeb3571848bfea`, CurseForge `237307` / file `5610814`, `side = "both"`, `displayTest = "MATCH_VERSION"`, `pack/mods/cosmetic-armor-reworked.pw.toml`).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `neoforge` (`[21.1,)`, `mandatory = true`).
- **Mixins / overrides:** None.
- **Runtime configs:**
  - `cosmeticarmorreworked-common.toml`: `CosArmorKeepThroughDeath = false`, `CosArmorDisableRecipeBook = false`, `CosArmorDisableCosHatCommand = false`.
  - `cosmeticarmorreworked-client.toml`: GUI, toggle, and creative buttons visible (`*_Hidden = false`) at pixel offsets `(65, 67)`, `(59, 72)`, and `(95, 38)`.

## Technical behaviour

- **Template metadata:** `pack.mcmeta` ships unexpanded `{"text":"${mod_id} resources"}` (`pack_format = 32`).
- Matches `docs/mods/utility.md:60`.

## Evidence

- `pack/mods/cosmetic-armor-reworked.pw.toml` (`cosmeticarmorreworked-1.21.1-v1-neoforge.jar`, sha1 `5f1e699cd0888b857ec63f01adaeb3571848bfea`, CurseForge `237307` / `5610814`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and `pack.mcmeta`.
- Runtime configs: `cosmeticarmorreworked-{common,client}.toml`.
