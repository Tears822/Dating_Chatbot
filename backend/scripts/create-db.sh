#!/usr/bin/env bash
# Creates the PostgreSQL database for AI Companion if it doesn't exist.
# Usage: from repo root, npm run db:create
# Requires: DATABASE_URL in .env, and PostgreSQL running.

set -e

# Load .env (npm runs this from repo root, so .env is in cwd)
if [ -f ".env" ]; then
  set -a
  source ".env"
  set +a
elif [ -f "backend/.env" ]; then
  set -a
  source "backend/.env"
  set +a
fi

if [ -z "$DATABASE_URL" ]; then
  echo "Error: DATABASE_URL is not set. Set it in .env or export it."
  exit 1
fi

# Connect to default "postgres" DB and create our DB if missing
# Replace the last path segment (dbname) with "postgres" for the connect URL
URL_NO_DB=$(echo "$DATABASE_URL" | sed 's|/\([^/]*\)$|/postgres|')
DBNAME=$(echo "$DATABASE_URL" | sed -n 's|.*/\([^/?]*\).*|\1|p')

if [ -z "$DBNAME" ] || [ "$DBNAME" = "postgres" ]; then
  echo "Error: DATABASE_URL must end with a database name (e.g. .../ai_companion)"
  exit 1
fi

echo "Creating database: $DBNAME"
psql "$URL_NO_DB" -tc "SELECT 1 FROM pg_database WHERE datname = '$DBNAME'" | grep -q 1 || \
  psql "$URL_NO_DB" -c "CREATE DATABASE $DBNAME;"
echo "Done. Run: npm run db:push"
