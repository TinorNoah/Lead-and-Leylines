# FTB Quests Architecture & Cross-Mod Integration Map

All quest files live under [`pack/config/ftbquests/quests/`](../../pack/config/ftbquests/quests). The pack has **249 quests in 22 chapters**, including the original utility and industry chapters.

---

## 1. Chapter Groups & Complete Chapter Table

### Chapter Groups (`chapter_groups.snbt`)

| Order | Group ID | Display Title | Role |
|---|---|---|---|
| 1 | `1000000000000010` | **Bastion Zero** | Existing spawn intro & utility mod constellation |
| 2 | `2000000000000010` | **Act I: The Repair** | Main story Tiers 0–5 (visible Day 1) |
| 3 | `2000000000000020` | **Act II: Dominion** | After the breach and Bringer II |
| 4 | `2000000000000030` | **Act III: The Ark** | After the Gauntlet |
| 5 | `1000000000000011` | **Science & Industry** | MI Steam/Electric/Oil Ages + Create/Storage + Nuclear/Singularity/Space |
| 6 | `2000000000000040` | **Arcane & Forbidden** | Side codex for Ars, Iron's Spells, Neo Vitae, Spectrum, Forbidden & Arcanus |
| 7 | `2000000000000050` | **Arsenal, Bosses & Worlds** | Firearms, vehicles, Epic Fight, and optional side bosses |
| 8 | `2000000000000060` | **Fracture Powers** | Marvel suits + live Collision `#1`–`#3` power-wave hooks |
| 9 | `2000000000000070` | **Lore Codex & Museum** | Eight records, Keeper relics and optional expeditions |

### All 22 Chapters

| File (`chapters/*.snbt`) | Chapter ID | Group ID | Hidden Until Deps | Quests | Scope |
|---|---|---|---|---|---|
| `getting_started.snbt` | `1000000000000501` | `...0010` | No | 12 | First hour: backpack to Iron Remote, locks, keys, graves, repeatable tome replacement |
| `useful_mods.snbt` | `1000000000000601` | `...0010` | No | 44 | Existing categorized utility mod guide |
| `act1_fallen_metropolis.snbt` | `2000000000001000` | `...0010` *(Act I)* | No | 17 | The Night Ferry · Bastion Zero, Iron, Forge Hammer, Gold and the road to Arion |
| `act1_verdant_veil.snbt` | `2000000000001022` | `...0010` *(Act I)* | No | 7 | Tier 2: Twilight Forest, Dragons, Ars Nouveau, Eldorath, Keystone II after the Nether |
| `act1_scorched_crucible.snbt` | `200000000000103F` | `...0010` *(Act I)* | No | 6 | Tier 3: Nether, Blood Magic, Iron's Spells, Oil, Keystone III |
| `act1_chromatic_abyss.snbt` | `2000000000001058` | `...0010` *(Act I)* | No | 9 | Tier 4: Zoranth, Otherside, Spectrum, Qliphoth, AE2, Elvenite Paladin, Keystone IV |
| `act1_astral_shatter.snbt` | `200000000000107D` | `...0010` *(Act I)* | No | 7 | Tier 5: End, Vaedric, Cataclysm, Mekanism, Oritech, Keystones V–VI, Anchor Core, Convergence Breach |
| `act2_starlight_reckoning.snbt` | `20000000000010A2` | `...0020` *(Act II)* | **Yes** | 4 | Tier 6: Act I Failure reveal, Hardmode Keepers, Eternal Starlight, Seals I–IX |
| `act2_crown_of_dominion.snbt` | `20000000000010BA` | `...0020` *(Act II)* | **Yes** | 7 | Tier 7: Sanghor, Zoranth Zenith, Nyxaris, Seals X–XII, Dormant Crown, Gauntlet of Rupture |
| `act3_orbital_frontier.snbt` | `20000000000010E1` | `...0030` *(Act III)* | **Yes** | 6 | Tier 8: HBM Space rockets & ten worlds plus orbit, Singulo Black Hole, CelesTech, MI Quantum, Replication, Paradox |
| `act3_zero_point_purge.snbt` | `2000000000001100` | `...0030` *(Act III)* | **Yes** | 3 | Tier 9: 4 Ark Subsystems, Reality Recompiler Core, Zero-Point Purge, Omniversal Core, Post-Game |
| `steam_age.snbt` | `1000000000000012` | `...0011` *(Sci)* | No | 18 | Existing MI Steam Age |
| `oil_age.snbt` | `1000000000000401` | `...0011` *(Sci)* | No | 10 | Existing MI Oil Age |
| `electric_age.snbt` | `1000000000000201` | `...0011` *(Sci)* | No | 11 | Existing MI Electric Age |
| `tech_create_storage.snbt` | `200000000000110D` | `...0011` *(Sci)* | No | 24 | Create: kinetics, pre-Nether brass and quartz, precision, steam, packages, trains |
| `tech_applied_energistics.snbt` | `2000000000002000` | `...0011` *(Sci)* | No | 23 | AE2: meteorite, processors, first network, autocrafting, Tier 4 controller, ExtendedAE / MEGA / AdvancedAE, Tempad |
| `tech_nuclear_quantum.snbt` | `2000000000001120` | `...0011` *(Sci)* | No | 4 | Mekanism, Oritech, Industrial Foregoing, Alchemistry, Voltex, Singulo, CelesTech, HBM, JDT |
| `magic_arcane_schools.snbt` | `2000000000001135` | `...0040` *(Magic)* | No | 6 | Ars Nouveau, Iron's Spells, Neo Vitae, Forbidden & Arcanus, Spectrum, Apotheosis Enchanting |
| `combat_arsenal_bosses.snbt` | `2000000000001153` | `...0050` *(Combat)* | No | 6 | TaCZ, Point Blank, Superb Warfare, SKY ACES, Epic Fight, Cataclysm, BOMD, Qliphoth, Twilight Endgame |
| `powers_fracture_shards.snbt` | `2000000000001171` | `...0060` *(Powers)* | No | 5 | Marvel Superheroes + hidden Collision `#1`–`#3` hooks |
| `lore_and_relics.snbt` | `2000000000001184` | `...0070` *(Lore)* | No | 11 | 8 collectible Lore items + Keeper / Boss Relic Museum |
| `field_surveys.snbt` | `2600000000000000` | `...0070` *(Lore)* | No | 9 | Off the Chart · Optional routes after Gold, Nether entry, Zoranth and the Dragon |

### Reward Tables (`reward_tables/*.snbt`)

| File | Table ID | Hex / FTB Long | Use |
|---|---|---|---|
| `mi_materials.snbt` | `10000000000003A0` | Pre-existing MI | MI Steam/Oil/Electric rewards |
| `useful_utilities.snbt` | `10000000000006F0` | Pre-existing Utility | Useful Mods rewards |
| `fracture_supply_bag.snbt` | `2000000000000900` | `2305843009213696256L` | Balanced early/mid expedition crates |
| `fracture_mastery_cache.snbt` | `2000000000000950` | `2305843009213696336L` | Late-game Act II/III high-tier rewards |
| `create_parts.snbt` | `2000000000002400` | `2305843009213703168L` | Create chapter rewards |
| `ae2_parts.snbt` | `2000000000002440` | `2305843009213703232L` | Applied Energistics chapter rewards |

---

## 2. Quest Authoring Rules & Collision Hook IDs

- **ID Space**:
  - `100000000000XXXX`: Legacy chapters (do not alter).
  - `2000000000000900`–`20000000000012FF`: Fractured Realities base campaign.
  - `2000000000002000`–`20000000000024FF`: Create and Applied Energistics chapters and their reward tables.
  - `250000000000XXXX` holds the new watch tasks and links. `260000000000XXXX` holds the surveys. The Lair and Underworld use dimension tasks, the other seven use native advancements.
  - **`2000000000002500+`**: Use this clean range for future power waves, Batch 2 addons, or new side quests.
- **Unified metals**: Almost Unified rewrites recipe outputs to the first mod in `mod_priorities` (AllTheOres), so an exact `create:brass_ingot` or `modern_industrialization:bronze_ingot` task can never be crafted. Use an `ftbfiltersystem:smart_filter` with `item_tag(c:ingots/...)`.
- **AE2 circuits**: Create Applied Kinetics (`overwrite_ae2_recipes`, default `true`) removes the `ae2:inscriber` recipe. Quests must teach the deployer and press route.
- **Formatting Rule (`lang/en_us.snbt`)**: FTB Quests rejects unescaped `&` before whitespace! **Every literal `&` in `lang/en_us.snbt` (including `F\&A`, `Deeper \& Darker`, `Science \& Industry`) MUST be escaped as `\\&`.**

### Live Reality Collision Hook Quests (`powers_fracture_shards.snbt`)

Plug future power-mod quests directly onto these three existing hidden milestone nodes:

| Future Power Wave | Parent Hook Quest ID | Triggers On Advancement | Dep Quest ID (in Story Chapters) | Coords (`x, y`) |
|---|---|---|---|---|
| **Collision #1** *(Anime / Cursed / Magic Tier 3–4)* | `200000000000117B` | `lead_leylines:collision_1_nether` | `200000000000103B` (`act1_verdant_veil` / Eldorath) | `(0.0, 2.5)` |
| **Collision #2** *(Ben 10 / Omnitrix / Sci-Fi Tier 5–6)* | `200000000000117E` | `lead_leylines:collision_2_orbital` | `200000000000107E` (`act1_astral_shatter` / Dragon) | `(2.5, 2.5)` |
| **Collision #3** *(Apex Mythic Anime Tier 6–7)* | `2000000000001181` | `lead_leylines:act1_anchor_failed` | `200000000000109C` (`act1_astral_shatter` / Anchor collapse) | `(5.0, 2.5)` |

---

## 3. Mod integration

| Cluster | Integrated Mods | Cross-Mod Progression Loops |
|---|---|---|
| **Industry & Storage** | Create (+ Alloyed, Central Kitchen, Nuclear, Threaded Trains), Modern Industrialization, Mekanism (+ Generators, Tools), Oritech, Industrial Foregoing (+ Souls), AE2 (+ ExtendedAE, AdvancedAE, MEGA Cells, AEInfinityBooster), Infinity Storage, Alchemistry, Voltex, Applied Flux, Flux Networks, XNet, Modular Routers | Brass → Iron Remote → Forge Hammer → steel for Totem and Builder Stone; MI Electronic Circuits → `ae2:controller` + `pointblank:printer`; Oritech + Mekanism → `alchemistry` & `tempad`; Polonium/Antimatter + MI Quantum → `AEInfinityBooster`, `Infinity Storage`, `Replication`, `Ark Subsystems` |
| **Space, Time & Black Holes** | Reinhardt's HBM, Singulo, CelesTech, Just Dire Things, Replication, Tempad | Tier 5 Mekanism/Oritech unlocks `tempad`; Tier 6 Starlight/Cataclysm gates `justdirethings:time_wand`; Act II `sovereigns_crown` unlocks `reinhardtshbm` Rockets, `justdirethings:paradoxmachine`, and `replication:replicator` → ten worlds plus orbit + `singulo` + `celestech` feed `ark_hull_grid` & `ark_singularity_engine` |
| **Magic & Arcane** | Ars Nouveau (+ Elemental, Creo, Delightful), Iron's Spells (+ Apothic, Twilight Spellbooks), Neo Vitae (Blood Magic), Forbidden & Arcanus, Spectrum, Apotheosis | Ars Source → `emerald_totem` & `keystone_verdant_crown`; Blood Orbs + Mundabitur + Cinder Essence → `fiery_wither_skull` & `keystone_crucible_seal`; Spectrum Onyx + Shimmerstone → `empowered_eye_of_fracture` & `titan_insigna`; Eternal Stella → `dormant_sovereigns_crown`; Apotheosis World Tiers locked behind Keepers |
| **Bosses, Arsenals & Mobility** | Armageddon, L_Ender's Cataclysm, Qliphoth Awakening, BOMD, Twilight Forest + Endgame, Ice & Fire CE, Aquamirae, Mowzie's Mobs, Born in Chaos, TaCZ, Vic's Point Blank, Superb Warfare, SKY ACES, Epic Fight, ParCool, Simply Swords | Armageddon keeps combat linear via `forge:*_tools` & `forge:*_armor`; TaCZ (Tier 1) → Point Blank (Tier 4) → Superb Warfare & SKY ACES F-22 Hangar (Tier 5+) feed Keystones & `ark_hull_grid` |
| **Exploration & Realms** | Big Lost City, Patako’s Bosses, Kryzenth, Excessive Utilities, Theoretical Sciences, Towns & Towers, Medieval Buildings, YUNG's Suite, When Dungeons Arise, Deeper & Darker, Eternal Starlight, BetterNether, BetterEnd, Nullscape, Unusual End, Incendium | 19 destinations with travel gates. Nine optional surveys have separate quest dependencies and keep the mods’ own entry rules. |
| **Superpowers** | Marvel Superheroes (live), reserved Collision `#1`–`#3` slots | `marvel:suit_table` gated to Tier 1; all Marvel suits/weapons bound into `forge:emerald`/`diamond`/`netherite`/`elvenite` tags; Vibranium & Proto-Adamantium feed `keystone_apex_catalyst`, `fracture_seal_oblivion`, and `ark_apex_genome` |
