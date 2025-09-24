# Property Dev Scout — Replit Monorepo Scaffold

A production-minded scaffold for a parcel scouting app:
- **apps/web**: React + Vite + MapLibre GL
- **apps/api**: Fastify + PostGIS (Neon) + Zod
- **workers**: BullMQ + Redis job runners (ETL, enrichment)
- **packages/core**: shared types & scoring
- **packages/clients**: typed, rate-limited API clients (RapidAPI wrappers)
- **infra/sql**: Postgres + PostGIS schema & indexes

## Quickstart (Replit)
1. Create a new Repl (Node.js) and upload this zip or extract this folder.
2. In Replit **Secrets**, add:
   - `DATABASE_URL` (Postgres w/ PostGIS, e.g., Neon)
   - `REDIS_URL` (e.g., `redis://default:password@host:6379`)
   - `PORT` (optional, defaults `3000` for API, `5173` for web dev)
3. Open Shell and run:
   ```bash
   pnpm install
   pnpm -w dev
   ```
4. API dev server runs on **http://localhost:3000**, Web on **http://localhost:5173** (proxied in Replit).

### Migrations
Run the SQL in `infra/sql/001_init.sql` then `infra/sql/002_indexes.sql` against your Postgres.
(Use Neon SQL console or `psql`.)

### Environment
Copy `.env.example` to `.env` in the root and in `apps/api` and `apps/web` if needed. Replit Secrets override `.env`.

### Notes
- Map layer uses OSM tiles by default (no key). Swap to MapTiler/Google as needed.
- Workers are optional at start—boot them after API is healthy.
- Add RapidAPI keys in Replit Secrets (e.g., `RAPID_PROPERTY_OWNERSHIP_KEY`, etc.).
