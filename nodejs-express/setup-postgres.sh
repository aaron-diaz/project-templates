#!/usr/bin/env bash
set -euo pipefail

# --- Configuration ---
PGDATA="$PWD/data/pg"
PGHOST="$PGDATA"
PGDATABASE="devdb"
export PGDATA PGHOST PGDATABASE
export DATABASE_URL="postgresql://postgres@localhost/$PGDATABASE?host=$PGHOST"

# --- Initialise cluster if needed ---
if [ ! -f "$PGDATA/PG_VERSION" ]; then
  echo "==> Initialising PostgreSQL cluster..."
  mkdir -p "$PGDATA"
  initdb --encoding=UTF8 --locale=C --username=postgres

  # Local trust (no password)
  echo "local all all trust" >> "$PGDATA/pg_hba.conf"
  echo "host all all 127.0.0.1/32 trust" >> "$PGDATA/pg_hba.conf"
  echo "host all all ::1/128 trust" >> "$PGDATA/pg_hba.conf"

  # Keep everything inside the project directory
  echo "unix_socket_directories = '$PGDATA'" >> "$PGDATA/postgresql.conf"
fi

# --- Start server ---
echo "==> Starting PostgreSQL..."
if pg_ctl -l "$PGDATA/logfile" -w -t 30 start; then
  echo "==> PostgreSQL is running"
else
  echo "==> Error: PostgreSQL failed to start. Last 20 lines of log:"
  tail -n 20 "$PGDATA/logfile" 2>/dev/null || echo "(logfile not found)"
  exit 1
fi

# --- Create dev database if it doesn't exist ---
if ! psql -lqt --username=postgres | cut -d \| -f 1 | grep -qw "$PGDATABASE"; then
  echo "==> Creating database '$PGDATABASE'..."
  createdb --username=postgres "$PGDATABASE"
fi

# --- Stop server on shell exit ---
trap "echo '==> Stopping PostgreSQL...'; pg_ctl stop" EXIT

echo "==> PostgreSQL ready.  Database: $PGDATABASE  (user: postgres, no password)"
