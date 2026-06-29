# Backup and Restore Guide

## SQLite Backup

### Automatic Backup Script

Create a cron job:

```bash
# Daily backup at 2 AM
0 2 * * * /path/to/backup.sh
```

`backup.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/deondz"
DB_PATH="/app/prisma/deondz.db"
DATE=$(date +%Y-%m-%d)

mkdir -p "$BACKUP_DIR"
sqlite3 "$DB_PATH" ".backup '$BACKUP_DIR/deondz-$DATE.db'"

# Keep last 30 days
find "$BACKUP_DIR" -name "*.db" -mtime +30 -delete
```

### Manual Backup

```bash
sqlite3 prisma/deondz.db ".backup 'backup-$(date +%Y%m%d).db'"
```

### Restore

```bash
# Stop the app
# Copy backup to database location
cp backup-20240101.db prisma/deondz.db
# Restart the app
```

## PostgreSQL Backup

```bash
pg_dump -U user deondz > backup-$(date +%Y%m%d).sql
```

## Docker Backup

```bash
docker exec -t deondz-app sqlite3 /app/prisma/deondz.db ".backup '/tmp/backup.db'"
docker cp deondz-app:/tmp/backup.db ./backup-$(date +%Y%m%d).db
```

## Database Size Monitoring

```bash
# SQLite
ls -lh prisma/*.db

# PostgreSQL
psql -c "SELECT pg_database_size('deondz')/1024/1024 || ' MB' as size;"
```
