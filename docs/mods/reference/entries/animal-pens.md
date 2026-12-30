+++
path = "mods/animal-pens.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# animal-pens

Animal Pens (`animal_pen`, `animal_pen-neoforge-1.21-2.6.0.jar`, `both` sides) stores farm animals, birds, and aquatic mobs inside single-block pens, aviaries, and aquariums so they stop ticking while remaining interactive. Adds 25 items/blocks (3 catchers, 11 wood pens, 1 aquarium, 10 aviaries) and 179 datapack `minecraft/animal_interactions` rules.

Required dependencies: `architectury`. No villager trades, no worldgen, and no entities.

## In this pack

- **First-join guidebook disabled:** `pack/global_packs/required_data/lead-leylines-starting-kit/data/animal_pen/loot_table/grant_book_on_first_join.json` overrides the grant loot table to `{"type": "minecraft:empty"}`.
- **Akashic Tome & guidebook fix:** `pack/config/ftbquests/quests/chapters/getting_started.snbt:40-44` bundles `animal_pen:guide_book` inside the starter Akashic Tome. `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/animal_pen/patchouli_books/guide_book/en_us/entries/animals/animal_parrot.json` overrides the Parrot entry.
- **Quest reference:** `pack/config/ftbquests/quests/chapters/useful_mods.snbt:1104,1124,1131` quests `animal_pen:animal_cage` and `#animal_pen:animal_pens`.
- **Default config (`.cache/mod-reference/server-config/animal_pen_config.json`):** `attack_cooldown = 5`, `animal_limit_in_pen = 0` (unlimited), `max_stored_animal_variants = 16`, `animal_pen_mob_can_grow = false` (`aquarium`/`aviary` too, default size `0.33`), `trigger_advancements = false`, `increase_statistics = false`, `block_dispenser_interaction = false`, `drop_experience = true`, `debug = false`.

### Problems found

- **13 common + 1 NeoForge common + 1 NeoForge client mixins:** Includes `DispenserMixin`, `AquariumBlockCollisionPrevention`, `FixAllayPickup`, `FixHorseInteraction`, `FixChestedHorseInteraction`, `MixinHoneycombItem`, `MixinLightingBolt`, `MushroomStewEffectRemove`, `PlayerListReloadMixin`, `SheepMixin`, `MixinIBlockExtension`, and client `InfinitePlayerAttack`.
- **`animal_limit_in_pen = 0` (unlimited):** Players can pack unlimited animals into a single pen (though NBT variant count is capped at `max_stored_animal_variants = 16`).
- **Oxidized/waxed copper aviaries show `mined` only in TSV:** Weathering, waxing (`MixinHoneycombItem`), and lightning de-oxidation (`MixinLightingBolt`) happen in world rather than via crafting recipes.

## Technical behaviour

- **Common mixins (`animal_pen.mixins.json`):**
  - `AquariumBlockCollisionPrevention`: Overrides `BlockBehaviour.canSurvive` for Animal Pen tags.
  - `DispenserMixin`: Lets dispensers interact with pens/aviaries/aquariums (unless `block_dispenser_interaction = true`).
  - `FixAllayPickup`, `FixHorseInteraction`, `FixChestedHorseInteraction`: Ensure catchers/pens intercept right-click interactions cleanly.
  - `MixinHoneycombItem` / `MixinLightingBolt`: Waxing and lightning de-oxidation for copper aviaries.
  - `PlayerListReloadMixin`: Syncs datapack `animal_interactions` to connected players on `/reload`.
  - `MushroomStewEffectRemove`, `SheepMixin`, plus `EntityAccessor`, `MushroomCowAccessor`, `MobInvoker`.
- **NeoForge mixins (`animal_pen-neoforge.mixins.json`):**
  - `MixinIBlockExtension`: Copper aviary scraping/waxing via `ItemAbility`.
  - `InfinitePlayerAttack` (client): Allows continuous left-click attacking against pens (throttled by `attack_cooldown = 5`).
- **Interaction datapack:** Ships 179 `data/minecraft/animal_interactions/` JSONs defining shearing, milking, feeding, breeding, killing, and loot drops for stored mobs.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Catchers | `animal_pen:{animal_cage,bird_catcher,water_animal_container}` | Capture land animals, birds, and aquatic mobs into pens/aviaries/aquariums. Each crafts `animal_pen:guide_book`. |
| Wood animal pens | `animal_pen:animal_pen_{acacia,bamboo,birch,cherry,crimson,dark_oak,jungle,mangrove,oak,spruce,warped}` | 11 wood variants of the single-block Animal Pen. |
| Aquarium | `animal_pen:aquarium_block` | Stores aquatic mobs (up to `16` variants). |
| Aviaries | `animal_pen:{aviary,copper_aviary,exposed_copper_aviary,gold_aviary,oxidized_copper_aviary,waxed_copper_aviary,waxed_exposed_copper_aviary,waxed_oxidized_copper_aviary,waxed_weathered_copper_aviary,weathered_copper_aviary}` | Iron, Gold, Copper, and oxidized/waxed Copper aviaries. |

## Integrations

- **Dependencies:** `architectury`.
- **Pack overrides:** `lead-leylines-starting-kit` (`grant_book_on_first_join.json`), `lead-leylines-guidebook-fixes` (`animal_parrot.json`), `useful_mods.snbt`, `getting_started.snbt`.

## Needs a runtime test

- Confirm dispensers and continuous left-click harvesting (`InfinitePlayerAttack`) work cleanly on dedicated servers without triggering false anti-spam/interaction blocks, and verify `animal_parrot.json` renders in the Akashic Tome.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/animal-pens/main/lv/id/bonne/animalpen/mixin/`: `AquariumBlockCollisionPrevention.java`, `DispenserMixin.java`, `FixAllayPickup.java`, `MixinHoneycombItem.java`, `MixinLightingBolt.java`, `PlayerListReloadMixin.java`, `SheepMixin.java`, `neoforge/{InfinitePlayerAttack,MixinIBlockExtension}.java`.
- Pack files: `pack/global_packs/required_data/lead-leylines-starting-kit/data/animal_pen/loot_table/grant_book_on_first_join.json`, `pack/global_packs/required_resources/lead-leylines-guidebook-fixes/assets/animal_pen/patchouli_books/guide_book/en_us/entries/animals/animal_parrot.json`, `pack/config/ftbquests/quests/chapters/{getting_started,useful_mods}.snbt`.
- Config: `.cache/mod-reference/server-config/animal_pen_config.json`.
- Runtime data: `docs/mods/reference/data/animal-pens.tsv`.
