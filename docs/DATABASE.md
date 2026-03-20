# Database setup guide

This guide walks you through **creating the PostgreSQL database first**, then **applying the schema** (with either `db push` or migrations).

---

## Prerequisites

- **PostgreSQL** installed and running (local or Docker).
- **`.env`** in the project root with at least:
  ```env
  DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME
  ```
  Example: `postgresql://myuser:mypass@localhost:5432/ai_companion`

---

## Step 1: Create the database

You only need to **create the database** (empty). Tables are created in Step 3.

### Option A – Script (recommended)

From the **project root**:

```bash
npm run db:create
```

This reads `DATABASE_URL` from `.env`, connects to the default `postgres` database, and creates the database in the URL if it doesn’t exist.

**Requirements:** `psql` in PATH and PostgreSQL running.

### Option B – Docker (PostgreSQL not installed)

Start PostgreSQL in a container:

```bash
docker run -d \
  --name ai-companion-db \
  -e POSTGRES_USER=myuser \
  -e POSTGRES_PASSWORD=mypass \
  -e POSTGRES_DB=ai_companion \
  -p 5432:5432 \
  postgres:16-alpine
```

Then set in `.env`:

```env
DATABASE_URL=postgresql://myuser:mypass@localhost:5432/ai_companion
```

The database `ai_companion` is already created by Docker, so you can skip `npm run db:create` and go to Step 2.

### Option C – Manual (psql or GUI)

1. Connect to PostgreSQL (e.g. `psql -U postgres` or your GUI).
2. Create the database:
   ```sql
   CREATE DATABASE ai_companion;
   ```
3. Ensure `.env` uses that name in `DATABASE_URL`.

---

## Step 2: Generate Prisma client

From the **project root**:

```bash
npm run db:generate
```

This generates the Prisma client from `backend/prisma/schema.prisma` (no DB connection needed).

---

## Step 3: Apply the schema (tables)

Choose one: **quick sync** (`db push`) or **migrations** (`migrate`).

### Option A – Quick sync: `db push` (good for MVP / solo dev)

Creates or updates tables to match the schema. **No migration files.**

From the **project root**:

```bash
npm run db:push
```

- Use this when you want to iterate quickly.
- Safe for local/dev; for production, many teams prefer migrations (Option B).

### Option B – Migrations: `migrate` (recommended for production)

Creates **migration history** and applies it. Use this if you want versioned, repeatable schema changes.

1. **First time (create initial migration and apply it):**

   From the **project root**:

   ```bash
   cd backend
   npx prisma migrate dev --name init
   ```

   This will:
   - Create a migration in `backend/prisma/migrations/`
   - Apply it to the database
   - Run `prisma generate`

2. **Later (after changing `schema.prisma`):**

   ```bash
   cd backend
   npx prisma migrate dev --name describe_your_change
   ```

3. **Production (apply existing migrations only):**

   ```bash
   cd backend
   npx prisma migrate deploy
   ```

---

## Summary (copy-paste)

**First-time setup (database already running, e.g. Docker):**

```bash
# 1. Create DB (if not already created, e.g. by Docker)
npm run db:create

# 2. Generate Prisma client
npm run db:generate

# 3a. Quick sync (no migration files)
npm run db:push
```

**Or with migrations:**

```bash
npm run db:create
npm run db:generate
cd backend && npx prisma migrate dev --name init
```

---

## Troubleshooting

| Issue | What to do |
|-------|------------|
| `DATABASE_URL is not set` | Ensure `.env` is in the project root and contains `DATABASE_URL=...`. |
| `connection refused` / `could not connect` | Start PostgreSQL (local service or Docker) and check host/port in `DATABASE_URL`. |
| `database "x" does not exist` | Run Step 1 (create the database) before `db:push` or `migrate`. |
| `role "x" does not exist` | Use a valid PostgreSQL user in `DATABASE_URL` (e.g. the user you created with Docker or your OS). |
