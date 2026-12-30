+++
path = "mods/arcanemag.pw.toml"
kind = "integration"
status = "verified"
evidence = ["jar-meta", "data", "config"]
checked = 2026-12-30
gaps = []
+++

# ArcaneMag

ArcaneMag (`arcane_mag`, `arcane_mag-1.21.1-1.1.1.jar`, `both` sides, `MIT`, author(s) `zzdzt`) bridges Iron's Spells 'n Spellbooks with TaCZ via arcane spells, enchantments, effects, and magic ammo (`75` TSV rows, `383` jar entries, `24` data, `65` assets).

## In this pack

- **Build:** `arcane_mag-1.21.1-1.1.1.jar` (`sha1:fff25d7b65c30b235356031c2be0056d871f9b27`, CurseForge `1612220` / file `8870209`, `side = "both"`, `pack/mods/arcanemag.pw.toml`).
- **Metadata (`META-INF/neoforge.mods.toml`):** `modId = "arcane_mag"`, `version = "1.21.1-1.1.1"`, `displayName = "ArcaneMag"`.
- **Declared non-loader dependencies:** `tacz` (required, `[1.1.8-hotfix-r6,)`), `irons_spellbooks` (required, `[1.21.1-3.16.2,)`), `irons_lib` (required, `[1.21.1-2.1.0-SNAPSHOT,)`), `curios` (optional, `[9.5.1,)`), `jei` (optional, `[19.21.0.247,)`).
- **Mixins:** `arcane_mag.mixins.json` (`10` common / `3` client / `0` server).
- **Runtime config:** `config/arcane_mag-server.toml`, `config/arcane_mag/`.

## Creatures and NPCs

| Name | ID | Notes |
|---|---|---|
| Soul Orb | `arcane_mag:soul_orb` | misc, health 20 |
| Gloompurge Mark | `arcane_mag:gloompurge_mark` | misc |
| entity.arcane_mag.ink_thunder_strike | `arcane_mag:ink_thunder_strike` | misc |
| entity.arcane_mag.lizhi_yan | `arcane_mag:lizhi_yan` | misc |
| entity.arcane_mag.lizhi_yan_blast_visual | `arcane_mag:lizhi_yan_blast_visual` | misc |
| Thunder Stream is working | `arcane_mag:thunder_stream` | misc |

## Abilities and progression

| Name | ID | Notes |
|---|---|---|
| Absolute Zero | `arcane_mag:absolute_zero` | Registered in pack data. |
| Arcane Core | `arcane_mag:arcane_aim` | Registered in pack data. |
| Blood Marked | `arcane_mag:blood_marked` | Registered in pack data. |
| Forced March | `arcane_mag:forced_march_mobility` | Registered in pack data. |
| Gun Enhance | `arcane_mag:gun_enhance` | Registered in pack data. |
| Imbued - Blood | `arcane_mag:imbued_blood` | Registered in pack data. |
| Imbued - Eldritch | `arcane_mag:imbued_eldritch` | Registered in pack data. |
| Imbued - Ender | `arcane_mag:imbued_ender` | Registered in pack data. |
| Imbued - Evocation | `arcane_mag:imbued_evocation` | Registered in pack data. |
| Imbued - Fire | `arcane_mag:imbued_fire` | Registered in pack data. |
| Imbued - Holy | `arcane_mag:imbued_holy` | Registered in pack data. |
| Imbued - Ice | `arcane_mag:imbued_ice` | Registered in pack data. |
| Imbued - Lightning | `arcane_mag:imbued_lightning` | Registered in pack data. |
| Imbued - Nature | `arcane_mag:imbued_nature` | Registered in pack data. |
| Sunderblade | `arcane_mag:jing_ting_charge` | Registered in pack data. |
| Nitrogen Marked | `arcane_mag:liquid_nitrogen_marked` | Registered in pack data. |
| Tactical Dash | `arcane_mag:tactical_dash` | Registered in pack data. |
| Vulnerability | `arcane_mag:vulnerability` | Registered in pack data. |
| Ammo Retention | `arcane_mag:ammo_retention` | max level 5; Obtain: on tacz:attachment |
| Arcane Focus | `arcane_mag:arcane_focus` | max level 3; Obtain: on tacz:attachment |
| Arcane Frenzy | `arcane_mag:arcane_frenzy` | max level 3; Obtain: on tacz:attachment |
| Auto Release | `arcane_mag:auto_release` | max level 1; Obtain: on tacz:attachment |
| Brace | `arcane_mag:brace` | max level 3; Obtain: on tacz:attachment |
| Overdrive | `arcane_mag:charge_overdrive` | max level 3; Obtain: on tacz:attachment |
| Passive Charging | `arcane_mag:charge_passive` | max level 3; Obtain: on tacz:attachment |
| Charge Stacks | `arcane_mag:charge_stacks` | max level 3; Obtain: on tacz:attachment |
| Dry Mana Frenzy | `arcane_mag:dry_mana_frenzy` | max level 3; Obtain: on tacz:attachment |
| Fire Frenzy | `arcane_mag:fire_frenzy` | max level 3; Obtain: on tacz:attachment |
| For The People | `arcane_mag:for_the_people` | max level 3; Obtain: on tacz:attachment |
| Guidance Amplify | `arcane_mag:guidance_amplify` | max level 3; Obtain: on tacz:attachment |
| Frenzy Feast | `arcane_mag:kuang_yan` | max level 3; Obtain: on tacz:attachment |
| Mana Hawk Eye | `arcane_mag:mana_hawk_eye` | max level 3; Obtain: on tacz:attachment |
| Mana Magazine | `arcane_mag:mana_magazine` | max level 3; Obtain: on tacz:attachment |
| Multi Trigger | `arcane_mag:multi_trigger` | max level 2; Obtain: on tacz:attachment |
| Overflow | `arcane_mag:overflow` | max level 3; Obtain: on tacz:attachment |
| Pellet Burst | `arcane_mag:pellet_burst` | max level 3; Obtain: on tacz:attachment |
| Shadow Reload | `arcane_mag:shadow_reload` | max level 1; Obtain: on tacz:attachment |
| Spell Resonance | `arcane_mag:spell_resonance` | max level 3; Obtain: on tacz:attachment |
| Unstable Charge | `arcane_mag:unstable_charge` | max level 1; Obtain: on tacz:attachment |
| Arcane Core | `arcane_mag:arcane_aim` | Obtain: registry irons_spellbooks:spells |
| Blood Imbued Bullet | `arcane_mag:blood_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Ender Imbued Bullet | `arcane_mag:ender_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Evocation Imbued Bullet | `arcane_mag:evocation_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Fire Imbued Bullet | `arcane_mag:fire_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Forced March | `arcane_mag:forced_march` | Obtain: registry irons_spellbooks:spells |
| Frost Imbued Bullet | `arcane_mag:frost_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Gloompurge Domain | `arcane_mag:gloompurge` | Obtain: registry irons_spellbooks:spells |
| Gun Enhance | `arcane_mag:gun_enhance` | Obtain: registry irons_spellbooks:spells |
| Holy Imbued Bullet | `arcane_mag:holy_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Jamming Waves | `arcane_mag:jamming_waves` | Obtain: registry irons_spellbooks:spells |
| Mantra of Sundering | `arcane_mag:jing_ting_jue` | Obtain: registry irons_spellbooks:spells |
| Lightning Imbued Bullet | `arcane_mag:lightning_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Liquid Nitrogen Cannon | `arcane_mag:liquid_nitrogen_cannon` | Obtain: registry irons_spellbooks:spells |
| Yinglong Intercept Support (In Development) | `arcane_mag:lizhi_yan` | Obtain: registry irons_spellbooks:spells |
| Nature Imbued Bullet | `arcane_mag:nature_imbued_bullet` | Obtain: registry irons_spellbooks:spells |
| Smouldering Fire | `arcane_mag:smouldering_fire` | Obtain: registry irons_spellbooks:spells |
| Soul Projection | `arcane_mag:soul_projection` | Obtain: registry irons_spellbooks:spells |
| Tactical Dash | `arcane_mag:tactical_dash` | Obtain: registry irons_spellbooks:spells |
| Thunder Stream | `arcane_mag:thunder_stream` | Obtain: registry irons_spellbooks:spells |

## Weapons and vehicles

| Name | ID | Notes |
|---|---|---|
| Arcane Staff | `arcane_mag:arcane_staff` | attack_damage +5 mainhand, attack_speed -3 mainhand, irons_spellbooks:spell_power +20% mainhand, irons_spellbooks:cooldown_reduction +15% mainhand, irons_spellbooks:cast_time_reduction +10% mainhand, epicfight:stamina -3 mainhand, epicfight_poise:poise_damage +200 mainhand |
| Blank Heart | `arcane_mag:blank_heart` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_arcane_aim` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_forced_march` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_jamming_waves` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_jing_ting_jue` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_lightning_imbued` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_liquid_nitrogen_cannon` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_smouldering_fire` | Registered in pack data. |
| None Scroll | `arcane_mag:scroll_thunder_stream` | Registered in pack data. |

## Integrations

- **Requires:** TaCZ, Iron's Spells 'n Spellbooks, and Iron's Lib (optional: Curios, JEI).

## Evidence

- `pack/mods/arcanemag.pw.toml` (`arcane_mag-1.21.1-1.1.1.jar`, sha1 `fff25d7b65c30b235356031c2be0056d871f9b27`, CurseForge `1612220` / file `8870209`, `side = "both"`).
- `META-INF/neoforge.mods.toml` and mixin configs inside the installed jar.
- `docs/mods/reference/data/arcanemag.tsv` (`75` rows).
- Runtime config file(s) observed in `.cache/mod-reference/server-config/`: `config/arcane_mag-server.toml`, `config/arcane_mag/`.
