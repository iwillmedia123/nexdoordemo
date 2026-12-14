# 🏗️ NEXDOOR Backend & Database Implementation Guide

## 📋 Recommended Triggers & Functions Architecture

When business tables are created in Phase 2.2+, the following reusable triggers and helper functions will be attached:

### 1. Automated `updated_at` Trigger Function
```sql
CREATE OR REPLACE FUNCTION update_timestamp_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = NOW();
   NEW.version = OLD.version + 1;
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

### 2. Soft Delete Enforcement Function
```sql
CREATE OR REPLACE FUNCTION soft_delete_record()
RETURNS TRIGGER AS $$
BEGIN
   NEW.deleted_at = NOW();
   NEW.is_active = FALSE;
   RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

---

## ⚡ Supabase Free Tier Optimization Strategy

1. **Max Pool Size Limit**: Keep connection pool size under 10 via Supabase Transaction Mode Pooler (`PgBouncer`).
2. **Selective Column Projection**: Never execute `SELECT *`. Select only required columns matching DTO properties.
3. **Read-Through Caching**: Cache static catalog data in Redis / Memory via `ICacheProvider` to keep monthly DB query count below 100,000 requests.
