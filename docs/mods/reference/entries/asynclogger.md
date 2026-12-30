+++
path = "mods/asynclogger.pw.toml"
kind = "performance"
status = "verified"
evidence = ["source", "config"]
checked = 2026-12-29
gaps = []
+++

# Async Logger

Async Logger (`asynclogger`, `asynclogger-2.2.3+1.21.1-neoforge.jar`, `client` side, LGPL-3.0-only, author `decce`) moves Log4j2 logging onto an asynchronous thread and adds configurable log filtering. It adds no blocks, items, entities, commands, or world data (`0` TSV rows, `0` lang keys).

## In this pack

- **Build:** `asynclogger-2.2.3+1.21.1-neoforge.jar` (`side = "client"`, `pack/mods/asynclogger.pw.toml`).
- **Pack overrides:** None under `pack/config/`. Generated runtime configs live on the client at `config/asynclogger.toml` and `config/asynclogger/default.toml`.
- **Existing docs:** Matches `docs/mods/performance.md:55` (`client`, async log writes).

## Technical behaviour

- **Early bootstrap + nested mod jar:** The outer jar acts as an early loader/transformation service (`META-INF/services/` includes `ITransformationService`, `IModLocator`, `EarlyBootstrapper`, `GraphicsBootstrapper`, `IDependencyLocator`) and embeds `META-INF/jarjar/asynclogger-2.2.3+1.21.1-neoforge-mod.jar` (same mod id `asynclogger`, `4` classes).
- **Dependencies (`META-INF/neoforge.mods.toml`):** `neoforge` (required, any version) and `minecraft` `[1.21,1.21.8]`.
- **Mixins (nested jar `asynclogger.mixins.json`, `JAVA_8`):** `0` common, `1` client (`ClientMainMixin`), `1` server (`ServerMainMixin`). Both inject at `HEAD` of `Main.main` to call `LoggerConfigurator.configure()`.
- **Runtime config defaults (`asynclogger.toml`):** `enabled = true`, `ringBufferSize = 0` (`0` = mod default, `-1` = Log4j2 default), `waitStrategy = ""`, `synchronizeEnqueueWhenQueueFull = ""`, `formatMsgAsync = ""`, `asyncQueueFullPolicy = ""`, `discardThreshold = ""`, `wrapSysOutSysErr = false`, `noDebugLog = false`, `testPerformance = false`.
- **Filtering (`[filtering]` in `asynclogger.toml` and extra `config/asynclogger/*.toml` files):** `enabled = false`, `global = false`, `sysout = false`, `levels = []`, `loggers = []`, `strings = []`, `regexes = []`. `config/asynclogger/default.toml` ships empty filter lists and is not overwritten.

## Evidence

- `pack/mods/asynclogger.pw.toml` (`asynclogger-2.2.3+1.21.1-neoforge.jar`, sha1 `257bd7fc7feba6805eeda64349675942023fbe74`, `side = "client"`).
- `META-INF/neoforge.mods.toml`, `META-INF/jarjar/asynclogger-2.2.3+1.21.1-neoforge-mod.jar` (`asynclogger.mixins.json`), `ClientMainMixin.java`, `ServerMainMixin.java`, `NeoForgeEntrypoint.java`.
- Client runtime configs: `config/asynclogger.toml`, `config/asynclogger/default.toml`.
- `docs/mods/performance.md:55`.
