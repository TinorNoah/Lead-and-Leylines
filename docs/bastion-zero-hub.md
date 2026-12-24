# Bastion Zero — Hub & Easy NPC Blueprint

Bastion Zero is the starting crossroads of **Lead and Leylines: Fractured Realities**, built at world spawn where the seven collided realities intersect.

## World & Spawn Integration (Already Configured)
- **The Lost Cities (`pack/config/lostcities/common.toml`)**: Overworld uses the `rarecities` profile (scattered ruined skyscrapers and highways alongside medieval `Towns and Towers` and `Medieval Buildings`), while the locked `lostcities:lostcity` dimension (Tier 1) uses the full `default` metropolis profile.
- **Hub Safe-Zone (`pack/config/incontrol/spawn.json`)**: Hostile natural spawns are denied within `96` blocks of Overworld world spawn, Ice/Lightning Dragons are buffered beyond `1,500` blocks, and early-zone (`<800` blocks) Armed Skeletons / Born in Chaos / TaCZ Bandits are halved (`50%`).
- **The hub itself** is [`bastion_zero/build.mcfunction`](../pack/global_packs/required_data/lead-leylines-fractured-realities/data/lead_leylines/function/bastion_zero/build.mcfunction): an octagonal plaza around **The Shattered Rift Anchor**, six colour-coded leyline veins running to six Keystone pedestals with empty item frames, the Forward Operating Base (west), Cracked Observatory (east), and Containment Wing (north). Vanilla blocks only.
- **Placement** is [`big_lost_city_spawn.js`](../pack/kubejs/server_scripts/big_lost_city_spawn.js): on a brand-new world it surveys all four sides of the nearest Big Lost City landmark, builds on the flattest, and sets world spawn on the plaza facing the Anchor (`spawnRadius 0`, so nobody spawns on a roof). It never runs on an existing save. There, an op can stand where the centre should go and run `/function lead_leylines:bastion_zero/build`; it replaces a 45×45 area.

---

## Easy NPC Liaisons

The build function spawns all four from presets in [`data/easy_npc/preset/`](../pack/global_packs/required_data/lead-leylines-fractured-realities/data/easy_npc/preset). They are invulnerable, stay put, and turn to face the player. Each dialog below is a `DialogDataSet` entry; Easy NPC opens the highest `Priority` whose advancement condition the player meets. Change the text here and in the preset together. The namespace must stay `easy_npc`, or the import command cannot see the files.

Commander Vance uses the pack's own skin (`pack/kubejs/assets/kubejs/textures/entity/commander_vance.png`); the other three use Easy NPC's built-in mage, knight, and professor skins.

### 1. Commander Vance — Forward Operating Base (Military & Industry)
- **Location**: Armory / Steel Bunker beside spawn plaza
- **Default Dialog (Act I)**:
  > *"Stay sharp, survivor. Our city block tore out of Terra-Prime and slammed straight into this medieval wasteland. The TaCZ armory is locked down until you craft an Iron Remote and break The Iron Colossus. Once iron flows again, get Create and Modern Industrialization humming—we'll need Electronic Circuits and Point Blank hardware before we ever fix that Anchor."*
- **Act II Dialog** *(Condition: advancement `lead_leylines:act1_anchor_failed`)*:
  > *"The Anchor didn't heal—it blew wide open. Hardmode breaches are hitting every perimeter. Forget patching this rock; build the Twelve Fracture Seals so we can hold the sky together long enough for an orbital launch."*
- **Act III Dialog** *(Condition: advancement `lead_leylines:act2_sovereigns_crown`)*:
  > *"That Crown is holding the upper atmosphere steady! Reinhardt's HBM Rocket Assembly is green-lit. Build the Ark Hull & Defense Grid and launch for Orbit!"*

### 2. Archivist Lyra — Cracked Observatory (Magic & Lore)
- **Location**: Ruined library / Arcane tent
- **Default Dialog (Act I)**:
  > *"Notice how medieval keeps and chromatic crystals sit a mile from ruined highways? Seven leylines collided here. Bring me any Lore Datapads or Leyline Tablets you recover—and once Arion falls, look to the Twilight Forest and the Scorched Crucible."*
- **Act II Dialog** *(Condition: advancement `lead_leylines:act1_anchor_failed`)*:
  > *"We misread the Anchor's glyphs. Twelve Keepers aren't just seals—they are the world's only scaffolding. Take the Twelve Seals to Forbidden & Arcanus's Hephaestus Forge and claim the Sovereign's Crown."*
- **Act III Dialog** *(Condition: advancement `lead_leylines:act2_sovereigns_crown`)*:
  > *"If this world cannot be saved, we preserve its soul. Compile Ars Nouveau, Iron's Spells, Spectrum, Eternal Starlight, and Twilight into the Leyline Biosphere Archive."*

### 3. Warden Kael — Hunter's Plaza (Bosses & Keepers)
- **Location**: Central Rift Anchor steps
- **Default Dialog (Act I)**:
  > *"Twelve Keepers bind the elements and lock the dimensional rifts. No Waystone, no Tempad, and no portal will let you skip them: Iron Colossus → Goblin Lord → Arion → Eldorath (Nether) → Zoranth → Elvenite Paladin (End) → Vaedric → Bringer of Doom."*
- **Act II Dialog** *(Condition: advancement `lead_leylines:act1_anchor_failed`)*:
  > *"Hardmode is awake. The Calamities, Sanghor, Zoranth Zenith, and Nyxaris are on the hunt—and Qliphoth's anomalies just broke containment. Survive the Gauntlet of Rupture to claim Dominion."*
- **Act III Dialog** *(Condition: advancement `lead_leylines:act2_sovereigns_crown`)*:
  > *"One final fight remains in the void: Zero-Point Purge. Rally your squad, craft the Reality Recompiler Core, and bring down the Ergosphere Leviathan and Nyxaris together."*

### 4. Dr. Aris Solis — Containment Wing (Powers & Anomalies)
- **Location**: Lab / Containment pod
- **Default Dialog (Act I)**:
  > *"Fracture Shards from superhuman, alien, and arcane worlds are still colliding with us! Start with Marvel's Suit Table once iron unlocks—your suits automatically obey Armageddon's tier seals. Watch the skies as each Keeper falls; new worlds haven't finished crashing in yet."*
- **Collision #1 Dialog** *(Condition: advancement `lead_leylines:collision_1_nether`)*:
  > *"Reading massive arcane & cursed-energy spikes since Eldorath fell! Another reality just grazed Bastion Zero—check your Fracture Powers chapter."*
- **Collision #2 Dialog** *(Condition: advancement `lead_leylines:collision_2_orbital`)*:
  > *"An extraterrestrial signal just punched through the End! My scanners are prepping an orbital DNA containment slot."*
- **Act III Dialog** *(Condition: advancement `lead_leylines:act2_sovereigns_crown`)*:
  > *"Every power you've gathered feeds the Ark Apex Genome. Combine Singulo's rotating black hole with Mekanism Antimatter and compile the New Confluence!"*
