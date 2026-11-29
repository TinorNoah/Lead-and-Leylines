# Story, Collided Realities, Hub & Live Collisions

> Narrative tone: *Gate* meets *Demon Lord 2077* and *The Witcher* — modern tactical steel, cyberpunk mega-industry, ancient alchemy, cursed realms, and high fantasy mashed violently together, escalating toward an orbital **Leyline Confluence**.

---

## 1. The Fracture & Narrative Arc

A runaway leyline convergence tore open multiple parallel realities and slammed fragments of all of them onto one unstable anchor world (**Bastion Zero**). Nothing matches its neighbors: pre-war concrete highways and shattered towers sit a mile from medieval citadels, draconic mountain ranges, and chromatic subterranean veins.

Instead of handing players the entire story upfront, progression unfolds in **three escalating acts**:

1. **Act I — *The Repair* (Tiers 0–5)**: Survivors at **Bastion Zero** attempt to stabilize the fractured world by conquering its six elemental realities, forging **6 Reality Keystones**, and assembling the `kubejs:leyline_anchor_core` to seal **The Convergence Breach**.
2. **The Twist — Anchor Collapse**: Rather than mending reality, the six Keystones overload the Rift Anchor. **Bringer of Doom** erupts from the breach, shattering the Anchor (`kubejs:shattered_anchor_fragment`), triggering **Armageddon Hardmode**, and revealing **Act II** + the **Starlight Frontier**.
3. **Act II — *Dominion* (Tiers 6–7, Hidden until Twist)**: You cannot patch a broken planet; you have to rule every law holding it together first. Players purge **Armageddon Hardmode Keepers** and **Eternal Starlight**, forge **12 Fracture Seals**, bind `kubejs:dormant_sovereigns_crown`, and awaken `kubejs:sovereigns_crown` inside **The Gauntlet of Rupture**.
4. **Act III — *The Chronos-Singularity Ark* (Tiers 8–9, Hidden until Act II Clear)**: With the Crown pinning the atmosphere stable, **Reinhardt's HBM** rockets finally clear orbit. Humanity and its allies harvest **11 planetary bodies**, tame **Singulo's rotating black hole**, compile **4 Ark Subsystems** into `kubejs:reality_recompiler_core`, survive **Zero-Point Purge**, and compile a brand-new stable universe (**Omniversal Core**).

---

## 2. The Collided Realities

| Reality | Tier Band | Visual / Gameplay Identity | Core Mods Anchoring This Reality |
|---|---|---|---|
| **0–1. Terra-Prime (*Bastion Zero*)** | Tiers 0–1 | Ruined city blocks, overgrown suburbs, medieval outposts, gunpowder workshops, early steam & brass smelters | `Lost Cities` (`rarecities` / `lostcities:lostcity`), `Towns & Towers`, `Medieval Buildings`, `When Dungeons Arise`, `Create`, `Modern Industrialization`, `TaCZ`, `Born in Chaos`, `Armed Skeletons`, `Armageddon` (Iron Colossus / Goblin Lord) |
| **2. The Verdant Veil** | Tier 2 | Eternal twilight canopies, draconic peaks, flooded northern trenches, primal source conduits | `Twilight Forest` + `Twilight Endgame`, `Ice & Fire CE`, `Aquamirae`, `Ars Nouveau` + addons, `Mowzie's Mobs`, `Alex's Mobs`, `Armageddon` (Arion) |
| **3. The Scorched Crucible** | Tier 3 | Brimstone oceans, subterranean crude oil, blood altars, eldritch spellbooks, forbidden rituals | `BetterNether`, `Incendium`, `Neo Vitae` (Blood Magic), `Iron's Spells 'n Spellbooks`, `Forbidden & Arcanus`, `MI Oil Age`, `PneumaticCraft`, `Bosses of Mass Destruction`, `Armageddon` (Eldorath → Zoranth) |
| **4. The Chromatic Abyss** | Tier 4 | Living sculk deeps, solid pigment geodes, qliphoth containment tears, early AE2/RS digital networks | `Deeper and Darker` (`The Otherside`), `Spectrum` (`Deeper Down` / `The Conservatory`), `Qliphoth Awakening`, `Applied Energistics 2`, `Refined Storage`, `Industrial Foregoing`, `Vic's Point Blank`, `Armageddon` (Zoranth → Elvenite Paladin) |
| **5. The Astral Shatter** | Tier 5 | Shattered End voids, high-energy nuclear reactors, orbital artillery, heavy military vehicles | `BetterEnd: New Dawn`, `Nullscape`, `Unusual End`, `Mekanism`, `Oritech`, `Superb Warfare`, `SKY ACES`, `TaCZ` heavy arms, `L_Ender's Cataclysm`, `Armageddon` (Vaedric → Bringer of Doom) |
| **6. The Starlight Frontier** | Tiers 6–7 | Alien starlit wilderness unlocked only after Act I fails; Hardmode calamities, godforged affixes, antimatter | `Eternal Starlight`, `Armageddon Hardmode` (`The Calamities`, `Sanghor`, `Zoranth Zenith`, `Nyxaris`), `Apotheosis` (`Summit`/`Pinnacle`), `Mekanism Generators`, `Alchemistry` |
| **7. The Orbital Frontier & Void** | Tiers 8–9 | Off-world rocketry across 11 bodies, black-hole harvesting, stellar arrays, matter replication, time paradox | `Reinhardt's HBM` (11 space dimensions), `Singulo`, `CelesTech`, `MI Quantum`, `Replication`, `Just Dire Things` (`Paradox`), `AdvancedAE` |
| **Fracture Shards** *(Cross-Reality)* | Ongoing (Tiers 1–9) | Scattered superhero & anime reality anomalies arriving mid-campaign via **Live Reality Collisions** | `Marvel Superheroes` (live now), plus future **Collision #1 / #2 / #3** Ben 10 & anime power waves |

---

## 3. Bastion Zero Hub

Bastion Zero is both the mechanical spawn safe-zone and the thematic heart of the campaign (full NPC build script in [`docs/bastion-zero-hub.md`](../bastion-zero-hub.md)):

- **Mixed Reality Terrain (`pack/config/lostcities/common.toml`)**:
  - Overworld uses `"minecraft:overworld=rarecities"` so isolated ruined city districts generate organically alongside `Towns and Towers` and `Medieval Buildings`.
  - `"lostcities:lostcity=default"` provides a dense ruined-metropolis dimension locked behind **The Iron Colossus** (`armageddon_mod:the_iron_keeper`).
- **Hub Protection & Pacing (`pack/config/incontrol/spawn.json`)**:
  - Hostile natural spawns denied within `96` blocks of Overworld world spawn.
  - `iceandfire:ice_dragon` and `iceandfire:lightning_dragon` buffered beyond `1,500` blocks of spawn.
  - Early-zone (`<800` blocks) `armedskeletons`, `born_in_chaos_v1`, and `tacz_bandits` reduced by `50%`.
  - Nether hostile cap fixed at `45` per player to keep co-op excursions playable.
- **Four Hub Liaisons (`Easy NPC` bundle)**:
  - **Commander Vance** (Military & Industry — Armory bunker)
  - **Archivist Lyra** (Magic & Lore — Cracked observatory)
  - **Warden Kael** (Bosses & Keepers — Shattered Rift Anchor steps)
  - **Dr. Aris Solis** (Powers & Anomalies — Containment lab, tracks Live Collisions)

---

## 4. Progressive Revelation & Live Reality Collisions

To sell the feeling that **new realities are still crashing into Bastion Zero over time**, three live collision events are wired in [`pack/kubejs/server_scripts/dimension_locks_and_collisions.js`](../../pack/kubejs/server_scripts/dimension_locks_and_collisions.js) and [`pack/config/ftbquests/quests/chapters/powers_fracture_shards.snbt`](../../pack/config/ftbquests/quests/chapters/powers_fracture_shards.snbt):

| Event | Trigger | Advancement ID | Quest Hook ID (`powers_fracture_shards`) | Broadcast & Role |
|---|---|---|---|---|
| **Collision #1: Nether Breach** | Defeat **Eldorath** (`armageddon_mod:overworld_conqueror`) | `lead_leylines:collision_1_nether` | `200000000000117B` (hidden until `200000000000103B`) | Announces foreign resonant energies bleeding into Bastion Zero; future **Tier 3–4 magic/cursed anime power wave** hook |
| **Collision #2: Orbital Impact** | Slay **Ender Dragon** (`minecraft:end/kill_dragon`) | `lead_leylines:collision_2_orbital` | `200000000000117E` (hidden until `200000000000107E`) | Announces an unidentified orbital signal crashing through the Astral Shatter; future **Ben 10 / Omnitrix & alien DNA wave** hook |
| **Collision #3: Anchor Failure** | Complete Act I (`lead_leylines:act1_anchor_failed`) | `lead_leylines:act1_anchor_failed` | `2000000000001181` (hidden until `200000000000109C`) | Unleashes Armageddon Hardmode, reveals Act II chapters, and opens future **Tier 6–7 apex anime power wave** hook |

---

## 5. Collectible Lore System

Eight custom right-clickable lore items (`pack/kubejs/startup_scripts/fractured_realities_items.js`) deliver in-world backstory both as quest rewards (`lore_and_relics`) and rare exploration drops in vanilla/structure chests (via NeoForge `neoforge:add_table` global loot modifiers in [`pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/loot_modifiers/`](../../pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/loot_modifiers)):

| Item ID | Author / Title | Lore Content | Chest Loot Pool (Chance) |
|---|---|---|---|
| `kubejs:lore_datapad_bastion` | Commander Vance — Log #01 | Day 14 since the Fracture; Iron Colossus jamming smelters & TaCZ armory | `overworld_lore` (`14%` across dungeons, mineshafts, outposts, ruined portals) |
| `kubejs:lore_datapad_keepers` | Warden Kael — Briefing #02 | Keepers are emergency tectonic/dimensional pins holding the crust together | `overworld_lore` (`14%`), `verdant_lore` (`16%`) |
| `kubejs:lore_tablet_verdant` | Archivist Lyra — Tablet #03 | Twilight's Ruler at the Final Castle guards the oldest leyline root; dragons on frozen ridges | `verdant_lore` (`16%` across mansions, stronghold libraries, jungle temples) |
| `kubejs:lore_tablet_crucible` | Inscription #04 | Beneath Eldorath's seal lies brimstone, oil, fire-wyrms, and blood/arcane metallurgy | `crucible_lore` (`16%` across nether bridges, bastions) |
| `kubejs:lore_datapad_chromatic` | Dr. Aris Solis — Report #05 | White light splitting into Spectrum pigments, Otherside sculk, and Qliphoth anomalies | `chromatic_lore` (`20%` across ancient cities & ice boxes) |
| `kubejs:lore_datapad_failure` | Emergency Log #06 | Why the Six Keystones overloaded the Anchor; why Dominion is the only path to an Ark | `crucible_lore` (`16%`), `chromatic_lore` (`20%`) |
| `kubejs:lore_tablet_dominion` | Codex #07 | Binding all Twelve Keepers into Twelve Fracture Seals to awaken Sovereign's Crown | `end_lore` (`18%` in `end_city_treasure`) |
| `kubejs:lore_datapad_ark` | Project Chronos #08 | Launching HBM rockets past the Crown-stabilized sky to harvest moons & Singulo's black hole | `end_lore` (`18%` in `end_city_treasure`) |
