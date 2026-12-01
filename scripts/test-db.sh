#!/usr/bin/env bash
# Throwaway Postgres for the database-backed tests (same image and migrations as CI).
# Usage: scripts/test-db.sh up | down. It never touches any other database: own container, own port (5440).
set -euo pipefail
NAME=dwp-test-pg
URL=postgres://postgres:postgres@127.0.0.1:5440/portfolio_test
case "${1:-}" in
  up)
    docker rm -f "$NAME" >/dev/null 2>&1 || true
    docker run -d --name "$NAME" -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=portfolio_test \
      -p 127.0.0.1:5440:5432 postgres:16 >/dev/null
    # The image restarts once after init, so wait for a real query to succeed.
    until docker exec "$NAME" psql -U postgres -d portfolio_test -c 'select 1' >/dev/null 2>&1; do sleep 1; done
    DATABASE_URL="$URL" DATABASE_SCHEMA=portfolio npx prisma migrate deploy
    COMPANY_DATABASE_URL="$URL" COMPANY_DATABASE_SCHEMA=companies npx prisma migrate deploy --config prisma.company.config.ts
    echo "Ready. Run tests with: TEST_DATABASE_URL=$URL npm run test:integration"
    ;;
  down) docker rm -f "$NAME" ;;
  *) echo "Usage: $0 up|down" >&2; exit 2 ;;
esac
