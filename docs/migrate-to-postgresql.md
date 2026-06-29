# SQLite to PostgreSQL Migration Guide

## Prerequisites

- PostgreSQL 15+ installed and running
- Node.js 20+
- `pg_dump` and `psql` command-line tools

## Step 1: Export SQLite Data

```bash
# Export SQLite schema and data
sqlite3 prisma/deondz.db .dump > sqlite-dump.sql
```

## Step 2: Update Prisma Schema

Change the datasource provider in `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

## Step 3: Create PostgreSQL Database

```bash
createdb deondz
```

## Step 4: Update Connection String

In `.env`:

```
DATABASE_URL="postgresql://user:password@localhost:5432/deondz"
```

## Step 5: Push Schema

```bash
npx prisma db push
```

## Step 6: Migrate Data

Use a migration script to transform data types:

- SQLite `Int` -> PostgreSQL `Int`
- SQLite `Float` -> PostgreSQL `Float`
- SQLite `DateTime` -> PostgreSQL `Timestamp`
- SQLite `Boolean` (`0`/`1`) -> PostgreSQL `boolean`

## Step 7: Verify

```bash
npx prisma studio
```

## Important Notes

- Full-text search: Use PostgreSQL `tsvector` instead of `contains`
- Case sensitivity: PostgreSQL is case-sensitive for string comparisons
- Migrations: All existing migrations will need to be reset
- Performance: PostgreSQL supports connection pooling for production
