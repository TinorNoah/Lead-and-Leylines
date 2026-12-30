+++
path = "mods/village-standing.pw.toml"
kind = "content"
status = "verified"
evidence = ["pack-config", "source-code", "runtime-data"]
checked = 2026-12-28
gaps = []
+++

# village-standing

Village Standing (`village_standing`, `village_standing-neoforge-1.11.1-mc1.21.1.jar`, `both` sides) adds a village reputation system (`-100` to `100`) affecting villager trade prices/refusal, iron golem hostility/bodyguards/hiring, village elections, bounty boards, market days, villager gifts/favours, and 3 items (`bounty_board`, `favour_coupon`, `fruit_of_absolution`).

No required dependencies declared. Uses its own market-day/favour trade hooks via `VillagerMixin` rather than `VillagerTradesEvent`.

## In this pack

- **No pack overrides or scripts:** `village_standing` is not referenced in `pack/kubejs/`, `pack/config/incontrol/`, or `pack/config/ftbquests/`.
- **Default config (`.cache/mod-reference/server-config/village_standing.json`, `configVersion = 2`):**
  - Reputation: `startingReputation = 0`, range `-100..100`, `heroMinReputation = 80`, forgiveness `+1` every `5` min.
  - Pricing: `trustedDiscountPercent = 15`, `respectedDiscountPercent = 30`, `untrustedMarkupPercent = 25`, `hatedMarkupPercent = 50`, `hatedRefuseTrading = true`, `leaderDiscountPercent = 10`, `couponDiscountPercent = 25`.
  - Golems: `golemHostility = true`, `golemBodyguards = true` (min `50`), `golemEscort = true`, `callGolem = true`, `guardHiring = true` (`16` emeralds, `10` min, min rep `10`, max `3`/village), `outlawRaids = false`.
  - Features: `bountyBoard = true` (`3`/day, `penanceQuests`, `weeklyContracts`, `bountySwaps`, `fullBoardBonus`, `outlawBounties`), `villageElections = true` (`7`-day term, min rep `50`, `120` min near village), `marketDay = true` (every `3` days, `respected`+ rank, 2–4 rare trades incl. Mending book), `villagerGifts = true`, `heroGifts = true`, `titlesInChat = true`, `titlesInTabList = true`.

### Problems found

- **12 common + 1 client mixins:** Includes global hooks on `Player.getDisplayName`, `ServerPlayer` tab list display name, `BellBlock`, `Block` (breaking bells), `IronGolem`, `Mob.setTarget`, `Raider`, `Villager`, `BredAnimalsTrigger`, `CuredZombieVillagerTrigger`, `PlayerTrigger`, `StructureTemplatePoolAccessor`, and client `MerchantScreenMixin`. Check display-name / tab-list compatibility with any chat/rank formatter mods.
- **`hatedRefuseTrading = true`:** Players who drop to Outlaw (`<= -50`) are completely locked out of villager trading until forgiven or using `fruit_of_absolution`.
- **Village pool injection:** Uses `StructureTemplatePoolAccessor` to inject `village_standing:village/bounty_board` (`weight 2`) into village pools.

## Technical behaviour

- **Rank ladder (`data/village_standing/village_standing/ranks.json`):**
  - `hated` (`Outlaw`): `< -49`
  - `untrusted` (`Suspect`): `-49..-10`
  - `neutral` (`Neutral`): `-9..9`
  - `trusted` (`Friend`): `10..49`
  - `respected` (`Respected`): `50..79`
  - `hero` (`Hero`): `>= 80` (`heroMinReputation`)
- **Mixins (`village_standing.mixins.json`):**
  - `VillagerMixin`: Applies trade discounts/markups/refusal, Market Day rare trades (`data/village_standing/village_standing/market_day.json`), and Favour Coupons.
  - `IronGolemMixin`: Adds `BodyguardTargetGoal`, `EscortPlayerGoal`, `GuardDutyGoal`, `GuardHuntGoal`, and `HatedPlayerTargetGoal`.
  - `BellBlockMixin` / `BlockMixin`: Bell alarm/raid rewards, village election voting (hold paper + ring bell), guard hiring, and bell-break penalty (`-8`).
  - `PlayerDisplayNameMixin` / `ServerPlayerTabListMixin`: Appends standing/leader titles in chat and tab list.
  - `RaiderMixin` / `MobSetTargetMixin` / trigger mixins: Track raid defense, cures, breeding, and player actions for reputation changes.
  - `client.MerchantScreenMixin`: Renders trade badges and `TradeMemory` indicators in the merchant UI.

## Items and gear

| Group | IDs | Notes |
| --- | --- | --- |
| Bounty Board | `village_standing:bounty_board` | Crafted from paper + planks + emerald (also spawns in villages via `village/bounty_board.nbt`). Tracks daily/weekly bounties and penance quests. |
| Favour Coupon | `village_standing:favour_coupon` | Loot from `village_standing:gameplay/favour/{any,cartographer,farmer}` (gifted by Respected+ villagers). Gives `25%` trade discount. |
| Fruit of Absolution | `village_standing:fruit_of_absolution` | Crafted from Golden Apple + 4 emeralds; edible (`4` nutrition, `2.4` saturation) to reset/restore standing. |

## Integrations

- **No required dependencies.**
- **Datapack hooks:** `data/village_standing/village_standing/{ranks,market_day}.json`, `village_standing:villager_gifts/<profession>`, `village_standing:gameplay/favour/<profession>`.

## Needs a runtime test

- Verify `PlayerDisplayNameMixin` / `ServerPlayerTabListMixin` don't clash with chat/name mods, and confirm village `bounty_board` injection works cleanly alongside town/village overhaul mods.

## Evidence

- Decompiled sources under `.cache/mod-reference/src/village-standing/main/com/justjosh99/villagestanding/`: `mixin/*.java`, `mixin/client/MerchantScreenMixin.java`, `items/FruitOfAbsolutionItem.java`.
- Jar data: `village_standing-neoforge-1.11.1-mc1.21.1.jar` (`data/village_standing/village_standing/{ranks,market_day}.json`, `data/village_standing/recipe/*.json`, `data/village_standing/structure/village/bounty_board.nbt`).
- Config: `.cache/mod-reference/server-config/village_standing.json`.
- Runtime data: `docs/mods/reference/data/village-standing.tsv`.
