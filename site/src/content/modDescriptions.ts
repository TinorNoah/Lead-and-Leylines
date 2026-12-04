import type { EnrichedMod } from "@/lib/types";

/**
 * Curated player-facing descriptions for featured core & pillar mods across the pack.
 * Focused on what each mod adds to gameplay and why it's fun, rather than terser maintainer notes.
 */
export const CURATED_MOD_DESCRIPTIONS: Record<string, string> = {
  "create.pw.toml":
    "Build kinetic factories of spinning gears, conveyor lines, steam engines, and full scheduled railways.",
  "timeless-and-classics-zero.pw.toml":
    "Assemble realistic tactical firearms, optics, suppressors, and custom gunsmith benches with crisp recoil.",
  "applied-energistics-2.pw.toml":
    "Digitize entire warehouses into Fluix spatial networks with lightning-fast autocrafting across machines.",
  "epic-fight-mod.pw.toml":
    "Transforms Minecraft melee into weighty, combo-driven souls-like combat with timed dodges and weapon arts.",
  "jei.pw.toml":
    "Look up every crafting recipe, alloy line, boss drop, and fluid reaction across 623 mods in one keystroke.",
  "mekanism.pw.toml":
    "Multiply ore yields 5x through pressurized gases, fusion and fission reactors, jetpacks, and MekaSuit armor.",
  "sodium.pw.toml":
    "Rebuilds chunk rendering for massive frame-rate gains without sacrificing visual clarity in busy bases.",
  "apotheosis.pw.toml":
    "Roll Diablo-style affixes, socketing gems, World Tiers, and over-leveled enchanting across weapons and armor.",
  "sophisticated-backpacks.pw.toml":
    "Carry upgradable expedition packs equipped with auto-feeding, magnet pickup, smelting, and craft grids.",
  "ars-nouveau.pw.toml":
    "Compose custom spell combos from modular glyphs, automate chores with Starbuncles, and harvest living Source.",
  "irons-spells-n-spellbooks.pw.toml":
    "Collect rare ink, hunt spell scrolls, and unleash dramatic multi-school spells cleanly alongside melee.",
  "farmers-delight.pw.toml":
    "Prep hearty soups, roasts, and cutting-board feasts that reward cooking variety with sustained expedition buffs.",
  "ftb-library-forge.pw.toml":
    "Shared UI foundation powering the pack's 20-chapter FTB Quests campaign, Teams, and Ultimine mining.",
  "curios.pw.toml":
    "Unlocks dedicated accessory slots on your character for rings, charms, spellbooks, goggles, and portable batteries.",
  "modern-industrialization.pw.toml":
    "Command an authentic Steam-to-Quantum industrial spine: blast furnaces, oil refineries, and automated processing arrays.",
  "vics-point-blank.pw.toml":
    "Print sleek futuristic and tactical weaponry with modular attachments that complement Create and TaCZ arsenals.",
  "ecliptic-seasons.pw.toml":
    "Turns the calendar through 24 solar terms with falling autumn leaves, winter snowpacks, and seasonal crop cycles.",
  "industrial-foregoing.pw.toml":
    "Deploy clean electric machines for laser ore drills, automated mob farms, pink slime processing, and plastic tech.",
  "refined-storage.pw.toml":
    "Streamlined digital storage grids, wireless transmitters, and pattern crafters built for fast mid-game organization.",
  "spawn-mod.pw.toml":
    "Populates oceans, caves, and dodo islands with atmospheric creatures and hand-crafted coastal encounters.",
  "yungs-api-neoforge.pw.toml":
    "Powers massive architectural overhauls across strongholds, desert temples, mineshafts, and sunken monuments.",
  "irisshaders.pw.toml":
    "Drop in shader packs over Sodium with hot-key toggles to frame Bastion Zero ruins in volumetric light.",
  "pams-harvestcraft-2-crops.pw.toml":
    "Scatter dozens of wild garden bushes, fruits, and heirloom vegetables across every biome to expand your pantry.",
  "rechiseled.pw.toml":
    "Carve stone, timber, and industrial metals into connected decorative patterns straight from a handheld chisel.",
  "simply-swords.pw.toml":
    "Wield katanas, twinblades, halberds, and runic legendary weapons tuned to shine inside Epic Fight's combat.",
  "sophisticated-storage.pw.toml":
    "Turn starter barrels and chests into linked, filterable vaults with stack multipliers before digital ME grids arrive.",
  "puzzles-lib.pw.toml":
    "Lightweight foundation linking dungeon bosses, Mutant Monsters, visual workbenches, and quality-of-life tweaks.",
  "awesome-dungeon.pw.toml":
    "Seed the Overworld, Nether, oceans, and End with multi-floor ruin dungeons guarding high-tier loot chests.",
  "block-variants.pw.toml":
    "Extends Overworld biome woods and stones into stairs, slabs, and architectural trim for cohesive base builds.",
  "born-in-chaos.pw.toml":
    "Adds escalating nocturnal stalkers, cursed pumpkin juggernauts, and nightmare loot once dusk settles over Bastion Zero.",
  "oh-the-biomes-weve-gone.pw.toml":
    "Paints the Overworld, Nether, and End with dozens of dramatic forests, canyons, and mushroom expanses to chart.",
  "oritech.pw.toml":
    "Construct sleek animated multiblock refineries, laser extractors, particle accelerators, and drone logistics on Forge Energy.",
  "spectrum.pw.toml":
    "Uncover hidden colored crystals, pigment rituals, and nocturnal secret progression buried deep beneath stone.",
  "balm.pw.toml":
    "Core framework enabling fast Waystones travel networks, TrashSlots, and smooth crafting-table shortcuts.",
  "bookshelf.pw.toml":
    "Common catalog library supporting Botany Pots, attribute clarity, and enchantment guidebooks across your UI.",
  "kotlin-for-forge.pw.toml":
    "Runtime bridge powering modern AE2 analyzers, spatial boosters, and dimensional Tempad teleportation.",
  "prickle.pw.toml":
    "Shared enchantment and attribute helper linking Botany Pots with Fallen Gems and tooltip descriptions.",
  "alchemistry.pw.toml":
    "Break any item down to raw elements in Dissolvers and recombine custom compounds on your high-tech bench.",
  "armageddon.pw.toml":
    "Defines the pack's 10-tier Keeper gauntlet—each slain boss unlocks stronger gear tiers and sealed dimensions.",
  "artifacts.pw.toml":
    "Hunt elusive mimic chests for game-changing Curios relics like bunny slippers, scarf buffs, and crystal hearts.",
  "chipped.pw.toml":
    "Transform plain cobblestone, glass, wood, and bricks into thousands of bespoke builder textures via specialized tables.",
  "construction-sticks.pw.toml":
    "Extend walls, bridge across canyons, and mirror symmetrical base wings in seconds using upgradeable builder wands.",
  "easy-npc.pw.toml":
    "Populates Bastion Zero with voiced-style dialogue liaisons, quest givers, and custom faction traders.",
  "forbidden-arcanus.pw.toml":
    "Tap dark Aureal energy with Hephaestus Forge rituals to bind indestructible Eternal Stellas and forbidden relics.",
  "hephaestus-forge.pw.toml":
    "Melt down spare armor, salvage ores, and cast molten ingots inside tactile early-game smelter builds.",
  "jadens-nether-expansion.pw.toml":
    "Reimagines the Nether with bone-white Soul Sanctums, explosive spore flora, and lethal crimson ambushers.",
  "mob-grinding-utils.pw.toml":
    "Design compact, lag-friendly mob chambers with conveyor fans, XP taps, and automated trophy harvesting.",
  "modular-routers.pw.toml":
    "Solve tricky cross-machine sorting puzzles using programmable single-block routers with laser pull and push upgrades.",
  "mouse-tweaks.pw.toml":
    "Drag-craft stacks, wheel-scroll items across chests, and speed up every inventory trip without fighting vanilla clicks.",
  "polymorph.pw.toml":
    "Adds a clean recipe switcher button whenever two mods share a crafting pattern—no deadlocked recipes.",
  "qliphoth-awakening.pw.toml":
    "Challenge multi-phase corrupted arenas and eldritch guardians that test your late-game armor and firearm DPS.",
  "the-twilight-forest.pw.toml":
    "Step through an emerald pool into an eternal canopy of Lich towers, Hydra lairs, and Keeper-sealed castles.",
  "tooltip-overhaul.pw.toml":
    "Frames weapons, curios, spells, and machinery with crisp rarity borders and 3D rotating item previews.",
  "xnet.pw.toml":
    "Route items, fluids, Forge Energy, and redstone signals along a single color-coded cable trunk cleanly.",
  "yggdrasils.pw.toml":
    "Raid towering Norse monoliths and sky-high halls packed with multi-level gauntlets and treasure vaults.",
  "deeperdarker.pw.toml":
    "Cross the Warden-guarded ancient portal into The Otherside, harvesting sculk-forged alloys in Tier 4.",
  "eternal-starlight.pw.toml":
    "Venture past Act I's collapse into a star-drenched frontier of Aethersent metals, constellations, and hardmode threats.",
  "lendercataclysm.pw.toml":
    "Conquer monumental Cataclysm citadels—the Netherite Monstrosity, Harbinger, and Ignis—for Tier 5–9 relics.",
  "superb-warfare.pw.toml":
    "Build heavy artillery cannons, armored vehicles, and anti-material rifles to turn the tide against late-game swarms.",
  "sky-aces.pw.toml":
    "Assemble supersonic fighter jets, carrier airbases, and warships to dominate fractured skies and oceans.",
  "reinhardts-hbm-nuclear-tech.pw.toml":
    "Launch multi-stage rockets from Earth across eleven planetary bodies to mine alien alloys in Act III.",
  "singulo.pw.toml":
    "Harvest rotating black-hole ergospheres and command autonomous android fabricators at the edge of the campaign.",
  "marvel-superheroes.pw.toml":
    "Craft Vibranium and Nano-tech suits unlocked along Armageddon's Keeper tiers to soar across fractured skylines.",
};

export function getModDescription(mod: Pick<EnrichedMod, "file" | "blurb" | "summary">): string {
  return CURATED_MOD_DESCRIPTIONS[mod.file] ?? (mod.blurb || mod.summary || "No description provided.");
}
