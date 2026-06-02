# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development (all services, MODE=development)
yarn start

# Production
yarn serve

# Build all packages
yarn build

# Run a single service in dev mode (watch + rebuild)
yarn workspace core_collect start
yarn workspace core_data start
yarn workspace core_proxy start

# Build a single service
nx run core_collect:build

# Start a service via pm2
nx run core_collect:_serve

# Stop all pm2 processes
yarn stop

# Release (bumps patch version, git add + push)
yarn release
```

Services must be started in dependency order: `core_proxy` → `core_data` → `core_collect` → `api/*` → `app/*`. This is reflected in the `run_0`–`run_4` scripts.

## Architecture

This is an Nx monorepo with three workspace groups:

- **`core/`** — Backend Node.js services (TypeScript, compiled by `ubin`)
- **`api/`** — Specialized bridge services (RTCM/NTRIP, third-party APIs)
- **`app/`** — Frontend React apps (fms, map, info)

### Internal Libraries (private `upacks` packages)

All five are authored in this organisation. Type declarations live in `node_modules/<pkg>/dist/*.d.ts`.

---

#### `unet` — IPC / HTTP transport (backend)

**`Host`** — Socket.IO + Express IPC server. Every backend service creates one.
```ts
new Host({ name, port?, timeout?, secret? })
host.on(channel, handler, authorize?, level?)  // register request handler
host.emit(channel, data)                        // broadcast to all WS subscribers
host.emitBy(channel, data, filterFn)            // broadcast with per-user filter
```
User object on authorized requests: `{ proj, type, name, level }`.

**`Connection`** — client that connects to a `Host` over HTTP + WebSocket.
```ts
new Connection({ name, proxy?, token?, timeout? })
conn.get(channel, data)    // HTTP request → response (Promise)
conn.set(channel, data)    // HTTP fire-and-forget (Promise)
conn.emit(channel, data)   // WebSocket push (no response)
conn.on(channel, cb)       // subscribe to Host broadcasts
conn.status(cb)            // 'success' | 'error' | 'warning' connection state
```

**`Core`** — public-facing Express HTTP server; used only in `core/proxy`.
```ts
new Core({ port?, auth? })  // auth is Express middleware (JWT verification)
```

**`Proxy`** — HTTP/WS reverse proxy helper.

**`NetServer` / `NetClient`** — raw TCP server/client with optional token auth.

**`rMaster` / `rSlave`** — v2 Postgres logical replication (multi-table, msgpackr, bidirectional pull+push).
```ts
new rMaster({ sequel, api, log?, msgpackr?, auth? })
master.cb = (table, src) => {}  // fires on every DB write
```
```ts
new rSlave({ api, sequel, slave_name, models: [{ name, direction?, retain?, size? }] })
```
`direction` is `'bidirectional' | 'pull-only' | 'push-only'`. `retain` sets sync window e.g. `[5, 'days']`.

**`ReplicaMaster` / `ReplicaSlave`** — v1 per-table replication (simpler, older API).

**`Redis`** — thin ioredis wrapper returning `{ Pub, Sub }` clients.

**`zip` / `unzip`** — msgpack-based compression used internally by replication.

---

#### `utils` — shared Node.js utilities (backend)

```ts
// Process lifecycle
Safe(cb, alias?)            // catch + log errors; returns false on throw
Late(cb)                    // setImmediate wrapper
Run({ onStart, onError, onExit })   // main process entry point
Start({ onStart, onError, onExit }) // alternative process health wrapper

// Timing
Loop(cb, ms)                // setInterval
Delay(cb, ms)               // setTimeout
Exec                        // setImmediate
AsyncWait(ms)               // Promise-based sleep
SyncWait(ms)                // blocking sleep

// Data
Now()                       // "YYYY-MM-DD HH:mm:ss.SSS"  (dateFormat)
Uid()                       // unique ID string
Jfy(str)                    // JSON.parse with {} fallback
Sfy(obj)                    // JSON.stringify
Rnd()                       // random 0–100
Sec(hrtime)                 // hrtime → human duration string
oget(default, type?)        // (...path) => safe deep-get from nested object

// Environment
decodeENV(prefix?)          // decode process.env into typed object
encodeENV(_env, key?)       // encode object into env format
env                         // raw process.env
isProd / isDev              // boolean mode flags
dateFormat                  // "YYYY-MM-DD HH:mm:ss.SSS"
moment / lodash             // pre-imported moment.js and lodash

// Logging
log.success/info/warn/error/req/res(message)
new Log(alias?, delay?)     // rate-limited logger — prevents log spam
ulog(key, type, msg, from?, to?)   // structured request tracing
ushort()                    // short correlation key for ulog

// Shell
Shell                       // shelljs instance
CommandExists(cmd)          // check if CLI command is available
PackageExists(name)         // check if npm package is installed

// Auth
parseJwt(token)             // JWT → JSON (Node only)
```

**Collector classes** — useful for batching/throttling:
```ts
new Stress(queueSize)       // buffer items; fires callback when size reached
new Queue()                 // drains items one-by-one via .call(cb, ms)
new Collect(size, timeout)  // time-keyed buffer; fires on size or timeout
new Since(timeout)          // debounce: fires callback N ms after last .add()
```

---

#### `uweb` — frontend toolkit (`app/*` only)

**React layer** — `import { React, ReactDOM, Render } from 'uweb/react'`
- Re-exports all of `antd` and `@ant-design/icons`
- `Render(Main, Settings, _)` mounts a React app

**`MapView`** — 2D map (Maptalks + Three.js overlay)
```ts
new MapView({ containerId, lat, lon, zoom, fps, urlTemplate, isDarkMode, statusbar, custom })
map.animateTo([lng, lat], threshold?)
map.view(position, { coords: { back, front } })   // camera perspective
map.setMode(isDark)
map.onReady(cb) / map.onUpdate(cb)
map.getBearing(c1, c2)                            // heading between two coords
```

**`ThreeView`** — 3D scene (Three.js)
```ts
new ThreeView({ containerId, fps, isDarkMode, antialias, far, stats })
three.update([x,y,z], [x1,y1,z1])
three.setMode(isDark)
three.simulate()
three.emit(name, data) / three.on(name, cb)       // internal event bus
three.onReady(cb) / three.onUpdate(cb)
// Helper toggles: _axesHelper, _gridHelper, _polrHelper, _arroHelper
```

**Vehicle GLTF models** — async loaders returning `{ MapPivot, ThreePivot, Mixer, Clips }`:
`Toyota`, `Dozer`, `Drill`, `Exca`, `Dump`, `Truck` — all accept `{ size?, x?, y?, z? }`.

**`Vehicle`** — syncs a GLTF model across both MapView + ThreeView:
```ts
new Vehicle({ Truck, Maptalks, Three, fps })
vehicle.update({ gps: [lng, lat, alt], utm: [e, n, elev], head })
vehicle.animate(clipName, { loop?, speed?, fadeIn?, fadeOut? })
vehicle.setColor(color)
vehicle.remove()
```

**Geometry / coordinate utils**
```ts
UTM                                     // UTM↔LatLng converter
Coordinate(east, north, elev)           // returns [utmArr, latlonArr, utmObj, latlonObj]
distanceLatLon(lat1, lon1, lat2, lon2)
distance3D({ x,y,z }, { x,y,z })
colorize(value, thresholds)             // 5-step green→red colour scale
ColorR2G / ColorG2R                     // reversed colour scales
new Point({ Three, Maptalks })          // renders dots in both views simultaneously
new Tick()                              // rate-limited interval helper
```

**Browser utils** (subset of `utils` for frontend):
`Now`, `Uid`, `Jfy`, `Sfy`, `Loop`, `Delay`, `AsyncWait`, `KeyValue` (localStorage), `parseJwt`.

---

#### `ucan` — hardware / GPS serial parsing (`api/rtcm`)

```ts
import { Serial, F9P_Parser, NMEA, UTM, Coordinate } from 'ucan'

new Serial()
serial.start(path, baud)    // open serial port
serial.on(cb)               // receive raw data
serial.emit(data)           // write to port
serial.close()

new F9P_Parser()            // u-blox ZED-F9P GNSS receiver parser
parser.parse(chunk)         // returns parsed GNSS object
parser.getParsedSample()    // returns a sample for testing

Coordinate(x, y, z)        // [utmArr, latlonArr, utmObj, latlonObj]
```

---

#### `ubin` — build tooling CLI (dev only)

Invoked via npm scripts, not imported.
```bash
ubin watch_api    # TypeScript watch + rebuild (development)
ubin build_api    # production build
```

### Service Overview

**`core/proxy`** (public entry point)
- Exposes an HTTP `Core` server with JWT middleware for all external clients
- Manages all other processes via `pm2` (`Manage` class)
- Hosts the Anthropic AI chat endpoint (drilling report assistant, bilingual MN/EN)
- Internal `Host` listens on port 8030

**`core/data`** (data layer, port 8040)
- Owns the primary PostgreSQL/PostGIS database via Sequelize
- Tables: `events` (raw telemetry), `chunks` (binary/file data), `shapes` (geometries)
- Uses `rMaster` to emit a `collect` event on every DB write — this is how `core_collect` knows when new data arrives
- Runs `sequelize.sync({ force: false, alter: true })` on startup — schema evolves automatically

**`core/collect`** (ETL service, port 8050)
- Connects to `core_data` as a `Connection` consumer
- Aggregates raw `events` into derived PostGIS tables: `locations`, `points`, `coverages`
- Uses the `enums` table as a key-value store for checkpoint cursors and cached state (e.g. last processed event ID, current vehicle positions)
- Background ETL in `collect` **must not run in development** (`new Locations(cf, mode !== 'development')`) — enabling it causes data duplication

**`api/rtcm`** — NTRIP client that bridges RTCM correction streams to internal consumers

**`api/third`** — Proxies pitunnel.com device data with short-lived NodeCache caching

### Common Patterns

**Table class structure** — every Sequelize table follows this shape:
```ts
class Foo {
    table_build()  // define Sequelize model + indexes
    table_serve()  // register unet event handlers (get-foo, set-foo)
    table_event()  // emit local events on afterCreate/afterUpdate/afterUpsert
    scheduler()    // optional background ETL job
}
```

**Background jobs** use `Loop()` with `Safe()` for error isolation. A fail counter triggers `process.exit(0)` after 25 consecutive errors (pm2 restarts the process). A `todos` queue separates trigger detection from execution so triggers don't pile up.

**IPC communication** — services never call each other via HTTP internally. `Host.on('event-name', handler)` registers a handler; `Connection.get('event-name', query)` calls it. The proxy's `Core` server is the only HTTP surface.

**Environment** — all config comes from `decodeENV()`. `MODE=development` switches DB host to a remote IP; `MODE=production` uses `localhost`.

**Timestamps** — stored as strings via `Now()`, not native Date objects. Sequelize `createdAt`/`updatedAt`/`deletedAt` are all `DataTypes.STRING`.

**`events` table timestamp semantics** — `updatedAt` is when the data was created or updated on the rover/vehicle (real device time). `createdAt` is when the row was replicated to the cloud DB (replication lag, not meaningful for GPS timing). Always use `updatedAt` when measuring time gaps between GPS points or doing any time-based analysis on events.

**Soft deletes** — `deletedAt: null` is always included in `where` clauses; records are never hard-deleted.
