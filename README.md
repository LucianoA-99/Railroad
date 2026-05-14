
# Railroad System — Monorepo

This project is an integrated railway management and simulation system. It supports fleet administration, routes over a station network, and near–real-time train movement via a simulation engine.

## Architecture

The repo follows a clean-style layout so business logic stays decoupled from HTTP controllers.

- **`apps/web`**: React + TypeScript + Vite frontend; Leaflet for the map.
- **`apps/api`**: Node.js REST API and simulation orchestration.
- **`apps/e2e`**: Playwright end-to-end tests.
- **`packages/database`**: Prisma ORM and migrations/seed.

## Business Logic and Algorithms

### Distance (Haversine)

We use the **Haversine** formula for inter-station distance. It is accurate enough for this simulation model.

1. Compute latitude/longitude deltas and convert to radians.
2. Use `Math.pow(Math.sin(dLat / 2), 2)` (equivalent to squaring `sin(dLat/2)`).
3. Apply the standard Haversine terms (cosines of latitudes, sine of half the longitude delta).
4. Use `Math.atan2` on the aggregated term to get the central angle.
5. Multiply the angle by Earth’s radius (6371 km) for distance in kilometres.

### Network and Pathfinding

The network is a **directed graph**:

- **Nodes**: Stations (with coordinates).
- **Edges**: Route segments (`tramoruta`) linking two stations, with distance and optional delay factors.

Shortest paths use **Dijkstra**. The simulator rebuilds the graph considering:

- **Active events**: If a segment is blocked, it is removed from the navigable graph.
- **Delay factors**: Weather or technical events can increase edge weight and change the chosen path.

### Simulation Engine

A tick service advances train positions in memory and periodically syncs to the database. Train states:

- `RUNNING`: Moving toward the destination along the graph.
- `PAUSED`: Progress frozen; assignment kept.
- `STOPPED`: Train stopped; active route cleared.

## Dispatch Modes

`TrenesController` supports three dispatch modes:

1. **Normal**: Train runs to the end of its assigned route.
2. **Reverse**: Train runs back toward the first station in route order.
3. **Toward destination**: Ignores a fixed route and uses the global graph to reach a target station (default: Montevideo Central).

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Leaflet.
- **Backend**: Node.js, Express, Prisma.
- **Database**: MariaDB.
- **Testing**: Jest (unit), Newman (API / Postman collection), Playwright (E2E).
- **Containers**: Docker Compose.

## Testing Strategy

- **Unit** (`apps/api`): Primary CI gate; controllers and services with mocks.
- **Newman** (`apps/postman`): English Postman collection (`Railroad_collection.json`) run against the API (typically with `docker compose up`). Import `Railroad_environment.example.json` (copy to `Railroad_environment.json` if you use a local Postman environment). Collection variable names such as `idUsuarioABM` are kept as stable identifiers; request titles and descriptions are in English.
- **E2E** (`apps/e2e`): Playwright against the web app; CI uses Chromium only.

Critical E2E flows: map smoke, admin CRUD, hybrid API + UI, and dispatch simulation.

## Setup and Run

### Requirements

- Node.js 20+
- Docker Desktop (optional: full stack + Newman/E2E against containers)
- MariaDB (only if you run API or Prisma on the host without Docker)

### Install

```bash
npm install
```

### Environment variables

Secrets stay out of git. Copy each template to a local file (`.env` and friends are gitignored):

| Template | Local file |
|----------|------------|
| `.env.example` | `.env` (repo root; Docker Compose and local dev) |
| `packages/database/.env.example` | `packages/database/.env` |
| `apps/e2e/.env.example` | `apps/e2e/.env` |
| `apps/e2e/auth/user.json.example` | `apps/e2e/auth/user.json` |
| `apps/postman/Railroad_environment.example.json` | `apps/postman/Railroad_environment.json` (optional) |
| `apps/api/jest.setup.env.example.cjs` | `apps/api/jest.setup.env.cjs` |

Set at least `MARIADB_ROOT_PASSWORD` and `DATABASE_URL` in the root `.env`. For Docker port or credential overrides, use `docker-compose.override.yml` (also gitignored).

### Database

The seed includes Uruguayan network sample data (`estacionData.json`, `recorridosData.json`, routes, and base roles).

On the host, from `packages/database`:

```bash
npx prisma db push
npx prisma db seed
```

With Docker, the `railroad-server` service runs schema push and seed on startup.

### Host development

```bash
npm run dev
```

API at `http://localhost:3000`, web at `http://localhost:5173`.

### Docker

Stack: MariaDB (`railroad-db`), API (`railroad-server`), and web (`railroad-web`).

In the repo root `.env`, keep `MARIADB_HOST=railroad-db` (same as the Compose service name) so `railroad-server`’s `DATABASE_URL` resolves on the Docker network. Use `localhost` in `DATABASE_URL` only for host-side tools (e.g. Prisma) against the published `MARIADB_PORT`.

```bash
cp .env.example .env
# Edit .env with your real values

docker compose up --build
```

Default URLs: API `http://localhost:3000`, web `http://localhost:5173`, MariaDB `localhost:3306`.

`docker compose up` does not run Newman or Playwright; it only starts services. Local image builds may run API unit tests with coverage unless `DOCKER_RUN_API_TESTS=0`.

To mirror CI order with the stack running:

```bash
npm run test:unit
npm run test:newman
npm run test:e2e:ci
```

Windows (PowerShell), build without re-running unit tests inside the image:

```powershell
$env:DOCKER_RUN_API_TESTS="0"
docker compose up --build
```

### CI/CD (GitHub Actions)

Workflow: `.github/workflows/ci-railroad.yml`.

Runs on every pull request and on push to `main` and `dev`. Sequential jobs:

1. **Unit tests** — `npm run test:unit`
2. **Newman** — `docker compose up` then `npm run test:newman`
3. **E2E** — Docker stack, test admin user, `npm run test:e2e:ci` (Chromium)

If a job fails, later jobs are skipped. Failed E2E uploads the Playwright report as an artifact.

### Useful root scripts

| Script | Purpose |
|--------|---------|
| `npm run test:unit` | API Jest tests |
| `npm run test:coverage:api` | API coverage |
| `npm run test:newman` | Postman collection via Newman |
| `npm run test:e2e` | Playwright (browsers from config) |
| `npm run test:e2e:ci` | Playwright, Chromium only |

---

### Implementation notes

#### Route segments (`tramoruta`)

Each segment ties two stations; distance is computed between them (always an A→B pair).

1. Resolve stations on the route.
2. Iterate segments.
3. Apply Haversine between current and previous station.
4. Persist to the database.

#### Controllers vs services

Controllers handle HTTP; services hold business rules (e.g. moving a train).

---

Postscript: A Note on Code Nomenclature
You may notice that certain variable names and configuration files remain in Spanish.

While the project has evolved toward a global English standard, these naming conventions persist as architectural legacy markers. I have made the deliberate choice to maintain them for the time being, given how deeply these identifiers are woven into the persistence logic and data schemas, I prioritize the absolute stability of the simulation engine over an aesthetic refactor.

In software engineering, much like in real-world railway maintenance, sometimes the wisest course of action is to leave the original sleepers undisturbed when they have proven to support the weight of the system perfectly.

