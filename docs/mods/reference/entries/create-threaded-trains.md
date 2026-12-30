+++
path = "mods/create-threaded-trains.pw.toml"
kind = "performance"
status = "verified"
evidence = ["decompiled", "jar-meta"]
checked = 2026-12-30
gaps = []
+++

# Create: Threaded Trains

Create: Threaded Trains (`createthreadedtrains`, `createthreadedtrains-neoforge-1.21.1-1.0.0.jar`, `both` sides, GNU General Public License v3.0, author `MrJulsen`) offloads [Create](create.md)'s `GlobalRailwayManager.tick` to a dedicated background worker thread (`Train Worker`) that runs in parallel with the server tick (`0` TSV rows, `0` lang keys, `0` configs).

## In this pack

- **Build:** `createthreadedtrains-neoforge-1.21.1-1.0.0.jar` (`sha1:1dec765e324bf968a1685a173aff5a13c11d0856`, `side = "both"`, `pack/mods/create-threaded-trains.pw.toml`).
- **Dependencies:** Requires `neoforge` (`[21.0,)`), `minecraft` (`[1.21,)`), and [Create](create.md) (`[0.5.1.f,)`, `ordering = "BEFORE"`).
- **Pack overrides / configs:** None.
- **Mixins (`createthreadedtrains.mixins.json`, `5` common, `0` client, `0` server):**
  - `MinecraftServerMixin` — starts/stops the `Train Worker` thread on `runServer` `HEAD`/`TAIL`; submits `Create.RAILWAYS.tick(server.overworld())` in `tickServer` `HEAD` and awaits `future.get()` in `tickServer` `TAIL`.
  - `CommonEventsMixin` — `@Redirect` cancels Create's main-thread `GlobalRailwayManager.tick` call inside `CommonEvents.onServerWorldTick`.
  - `TrainMixin` — `@Redirect` marshals carriage entity management (`Carriage.manageEntities`) and train collision explosions (`Level.explode`) back onto the main server thread via `server.execute(...)`.
  - `CarriageMixin` — `@Redirect` marshals `Carriage.manageEntities` back onto the main server thread during `Carriage.travel`.
  - `GlobalRailwayManagerAccessor` — `@Invoker("tickTrains")` on `GlobalRailwayManager`.

## Technical behaviour

The entire mod is `9` Java files (`WorkerThread`, `CreateThreadedTrains`, `CreateThreadedTrainsNeoForge`, `PlatformMethods`, and the `5` mixins above). `WorkerThread` runs a single `LinkedBlockingQueue<Runnable>` consumer thread named `Train Worker`. Each server tick submits one railway tick at `HEAD` and blocks on the `Future` at `TAIL`, so railway computation overlaps the main tick without drifting across ticks.

## Needs a runtime test

- As noted in `docs/mods/configs.md:22`, Create addons that patch trains can deadlock or freeze when train ticks move off-thread; verify active trains whenever adding or updating Create rail addons.
- `docs/mods/performance.md:58` and `docs/mods/rules.md:44` match the installed jar version and policy.

## Evidence

- `pack/mods/create-threaded-trains.pw.toml` (`createthreadedtrains-neoforge-1.21.1-1.0.0.jar`, sha1 `1dec765e324bf968a1685a173aff5a13c11d0856`, `side = "both"`).
- `META-INF/neoforge.mods.toml`, `createthreadedtrains.mixins.json`, and all `9` decompiled Java sources under `.cache/mod-reference/src/create-threaded-trains/main/`.
