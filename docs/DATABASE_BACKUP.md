# Do Rang Studio — Database Backup & Recovery Runbook

This runbook documents how to back up, export, restore, and maintain the Supabase PostgreSQL database for **Do Rang Studio**.

---

## 1. Zero-Cost Backup Strategy

The Supabase Free Tier does not include daily automated point-in-time recovery (PITR). Therefore, the following simple, zero-cost backup schedule is recommended:

- **Weekly / Monthly Manual Dump:** Run a one-command `pg_dump` backup.
- **Pre-Update Snapshot:** Export before making schema changes or major product catalogue updates.

---

## 2. Taking a Manual Database Backup

### Option A: Using PostgreSQL CLI (`pg_dump`)
From any terminal with PostgreSQL client tools installed:
```bash
pg_dump "postgresql://postgres:[YOUR-DB-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres" \
  --clean \
  --if-exists \
  --no-owner \
  --no-privileges \
  -F p \
  -f dorang_backup_$(date +%Y%m%d).sql
```

### Option B: Exporting Tables as CSV from Supabase Dashboard
1. Log in to [Supabase](https://supabase.com).
2. Go to **Table Editor**.
3. Select each key table (`products`, `categories`, `order_intents`, `commission_requests`, `site_settings`).
4. Click **Export > Export to CSV**.
5. Store in a secure Google Drive or backup folder.

---

## 3. Restoring from Backup (Disaster Recovery)

If database recovery is ever needed (e.g. accidental deletion):

1. Open the Supabase **SQL Editor** or run `psql`:
```bash
psql "postgresql://postgres:[YOUR-DB-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres" \
  -f dorang_backup_20261123.sql
```
2. Verify table row counts:
```sql
SELECT
    'products' AS tbl, count(*) FROM public.products
UNION ALL
SELECT 'categories', count(*) FROM public.categories
UNION ALL
SELECT 'order_intents', count(*) FROM public.order_intents
UNION ALL
SELECT 'commission_requests', count(*) FROM public.commission_requests;
```

---

## 4. Free-Tier Quota Health Checks

To monitor database disk usage and remain within the 500MB free quota:
```sql
-- Check total database size
SELECT pg_size_pretty(pg_database_size('postgres')) AS total_db_size;

-- Check size of individual tables
SELECT
    relname AS table_name,
    pg_size_pretty(pg_total_relation_size(relid)) AS total_size
FROM pg_catalog.pg_statio_user_tables
ORDER BY pg_total_relation_size(relid) DESC;
```

*Expected size for 500 products with order history: < 25 MB (less than 5% of the 500MB free allowance).*
